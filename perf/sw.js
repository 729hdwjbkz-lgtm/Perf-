const V = 'plb-accueil-1';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.indexOf('plb-') === 0 && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const cle = u.origin + u.pathname; // sans le lien personnel
  e.respondWith(caches.open(V).then(c => c.match(cle).then(garde => {
    const reseau = fetch(e.request).then(r => { if (r.ok) c.put(cle, r.clone()); return r; });
    if (garde) { e.waitUntil(reseau.catch(() => {})); return garde; }
    return reseau;
  })));
});