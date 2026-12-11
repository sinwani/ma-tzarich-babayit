// Service Worker: שומר את קבצי האתר בטלפון, כדי שייפתח מהר ויעבוד גם בלי אינטרנט.
// תמיד מנסה קודם את הרשת (כדי לקבל עדכונים), ורק אם אין חיבור לוקח מהעותק השמור.
const CACHE = 'mtb-v1';
const SHELL = [
  './', 'index.html', 'style.css', 'app.js', 'config.js', 'photo.jpg', 'manifest.webmanifest',
  'fonts/eyal-meir.woff2', 'icons/icon-192.png',
  'vendor/firebase-app-compat.js', 'vendor/firebase-firestore-compat.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  // רק קבצים של האתר הזה. את Firebase (שרת אחר) ואת אתר madmach לא נוגעים.
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/madmach/')) return;
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true })
        .then((hit) => hit || (req.mode === 'navigate' ? caches.match('./') : undefined)))
  );
});
