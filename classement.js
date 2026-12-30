// Sélection indépendante du profil. Les mêmes parcours servent sur les différentes pages.
function classement(zone,changer,cible=''){
 const familles=[];
 function enumerer(liste){
  const dernier=liste.at(-1);
  if(dernier.enfants[0]?.enfants){
   for(const e of dernier.enfants)enumerer([...liste,e]);
  }else familles.push({liste,matieres:dernier.enfants});
 }
 orientation.niveaux.forEach(e=>enumerer([e]));
 let chemin=orientation.lire();
 if(cible)for(const f of familles){
  const m=f.matieres.find(e=>orientation.code([...f.liste,e])===cible);
  if(m){chemin=[...f.liste,m];break}
 }
 const selecteurs=[['Niveau','Tous les niveaux'],['Classe','Toutes les classes'],['Filière','Toutes les filières'],['Semestre','Tous les semestres'],['Matière','Toutes les matières']].map(([nom,tous],j)=>{
  const l=document.createElement('label'),s=document.createElement('select');l.textContent=nom;s.dataset.filtre=j;
  l.append(s);zone.append(l);
  s.onchange=()=>{
   chemin=chemin.slice(0,j===4?chemin.filter(e=>e.enfants).length:j);
   if(s.value)chemin.push((chemin.at(-1)?.enfants||orientation.niveaux).find(e=>e.id===s.value));
   remplir();changer();
  };
  return {s,l,tous};
 });
 function remplir(){
  let enfants=orientation.niveaux;
  for(const [i,{s,l,tous}] of selecteurs.entries()){
   const mat=enfants?.length&&!enfants[0].enfants;
   l.hidden=!enfants?.length||!!mat!==(i===4);
   if(l.hidden)continue;
   let option=tous;if(i===2){const lycee=chemin[0]?.id==='lycee';l.firstChild.nodeValue=lycee?'Série':'Filière';option=lycee?'Toutes les séries':'Toutes les filières'}
   s.replaceChildren(new Option(option,''));
   enfants.forEach(e=>s.add(new Option(e.nom,e.id)));
   const selection=mat?chemin.find(e=>!e.enfants):chemin[i];
   s.value=selection?.id||'';enfants=selection?.enfants;
  }
 }
 remplir();
 return {
  selection:()=>chemin.slice(),
  familles:()=>familles.filter(f=>chemin.filter(e=>e.enfants).every((e,i)=>f.liste[i]===e)),
  effacer(){chemin=[];remplir();changer()},
  matieres:[...new Set(familles.flatMap(f=>f.matieres.map(e=>e.nom)))].sort((a,b)=>a.localeCompare(b,'fr'))
 };
}
