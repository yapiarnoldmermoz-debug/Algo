(()=>{
 const ressources=fomesoutra.selection('universite.l1.ssmt.s2.thermo');
 if(ressources)document.getElementById('docsThermo').append(ressources);
 const el=id=>document.getElementById(id);
 const volume=el('volume'),temperature=el('temperature');
 const nombre=n=>n.toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
 const particules=Array.from({length:16},(_,i)=>{
  const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
  c.setAttribute('r',3.6);c.setAttribute('cx',55+(i%4)*29+Math.sin(i)*6);
  el('grains').append(c);return c;
 });
 function actualiser(){
  const v=Number(volume.value),t=Number(temperature.value),p=0.1*8.31*t/v;
  const hauteur=34*v,limite=220-hauteur;
  el('piece').setAttribute('transform','translate(0 '+(limite-135)+')');
  el('masqueGaz').setAttribute('y',limite);
  el('masqueGaz').setAttribute('height',hauteur);
  particules.forEach((c,i)=>c.setAttribute('cy',limite+6+(hauteur-12)*(Math.floor(i/4)+.4+.28*Math.cos(i))/4));
  el('valV').value=nombre(v)+' L';el('valT').value=t+' K';
  el('pression').value=nombre(p)+' kPa';
  el('calculGaz').textContent='p = (0,100 × 8,31 × '+t+') / '+nombre(v)+' ≈ '+nombre(p)+' kPa.';
 }
 volume.oninput=temperature.oninput=actualiser;
 el('initial').onclick=()=>{volume.value='2.5';temperature.value='300';actualiser()};actualiser();
 const questions=[...document.querySelectorAll('#entrainement article')];
 const cle='thermodynamique-gaz-1';
 let deja=[];
 try{const ids=JSON.parse(stockage.getItem(cle));if(Array.isArray(ids))deja=ids}catch{}
 const reussis=new Set(questions.filter(q=>deja.includes(q.id)).map(q=>q.id));
 const score=()=>{el('avancementGaz').value=reussis.size+' / '+questions.length+' réussis'};
 score();
 for(const q of questions){
  const {reponse,unite,precision}=q.dataset;
  const form=document.createElement('form');
  form.innerHTML=`<div class="champ-gaz"><label><input inputmode="decimal" autocomplete="off" maxlength="22" aria-label="Réponse en ${unite} pour ${q.querySelector('h3').textContent}" placeholder="Ta réponse"><b>${unite}</b></label>
   <button>Vérifier</button></div><div role="status"></div>`;
  const champ=form.querySelector('input'),info=form.querySelector('[role=status]');
  if(reussis.has(q.id))info.textContent='Exercice déjà réussi.';
  q.querySelector('details').before(form);
  form.onsubmit=e=>{
   e.preventDefault();
   const essai=champ.value.trim().replace(',','.');
   if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(essai)){info.textContent='Saisis seulement le nombre. Le point et la virgule sont acceptés.';return}
   const correct=Math.abs(Number(essai)-Number(reponse))<=Number(precision)+1e-10;
   info.classList.toggle('juste',correct);
   if(!correct)memoire.erreur('gaz/'+q.id,'Thermodynamique',q.querySelector('p').textContent,reponse+' '+unite+' · '+q.querySelector('details').innerText);
   info.textContent=correct?'Bravo, le résultat est juste ! Compare ta méthode à la correction.':'Réessaie. Vérifie les unités et les grandeurs qui restent constantes.';
   if(correct&&!reussis.has(q.id)){
    reussis.add(q.id);score();window.mina?.('bravo');
    try{stockage.setItem(cle,JSON.stringify([...reussis]))}catch{}
   }
  };
 }
})();
