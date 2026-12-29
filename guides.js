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
  ['py','Python au lycée',216,'Arnaud Bodin · Exo7','python-lycee','python1','4.0'],
  ['alg','Algèbre en première année',246,'Collectif Exo7 · Logique et algèbre','algebre-1','algebre-1','3.0 FR']
 ];
 const filtre=$('sujetGuide'),bloc=$('partages'),grille=$('guides'),suite=$('suiteGuides');
 const matieres=new Map(guides.filter(g=>!g[4]).map(([k,m])=>[k,m]));
 for(const [k,m] of matieres)filtre.add(new Option(m,k));
 const cours=new URLSearchParams(location.search).get('cours');
 if(matieres.has(cours)){filtre.value=cours;bloc.open=true}
 let tout=false,attente=false;
 function liste(){
  const choix=guides.filter(g=>!filtre.value||filtre.value===g[0]);
  grille.replaceChildren();suite.hidden=choix.length<=3;suite.textContent=tout?'Réduire la sélection':'Voir les '+choix.length+' cours';
  for(const [k,nom,n,desc,id=k,original,licence] of choix.slice(0,tout?undefined:3)){
   const card=document.createElement('div');card.className='guide-public';
   card.innerHTML=`<small>${icon('book')} ${original?'LIVRE':'GUIDE'} · ${n} pages</small><h3>${nom}</h3><p>${desc}</p>
    <div><button>Lire le PDF</button><button aria-label="Ajouter ${nom} à mes documents">+ Mes documents</button></div>`;
   if(original)card.querySelector('p').insertAdjacentHTML('beforeend',`<br><a rel="noopener noreferrer" target="_blank" href="https://exo7.emath.fr/cours/livre-${original}.pdf">Source</a> · <a rel="noopener noreferrer" target="_blank" href="https://creativecommons.org/licenses/by-nc-sa/${k==='py'?'4.0/deed.fr':'3.0/fr/'}">CC BY-NC-SA ${licence}</a>`);
   card.querySelectorAll('button').forEach((b,i)=>b.onclick=async()=>{
    if(attente||viewer)return;
    const titre=nom+'.pdf',ancien=b.textContent,info=$('infoGuide');info.textContent='';
    if(i&&docs.some(d=>d.n===titre)){info.textContent='Tu as déjà un fichier de ce nom dans tes documents.';return}
    attente=true;b.setAttribute('aria-busy','true');b.textContent='Ouverture…';
    try{
     const res=await fetch('supports/'+id+'.pdf');
     if(!res.ok)throw Error();
     const f=new File([await res.blob()],titre,{type:'application/pdf'});
     if(i){
      if(!db||adding){info.textContent='Enregistrement indisponible. Réessaie dans un instant.';return}
      openAdd();$('m').value=matieres.get(k);await add([f]);
     }else if(!viewer&&!document.querySelector('dialog[open]'))await read({f,n:titre});
    }catch{info.textContent='Connexion nécessaire pour la première ouverture de ce cours.'}
    finally{b.removeAttribute('aria-busy');b.textContent=ancien;attente=false}
   });
   grille.append(card);
  }
 }
 filtre.onchange=()=>{tout=false;liste()};suite.onclick=()=>{tout=!tout;liste();if(!tout)bloc.scrollIntoView({block:'start'})};liste();
})();
