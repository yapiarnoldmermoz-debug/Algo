// La voix, les sous-titres et la bouche suivent la même piste. Si le navigateur
// refuse la lecture, la discussion reste lisible et le bouton active le son.
function reunion42(){
 const dialogues=[[0.32, "awa", "Bon, on présente la nouvelle page des cours demain."],
  [3.5, "marc", "Oui, regardez. Sur mon téléphone, la photo dépasse de la carte. Et le titre, là, il est coupé."],
  [9.61, "lea", "Ah, je vois pourquoi ! J’ai fixé la largeur de la photo. Je vais la limiter à celle de la carte."],
  [15.21, "awa", "D’accord. Et pour éviter que la photo soit déformée ?"],
  [19.17, "lea", "Je laisse la hauteur en automatique. Comme ça, l’image garde ses proportions."],
  [24.03, "ines", "Ah oui, c’est mieux ! Par contre, avec le clavier, je n’arrive pas à ouvrir le cours."],
  [29.64, "lea", "C’est juste du texte pour l’instant. Je vais en faire un vrai lien. Tu peux réessayer ?"],
  [34.29, "ines", "Alors… Tabulation, puis Entrée. Ça marche, le cours s’ouvre !"],
  [39.74, "awa", "Parfait ! On vérifie les autres cartes ensemble, et demain, on sera prêts pour la démo."]];
 const duree=45.35,levres='0000000000239fb30000000000004cb4058f8afa51bfbbca6ff721efe9545d6042ad932126fe98a6200000000000dffa410001abdffc89610000000000149d7882698932bfc64000000003a427b33cd57b921ff636dac72572100100000000000098794167d712100000006de72000075bb22934a40000000001ffff8628a6ef90841019b710000000000000024bf62a7246b8cdb9fdb8bfc7fada116b219862000000000000059fdfbfebcdced218b85209ca567ca9aeaea01a6110100000028ff104effc8100000000000009f7016948b7465102a912a98d711397004887333139cd720079522afa8877764000000000087dfceea83ec109fe308fdba5506ddee62fddca0226201100000001aedd9578b752000000008ffffffda54201dfc7144e42bb168233375100000000002ffe978dfb70000000000133ceeeffd8100000000000000000ee5208feb221000000de9cf318c329dd878acb8000000056bccee68a310dfffffe66adb9bca02aeb210000000025aff96bfc527d50cfd231079cbb93019510000000000078ffbffec49fcadd977afd9a9630000000000003ec1ff9cfa54ec8685300000000000000fffffffc221000000000000018ff98bbdeb576beda720000000000003dea50000deb254bda40000000000000057ffffff62666200002cea04e93464aca6311110000000df75433ba7200000000000009fb79fc576226959d639d8123002be82002006ba5433aa85552000004dd339768da93000484355692133881018c9c61375443100000000000';
 const personnes={
  awa:['Awa','Cheffe de projet','#75efcf'],ines:['Inès','Designer','#ffd08b'],
  lea:['Léa','Développeuse','#beadff'],marc:['Marc','Testeur','#8ad9ff']
 };
 const id=n=>document.getElementById(n+'42'),panel=id('reunion'),badge=id('locutrice');
 const voix=id('voix'),bouton=id('pause'),audio=new Audio();
 audio.preload='none';audio.volume=.82;
 let ici=false,pause=false,fini=false,bloque=false,muet=false,demande=false;
 let temps=0,avant=null,index=-1,sequence=0;
 try{muet=stockage.getItem('jeu.silence42')==='1'}catch{}
 const titre=(b,t)=>{b.title=t;b.setAttribute('aria-label',t)};
 function controles(){
  titre(voix,bloque?'Activer les voix':muet?'Rétablir les voix':'Couper les voix');
  titre(bouton,fini?'Rejouer la discussion':pause?'Reprendre la discussion':'Suspendre la discussion');
  voix.classList.toggle('activer42',bloque);
  voix.dataset.muet=String(muet||bloque);
  bouton.dataset.etat=fini?'fin':pause?'pause':'lecture';
  panel.classList.toggle('fin42',fini);
  audio.muted=muet;
 }
 function lire(){
  if(!ici||pause||fini||demande||!audio.paused)return;
  if(!audio.src){audio.preload='auto';audio.src='jeu/reunion.mp3'}
  const essai=++sequence;
  demande=true;
  // Une reprise normale n’a pas besoin de requête HTTP par plage.
  if(Math.abs(audio.currentTime-temps)>.18)audio.currentTime=temps;
  audio.play().then(()=>{
   if(essai!==sequence)return;
   demande=false;bloque=false;controles();
  }).catch(()=>{
   if(essai!==sequence)return;
   demande=false;bloque=true;controles();
  });
 }
 function suspendre(){
  if(!audio.paused&&!bloque)temps=audio.currentTime;
  ++sequence;demande=false;
  audio.pause();avant=null;badge.hidden=true;
 }
 function phrase(i){
  if(index===i)return;
  index=i;
  const [,qui,texte]=dialogues[i], [nom,poste,couleur]=personnes[qui];
  id('nom').textContent=nom;id('poste').textContent=poste;
  id('ligne').textContent=texte;
  panel.style.setProperty('--teinte',couleur);badge.style.setProperty('--teinte',couleur);
 }
 function terminer(){
  if(fini)return;
  suspendre();fini=true;temps=duree;
  id('nom').textContent='Réunion terminée';id('poste').textContent='';
  id('ligne').textContent='Rejouer la discussion';
  controles();
 }
 audio.onended=terminer;
 voix.onclick=()=>{
  if(bloque){
   bloque=false;muet=false;
   if(!pause)lire();
  }else muet=!muet;
  try{stockage.setItem('jeu.silence42',muet?'1':'0')}catch{}
  controles();
 };
 bouton.onclick=()=>{
  if(fini){
   fini=false;pause=false;temps=0;index=-1;phrase(0);
  }else pause=!pause;
  if(pause)suspendre();else{bloque=false;lire()}
  controles();
 };
 function afficher(active){
  if(active===ici)return;
  ici=active;panel.hidden=!ici;
  if(!ici){suspendre();return}
  if(index<0)phrase(0);
  controles();lire();
 }
 addEventListener('pagehide',()=>afficher(false));
 document.addEventListener('visibilitychange',()=>{if(document.hidden)afficher(false)});
 document.addEventListener('focusin',e=>{if(e.target.closest?.('dialog'))afficher(false)});
 function actualiser(ms){
  if(!ici||pause||fini)return;
  if(!bloque&&!audio.paused)temps=audio.currentTime;
  else if(bloque&&avant!==null)temps+=Math.max(0,ms-avant)/1000;
  avant=ms;
  if(temps>=duree){terminer();return}
  let i=0;
  while(i<dialogues.length-1&&temps>=dialogues[i+1][0])i++;
  phrase(i);
 }
 function etat(){
  const parle=ici&&!pause&&!fini&&temps>.24;
  const qui=parle?dialogues[index][1]:null;
  const ouverture=parle?parseInt(levres[Math.floor(temps*25)]||'0',16)/15:0;
  return {qui,ouverture,temps,index};
 }
 function pointer(tete,projeter){
  const p=ici&&!fini&&!pause&&tete&&projeter(tete,.236);
  badge.hidden=!p||p[1]<95||p[1]>innerHeight-181||p[0]<22||p[0]>innerWidth-22;
  if(!badge.hidden){
   badge.style.left=p[0]+'px';badge.style.top=p[1]+'px';
  }
 }
 return {afficher,actualiser,etat,pointer};
}
