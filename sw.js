// BUNKEY Service Worker v15 — HTML/CSS/JS 网络优先，杜绝线上显示旧版缓存
const CACHE_NAME = 'bunkey-static-v15';
const IMG_CACHE = 'bunkey-media-v15';

const APP_SHELL = [
  './',
  './index.html',
  './styles.css?v=15',
  './data.js?v=15',
  './app.js?v=15',
  './assets/img/bunkey_logo_transparent.png',
  './assets/img/wechat_qr.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(APP_SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME && k !== IMG_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (req.headers.has('range') || url.pathname.endsWith('.mp4')) return;

  // Images: fast cached paint + silent background refresh so overwritten images never stay stale
  if (/\.(webp|jpg|jpeg|png|svg)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(IMG_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          const net = fetch(req).then((resp) => {
            if (resp && resp.status === 200) cache.put(req, resp.clone());
            return resp;
          }).catch(() => cached);
          return cached || net;
        })
      )
    );
    return;
  }

  // HTML / CSS / JS: ALWAYS network-first so live deployments appear immediately on visit #1
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      fetch(req, { cache: 'no-cache' })
        .then((resp) => {
          if (resp && resp.status === 200) cache.put(req, resp.clone());
          return resp;
        })
        .catch(() => cache.match(req))
    )
  );
});
