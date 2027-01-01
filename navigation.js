(()=>{
 const nav=document.getElementById('navigation'),focus=document.getElementById('concentrer');
 if(telephoneAlgo)document.getElementById('navJeu')?.remove();
 if(stockage.utilisateur){
  const espace=document.getElementById('espace');
  espace.classList.add('compte-actif');
  espace.title='Mon espace · Compte Google connecté';
  espace.setAttribute('aria-label',espace.title);
 }
 const racines=[...nav.querySelectorAll('button.racine10')];
 const fermer=()=>racines.forEach(b=>{b.setAttribute('aria-expanded','false');b.nextElementSibling.hidden=true});
 for(const b of racines)b.onclick=()=>{
  const ouvrir=b.nextElementSibling.hidden;fermer();
  if(ouvrir){b.setAttribute('aria-expanded','true');b.nextElementSibling.hidden=false}
 };
 document.addEventListener('click',e=>{if(!e.target.closest('#navigation button'))fermer()});
 document.addEventListener('focusin',e=>{if(!nav.contains(e.target))fermer()});
 function concentrer(actif){
  document.body.classList.toggle('concentration',actif);
  focus.setAttribute('aria-pressed',String(actif));
  focus.title=actif?'Quitter le mode concentration':'Mode concentration';
  focus.setAttribute('aria-label',focus.title);
  if(actif)window.speechSynthesis?.cancel();
  window.dispatchEvent(new Event('resize'));
 }
 focus.onclick=()=>concentrer(!document.body.classList.contains('concentration'));
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||document.querySelector('dialog[open]'))return;
  const ouvert=racines.find(b=>!b.nextElementSibling.hidden);
  if(ouvert){fermer();ouvert.focus()}
  else if(document.body.classList.contains('concentration'))concentrer(false);
 });
 function ajuster(){
  const page=document.body.dataset.page;
  const lecture=document.querySelector('#lecon,.lecture-longue'),code=document.querySelector('.atelier-code');
  const actif=lecture||document.querySelector('#accueil:not(.portail)')||page==='mesFichiers'?'apprendre':
      code||page==='mesDevoirs'?'pratiquer':page==='entraide'?'explorer':page==='espace'?'espace':'maison';
  for(const b of nav.querySelectorAll('.racine10')){
   const courant=b.id||b.getAttribute('aria-controls').slice(6);
   if(courant===actif)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  }
  focus.hidden=!(lecture||code);
  if(focus.hidden&&document.body.classList.contains('concentration'))concentrer(false);
 }
 document.addEventListener('DOMContentLoaded',()=>{
  ajuster();
  const app=document.getElementById('app');
  if(app)new MutationObserver(ajuster).observe(app,{childList:true});
 });
 addEventListener('pageshow',fermer);
})();

function dessinPage(nom){
 if(nom==='code')return '<img class="art-page" src="illustration.svg" alt="">';
 return `<svg class="art-page" viewBox="0 0 360 224" aria-hidden="true"><use href="univers.svg#${nom}"/></svg>`;
}

