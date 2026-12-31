(()=>{
 const nav=document.getElementById('navigation'),focus=document.getElementById('concentrer');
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
 ouvrir.onclick=()=>{
  const d=document.createElement('dialog');
  d.id='rechercheSite';d.setAttribute('aria-label','Rechercher dans AlgoEntraîne');
  d.innerHTML=`<div class="commande9"><input type="search" aria-label="Cours ou outil" placeholder="Un cours, un outil…" autocomplete="off" maxlength="100"><button aria-label="Fermer">×</button></div><p role="status"></p><div class="resultats9"></div>`;
  document.body.append(d);
  const champ=d.querySelector('input'),resultat=d.querySelector('.resultats9'),statut=d.querySelector('p');
  const pages=[
   ['Tous les cours','Catalogue','./?catalogue=1'],['Mes matières','Bibliothèque','bibliotheque.html#matieres','pdf resume flashcards quiz'],
   ['Parcours du chercheur','Jeu 3D','parcours.html','laboratoire salle serveur'],
   ['Îles du Vent','Jeu 3D','iles-du-vent/index.html','course obstacles cristaux'],
   ['Mon carnet','Révisions','./?outil=carnet','favoris notes minuteur concentration'],
   ['Mon planning','Mon espace','profil.html#planning'],['Calendrier','Mon espace','profil.html#calendrier','examens'],
   ['Ma sauvegarde','Mon espace','profil.html#sauvegarde','exporter importer progression'],
   ['Devoirs et corrigés','Entraînement','devoirs.html','exercices'],
   ['Mes PDF privés','Bibliothèque','bibliotheque.html#prive'],['Cours pour tous','Bibliothèque','bibliotheque.html','livres pdf'],
   ['Communauté','Entraide','communaute.html','aide message binome'],
   ['Mon profil','Mon espace','profil.html','avatar guide connexion google gmail compte invité deconnexion'],
   ['Voix de Mina et Téo','Mon espace','profil.html#choixVoix','guide voix enfant personnage répliques audio importer son'],
   ['Thermodynamique','Physique-Chimie · L1','cours-thermodynamique.html','gaz parfaits'],
   ['Récurrence et contraposée','Logique','cours-raisonnements.html'],['Espaces vectoriels','Algèbre · Cours détaillé','cours-espaces-vectoriels.html']
  ];
  for(const c of ['py','algo','lx','web'])pages.push([matieres[c],'Éditeur de code','./?editeur='+c,'programmation']);
  for(const [c,noms] of Object.entries(chapitres))noms.forEach((nom,i)=>{
   if(nom!=='Synthèse')pages.push([nom,matieres[c]+' · Chapitre '+(i+1),'./?cours='+c+'&chapitre='+(i+1)]);
  });
  for(const [nom,outil] of [['Visualiseur','voirVisu'],['Mon tuteur','mentor'],['Révision espacée','reviser8'],['Aide par photo','aidePhoto']])
   pages.push([nom,'Outils','./?outil='+outil]);
  const normaliser=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  function afficher(){
   const recherche=normaliser(champ.value),mots=recherche.split(/\s+/);
   resultat.replaceChildren();
   const liste=recherche?pages.filter(([nom,theme,,plus=''])=>{
    const texte=normaliser(nom+' '+theme+' '+plus);
    return mots.every(m=>texte.includes(m));
   }):pages.slice(0,6);
   statut.textContent=!recherche?'Accès rapide':!liste.length?'Aucun résultat. Essaie un mot plus court.':liste.length+' résultat'+(liste.length>1?'s':'');
   for(const [nom,theme,url] of liste){
    const a=document.createElement('a'),txt=document.createElement('strong'),detail=document.createElement('small');
    txt.textContent=nom;detail.textContent=theme;a.href=url;
    a.append(txt,detail);resultat.append(a);
    a.onclick=()=>d.close();
   }
   resultat.scrollTop=0;
  }
  champ.oninput=afficher;
  champ.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();resultat.firstElementChild?.click()}};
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
