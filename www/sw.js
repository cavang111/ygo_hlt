// Service worker: chạy offline + lưu hình thẻ (mỗi hình chỉ tải một lần)
const SHELL = 'ygo-shell-v5';
const IMAGES = 'ygo-img-v1';
const LOCAL = 'ygo-local-v1';   // dữ liệu thẻ, hình thẻ đóng gói, icon
const SHELL_FILES = ['./', 'index.html', 'app.html', 'assets/bg.jpg', 'manifest.webmanifest', 'config.json', 'playstyles.json', 'vi.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(SHELL).then(c => c.addAll(SHELL_FILES))
      // dữ liệu thẻ đóng gói (có trong bản web/iPhone do GitHub build) — lưu sẵn để mở được khi không có mạng
      .then(() => caches.open(LOCAL)).then(c => c.add('data/cards.json').catch(() => {}))
      .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== IMAGES && k !== LOCAL).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Hình thẻ: lấy từ bộ nhớ trước, chỉ tải khi chưa có
  if (url.hostname === 'images.ygoprodeck.com') {
    e.respondWith(caches.open(IMAGES).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') c.put(req, res.clone());
      return res;
    }));
    return;
  }

  // API: luôn qua mạng (dữ liệu thẻ đã lưu trong IndexedDB)
  if (url.hostname.endsWith('ygoprodeck.com')) return;

  if (url.origin !== location.origin) return;

  // config.json và trang chính: ưu tiên mạng để nhận cập nhật, mất mạng thì dùng bản đã lưu
  if (url.pathname.endsWith('/config.json') || url.pathname.endsWith('/playstyles.json') || url.pathname.endsWith('/vi.json') || url.pathname.endsWith('/app.html') || req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(SHELL).then(c => c.put(req.mode === 'navigate' ? 'index.html' : req, copy)); }
      return res;
    }).catch(async () => (await caches.match(req, {ignoreSearch: true})) || caches.match('index.html')));
    return;
  }

  // Dữ liệu thẻ, hình thẻ, icon, ảnh nền: lấy từ bộ nhớ, chưa có thì tải và lưu lại
  if (/\/(data|img|icons|assets)\//.test(url.pathname)) {
    e.respondWith(caches.open(LOCAL).then(async c => {
      const hit = await c.match(req, {ignoreSearch: true});
      if (hit) {
        // Dữ liệu thẻ: dùng bản đã lưu ngay, đồng thời tải bản mới cho lần sau
        if (url.pathname.includes('/data/')) e.waitUntil(fetch(req).then(r => r.ok && c.put(req, r)).catch(() => {}));
        return hit;
      }
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone());
      return res;
    }));
    return;
  }

  // Còn lại: bộ nhớ trước, sau đó mạng
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
