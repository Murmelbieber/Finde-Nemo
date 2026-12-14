// Service Worker: speichert die komplette App inkl. aller Fotos für die Offline-Nutzung am Strand.
// __VERSION__ wird beim Deployment durch die Commit-ID ersetzt, damit Updates ankommen.
const CACHE='fischbingo-__VERSION__';
importScripts('data.js');
const CORE=['./','index.html','style.css','app.js','data.js','manifest.webmanifest',
 'fonts/inter.woff2','fonts/outfit.woff2',
 'i18n/ui.js','i18n/en.js','i18n/ar.js','i18n/ru.js',
 'icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png','icons/qr-share.png'];
const PICS=self.FISCHE.flatMap(f=>f.pics.map(p=>p.f));

self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...CORE,...PICS])).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('fischbingo-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
 if(req.mode==='navigate'){
  // Seite: erst Netz (für Updates), aber nur eine gültige Antwort übernehmen.
  // Bei Fehlerseite (404, Hotel-WLAN-Anmeldung), keinem Netz oder sehr langsamem Netz (4 s) kommt die gespeicherte App.
  const cached=()=>caches.match('index.html',{ignoreSearch:true});
  const net=fetch(req).then(r=>{
   if(r.type==='opaqueredirect')return r;
   if(!r.ok)throw new Error('bad');
   const copy=r.clone();caches.open(CACHE).then(c=>c.put('index.html',copy));return r});
  const slow=new Promise(res=>setTimeout(res,4000)).then(cached).then(h=>h||net);
  e.respondWith(Promise.race([net,slow]).catch(()=>cached().then(h=>h||net)));
  return;
 }
 e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).then(r=>{
  if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(req,copy))}
  return r;
 })));
});
