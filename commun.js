// Partagé par l’accueil et tous les jeux : mise à jour automatique, animations.
{
const accueil=document.body.dataset.accueil!==undefined,racine=accueil?'./':'../';
if('serviceWorker' in navigator&&location.protocol!=='file:'){
  const avant=!!navigator.serviceWorker.controller;let fait=false;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(avant&&accueil&&!fait){fait=true;location.reload()}});
  window.pret=navigator.serviceWorker.register(racine+'sw.js').then(r=>{
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})});return navigator.serviceWorker.ready});
}
const plateau=document.getElementById('board'),calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(plateau&&!calme){
  let n=plateau.children.length,fin=document.body.classList.contains('fin');
  new MutationObserver(()=>{const k=plateau.children.length,f=document.body.classList.contains('fin');
    if(k===n+1){const g=plateau.firstElementChild;g.querySelectorAll('.t').forEach((t,i)=>t.style.setProperty('--i',i));g.classList.add('neuf');
      if(f&&!fin)fete()}
    n=k;fin=f}).observe(plateau,{childList:true});
}
function fete(){const c=['#36b368','#ffbf3d','#ff5a3c','#6db9ff','#ffa6cf'],l=innerWidth,h=innerHeight;
  for(let i=0;i<36;i++){const p=document.createElement('i');p.className='piece';p.style.cssText=`left:${l/2}px;top:${h*.3}px;background:${c[i%c.length]}`;document.body.append(p);
    const x=(Math.random()-.5)*Math.min(l,700),y=-80-Math.random()*h*.2;
    p.animate([{transform:'none',opacity:1},{transform:`translate(${x*.7}px,${y}px) rotate(${x}deg)`,opacity:1,offset:.35,easing:'ease-in'},{transform:`translate(${x}px,${h*.6}px) rotate(${x*4}deg)`,opacity:0}],{duration:1100+Math.random()*700,easing:'ease-out'}).onfinish=()=>p.remove()}}
window.fete=()=>{if(!calme)fete()};
}
