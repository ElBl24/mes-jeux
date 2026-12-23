// Change ce numéro quand tu modifies un jeu, pour que les téléphones prennent la nouvelle version.
const V='mes-jeux-15',F=["index.html", "manifest.webmanifest", "icone-180.png", "icone-512.png", "qui-a-parle/index.html", "qui-a-parle/personnages.js", "il-etait-un-nom/index.html", "il-etait-un-nom/personnages.js", "nom-de-sorcier/index.html", "nom-de-sorcier/personnages.js", "qui-est-au-volant/index.html", "qui-est-au-volant/personnages.js", "a-qui-ce-ki/index.html", "a-qui-ce-ki/personnages.js", "qui-tient-le-labo/index.html", "qui-tient-le-labo/personnages.js", "qui-s-evade/index.html", "qui-s-evade/personnages.js", "qui-a-mis-les-voiles/index.html", "qui-a-mis-les-voiles/personnages.js", "nom-d-un-ninja/index.html", "nom-d-un-ninja/personnages.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mes-jeux-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url),moi=u.origin===location.origin;
  if(!moi&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
  const q=moi&&u.pathname.endsWith('/')?u.href+'index.html':e.request;
  e.respondWith(caches.match(q).then(r=>r||fetch(e.request).then(n=>{if(!moi&&(n.ok||n.type==='opaque')){const k=n.clone();caches.open(V).then(c=>c.put(e.request,k))}return n})))});
