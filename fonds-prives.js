// Une entrée par portrait et par profil du navigateur. Aucun envoi au serveur.
const fondsPrives31=(()=>{
 const cles=new Set();
 let base,chargement;
 function ouvrir(){
  if(!base)base=new Promise((ok,non)=>{
   const requete=indexedDB.open('algo-fonds-'+(stockage.prefix||'invite'),1);
   requete.onupgradeneeded=()=>requete.result.createObjectStore('videos');
   requete.onerror=()=>non(requete.error);
   requete.onblocked=()=>non(Error('Base occupée'));
   requete.onsuccess=()=>{
    const db=requete.result;
    db.onversionchange=()=>{db.close();base=chargement=null};
    ok(db);
   };
  }).catch(e=>{base=null;throw e});
  return base;
 }
 async function acces(action,code,blob){
  if(action!=='getAllKeys'&&!portraits27.choisir(code))throw Error('Portrait inconnu');
  const db=await ouvrir();
  return new Promise((ok,non)=>{
   const tx=db.transaction('videos',action.startsWith('get')?'readonly':'readwrite');
   const table=tx.objectStore('videos');
   const req=action==='getAllKeys'?table.getAllKeys():action==='put'?table.put(blob,code):table[action](code);
   tx.oncomplete=()=>ok(req.result);
   tx.onabort=()=>non(tx.error);
  });
 }
 function charger(){
  if(!chargement)chargement=acces('getAllKeys').then(liste=>{
   cles.clear();
   for(const code of liste)if(portraits27.choisir(code))cles.add(code);
  }).catch(()=>{chargement=null});
  return chargement;
 }
 async function modifier(code,blob){
  if(blob)await acces('put',code,blob);else await acces('delete',code);
  if(blob)cles.add(code);else cles.delete(code);
 }
 return {charger,modifier,contient:code=>cles.has(code),lire:code=>acces('get',code)};
})();

