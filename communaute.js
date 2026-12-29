(()=>{
 const id=k=>document.getElementById(k);
 const statut=message=>id('etatDuo').textContent=message;
 const classe=orientation.lire(),libelle=liste=>liste.map(e=>e.nom).join(' · ');
 id('niveauDuo').textContent=libelle(classe)||'Tous niveaux · Choisis ta classe sur l’accueil pour la préciser.';
 const voir=duo=>{
  id('btnDuo').setAttribute('aria-pressed',duo);id('btnPublic').setAttribute('aria-pressed',!duo);
  id('questions').hidden=duo;id('binome').hidden=!duo;
 };
 id('btnDuo').onclick=()=>voir(true);id('btnPublic').onclick=()=>voir(false);voir(location.hash!=='#questions');
 const base='https://github.com/yapiarnoldmermoz-debug/Algo/issues';
 const arbre=classement(id('niveauPublic'),mettreAJour);
 let lecture=null;
 const tag=()=>'[Entraide '+(orientation.code(arbre.selection())||'tous')+']';
 function mettreAJour(){
  lecture?.abort();id('demandes').replaceChildren();id('etatForum').textContent='';
  id('salonActif').textContent=libelle(arbre.selection())||'Tous les parcours';
  id('toutForum').href=base+'?q='+encodeURIComponent('is:issue is:open in:title "Entraide '+orientation.code(arbre.selection())+'"');
 }
 mettreAJour();
 id('lireForum').onclick=async()=>{
  mettreAJour();const selection=orientation.code(arbre.selection()),fil=id('demandes'),etat=id('etatForum');
  const req=lecture=new AbortController(),timer=setTimeout(()=>req.abort(),11000);
  etat.textContent='Lecture des dernières questions…';
  try{
   const r=await fetch('https://api.github.com/repos/yapiarnoldmermoz-debug/Algo/issues?state=open&per_page=100&sort=updated',{credentials:'omit',signal:req.signal});
   if(!r.ok)throw Error();
   for(const q of await r.json()){
    const titre=q.title?.match(/^\[Entraide ([a-zA-Z0-9.-]+)\] (.+)$/);
    if(q.pull_request||!titre||!Number.isSafeInteger(q.number))continue;
    if(selection&&titre[1]!==selection&&!titre[1].startsWith(selection+'.'))continue;
    const a=document.createElement('a');a.target='_blank';a.rel='noreferrer noopener';a.href=base+'/'+q.number;
    a.textContent=(libelle(orientation.chemin(titre[1]))||'Tous niveaux')+' · '+titre[2].slice(0,110)+' · '+q.comments+' réponse(s) ↗';fil.append(a);
   }
   etat.textContent=fil.children.length?'Choisis une question pour la lire et répondre sur GitHub.':'Aucune question pour cette sélection parmi les 100 derniers sujets ouverts.';
  }catch{if(req===lecture)etat.textContent='Liste indisponible. Consulte directement les questions sur GitHub.'}
  finally{clearTimeout(timer)}
 };
 id('rediger').onsubmit=e=>{
  e.preventDefault();const u=new URL(base+'/new');
  u.searchParams.set('title',tag()+' '+id('titrePublic').value.trim());
  u.searchParams.set('body',id('salonActif').textContent+'\n\n'+id('messagePublic').value.trim());
  window.open(u.href,'_blank','noopener,noreferrer');
 };
 const invite=new URLSearchParams(location.hash.slice(1)),initial=invite.get('duo');
 let rejoindre=/^ae[a-f0-9]{32}$/.test(initial||'')?initial:'';
 if(rejoindre){
  id('sujetInvitation').textContent='Invitation · '+(libelle(orientation.chemin(invite.get('classe')))||'Tous niveaux');
  id('inviter').hidden=true;id('rejoindre').hidden=false;
  history.replaceState(null,'',location.pathname+'#binome');
 }
 const fil=id('filDuo'),saisie=id('questionDuo'),envoi=id('saisieDuo').querySelector('[type=submit]');
 let pair,canal,pret=false,limite,photo=null,attente=false,inactivite;
 function presence(){
  clearTimeout(inactivite);
  inactivite=setTimeout(()=>{if(pret)terminer('Session fermée après 30 minutes sans message.')},1800000);
 }
 const alea=()=>'ae'+Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
 const afficherPJ=data=>{
  photo=data;id('apercuPJ').hidden=!photo;
  const img=id('apercuPJ').querySelector('img');
  if(photo)img.src=photo;else img.removeAttribute('src');
 };
 id('apercuPJ').querySelector('button').onclick=()=>afficherPJ(null);
 id('duoPhoto').onclick=()=>aidePhoto((q,img)=>{saisie.value=q;afficherPJ(img)});
 try{
  const cle=stockage.prefix+'brouillonPhoto';
  saisie.value=sessionStorage.getItem(cle)||'';sessionStorage.removeItem(cle);
 }catch{}
 function terminer(msg){
  clearTimeout(limite);
  clearTimeout(inactivite);
  // Effacer aussi l'affichage si le pair se déconnecte ou si le réseau tombe.
  const sessionOuverte=pret;
  fil.replaceChildren();fil.hidden=true;
  if(sessionOuverte){saisie.value='';afficherPJ(null)}
  id('accepter').onclick=id('refuser').onclick=null;
  const ancien=pair;canal=null;pair=null;pret=false;attente=false;
  ancien?.destroy();envoi.disabled=true;
  id('lancement').hidden=false;
  for(const k of ['accord','invitation','quitterDuo'])id(k).hidden=true;
  id('lienDuo').value='';statut(msg);
 }
 id('quitterDuo').onclick=()=>{terminer('Session terminée.');fil.replaceChildren();fil.hidden=true;saisie.value='';afficherPJ(null)};
 addEventListener('pagehide',()=>{terminer('Session fermée.');fil.replaceChildren();saisie.value='';afficherPJ(null)});
 function ajouter(q,img,moi){
  const a=document.createElement('article'),b=document.createElement('b');b.textContent=moi?'Moi':'Binôme';
  if(moi)a.className='moi';
  a.append(b,document.createTextNode(q));
  if(img){
   const image=new Image();image.loading='lazy';image.decoding='async';
   image.src=img;image.alt='Énoncé en photo';a.append(image);
   // Limiter la mémoire des photos décodées en conservant les messages texte.
   const images=fil.querySelectorAll('article img');
   if(images.length>=6)images[0].replaceWith(document.createTextNode(' · Ancienne photo retirée'));
  }
  fil.append(a);if(fil.children.length>40)fil.firstElementChild.remove();
  fil.scrollTop=fil.scrollHeight;
 }
 function acces(){
  clearTimeout(limite);pret=true;presence();id('lienDuo').value='';id('accord').hidden=true;id('invitation').hidden=true;
  envoi.disabled=false;fil.hidden=false;statut('Binôme connecté · Discussion temporaire');
 }
 function lier(c,hote){
  canal=c;
  const ferme=()=>{if(canal===c)terminer('Binôme déconnecté. Crée une nouvelle invitation si nécessaire.')};
  c.on('error',ferme);c.on('close',ferme);
  c.on('open',()=>{
   if(canal!==c)return;
   if(!hote){statut('En attente de l’accord de ton camarade…');return}
   id('accord').hidden=false;id('invitation').hidden=true;statut('');
   id('accepter').onclick=()=>{if(c===canal&&c.open){c.send({accord:true});acces()}};
   id('refuser').onclick=()=>terminer('Demande refusée. Le lien a expiré.');
  });
  let recu='',nombre=0,debut=0,messages=0;
  c.on('data',data=>{
   if(canal!==c||!data||typeof data!=='object')return;
   if(!pret){if(!hote&&data.accord===true)acces();return}
   if(Date.now()-debut>10000){debut=Date.now();nombre=0;messages=0}
   if(++nombre>500){terminer('Trop de données reçues. Session fermée.');return}
   if(typeof data.bloc==='string'){
    if(data.bloc.length>12000||recu.length+data.bloc.length>1100000){terminer('Image trop lourde.');return}
    recu+=data.bloc;return;
   }
   const img=recu;recu='';
   if(typeof data.texte!=='string'||data.texte.length>1800||img&&!/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(img))return;
   if(data.texte||img){
    if(++messages>26){terminer('Trop de messages reçus. Session fermée.');return}
    presence();ajouter(data.texte,img,false);
   }
  });
 }
 function lancer(hote){
  if(pair)return;
  if(!window.Peer||!window.RTCPeerConnection||!isSecureContext){statut('Une connexion HTTPS et un navigateur avec WebRTC sont nécessaires.');return}
  id('lancement').hidden=true;id('quitterDuo').hidden=false;fil.hidden=true;fil.replaceChildren();statut('Connexion au service d’invitation…');
  try{
   const p=pair=new Peer(alea(),{secure:true,host:'0.peerjs.com',port:443,path:'/',config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}});
   const expire=()=>{if(pair===p&&!pret)terminer('Invitation expirée ou réseau incompatible. Réessaie sur un autre réseau.')};
   limite=setTimeout(expire,26000);
   p.on('error',()=>{if(pair===p&&!pret)terminer('Connexion impossible. Vérifie le lien et ta connexion Internet.')});
   p.on('open',identifiant=>{
    if(pair!==p)return;
    clearTimeout(limite);limite=setTimeout(expire,hote?600000:120000);
    if(!hote){lier(p.connect(rejoindre,{reliable:true,serialization:'json'}),false);return}
    const u=new URL(location.pathname,location.href);u.hash='duo='+identifiant+'&classe='+orientation.code(classe);
    id('lienDuo').value=u.href;id('invitation').hidden=false;
    statut('Lien valable 10 minutes. Envoie-le à une seule personne. Le lien indique ton parcours scolaire.');
   });
   p.on('connection',c=>{
    if(!hote||pair!==p||canal||c.serialization!=='json'){c.close();return}
    lier(c,true);
   });
  }catch{terminer('Le service d’invitation est indisponible.')}
 }
 id('inviter').onclick=()=>lancer(true);id('rejoindre').onclick=()=>lancer(false);
 id('copier').onclick=async()=>{
  try{await navigator.clipboard.writeText(id('lienDuo').value);statut('Lien copié.')}
  catch{id('lienDuo').select();statut('Copie ce lien à la main.')}
 };
 id('partager').hidden=!navigator.share;
 id('partager').onclick=()=>navigator.share({title:'Réviser à deux',url:id('lienDuo').value}).catch(()=>{});
 id('saisieDuo').onsubmit=async e=>{
  e.preventDefault();if(!pret||!canal?.open||attente)return;
  const texte=saisie.value.trim(),piece=photo,c=canal;if(!texte&&!piece)return;
  if(piece?.length>1100000){statut('Image trop volumineuse. Cadre une zone plus petite.');return}
  attente=true;envoi.disabled=true;
  try{
   for(let i=0;i<(piece?.length||0);i+=12000){
    if(c!==canal||!c.open)return;
    c.send({bloc:piece.slice(i,i+12000)});
    if(i%96000===0)await new Promise(r=>setTimeout(r,25));
   }
   if(c!==canal||!c.open)return;
   c.send({texte});presence();ajouter(texte,piece,true);
   if(saisie.value.trim()===texte)saisie.value='';if(piece===photo)afficherPJ(null);
  }catch{terminer('Transmission interrompue.')}
  finally{attente=false;envoi.disabled=!pret}
 };
})();
