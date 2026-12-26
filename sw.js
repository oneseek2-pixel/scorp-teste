// Service worker do ambiente de teste (GitHub Pages, subcaminho /scorp-teste/).
// - HTML/JS/CSS sem hash: network-first (aparelho nunca fica preso em versão velha)
// - Assets com hash do Vite: cache-first
// - /api/uploads/<id>: serve o arquivo guardado no IndexedDB pelo test-api-shim
const CACHE_NAME = 'scorp-shell-v171';
const MEDIA_CACHE_NAME = 'scorp-media-v171';
const BASE = new URL(self.registration.scope).pathname; // ex.: /scorp-teste/
const SHELL_ASSETS = [
  BASE,
  BASE + 'favicon.svg',
  BASE + 'manifest.webmanifest',
  BASE + 'icons/icon-180.png',
  BASE + 'icons/icon-192.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(SHELL_ASSETS.map((u) => cache.add(u).catch(() => undefined))))
      .then(() => self.skipWaiting())
      .catch(() => undefined)
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k !== CACHE_NAME && k !== MEDIA_CACHE_NAME)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function idbGet(id) {
  return new Promise((resolve) => {
    const req = indexedDB.open('scorp_test_uploads', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('files');
    req.onerror = () => resolve(null);
    req.onsuccess = () => {
      try {
        const get = req.result.transaction('files').objectStore('files').get(id);
        get.onsuccess = () => resolve(get.result || null);
        get.onerror = () => resolve(null);
      } catch { resolve(null); }
    };
  });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Uploads locais do teste (foto/vídeo grande no IndexedDB)
  const up = /\/api\/uploads\/([A-Za-z0-9_-]+)\.[A-Za-z0-9]+$/.exec(url.pathname);
  if (up) {
    event.respondWith((async () => {
      const rec = await idbGet(up[1]);
      if (!rec) return new Response('Not found', { status: 404 });
      const headers = { 'Content-Type': rec.type || 'application/octet-stream' };
      // Range simples para vídeo tocar/seek no aparelho
      const range = req.headers.get('range');
      const m = range && /^bytes=(\d+)-(\d*)$/.exec(range);
      if (m) {
        const start = Number(m[1]);
        const end = m[2] ? Math.min(Number(m[2]), rec.blob.size - 1) : rec.blob.size - 1;
        headers['Content-Range'] = `bytes ${start}-${end}/${rec.blob.size}`;
        headers['Accept-Ranges'] = 'bytes';
        return new Response(rec.blob.slice(start, end + 1), { status: 206, headers });
      }
      headers['Accept-Ranges'] = 'bytes';
      return new Response(rec.blob, { status: 200, headers });
    })());
    return;
  }
  if (url.pathname.includes('/api/')) return;

  // Assets com hash (imutáveis): cache-first
  if (url.pathname.startsWith(BASE + 'assets/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(req).then((cached) => cached || fetch(req).then((res) => {
          if (res && res.status === 200) cache.put(req, res.clone()).catch(() => undefined);
          return res;
        })))
    );
    return;
  }

  // Todo o resto (HTML, shim, scripts, CSS, ícones): network-first,
  // cache só como reserva offline. Nada de versão velha presa.
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.status === 200) cache.put(req, res.clone()).catch(() => undefined);
          return res;
        })
        .catch(() => cache.match(req, { ignoreSearch: true })))
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const routeHash = (event.notification?.data && event.notification.data.routeHash) || '#notifications';
  const targetUrl = new URL(BASE + routeHash, self.location.origin).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.postMessage({ type: 'SCORP_NAVIGATE', routeHash });
          return client.focus();
        }
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
      return undefined;
    })
  );
});
