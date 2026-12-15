/* ==========================================================================
   TAKTİK PUSULA - SERVICE WORKER (SÜRÜM: v4)
   Amaç: Yalnızca statik uygulama kabuğunu (HTML, manifest, yerel varlıklar)
   önbelleğe alır. Firebase Auth/Firestore istekleri ve kullanıcı verileri
   kesinlikle önbelleğe alınmaz.
   ========================================================================== */

const CACHE_VERSION = 'taktik-pusula-shell-v4';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

// 1. KURULUM: Hata toleranslı önbellekleme (tek dosya hatası kurulumu bozmaz)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(async (cache) => {
      await Promise.allSettled(
        SHELL_ASSETS.map((asset) =>
          cache.add(new Request(asset, { cache: 'reload' }))
        )
      );
    })
  );
  self.skipWaiting();
});

// 2. ETKİNLEŞTİRME: Eski sürüm önbellekleri temizle ve yeni sürümü anında devral
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_VERSION)
          .map((oldKey) => caches.delete(oldKey))
      )
    )
  );
  self.clients.claim();
});

// 3. AĞ İSTEKLERİ YÖNETİMİ
self.addEventListener('fetch', (event) => {
  const req = event.request;

  // Yalnızca GET isteklerini işle (POST, PUT, DELETE vb. dokunmadan geçer)
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Firebase Auth, Firestore, Google API ve diğer dış kaynakları ASLA cache'leme
  if (url.origin !== self.location.origin) return;

  // HTML / Sayfa Gezinme İstekleri: Network-First (Önce güncel sürüm, yoksa cache)
  const isNavigation =
    req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html');

  if (isNavigation) {
    event.respondWith(
      fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.ok && networkRes.type === 'basic') {
            const copy = networkRes.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put('./index.html', copy));
          }
          return networkRes;
        })
        .catch(async () => {
          const cachedPage =
            (await caches.match(req)) || (await caches.match('./index.html'));
          if (cachedPage) return cachedPage;
          return new Response(
            'Çevrimdışı mod: Sayfa önbellekte bulunamadı. Lütfen internet bağlantınızı kontrol edin.',
            {
              status: 503,
              statusText: 'Service Unavailable',
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            }
          );
        })
    );
    return;
  }

  // Diğer Yerel Statik Dosyalar (manifest.json, yerel ikon/CSS/JS): Stale-While-Revalidate
  event.respondWith(
    caches.match(req).then((cachedRes) => {
      const fetchPromise = fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.ok && networkRes.type === 'basic') {
            const copy = networkRes.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
          }
          return networkRes;
        })
        .catch(() => null);

      if (cachedRes) return cachedRes;

      return fetchPromise.then((networkRes) => {
        if (networkRes) return networkRes;
        return new Response('Kaynak çevrimdışı kullanılamıyor.', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      });
    })
  );
});
