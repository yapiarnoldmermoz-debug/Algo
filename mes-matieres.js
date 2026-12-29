// Les noms de matières restent dans le profil local. Les fichiers gardent leur clé IndexedDB.
const matieresPrivees=(()=>{
 const cle='mesMatieres8',etat=$('etatPerso');
 let noms=[],courante='',precedent='',retour=false;
 try{
  const liste=JSON.parse(stockage.getItem(cle));
  if(Array.isArray(liste))noms=liste.filter(n=>typeof n==='string'&&n&&n.length<=75);
 }catch{}
 const memoriser=liste=>{
  try{stockage.setItem(cle,JSON.stringify(liste));noms=liste;return true}
  catch{etat.textContent='Stockage de ce profil indisponible. Les PDF sont conservés.';return false}
 };
 const pdf=()=>docs.filter(x=>x.f.type==='application/pdf');
 const groupe=nom=>pdf().filter(x=>x.m===nom);
 function element(zone,balise,texte='',classe=''){
  const n=document.createElement(balise);n.textContent=texte;n.className=classe;zone.append(n);return n;
 }
 function bouton(zone,texte,fn){
  const b=element(zone,'button',texte);b.type='button';b.onclick=fn;return b;
 }
 function editer(action){
  const d=element(document.body,'dialog','','editionPerso');
  d.setAttribute('aria-label','Mes matières');
  const f=element(d,'form'),renommer=action==='renommer',retirer=action==='supprimer',lier=action==='lier',ancien=courante;
  element(f,'h2',renommer?'Renommer la matière':retirer?'Supprimer la matière ?':lier?'Classer un PDF':'Nouvelle matière');
  let champ;
  if(retirer){
   element(f,'p','Les PDF de « '+ancien+' » seront conservés dans Mes PDF privés, sous « Autre ». Aucun document ne sera supprimé.');
  }else if(lier){
   champ=element(element(f,'label','Déplacer un document dans « '+ancien+' »'),'select');
   for(const x of pdf().filter(x=>x.m!==ancien))champ.add(new Option(x.n+' · '+x.m,x.id));
   if(!champ.length){d.remove();etat.textContent='Aucun autre PDF disponible. Ajoute un PDF à cette matière.';return}
  }else{
   champ=element(element(f,'label','Nom de la matière'),'input');champ.required=true;champ.maxLength=75;champ.placeholder='Ex. Mécanique du point';
   if(renommer)champ.value=ancien;
  }
  const note=element(f,'p');note.setAttribute('role','alert');
  bouton(f,'Annuler',()=>d.close());
  const valider=element(f,'button',retirer?'Confirmer':lier?'Déplacer':'Enregistrer',retirer?'danger':'primary');
  f.onsubmit=e=>{
   e.preventDefault();
   const nom=retirer?'Autre':lier?ancien:champ.value.replace(/\s+/g,' ').trim();
   if(!lier&&!retirer&&(!nom||norm(nom)==='autre'||noms.some(n=>norm(n)===norm(nom)&&(!renommer||n!==ancien)))){
    note.textContent='Utilise un autre nom. « Autre » est réservé aux PDF sans matière.';return;
   }
   const liste=lier?noms:retirer?noms.filter(n=>n!==ancien):renommer?noms.map(n=>n===ancien?nom:n):[...noms,nom];
   const cibles=lier?pdf().filter(x=>x.id===+champ.value):(retirer||renommer?groupe(ancien):[]);
   if(!db){note.textContent='Stockage indisponible.';return}
   valider.disabled=true;
   // Déplacer les enregistrements dans une seule transaction, sans recréer les documents.
   const tr=db.transaction('d','readwrite'),store=tr.objectStore('d');
   for(const x of cibles){
    const get=store.get(x.id);
    get.onsuccess=()=>{if(get.result&&get.result.m===x.m)store.put({...get.result,m:nom});else tr.abort()};
   }
   tr.onabort=()=>{note.textContent='Classement interrompu. Actualise la page et réessaie.';valider.disabled=false;reload()};
   tr.oncomplete=()=>{
    d.close();
    if(memoriser(liste)){
     courante=retirer?liste[0]||'':nom;
     etat.textContent=retirer?'Matière supprimée. Tous les PDF sont conservés.':lier?'PDF classé.':renommer?'Matière renommée.':'Matière créée.';
    }
    reset();reload();
   };
  };
  d.onclose=()=>d.remove();d.showModal();
 }
 function actualiser(){
  const libres=new Set([...noms,...docs.map(x=>x.m)]);
  for(const champ of [$('m'),$('filter')]){
   for(const o of [...champ.options])if(o.dataset.perso&&!libres.has(o.value))o.remove();
   const existants=new Set([...champ.options].map(o=>o.value));
   for(const m of libres)if(m&&!existants.has(m)){const o=new Option(m,m);o.dataset.perso='1';champ.add(o)}
  }
  if(!noms.includes(courante))courante=noms[0]||'';
  const liste=$('choixPerso');liste.replaceChildren();
  for(const nom of noms){
   const b=bouton(liste,nom+' · '+groupe(nom).length,()=>{courante=nom;etat.textContent='';actualiser()});
   b.setAttribute('aria-pressed',String(courante===nom));
  }
  if(!courante)element(liste,'p','Crée une matière pour y retrouver tes PDF, tes fiches et tes quiz.');
  $('contenuPerso').hidden=!courante;
  $('nomPerso').textContent=courante;
  const zone=$('fichiersPerso'),fichiers=groupe(courante),signature=JSON.stringify([courante,fichiers.map(x=>x.id)]);
  if(signature===precedent)return;
  precedent=signature;zone.replaceChildren();revisionsPerso.effacer();
  $('travail').hidden=!fichiers.length;
  for(const x of fichiers){
   const ligne=element(zone,'div','','pdfPerso'),label=element(ligne,'label'),input=element(label,'input');
   input.type='checkbox';input.checked=true;input.value=x.id;input.onchange=revisionsPerso.effacer;
   label.append(document.createTextNode(x.n+' · '+size(x.f.size)));
   bouton(ligne,'Lire',()=>read(x));bouton(ligne,'Fiche PDF',()=>etudierPDF(x));
  }
 }
 function afficher(){
  espaceLivres('perso');actualiser();
 }
 $('ongletPerso').onclick=afficher;
 $('creerMatiere').onclick=()=>editer('creer');
 $('renommerMatiere').onclick=()=>editer('renommer');
 $('supprimerMatiere').onclick=()=>editer('supprimer');
 $('lierPerso').onclick=()=>editer('lier');
 $('ajoutPerso').onclick=()=>{openAdd();$('m').value=courante;retour=true};
 $('importer').addEventListener('close',()=>retour=false);
 actualiser();if(location.hash==='#matieres')afficher();
 return {actualiser,apresAjout(m){
  if(retour&&noms.includes(m)){courante=m;afficher()}else espaceLivres(false);
  retour=false;
 }};
})();

window.rafraichirPerso=matieresPrivees.actualiser;
