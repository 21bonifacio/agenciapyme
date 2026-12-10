// Generado por publicar-web.js. Cambia de versión en cada publicación para que los móviles descarguen la nueva.
const V='agenciapyme-202612101235', BASE=['./','index.html','logo.png','icono-192.png','icono-512.png','apple-touch-icon.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url), guarda=res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res};
  if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')))
    e.respondWith(fetch(r).then(guarda).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))));
  else e.respondWith(caches.match(r).then(x=>x||fetch(r).then(guarda)));
});
