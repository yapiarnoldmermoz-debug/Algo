// Les sessions Google sont limitées à l'onglet. Les anciens brouillons restent en mode invité.
const stockage=(()=>{
 let utilisateur=null;
 try{
  const u=JSON.parse(sessionStorage.getItem('algo.session'));
  if(/^\d{8,40}$/.test(u?.id)&&u.fin>Date.now())utilisateur=u;
 }catch{}
 const prefix=utilisateur?'algo.'+utilisateur.id+'.':'';
 const cle=k=>prefix+k;
 return Object.freeze({prefix,utilisateur,getItem:k=>localStorage.getItem(cle(k)),setItem:(k,v)=>localStorage.setItem(cle(k),v),removeItem:k=>localStorage.removeItem(cle(k))});
})();
if(stockage.utilisateur){
 const verifierSession=()=>{
  try{
   const utilisateur=JSON.parse(sessionStorage.getItem('algo.session'));
   if(utilisateur?.id!==stockage.utilisateur.id||utilisateur.fin<Date.now())location.replace('profil.html');
  }catch{location.replace('profil.html')}
 };
 addEventListener('pageshow',verifierSession);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)verifierSession()});
 setTimeout(verifierSession,Math.max(0,stockage.utilisateur.fin-Date.now()+100));
}
