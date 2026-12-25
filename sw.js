// BUNKEY Service Worker — 移动端弱网加速与离线缓存引擎
const CACHE_NAME = 'bunkey-static-v6';
const IMG_CACHE = 'bunkey-media-v6';

const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './data.js',
  './app.js',
  './assets/img/bunkey_logo_transparent.png',
  './assets/img/wechat_qr.png',
  './assets/opt/card/img__hero_whitegold.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k !== IMG_CACHE)
          .map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Let browser handle video Range requests natively (critical for iOS / WeChat MP4 streaming)
  if (req.headers.has('range') || url.pathname.endsWith('.mp4')) {
    return;
  }

  // Images (WebP/JPG/PNG): Cache-First + background refresh for instant mobile scrolling
  if (/\.(webp|jpg|jpeg|png|svg)$/i.test(url.pathname)) {
    event.respondWith(
      caches.open(IMG_CACHE).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((resp) => {
            if (resp && resp.status === 200) {
              cache.put(req, resp.clone());
            }
            return resp;
          });
        })
      )
    );
    return;
  }

  // Core HTML / CSS / JS: Stale-While-Revalidate (instant open + auto-update)
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(req).then((cached) => {
        const netFetch = fetch(req)
          .then((resp) => {
            if (resp && resp.status === 200) {
              cache.put(req, resp.clone());
            }
            return resp;
          })
          .catch(() => cached);
        return cached || netFetch;
      })
    )
  );
});
