const CACHE_NAME = "evolution-app-v2";

const urlsToCache = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./assets/mascote-feriado.jpg",
  "./assets/mascote-planos.jpg",
  "./assets/copa-fundo.jpg",
  "./assets/templates/tpl-horarios-vermelho.jpg",
  "./assets/templates/tpl-horarios-foto.jpg",
  "./assets/templates/tpl-horarios-escuro.jpg",
  "./assets/templates/tpl-horarios-foto-2.jpg",
  "./assets/templates/tpl-horarios-limpo.jpg",
  "./assets/templates/tpl-horarios-moderno.jpg",
  "./assets/templates/tpl-feriado-mascote.jpg",
  "./assets/templates/tpl-copa-mascote.jpg",
  "./assets/templates/tpl-institucional.jpg",
  "./assets/templates/tpl-planos.jpg",
  "./assets/templates/tpl-copa-campeao.jpg",
  "https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
