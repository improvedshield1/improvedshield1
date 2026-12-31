// Service Worker: 앱 파일 Network-First, 외부 CDN(KaTeX 등) Cache-First

const APP_CACHE = 'ds-study-app-v4';
const CDN_CACHE = 'ds-study-cdn-v1';

const APP_PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './assets/icon-192.svg',
  './assets/icon-512.svg',
  './docs/01_complexity_array_kmp.md',
  './docs/02_stack_queue_list.md',
  './docs/03_tree_heap_graph.md',
  './js/config.js',
  './js/prng.js',
  './js/storage.js',
  './js/distractors.js',
  './js/engine.js',
  './js/render.js',
  './js/app.js',
  './js/data/fixed_cat1.js',
  './js/data/fixed_cat2.js',
  './js/data/fixed_cat3.js',
  './js/data/fixed_code_blanks.js',
  './js/generators/gen_cat1.js',
  './js/generators/gen_cat2.js',
  './js/generators/gen_cat3.js',
  './js/generators/gen_code_blanks.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE)
      .then((cache) => cache.addAll(APP_PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k !== APP_CACHE && k !== CDN_CACHE)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isSameOrigin = url.origin === self.location.origin;

  if (isSameOrigin) {
    // 앱 내부 파일: Network-First (HTTP 캐시 우회해 온라인 시 즉시 최신 반영, 오프라인 시 캐시 반환)
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(APP_CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
  } else {
    // 외부 CDN (KaTeX CSS/JS/Fonts 등): Cache-First
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && (response.status === 200 || response.type === 'opaque')) {
              const copy = response.clone();
              caches.open(CDN_CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);
      })
    );
  }
});
