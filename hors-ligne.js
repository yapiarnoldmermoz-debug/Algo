// Même point d'entrée sur les huit pages. Le service worker connaît seul les chemins téléchargeables.
(()=>{
 const nav=document.getElementById('navHorsLigne');
 if(!nav)return;
 const texte=(fr,en)=>window.optionsAlgo?.interface==='en'?en:fr;
 const possible=location.protocol!=='file:'&&'serviceWorker' in navigator&&'MessageChannel' in window;
 let inscription,etat,invite,dialogue,travail=false,onglet='outils',demande=0;
 const leger=navigator.connection?.saveData||['slow-2g','2g'].includes(navigator.connection?.effectiveType);
 // Le worker ne connaît pas les dimensions de l’écran. Lui transmettre aussi le résultat tactile.
 const mode=[leger?'leger=1':'',telephoneAlgo?'telephone=1':''].filter(Boolean).join('&');
 const obtenir=()=>{
  if(!inscription)inscription=navigator.serviceWorker.register(mode?'sw.js?'+mode:'sw.js',{updateViaCache:'none'})
    .then(()=>navigator.serviceWorker.ready).catch(async()=>{
     // Un navigateur sans réseau peut refuser une nouvelle inscription alors que le cache est prêt.
     inscription=null;
     return navigator.serviceWorker.getRegistration().catch(()=>null);
    });
  return inscription;
 };
 const expire=(operation,delai)=>new Promise((ok,non)=>{
  const timer=setTimeout(()=>non(Error('delai')),delai);
  operation.then(val=>{clearTimeout(timer);ok(val)},e=>{clearTimeout(timer);non(e)});
 });
 async function contacter(action,id){
  if(!possible)throw Error('support');
  const reg=await expire(obtenir(),90000);
  if(!reg?.active)throw Error('service');
  return new Promise((ok,non)=>{
   const canal=new MessageChannel();
   let timer;
   function finir(erreur,val){
    clearTimeout(timer);canal.port1.close();
    if(erreur)non(Error(erreur));else ok(val);
   }
   function attendre(){
    clearTimeout(timer);
    timer=setTimeout(()=>finir('delai'),action==='etat'?7500:55000);
   }
   canal.port1.onmessage=e=>{
    if(e.data.fait){
     attendre();
     statut(texte('Enregistrement','Saving')+' · '+e.data.fait+' / '+e.data.total);
    }else finir(e.data.erreur,e.data);
   };
   attendre();
   try{reg.active.postMessage({type:'horsligne35',action,id},[canal.port2])}catch{finir('service')}
  });
 }
 const pictos={
  prendre:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  retirer:'M4 6h16M9 6V3h6v3m-9 0 1 15h10l1-15M10 10v7m4-7v7',
  code:'m8 5-6 7 6 7m8-14 6 7-6 7M14 3l-4 18',
  lecteur:'M5 2h10l4 4v16H5zM14 2v6h5M8 12h8m-8 4h5',
  ocr:'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M7 9h10M7 12h7M7 15h10',
  jeu:'M4 8q0-2 3-2h10q3 0 3 2l2 10q0 4-6-2H8q-6 6-6 2zM6 11h4m-2-2v4m7-1h.2m2-2h.2',
  retour:'M5 11a7 7 0 1 1 2 6M5 5v6h6',nuage:'M7 18H6a5 5 0 1 1 1-10 6 6 0 0 1 11 1 4.5 4.5 0 0 1 0 9h-1M12 11v10m-3-3 3 3 3-3'
 };
 const svg=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+pictos[k]+'"/></svg>';
 const outils={
  code:['Python et Linux','Python and Linux','./?editeur=py','code'],
  lecteur:['Lecteur de PDF','PDF reader','bibliotheque.html#prive','lecteur'],
  ocr:['Lecture des scans en français','French scan recognition','bibliotheque.html#matieres','ocr'],
  chercheur:['Parcours du chercheur','Researcher’s journey','parcours.html','jeu'],
 };
 if(telephoneAlgo)delete outils.chercheur;
 const unit=n=>n<1000000?Math.ceil(n/1000)+texte(' ko',' kB'):(n/1000000).toLocaleString(texte('fr-FR','en'),{maximumFractionDigits:1})+texte(' Mo',' MB');
 const el=nom=>dialogue.querySelector('.'+nom+'35');
 function statut(msg,erreur=false){
  if(!dialogue)return;
  el('statut').textContent=msg;el('statut').classList.toggle('alerte35',erreur);
 }
 function reseau(){
  nav.textContent=texte('Hors connexion','Offline access')+(navigator.onLine?'':' · '+texte('actif','offline'));
  if(!dialogue)return;
  el('reseau').textContent=navigator.onLine?texte('En ligne','Online'):texte('Sans réseau','Offline');
  el('reseau').classList.toggle('coupe35',!navigator.onLine);
 }
 function badges(){
  if(!etat)return;
  for(const card of document.querySelectorAll('#guides [data-livre]')){
   const pret=etat.lots.lecteur.pret&&etat.lots['pdf-'+card.dataset.livre]?.pret;
   const b=card.querySelector('.copie35');
   if(!b)continue;
   b.classList.toggle('pret35',!!pret);
   b.textContent=pret?texte('✓ Hors ligne','✓ Offline'):texte('Hors ligne','Save offline');
   b.title=pret?texte('Gérer la copie hors connexion','Manage offline copy'):texte('Préparer ce PDF hors connexion','Prepare this PDF offline');
  }
 }
 function dessiner(){
  if(!dialogue?.open||!etat)return;
  const {lots,livres}=etat;
  const disponible=id=>lots[id].pret&&(!(id==='ocr'||id.startsWith('pdf-'))||lots.lecteur.pret);
  const n=Object.keys(livres).filter(k=>disponible('pdf-'+k)).length;
  const total=Object.values(lots).reduce((s,x)=>s+x.octets,0);
  el('bilan').hidden=false;
  el('volume').textContent=unit(total);
  el('etat').textContent=lots.base.pret?texte('Cours disponibles','Lessons available'):texte('Cours incomplets','Some lessons missing');
  el('compte').textContent=n+' / '+Object.keys(livres).length+texte(' PDF disponibles',' PDFs available');
  el('version').textContent=etat.version;
  el('lecteur').hidden=onglet!=='pdf'||lots.lecteur.pret;
  el('lecteur').textContent=texte('Le premier PDF inclut aussi le lecteur','The first PDF includes the reader')+' (+'+unit(lots.lecteur.taille-lots.lecteur.octets)+').';
  el('filtre').hidden=onglet!=='pdf';
  for(const btn of dialogue.querySelectorAll('[data-onglet]'))btn.setAttribute('aria-pressed',String(btn.dataset.onglet===onglet));
  const norm=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const mot=norm(el('filtre').value.trim());
  const liste=el('liste'),position=liste.scrollTop;
  liste.replaceChildren();
  const items=onglet==='pdf'?Object.entries(livres).map(([k,[titre,pages]])=>['pdf-'+k,titre,pages+' pages','bibliotheque.html?livre='+encodeURIComponent(k),'lecteur']):
   Object.entries(outils).map(([id,[fr,en,lien,picto]])=>[id,texte(fr,en),'',lien,picto]);
  for(const [id,titre,detail,lien,picto] of items){
   if(onglet==='pdf'&&mot&&!norm(titre).includes(mot))continue;
   const lot=lots[id],ok=disponible(id);
   const ligne=document.createElement('div');
   ligne.className='piece35'+(ok?' prete35':'');ligne.dataset.lot=id;
   ligne.innerHTML='<i>'+svg(picto)+'</i><div><strong></strong><small></small></div>';
   const nom=ligne.querySelector('strong');
   nom.textContent=titre;
   const info=ligne.querySelector('small');
   info.textContent=[detail,unit(lot.taille),ok?texte('Disponible','Ready'):lot.pret?texte('Lecteur requis','Reader needed'):lot.octets?texte('Incomplet','Partial'):''].filter(Boolean).join(' · ');
   if(ok){
    const a=document.createElement('a');
    a.href=lien;
    a.onclick=e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)dialogue.close()};
    a.textContent=texte('Ouvrir','Open');a.setAttribute('aria-label',texte('Ouvrir ','Open ')+titre);ligne.append(a);
   }
   function bouton(action){
    const b=document.createElement('button'),retrait=action==='retirer';
    b.type='button';b.dataset.action=action;b.innerHTML=svg(retrait?'retirer':'prendre');
    b.title=(retrait?texte('Retirer la copie hors connexion de ','Remove offline copy of '):texte('Enregistrer hors connexion · ','Save offline · '))+titre;
    b.setAttribute('aria-label',b.title);b.disabled=travail||!retrait&&!navigator.onLine;
    b.onclick=()=>modifier(id,action,titre);
    ligne.append(b);
   }
   if(id==='ocr'&&!lots.lecteur.pret)info.textContent+=texte(' · Lecteur en plus',' · Reader extra')+' (+'+unit(lots.lecteur.taille-lots.lecteur.octets)+')';
   if(!ok)bouton('preparer');
   if(lot.octets)bouton('retirer');
   liste.append(ligne);
  }
  if(!liste.childElementCount)liste.textContent=texte('Aucun PDF trouvé.','No PDF found.');
  liste.scrollTop=position;
 }
 async function modifier(id,action,titre){
  if(travail)return;
  const supprimer=action==='retirer';
  if(supprimer){
   const avertissement=id==='lecteur'?texte('Les PDF seront conservés. Il faudra réinstaller le lecteur pour les lire hors connexion.','PDFs are kept. You will need to reinstall the reader to open them offline.'):texte('Tes fichiers privés et ta progression sont conservés.','Your personal documents and progress are kept.');
   if(!confirm(texte('Retirer la copie locale de « ','Remove the local copy of “')+titre+texte(' » ?\n','”?\n')+avertissement))return;
  }
  travail=true;demande++;
  for(const b of dialogue.querySelectorAll('[data-action]'))b.disabled=true;
  el('maj').disabled=true;
  statut(texte('En cours… ','Working… ')+titre);
  try{
   etat=await contacter(action,id);
   statut(titre+(supprimer?texte(' · Copie retirée.',' · Copy removed.'):texte(' · Disponible hors connexion.',' · Available offline.')));
  }catch(e){
   try{etat=await contacter('etat')}catch{}
   statut(e.message==='quota'?texte('Espace insuffisant. Libère de la place et réessaie.','Insufficient storage. Free some space and try again.'):
    e.message==='occupe'?texte('Un autre téléchargement est en cours.','Another download is in progress.'):
    texte('Opération interrompue. Vérifie ta connexion puis réessaie.','Interrupted. Check your connection and try again.'),true);
  }finally{
   travail=false;el('maj').disabled=false;badges();dessiner();
   dialogue.querySelector('[data-lot="'+id+'"] :is(a,button)')?.focus({preventScroll:true});
  }
 }
 let cible;
 async function actualiser(){
  if(travail)return;
  const numero=++demande;
  if(dialogue?.open){
   el('maj').disabled=true;
   statut(texte('Vérification des fichiers sur cet appareil…','Checking files on this device…'));
   if(!etat){
    el('liste').textContent=texte('La première préparation peut prendre un moment. Tu peux fermer cette fenêtre et continuer à réviser.','Initial setup may take a moment. You can close this window and keep studying.');
   }
  }
  try{
   const bilan=await contacter('etat');
   if(numero!==demande)return;
   etat=bilan;
   badges();dessiner();
   if(!dialogue?.open)return;
   statut(navigator.onLine?texte('Enregistre les contenus avant de couper Internet.','Save content before disconnecting.'):
    texte('Sans réseau, tu peux ouvrir les contenus disponibles.','You can open saved items while offline.'));
   if(cible&&onglet==='pdf'){
    const ligne=[...el('liste').children].find(l=>l.dataset.lot==='pdf-'+cible);
    cible=null;
    ligne?.scrollIntoView({block:'center'});
    ligne?.querySelector('a,button')?.focus({preventScroll:true});
   }
  }catch(e){
   if(numero!==demande)return;
   if(!etat)el('liste').textContent=texte('Utilise le bouton ↻ pour refaire la vérification.','Use ↻ to check again.');
   statut(!possible?texte('Le stockage hors connexion nécessite un navigateur compatible et une connexion HTTPS.','Offline access requires a supported browser and HTTPS.'):
    texte('Stockage indisponible. Vérifie Internet et le stockage du navigateur, puis réessaie.','Storage unavailable. Check your connection and browser storage, then retry.'),true);
  }finally{
   if(numero===demande&&dialogue)el('maj').disabled=false;
  }
 }
 function construire(){
  dialogue=document.createElement('dialog');
  dialogue.id='horsLigne35';dialogue.setAttribute('aria-labelledby','titreHL35');
  dialogue.innerHTML=`
   <div class="bande35"><i>${svg('nuage')}</i>
    <div><h2 id="titreHL35">${texte('Hors connexion','Offline access')}</h2><span class="reseau35"></span></div>
    <button type="button" class="maj35" title="${texte('Vérifier les fichiers','Check files')}" aria-label="${texte('Vérifier les fichiers','Check files')}">${svg('retour')}</button>
    <button type="button" class="fermer35" aria-label="${texte('Fermer','Close')}" autofocus>×</button>
   </div>
   <div class="bilan35" hidden><strong class="etat35"></strong><span class="volume35"></span>
    <span class="compte35"></span><span class="version35"></span></div>
   <div class="onglets35">
    <button type="button" data-onglet="outils" aria-pressed="true">${telephoneAlgo?texte('Outils','Tools'):texte('Outils et jeu','Tools & game')}</button>
    <button type="button" data-onglet="pdf" aria-pressed="false">${texte('PDF publics','Public PDFs')}</button>
   </div>
   <input class="filtre35" type="search" placeholder="${texte('Rechercher un titre…','Search titles…')}" aria-label="${texte('Rechercher un PDF','Search PDFs')}" hidden>
   <div class="lecteur35" hidden></div>
   <div class="liste35" tabindex="0" role="region" aria-label="${texte('Contenus à télécharger','Available downloads')}"></div>
   <div class="statut35" role="status" aria-live="polite"></div>
   <details><summary>${texte('Installer et utiliser l’application','Install and use the app')}</summary>
    <button class="installer35" type="button" hidden>${texte('Installer sur cet appareil','Install on this device')}</button>
    <p>${texte('Dans Chrome, ouvre le menu ⋮ puis choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ». Sur PC, utilise aussi l’icône d’installation de la barre d’adresse.','In Chrome, open the ⋮ menu and choose Install app or Add to Home screen. On desktop, use the install icon in the address bar.')}</p>
    <p>${texte('Les cours intégrés, les exercices et les contenus enregistrés s’ouvrent dans ce navigateur. Les vidéos, les sites externes, la connexion Google et les services en ligne nécessitent Internet.','Built-in lessons, exercises and saved items work in this browser. Videos, external sites, Google sign-in and online services require Internet.')}</p>
    <p>${texte('La taille indiquée concerne les ressources du catalogue. Le navigateur peut vider son cache. Garde tes originaux. Retirer une copie ici préserve tes PDF privés et tes résultats.','The size shown covers catalogue items. Your browser may clear its cache. Keep your originals. Removing a copy here preserves private documents and results.')}</p>
   </details>`;
  document.body.append(dialogue);
  el('fermer').onclick=()=>dialogue.close();
  dialogue.onclose=()=>{
   if(document.activeElement===document.body&&nav.closest('[hidden]'))
    document.querySelector('[aria-controls="liens-explorer"]')?.focus({preventScroll:true});
  };
  el('maj').onclick=actualiser;
  el('filtre').oninput=()=>{el('liste').scrollTop=0;dessiner()};
  for(const b of dialogue.querySelectorAll('[data-onglet]'))b.onclick=()=>{
   cible=null;onglet=b.dataset.onglet;el('liste').scrollTop=0;dessiner();
  };
  el('installer').hidden=!invite;
  el('installer').onclick=async()=>{
   const p=invite;if(!p)return;
   invite=null;el('installer').hidden=true;
   try{await p.prompt()}catch{statut(texte('Utilise le menu de ton navigateur.','Use the browser menu.'),true)}
  };
 }
 function ouvrir(id){
  if(!dialogue)construire();
  cible=id;onglet=id?'pdf':'outils';el('filtre').value='';
  dialogue.querySelector('details').open=false;
  if(!dialogue.open)dialogue.showModal();
  dialogue.scrollTop=0;el('liste').scrollTop=0;
  reseau();dessiner();actualiser();
 }
 nav.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;
  e.preventDefault();ouvrir();
 });
 window.addEventListener('ouvrirhorsligne',e=>ouvrir(e.detail));
 window.addEventListener('beforeinstallprompt',e=>{
  invite=e;if(dialogue)el('installer').hidden=false;
 });
 window.addEventListener('appinstalled',()=>{invite=null;if(dialogue)el('installer').hidden=true});
 const guides=document.getElementById('guides');
 if(guides){
  new MutationObserver(badges).observe(guides,{childList:true});
  window.addEventListener('guideconsulte',actualiser);
 }
 function miseAJour(){
  reseau();dessiner();
  if(dialogue?.open||guides)actualiser();
 }
 for(const evenement of ['online','offline'])window.addEventListener(evenement,miseAJour);
 window.addEventListener('pageshow',e=>{if(e.persisted)miseAJour()});
 if(possible){
  navigator.serviceWorker.addEventListener('controllerchange',miseAJour);
  obtenir();
  if(guides)actualiser();
 }
 reseau();
 const ici=new URL(location.href);
 if(ici.searchParams.get('outil')==='horsligne'){
  ici.searchParams.delete('outil');
  history.replaceState(history.state,'',ici);
  ouvrir();
 }
})();
