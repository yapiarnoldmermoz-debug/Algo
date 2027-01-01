// Catalogue commun. Seul un ajout explicite crée une copie dans la bibliothèque privée.
(()=>{
 const guides=[
  ['algo','Algorithmique',6,'Variables, conditions, boucles et tableaux'],
  ['py','Python',6,'De la saisie aux fonctions récursives'],
  ['web','Développement web',3,'Créer une page avec HTML, CSS et JavaScript'],
  ['lx','Linux',2,'Commandes, fichiers et scripts Bash'],
  ['ia','IA',4,'Recherche, raisonnement et apprentissage'],
  ['hyg','Hygiène numérique',4,'Protéger son identité et ses données'],
  ['alg','Algèbre',4,'Matrices, systèmes et espaces vectoriels'],
  ['proba','Probabilités',4,'Dénombrement, lois et formule de Bayes'],
  ['en','Anglais',7,'Informatique, grammaire et communication'],
  ['tp-physique','TP de physique',4,'Mesure, dispersion, graphique et compte rendu'],
  ['tp-chimie','TP de chimie',4,'Concentration, dilution, dosage et contrôle des résultats'],
  ['cinetique','Cinétique et équilibre en solution',4,'Vitesse, ordre un, quotient de réaction et équilibre'],
  ['expression','Techniques d’expression',4,'Consigne, prise de notes, résumé et présentation des résultats'],
  ['py','Python au lycée',216,'Arnaud Bodin · Exo7','python-lycee','python1','4.0'],
  ['py','Python au lycée · Tome 2',285,'Arnaud Bodin · Algorithmes et programmation','python2','python2','4.0'],
  ['analyse','Analyse en première année',207,'Collectif Exo7 · Suites, fonctions et intégrales','analyse-1','analyse-1','3.0 FR'],
  ['alg','Algèbre en première année',246,'Collectif Exo7 · Logique et algèbre','algebre-1','algebre-1','3.0 FR']
 ];
 const filtre=$('sujetGuide'),bloc=$('partages'),grille=$('guides'),suite=$('suiteGuides');
 const matieres=new Map(guides.filter(g=>!g[4]).map(([k,m])=>[k,m]));
 matieres.set('analyse','Analyse');
 matieres.set('expression','Technique d’expression');
 for(const [k,m] of matieres)filtre.add(new Option(m,k));
 const cours=new URLSearchParams(location.search).get('cours');
 let tout=false,attente=false;
 const cible=new URLSearchParams(location.search).get('collection');
 const parcours=classement($('arbre'),()=>{tout=false;filtre.value='';liste()},cible);
 for(const nom of parcours.matieres)if(!subjects.includes(nom))for(const el of [$('m'),$('filter')])el.add(new Option(nom,nom));
 const saisie=$('chercherLivre'),panneau=$('choixLivre');
 $('filtresLivre').onclick=()=>{
  panneau.hidden=!panneau.hidden;$('filtresLivre').setAttribute('aria-expanded',String(!panneau.hidden));
 };
 $('toutGuide').onclick=()=>{saisie.value='';parcours.effacer()};
 saisie.oninput=()=>{tout=false;liste()};
 const requete=new URLSearchParams(location.search);
 const livre=requete.get('livre');
 // Les liens vers une fiche interne sont attachés à leur matière et à la liste des guides.
 const interne=livre&&cible&&fomesoutra.cours(cible).support===livre;
 const ouvrage=guides.find(g=>livre&&(g[4]||g[0])===livre);
 let pageInitiale;
 if(ouvrage){if(!interne){parcours.effacer();filtre.value=ouvrage[0]}if(requete.has('page'))pageInitiale=Math.max(1,Math.min(ouvrage[2],parseInt(requete.get('page'),10)||1))}
 else if(matieres.has(cours)){parcours.effacer();filtre.value=cours}
 function liste(){
  const chemin=parcours.selection(),matiere=chemin.find(e=>!e.enfants);
  function associer(m,liste){
   const k=m.id;
   const themes={
    anglais:['en'],tic:['hyg','web'],informatique:['algo','py','lx'],methodes:['alg','analyse'],
    'algo-py':['algo','py'],algo:['algo','py'],proba:['proba'],'stats-proba':['proba'],
    analyse:['analyse'],suites:['analyse'],integral:['analyse'],structures:['alg'],logique:['alg','ia'],
    matrices:['alg'],vecteurs:['alg'],reduction:['alg'],algebre:['alg'],
    maths:liste[0].id==='lycee'?['py',...(m.liens?.length?['proba']:[])]:[]
   };
   const support=fomesoutra.cours(orientation.code([...liste,m])).support;
   return support?[support]:themes[k]||[];
  }
  const categories=new Set(parcours.familles().flatMap(f=>f.matieres.filter(m=>!matiere||m===matiere).flatMap(m=>associer(m,f.liste))));
  const disponibles=guides.filter(g=>(!chemin.length||categories.has(g[0]))&&!(chemin[0]?.id==='lycee'&&g[0]==='py'&&!g[4]));
  for(const opt of filtre.options)opt.hidden=!!opt.value&&!disponibles.some(g=>g[0]===opt.value);
  const mots=norm(saisie.value).split(/\s+/);
  const choix=disponibles.filter(g=>(!filtre.value||filtre.value===g[0])&&mots.every(m=>norm([g[1],g[3],matieres.get(g[0])].join(' ')).includes(m)));
  const etat=$('etatGuide'),limite=6;
  const contexte=[...chemin.map(e=>e.nom),matieres.get(filtre.value)].filter(Boolean).join(' › ')||'Tous les parcours';
  const codes=parcours.familles().flatMap(f=>f.matieres.filter(m=>
   (!matiere||m===matiere)&&(!filtre.value||associer(m,f.liste).includes(filtre.value))
  ).map(m=>orientation.code([...f.liste,m])));
  const nombre=choix.length+catalogueFS.filtrer(codes,mots);
  etat.textContent=(nombre?nombre+' PDF':saisie.value.trim()?'Aucun résultat':'Bientôt')+' · '+contexte;
  $('filtresLivre').classList.toggle('filtreActif',!!(chemin.length||filtre.value));
  $('toutGuide').hidden=!chemin.length&&!filtre.value&&!saisie.value;
  if(chemin.some(e=>e.id==='ssmt')&&chemin.some(e=>e.id==='s2')&&(!matiere||matiere.id==='thermo')){
   const a=document.createElement('a');a.href='cours-thermodynamique.html';a.textContent='Lire le cours interactif de thermodynamique →';etat.append(document.createElement('br'),a);
  }
  grille.replaceChildren();suite.hidden=choix.length<=limite;suite.textContent=tout?'Réduire la sélection':'Voir les '+choix.length+' cours';
  for(const [k,nom,n,desc,id=k,original,licence] of choix){
   const card=document.createElement('div');card.className='guide-public';
   card.hidden=!tout&&grille.children.length>=limite;
   card.innerHTML=`<small>${icon('book')} ${original?'LIVRE':'GUIDE'} · ${n} pages</small><h3>${nom}</h3><p>${desc}</p>
    <div><button aria-label="Ajouter ${nom} à mes documents">+ Mes PDF</button></div>`;
   if(original)card.querySelector('p').insertAdjacentHTML('beforeend',`<br><a rel="noopener noreferrer" target="_blank" href="https://exo7.emath.fr/cours/livre-${original}.pdf">Source</a> · <a rel="noopener noreferrer" target="_blank" href="https://creativecommons.org/licenses/by-nc-sa/${k==='py'?'4.0/deed.fr':'3.0/fr/'}">CC BY-NC-SA ${licence}</a>`);
   const couverture=document.createElement('button');couverture.className='ouvrirPDF';couverture.title='Lire '+nom;couverture.setAttribute('aria-label','Lire le PDF · '+nom);
   couverture.innerHTML=icon('pdf')+'<span>Lire</span>';
   card.prepend(couverture);
   card.querySelectorAll('button').forEach((b,i)=>b.onclick=async()=>{
    if(attente||viewer)return;
    const titre=nom+'.pdf',texte=i?b:b.querySelector('span'),ancien=texte.textContent,info=$('infoGuide');info.textContent='';
    if(i&&docs.some(d=>d.n===titre)){info.textContent='Tu as déjà un fichier de ce nom dans tes documents.';return}
    attente=true;b.setAttribute('aria-busy','true');texte.textContent=i?'Ajout…':'…';
    try{
     const res=await fetch('supports/'+id+'.pdf');
     if(!res.ok)throw Error();
     const f=new File([await res.blob()],titre,{type:'application/pdf'});
     if(i){
      if(!db||adding){info.textContent='Enregistrement indisponible. Réessaie dans un instant.';return}
      openAdd();$('m').value=matieres.get(k);await add([f]);
     }else if(!viewer&&!document.querySelector('dialog[open]')){const page=pageInitiale;pageInitiale=undefined;await read({f,n:titre,livre:id},page)}
    }catch{info.textContent='Connexion nécessaire pour la première ouverture de ce cours.'}
    finally{b.removeAttribute('aria-busy');texte.textContent=ancien;attente=false;window.dispatchEvent(new Event('guideconsulte'))}
   });
   card.dataset.livre=id;
   outilsPDF.indication(card.querySelector('small'),{livre:id});
   const hors=document.createElement('button');
   hors.className='copie35';hors.type='button';hors.textContent='Hors ligne';
   hors.setAttribute('aria-label','Gérer hors connexion · '+nom);
   hors.onclick=()=>window.dispatchEvent(new CustomEvent('ouvrirhorsligne',{detail:id}));
   card.querySelector('div').append(hors);
   card.onclick=e=>{if(!e.target.closest('button,a'))couverture.click()};
   grille.append(card);
  }
 }
 filtre.onchange=()=>{tout=false;liste()};suite.onclick=()=>{tout=!tout;liste();if(!tout)bloc.scrollIntoView({block:'start'})};
 if(!cible&&!ouvrage&&!cours&&location.hash==='#docsFomesoutra')parcours.effacer();
 else liste();
 catalogueFS.activer(liste);
 if(ouvrage)grille.querySelector('[data-livre="'+(ouvrage[4]||ouvrage[0])+'"] .ouvrirPDF')?.click();
})();
