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
 let derniereTenue;
 window.preparerTenue=()=>{
  const nom=identite(pref),style=pref.tenues?.[nom];
  if(!['azur','rose'].includes(style)||!('serviceWorker' in navigator))return;
  const prefixe=(nom==='teo'?'teo-':'')+style+'-';
  if(derniereTenue===prefixe)return;
  derniereTenue=prefixe;
  navigator.serviceWorker.ready.then(r=>r.active?.postMessage({type:'tenue',prefixe})).catch(()=>{derniereTenue=null});
 };
 preparerTenue();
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
 let actif=null,fin,parole,attente;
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
  lecture++;arreterExtrait();
  attente?.();
  if(parole){parole=null;synthese?.cancel()}
 }
 // Web Speech n'indique pas l'âge. Seul un libellé explicite permet le mode enfant.
 const enfant=v=>/(^|[^a-z])(child|children|kid|kids|girl|boy|enfant|enfantine|fille|garçon)(?![a-z])/i.test(v.name);
 const codeVoix=v=>JSON.stringify([v.lang,v.name,v.voiceURI||'']);
 // Ces identifiants dépendent de l'appareil. Ils restent hors des sauvegardes exportées.
 const cleVoix=(id,lang)=>'voixGuide.'+lang+'.'+id;
 function choixVoix(id,lang){
  try{return stockage.getItem(cleVoix(id,lang))||'auto'}catch{return 'auto'}
 }
 function voixDisponibles(lang){
  try{
   const uniques=new Map();
   for(const v of synthese.getVoices()){
    if(v.lang.toLowerCase().split(/[-_]/)[0]===lang&&!uniques.has(codeVoix(v)))uniques.set(codeVoix(v),v);
   }
   return [...uniques.values()];
  }catch{return []}
 }
 // Examiner les deux personnages ensemble pour éviter d'attribuer la première voix aux deux.
 function repartir(liste,lang){
  const jeunes=liste.filter(enfant);
  const fille=/girl|fille|female|amelie|amélie|audrey|denise|hortense|julie|lea\b|léa\b|marie|samantha|zira|victoria|sandy/i;
  const garcon=/boy|garçon|\bmale\b|thomas|paul|henri|claude|daniel|aaron|david|george|jacques|eddy/i;
  function classer(id){
   const choix=choixVoix(id,lang);
   if(!['auto','enfant','perso'].includes(choix)){
    const v=liste.find(v=>codeVoix(v)===choix);
    return v?[{v,score:0}]:[];
   }
   const base=jeunes.length||choix==='enfant'?jeunes:liste;
   const prefere=id==='teo'?garcon:fille,autre=id==='teo'?fille:garcon;
   return base.map(v=>({v,score:(prefere.test(v.name)?6:autre.test(v.name)?-5:0)+(v.localService?2:0)+(v.default?1:0)}))
    .sort((a,b)=>b.score-a.score||codeVoix(a.v).localeCompare(codeVoix(b.v)));
  }
  const m=classer('mina'),t=classer('teo');
  let mina=m[0]?.v,teo=t[0]?.v;
  if(mina&&mina===teo){
   // Respecter un choix explicite, même quand les deux voix ont été choisies à la main.
   const marge=a=>a.length>1?a[0].score-a[1].score:Infinity;
   if(marge(m)<marge(t))mina=m[1].v;
   else if(t[1])teo=t[1].v;
  }
  return {mina,teo,commune:!!mina&&mina===teo};
 }
 // Les fichiers personnels n'entrent ni dans la sauvegarde ni dans le cache public du site.
 const cleExtrait=(id,lang,type)=>stockage.prefix+lang+'/'+id+'/'+type;
 function extrait(id,lang,type,fichier){
  const modifier=fichier!==undefined,cle=cleExtrait(id,lang,type);
  return new Promise((ok,ko)=>{
   const ouverture=indexedDB.open('algo-repliques',1);
   ouverture.onupgradeneeded=()=>ouverture.result.createObjectStore('audio');
   ouverture.onerror=()=>ko(ouverture.error);
   ouverture.onsuccess=()=>{
    const db=ouverture.result;
    try{
     const tr=db.transaction('audio',modifier?'readwrite':'readonly'),base=tr.objectStore('audio');
     const req=!modifier?base.get(cle):fichier===null?base.delete(cle):base.put(fichier,cle);
     tr.oncomplete=()=>ok(req.result);
     tr.onabort=()=>ko(tr.error);
    }catch(e){ko(e)}
    finally{db.close()}
   };
  });
 }
 // Les seules sources audio publiques possibles sont des fichiers approuvés du site.
 const voixDuSite={};
 function site(id,lang,type){return voixDuSite[lang]?.[id]?.[type]}
 let lecture=0,lecteur=null;
 function arreterExtrait(){
  if(!lecteur)return;
  const {audio,url}=lecteur;lecteur=null;
  audio.onended=audio.onerror=null;audio.pause();audio.removeAttribute('src');audio.load();
  if(url)URL.revokeObjectURL(url);
 }
 async function dire(id,lang,type,texte,victoire,etat,limiter,choix){
  couper();
  const numero=lecture;
  let fichier;
  if(choix==='perso'){
   try{fichier=await extrait(id,lang,type)}catch{}
   if(numero!==lecture)return;
  }
  const publicLocal=['perso','auto'].includes(choix)&&site(id,lang,type);
  if(!fichier&&!publicLocal){parler(id,lang,texte,victoire,etat);return}
  const echec=e=>{
   if(numero!==lecture||!lecteur)return;
   arreterExtrait();
   etat(e.name==='NotAllowedError'?(lang==='fr'?'Touche le haut-parleur pour écouter.':'Tap the speaker to listen.'):
    (lang==='fr'?'Impossible de lire cet enregistrement.':'This recording could not be played.'));
  };
  try{
   const audio=new Audio(),url=fichier?URL.createObjectURL(fichier):null;
   lecteur={audio,url};
   const debut=performance.now();
   audio.onended=()=>{if(numero===lecture){arreterExtrait();limiter(Math.max(1000,4850-(performance.now()-debut)))}};
   audio.onerror=echec;
   audio.src=url||publicLocal;
   limiter(10000);
   await audio.play();
  }catch(e){echec(e)}
 }
 function parler(id,lang,texte,victoire,etat,patienter=true){
  couper();
  const probleme=()=>etat(lang==='fr'?'Voix indisponible. Vérifie la synthèse vocale de ton appareil.':'No voice available. Check your device speech settings.');
  if(!synthese||!window.SpeechSynthesisUtterance){probleme();return}
  try{
   const choix=choixVoix(id,lang),liste=voixDisponibles(lang),duo=repartir(liste,lang),voix=duo[id],auto=choix==='auto'||choix==='perso';
   // Android peut annoncer les voix après le premier appel à getVoices().
   if(!voix&&patienter&&(!liste.length||!auto)&&synthese.addEventListener){
    const reprendre=()=>parler(id,lang,texte,victoire,etat,false);
    const verifier=()=>{if(repartir(voixDisponibles(lang),lang)[id])reprendre()};
    const delai=setTimeout(reprendre,900);
    attente=()=>{clearTimeout(delai);synthese.removeEventListener('voiceschanged',verifier);attente=null};
    synthese.addEventListener('voiceschanged',verifier);
    return;
   }
   if(!voix&&!auto){
    etat(choix==='enfant'?(lang==='fr'?'Aucune voix d’enfant indiquée en français.':'No English voice labelled as a child.'):
     (lang==='fr'?'Voix indisponible. Vérifie ton profil.':'Voice unavailable. Check your profile.'));
    return;
   }
   const son=new SpeechSynthesisUtterance(texte);
   if(voix)son.voice=voix;
   son.lang=voix?.lang||(lang==='fr'?'fr-FR':'en-US');
   son.pitch=!auto||(voix&&enfant(voix))?1:(id==='teo'?1.28:1.43)+(victoire ? .09 : 0);
   // Avec une seule voix, garder deux rythmes distincts, même si Android ignore la hauteur.
   const commune=auto&&(duo.commune||!voix);
   const rythme=commune?(id==='teo'?0.94:1.10):(id==='teo'?1.07:1.03);
   son.rate=rythme+(victoire ? .08 : 0);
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
 function montrer(type,zone,p=pref,essai=false,local=false){
  fermer();
  if(!essai&&(p.simple||!p.guide||document.body.classList.contains('concentration')||document.querySelector('#end:not([hidden])')))return;
  const id=identite(p),lang=p.interface==='en'?'en':'fr',liste=repliques[lang][type];
  if(!liste)return;
  if(type==='bonjour')compterVisite();
  const victoire=type==='bravo'||type==='objectif';
  const choix=local?'perso':choixVoix(id,lang);
  const fixe=essai||choix==='perso'||(choix==='auto'&&site(id,lang,type));
  const texte=liste[fixe?0:compte[type]++%liste.length];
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
  img.onerror=()=>{img.onerror=null;img.src=imagePersonnage(id,image,'classique')};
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
  const limiter=(delai=4850)=>{
   clearTimeout(fin);
   if(b.classList.contains('toast')||victoire)fin=setTimeout(fermer,delai);
  };
  limiter();
  if(p.voix){
   const bouton=document.createElement('button');
   bouton.type='button';bouton.className='guide-son';
   bouton.ariaLabel=lang==='fr'?'Écouter la voix':'Play voice';
   bouton.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/></svg>';
   b.querySelector('strong').after(bouton);
   let manuel=false;
   const etat=message=>{
    if(actif!==b)return;
    if(essai){
     const dejaDit=zone.id==='essaiProfil'&&document.getElementById('dispoVoix')?.textContent.startsWith(message);
     zone.querySelector('small').textContent=dejaDit?'':message;
    }
    else if(manuel){
     const note=b.querySelector('small')||document.createElement('small');
     note.textContent=message;b.querySelector('.guide-texte').append(note);
    }
    bouton.title=message;limiter();
   };
   const lire=()=>{
    if(actif!==b||!b.isConnected)return;
    if(manuel){
     bouton.removeAttribute('title');b.querySelector('small')?.remove();
     if(essai)zone.querySelector('small').textContent='';
    }
    limiter();dire(id,lang,type,texte,victoire,etat,limiter,choix);
   };
   bouton.onclick=()=>{manuel=true;lire()};
   if(essai||victoire||navigator.userActivation?.hasBeenActive)lire();
  }
 }
 window.mina=(type,zone)=>montrer(type,zone);
 window.mina.voix={
  liste:voixDisponibles,enfant,code:codeVoix,choix:choixVoix,repartir,extrait,site,
  phrase:(lang,type)=>repliques[lang][type][0],
  enregistrer:(id,lang,valeur)=>stockage.setItem(cleVoix(id,lang),valeur)
 };
 window.mina.fermer=fermer;
 window.mina.essayer=(zone,p,type='bravo',local=false)=>montrer(type,zone,{...pref,...p},true,local);
 addEventListener('pagehide',fermer);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)couper()});
 mouvement.addEventListener?.('change',()=>{if(mouvement.matches)fermer()});
})();
