// Migration artifact: replaces old CRA Workbox service worker.
// Clears all caches and unregisters itself.
// Safe to remove after Sept 2026.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', () => {});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.map((name) => caches.delete(name))))
      .then(() => self.clients.claim())
      .then(() => self.clients.matchAll())
      .then((clients) => clients.forEach((c) => c.navigate(c.url)))
  );
  self.registration.unregister();
});
