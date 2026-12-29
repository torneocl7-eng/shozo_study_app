// 宇大附中 4教科ドリル Service Worker（オフライン演習対応・ネット接続時は最新化）
const CACHE_NAME = "udai-drill-v2";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./data_japanese.js",
  "./data_japanese_drill.js",
  "./data_japanese_kanji_ext.js",
  "./data_japanese_vocab_ext.js",
  "./data_japanese_bushu.js",
  "./data_math.js",
  "./data_science.js",
  "./data_social.js",
  "./img_japanese.js",
  "./img_math.js",
  "./img_science.js",
  "./img_social.js",
  "./kanji_strokes.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch(() => {});
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML/JS so updates apply when online, falling back to cache when offline
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request).then((cached) => cached || caches.match("./index.html")))
  );
});
