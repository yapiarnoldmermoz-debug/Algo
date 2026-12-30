// Affichage partagé par les cours, les exercices et le jeu. Le jeu n'a pas de panneau de réglages.
(()=>{
 const pref=window.optionsAlgo||{personnage:'mina',interface:'fr',animation:true,guide:true,voix:true};
 if(!window.optionsAlgo){
  try{Object.assign(pref,JSON.parse(stockage.getItem('preferences7')))}catch{}
  window.optionsAlgo=pref;
 }
 const mouvement=matchMedia('(prefers-reduced-motion: reduce)');
 const anime=p=>p.animation&&!mouvement.matches;
 const identite=p=>p.personnage==='teo'?'teo':'mina';
 window.imagePersonnage=(nom,action='repos',style=pref.tenues?.[nom])=>
  'mina/'+(nom==='teo'?'teo-':'')+(['azur','rose'].includes(style)?style+'-':'')+action+'.webp';
 const repliques={
  fr:{
   bonjour:['Bienvenue ! On révise ensemble ?','Te revoilà ! Ça me fait trop plaisir !','Salut ! On commence par quoi ?'],
   courage:['Allez, tu peux le faire !','Tu y es presque ! Continue !','On prend notre temps. Tu vas y arriver !'],
   bravo:['Youpi ! Tu as réussi !','Ouah, bravo ! Tu assures !','Trop fort ! On fait la danse de la victoire ?'],
   objectif:['Objectif atteint ! On a réussi !','Youpi ! Défi relevé !','Bravo ! Ça mérite une danse !']
  },
  en:{
   bonjour:['Welcome! Shall we study together?','Yay! You’re back!','Hello! Where shall we start?'],
   courage:['Come on, you can do it!','So close! Keep going!','Take your time. You’ve got this!'],
   bravo:['Yay! You did it!','Wow! Great job!','Time for a victory dance!'],
   objectif:['You reached your goal!','Yay! Challenge complete!','Amazing! Let’s dance!']
  }
 };
 let actif=null,fin,parole;
 const synthese=window.speechSynthesis;
 const compte={bonjour:0,courage:0,bravo:0,objectif:0};
 // La page d'accueil est construite après le chargement de ce script.
 let visiteComptee=false;
 function compterVisite(){
  if(visiteComptee||!document.querySelector('#accueil'))return;
  visiteComptee=true;
  try{
   const n=Number(stockage.getItem('visitesAlgo'));
   if(Number.isSafeInteger(n)&&n>0)compte.bonjour=n;
   stockage.setItem('visitesAlgo',compte.bonjour+1);
  }catch{}
 }
 function couper(){
  if(parole){parole=null;synthese?.cancel()}
 }
 // Les noms des voix varient selon Android, Windows et macOS.
 function choisirVoix(id,lang){
  const voix=synthese.getVoices().filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===lang);
  const fille=/girl|fille|female|amelie|amélie|audrey|denise|hortense|julie|lea\b|léa\b|marie|samantha|zira|victoria|sandy/i;
  const garcon=/boy|garçon|\bmale\b|thomas|paul|henri|claude|daniel|aaron|david|george|jacques|eddy/i;
  const prefere=id==='teo'?garcon:fille,autre=id==='teo'?fille:garcon;
  const points=v=>(/child|enfant|kid|girl|boy/i.test(v.name)?10:0)+(prefere.test(v.name)?6:autre.test(v.name)?-5:0)+(v.localService?2:0)+(v.default?1:0);
  return voix.sort((a,b)=>points(b)-points(a))[0];
 }
 function parler(id,lang,texte,victoire,etat){
  couper();
  const probleme=()=>etat(lang==='fr'?'Voix indisponible. Vérifie la synthèse vocale de ton appareil.':'No voice available. Check your device speech settings.');
  if(!synthese||!window.SpeechSynthesisUtterance){probleme();return}
  try{
   const son=new SpeechSynthesisUtterance(texte);
   const voix=choisirVoix(id,lang);
   if(voix)son.voice=voix;
   son.lang=voix?.lang||(lang==='fr'?'fr-FR':'en-US');
   const jeune=voix&&/child|enfant|kid|girl|boy/i.test(voix.name);
   son.pitch=(jeune?1.04:id==='teo'?1.28:1.43)+(victoire ? .09 : 0);
   son.rate=(id==='teo'?1.07:1.03)+(victoire ? .08 : 0);
   son.volume=.88;
   son.onend=()=>{if(parole===son)parole=null};
   son.onerror=e=>{
    if(parole!==son)return;
    parole=null;
    if(e.error==='not-allowed')etat(lang==='fr'?'Touche le haut-parleur pour écouter.':'Tap the speaker to listen.');
    else if(!['canceled','interrupted'].includes(e.error))probleme();
   };
   parole=son;synthese.speak(son);
  }catch{parole=null;probleme()}
 }
 function fermer(){
  clearTimeout(fin);couper();
  if(actif){actif.remove();actif=null}
 }
 function montrer(type,zone,p=pref,essai=false){
  fermer();
  if(!essai&&(!p.guide||document.body.classList.contains('concentration')||document.querySelector('#end:not([hidden])')))return;
  const id=identite(p),lang=p.interface==='en'?'en':'fr',liste=repliques[lang][type];
  if(!liste)return;
  if(type==='bonjour')compterVisite();
  const victoire=type==='bravo'||type==='objectif';
  const texte=liste[compte[type]++%liste.length];
  const nom=p.nomsGuides?.[id],b=document.createElement('aside');
  actif=b;
  const animeIci=anime(p);
  const image=animeIci?(victoire?'bravo':type):'repos';
  b.className='mina '+(victoire?'bravo':type)+(animeIci&&victoire?' danse':'');
  b.setAttribute('role','status');
  b.innerHTML='<div class="guide-scene"><img width="88" height="98" alt=""></div><div class="guide-texte"><strong></strong><span></span></div><button type="button" class="guide-fermer">×</button>';
  b.querySelector('strong').textContent=typeof nom==='string'&&nom.trim()?nom.trim().slice(0,18):id==='teo'?'Téo':'Mina';
  b.querySelector('span').textContent=texte.replace(/ ([!?])/g,'\u00a0$1');
  const img=b.querySelector('img');
  img.onerror=()=>{img.onerror=null;img.src=imagePersonnage(id,'repos','classique')};
  img.src=imagePersonnage(id,image,p.tenues?.[id]);
  const fermerBtn=b.querySelector('.guide-fermer');
  fermerBtn.ariaLabel=lang==='fr'?'Fermer':'Close';fermerBtn.onclick=fermer;
  const dialogue=zone?.closest('dialog');
  if(zone){
   (zone.querySelector('.interieur-cartes')||zone).append(b);
   if(dialogue){
    dialogue.addEventListener('close',()=>{if(actif===b)fermer()},{once:true});
    // Attendre que le score et la correction aient pris leur place sur les petits écrans.
    if(victoire&&!essai)requestAnimationFrame(()=>{
     if(actif===b&&dialogue.open)b.scrollIntoView({block:'nearest'});
    });
   }
  }else{
   const ancre=document.querySelector('#accueil .hero,#lecon .bandeau,.lecture-longue .bandeau');
   if(!victoire&&ancre)ancre.after(b);
   else{b.classList.add('toast');document.body.append(b)}
  }
  const limiter=()=>{
   clearTimeout(fin);
   if(b.classList.contains('toast')||victoire)fin=setTimeout(fermer,4850);
  };
  if(p.voix){
   const bouton=document.createElement('button');
   bouton.type='button';bouton.className='guide-son';
   bouton.ariaLabel=lang==='fr'?'Écouter la voix':'Play voice';
   bouton.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg>';
   b.querySelector('strong').after(bouton);
   const etat=message=>{
    if(actif!==b)return;
    if(essai)zone.querySelector('small').textContent=message;
    bouton.title=message;limiter();
   };
   const lire=()=>{if(actif===b&&b.isConnected){limiter();parler(id,lang,texte,victoire,etat)}};
   bouton.onclick=lire;
   if(essai||victoire||navigator.userActivation?.hasBeenActive)lire();
  }
  limiter();
 }
 window.mina=(type,zone)=>montrer(type,zone);
 window.mina.fermer=fermer;
 window.mina.essayer=(zone,p)=>montrer('bravo',zone,{...pref,...p},true);
 addEventListener('pagehide',fermer);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)couper()});
 mouvement.addEventListener?.('change',()=>{if(mouvement.matches)fermer()});
})();
