// Regarder dans n'importe quelle direction sans déplacer la caméra.
function regard42(canvas,bouton,touches,sensibilite,pause,orienter,conseil){
 const libre=()=>document.pointerLockElement===canvas;
 const aide='Fais glisser la souris ou utilise J, L, I et K pour regarder.';
 const sortir=()=>{if(libre())document.exitPointerLock()};
 const regler=(x,y)=>orienter(x*Number(sensibilite.value)/100,y*Number(sensibilite.value)/100);
 function clavier(dt,appui){
  // Les touches de rotation sont indépendantes de ZQSD et des flèches.
  const horizontal=appui('j')-appui('l'),vertical=appui('i')-appui('k');
  if(horizontal||vertical)regler(horizontal*dt*2.24,vertical*dt*1.58);
 }
 function activer(){
  if(libre()){sortir();return}
  if(pause())return;
  canvas.focus({preventScroll:true});
  if(!canvas.requestPointerLock){conseil(aide);return}
  try{canvas.requestPointerLock()?.catch(()=>conseil(aide))}
  catch{conseil(aide)}
 }
 bouton.hidden=false;bouton.onclick=activer;
 document.addEventListener('pointerlockerror',()=>conseil(aide));
 document.addEventListener('pointerlockchange',()=>{
  const actif=libre();
  bouton.setAttribute('aria-pressed',String(actif));
  bouton.querySelector('span').textContent=actif?'Échap · Libérer':'Vue 360°';
  if(actif){
   if(pause())return sortir();
   conseil('Déplace la souris pour regarder. Échap libère le curseur.');
  }
 });
 document.addEventListener('mousemove',e=>{
  if(libre()&&!pause()&&(e.movementX||e.movementY))regler(-e.movementX*.0029,-e.movementY*.0029);
 });
 addEventListener('keydown',e=>{
  if(pause()||e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key.toLowerCase();
  if(!e.repeat&&k==='v'){e.preventDefault();activer()}
  if(k==='escape')sortir();
  if(!['i','j','k','l'].includes(k))return;
  if(!touches.has(k)){
   // Une pression très brève reste utilisable, même à basse cadence.
   regler(k==='j'?.068:k==='l'?-.068:0,k==='i'?.05:k==='k'?-.05:0);
  }
  touches.add(k);e.preventDefault();
 });
 addEventListener('blur',sortir);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)sortir()});
 document.addEventListener('focusin',e=>{if(e.target.closest?.('dialog'))sortir()});
 return {libre,clavier};
}
