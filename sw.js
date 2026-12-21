const CACHE_NAME = 'scorp-shell-v87';
const MEDIA_CACHE_NAME = 'scorp-media-v87';
const MAX_MEDIA_CACHE_ENTRIES = 400; // reduzir-uso: menos re-download de mídia

const SHELL_ASSETS = [
  '/',
  '/ios-app',
  '/favicon.svg',
  '/manifest.webmanifest',
  '/icons/icon-180.png',
  '/icons/icon-192.png',
  // reduzir-uso: icon-512 (460 KB) fora do precache; baixa só se o aparelho pedir
  '/icons/splash-ios.png',
];

const IMAGE_UPLOAD_RE = /^\/api\/uploads\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|gif)$/i;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          SHELL_ASSETS.map((url) =>
            cache.add(url).catch(() => undefined)
          )
        )
      )
      .then(() => self.skipWaiting())
      .catch(() => undefined)
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE_NAME && k !== MEDIA_CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

async function trimMediaCache(cache) {
  try {
    const keys = await cache.keys();
    if (keys.length > MAX_MEDIA_CACHE_ENTRIES) {
      const overflow = keys.length - MAX_MEDIA_CACHE_ENTRIES;
      await Promise.all(keys.slice(0, overflow).map((k) => cache.delete(k)));
    }
  } catch {
    // ignore cache trim errors
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  // Never intercept HTTP Range requests (keeps iOS/Android 206 video streaming native & instant)
  if (req.headers && req.headers.has('range')) return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/downloads/')) return;

  // 1. Immutable hashed Vite JS/CSS bundles -> Cache-First (instant <15ms app launch on iOS & Web)
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.status === 200) {
              cache.put(req, res.clone()).catch(() => undefined);
            }
            return res;
          });
        })
      )
    );
    return;
  }

  // 2. Immutable uploaded images/avatars/banners/GIFs -> Cache-First (zero re-download lag!)
  if (IMAGE_UPLOAD_RE.test(url.pathname)) {
    event.respondWith(
      caches.open(MEDIA_CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.status === 200) {
              cache
                .put(req, res.clone())
                .then(() => trimMediaCache(cache))
                .catch(() => undefined);
            }
            return res;
          });
        })
      )
    );
    return;
  }

  if (url.pathname.startsWith('/api/')) return;

  // 3. Native iOS shell (/ios-app) & Web root -> Network-First with fast cache fallback
  if (url.pathname === '/ios-app' || url.pathname === '/ios-app/' || url.pathname === '/') {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        fetch(req, { cache: 'no-cache' })
          .then((res) => {
            if (res && res.status === 200) {
              cache.put(req, res.clone()).catch(() => undefined);
            }
            return res;
          })
          .catch(() => cache.match(req))
      )
    );
    return;
  }

  // 4. Static shell icons & manifest -> Cache-First
  if (SHELL_ASSETS.includes(url.pathname) || url.pathname.startsWith('/icons/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && res.status === 200) {
              cache.put(req, res.clone()).catch(() => undefined);
            }
            return res;
          });
        })
      )
    );
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const routeHash = (event.notification?.data && event.notification.data.routeHash) || '#notifications';
  const targetUrl = new URL(`/${routeHash}`, self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.postMessage({ type: 'SCORP_NAVIGATE', routeHash });
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return undefined;
    })
  );
});
