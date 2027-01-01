// La vidéo décorative est lue localement et en sourdine. Un seul téléchargement par page,
// partagé entre le fond et le bandeau grâce à une URL blob (également hors ligne).
function filmDecor29(fond){
 const cible='.portail .tete-parcours,#accueil:not(.portail) .hero,.bandeau,section.intro';
 const src='decors/itachi-vent.mp4?v=30';
 let fichier,chargement,actif=false,personnel=null;
 const creer=()=>{
  const v=document.createElement('video');
  v.className='film29';
  v.setAttribute('aria-hidden','true');
  v.setAttribute('muted','');
  v.playsInline=true;v.muted=true;v.loop=true;v.disablePictureInPicture=true;v.disableRemotePlayback=true;
  v.poster='decors/itachi-vent.webp?v=30';
  v.addEventListener('error',()=>v.hidden=true);
  v.addEventListener('playing',()=>v.hidden=false);
  return v;
 };
 const plan=creer(),illustration=creer();
 // Garder la même phase de la boucle quand l’aperçu redevient un bandeau.
 for(const [v,autre] of [[plan,illustration],[illustration,plan]]){
  v.addEventListener('play',()=>{
   if(autre.isConnected&&autre.readyState>=2&&Math.abs(autre.currentTime-v.currentTime)>.15){
    v.currentTime=autre.currentTime;
   }
  });
 }
 const visibles=new Set();
 const observation='IntersectionObserver' in window?new IntersectionObserver(entrees=>{
  for(const e of entrees){
   if(e.isIntersecting)visibles.add(e.target);else visibles.delete(e.target);
  }
  lecture();
 }):null;
 function lecture(){
  for(const video of [plan,illustration]){
   if(!fichier||!actif||document.hidden||!video.isConnected||
     (observation&&!visibles.has(video))||!video.parentElement.getClientRects().length){
    video.pause();continue;
   }
   if(!video.src)video.src=fichier;
   if(video.paused)video.play().catch(()=>{}); // le navigateur peut imposer l’affiche fixe
  }
 }
 function placer(video,lieu){
  if(video.parentElement===lieu)return;
  observation?.unobserve(video);
  visibles.delete(video);video.pause();video.remove();
  if(lieu){
   lieu.append(video);
   observation?.observe(video);
  }
 }
 function placerPlans(){
  if(!actif)return;
  const plein=document.querySelector('#plein29[open] .ecran29');
  const reglages=document.querySelector(personnel?'#prefs[open] .pref-titre':'#prefs[open] .film-carte29');
  const examen=document.body.classList.contains('concentration')||document.querySelector('#end:not([hidden]),#quit,#v:not([hidden])');
  const bandeau=examen?null:Array.from(document.querySelectorAll(cible)).find(el=>el.getClientRects().length);
  placer(plan,plein||reglages||examen?null:fond);
  placer(illustration,plein||reglages||bandeau||null);
  lecture();
 }
 const suivi=new MutationObserver(liste=>{
  // Ne pas redessiner pendant la frappe dans un éditeur.
  const pertinent=m=>{
   if(m.type==='attributes')return m.attributeName!=='class'||m.target===document.body||m.target.id==='accueil';
   return [...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1&&
    n!==plan&&n!==illustration&&(n.matches(cible)||n.querySelector(cible)));
  };
  if(liste.some(pertinent))placerPlans();
 });
 function arreter(){
  suivi.disconnect();observation?.disconnect();visibles.clear();
  for(const v of [plan,illustration]){
   v.pause();v.remove();
   if(v.hasAttribute('src')){v.removeAttribute('src');v.load()}
  }
  chargement?.abort();chargement=null;
  if(fichier)URL.revokeObjectURL(fichier);
  fichier=null;
 }
 function actualiser(jouer,clip=null){
  if(personnel!==clip){
   if(actif)arreter();
   actif=false;personnel=clip;
   for(const v of [plan,illustration]){
    if(clip)v.removeAttribute('poster');else v.poster='decors/itachi-vent.webp?v=30';
    v.hidden=false;
   }
  }
  if(!jouer){
   if(actif)arreter();
   actif=false;return;
  }
  if(!actif){
   actif=true;
   if(personnel)fichier=URL.createObjectURL(personnel);
   suivi.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open','hidden','class']});
  }
  placerPlans();
  if(chargement||fichier)return;
  const requete=chargement=new AbortController();
  fetch(src,{signal:requete.signal}).then(r=>{
   if(!r.ok)throw Error('Indisponible');
   return r.blob();
  }).then(blob=>{
   if(!actif||chargement!==requete)return;
   fichier=URL.createObjectURL(blob);lecture();
  }).catch(()=>{}).finally(()=>{if(chargement===requete)chargement=null});
 }
 document.addEventListener('visibilitychange',lecture);
 window.addEventListener('pageshow',placerPlans);
 window.addEventListener('online',()=>{if(actif&&!fichier)actualiser(true,personnel)});
 return actualiser;
}
