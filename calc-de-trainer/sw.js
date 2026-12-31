const CACHE_NAME = 'calc-de-trainer-v3';
const APP_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.webmanifest',
  './icon.svg',
  './icon-512.png',
  './privacy.html',
  './src/app.js',
  './src/ads/adBanner.js',
  './src/store/storage.js',
  './src/data/fixedDatasets.js',
  './src/data/conceptGuides.js',
  './src/engine/index.js',
  './src/engine/random.js',
  './src/engine/distractors.js',
  './src/engine/generators/diffGenerators.js',
  './src/engine/generators/intGenerators.js',
  './src/engine/generators/odeGenerators.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// 앱 파일은 온라인일 때 항상 최신 버전을 받아 자동 업데이트하고, 오프라인일 때 캐시 사용
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  const isExternalCdn = url.origin !== self.location.origin;

  if (isExternalCdn) {
    // KaTeX CDN 등 정적 외부 리소스는 캐시 우선
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        });
      })
    );
    return;
  }

  // 앱 자체 파일은 네트워크 우선 -> 실패(오프라인) 시 캐시 폴백
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
