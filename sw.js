// Taktik Pusula - Service Worker
const CACHE_PREFIX = 'taktik-pusula-';
const CACHE_NAME = `${CACHE_PREFIX}v10`;
const SHELL = [
  './',
  './index.html',
  './styles.css',
  './splash.js',
  './firebase.js',
  './app.js',
  './manifest.json',
  './montserrat.woff2',
  './favicon.svg',
  './favicon-32.png',
  './apple-touch-icon.png',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png'
];

// Uygulama ilk açılıştan sonra internetsiz çalışabilsin diye Firebase dosyaları da kurulumda saklanır.
// Sürüm numarası firebase.js içindeki adreslerle aynı olmalıdır.
const FIREBASE_SDK = ['app', 'auth', 'firestore'].map(
  (name) => `https://www.gstatic.com/firebasejs/10.12.2/firebase-${name}.js`
);

// Zayıf bağlantıda bu süre dolunca kayıtlı kopya açılır
const NETWORK_WAIT_MS = 4000;
// Bir dosya zaman aşımına uğrarsa kalanlar aynı süreyi tekrar beklemez
let slowNetworkUntil = 0;

const STATIC_HOSTS = ['www.gstatic.com'];

function getScopeBasePath() {
  try {
    const scopeUrl = new URL(self.registration.scope);
    return scopeUrl.pathname.endsWith('/') ? scopeUrl.pathname : `${scopeUrl.pathname}/`;
  } catch (_) {
    return '/';
  }
}

function isAllowedSameOriginAsset(url) {
  const basePath = getScopeBasePath();
  return SHELL.some((path) => basePath + path.slice(2) === url.pathname);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled([
        ...SHELL.map((url) => cache.add(new Request(url, { cache: 'reload' }))),
        ...FIREBASE_SDK.map((url) => cache.add(url))
      ])
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

function cacheable(response) {
  return response && (response.ok || response.type === 'opaque');
}

async function writeToCache(cacheName, req, response) {
  try {
    const cache = await caches.open(cacheName);
    await cache.put(req, response.clone());
  } catch (_) {}
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // 1) Aynı origin: hassas parametreleri asla cache'e alma veya cache'den sunma
  if (url.origin === self.location.origin) {
    const sensitive = url.searchParams.has('oobCode');
    const basePath = getScopeBasePath();

    const cachedCopy = async () => {
      const hit = await caches.match(req);
      if (hit) return hit;
      if (req.mode !== 'navigate') return null;
      return (await caches.match(`${basePath}index.html`)) || (await caches.match(basePath)) || null;
    };

    if (sensitive) {
      event.respondWith(fetch(req).catch(() => Response.error()));
      return;
    }

    // Tarayıcı önbelleğindeki eski dosya yeni dosyalarla karışmasın diye sunucuya sorulur
    const fromNetwork = fetch(req, { cache: 'no-cache' }).then(async (response) => {
      if (cacheable(response) && isAllowedSameOriginAsset(url)) {
        await writeToCache(CACHE_NAME, req, response);
      }
      return response;
    });
    event.waitUntil(fromNetwork.catch(() => {}));

    event.respondWith((async () => {
      const waitMs = Date.now() < slowNetworkUntil ? 200 : NETWORK_WAIT_MS;
      const TIMED_OUT = {};
      const waited = new Promise((resolve) => setTimeout(resolve, waitMs, TIMED_OUT));
      const first = await Promise.race([fromNetwork.catch(() => null), waited]);
      if (first === TIMED_OUT) slowNetworkUntil = Date.now() + 30000;
      else if (first) return first;
      const copy = await cachedCopy();
      if (copy) return copy;
      return fromNetwork.catch(() => Response.error());
    })());
    return;
  }

  // 2) Firebase SDK ve yazı tipleri: önbellek öncelikli, yenilemeyi yaşam döngüsüne bağla
  if (STATIC_HOSTS.includes(url.hostname)) {
    const refreshPromise = (async () => {
      try {
        const response = await fetch(req);
        if (cacheable(response)) {
          await writeToCache(CACHE_NAME, req, response);
        }
        return response;
      } catch (_) {
        return null;
      }
    })();

    event.waitUntil(refreshPromise);

    event.respondWith((async () => {
      const cached = await caches.match(req);
      if (cached) return cached;
      const netRes = await refreshPromise;
      return netRes || Response.error();
    })());
  }
});
