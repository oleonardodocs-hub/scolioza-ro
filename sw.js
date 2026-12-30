const C='scolioza-ro-v1';
const BASE=['./','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','fonts/plus-jakarta-sans-latin-wght-normal.woff2','fonts/plus-jakarta-sans-latin-ext-wght-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('scolioza-ro-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(q,r)=>{if(r.status===200){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||q.headers.has('range'))return;
if(q.mode==='navigate'&&!/\.(pdf|docx)$/.test(u.pathname))return e.respondWith(fetch(q).then(r=>put('./',r)).catch(()=>caches.match('./')));
e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>put(q,r))))});
