// L'identifiant public vient d'un fichier publié avec le site, jamais du lien d'une invitation.
(()=>{
 const id=k=>document.getElementById(k),session=stockage.utilisateur;
 const langue=document.documentElement.lang==='en'?'en':'fr';
 const zone=id('google'),etat=id('statut'),invite=id('invite'),retenter=id('retenterGoogle');
 let demande=0,controle,attente,validation=false,pret=false,actif=false;
 function annuler(){
  ++demande;clearTimeout(attente);controle?.abort();validation=false;
 }
 function message(texte,reessayer=false){
  etat.textContent=texte;retenter.hidden=!reessayer;
  zone.setAttribute('aria-busy',String(validation));
 }
 function echec(texte){
  annuler();zone.replaceChildren();zone.hidden=true;pret=false;
  message(texte,true);
 }
 invite.onclick=()=>{
  annuler();
  if(session){
   try{
    sessionStorage.removeItem('algo.session');
    sessionStorage.removeItem(stockage.prefix+'brouillonPhoto');
   }catch{
    message('Le navigateur bloque la déconnexion. Ferme cet onglet pour quitter ton profil.');return;
   }
  }
  location.replace('./');
 };
 if(session){
  id('connexion').classList.add('connecte');
  id('modeCompte').textContent='Google · '+(session.prenom||'Connecté');
  id('titreCompte').textContent='Compte Google';
  id('compte').textContent=session.email;
  invite.textContent='Se déconnecter et passer en invité';
  const fin=new Date(session.fin).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'});
  message((langue==='en'?'Session in this tab until ':'Session dans cet onglet jusqu’à ')+fin+'.');
  id('confidentialite').textContent='Tes données restent dans ce navigateur. En te déconnectant, tu retrouves les fichiers et les progrès de l’invité.';
  return;
 }
 function lireConfiguration(v){
  const client=v?.client_id;
  return typeof client==='string'&&/^\d{5,30}(?:-[a-z0-9-]{5,150})?\.apps\.googleusercontent\.com$/.test(client)?client:'';
 }
 function chargerGoogle(signal){
  if(window.google?.accounts?.id)return Promise.resolve(window.google.accounts.id);
  return new Promise((ok,non)=>{
   const script=document.createElement('script');
   script.src='https://accounts.google.com/gsi/client?hl='+langue;
   script.async=true;script.referrerPolicy='strict-origin-when-cross-origin';
   const stopper=()=>{script.remove();non(Error())};
   signal.addEventListener('abort',stopper,{once:true});
   script.onload=()=>{
    signal.removeEventListener('abort',stopper);
    if(window.google?.accounts?.id)ok(window.google.accounts.id);else stopper();
   };
   script.onerror=stopper;document.head.append(script);
  });
 }
 async function commencer(){
  annuler();actif=true;
  const essai=demande;
  zone.replaceChildren();zone.hidden=true;pret=false;
  if(!navigator.onLine)return echec('Hors connexion. Tu peux continuer en invité.');
  if(!window.isSecureContext||!window.crypto?.subtle)return echec('Ouvre le site en HTTPS dans un navigateur récent pour te connecter.');
  controle=new AbortController();
  const signal=controle.signal;
  attente=setTimeout(()=>{if(essai===demande)echec('Google met trop de temps à répondre. Vérifie ta connexion puis réessaie.')},15000);
  message('Préparation de la connexion…');
  try{
   const config=await fetch('./google-client.json',{signal,cache:'no-store',redirect:'error',credentials:'omit',referrerPolicy:'no-referrer'});
   if(!config.ok)throw Error();
   const client=lireConfiguration(await config.json());
   if(essai!==demande)return;
   if(!client){
    clearTimeout(attente);id('compte').textContent='Tu peux accéder aux cours et aux outils sans compte.';
    message('La connexion Google sera disponible après sa configuration.');return;
   }
   // Ne demander Google que sur l'onglet Profil, une fois la configuration validée.
   // Le bouton Google doit pouvoir identifier l’origine publiée. Masquer le chemin et les paramètres.
   document.querySelector('meta[name="referrer"]').content='strict-origin';
   id('compte').textContent='Ouvre ton profil Google ou continue sans compte.';
   const [gis,{verifier}]=await Promise.all([chargerGoogle(signal),import('./compte/identite.mjs')]);
   if(essai!==demande)return;
   const nonce=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
   gis.initialize({client_id:client,nonce,auto_select:false,ux_mode:'popup',context:'signin',
    callback:async reponse=>{
     if(essai!==demande||validation)return;
     clearTimeout(attente);validation=true;message('Vérification du compte…');
     let profil;
     try{profil=await verifier(reponse?.credential,client,nonce)}
     catch{
      if(essai===demande)echec('Compte non vérifié. Vérifie ta connexion et l’heure de ton appareil puis réessaie.');
      return;
     }
     if(essai!==demande)return;
     try{
      sessionStorage.setItem('algo.session',JSON.stringify(profil));
     }catch{
      echec('Le stockage de session est bloqué. Autorise-le pour utiliser ton compte.');return;
     }
     annuler();location.replace('profil.html');
    }
   });
   zone.hidden=false;
   const largeur=Math.max(200,Math.min(400,Math.floor(zone.clientWidth)));
   gis.renderButton(zone,{type:'standard',shape:'pill',size:'large',theme:'outline',text:'signin_with',locale:langue,width:largeur});
   // Le SDK peut insérer le cadre après le retour de renderButton.
   const afficher=()=>{
    if(essai!==demande||validation)return;
    if(!zone.querySelector('iframe')){setTimeout(afficher,150);return}
    clearTimeout(attente);pret=true;message('');
   };
   afficher();
  }catch{
   if(essai===demande)echec('Impossible de charger Google. Vérifie ta connexion ou les réglages du navigateur.');
  }
 }
 function verifierOnglet(){
  const visible=!['#calendrier','#sauvegarde','#planning'].includes(location.hash);
  if(visible&&!actif)commencer();
  if(!visible&&actif){
   annuler();actif=false;pret=false;zone.replaceChildren();zone.hidden=true;
  }
 }
 retenter.onclick=commencer;
 addEventListener('online',()=>{if(actif&&!pret&&!retenter.hidden)commencer()});
 addEventListener('offline',()=>{if(actif)echec('Hors connexion. Tu peux continuer en invité.')});
 addEventListener('hashchange',verifierOnglet);
 addEventListener('pagehide',()=>{annuler();actif=false});
 addEventListener('pageshow',e=>{if(e.persisted)verifierOnglet()});
 // L'onglet est sélectionné par profil.js avant de mesurer la largeur du bouton.
 document.addEventListener('DOMContentLoaded',verifierOnglet);
})();
