const CACHE_NAME='soteria-guide-cache-v353';
const APP_FILES=['./','./index.html','./manifest.webmanifest','./icons/soteria.svg'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_FILES)));
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('soteria-guide-cache-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('message',event=>{
 if(event.data&&event.data.type==='SOTERIA_SKIP_WAITING')self.skipWaiting();
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 const scope=new URL(self.registration.scope);
 if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE_NAME);
  try{
   const response=await fetch(request);
   if(response&&response.ok)await cache.put(request,response.clone());
   return response;
  }catch(_){
   const saved=await cache.match(request);
   if(saved)return saved;
   if(request.mode==='navigate'){
    const fallback=await cache.match(new URL('./index.html',scope).href);
    if(fallback)return fallback;
   }
   return new Response('SOTERIA is temporarily offline. Connect to the internet and try again.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});
  }
 })());
});
