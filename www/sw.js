// Service worker: chạy offline + lưu hình thẻ (mỗi hình chỉ tải một lần)
const SHELL = 'ygo-shell-v2';
const IMAGES = 'ygo-img-v1';
const SHELL_FILES = ['./', 'index.html', 'app.html', 'assets/bg.jpg', 'manifest.webmanifest', 'config.json', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== SHELL && k !== IMAGES).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
  if (url.pathname.endsWith('/config.json') || url.pathname.endsWith('/app.html') || req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(SHELL).then(c => c.put(req.mode === 'navigate' ? 'index.html' : req, copy)); }
      return res;
    }).catch(async () => (await caches.match(req, {ignoreSearch: true})) || caches.match('index.html')));
    return;
  }

  // Còn lại: bộ nhớ trước, sau đó mạng
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
