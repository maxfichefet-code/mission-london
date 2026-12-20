/* Service worker : tout est mis en cache pour fonctionner hors connexion. */
const VERSION = 'mission-london-v2';
const TILES = 'mission-london-tiles'; // morceaux de carte déjà vus (gardés d'une version à l'autre)
const MAX_TILES = 4000;
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'rappels.ics',
  'css/style.css', 'js/data.js', 'js/app.js', 'vendor/leaflet/leaflet.js', 'vendor/leaflet/leaflet.css',
  'fonts/poppins-600.woff2', 'fonts/poppins-700.woff2', 'fonts/poppins-800.woff2', 'fonts/lora-italic.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-192.png', 'icons/maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== TILES).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Cache d'abord (rapide et hors ligne), mise à jour en arrière-plan quand il y a du réseau.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'tile.openstreetmap.org') { e.respondWith(tile(req)); return; }
  if (url.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const key = req.mode === 'navigate' ? 'index.html' : req;
    const cached = await cache.match(key, { ignoreSearch: true });
    const network = fetch(req).then(res => {
      if (res.ok && req.mode !== 'navigate') cache.put(req, res.clone());
      if (res.ok && req.mode === 'navigate') cache.put('index.html', res.clone());
      return res;
    }).catch(() => cached);
    return cached || network;
  }));
});

// Carte : on garde les morceaux déjà affichés pour pouvoir les revoir sans réseau.
async function tile(req) {
  const cache = await caches.open(TILES);
  const hit = await cache.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res.ok) {
      cache.put(req, res.clone());
      if (Math.random() < 0.02) trim(cache);
    }
    return res;
  } catch (e) {
    return new Response('', { status: 504 });
  }
}
async function trim(cache) {
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - MAX_TILES; i++) await cache.delete(keys[i]);
}

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./#accueil');
  }));
});
