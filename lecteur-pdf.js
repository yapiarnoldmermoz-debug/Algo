// PDF.js reçoit les plages demandées. Le document reste un fichier local dans IndexedDB.
async function chargerPDF(file){
 const lib=await import('./pdf.min.mjs');
 lib.GlobalWorkerOptions.workerSrc='./pdf.worker.min.mjs';
 const chunk=256*1024;
 const premier=new Uint8Array(await file.slice(0,chunk).arrayBuffer());
 const transport=new lib.PDFDataRangeTransport(file.size,premier);
 let stop=false;
 transport.abort=()=>{stop=true};
 transport.requestDataRange=async(debut,fin)=>{
  try{
   const bloc=new Uint8Array(await file.slice(debut,fin).arrayBuffer());
   if(!stop)transport.onDataRange(debut,bloc);
  }catch{
   if(!stop)chargement.destroy().catch(()=>{});
  }
 };
 const chargement=lib.getDocument({range:transport,rangeChunkSize:chunk,disableStream:true,disableAutoFetch:true,isEvalSupported:false});
 return chargement;
}
async function lirePDF(item,url,p,initiale){
 const file=item.f;
 let stop=false;
 const chargement=await chargerPDF(file);
 if(viewer!==url){chargement.destroy().catch(()=>{});return}
 task=chargement;
 const doc=await task.promise;
 if(viewer!==url)return;
 const premierFormat=(await doc.getPage(1)).getViewport({scale:1});
 if(viewer!==url)return;
 const actives=new Map(),blocs=[];
 const numero=$('pagePDF');
 numero.value=numero.min=1;numero.max=doc.numPages;
 $('surPDF').textContent='sur '+doc.numPages;
 const avance=$('avancePDF36');
 avance.max=doc.numPages;
 $('actionsPDF36').hidden=avance.hidden=$('pages').hidden=false;
 const assistant=outilsPDF.creer({doc,item,position,aller,actives,blocs});
 const depart=Math.min(doc.numPages,Math.max(1,initiale||assistant.derniere||1));
 function position(){
  let a=0,b=blocs.length-1;
  const haut=$('barrePDF').getBoundingClientRect().bottom+28;
  while(a<b){
   const milieu=(a+b)>>1;
   if(blocs[milieu].getBoundingClientRect().bottom<haut)a=milieu+1;else b=milieu;
  }
  return a+1;
 }
 function suivre(){
  const n=position();
  if(document.activeElement!==numero)numero.value=n;
  $('moins').disabled=n===1;
  $('plus').disabled=n===doc.numPages;
  avance.value=n;assistant.suivre(n);
 }
 function aller(n){
  const cible=Math.max(1,Math.min(doc.numPages,Math.trunc(n)||1));
  numero.value=cible;numero.blur();
  scrollBy({top:blocs[cible-1].getBoundingClientRect().top-$('barrePDF').offsetHeight-8,behavior:'instant'});
  suivre();
 }
 numero.onfocus=()=>numero.select();
 $('moins').onclick=()=>aller(position()-1);
 $('plus').onclick=()=>aller(position()+1);
 $('pages').onsubmit=e=>{e.preventDefault();aller(+numero.value)};
 function liberer(bloc){
  const etat=actives.get(bloc);if(!etat)return;
  actives.delete(bloc);etat.rendu?.cancel();etat.page?.cleanup();
  if(etat.canvas)etat.canvas.width=etat.canvas.height=0;
  bloc.replaceChildren();
 }
 async function afficher(bloc){
  if(actives.has(bloc)||viewer!==url||stop)return;
  const etat={};actives.set(bloc,etat);
  try{
   const page=await doc.getPage(+bloc.dataset.n);
   if(actives.get(bloc)!==etat||viewer!==url)return;
   etat.page=page;
   const brut=page.getViewport({scale:1});
   bloc.style.aspectRatio=brut.width+' / '+brut.height;
   const largeur=Math.min(1600,Math.max(850,bloc.clientWidth*devicePixelRatio));
   const viewport=page.getViewport({scale:Math.min(largeur/brut.width,2200/brut.height)});
   const canvas=etat.canvas=document.createElement('canvas');
   canvas.width=viewport.width;canvas.height=viewport.height;
   canvas.setAttribute('aria-label','Page '+bloc.dataset.n+' sur '+doc.numPages);
   bloc.replaceChildren(canvas);
   etat.rendu=page.render({canvasContext:canvas.getContext('2d'),viewport});
   await etat.rendu.promise;
   if(actives.get(bloc)===etat&&!stop)assistant.surligner(bloc);
  }catch{
   if(actives.get(bloc)===etat&&viewer===url)bloc.textContent='Page '+bloc.dataset.n+' illisible.';
  }
 }
 const obs=new IntersectionObserver(entrees=>{
  for(const e of entrees)e.isIntersecting?afficher(e.target):liberer(e.target);
 },{rootMargin:'480px 0px'});
 const frag=document.createDocumentFragment();
 for(let i=1;i<=doc.numPages;i++){
  const bloc=document.createElement('div');
  bloc.className='pageDoc';bloc.dataset.n=i;bloc.style.aspectRatio=premierFormat.width+' / '+premierFormat.height;
  blocs.push(bloc);frag.append(bloc);obs.observe(bloc);
 }
 p.replaceChildren(frag);
 // Laisser le haut de la dernière page atteindre la barre, même en format paysage.
 function ajuster(){
  const vide=innerHeight-$('barrePDF').offsetHeight-blocs[blocs.length-1].offsetHeight;
  p.style.paddingBottom=Math.max(0,vide)+'px';
 }
 ajuster();
 const taille=new ResizeObserver(ajuster);
 taille.observe(blocs[blocs.length-1]);taille.observe($('barrePDF'));
 addEventListener('resize',ajuster);
 addEventListener('scroll',suivre,{passive:true});
 if(depart>1)aller(depart);else suivre();
 $('traduire').onclick=()=>traductionPDF(doc,position(),aller);
 if(optionsAlgo.pdf)traductionPDF(doc,depart,aller);
 p.fermer=()=>{
  assistant.fermer();numero.onfocus=null;
  $('actionsPDF36').hidden=avance.hidden=true;
  $('traduire').onclick=null;stop=true;removeEventListener('scroll',suivre);obs.disconnect();
  taille.disconnect();removeEventListener('resize',ajuster);p.style.paddingBottom='';
  for(const bloc of actives.keys())liberer(bloc);
  $('moins').onclick=$('plus').onclick=$('pages').onsubmit=null;
 };
}
let veillePDF;
async function read(item,initiale){
 if(viewer)return;
 lastFocus=document.activeElement;returnY=scrollY;
 $('h').hidden=true;$('v').hidden=false;scrollTo(0,0);$('x').focus({preventScroll:true});
 // La touche Retour d’Android ferme le lecteur avant de quitter la bibliothèque.
 if(typeof CloseWatcher==='function')try{
  veillePDF=new CloseWatcher();
  veillePDF.onclose=()=>$('x').click();
 }catch{}
 const p=$('p');p.textContent='Ouverture…';$('docname').textContent=item.n;
 const url=viewer=URL.createObjectURL(item.f);$('d').href=url;$('d').download=item.n;
 if(item.f.type.startsWith('image/')){
  const img=new Image();img.alt=item.n;img.onerror=()=>{if(viewer===url)p.textContent='Image illisible.'};
  img.src=url;p.replaceChildren(img);return;
 }
 try{
  await lirePDF(item,url,p,initiale);
 }catch{if(viewer===url)p.textContent='Lecture impossible ici. Télécharge le fichier pour l’ouvrir sur ton appareil.'}
}
$('x').onclick=()=>{
 if(!viewer)return;
 veillePDF?.destroy();veillePDF=null;
 $('p').fermer?.();$('p').fermer=null;$('pages').hidden=true;$('p').replaceChildren();URL.revokeObjectURL(viewer);viewer=null;
 task?.destroy().catch(()=>{});task=null;$('d').removeAttribute('href');
 $('v').hidden=true;$('h').hidden=false;scrollTo(0,returnY);lastFocus?.focus({preventScroll:true});
};
document.addEventListener('keydown',e=>{if(!veillePDF&&e.key==='Escape'&&!$('v').hidden&&!document.querySelector('dialog[open]'))$('x').click()});
