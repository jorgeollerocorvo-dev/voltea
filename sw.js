// La app se pide siempre a la red (para tener la última versión) y el lector de texto se guarda en el móvil.
// Los precios nunca pasan por aquí.
const APP = 'voltea-app-v6', LIB = 'voltea-lib-tesseract-6.0.1';
self.addEventListener('install', e => e.waitUntil(caches.open(APP).then(c => c.addAll(['./', 'manifest.webmanifest', 'icon-192.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('voltea-') && k !== APP && k !== LIB).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) {
    e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(APP).then(c => c.put(e.request, k)); } return r; }).catch(async () => await caches.match(e.request) || await caches.match('./') || Response.error()));
  } else if (u.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(caches.open(LIB).then(async c => { const h = await c.match(e.request.url); if (h) return h; const r = await fetch(e.request.url, { mode: 'cors', credentials: 'omit' }); if (r.ok) c.put(e.request.url, r.clone()); return r; }));
  }
});
