self.addEventListener("install", function () {
  console.log("Agrisolo PWA instalado.");
});

self.addEventListener("fetch", function (event) {
  event.respondWith(fetch(event.request));
});