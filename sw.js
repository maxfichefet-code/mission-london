/* Service worker : tout est mis en cache pour fonctionner hors connexion. */
const VERSION = 'mission-london-v3';
const TILES = 'mission-london-tiles'; // morceaux de carte déjà vus (gardés d'une version à l'autre)
const MAX_TILES = 4000;
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'rappels.ics',
  'css/style.css', 'js/data.js', 'js/app.js', 'vendor/leaflet/leaflet.js', 'vendor/leaflet/leaflet.css',
  'fonts/poppins-600.woff2', 'fonts/poppins-700.woff2', 'fonts/poppins-800.woff2', 'fonts/lora-italic.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-192.png', 'icons/maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-32.png'
];
// Fichiers qui changent quand on modifie l'appli : toujours la dernière version s'il y a du réseau.
const FRESH = /(\/|\.html|\.js|\.css|\.ics|\.webmanifest)$/;

self.addEventListener('install', e => {
  // cache: 'reload' = on ignore les copies gardées par le navigateur, pour ne jamais mélanger deux versions.
  e.waitUntil(caches.open(VERSION)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== TILES).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'tile.openstreetmap.org') { e.respondWith(tile(req)); return; }
  if (url.origin !== location.origin) return;
  const nav = req.mode === 'navigate';
  e.respondWith(nav || FRESH.test(url.pathname) ? fresh(req, nav) : cacheFirst(req));
});

// Réseau d'abord (3 s max), sinon la copie hors connexion.
async function fresh(req, nav) {
  const cache = await caches.open(VERSION);
  const key = nav ? 'index.html' : req;
  const fromNet = fetch(req, { cache: 'no-cache' }).then(res => {
    if (res.ok) cache.put(key, res.clone());
    return res;
  });
  const timeout = new Promise(r => setTimeout(r, 3000));
  try {
    const res = await Promise.race([fromNet, timeout]);
    if (res) return res;
  } catch (e) { /* hors connexion */ }
  const cached = await cache.match(key, { ignoreSearch: true });
  return cached || fromNet;
}

// Polices, icônes, librairie de carte : la copie locale suffit.
async function cacheFirst(req) {
  const cache = await caches.open(VERSION);
  const cached = await cache.match(req, { ignoreSearch: true });
  if (cached) return cached;
  const res = await fetch(req);
  if (res.ok) cache.put(req, res.clone());
  return res;
}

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
