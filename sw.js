// Service worker: juego disponible sin conexión (PWA). Red primero, caché de respaldo.
const CACHE = 'ahoracaigo3d-v35';
const BASE = ['./', 'index.html', 'js/app.js', 'js/fiel161.js', 'js/huellas162.js', 'js/plato162.js', 'js/mosca162.js', 'js/faldon162.js', 'js/tableta162.js', 'js/cabecera162.js', 'js/creditos162.js', 'js/promos162.js', 'js/presentador162.js', 'js/comentarios162.js', 'assets/app.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'voz/index.json', 'voz/q/index.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok && (u.pathname.includes('/voz/') || BASE.some(b => u.pathname.endsWith(b.replace('./', ''))))) { const c = r.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); } return r; }).catch(() => caches.match(e.request)));
});
