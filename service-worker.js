
const CACHE_NAME = "rejaul-learning-point-v1";

const FILES_TO_CACHE = [
    "./",
    "./index.html"
];

// অ্যাপের ফাইল সংরক্ষণ
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(FILES_TO_CACHE);
        })
    );

    self.skipWaiting();
});

// পুরোনো Cache মুছে ফেলা
self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            )
        )
    );

    self.clients.claim();
});

// অফলাইনে Cache থেকে অ্যাপ চালানো
self.addEventListener("fetch", event => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then(cached => {
            return cached || fetch(event.request);
        })
    );
});
