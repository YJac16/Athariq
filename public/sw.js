const CACHE_NAME = 'athariq-shell-v3';
const SHELL_ASSETS = [
  '/',
  '/manifest.webmanifest?v=3',
  '/athariq-logo.webp',
  '/athariq-logo-vector.webp',
  '/nuriya-logo.webp',
  '/blackthorn-card.webp',
  '/echoes-hub-card.webp',
  '/path-card.webp',
  '/athariq_apple-touch-icon.png?v=3',
  '/athariq_android-chrome-192x192.png?v=3',
  '/athariq_android-chrome-512x512.png?v=3',
  '/athariq_android-chrome-192x192-maskable.png?v=3',
  '/athariq_android-chrome-512x512-maskable.png?v=3',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Never cache audio or range requests
  if (
    req.headers.has('range') ||
    /\.(mp3|ogg|wav|m4a|opus)$/i.test(url.pathname) ||
    url.pathname.includes('/audio/')
  ) {
    return;
  }

  // Network-first for HTML navigations
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    event.respondWith(
      fetch(req).catch(() => caches.match('/'))
    );
    return;
  }

  // Cache-first for same-origin static art & shell assets
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then((cached) => {
        if (cached) return cached;
        return fetch(req).then((res) => {
          if (res.ok && /\.(webp|png|jpg|jpeg|svg|css|js|webmanifest)$/i.test(url.pathname)) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
          }
          return res;
        });
      })
    );
  }
});
