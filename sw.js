// Change ce numéro quand tu modifies un jeu, pour que les téléphones prennent la nouvelle version.
const V='mes-jeux-16',F=["index.html", "commun.css", "commun.js", "manifest.webmanifest", "icone-180.png", "icone-512.png", "qui-a-parle/index.html", "qui-a-parle/personnages.js", "il-etait-un-nom/index.html", "il-etait-un-nom/personnages.js", "nom-de-sorcier/index.html", "nom-de-sorcier/personnages.js", "qui-est-au-volant/index.html", "qui-est-au-volant/personnages.js", "a-qui-ce-ki/index.html", "a-qui-ce-ki/personnages.js", "qui-tient-le-labo/index.html", "qui-tient-le-labo/personnages.js", "qui-s-evade/index.html", "qui-s-evade/personnages.js", "qui-a-mis-les-voiles/index.html", "qui-a-mis-les-voiles/personnages.js", "nom-d-un-ninja/index.html", "nom-d-un-ninja/personnages.js"];
// Les polices ne changent pas : elles restent dans leur propre réserve et ne sont téléchargées qu’une fois.
const P='mes-jeux-polices-1',L=["polices/figtree.woff2", "polices/bowlby-one.woff2", "polices/caprasimo.woff2", "polices/grenze-gotisch.woff2", "polices/big-shoulders-display.woff2", "polices/dela-gothic-one.woff2", "polices/lilita-one.woff2", "polices/black-ops-one.woff2", "polices/chicle.woff2", "polices/bangers.woff2"];
self.addEventListener('install',e=>e.waitUntil(Promise.all([
  caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))),
  caches.open(P).then(c=>Promise.all(L.map(f=>c.match(f).then(r=>r||c.add(f)))))]).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mes-jeux-')&&x!==V&&x!==P).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith(caches.match(u.pathname.endsWith('/')?u.href+'index.html':e.request).then(r=>r||fetch(e.request)))});
