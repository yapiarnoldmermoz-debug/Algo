// Priorités locales, sans envoi des résultats ou du planning.
function tableauDuJour(zone,liste){
 const {texte}=orientation,portail=zone.querySelector('#accueil.portail');
 if(!portail)return;
 portail.querySelector('#jour10')?.remove();
 function lire(cle){try{return JSON.parse(stockage.getItem(cle))}catch{return null}}
 const pseudo=optionsAlgo.tableau&&lire('profil7')?.pseudo;
 portail.querySelector('.hero .kicker').textContent=typeof pseudo==='string'&&pseudo.trim()?
  texte('Bonjour, ','Hello, ')+pseudo.trim().slice(0,35):texte('Espace de révision','Study space');
 if(!optionsAlgo.tableau)return;
 const panneau=document.createElement('section');
 panneau.id='jour10';panneau.setAttribute('aria-label',texte('Mes révisions','My studies'));
 function carte(id,iconeNom,nom,titre,info,action){
  const el=document.createElement(typeof action==='string'?'a':'button');
  el.id=id;
  if(typeof action==='string')el.href=action;
  else{el.type='button';el.onclick=action}
  el.innerHTML=`<i>${icone(iconeNom)}</i><span><b></b><strong></strong><small></small></span>${icone('fleche')}`;
  el.querySelector('b').textContent=nom;
  el.querySelector('strong').textContent=titre;
  el.querySelector('small').textContent=info;
  panneau.append(el);return el;
 }
 const lecture=lectureLocale.lire(),dernier=lecture&&lectureLocale.reference(lecture.code,lecture.i);
 const lignes=lire('plan7')?.lignes,jour=jourISO(new Date()),du=memoire.nombre();
 const seance=Array.isArray(lignes)&&lignes.find(e=>e?.j===jour&&!e.ok&&typeof e.m==='string'&&e.m.trim());
 const fin=liste.at(-1),matieresDuNiveau=fin?.liens?[fin]:(fin?.enfants||[]).filter(e=>e.liens||e.chapitre);
 const liens=matieresDuNiveau.flatMap(e=>e.chapitre?[e.chapitre]:e.liens.map(l=>l[1]));
 const conseil=texte('À réviser aujourd’hui','Today’s review');
 const essais=exercices.lire();
 if(du){
  carte('conseil10','cartes',conseil,du+(du===1?texte(' question à revoir',' question due'):texte(' questions à revoir',' questions due')),texte('Lancer la révision espacée','Start spaced review'),()=>memoire.ouvrir());
 }else if(seance){
  carte('conseil10','cible',texte('Au planning aujourd’hui','On today’s schedule'),seance.m,[seance.h,seance.d].filter(Boolean).join(' · '),'profil.html#planning');
 }else if(essais.length){
  const f=essais.find(e=>e.erreur)||essais[0];
  carte('conseil10','crayon',f.erreur?texte('Exercice à corriger','Try again'):texte('Reprendre un exercice','Resume an exercise'),f.t,matieres[f.c]+' · '+chapitres[f.c][f.i],exercices.lien(f));
 }else{
  const candidats=[];
  for(const [c,noms] of Object.entries(chapitres))noms.forEach((nom,i)=>{
   const ref=lectureLocale.reference(c,i),note=db.best[c+i];
   const coursLie=liens.includes(ref?.[2].slice(2));
   const matiereLiee=['py','algo','web','hyg','lx','proba'].includes(c)&&liens.includes('?cours='+c+'&chapitre=1');
   if(!ref||liste.length&&!coursLie&&!matiereLiee)return;
   if(Number.isFinite(note)&&note<60)candidats.push({ref,note});
  });
  const faible=candidats.sort((a,b)=>a.note-b.note)[0];
  if(faible){
   const [matiere,titre,lien]=faible.ref;
   const cartes=lien===dernier?.[2];
   carte('conseil10',cartes?'cartes':'cible',conseil,(cartes?'Flashcards · ':'')+titre,matiere+texte(' · Meilleur score ',' · Best score ')+faible.note+' %',lien+(cartes?'&cartes=1':''));
  }else{
   for(const lien of liens){
    const m=/^\?cours=([a-z]+)&chapitre=(\d+)$/.exec(lien);
    if(m&&db.best[m[1]+(+m[2]-1)]>=60)continue;
    const ref=m?lectureLocale.reference(m[1],+m[2]-1):['thermo','espaces','logique'].map(c=>lectureLocale.reference(c,0)).find(r=>r[2]===lien);
    if(!ref||ref[2]===dernier?.[2])continue;
    carte('conseil10','livre',texte('Suggestion du jour','Today’s suggestion'),ref[1],ref[0]+texte(' · Ouvrir le cours',' · Open lesson'),ref[2]);break;
   }
  }
 }
 if(dernier){
  const [matiere,titre,lien]=dernier;
  const el=carte('reprendre10','livre',texte('Reprendre ma lecture','Continue reading'),titre,matiere+' · '+lecture.avance+texte(' % du chapitre parcouru','% through chapter'),lien+(lien.includes('?')?'&':'?')+'reprendre=1');
  const barre=document.createElement('progress');
  barre.max=100;barre.value=lecture.avance;barre.setAttribute('aria-hidden','true');
  el.querySelector('span').append(barre);
  panneau.prepend(el);
 }
 if(panneau.childElementCount)portail.querySelector('.tete-parcours').after(panneau);
}
