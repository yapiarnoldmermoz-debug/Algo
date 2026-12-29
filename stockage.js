// La session Google sélectionne les données locales de cet onglet.
// Aucun droit côté serveur ne dépend de ces valeurs.
const stockage=(()=>{
 const session=()=>{
  try{
   const u=JSON.parse(sessionStorage.getItem('algo.session'));
   if(!u)return null;
   const maintenant=Date.now();
   if(typeof u.id==='string'&&/^\d{8,40}$/.test(u.id)&&
      typeof u.email==='string'&&u.email.length<=254&&u.email.includes('@')&&
      typeof u.prenom==='string'&&Number.isSafeInteger(u.fin)&&u.fin>maintenant&&u.fin<=maintenant+3600000){
    return Object.freeze({id:u.id,prenom:u.prenom.slice(0,35),email:u.email,fin:u.fin});
   }
   sessionStorage.removeItem('algo.session');
  }catch{}
  return null;
 };
 const utilisateur=session();
 const prefix=utilisateur?'algo.'+utilisateur.id+'.':'';
 const cle=k=>prefix+k;
 // Éviter de réafficher un ancien profil après Retour, une suspension ou une déconnexion.
 const actualiser=()=>{
  const courant=session();
  if(courant?.id===utilisateur?.id&&courant?.fin===utilisateur?.fin)return;
  if(!courant)location.replace('profil.html');
  else location.reload();
 };
 addEventListener('pageshow',e=>{if(e.persisted)actualiser()});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)actualiser()});
 if(utilisateur)setTimeout(actualiser,Math.max(0,utilisateur.fin-Date.now()+100));
 return Object.freeze({prefix,utilisateur,getItem:k=>localStorage.getItem(cle(k)),setItem:(k,v)=>localStorage.setItem(cle(k),v),removeItem:k=>localStorage.removeItem(cle(k))});
})();
