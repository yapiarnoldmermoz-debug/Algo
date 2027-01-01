// Les deux faces et la saisie sont construites en texte brut, même pour un PDF.
function reviserCartes(titre,cartes,cle,ouvrirSource){
 if(!cartes.length)return;
 const boite=document.createElement('dialog');
 boite.className='jeu-cartes';boite.setAttribute('aria-labelledby','titre-cartes');
 boite.innerHTML=`<div class="entete-cartes"><div><span>Flashcards</span><h2 id="titre-cartes"></h2></div>
 <button aria-label="Fermer les flashcards" class="fermer-cartes" autofocus>×</button></div>
 <div class="interieur-cartes">
 <div class="stats-cartes"><b></b><button class="melanger">⇄  Mélanger</button></div>
 <progress aria-label="Progression"></progress>
 <div class="scene-carte">
 <button class="face-carte" aria-pressed="false" type="button">
 <span class="recto"><small></small><span class="enonce-carte"></span><span class="geste">↻  Touche la carte pour la retourner</span></span>
 <span class="verso"><small>Réponse</small><span class="enonce-carte"></span><span class="geste">↻  Revoir la question</span></span>
 </button></div>
 <label class="saisie-carte">Ta réponse <span>· facultative</span><textarea rows="2" maxlength="3000" placeholder="Essaie de mémoire…"></textarea></label>
 <div class="compare-carte" aria-live="polite" hidden></div>
 <div class="choix-cartes"></div><div class="chiffres-cartes"></div></div>`;
 document.body.append(boite);
 const el=s=>boite.querySelector(s),face=el('.face-carte'),zone=el('.choix-cartes'),champ=el('textarea'),bilan=el('.compare-carte');
 el('h2').textContent=titre;
 el('.fermer-cartes').onclick=()=>boite.close();
 boite.onclose=()=>boite.remove();
 let pageSource;
 if(ouvrirSource){
  pageSource=document.createElement('button');pageSource.className='source37';pageSource.type='button';
  el('.stats-cartes b').after(pageSource);
 }
 const ident='flash6/'+cle,tout=cartes.map((_,i)=>i),saisies={};
 let note={},ordre=[...tout],pos=0;
 try{
  const memo=JSON.parse(stockage.getItem(ident));
  if(memo&&typeof memo==='object'&&!Array.isArray(memo))note=memo;
 }catch{}
 const etat=k=>note[cartes[k].id??k];
 function retenir(ok){
  const carte=cartes[ordre[pos]];
  if(!ok&&typeof memoire!=='undefined'){
   const id=carte.id??ordre[pos];
   memoire.erreur((cle.startsWith('perso/')?'pdf/'+String(id).split('-')[0]+'/perso':cle)+'/'+id,ouvrirSource?titre+' · p. '+carte.page:carte.source||titre,carte.q,carte.r);
  }
  note[cartes[ordre[pos]].id??ordre[pos]]=ok;
  try{stockage.setItem(ident,JSON.stringify(note))}catch{}
  if(ok&&pos===ordre.length-1)window.mina?.('bravo',boite);
  pos++;rendre();
 }
 function bouton(nom,action,style=''){
  const b=document.createElement('button');b.type='button';b.textContent=nom;
  b.onclick=action;b.className=style;zone.append(b);
 }
 function serie(indices){pos=0;ordre=[...indices];rendre()}
 const net=s=>s.trim().replace(/\s+/g,' ').replace(/[.。]$/,'').normalize('NFC');
 function tourner(retourne){
  if(pos>=ordre.length)return;
  const carte=cartes[ordre[pos]];
  face.classList.toggle('tournee',retourne);face.setAttribute('aria-pressed',String(retourne));
  el('.recto').setAttribute('aria-hidden',String(retourne));el('.verso').setAttribute('aria-hidden',String(!retourne));
  el('.saisie-carte').hidden=retourne;
  bilan.hidden=!retourne||!champ.value.trim();bilan.replaceChildren();
  zone.replaceChildren();
  if(retourne){
   const texte=champ.value.trim();
   if(texte){
    // Une réponse à trou peut se limiter au mot demandé, sans recopier le contexte.
    const court=carte.q.startsWith('Quel mot manque ?')?carte.r.split('\n\n')[0]:null;
    const eq=net(texte)===net(carte.r)||(court&&net(texte)===net(court));
    const titre=document.createElement('b');
    titre.textContent=eq?'Réponse identique au corrigé !':'Ta réponse · compare avec le verso';
    bilan.classList.toggle('identique',eq);bilan.append(titre,document.createTextNode(texte));
   }
   bouton('À revoir',()=>retenir(false),'revoir');bouton('Je sais',()=>retenir(true),'succes');
  }else{
   if(pos>0)bouton('← Précédente',()=>{pos--;rendre()});
   bouton(champ.value.trim()?'Comparer ma réponse':'Voir la réponse',()=>tourner(true),'fort');
   const difficiles=tout.filter(i=>etat(i)===false);
   if(!pos&&difficiles.length&&ordre.length>difficiles.length)bouton('À revoir ('+difficiles.length+')',()=>serie(difficiles));
  }
  if(boite.open&&document.activeElement!==face)face.focus({preventScroll:true});
 }
 function rendre(){
  const fin=pos>=ordre.length,connues=tout.filter(i=>etat(i)===true),difficiles=tout.filter(i=>etat(i)===false);
  const carte=cartes[ordre[pos]];
  if(pageSource){
   pageSource.hidden=fin;
   if(!fin){
    pageSource.textContent='Page '+carte.page;
    pageSource.setAttribute('aria-label','Lire la page '+carte.page+' dans le PDF');
    pageSource.onclick=()=>{boite.close();ouvrirSource(carte.page)};
   }
  }
  el('progress').max=ordre.length;el('progress').value=pos;
  el('.stats-cartes b').textContent=fin?'Série terminée':'Carte '+(pos+1)+' sur '+ordre.length;
  el('.melanger').hidden=fin||ordre.length<2;
  el('.chiffres-cartes').textContent=connues.length+' sur '+cartes.length+' maîtrisées · '+difficiles.length+' à revoir';
  face.classList.add('repos');face.classList.remove('tournee');face.disabled=fin;
  el('.recto').setAttribute('aria-hidden','false');el('.verso').setAttribute('aria-hidden','true');
  el('.recto small').textContent=fin?'Bilan':(carte.source?carte.source+' · ':'')+'Question';
  el('.recto .enonce-carte').textContent=fin?(difficiles.length?'Reprends les cartes qui te posent encore problème.':connues.length===cartes.length?'Bravo, tu maîtrises cette série !':'Poursuis avec les autres cartes.'):carte.q;
  el('.verso .enonce-carte').textContent=fin?'':carte.r;
  el('.recto .geste').hidden=fin;
  for(const v of boite.querySelectorAll('.enonce-carte'))v.scrollTop=0;
  bilan.hidden=el('.saisie-carte').hidden=true;
  champ.value=saisies[ordre[pos]]||'';
  void face.offsetHeight;face.classList.remove('repos');
  if(fin){
   zone.replaceChildren();
   if(difficiles.length)bouton('Revoir les difficultés',()=>{for(const i of difficiles)delete saisies[i];serie(difficiles)},'fort');
   bouton('Recommencer',()=>{for(const i of tout)delete saisies[i];serie(tout)},difficiles.length?'':'fort');
   bouton('Terminer',()=>boite.close());zone.firstChild.focus({preventScroll:true});
  }else tourner(false);
  boite.scrollTop=0;
 }
 champ.oninput=()=>{saisies[ordre[pos]]=champ.value;zone.querySelector('.fort').textContent=champ.value.trim()?'Comparer ma réponse':'Voir la réponse'};
 champ.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey))tourner(true)};
 face.onclick=()=>tourner(!face.classList.contains('tournee'));
 el('.melanger').onclick=()=>{
  const liste=[...ordre];
  for(let i=liste.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[liste[j],liste[i]]=[liste[i],liste[j]]}
  serie(liste);
 };
 const suite=tout.filter(i=>etat(i)===undefined);
 if(suite.length&&suite.length<tout.length)ordre=[...suite,...tout.filter(i=>etat(i)!==undefined)];
 rendre();boite.showModal();
}
