const CACHE_NAME = "quadrachess-v1";
const ASSETS = ["./", "./index.html"]; // Add your CSS/JS file names here if separate

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("fetch", (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});
