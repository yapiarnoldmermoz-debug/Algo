const durees={algo:MIN,py:MIN,lx:[15,35],web:[30,35,40],ia:[30,35,40,40],hyg:[30,30,40,40],proba:[40,40,40,45],alg:[40,45,40,40],en:Array(7).fill(30)};
const dessins={
 photo:'M3 6h4l2-3h6l2 3h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
 pas:'M3 4h18v16H3zM7 9l3 3-3 3m6 0h4',
 cartes:'M8 8h13v12H8zM3 15V3h13M12 12h5m-5 4h3',
 tuteur:'M21 11.5a8.6 8.6 0 0 1-9 8.5 10 10 0 0 1-4-.8L3 21l1.3-5A8.4 8.4 0 0 1 3 11.5a9 8.5 0 0 1 18 0ZM8 10h8m-8 4h5',
 livre:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
 code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',
 crayon:'M14 5l5 5M3 21l5-1L21 7l-4-4L4 16Z',
 dossier:'M2 6a2 2 0 0 1 2-2h6l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z',
 flash:'M14 2 4 14h7l-1 8 10-12h-7Z', cible:'M21 12a9 9 0 1 1-9-9m4 9a4 4 0 1 1-4-4m0 4L22 2m0 0-1 5m1-5-5 1',
 fleche:'M4 12h16m-7-7 7 7-7 7', cadenas:'M6 10h12v11H6ZM8 10V7a4 4 0 0 1 8 0v3m-4 4v3'
};
const icone=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${dessins[k]}"/></svg>`;
function selection(c){
 return `<label class="matiere">Matière <select aria-label="Matière" id="matiere">${Object.entries(matieres).map(([k,v])=>`<option value="${k}" ${k===c?'selected':''}>${v}</option>`).join('')}</select></label>`;
}
function raccourcis(accueil=false){
 const outil=(id,logo,titre,lien='')=>{
  const tag=lien?'a':'button';
  return `<${tag} id="${id}" ${lien?'href="'+lien+'"':''}><i>${icone(logo)}</i><span>${titre}</span></${tag}>`;
 };
 const pratiques=outil('libre','code','Éditeur de code')+outil('mentor','tuteur','Mon tuteur')+outil('aidePhoto','photo','Aide par photo');
 const etude=outil('mesNotes','dossier','Mes matières','bibliotheque.html#matieres')+outil('voirVisu','pas','Visualiseur')+outil('reviser8','cartes','Révision espacée<span id="nbRevisions">'+(memoire.nombre()?' · '+memoire.nombre():'')+'</span>');
 return '<nav class="outils9" aria-label="Outils">'+pratiques+(accueil?etude:'')+'</nav>';
}
function home(){
 adresseEtude('catalogue',C);
 S=null;$("#info").textContent=db.name||"";$("#time").textContent="";$("#end").hidden=$("#mini").hidden=$("#wm").hidden=true;
 const list=chapitres[C],gagnes=BADGES[C].filter((_,i)=>won(C,i)).length;
 const libres=BOOK[C].length;
 $("#app").innerHTML=`<div id="accueil">
 <a class="retour-catalogue" href="./">← Retour à mon parcours</a>
 <div class="hero"><div><span class="kicker">Espace de révision</span><h1>Que veux-tu travailler ?</h1>
 <p>Choisis une matière pour retrouver ses cours, ses exercices et ses corrigés.</p>
 <div id="ancre"><div id="flottant">${selection(C)}<button id="revision">${icone('livre')} Voir le cours</button></div></div></div></div>
 <div class="tableau"><div><span class="kicker">Mon parcours</span><h2>${matieres[C]}</h2>
 <p class="muted">${libres} chapitres à réviser librement. Les épreuves chronométrées nécessitent une caméra.</p>
 <label class="ouvrir"><input id="free" type="checkbox"> Déverrouiller tous les niveaux pour réviser</label>
 <div class="etapes">${list.map((nom,i)=>`<article><span class="numero">${String(i+1).padStart(2,'0')}</span><div><strong>${nom}</strong>
 <small>${durees[C][i]} min · Meilleur score ${score(i)} %${won(C,i)?' · Niveau réussi':''}</small></div>
 <div class="actions">${i<libres?`<button data-lesson="${i}">Réviser</button>`:''}<button data-l="${i}"></button></div></article>`).join('')}</div>
 <h3>Examens blancs</h3><div class="examens">
 <button data-x>Examen blanc <small>${C==='lx'?'2 scripts, 2 commandes et 4 questions · 45 min':'3 exercices et 20 questions · 60 min'} · Record ${score('x')} %</small></button>
 ${['alg','proba'].includes(C)?['s1','s2'].map((i,k)=>`<button data-s="${i}">Sujet de mathématiques ${k+1}<small>Logique ${k?'sans':'avec'} table de vérité, vecteurs et matrices · 2 h · Record ${score(i)} %</small></button>`).join(''):''}
 <button id="grand" ${gagnes<list.length?'disabled':''}>Grand devoir de synthèse · ${C==='lx'?4:20} QCM<small>${gagnes<list.length?`Réussis tous les niveaux pour y accéder (${gagnes}/${list.length}).`:'Badge à partir de 70 % · Record '+score('g')+' %'}</small></button></div></div>
 <aside>${raccourcis()}<section class="box"><h3>${icone('flash')} Révision rapide</h3><p>${matieres[C]} · Sans caméra</p><button id="flashMatiere">${icone('cartes')} Flashcards · ${libres*4} cartes</button><a class="plan-lien" href="profil.html#planning">Planifier mes révisions →</a><button id="revoir8">Révision espacée · ${memoire.nombre()}</button><div id="rapide"></div></section>
 <section class="box" id="preparer"><h3>${icone('cible')} Préparer une épreuve</h3>
 <p>Active la caméra avant de lancer un niveau ou un examen blanc.</p>
 <label for="nm">Nom et matricule</label><input id="nm" maxlength="80" autocomplete="off" placeholder="Facultatif">
 <label class="nom13"><input id="memoriser13" type="checkbox"> Mémoriser ce nom sur cet appareil</label>
 <small id="etatNom13" role="status"></small>
 <video id="cam" autoplay muted playsinline></video><button id="on">Activer la caméra et le micro</button><button id="stopCam" hidden>Couper la caméra et le micro</button><span role="status" id="st"></span>
 <details><summary>Règles de l’épreuve</summary><p>Reste en plein écran. Un changement de fenêtre ou un bruit prolongé peut compter comme incident. Le sixième incident met fin à l’épreuve.</p>
 <p>Si la détection est active, une alerte apparaît après 3 secondes de regard détourné. Après 10 secondes, un écart est compté. L’épreuve s’arrête au 11ᵉ écart ou après 30 secondes sans visage. Copier et coller sont désactivés.</p></details></section>
 <div id="avancement"></div>
 ${collectionBadges()}</aside></div>
 <details id="calendrier"><summary>Mon calendrier et mes examens</summary><div id="agenda7"></div></details></div>`;
 placerChoix();
 $("#flashMatiere").onclick=()=>cartesDuCours(C);
 $("#aidePhoto").onclick=()=>aidePhoto();
 $("#mentor").onclick=()=>ouvrirTuteur(C,0);
 $("#matiere").onchange=e=>{C=e.target.value;home();scrollTo(0,0);$("#matiere").focus({preventScroll:true})};
 $("#libre").onclick=()=>libre(['lx','py','web'].includes(C)?C:'algo');
 $("#revision").onclick=()=>reviser(C);
 document.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>reviser(C,+b.dataset.lesson));
 const memoriser=$("#memoriser13"),nom=$("#nm");
 memoriser.checked=retenirIdentite;nom.value=db.name||'';
 function identiteEpreuve(){
  retenirIdentite=memoriser.checked;db.name=nom.value;
  $("#etatNom13").textContent=save()?retenirIdentite?'Nom conservé dans ce navigateur.':'Nom limité à cette page.':'Accès au stockage refusé. Vérifie les données du navigateur.';
 }
 nom.oninput=memoriser.onchange=identiteEpreuve;
 $("#on").onclick=media;$("#stopCam").onclick=stopMedia;
 if(stream){$("#cam").srcObject=stream;$("#cam").classList.add("active");$("#stopCam").hidden=false}
 const levels=[...document.querySelectorAll('[data-l]')];
 const update=()=>levels.forEach((b,i)=>{
   b.disabled=!!(i&&!$("#free").checked&&score(i-1)<60);
   b.innerHTML=b.disabled?icone('cadenas')+' Verrouillé':'Démarrer';
   b.title=b.disabled?`Obtiens 60 % au niveau ${i} ou coche la case de déverrouillage.`:'Démarrer l’épreuve';
   b.onclick=()=>start(i)
 });
 $("#free").onchange=update;update();
 $("[data-x]").onclick=()=>start('x');$("#grand").onclick=()=>start('g');
 document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>start(b.dataset.s));
 $("#revoir8").onclick=memoire.ouvrir;
 panneau();progres();installerCalendrier($("#agenda7"));
}
function retourEspace(){
 if(history.state?.depuisCatalogue){home();scrollTo(0,0)}
 else parcoursScolaire.retour();
}
function reviser(c,i=0){
 adresseEtude('cours',c,i);
 C=c;
 const f=BOOK[c][i],d=DETAIL[c][i],n=BOOK[c].length;
 $("#app").innerHTML=`<div id="lecon">
 <div class="bandeau">${dessinPage('livre')}<div><span class="kicker">Cours · Chapitre ${i+1} sur ${n}</span>
 <h1>${chapitres[c][i]}</h1><div class="outils-titre">${selection(c)}<button id="exercice">${icone("crayon")} Exercice ↓</button><button id="flashCours">${icone('cartes')} Flashcards</button><button id="retour">← Accueil</button></div></div></div>
 <div class="lecture"><nav aria-label="Chapitres"><span class="kicker">Sommaire</span>
 ${BOOK[c].map((_,j)=>`<button data-ch="${j}" ${i===j?'aria-current="step"':''}><span>${j+1}</span>${chapitres[c][j]}</button>`).join('')}
 ${c==='alg'?'<a href="cours-espaces-vectoriels.html">Espaces vectoriels en détail</a>':''}
 ${['alg','proba','ia'].includes(c)?'<a href="cours-raisonnements.html">Logique et démonstrations</a>':''}
 </nav><article class="fiche"><div class="introFiche"><h2>La leçon</h2>
 <div class="liensFiche">${c==='web'?'<button id="tester">Projet web ↓</button>':''}${['algo','py'].includes(c)?'<button id="pasCours">Pas à pas</button>':''}<button id="liensCours">Documents</button>${videoCours[c+i]?.length?'<button id="ouvrirVideos">Vidéos</button>':''}<button id="discuter">${icone('tuteur')} Mon tuteur</button></div></div><p>${esc(d[0])}</p>
 ${c==='web'?leconWeb(i):''}
 ${seanceGuidee.entree(c,i)}
 <h3>Les points clés</h3><div class="memo">${esc(f)}</div>
 <h3>Exemple commenté</h3><pre>${esc(d[1])}</pre>
 <h4>Le raisonnement étape par étape</h4><ol>${d[2].split('\n').map(s=>`<li>${esc(s)}</li>`).join('')}</ol>
 <p class="attention"><strong>Piège à éviter</strong><br>${esc(d[3])}</p>
 <section id="cas"></section>
 ${c==='web'?'<section id="projet"></section>':''}
 <h3>À toi de jouer</h3><p>${esc(d[4])}</p><details><summary>Voir la réponse expliquée</summary><p>${esc(d[5])}</p></details>
 <section id="atelier"></section>
 <section id="references">${sourcesCours(c,i)}</section>
 ${c==='algo'?`<details><summary>Les 12 structures du cours</summary>${structures()}</details>`:''}
 <div class="ligne"><button id="go">Voir les épreuves</button>${i+1<n?'<button class="p" id="suivant">Chapitre suivant →</button>':''}</div></article></div></div>`;
 sommaireMobile();
 seanceGuidee.brancher(c,i);
 $("#retour").onclick=retourEspace;$("#go").onclick=()=>{home();$('.etapes').scrollIntoView()};
 $('#matiere').onchange=e=>reviser(e.target.value);
 document.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>reviser(c,+b.dataset.ch));
 if($('#suivant'))$('#suivant').onclick=()=>reviser(c,i+1);
 $('#flashCours').onclick=()=>cartesDuCours(c,i);
 if($('#pasCours'))$('#pasCours').onclick=()=>visualiserAlgorithmes(i);
 $('#liensCours').onclick=()=>$('#docs8').scrollIntoView({block:'center'});
 if($('#ouvrirVideos'))$('#ouvrirVideos').onclick=()=>$('#videos8').scrollIntoView({block:'center'});
 $('#discuter').onclick=()=>ouvrirTuteur(c,i);
 window.mina?.('courage');
 afficherCas(c,i);
 if(c==='web')projetWeb(i);
 atelier(c,i);$('#exercice').onclick=exercices.rejoindre;scrollTo(0,0);
 lectureLocale.suivre($("#lecon"),c,i);
 const demande=new URLSearchParams(location.search);
 if(demande.has('essai')||demande.get('exercice')==='1'){
  const zone=$('#atelier');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{if(zone.isConnected)exercices.rejoindre()}));
 }
}

