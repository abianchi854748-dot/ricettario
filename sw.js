/* Ricettario di casa: tiene una copia della pagina per aprirla anche senza rete. */
const C="ricettario-v2";
const FILES=["./","./index.html","./config.js","./firebase.js","./jspdf.umd.min.js","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(C);
    const net=fetch(e.request).then(r=>{if(r.ok)cache.put(e.request,r.clone());return r});
    net.catch(()=>{});
    try{const r=await Promise.race([net,new Promise(res=>setTimeout(res,4000))]);if(r)return r}catch(err){}
    const hit=await cache.match(e.request,{ignoreSearch:true});
    return hit||net;
  })());
});
