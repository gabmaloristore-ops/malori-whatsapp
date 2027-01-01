// Pokédex como app: guarda a página, os desenhos já vistos e a última Pokédex publicada, pra abrir sem internet.
// Página e dados: sempre da internet primeiro (versão nova chega sozinha); o guardado só entra se a internet falhar.
const C='dex-3',BASE=['./','dados.js','golpes.js','app/icone-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)));});
// apaga só os guardados antigos desta página
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^dex-/.test(x)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const guarda=(k,r)=>{const z=r.clone();return caches.open(C).then(c=>c.put(k,z)).catch(()=>{});};
const rede=(e,k,q=e.request)=>fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok)e.waitUntil(guarda(k,r));return r;}).catch(async x=>{const r=await caches.match(k);if(!r)throw x;const h=new Headers(r.headers);h.set('x-guardado','1');return new Response(r.body,{status:200,headers:h});});
const antes=e=>caches.match(e.request).then(r=>r||fetch(e.request).then(z=>{if(z.ok||z.type==='opaque')e.waitUntil(guarda(e.request,z));return z;}));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(q.mode==='navigate')return e.respondWith(rede(e,new URL('./',self.registration.scope).href,u.href.split('#')[0]));
 if(u.pathname.endsWith('/dex/pub.json'))return e.respondWith(rede(e,u.origin+u.pathname));
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(antes(e));
 if(u.origin!==location.origin)return;
 if(u.pathname.endsWith('.png'))return e.respondWith(antes(e));
 if(/\/(dados|golpes)\.js$/.test(u.pathname))return e.respondWith(rede(e,q.url));
});
