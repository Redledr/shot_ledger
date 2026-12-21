/* Shot Ledger service worker. Bump VERSION when shipping so old caches are dropped.
   Pages: network first (always the newest app when online, cached copy offline).
   Everything else: serve cached copy immediately, refresh it in the background. */
var VERSION='shot-ledger-dev-v55';
var ASSETS=["./index.html", "./qrcode.min.js", "./zxing.min.js", "./manifest.webmanifest", "./icon-192-v2.png", "./icon-512-v2.png", "./icon-maskable-512.png", "./favicon.svg", "../fonts/inter-latin-wght-normal.woff2", "../fonts/courier-prime-latin-400-normal.woff2", "../fonts/courier-prime-latin-700-normal.woff2"];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(ASSETS);}).then(function(){return self.skipWaiting();}));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){return k.indexOf('shot-ledger-dev-')===0&&k!==VERSION;}).map(function(k){return caches.delete(k);}));
  }).then(function(){return self.clients.claim();}));
});
self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET')return;
  if(new URL(req.url).origin!==self.location.origin)return;
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(function(r){
      if(r.ok){var copy=r.clone();caches.open(VERSION).then(function(c){c.put('./index.html',copy);});}
      return r;
    }).catch(function(){return caches.match('./index.html');}));
    return;
  }
  e.respondWith(caches.open(VERSION).then(function(c){
    return c.match(req).then(function(hit){
      var net=fetch(req).then(function(r){if(r.ok)c.put(req,r.clone());return r;}).catch(function(){return hit;});
      return hit||net;
    });
  }));
});
