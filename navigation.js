(()=>{
 const menu=document.getElementById('menuSite'),nav=document.getElementById('navigation');
 const fermer=()=>menu.setAttribute('aria-expanded','false');
 menu.onclick=()=>menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded')!=='true');
 document.addEventListener('click',e=>{if(!menu.contains(e.target))fermer()});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){fermer();menu.focus()}
 });
 document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&e.target!==menu)fermer()});
 const page=document.body.dataset.page;
 if(page)document.getElementById(page)?.setAttribute('aria-current','page');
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
   ['Mon planning','Mon espace','profil.html#planning'],['Calendrier','Mon espace','profil.html#calendrier','examens'],
   ['Ma sauvegarde','Mon espace','profil.html#sauvegarde','exporter importer progression'],
   ['Devoirs et corrigés','Entraînement','devoirs.html','exercices'],
   ['Mes PDF privés','Bibliothèque','bibliotheque.html#prive'],['Cours pour tous','Bibliothèque','bibliotheque.html','livres pdf'],
   ['Communauté','Entraide','communaute.html','aide message binome'],
   ['Mon profil','Mon espace','profil.html','avatar guide'],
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