function apercuPortrait31({texte,enregistrer,actualiser,animation}){
 const vue=document.createElement('dialog');
 vue.id='apercu31';
 vue.setAttribute('translate','no');
 vue.setAttribute('aria-labelledby','titre31');
 vue.innerHTML=`
 <div class="affiche31">
  <div class="perso31" aria-hidden="true"></div>
  <video id="video31" muted playsinline loop hidden disablepictureinpicture disableremoteplayback></video>
  <button type="button" id="retour31">×</button>
 </div>
 <div class="menu31">
  <small id="serie31"></small><h2 id="titre31"></h2>
  <div class="ligne31"><span id="type31"></span><select id="meteo31"></select><button type="button" id="pause31" hidden></button></div>
  <p id="aide31"></p>
  <input type="file" accept="video/mp4,video/webm,.mp4,.webm" hidden id="fichier31">
  <div class="choix31"><button type="button" id="importer31"></button><button type="button" id="retirer31" hidden></button></div>
  <p id="etat31" role="status"></p>
  <button type="button" id="appliquer31"></button>
 </div>`;
 document.body.append(vue);
 const el=k=>vue.querySelector('#'+k+'31');
 const video=el('video'),champ=el('fichier'),ok=el('appliquer'),retour=el('retour');
 let selection,url,session=0,fichier=null,ecriture=false;
 const local=fondsPrives31;
 const effets=el('meteo');
 effets.onchange=()=>meteo34.changer(vue,effets.value);
 function paysage(){
  const actif=animation();
  el('type').hidden=true;effets.hidden=false;
  el('pause').hidden=!actif;
  vue.classList.remove('immobile34');
  el('pause').textContent=texte('Pause','Pause');
  if(!actif)el('etat').textContent=texte('Mouvements en pause. Vérifie « Animer le fond », les animations et les réglages de ton appareil.','Motion paused. Check background motion, animations and device settings.');
 }
 const limite=25*1024*1024;
 function occuper(oui){
  ok.disabled=el('importer').disabled=el('retirer').disabled=oui;
 }
 function nettoyer(){
  video.pause();video.onloadeddata=video.onerror=null;
  if(url){video.removeAttribute('src');video.load();URL.revokeObjectURL(url);url=null}
  video.hidden=true;
  el('pause').hidden=true;fichier=null;
  vue.classList.remove('clip31');
 }
 function fermer(){
  if(ecriture)return;
  session++;nettoyer();selection=null;vue.close();
 }
 function boutons(){
  const perso=local.contient(selection.code);
  el('retirer').hidden=!perso&&!fichier;
  el('retirer').textContent=fichier?texte('Annuler','Cancel'):texte('Retirer','Remove');
  el('importer').textContent=(perso||fichier)?texte('Changer la vidéo','Change video'):texte('Ajouter ma vidéo','Add my video');
  el('type').hidden=video.hidden;effets.hidden=!video.hidden;
  el('type').textContent=texte('Ma vidéo · sans son','My video · muted');
  el('aide').textContent=texte('MP4 ou WebM · 25 Mo et 60 s maximum. La vidéo reste dans ce navigateur et ne figure pas dans la sauvegarde.','MP4 or WebM · Up to 25 MB and 60 s. The video stays in this browser and is excluded from backups.');
  ok.textContent=texte('Enregistrer ce décor','Save background');
 }
 function pause(){
  if(video.hidden)return;
  el('pause').textContent=video.paused?texte('Lire','Play'):texte('Pause','Pause');
 }
 video.onplay=video.onpause=pause;
 el('pause').onclick=()=>{
  if(!video.hidden)return video.paused?video.play().catch(pause):video.pause();
  const fixe=vue.classList.toggle('immobile34');
  el('pause').textContent=fixe?texte('Lire','Play'):texte('Pause','Pause');
 };
 function afficher(blob,nouveau){
  nettoyer();
  if(!blob){occuper(false);boutons();paysage();return}
  const adresse=url=URL.createObjectURL(blob);
  const erreur=()=>{
   if(url!==adresse||!selection)return;
   nettoyer();occuper(false);boutons();paysage();
   el('etat').textContent=texte('Vidéo illisible ou trop longue. Essaie un autre fichier.','Unsupported or too long. Try another file.');
  };
  video.onerror=erreur;
  video.onloadeddata=()=>{
   if(url!==adresse||!selection)return;
   if(!video.videoWidth||!video.videoHeight||!(video.duration>0&&video.duration<=60))return erreur();
   video.hidden=false;el('pause').hidden=false;
   vue.classList.add('clip31');fichier=nouveau?blob:null;
   occuper(false);boutons();pause();
   if(animation())video.play().catch(pause);
   else el('etat').textContent=texte('Animations désactivées. Le site affichera le fond fixe.','Animations are off. The site will show the still background.');
  };
  video.muted=true;video.src=adresse;
  setTimeout(()=>{if(video.hidden)erreur()},15000);
 }
 async function relire(){
  const cle=++session;
  nettoyer();boutons();occuper(true);
  await local.charger();
  if(cle!==session)return;
  try{
   const contenu=local.contient(selection.code)?await local.lire(selection.code):null;
   if(cle===session)afficher(contenu,false);
  }catch{
   if(cle===session){afficher(null);el('etat').textContent=texte('Vidéo locale indisponible.','Local video unavailable.')}
  }
 }
 champ.onchange=async()=>{
  const entree=champ.files[0];champ.value='';
  if(!entree||!selection)return;
  const jeton=++session;
  el('etat').textContent='';
  if(!entree.size||entree.size>limite){
   el('etat').textContent=texte('Choisis une vidéo non vide de 25 Mo maximum.','Choose a nonempty video up to 25 MB.');return;
  }
  occuper(true);
  try{
   const h=new Uint8Array(await entree.slice(0,12).arrayBuffer());
   if(jeton!==session)return;
   const type=String.fromCharCode(...h.slice(4,8))==='ftyp'?'video/mp4':
     h[0]===26&&h[1]===69&&h[2]===223&&h[3]===163?'video/webm':'';
   if(!type||(entree.type&&entree.type!==type))throw Error();
   afficher(entree.slice(0,entree.size,type),true);
  }catch{
   if(jeton===session){occuper(false);el('etat').textContent=texte('Choisis une vidéo MP4 ou WebM valide.','Choose a valid MP4 or WebM video.')}
  }
 };
 async function modifier(blob){
  ecriture=true;retour.disabled=true;occuper(true);
  try{
   await local.modifier(selection.code,blob);
   actualiser();return true;
  }catch{
   el('etat').textContent=texte('Enregistrement impossible. Vérifie l’espace disponible ou les réglages du navigateur.','Could not save. Check storage and browser settings.');
   return false;
  }finally{ecriture=false;retour.disabled=false;occuper(false)}
 }
 el('retirer').onclick=async()=>{
  el('etat').textContent='';
  if(fichier){relire();return}
  if(!confirm(texte('Supprimer la vidéo de ce personnage sur cet appareil ?','Remove the video for this character on this device?')))return;
  if(await modifier(null))afficher(null);
 };
 el('importer').onclick=()=>champ.click();
 ok.onclick=async()=>{
  if(fichier){
   if(local.contient(selection.code)&&!confirm(texte('Remplacer la vidéo enregistrée pour ce personnage ?','Replace the saved video for this character?')))return;
   if(!await modifier(fichier))return;
  }
  const p=selection;meteo34.sauver(p,effets.value);fermer();enregistrer(p.code);
 };
 retour.onclick=fermer;
 vue.oncancel=e=>{e.preventDefault();fermer()};
 return p=>{
  selection=p;el('etat').textContent='';
  el('titre').textContent=p.titre;el('serie').textContent=p.serie;
  retour.setAttribute('aria-label',texte('Retour à la galerie','Back to gallery'));
  portraits27.habiller(vue,p);
  effets.setAttribute('aria-label',texte('Mouvement du paysage','Scenery effect'));
  effets.replaceChildren();
  for(const [id,mots] of Object.entries(meteo34.choix))effets.add(new Option(texte(...mots),id));
  effets.value=meteo34.effet(p);meteo34.poser(vue,p);meteo34.installer();
  vue.showModal();vue.scrollTop=0;relire();
 };
}
