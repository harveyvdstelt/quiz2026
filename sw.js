// Offlinestand: haalt de pagina van internet als dat lukt, en anders uit het geheugen van de telefoon.
const BAK='quiz2026-1',LETTERS='https://fonts.googleapis.com/css2?family=Bowlby+One&family=Rubik:wght@400;600;700&display=swap';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil((async()=>{const c=await caches.open(BAK);
  await c.put('./',await fetch('./',{cache:'reload'}));
  try{const r=await fetch(LETTERS);const t=await r.clone().text();await c.put(LETTERS,r);
    await Promise.allSettled([...new Set([...t.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))].map(async u=>c.put(u,await fetch(u))))}catch(x){}})())});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==BAK)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(BAK),oud=await c.match('./');
    const net=fetch(q).then(r=>{if(r.ok){c.put('./',r.clone());return r}return oud||r});net.catch(()=>{});
    if(!oud)return net;
    return Promise.race([net.catch(()=>oud),new Promise(z=>setTimeout(()=>z(oud),4000))])})());return}
  if(/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(q.url))e.respondWith(caches.match(q.url).then(r=>r||fetch(q)))});
