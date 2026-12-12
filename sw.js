'use strict';
const name='ritmo-app-2043101fa26dc84f';
const base=self.registration.scope;
const home=new URL('index.html',base).href;
const files=['index.html','dance-180.png','dance-192.png','dance-512.png','app.webmanifest'].map(x=>new URL(x,base).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(name);
  await cache.addAll(files.map(s=>new Request(s,{cache:'reload',credentials:'omit'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(k=>k.startsWith('ritmo-app-')&&k!==name).map(k=>caches.delete(k)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);u.hash='';u.search='';
  const target=u.href===base?home:u.href;
  if(e.request.method!=='GET'||!files.includes(target))return;
  e.respondWith((async()=>{
    const cache=await caches.open(name);
    const hit=await cache.match(target);
    return hit||fetch(e.request);
  })());
});
