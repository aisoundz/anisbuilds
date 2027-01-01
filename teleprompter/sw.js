// Always asks the site for the newest version. Uses the saved copy only when offline.
const C='teleprompter-12', F=['./','manifest.webmanifest','icon-192.png','mediabunny-1.66.8.min.js','../inter.woff2','../city/light.js?v=1'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(k=>k.startsWith('teleprompter-')&&k!==C);
  await Promise.all(old.map(k=>caches.delete(k)));
  await self.clients.claim();
  // Version 1 pages cannot refresh themselves, so refresh them from here.
  if(old.includes('teleprompter-1'))for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{});
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  const page=e.request.mode==='navigate';
  e.respondWith(fetch(page?new Request(e.request.url,{cache:'no-store'}):e.request).then(r=>{if(r.status===200&&!r.redirected){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(page?'./':e.request,k)))}return r}).catch(()=>caches.match(page?'./':e.request)));
});
