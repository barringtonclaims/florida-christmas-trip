// Keeps the trip app working offline. Each build has its own cache; the old one is dropped once the new one is complete.
// FRESH files are fetched again for every build. KEEP files are named after their contents, so a copy already on the device is reused.
// version.json is never kept: it is how the app learns that a newer copy exists.
var V='florida-d49a18ff1bdd',FRESH=['./','index.html'],KEEP=["t-e11fabb60d25d26c.enc","icon-180.png","icon-512.png"];
function net(c,f){return fetch(new Request(f,{cache:'reload'})).then(function(r){if(!r.ok)throw new Error(f+' '+r.status);return c.put(f,r)})}
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){
 return KEEP.reduce(function(p,f){return p.then(function(){return caches.match(f).then(function(hit){return hit?c.put(f,hit):net(c,f)})})},Promise.resolve())
  .then(function(){return Promise.all(FRESH.map(function(f){return net(c,f)}))})}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('florida-')===0&&k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||/version\.json$/.test(u.pathname))return;
 e.respondWith(caches.open(V).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(hit){if(hit)return hit;
  return fetch(r).then(function(resp){if(resp.ok&&/\.enc$/.test(u.pathname))c.put(r,resp.clone());return resp})})}))});
