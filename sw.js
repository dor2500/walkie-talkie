// Kill-switch v2 (2026-12-27): the app moved to /app/ and this root address is
// now the project page. Remove the Service Worker and caches left by older
// versions at the root scope so returning visitors load the current page.
// Clients under /app/ are left alone.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => {
      if (!new URL(c.url).pathname.includes('/app/')) c.navigate(c.url);
    });
  })());
});
