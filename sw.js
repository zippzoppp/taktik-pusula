// Taktik Pusula - Service Worker
const CACHE_PREFIX = 'taktik-pusula-';
const CACHE_NAME = `${CACHE_PREFIX}v6`;
const SHELL = [
  './',
  './index.html',
  './styles.css',
  './firebase.js',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

const STATIC_HOSTS = ['www.gstatic.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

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
  const allowedPaths = [
    basePath,
    `${basePath}index.html`,
    `${basePath}styles.css`,
    `${basePath}firebase.js`,
    `${basePath}app.js`,
    `${basePath}manifest.json`,
    `${basePath}icon-192.png`,
    `${basePath}icon-512.png`
  ];
  return allowedPaths.includes(url.pathname);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(SHELL.map((url) => cache.add(url)))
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

    event.respondWith((async () => {
      try {
        const response = await fetch(req);
        if (!sensitive && cacheable(response) && isAllowedSameOriginAsset(url)) {
          await writeToCache(CACHE_NAME, req, response);
        }
        return response;
      } catch (_) {
        if (sensitive) {
          return Response.error();
        }
        const hit = await caches.match(req);
        if (hit) return hit;
        if (req.mode === 'navigate') {
          return (
            (await caches.match(`${basePath}index.html`)) ||
            (await caches.match(basePath)) ||
            Response.error()
          );
        }
        return Response.error();
      }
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
