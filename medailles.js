function medaille(c,i){
 const titre=i==='x'?EXAM[c]:i==='g'?'👑 Légende · '+matieres[c]:BADGES[c]?.[i];
 if(!titre)return '';
 const n=titre.indexOf(' '),but=i==='g'?70:60,best=db.best[c+i]||0,ok=best>=but;
 const couleur=(Object.keys(BADGES).indexOf(c)*73+(i==='x'?35:i==='g'?48:i*23))+188;
 return `<div class="distinction ${ok?'acquise':''}" style="--teinte:${couleur}">
 <i aria-hidden="true">${titre.slice(0,n)}</i>
 <div><b>${titre.slice(n+1)}</b><small>${ok?'✓ Obtenu · '+best+' %':best?'Record '+best+' % · Objectif '+but+' %':'À débloquer dès '+but+' %'}</small>
 <span class="jauge"><em style="width:${Math.min(100,best/but*100)}%"></em></span></div></div>`;
}
function collectionBadges(){
 let total=0,gagnes=0;
 const collection=Object.keys(BADGES).map(c=>{
  const liste=[...BADGES[c].keys(),'x','g'],n=liste.filter(i=>won(c,i)).length;
  total+=liste.length;gagnes+=n;
  return `<details class="serieBadges" ${c===C?'open':''}><summary>${matieres[c]} · ${n}/${liste.length}</summary><div>${liste.map(i=>medaille(c,i)).join('')}</div></details>`;
 }).join('');
 return `<details class="trophees"><summary>Mes badges · ${gagnes}/${total}</summary><p>${gagnes===total?'Collection complète !':'Gagne un badge par niveau et vise 70 % au grand devoir de synthèse.'}</p>${collection}</details>`;
}
function nouveauBadge(c,i){
 const carte=medaille(c,i);
 if(carte)$('#bilanActions').insertAdjacentHTML('beforebegin','<section class="gainBadge" role="status"><b>✦ Nouveau badge débloqué !</b>'+carte+'</section>');
}
function qcmSynthese(c){
 const complets=c==='lx'?4:20,difficiles=c==='lx'?2:6;
 const questions=new Map();
 for(const q of [...tirage(difficiles,HARD),...tirage(Infinity),...tirage(Infinity,HARD)]){
  questions.set(q[0],q);
  if(questions.size===complets)break;
 }
 return mix([...questions.values()]);
}