$("#maison").onclick=e=>{e.preventDefault();parcoursScolaire.retour()};
$("#editeur").onclick=e=>{e.preventDefault();libre(['lx','py','web'].includes(C)?C:'algo')};

// L'ancre conserve sa hauteur quand les deux commandes quittent la bannière.
function placerChoix(){
 const point=document.getElementById('ancre');
 if(!point)return;
 const bar=point.firstElementChild, top=innerWidth<=640?7:document.querySelector('header').offsetHeight+8;
 const fixe=point.getBoundingClientRect().top<top;
 if(fixe){
  bar.style.setProperty('--haut',top+'px');
  if(!bar.classList.contains('fixe'))point.style.minHeight=bar.offsetHeight+'px';
 }else point.style.minHeight='';
 bar.classList.toggle('fixe',fixe);
}
addEventListener('scroll',placerChoix,{passive:true});
addEventListener('resize',placerChoix);

// Garder une URL utilisable après rechargement, y compris depuis le sommaire mobile.
function adresseEtude(vue,c,i){
 const u=new URL(location.href),q=u.searchParams;
 const meme=vue==='cours'?q.get('cours')===c&&Number(q.get('chapitre')||1)===i+1:
  vue==='editeur'?q.get('editeur')===c:q.get('catalogue')==='1'&&(q.get('matiere')||'algo')===c;
 const etat={vue,c,i,depuisCatalogue:vue!=='catalogue'&&(q.get('catalogue')==='1'||!!history.state?.depuisCatalogue)};
 const remplacer=meme||vue==='editeur'&&q.has('editeur')||vue==='catalogue'&&q.has('catalogue');
 if(!meme){
  u.search='';u.hash='';
  if(vue==='cours'){q.set('cours',c);q.set('chapitre',i+1)}
  else if(vue==='editeur')q.set('editeur',c);
  else{q.set('catalogue','1');q.set('matiere',c)}
 }
 try{history[remplacer?'replaceState':'pushState'](etat,'',u)}catch{}
}
addEventListener('popstate',e=>{
 const s=e.state;
 if(!s||!Object.hasOwn(BOOK,s.c)||S||$('#quit'))return;
 if(s.vue==='cours'&&Number.isInteger(s.i)&&BOOK[s.c][s.i])reviser(s.c,s.i);
 else if(s.vue==='editeur'&&['py','lx','algo','web'].includes(s.c))libre(s.c);
 else if(s.vue==='catalogue'){C=s.c;home()}
});
