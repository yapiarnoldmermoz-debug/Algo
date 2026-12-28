const prefix='algo-entrainement-';
const version=prefix+'v3';
const files=['./','index.html','accueil.css','commun.css','cours.js','bureau.js','corrections.js','explications.js','qcm.js','symboles.js','illustration.svg','isolation.js','manifest.json','icon-192.png','icon-512.png',
 'devoirs.html','bibliotheque.html','cours-espaces-vectoriels.html','cours-raisonnements.html',
 'pdf.min.mjs','pdf.worker.min.mjs'];
const urls=new Set(files.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys()){
   if(key.startsWith(prefix)&&key!==version)await caches.delete(key);
 }
 await clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!urls.has(req.url))return;
 event.respondWith((async()=>{
   const cache=await caches.open(version);
   try{
     const res=await fetch(req);
     if(res.ok&&!res.redirected)await cache.put(req,res.clone()).catch(()=>{});
     if(res.status<500)return res;
     return await cache.match(req)||res;
   }catch{return await cache.match(req)||Response.error()}
 })());
});
