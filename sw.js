self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('vg').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('install',e=>e.waitUntil(caches.open('vg').then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png']))));
