// فكّة: يخزن ملفات التطبيق عشان يفتح من غير نت. البيانات نفسها في localStorage مش هنا.
const C = 'fakka-v18';
const FILES = ['./', 'index.html', 'app.js?v=18', 'parser.js?v=18', 'reports.js?v=18', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'logo-96.png', 'fonts/readex-arabic.woff2', 'fonts/readex-latin.woff2', 'fonts/readex-latin-ext.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)).catch(() => {}); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
