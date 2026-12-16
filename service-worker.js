const CACHE='control-carretillas-shell-v1';
const ASSETS=['./','./index.html','./estilos.css','./app.js','./manifest.json'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{if(event.request.method==='GET'){event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request)));}});
