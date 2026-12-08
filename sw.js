const C='treino-bd47650e18',F=["./", "manifest.webmanifest", "marcellus-latin-400-normal.woff2", "rubik-latin-400-normal.woff2", "rubik-latin-500-normal.woff2", "rubik-latin-700-normal.woff2", "apple-180.png", "icon-192.png", "icon-512.png", "maskable-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');
      const net=fetch(e.request).then(r=>{if(r.ok&&u.pathname===new URL('./',location).pathname)c.put('./',r.clone());return r});
      if(!old)return net;
      return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(k=>setTimeout(()=>k(old),2500))])})());
  }else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
