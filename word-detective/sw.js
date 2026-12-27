// Newest version when online, saved copy when offline.
const C='word-detective-10',F=['./','manifest.webmanifest','fonts/readex-pro-latin-wght-normal.woff2','fonts/readex-pro-arabic-wght-normal.woff2','fonts/amiri-quran-arabic-400-normal.woff2','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('word-detective-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
const nav=q.mode==='navigate',key=nav?'./':q;
e.respondWith(nav?fetch(q).then(r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,x)))}return r}).catch(()=>caches.match(key)):caches.match(q).then(r=>r||fetch(q)))});
