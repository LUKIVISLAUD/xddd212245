const base=self.registration.scope, prefix='gry-orbita-'+base+'-',cacheName=prefix+'v4.0'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./offline.html','./manifest.webmanifest','./icon-192.png','./icon-512.png']))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(!u.href.startsWith(base)||e.request.method!=='GET')return
 if(e.request.mode==='navigate'&&[base,base+'index.html'].includes(u.origin+u.pathname))e.respondWith(fetch(e.request).catch(()=>caches.open(cacheName).then(c=>c.match('./offline.html'))))
 else if(['manifest.webmanifest','icon-192.png','icon-512.png'].includes(u.href.slice(base.length)))e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request)||fetch(e.request)))
})