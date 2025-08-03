// Instala o Service Worker e adiciona arquivos ao cache
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open('painel-cache-v1').then(function (cache) {
      return cache.addAll([
        './',
        './index.html',
        './manifest.json',
        './icon-192.png',
        './icon-512.png',
        'https://cdn.jsdelivr.net/npm/chart.js',
        'https://www.gstatic.com/firebasejs/9.6.1/firebase-app-compat.js',
        'https://www.gstatic.com/firebasejs/9.6.1/firebase-database-compat.js'
      ]);
    })
  );
  console.log("🛠️ Service Worker instalado");
});

// Atende as requisições buscando primeiro no cache, depois na rede
self.addEventListener('fetch', function (event) {
  event.respondWith(
    caches.match(event.request).then(function (response) {
      return response || fetch(event.request);
    })
  );
});
