// La reprise ne contient que des identifiants du catalogue et une position de lecture.
const lectureLocale=(()=>{
 const cle='lecture10',fiches={
  thermo:['Thermodynamique','Gaz parfaits','cours-thermodynamique.html'],
  logique:['Logique','Récurrence et contraposée','cours-raisonnements.html'],
  espaces:['Algèbre','Espaces vectoriels','cours-espaces-vectoriels.html']
 };
 function reference(code,i){
  if(!Number.isInteger(i)||i<0)return null;
  if(Object.hasOwn(fiches,code)&&i===0)return fiches[code];
  if(!Object.hasOwn(chapitres,code)||!chapitres[code][i]||chapitres[code][i]==='Synthèse')return null;
  return [matieres[code],chapitres[code][i],'./?cours='+code+'&chapitre='+(i+1)];
 }
 function valider(d){
  if(!d||typeof d.code!=='string'||!reference(d.code,d.i))return null;
  for(const [k,max] of [['bloc',500],['part',1000],['avance',100]])if(!Number.isInteger(d[k])||d[k]<0||d[k]>max)return null;
  return {code:d.code,i:d.i,bloc:d.bloc,part:d.part,avance:d.avance};
 }
 function lire(){try{return valider(JSON.parse(stockage.getItem(cle)))}catch{return null}}
 let lecture=null,temps;
 const marge=()=>(document.getElementById("boussole39")?.offsetHeight||0)+(getComputedStyle(document.querySelector('.site-top')).position==='sticky'?document.querySelector('.site-top').offsetHeight+12:12);
 function blocs(zone){
  return [...zone.querySelectorAll('.fiche > *, .corps-cours section, .corps-thermo section, #entrainement article')].filter(e=>e.getBoundingClientRect().height>0);
 }
 function memoriser(){
  if(!lecture?.zone.isConnected||lecture.attente)return;
  const {zone,code,i}=lecture,liste=blocs(zone),y=marge();
  let bloc=liste.length-1;
  while(bloc>=0&&liste[bloc].getBoundingClientRect().top>y+1)bloc--;
  const r=liste[bloc]?.getBoundingClientRect();
  const part=r?Math.round(Math.max(0,Math.min(1,(y-r.top)/r.height))*1000):0;
  const avance=Math.round(100*Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))));
  try{stockage.setItem(cle,JSON.stringify({code,i,bloc:bloc+1,part,avance}))}catch{}
 }
 function suivre(zone,code,i){
  if(!zone||!reference(code,i))return;
  window.confort39?.installer(zone);
  window.carnetAlgo?.attacher(zone,code,i);
  clearTimeout(temps);
  const reprise=lire(),url=new URL(location.href),actif=lecture={zone,code,i,attente:true};
  const restaurer=url.searchParams.has('reprendre')&&reprise?.code===code&&reprise.i===i;
  if(url.searchParams.has('reprendre')){
   url.searchParams.delete('reprendre');history.replaceState(history.state,'',url);
  }
  // Patienter jusqu'à la mise en forme des équations et des cartes de cours.
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(actif!==lecture||!zone.isConnected)return;
   if(restaurer){
    const r=blocs(zone)[reprise.bloc-1]?.getBoundingClientRect();
    const hauteur=Math.max(0,document.documentElement.scrollHeight-innerHeight);
    const y=r?scrollY+r.top+r.height*reprise.part/1000-marge():hauteur*reprise.avance/100;
    scrollTo({top:reprise.avance===100?hauteur:y,behavior:'instant'});
   }
   actif.attente=false;memoriser();
  }));
 }
 addEventListener('scroll',()=>{
  if(!lecture?.zone.isConnected)return;
  clearTimeout(temps);temps=setTimeout(memoriser,160);
 },{passive:true});
 addEventListener('pagehide',memoriser);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)memoriser()});
 document.addEventListener('click',e=>{
  if(e.target.closest('a,button')&&lecture?.zone.isConnected)memoriser();
 },true);
 document.addEventListener('DOMContentLoaded',()=>{
  const entree=Object.entries(fiches).find(([,v])=>location.pathname.endsWith('/'+v[2]));
  if(entree)suivre(document.querySelector('.lecture-longue'),entree[0],0);
 });
 return {lire,valider,reference,suivre};
})();
