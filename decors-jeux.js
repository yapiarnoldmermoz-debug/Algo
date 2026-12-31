// Les jeux gardent leur scène 3D. Seuls les menus reprennent le décor du profil.
(()=>{
 const racine=document.documentElement;
 const teintes={
  cosmos:['#211855','#5b41c6','#ddd6ff'],ocean:['#063051','#03669b','#a9efff'],
  foret:['#073d37','#11775e','#b6ffcf'],horizon:['#4a1d41','#ae412c','#ffe294'],
  vent:['#122748','#096076','#ffc970'],'itachi-vent':['#291522','#9f1f38','#ffbcc1'],
  sakura:['#521839','#ac306c','#ffd2e6']
 };
 function choisir(){
  try{
   if(typeof stockage!=='undefined')return JSON.parse(stockage.getItem('preferences7'))?.decor;
   // L’export autonome d’Îles du Vent ne charge pas le gestionnaire de profil.
   const compte=JSON.parse(sessionStorage.getItem('algo.session'));
   const prefixe=compte?.fin>Date.now()&&/^\d{8,40}$/.test(compte.id)?'algo.'+compte.id+'.':'';
   return JSON.parse(localStorage.getItem(prefixe+'preferences7'))?.decor;
  }catch{return 'classique'}
 }
 function appliquer(){
  const decor=choisir()||'cosmos';
  if(!Object.hasOwn(teintes,decor)){racine.removeAttribute('data-decor');return}
  const [base,accent,clair]=teintes[decor];
  racine.dataset.decor=decor;
  racine.style.setProperty('--jeu-fond',base);
  racine.style.setProperty('--jeu-accent',accent);
  racine.style.setProperty('--jeu-clair',clair);
 }
 appliquer();
 addEventListener('pageshow',e=>{if(e.persisted)appliquer()});
 addEventListener('storage',e=>{if(!e.key||e.key.endsWith('preferences7'))appliquer()});
})();
