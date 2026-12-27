const C='plecak72h-0edc7859';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'].map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plecak72h-')&&!x.startsWith('plecak72h-v2-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Strona: najpierw sieć (nowa wersja od razu), bez sieci z pamięci. Reszta: najpierw pamięć.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin===location.origin&&u.pathname.includes('/v2/'))return;
 if(e.request.mode==='navigate'||u.origin===location.origin&&/\/(index\.html)?$/.test(u.pathname)){e.respondWith(Promise.race([fetch(e.request,{cache:'no-store'}).then(n=>{if(n.ok){const k=n.clone();caches.open(C).then(c=>c.put('index.html',k))}return n}),new Promise((_,j)=>setTimeout(j,4000))]).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(n=>{if(/fonts\.g/.test(e.request.url)){const k=n.clone();caches.open(C).then(c=>c.put(e.request,k))}return n})))});
