// Le sélecteur garde le choix provisoire séparé des préférences enregistrées.
function galeriePortraits27({bouton,langue,actuel,previsualiser,annuler,versionAnimee,enregistrer,animation}){
 const catalogue=portraits27,parPage=12;
 const zone=document.createElement('dialog');
 zone.id='portraits27';
 zone.setAttribute('aria-labelledby','titre27');
 zone.setAttribute('translate','no');
 zone.innerHTML=`
  <div class="bande27">
   <div class="detail27">
    <h2 id="titre27"></h2><strong id="nom27"></strong>
    <div><span id="serie27"></span><a id="source27" target="_blank" rel="noopener noreferrer"></a></div>
    <div class="actions31"><button id="fond27" type="button" hidden></button><button id="vent27" type="button" hidden></button></div>
   </div>
   <button type="button" id="fermer27">×</button>
  </div>
  <div class="outils27">
   <label><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input id="recherche27" type="search" autocomplete="off" maxlength="75"></label>
   <select id="filtre27"></select>
  </div>
  <div id="liste27"></div>
  <div class="bas27">
   <div class="pagination27">
    <button type="button" id="avant27">‹</button>
    <span id="page27" role="status"></span>
    <button type="button" id="apres27">›</button>
   </div>
   <button id="appliquer27" type="button"></button>
  </div>`;
 document.body.append(zone);
 const id=nom=>zone.querySelector('#'+nom+'27');
 const champ=id('recherche'),filtre=id('filtre'),liste=id('liste'),ok=id('appliquer');
 const texte=(fr,en)=>langue()==='en'?en:fr;
 let page=0,resultats=[],selection=null;
 filtre.add(new Option('',''));
 catalogue.series.forEach((titre,n)=>filtre.add(new Option(titre,String(n))));
 function traduire(){
  id('titre').textContent=texte('Décors d’animé','Anime backgrounds');
  id('fermer').ariaLabel=texte('Fermer sans enregistrer','Close without saving');
  id('avant').ariaLabel=texte('Page précédente','Previous page');
  id('apres').ariaLabel=texte('Page suivante','Next page');
  id('fond').textContent=texte('Voir le fond','See background');
  id('vent').textContent=texte('Version animée','Animated version');
  id('source').textContent=texte('Site officiel','Official site');
  champ.placeholder=texte('Chercher un personnage…','Find a character…');
  champ.ariaLabel=texte('Rechercher un personnage ou une série','Find a character or series');
  filtre.ariaLabel=texte('Série','Series');
  filtre.options[0].textContent=texte('Toutes les séries','All series');
  ok.textContent=texte('Enregistrer ce décor','Save background');
 }
 function afficherBouton(code){
  const p=catalogue.choisir(code);
  bouton.classList.toggle('actif27',!!p);
  bouton.querySelector('strong').textContent=texte('Personnages d’animé','Anime characters');
  bouton.querySelector('small').textContent=p?p.titre+(fondsPrives31.contient(code)?texte(' · Vidéo',' · Video'):''):catalogue.series.length+texte(' séries · ',' series · ')+catalogue.nombre+texte(' images',' images');
  const apercu=bouton.querySelector('i');
  catalogue.habiller(apercu,p||catalogue.choisir('anime-001'));
 }
 function marquer(){
  for(const b of liste.querySelectorAll('button[data-code]'))b.setAttribute('aria-pressed',String(b.dataset.code===selection?.code));
 }
 function choisir(p){
  selection=p;
  ok.disabled=!p;
  id('nom').textContent=p?.titre||texte('Choisis ton personnage','Choose a character');
  id('serie').textContent=p?.serie||texte('Aperçu avant enregistrement','Preview before saving');
  id('fond').hidden=!p;
  id('vent').hidden=!['anime-002','anime-006'].includes(p?.code);
  id('source').hidden=!p;
  if(p)id('source').href=p.source;
  else id('source').removeAttribute('href');
  zone.classList.toggle('avec27',!!p);
  catalogue.habiller(zone,p);
  marquer();
  if(p)previsualiser(p.code);
  else annuler();
 }
 function afficher(){
  const pages=Math.ceil(resultats.length/parPage);
  const frag=document.createDocumentFragment();
  if(!pages){
   const vide=document.createElement('p');
   vide.className='vide27';
   vide.textContent=texte('Aucun résultat. Essaie un autre nom ou change de série.','No results. Try another name or change the series.');
   frag.append(vide);
  }
  for(const p of resultats.slice(page*parPage,(page+1)*parPage)){
   const b=document.createElement('button'),art=document.createElement('i'),nom=document.createElement('strong'),info=document.createElement('small');
   b.type='button';b.dataset.code=p.code;
   b.classList.toggle('locale31',fondsPrives31.contient(p.code));
   art.setAttribute('aria-hidden','true');
   nom.textContent=p.nom;info.textContent=p.edition||p.serie;
   catalogue.habiller(b,p);
   b.append(art,nom,info);
   b.onclick=()=>choisir(p);
   const image=new Image();
   b.disabled=true;
   image.onload=()=>{b.disabled=false};
   image.onerror=()=>{
    if(!b.isConnected)return;
    b.disabled=true;info.textContent=texte('Image indisponible','Image unavailable');
    if(selection===p)choisir(null);
   };
   image.src='decors/anime/'+p.fichier;
   frag.append(b);
  }
  liste.replaceChildren(frag);liste.scrollTop=0;
  id('avant').disabled=page<=0;id('apres').disabled=page+1>=pages;
  id('page').textContent=pages?(page+1)+' / '+pages:texte('0 résultat','No results');
  marquer();
 }
 function chercher(){
  resultats=catalogue.chercher(champ.value,filtre.value);page=0;
  // Une recherche ne doit pas confirmer par inadvertance une carte désormais masquée.
  if(!resultats.slice(0,parPage).includes(selection))choisir(null);
  afficher();
 }
 function ouvrir(code){
  traduire();champ.value=filtre.value='';
  fondsPrives31.charger().then(actualiserVideos);
  resultats=catalogue.chercher('','');
  const p=catalogue.choisir(code||actuel())||null;
  page=p?Math.floor(resultats.indexOf(p)/parPage):0;
  choisir(p);afficher();
  zone.showModal();liste.scrollTop=0;
  if(p)liste.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
  // Un lien direct montre le fond sans modifier le choix enregistré.
  if(code&&p)voir(p);
 }
 champ.oninput=filtre.onchange=chercher;
 id('avant').onclick=()=>{if(page>0){page--;choisir(null);afficher()}};
 id('apres').onclick=()=>{if((page+1)*parPage<resultats.length){page++;choisir(null);afficher()}};
 function fermer(){
  zone.close();liste.replaceChildren();selection=null;
 }
 function actualiserVideos(){
  for(const b of liste.querySelectorAll('button[data-code]')){
   b.classList.toggle('locale31',fondsPrives31.contient(b.dataset.code));
  }
  if(zone.open&&selection)previsualiser(selection.code);
 }
 const voir=apercuPortrait31({texte,animation,actualiser:actualiserVideos,
  enregistrer:code=>{fermer();enregistrer(code)}
 });
 id('fond').onclick=()=>{if(selection)voir(selection)};
 id('vent').onclick=()=>{fermer();versionAnimee()};
 id('fermer').onclick=()=>{fermer();annuler()};
 zone.oncancel=e=>{e.preventDefault();id('fermer').click()};
 ok.onclick=()=>{
  if(!selection)return;
  const code=selection.code;
  fermer();enregistrer(code);
 };
 bouton.onclick=()=>ouvrir();
 return {ouvrir,afficherBouton};
}
