// Mata o service worker do site antigo nesta origem: sem fetch handler
// (rede direta), apaga todos os caches, desregistra e recarrega as abas
// uma vez, pra ninguém ficar preso no cache velho (coroa no topbar).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    const cs = await self.clients.matchAll({ type: 'window' });
    for (const c of cs) c.navigate(c.url);
  })());
});
