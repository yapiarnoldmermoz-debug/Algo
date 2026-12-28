// Les questions et les réponses sont affichées comme du texte, y compris pour les PDF.
function reviserCartes(titre,cartes,cle){
 if(!cartes.length)return;
 const boite=document.createElement('dialog');
 boite.className='jeu-cartes';
 boite.setAttribute('aria-labelledby','titre-cartes');
 boite.innerHTML=`<div class="entete-cartes"><div><span>Flashcards</span><h2 id="titre-cartes"></h2></div>
 <button aria-label="Fermer les flashcards" class="fermer-cartes" autofocus>×</button></div>
 <div class="interieur-cartes">
 <div class="stats-cartes"><b></b><button class="melanger">Mélanger</button></div>
 <progress aria-label="Progression"></progress>
 <div class="face-carte" aria-live="polite"><small></small><div></div></div>
 <div class="chiffres-cartes"></div>
 <div class="choix-cartes"></div></div>`;
 document.body.append(boite);
 const el=s=>boite.querySelector(s),face=el('.face-carte'),zone=el('.choix-cartes');
 el('h2').textContent=titre;
 el('.fermer-cartes').onclick=()=>boite.close();
 boite.onclose=()=>boite.remove();
 const ident='flash6/'+cle;
 const tout=cartes.map((_,i)=>i);
 let note={},ordre=[...tout],pos=0;
 try{
  const memo=JSON.parse(localStorage.getItem(ident));
  if(memo&&typeof memo==='object'&&!Array.isArray(memo))note=memo;
 }catch{}
 function etat(k){return note[cartes[k].id??k]}
 function retenir(ok){
  note[cartes[ordre[pos]].id??ordre[pos]]=ok;
  try{localStorage.setItem(ident,JSON.stringify(note))}catch{}
  pos++;rendre();
 }
 function bouton(nom,action,style=''){
  const b=document.createElement('button');b.type='button';b.textContent=nom;
  b.onclick=action;b.className=style;zone.append(b);
 }
 function serie(indices){pos=0;ordre=[...indices];rendre()}
 function rendre(reponse=false){
  const fin=pos>=ordre.length,connues=tout.filter(i=>etat(i)===true),difficiles=tout.filter(i=>etat(i)===false);
  const carte=cartes[ordre[pos]];
  el('progress').max=ordre.length;el('progress').value=pos;
  el('.stats-cartes b').textContent=fin?'Série terminée':'Carte '+(pos+1)+' sur '+ordre.length;
  el('.melanger').hidden=fin||ordre.length<2;
  el('.chiffres-cartes').textContent=connues.length+' sur '+cartes.length+' maîtrisées · '+difficiles.length+' à revoir';
  face.classList.toggle('verso',reponse||fin);
  face.querySelector('small').textContent=fin?'Bilan':(carte.source?carte.source+' · ':'')+(reponse?'Réponse':'Question');
  face.querySelector('div').textContent=fin?(difficiles.length?'Reprends les cartes qui te posent encore problème.':connues.length===cartes.length?'Bravo, tu maîtrises cette série !':'Poursuis avec les autres cartes.'):(reponse?carte.r:carte.q);
  face.scrollTop=0;zone.replaceChildren();
  if(fin){
   if(difficiles.length)bouton('Revoir les difficultés',()=>serie(difficiles),'fort');
   bouton('Recommencer',()=>serie(tout),difficiles.length?'':'fort');
   bouton('Terminer',()=>boite.close());
  }else if(reponse){
   bouton('À revoir',()=>retenir(false),'revoir');
   bouton('Je sais',()=>retenir(true),'succes');
   bouton('Question',()=>rendre(false));
  }else{
   if(pos>0)bouton('← Précédente',()=>{pos--;rendre()});
   bouton('Voir la réponse',()=>rendre(true),'fort');
   if(!pos&&difficiles.length&&ordre.length>difficiles.length)bouton('À revoir ('+difficiles.length+')',()=>serie(difficiles));
  }
  if(boite.open)zone.querySelector('button.fort,button.succes')?.focus({preventScroll:true});
 }
 el('.melanger').onclick=()=>{
  const liste=[...ordre];
  for(let i=liste.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[liste[j],liste[i]]=[liste[i],liste[j]]}
  serie(liste);
 };
 const suite=tout.filter(i=>etat(i)===undefined);
 if(suite.length&&suite.length<tout.length)ordre=[...suite,...tout.filter(i=>etat(i)!==undefined)];
 rendre();boite.showModal();
}
