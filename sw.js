const C="dalil-v1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{
const u=new URL(e.request.url);
if(e.request.method!=="GET"||![location.hostname,"www.gstatic.com","fonts.googleapis.com","fonts.gstatic.com"].includes(u.hostname))return;
const fresh=fetch(e.request).then(async r=>{if(r.ok||r.type==="opaque")await(await caches.open(C)).put(e.request,r.clone());return r});
e.waitUntil(fresh.catch(()=>{}));
e.respondWith(e.request.mode==="navigate"?Promise.race([fresh,new Promise(ok=>setTimeout(ok,2500))]).then(r=>r||caches.match(e.request).then(h=>h||fresh)).catch(()=>caches.match(e.request)):caches.match(e.request).then(hit=>hit||fresh));
});
