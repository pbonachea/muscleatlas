const PREFIX = 'muscleatlas-';
const CACHE = PREFIX+'__VERSION__';
const FILES = __FILES__;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('message',e=>{if(e.data?.type==='APPLY_UPDATE')e.waitUntil(self.skipWaiting());});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys()) if(k.startsWith(PREFIX)&&k!==CACHE) await caches.delete(k); await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope)) return;
  if(r.mode==='navigate') e.respondWith((async()=>{
    try {return await fetch(r,{cache:'no-store'});} catch {return (await caches.open(CACHE)).match('./index.html');}
  })());
  else if (FILES.some(f=>new URL(f,self.registration.scope).href===u.href)) e.respondWith((async()=> (await (await caches.open(CACHE)).match(r)) ?? fetch(r))());
});
