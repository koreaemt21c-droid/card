/* ==================================================================
   최명재 디지털 명함 — 서비스 워커 (오프라인 지원)
   - 명함의 정적 자산을 프리캐시해서 비행기 모드에서도 명함·QR 모달이 바로 열림
   - 파일을 수정해서 배포할 때는 아래 CACHE_VERSION을 올려 주면 자동 갱신됨
   ================================================================== */
const CACHE_VERSION = 'v1.1.2-20261222';
const CACHE_NAME = 'myeongjae-card-' + CACHE_VERSION;

const PRECACHE = [
  './',
  './index.html',
  './choi.vcf',
  './manifest.webmanifest',
  './assets/profile.jpg',
  './assets/logo_box.jpg',
  './assets/PretendardVariable.woff2',
  './assets/qrcode.min.js',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

function putInCache(request, response) {
  if (!response || !response.ok || response.type !== 'basic') return;
  const copy = response.clone();
  caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
}

function scopeUrl(path) {
  return new URL(path, self.registration.scope).href;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  /* 페이지 이동(HTML): 온라인이면 네트워크 최신본, 오프라인이면 캐시된 명함
     (choi.vcf 같은 연락처 파일로의 이동은 여기서 처리하지 않고 아래 정적 자산 경로로 넘긴다
      — 캐시된 index.html을 다른 내용으로 덮어쓰지 않도록) */
  if (request.mode === 'navigate' && !/\.vcf$/i.test(url.pathname)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          putInCache(new Request(scopeUrl('./index.html')), response);
          putInCache(new Request(scopeUrl('./')), response);
          return response;
        })
        .catch(() => caches.match(scopeUrl('./index.html'), { ignoreSearch: true })
          .then((cached) => cached || caches.match(scopeUrl('./'), { ignoreSearch: true })))
    );
    return;
  }

  /* 그 밖의 정적 자산: 캐시 우선 + 뒤에서 조용히 최신본으로 갱신 */
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          putInCache(request, response);
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
