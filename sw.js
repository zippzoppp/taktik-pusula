// Taktik Pusula - Service Worker
const CACHE_NAME = 'taktik-pusula-v2';
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

// Çevrimdışı için önbelleğe alınacak dış kaynaklar (sadece statik dosyalar).
// Firestore / Auth API istekleri bilerek DIŞARIDA bırakıldı.
const STATIC_HOSTS = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      // Tek bir dosya bulunamasa bile kurulum başarısız olmasın
      Promise.allSettled(SHELL.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

function cacheable(response) {
  return response && (response.ok || response.type === 'opaque');
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // 1) Aynı site: önce ağ, olmazsa önbellek (güncellemeler hemen gelsin)
  if (url.origin === self.location.origin) {
    // Şifre sıfırlama kodu içeren adresleri asla önbelleğe alma
    const sensitive = url.search.includes('oobCode');

    event.respondWith(
      fetch(req)
        .then((response) => {
          if (!sensitive && cacheable(response)) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return response;
        })
        .catch(async () => {
          const hit = await caches.match(req, { ignoreSearch: true });
          if (hit) return hit;
          if (req.mode === 'navigate') {
            return (await caches.match('./index.html')) || (await caches.match('./'));
          }
          return Response.error();
        })
    );
    return;
  }

  // 2) Firebase SDK ve yazı tipleri: önbellek öncelikli, arka planda yenile
  if (STATIC_HOSTS.includes(url.hostname)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const network = fetch(req)
          .then((response) => {
            if (cacheable(response)) {
              const clone = response.clone();
              caches.open(CACHE_NAME).then((c) => c.put(req, clone));
            }
            return response;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
  }
});
