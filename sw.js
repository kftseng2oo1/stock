// 股市探針 Service Worker v2
// 重要：只快取自己網站的檔案與字型。行情 API 一律直接連網，絕不快取
//（v1 的寫法會把行情也永久存起來，股價會停在第一次開啟的那一刻）
const CACHE = 'stock-v2';
const SHELL = ['./', './index.html', './manifest.json', './icon.svg', './icon-192.png', './icon-512.png', './offline.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // 同網域還有其他 App，只清自己的舊快取
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && (k.startsWith('stock-') || k.startsWith('股市探針'))).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const own = u.origin === self.location.origin, font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!own && !font) return;                       // API：交給瀏覽器，不經過快取
  if (r.mode === 'navigate') {                     // 頁面：網路優先，離線才用快取
    e.respondWith(fetch(r).then(res => {
      if (res.ok) { const c = res.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put('./index.html', c))); }
      return res;
    }).catch(() => caches.open(CACHE).then(c => c.match('./index.html').then(m => m || c.match('./offline.html')))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(r).then(m => {
    const net = fetch(r).then(res => { if (res.ok) c.put(r, res.clone()); return res; });
    if (m) { net.catch(() => {}); return m; }
    return net;
  })));
});