// Les chapitres et les liens de recherche utilisent les mêmes titres que les cours.
(()=>{
 const ouvrir=document.getElementById('chercherSite');
 ouvrir.setAttribute('aria-keyshortcuts','Control+K Meta+K /');
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing||e.altKey||e.repeat||document.querySelector('dialog[open],#quit,#end:not([hidden])'))return;
  if(e.target.closest('input,textarea,select,[contenteditable]'))return;
  if((e.ctrlKey||e.metaKey)?e.key.toLowerCase()!=='k':e.key!=='/')return;
  if(!ouvrir.getClientRects().length)return;
  e.preventDefault();ouvrir.click();
 });
 ouvrir.onclick=()=>{
  const d=document.createElement('dialog');
  d.id='rechercheSite';d.setAttribute('aria-label','Rechercher dans AlgoEntraîne');
  d.innerHTML=`<div class="commande9"><input type="search" aria-label="Cours, exercice ou outil" placeholder="Cours, exercice, outil…" autocomplete="off" maxlength="100"><button aria-label="Fermer">×</button></div>
  <div class="filtresRecherche" role="group" aria-label="Filtrer les résultats">
   <button>Tout</button><button>Cours</button><button>Exercices</button><button>Outils</button><button>Flashcards</button>
  </div><p role="status"></p><div class="resultats9"></div>`;
  document.body.append(d);
  const champ=d.querySelector('input'),resultat=d.querySelector('.resultats9'),statut=d.querySelector('p');
  const pages=[
   ['Séance guidée','Cours, exemples et quiz','./?outil=seance','revision guidee comprendre memoriser exemple rappel defi quiz'],
   ['Tous les cours','Catalogue','./?catalogue=1'],
   ['Mes exercices','Brouillons et réponses à corriger','./?outil=exercices','exercices reprendre erreurs a revoir entrainement'],
   ['Mes matières','Bibliothèque','bibliotheque.html#matieres','pdf resume flashcards quiz'],
   ...(telephoneAlgo?[]:[['Parcours du chercheur','Jeu 3D','parcours.html','laboratoire salle serveur entreprise réunion']]),
   ['Mon carnet','Révisions','./?outil=carnet','favoris notes minuteur concentration'],
   ['Mon planning','Mon espace','profil.html#planning'],['Calendrier','Mon espace','profil.html#calendrier','examens'],
   ['Ma sauvegarde','Mon espace','profil.html#sauvegarde','exporter importer progression'],
   ['Devoirs et corrigés','Entraînement','devoirs.html','exercices'],
   ['Mes PDF privés','Bibliothèque','bibliotheque.html#prive'],['Cours pour tous','Bibliothèque','bibliotheque.html','livres pdf'],
   ['Communauté','Entraide','communaute.html','aide message binome'],
   ['Hors connexion','Téléchargements et installation','./?outil=horsligne','offline espace stockage cache internet pdf livre installer application'],
   ['Paramètres','Apparence et préférences','./?apparence=1','reglages langue theme sombre animation interface simple complete'],
   ['Personnages d’animé','Fonds et vidéos','./?apparence=anime','decor manga fond itachi luffy naruto'],
   ['Mon profil','Mon espace','profil.html','avatar guide connexion google gmail compte invité deconnexion'],
   ['Voix de Mina et Téo','Mon espace','profil.html#choixVoix','guide voix enfant personnage répliques audio importer son'],
   ['Thermodynamique','Physique-Chimie · L1','cours-thermodynamique.html','gaz parfaits'],
   ['Récurrence et contraposée','Logique','cours-raisonnements.html'],['Espaces vectoriels','Algèbre · Cours détaillé','cours-espaces-vectoriels.html']
  ];
  for(const c of ['py','algo','lx','web'])pages.push([matieres[c],'Éditeur de code','./?editeur='+c,'programmation']);
  for(const [nom,outil] of [['Visualiseur','voirVisu'],['Mon tuteur','mentor'],['Révision espacée','reviser8'],['Aide par photo','aidePhoto']])
   pages.push([nom,'Outils','./?outil='+outil]);
  // Mêmes intitulés et liens que dans les chapitres. Les recherches restent locales.
  const motsCles={
   algo:['affectation variable lire ecrire entree sortie','si alors sinon comparaison','pour tant que repeter compteur somme','indice case liste vecteur','procedure parametre appel fonction','tri recherche binaire dichotomique'],
   py:['print input int float calcul variable','if elif else booleen','for while range compteur','list dict cles dictionnaire index','def return fonction recursion','tri recherche dichotomique'],
   lx:['ls cd mkdir grep shell terminal commande dossier','shell boucle bash script'],
   web:['balise formulaire lien image page','flexbox grid style couleur responsive','dom evenement clic bouton js script'],
   alg:['matrice produit transposition','determinant inverse systeme cramer','base dimension vecteur','noyau image rang'],
   proba:['combinatoire factorielle','union intersection evenement','conditionnelle bayes independance','esperance variance loi']
  };
  const normaliser=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
  const filtres=[...d.querySelectorAll('.filtresRecherche button')];
  let filtre=0;
  const index=pages.map(([nom,theme,url,plus=''])=>{
   const cours=url.startsWith('cours-')||url.includes('catalogue=');
   const type=url.includes('outil=exercices')||url==='devoirs.html'?2:cours?1:3;
   return {nom,theme,url,plus,type};
  });
  for(const [c,noms] of Object.entries(chapitres))noms.forEach((nom,i)=>{
   if(nom==='Synthèse')return;
   const theme=matieres[c]+' · Chapitre '+(i+1),url='./?cours='+c+'&chapitre='+(i+1);
   const plus=motsCles[c]?.[i]||'';
   index.push({nom,theme,url,plus:plus+' cours lecon',type:1});
   index.push({nom,theme:'Exercice · '+theme,url:url+'&exercice=1',plus:plus+' exercices entrainement corriges',type:2});
   index.push({nom,theme:'Flashcards · '+theme,url:url+'&cartes=1',plus:plus+' cartes memoire revision',type:4});
  });
  for(const p of index){
   p.cle=normaliser(p.nom);
   p.champ=normaliser(p.nom+' '+p.theme+' '+p.plus);
  }
  function afficher(){
   const recherche=normaliser(champ.value);
   const mots=recherche.split(' ').filter(m=>!['de','du','les','des','la','le','sur','en','un','une','et','d','l'].includes(m));
   const cartes=mots.some(m=>m.startsWith('flash')||m==='cartes');
   const pratique=mots.some(m=>m.startsWith('exer')||m.startsWith('corrig')||m.startsWith('entrain'));
   const mode=filtre||(cartes?4:pratique?2:0);
   const liste=index.filter(p=>{
    if(mode&&p.type!==mode)return false;
    if(!mode&&(p.type===4||p.url.endsWith('&exercice=1')))return false;
    return mots.every(m=>p.champ.includes(m)||p.champ.includes(m.replace(/s$/,''))&&m.length>3);
   });
   const score=p=>p.cle===recherche?100:p.cle.startsWith(recherche)?50:mots.reduce((n,m)=>n+(p.cle.includes(m)?4:0),0);
   if(recherche)liste.sort((a,b)=>score(b)-score(a));
   else if(!mode)liste.splice(7);
   for(const [i,b] of filtres.entries())b.setAttribute('aria-pressed',String(i===filtre));
   resultat.replaceChildren();
   statut.textContent=!recherche&&!filtre?'Accès rapide':!liste.length?'Aucun résultat. Change de filtre ou essaie un mot plus court.':liste.length+' résultat'+(liste.length>1?'s':'');
   for(const {nom,theme,url} of liste){
    const a=document.createElement('a'),txt=document.createElement('strong'),detail=document.createElement('small');
    txt.textContent=nom;detail.textContent=theme;a.href=url;
    a.append(txt,detail);resultat.append(a);
    a.onclick=()=>d.close();
   }
   resultat.scrollTop=0;
  }
  filtres.forEach((b,i)=>b.onclick=()=>{filtre=i;afficher()});
  champ.oninput=afficher;
  d.onkeydown=e=>{
   if(e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return;
   if(e.key==='Enter'&&e.target===champ){e.preventDefault();resultat.firstElementChild?.click();return}
   if(!['ArrowDown','ArrowUp'].includes(e.key))return;
   e.preventDefault();
   const liens=[...resultat.children],n=liens.indexOf(document.activeElement);
   if(e.key==='ArrowDown')(liens[n+1]||liens[0])?.focus();
   else (n===0?champ:liens[n-1]||liens.at(-1))?.focus();
  };
  d.querySelector('button').onclick=()=>d.close();
  d.onclose=()=>d.remove();afficher();d.showModal();champ.focus();
 };
})();
function sommaireMobile(){
 const nav=document.querySelector('.lecture nav,nav.plan-thermo,nav.sommaire');
 if(!nav||nav.querySelector('.deplier9'))return;
 const bouton=document.createElement('button');
 bouton.type='button';bouton.className='deplier9';
 bouton.textContent=nav.firstElementChild.textContent;
 bouton.setAttribute('aria-expanded','false');
 bouton.onclick=()=>bouton.setAttribute('aria-expanded',bouton.getAttribute('aria-expanded')==='true'?'false':'true');
 nav.classList.add('plan9');nav.prepend(bouton);
}
document.addEventListener('DOMContentLoaded',sommaireMobile);
