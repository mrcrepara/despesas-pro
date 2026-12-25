// Gestor de Despesas — funciona sem internet. Mude a versão quando atualizar os ficheiros.
const CACHE = 'gestor-despesas-pro-v701-rv3';
const FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './icon-maskable-512.png', './manifest-rv-v3.json', './rv-premium-192-v3.png', './rv-premium-512-v3.png', './rv-premium-maskable-512-v3.png', './rv-premium-apple-180-v3.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('gestor-despesas-pro-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    // páginas: tenta a rede primeiro (para receber atualizações), senão usa a cópia guardada
    if (req.mode === 'navigate') { e.respondWith(fetch(req).then((r) => { if(r.ok && !url.searchParams.has('teste')) { const c = r.clone(); caches.open(CACHE).then((x) => x.put('./index.html', c)); } return r; }).catch(() => caches.open(CACHE).then(c => c.match('./index.html')))); return; }
    e.respondWith(caches.open(CACHE).then(c => c.match(req)).then((hit) => hit || fetch(req)));
  } else if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com') || (url.hostname === 'www.gstatic.com' && url.pathname.indexOf('/firebasejs/') === 0)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(req)).then((hit) => hit || fetch(req).then((r) => { const c = r.clone(); caches.open(CACHE).then((x) => x.put(req, c)); return r; })));
  }
});
