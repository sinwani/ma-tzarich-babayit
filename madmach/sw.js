// שומר את קבצי האתר כדי שייפתח מהר וגם בלי אינטרנט. תמיד מנסה קודם גרסה עדכנית מהרשת.
const CACHE = 'madmach-v1';
const FILES = ['./', 'index.html', 'app.js', 'style.css', 'data/course.js', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return; // פייתון וגוגל שיטס — ישר לרשת
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request)));
});
