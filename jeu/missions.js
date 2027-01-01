// Les questions du site sont lues à la source, jamais générées hors du cursus sélectionné.
const missionsChercheur=(()=>{
 const el=id=>document.getElementById(id),dialog=el('missions'),choix=el('sujetJeu'),zone=el('probleme');
 const parcours=orientation.lire(),dernier=parcours.at(-1);
 const sujets=dernier?.liens?parcours.at(-2).enfants:(dernier?.enfants||[]).filter(e=>e.liens||e.chapitre);
 const semestre=dernier?.liens?parcours.slice(0,-1):parcours;
 let demande=0,dernierChoix='';
 try{dernierChoix=stockage.getItem('matiereLiee')||''}catch{}

 function extrait(lien){
  const p=new URL(lien,location.href);
  if(!lien.startsWith('?cours='))return;
  return [p.searchParams.get('cours'),Number(p.searchParams.get('chapitre')||1)-1];
 }
 const etudes=orientation.code(semestre),cycle=semestre[0]?.id,annee=semestre[1]?.id;
 const niveau=cycle==='college'?0:cycle==='lycee'&&annee!=='tle'?1:annee==='l2'||annee==='l3'?3:2;
 function livre(e){
  if(e.id==='analyse'&&!etudes.includes('.ssmt.'))return [];
  return missionsLivres[e.id]||[];
 }
 const fiche=s=>ficheParcours(orientation.code([...semestre,s]));
 function disponible(e){return livre(e).length||e.chapitre||e.liens?.some(([,href])=>extrait(href))||!!fiche(e)}
 const matiere=dernier?.liens?dernier:sujets.find(e=>orientation.code([...semestre,e])===dernierChoix)||sujets.find(s=>s.chapitre)||sujets.find(disponible)||sujets[0];
 el('parcoursActif').textContent=semestre.map(e=>e.nom).join(' · ')||'Aucun parcours sélectionné';
 el('matieresJeu').hidden=!sujets.length;
 for(const s of sujets)choix.add(new Option(s.nom+(disponible(s)?'':' · Bientôt'),s.id));
 if(matiere)choix.value=matiere.id;
 const actif=()=>sujets.find(e=>e.id===choix.value);
 const etiquette=()=>{el('cursusJeu').textContent=actif()?[semestre[1].nom,actif().nom].join(' · '):'Choisis ton parcours sur l’accueil'};
 etiquette();
 function ajout(type,texte,parent=zone,classe=''){
  const t=document.createElement(type);t.textContent=texte;t.className=classe;parent.append(t);return t;
 }
 async function questions(s){
  if(s.chapitre){
   const rep=await fetch(s.chapitre);if(!rep.ok)throw Error();
   const doc=new DOMParser().parseFromString(await rep.text(),'text/html');
   return [...doc.querySelectorAll('#entrainement article')].map(q=>({
    titre:q.querySelector('h3').textContent,question:q.querySelector('p').textContent,
    unite:q.dataset.unite,bon:Number(q.dataset.reponse),precision:Number(q.dataset.precision),
    solution:[...q.querySelectorAll('details li,details p')].map(l=>l.textContent).join(' '),
    lien:s.chapitre+'#'+q.id
   }));
  }
  const liste=[...livre(s)];
  const exercice=fiche(s);
  if(exercice)liste.push(exercice);
  for(const [,lien] of s.liens||[]){
   const ref=extrait(lien);if(!ref)continue;
   const [c,i]=ref;
   const indices=['algo','py','lx','hyg','web'].includes(c)||c==='proba'&&s.id!=='maths'?casConcrets[c].map((_,n)=>n):[i];
   const adaptes=niveau===0&&indices.length>1?indices.slice(0,2):indices;
   for(const j of adaptes){
    const [titre,texte,question,options,solution]=casConcrets[c][j];
    liste.push({titre,texte,question,options,bon:options[0],solution,lien:'./?cours='+c+'&chapitre='+(j+1)});
   }
  }
  if(niveau>=3&&liste.length>1)liste.reverse();
  return liste;
 }
 async function lancer(){
  if(dialog.querySelector('.mina'))window.mina?.fermer();
  etiquette();zone.replaceChildren();dialog.scrollTop=0;
  const ticket=++demande,s=actif();
  if(!s&&semestre.length>=2&&semestre.at(-1).enfants?.length===0){ajout('h2','Bientôt');ajout('p','Aucune matière disponible dans ce parcours pour le moment.');return}
  if(!s){ajout('h2','Choisis d’abord ta classe');ajout('p','Sur l’accueil, choisis ton niveau puis une matière pour retrouver ses exercices ici.');
   ajout('a','Choisir ma classe →').href='./';
   ajout('button','Explorer le laboratoire').onclick=()=>{dialog.close();sallesJeu.aller(1)};
   return}
  const cle='jeu3d.'+orientation.code([...semestre,s]);
  try{stockage.setItem('matiereLiee',orientation.code([...semestre,s]))}catch{}
  let banque;
  try{
   zone.textContent='Chargement de la mission…';
   banque=await questions(s);
  }catch{
   if(ticket===demande){zone.textContent='Impossible de charger cet exercice. Vérifie la connexion.';ajout('button','Réessayer').onclick=lancer}
   return;
  }
  if(ticket!==demande)return;
  zone.replaceChildren();
  if(!banque.length){
   ajout('h2','Bientôt');ajout('p','Aucune mission interactive disponible en '+s.nom+' pour ce parcours.');
   if(s.liens?.length)ajout('a','Voir les ressources associées').href='./?parcours='+orientation.code([...semestre,s]);
   return;
  }
  let index=0;try{index=Math.abs(parseInt(stockage.getItem(cle),10)||0)%banque.length}catch{}
  const q=banque[index];
  ajout('small',['Découverte guidée','Entraînement','Application','Approfondissement'][niveau]+' · '+semestre[1].nom+' · Exercice '+(index+1)+' / '+banque.length,zone,'indiceNiveau');
  ajout('h2',q.titre);
  if(q.texte&&niveau>=3&&!q.source){
   const aide=ajout('details','',zone,'rappelMission');ajout('summary','Consulter l’énoncé détaillé',aide);
   ajout('p',q.texte,aide);
   aide.open=true;
  }else if(q.texte)ajout('p',q.texte);
  if(q.source)ajout('small',q.source+' · adaptation CC BY-NC-SA 3.0 FR');
  ajout('strong',q.question);
  const reponses=ajout('div',''),info=ajout('div','');
  info.setAttribute('role','status');
  let fini=false;
  function explication(){
   ajout('strong','Réponse · '+q.bon+(q.unite?' '+q.unite:''),info);
   if(q.rappel)ajout('p',q.rappel,info);
   ajout('p',q.solution,info,'corrigeJeu');
  }
  function corriger(bon){
   if(fini)return;
   info.replaceChildren();
   if(!bon){
    memoire.erreur('mission/'+etudes+'/'+s.id+'/'+index,s.nom,[q.texte,q.question].filter(Boolean).join('\n'),String(q.bon)+(q.unite?' '+q.unite:'')+'\n'+q.solution);
    ajout('p','Pas encore. Compare ta démarche avec le corrigé, puis réessaie.',info,'feedback');
    explication();return;
   }
   fini=true;
   for(const b of reponses.querySelectorAll('button,input'))b.disabled=true;
   ajout('h3','Mission réussie !',info);
   const premier=!progressionJeu.ouvert(),gain=progressionJeu.reussir(s,q);
   ajout('p',gain?(premier?'★ +10 points · Accès à la salle serveur débloqué !':'★ +10 points · Total de '+progressionJeu.points()+' points'):'Déjà réussi · Tes points sont conservés.',info,'gainJeu');
   window.mina?.(premier?'objectif':'bravo',info);
   explication();
   try{stockage.setItem(cle,(index+1)%banque.length)}catch{}
   el('objectif').textContent='Mission réussie !';
   const ici=sallesJeu.actuelle();
   if(ici<2)ajout('button',ici===0?'Explorer le laboratoire':'Accéder aux serveurs',info,'suite').onclick=()=>{
    dialog.close();sallesJeu.aller(ici+1);
   };
   if(banque.length>1)ajout('button','Mission suivante',info,'suite').onclick=lancer;
   ajout('button','Revenir dans la salle',info).onclick=()=>dialog.close();
  }
  if(q.options){
   const options=niveau===0?q.options.slice(0,2):[...q.options];
   for(let j=options.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[options[j],options[k]]=[options[k],options[j]]}
   for(const o of options){
    const btn=ajout('button',o,reponses);
    btn.onclick=()=>{if(o===q.bon)btn.classList.add('succes');corriger(o===q.bon)};
   }
  }else{
   const form=ajout('form','',reponses),lab=ajout('label','Réponse en '+q.unite,form);
   const saisie=ajout('input','',lab);saisie.inputMode='decimal';saisie.required=true;saisie.maxLength=22;
   ajout('button','Valider',form,'suite');
   form.onsubmit=e=>{
    e.preventDefault();const valeur=saisie.value.trim().replace(',','.');
    corriger(/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(valeur)&&Math.abs(Number(valeur)-q.bon)<=q.precision+1e-10);
   };
  }
  ajout('a',q.rappel?'Revoir la fiche →':'Revoir le cours →').href=q.lien;
 }
 choix.onchange=lancer;
 document.querySelectorAll('[data-fermer]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
 el('aide').onclick=()=>el('instructions').showModal();
 function ouvrir(){
  if(document.querySelector('dialog[open]'))return;
  dialog.showModal();lancer();
 }
 function bilan(type='tableau'){
  if(document.querySelector('dialog[open]'))return;
  const d=el('progression'),haut=el('synthese'),grille=el('bilanJeu'),p=progressionJeu;
  function contenu(){
   haut.replaceChildren();grille.replaceChildren();
   el('titreProgres').textContent=type==='serveur'?'Console du serveur':type==='prix'?'Salle des réussites':'Ma progression';
   const validees=sujets.filter(s=>p.compter(s)).length,total=sujets.filter(disponible).length;
   ajout('div','★ '+p.points()+' points · '+validees+' / '+total+' matières réussies',haut,'totalJeu');
   ajout('p',el('parcoursActif').textContent,haut);
   const etapes=ajout('div','',haut,'accesJeu');
   for(const [texte,ok] of [['Laboratoire',true],['Salle serveur',p.ouvert()],['Coffre',p.active()]])
    ajout('span',(ok?'✓ ':'◇ ')+texte,etapes,ok?'fait':'');
   if(!total)ajout('p',sujets.length?'Bientôt · Ce parcours ne contient pas encore de mission.':'Sélectionne une classe, une filière et, si nécessaire, un semestre sur l’accueil.',haut);
   else if(!p.ouvert())ajout('p','Réussis une mission pour ouvrir la porte au fond du laboratoire.',haut);
   else if(!p.active()){
    if(type==='serveur'){
     ajout('p','Les serveurs sont prêts. Active le système pour ouvrir la porte du coffre.',haut);
     ajout('button','Activer les serveurs · +5 points',haut,'boutonServeur').onclick=()=>{p.calibrer();contenu();window.mina?.('objectif',haut);el('objectif').textContent='Rejoins le coffre'};
    }else ajout('p','Entre dans la salle serveur et touche une baie pour déverrouiller le coffre.',haut);
   }else ajout('p',type==='prix'?'Bravo ! Tu as déverrouillé les deux portes. Poursuis les missions pour compléter ta collection.':'Coffre ouvert · Choisis une autre mission pour progresser.',haut);
   if(type==='serveur'&&p.active())ajout('button','Voir mon trophée',haut,'boutonServeur').onclick=()=>{
    d.close();sallesJeu.aller(3);
   };
   for(const s of sujets){
    const n=p.compter(s),b=ajout('button','',grille);
    ajout('b',s.nom,b);ajout('span',!disponible(s)?'Bientôt':n?'✓ '+n*10+' pts':'Jouer →',b);
    b.disabled=!disponible(s);b.onclick=()=>{choix.value=s.id;d.close();ouvrir()};
   }
  }
  contenu();d.showModal();d.scrollTop=0;
 }
 el('scoreJeu').onclick=()=>bilan();
 ouvrir.bilan=bilan;
 return ouvrir;

})();
