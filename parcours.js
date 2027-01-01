// Le chemin utilise des clés stables, indépendantes des libellés et de l’ordre des listes.
// Chaque ressource pointe sur un contenu existant. Une liste vide reste visible.
const parcoursScolaire=(()=>{
 const {cle,niveaux,texte,chemin,code}=orientation;
 let actuel=orientation.lire();
 function garder(liste){
  actuel=liste;
  try{stockage.setItem(cle,code(liste))}catch{}
 }
 function avertissement(liste){
  const [niveau,annee,filiere]=liste;
  if(niveau?.id==='lycee'&&filiere)return texte('Liste à confirmer selon la série, notamment pour la LV2 et l’EDHC.','Subjects may vary by stream, especially LV2 and EDHC.');
  if(filiere?.id==='mi'&&annee.id!=='l1')return texte('Répartition par semestre à confirmer auprès de l’UFR MI.','Semester details to be confirmed by UFR MI.');
  return '';
 }

 // Illustrations autonomes pour que les trois cartes fonctionnent aussi hors connexion.
 const dessins={
  college:`<g transform="rotate(-8 100 66)">
   <path d="M86 35V23q0-10 12-10h7q12 0 12 10v10" fill="none" stroke="#453991" stroke-width="7"/>
   <rect x="48" y="68" width="105" height="43" rx="10" fill="#8882e4"/>
   <path d="M59 103V59q0-34 36-34h13q35 0 35 34v44q0 10-11 10H70q-11 0-11-10Z" fill="#645bd9"/>
   <path d="M62 64q0-35 31-35h10q29 0 29 35v40q0 6-8 6H70q-8 0-8-6Z" fill="#928afb" stroke="none"/>
   <path d="M71 60q0-23 23-23h12q17 0 22 14" stroke="#cbc6ff" fill="none"/>
   <rect x="69" y="71" width="62" height="34" rx="9" fill="#ffd478"/>
   <path d="M70 82h60M115 83v7" fill="none"/>
   <rect x="94" y="47" width="14" height="14" rx="3" fill="#ffedac" transform="rotate(45 101 54)"/>
   <path d="m46 74-4-32 4-6 5 5 4 32" fill="#ffc562"/><path d="M45 75h13v23H48Z" fill="#65e5c7"/>
  </g>`,
  lycee:`<g transform="rotate(6 102 69)">
   <path d="M50 86h109v24H50a12 12 0 0 1 0-24" fill="#5555b9"/>
   <path d="M151 91H52a7 7 0 0 0 0 14h99" fill="#fbfbff"/>
   <path d="M61 60h91a13 13 0 0 1 0 26H61Z" fill="#29b99e"/>
   <path d="M68 65h82a8 8 0 0 1 0 16H68" fill="#f5fffb"/>
   <path d="M86 66v28l8-7 8 7V66" fill="#ffba59"/>
   <g transform="rotate(-14 95 55)"><path d="M57 29h93v25H57a12 12 0 0 1 0-25" fill="#ffcb65"/>
   <path d="M144 34H59q-8 0-8 8t8 7h85" fill="#fff6e6"/>
   <path d="M69 41h57M112 73h35M68 98h38" stroke="#9d94cb" stroke-width="2" fill="none"/></g>
  </g>`,
  universite:`<g transform="rotate(-5 99 70)">
   <path d="M60 48v28q40 25 80 0V48" fill="#6357c9"/>
   <path d="M67 54v20l14 6V59" fill="#948bff" stroke="none"/>
   <path d="m28 44 71-28 72 28-71 29Z" fill="#403b91"/>
   <path d="m29 39 70-28 72 28-71 28Z" fill="#8378f7"/>
   <path d="m100 39 49 6v32" fill="none" stroke="#ffce5d" stroke-width="4"/>
   <circle cx="100" cy="39" r="5" fill="#fff2ab"/>
   <path d="M146 76q3-6 6 0l4 15h-14Z" fill="#ffcb62"/>
   <g transform="rotate(-12 76 100)"><rect x="48" y="87" width="81" height="22" rx="8" fill="#fff9e6"/>
   <ellipse cx="53" cy="98" rx="6" ry="11" fill="#ffda8c"/><path d="M80 87h14v22H80z" fill="#55dabe"/></g>
  </g>`
 };
 function illustration(id){
  return `<svg class="dessin-cycle" viewBox="0 0 200 132" aria-hidden="true">
   <ellipse cx="100" cy="116" rx="62" ry="7" fill="currentColor" opacity=".15"/>
   <circle cx="100" cy="64" r="61" fill="white" opacity=".48"/>
   <path d="m34 20 3 9 8 3-8 3-3 9-3-9-9-3 9-3zm135 39 3 8 8 3-8 3-3 8-3-8-7-3 7-3Z" fill="currentColor"/>
   <circle cx="153" cy="17" r="5" fill="#ffbf47"/>
   <g stroke="#322d6b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${dessins[id]}</g></svg>`;
 }
 function titre(liste){
  if(!liste.length)return texte('Quel est ton niveau ?','What is your level?');
  const fin=liste.at(-1);
  if(fin.liens||!fin.enfants.length)return fin.nom;
  if(fin.enfants[0].liens||fin.enfants[0].chapitre)return texte('Mes matières','My subjects');
  if(liste.length===1)return texte('Choisis ta classe','Choose your year');
  if(liste[0].id==='lycee')return texte('Choisis ta série','Choose your stream');
  return liste.length===2?texte('Choisis ta filière','Choose your program'):texte('Choisis ton semestre','Choose your semester');
 }
 const bientot=()=>texte('Bientôt','Coming soon');
 function carte(e,rang,cycle){
  const reference=code([...actuel,e]);
  const documents=fomesoutra.nombre(reference),total=fomesoutra.cours(reference).lecons.length;
  const compteur=total?total+(e.id==='anglais'?texte(' unités',' units'):texte(' leçons',' lessons')):documents?documents+' PDF':'';
  if(e.chapitre)return `<a class="choix-etude lycee" data-chapitre="${e.id}" href="${e.chapitre}"><i>${icone('livre')}</i>
   <span class="intitule"><strong>${e.nom}</strong><small>${texte('1 chapitre · Gaz parfaits','1 chapter · Ideal gases')+(compteur?' · '+compteur:'')}</small></span>
   <span class="direction">${icone('fleche')}</span></a>`;
  const vide=!documents&&!(e.liens||e.enfants).length;
  const couleur=cycle?e.id:['college','lycee','universite'][rang%3];
  const info=e.id==='s1'||e.id==='s2'?
    texte('Semestre ','Semester ')+e.id[1]+(e.info?' · '+e.info+' · '+texte('à vérifier','unconfirmed'):''):e.info;
  return `<button type="button" class="choix-etude ${couleur}" data-choix="${e.id}">
   ${cycle?'<span class="fond-cycle">'+illustration(e.id)+'</span>':e.liens?'<i>'+icone('livre')+'</i>':''}
   <span class="intitule"><strong>${e.nom}</strong>${info?'<small>'+info+'</small>':''}
   ${compteur?'<small>'+compteur+'</small>':''}
   ${vide?'<small class="a-venir">'+bientot()+'</small>':''}</span>
   <span class="direction">${icone('fleche')}</span></button>`;
 }
 function contenu(liste){
  const fin=liste.at(-1);
  const enfants=fin?fin.enfants:niveaux;
  if(fin?.liens?.length){
   return `<h2>${texte('Ressources associées','Related resources')}</h2>
    <p class="description-ressources">${texte('Ces contenus existants peuvent couvrir une partie de la matière à un autre niveau.','These existing materials may cover part of the subject at another level.')}</p>
    <div class="grille-choix ressources">${fin.liens.map(([nom,lien,picto])=>`<a class="choix-etude college" href="${esc(lien)}"><i>${icone(picto)}</i><strong class="intitule">${nom}</strong><span class="direction">${icone('fleche')}</span></a>`).join('')}</div>`;
  }
  if(!enfants?.length&&fomesoutra.nombre(code(liste)))return '';
  if(!enfants?.length)return `<div class="sans-contenu">${icone('livre')}<h2>${bientot()}</h2>
    <p>${texte('Aucun contenu disponible pour le moment.','No materials available yet.')}</p></div>`;
  const type=!fin?'cycles':(enfants[0].liens||enfants[0].chapitre)?'matieres-etudes':'classes';
  const cartes=enfants.map((e,i)=>carte(e,i,!fin)).join('');
  return `<div class="grille-choix ${type}" style="--nombre:${Math.min(enfants.length,4)}">${cartes}</div>`;
 }

 function fil(liste){
  if(!liste.length)return '';
  const debut=texte('Niveaux','Levels');
  return `<nav class="fil-etudes" aria-label="${texte('Parcours choisi','Study path')}">
   <button type="button" id="retourParcours">← ${texte('Retour','Back')}</button>
   <div><button data-etape="0">${debut}</button>${liste.map((e,j)=>`<span aria-hidden="true">›</span>${j===liste.length-1?'<strong aria-current="step">'+e.nom+'</strong>':'<button data-etape="'+(j+1)+'">'+e.nom+'</button>'}`).join('')}</div>
  </nav>`;
 }
 function entrainementLocal(liste){
  const chemin=code(liste),q=ficheParcours(chemin);
  if(!q)return;
  const fiche=document.createElement('details');
  fiche.className='fiche24';
  fiche.innerHTML='<summary><span></span><strong></strong></summary><div><p></p><h3></h3><div class="choix24"></div><p role="status" hidden></p><a href="parcours.html"></a></div>';
  fiche.querySelector('summary span').textContent=texte('Fiche et exercice','Study card and exercise');
  fiche.querySelector('strong').textContent=q.titre;
  fiche.querySelector('p').textContent=q.rappel;
  fiche.querySelector('h3').textContent=q.question;
  const reponses=fiche.querySelector('.choix24'),note=fiche.querySelector('[role=status]');
  const options=[...q.options];
  for(let i=options.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];
  }
  for(const reponse of options){
   const b=document.createElement('button');b.type='button';b.textContent=reponse;
   b.onclick=()=>{
    const ok=reponse===q.bon;
    note.hidden=false;
    note.textContent=(ok?'Bravo ! ':'À revoir. ')+q.solution;
    b.className=ok?'juste24':'erreur24';
    if(ok){
     for(const choix of reponses.children)choix.disabled=true;
     window.mina?.('bravo');
    }else{
     b.disabled=true;
     memoire.erreur('mission/'+code(liste.slice(0,-1))+'/'+liste.at(-1).id+'/0',liste.at(-1).nom,q.question,q.bon+' · '+q.solution);
    }
   };
   reponses.append(b);
  }
  if(telephoneAlgo)fiche.querySelector('a').remove();
  else fiche.querySelector('a').textContent=texte('Missions informatiques en 3D →','3D computing missions →');
  return fiche;
 }
 function rendre(focus=false){
  const liste=actuel,avis=avertissement(liste),niveau=!liste.length;
  const zone=$('#app');
  const guide=zone.querySelector('.portail .mina.bonjour');
  S=null;$('#info').textContent=db.name||'';$('#time').textContent='';
  $('#end').hidden=$('#mini').hidden=$('#wm').hidden=true;
  zone.innerHTML=`<div id="accueil" class="portail${niveau?' debut':''}">
   ${fil(liste)}
   <div class="tete-parcours"><div class="hero">
    <div><span class="kicker">${texte('Espace de révision','Study space')}</span>
     <h1 tabindex="-1">${titre(liste)}</h1>
     </div>
     <div class="modes38" role="group" aria-label="${texte('Interface','Interface')}">
      <button type="button" data-interface38="complete" aria-pressed="${!optionsAlgo.simple}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z"/></svg>${texte('Complète','Full')}</button>
      <button type="button" data-interface38="simple" aria-pressed="${!!optionsAlgo.simple}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2 4h16M2 10h16M2 16h10"/></svg>Simple</button>
     </div>
    </div></div>
   <section class="zone-etudes" aria-label="${texte('Parcours','Study path')}">
    ${avis?'<p class="programme-info">'+avis+'</p>':''}
    ${contenu(liste)}
   </section>
   ${seanceGuidee.entree()}
   <div class="entete-outils"><button id="plus38" type="button" aria-controls="outils38" aria-expanded="false">${texte('Mes outils','My tools')} <span aria-hidden="true"></span></button><h2>${texte('Mes outils','My tools')}</h2>
    <a href="?catalogue=1" id="catalogue">${icone('livre')} ${texte('Tous les cours','All courses')} →</a>
   </div>
   <div id="outils38">
   ${raccourcis(true)}
   <a id="ouvrirParcours3d" href="parcours.html"><span class="sceau-3d"><svg viewBox="0 0 32 32" stroke="currentColor" width="30" height="30" fill="none" stroke-linejoin="round" stroke-width="2" aria-hidden="true"><path d="m16 2 13 7v14l-13 7-13-7V9zM3 9l13 7 13-7M16 16v14M10 6l13 7v7"/></svg></span>
    <span><strong>Parcours du chercheur</strong><small>${texte('Missions en 3D · Linux, cybersécurité, programmation et IA.','3D missions · Linux, cybersecurity, programming and AI.')}</small></span>${icone('fleche')}</a>
   <div class="suivi9">${collectionBadges()}
   <details id="calendrier"><summary>Mon calendrier et mes examens</summary><div id="agenda7"></div></details></div>
   </div></div>`;
  if(telephoneAlgo)zone.querySelector('#ouvrirParcours3d')?.remove();
  for(const b of zone.querySelectorAll('[data-interface38]'))b.onclick=()=>choisirInterface(b.dataset.interface38==='simple');
  $('#plus38').onclick=e=>{
   const b=e.currentTarget;
   b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');
  };
  seanceGuidee.brancher();
  const choixPDF=fomesoutra.selection(code(liste));
  if(choixPDF)zone.querySelector('.zone-etudes').prepend(choixPDF);
  const fiche=entrainementLocal(liste);
  if(fiche)zone.querySelector('.zone-etudes').prepend(fiche);
  tableauDuJour(zone,liste);
  if(guide)zone.querySelector('.tete-parcours').append(guide);
  const direct=zone.querySelector('[data-chapitre]');
  if(direct)direct.onclick=()=>{try{stockage.setItem('matiereLiee',code(liste)+'.'+direct.dataset.chapitre)}catch{}};
  const choix=liste.length?liste.at(-1).enfants:niveaux;
  zone.querySelectorAll('[data-choix]').forEach(b=>b.onclick=()=>{
   const suivant=choix.find(e=>e.id===b.dataset.choix);
   if(suivant)aller([...liste,suivant],true);
  });
  if(liste.length){
   $('#retourParcours').onclick=()=>{
    const precedent=liste.slice(0,-1);
    if(history.state?.parentEtudes===code(precedent))history.back();
    else aller(precedent);
   };
   zone.querySelectorAll('[data-etape]').forEach(b=>b.onclick=()=>aller(liste.slice(0,+b.dataset.etape)));
  }
  $('#reviser8').onclick=memoire.ouvrir;
  $('#voirVisu').onclick=()=>visualiserAlgorithmes();
  $('#aidePhoto').onclick=()=>aidePhoto();
  $('#mentor').onclick=()=>ouvrirTuteur(C,0);
  $('#libre').onclick=()=>libre(['lx','py','web'].includes(C)?C:'algo');
  installerCalendrier($('#agenda7'));
  if(focus){zone.querySelector('h1').focus({preventScroll:true});scrollTo(0,0)}
 }
 function aller(liste,avancer=false){
  const etat={etudes:code(liste)};
  if(avancer)etat.parentEtudes=code(actuel);
  const url=new URL(location.href);
  url.search='';url.hash='';
  if(liste.length)url.searchParams.set('parcours',etat.etudes);
  try{history[avancer?'pushState':'replaceState'](etat,'',url)}catch{}
  garder(liste);rendre(true);
 }
 function demarrer(){
  const param=new URLSearchParams(location.search);
  if(param.has('parcours'))garder(chemin(param.get('parcours')));
  try{
   if(history.state?.etudes!==code(actuel))history.replaceState({etudes:code(actuel)},'');
  }catch{}
  rendre();
  const outil=param.get('outil');
  if(['seance','voirVisu','mentor','reviser8','aidePhoto'].includes(outil)){
   const lien=new URL(location.href);lien.searchParams.delete('outil');
   history.replaceState(history.state,'',lien);
   document.getElementById(outil).click();
  }
 }
 addEventListener('popstate',e=>{
  if(typeof e.state?.etudes!=='string'||S||$('#quit'))return;
  garder(chemin(e.state.etudes));rendre(true);
 });
 $('#prefs').addEventListener('close',()=>{if($('#accueil.portail'))rendre()});
 const actualiser=()=>{if($("#accueil.portail"))tableauDuJour($("#app"),actuel)};
 addEventListener("pageshow",e=>{if(e.persisted)actualiser()});
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)actualiser()});
 document.addEventListener("close",e=>{if(e.target.id==="espacement")actualiser()},true);
 return {demarrer,retour:()=>aller(actuel),rafraichir:actualiser};
})();
