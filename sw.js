/* Service worker : tout est mis en cache pour fonctionner hors connexion. */
const VERSION = 'mission-london-v1';
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'rappels.ics',
  'css/style.css', 'js/data.js', 'js/app.js',
  'fonts/poppins-600.woff2', 'fonts/poppins-700.woff2', 'fonts/poppins-800.woff2', 'fonts/lora-italic.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-192.png', 'icons/maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Cache d'abord (rapide et hors ligne), mise à jour en arrière-plan quand il y a du réseau.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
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

self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./#accueil');
  }));
});
