const CACHE_NAME = 'stupidfy-shell-v5.3.0';
const SHELL = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', event => {
  event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME); try { await cache.addAll(SHELL); } catch(e) { console.warn('Shell cache partial:',e); } await self.skipWaiting();})());
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{const keys=await caches.keys(); await Promise.all(keys.filter(k=>k.startsWith('stupidfy-shell-')&&k!==CACHE_NAME).map(k=>caches.delete(k))); await self.clients.claim();})());
});
self.addEventListener('fetch', event => {
  const req=event.request; if(req.method!=='GET') return;
  const url=new URL(req.url); if(url.origin!==location.origin) return;
  if(req.mode==='navigate'){
    event.respondWith((async()=>{try{const fresh=await fetch(req);const cache=await caches.open(CACHE_NAME);cache.put('./index.html',fresh.clone());return fresh;}catch(e){return (await caches.match('./index.html')) || (await caches.match('./'));}})());
  } else {
    event.respondWith((async()=>{const cached=await caches.match(req);if(cached)return cached;try{const fresh=await fetch(req);if(fresh.ok){const cache=await caches.open(CACHE_NAME);cache.put(req,fresh.clone());}return fresh;}catch(e){return cached||Response.error();}})());
  }
});
