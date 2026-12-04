/* Snow Route moved to https://trimlinesnow.github.io/ (Dec 2026). This replaces the old offline copy on phones:
   it clears the old saved app, removes itself, and sends any open Snow Route page to the new address. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.map(function (n) { return caches.delete(n); })); })
    .then(function () { return self.registration.unregister(); })
    .then(function () { return self.clients.matchAll({ type: 'window' }); })
    .then(function (cs) { cs.forEach(function (c) { try { c.navigate('https://trimlinesnow.github.io/'); } catch (x) {} }); }));
});
self.addEventListener('fetch', function (e) { if (e.request.mode === 'navigate') e.respondWith(Response.redirect('https://trimlinesnow.github.io/', 302)); });
