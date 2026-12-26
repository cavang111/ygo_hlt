// Chạy trên GitHub lúc build: tải dữ liệu (và hình) của mọi lá trong card pool
// rồi đóng gói vào app để dùng offline hoàn toàn.
//
// Biến môi trường:
//   IMAGES=true|false   có tải hình thẻ hay không (mặc định: true)
//   GITHUB_REPOSITORY   GitHub tự điền, dùng để app tự kiểm tra config.json mới
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const WWW = path.join(ROOT, 'www');
const API = 'https://db.ygoprodeck.com/api/v7/';
const WANT_IMAGES = (process.env.IMAGES ?? 'true') !== 'false';
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Giống hàm slim() trong index.html
function slim(c) {
  const m = (c.misc_info && c.misc_info[0]) || {};
  return {
    id: c.id, name: c.name, type: c.type, frameType: c.frameType, desc: c.desc,
    atk: c.atk, def: c.def, level: c.level, race: c.race, attribute: c.attribute,
    archetype: c.archetype, scale: c.scale, linkval: c.linkval,
    tcg: m.tcg_date || null, ocg: m.ocg_date || null,
    arts: (c.card_images || []).map(i => i.id), url: c.ygoprodeck_url,
  };
}

async function getJSON(url, tries = 4) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'ygo-tra-cuu-build' } });
      if (r.status === 400) return { data: [] };
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.json();
    } catch (e) {
      if (i >= tries) throw e;
      console.log(`  thử lại (${e.message})…`);
      await sleep(3000 * i);
    }
  }
}

async function main() {
  const cfgPath = path.join(WWW, 'config.json');
  const cfg = JSON.parse(await fs.readFile(cfgPath, 'utf8'));
  const allowed = new Set(cfg.allowed.map(Number));
  console.log(`Card pool: ${allowed.size} lá`);

  // App sẽ tự lấy config.json mới nhất từ repo này khi có mạng
  if (process.env.GITHUB_REPOSITORY) {
    const branch = process.env.GITHUB_REF_NAME || 'main';
    cfg.remoteConfigUrl = `https://raw.githubusercontent.com/${process.env.GITHUB_REPOSITORY}/${branch}/www/config.json`;
    await fs.writeFile(cfgPath, JSON.stringify(cfg));
    console.log('Link cập nhật banlist:', cfg.remoteConfigUrl);
  }

  // 1) Một lần gọi lấy mọi lá ra mắt TCG trước mốc ngày của format
  const cards = new Map();
  const take = (c, wanted) => {
    const s = slim(c);
    const hit = [c.id, ...s.arts].find(i => wanted.has(i));
    if (hit == null) return;
    s.id = hit;
    cards.set(hit, s);
  };
  if (cfg.poolEndDate) {
    const q = new URLSearchParams({ startdate: '1999-01-01', enddate: cfg.poolEndDate, dateregion: 'tcg', misc: 'yes' });
    const { data } = await getJSON(API + 'cardinfo.php?' + q);
    data.forEach(c => take(c, allowed));
    console.log(`Tải theo mốc ngày: ${cards.size} lá`);
  }

  // 2) Lá còn thiếu: gọi theo ID, 50 lá mỗi lần
  const missing = [...allowed].filter(id => !cards.has(id));
  for (let i = 0; i < missing.length; i += 50) {
    const chunk = missing.slice(i, i + 50);
    const { data } = await getJSON(API + 'cardinfo.php?' + new URLSearchParams({ id: chunk.join(','), misc: 'yes' }));
    data.forEach(c => take(c, new Set(chunk)));
    await sleep(400);
  }
  const notFound = [...allowed].filter(id => !cards.has(id));
  console.log(`Tổng: ${cards.size}/${allowed.size} lá` + (notFound.length ? ` — không tìm thấy: ${notFound.join(', ')}` : ''));
  if (cards.size < allowed.size * 0.9) throw new Error('Thiếu quá nhiều lá, dừng build. Thử chạy lại sau.');

  // 3) Hình thẻ (nhỏ). Hình đã tải ở lần build trước được GitHub giữ lại nên không tải lại.
  const imgDir = path.join(WWW, 'img');
  let haveImages = false;
  if (WANT_IMAGES) {
    await fs.mkdir(imgDir, { recursive: true });
    const exist = new Set(await fs.readdir(imgDir));
    for (const f of exist) {                         // bỏ hình của lá đã bị gỡ khỏi pool
      if (!cards.has(Number(f.replace('.jpg', '')))) await fs.rm(path.join(imgDir, f));
    }
    const todo = [...cards.keys()].filter(id => !exist.has(`${id}.jpg`));
    console.log(`Hình: đã có ${cards.size - todo.length}, cần tải ${todo.length}`);
    let done = 0, failed = [];
    const worker = async () => {
      while (todo.length) {
        const id = todo.shift();
        let ok = false;
        for (let t = 1; t <= 3 && !ok; t++) {
          try {
            const r = await fetch(`https://images.ygoprodeck.com/images/cards_small/${id}.jpg`);
            if (!r.ok) throw new Error('HTTP ' + r.status);
            await fs.writeFile(path.join(imgDir, `${id}.jpg`), Buffer.from(await r.arrayBuffer()));
            ok = true;
          } catch (e) { await sleep(1500 * t); }
        }
        if (!ok) failed.push(id);
        if (++done % 500 === 0) console.log(`  …${done} hình`);
        await sleep(120);
      }
    };
    await Promise.all(Array.from({ length: 6 }, worker));
    if (failed.length) console.log(`Không tải được ${failed.length} hình (app sẽ tải khi có mạng): ${failed.slice(0, 20).join(', ')}…`);
    haveImages = true;
  } else {
    await fs.rm(imgDir, { recursive: true, force: true });
  }

  await fs.mkdir(path.join(WWW, 'data'), { recursive: true });
  const out = { generated: new Date().toISOString(), images: haveImages, cards: [...cards.values()] };
  await fs.writeFile(path.join(WWW, 'data', 'cards.json'), JSON.stringify(out));
  console.log('Xong: www/data/cards.json' + (haveImages ? ' + www/img/' : ''));
}

main().catch(e => { console.error('LỖI:', e.message); process.exit(1); });
