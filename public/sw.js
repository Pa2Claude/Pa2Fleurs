// Service worker de Pa2Fleurs.
//
// Stratégie « réseau d'abord » : avec internet, on prend toujours la
// dernière version publiée sur GitHub (c'est ce qui fait les mises à jour
// automatiques). Sans internet, on ressert la dernière version vue.

const CACHE = 'pa2fleurs';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Pour la page elle-même, on redemande toujours au serveur.
  const fresh = req.mode === 'navigate' ? fetch(req, { cache: 'no-cache' }) : fetch(req);

  event.respondWith(
    fresh
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(async () => (await caches.match(req)) || (await caches.match('./')) || Response.error()),
  );
});
