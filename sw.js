// Service worker : met l'app en cache pour qu'elle marche hors ligne.
// Changer VERSION à chaque mise à jour du contenu ou du code.
const VERSION = 'cg-v26';
const FILES = [
  './', 'index.html', 'styles.css', 'app.js', 'manifest.json',
  'data/content.json', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});

// Réseau d'abord (pour avoir le contenu à jour), cache si hors ligne.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    // Pour nos propres fichiers, on revalide toujours auprès du serveur (sinon le cache HTTP de
    // GitHub Pages peut servir une ancienne version pendant 10 minutes).
    fetch(new URL(e.request.url).origin === location.origin ? new Request(e.request, { cache: 'no-cache' }) : e.request)
      .then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request))
  );
});
