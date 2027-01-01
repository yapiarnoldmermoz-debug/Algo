// Parcourir le catalogue sans requête extérieure. Seul un clic ouvre le site source.
const catalogueFS=(()=>{
 const {ids,documents,carte,notes,element,cle}=fomesoutra;
 const zone=$('docsFomesoutra'),grille=$('grilleFS'),suite=$('suiteFS');
 const query=new URLSearchParams(location.search);
 let lireAuDepart=Number(query.get('lire')),resultats=[],selection=new Set(),limite=6;
 const disponibles=new Map(),cours=new Map(),tailles=new Map();
 const retrouver=()=>new Map(docs.filter(d=>d.fs&&documents[d.fs]).map(d=>[d.fs,d]));
 let locaux=retrouver();
 // Un document commun aux séries ne doit apparaître qu'une fois dans une recherche.
 function indexer(elements,chemin=[]){
  for(const m of elements){
   const liste=[...chemin,m];
   if(m.enfants){indexer(m.enfants,liste);continue}
   const code=orientation.code(liste),libelle=liste.slice(1).map(e=>e.nom).join(' · ');
   const origine=liste.map(e=>e.nom).join(' ');
   for(const id of fomesoutra.cibles(code)){
    const [nom,,type,,taille]=documents[id];
    const themes=fomesoutra.cours(code).lecons.filter(l=>id===l[1]||id===l[5]||id===fomesoutra.cours(code).livre).map(l=>l[0]);
    const entree={id,code,libelle,matiere:m.nom,texte:norm([origine,nom,type,'Fomesoutra',...themes].join(' '))};
    if(!cours.has(code))cours.set(code,[]);
    cours.get(code).push(entree);
    if(!disponibles.has(id))disponibles.set(id,entree);
    if(!tailles.has(taille))tailles.set(taille,new Set());
    tailles.get(taille).add(id);
   }
  }
 }
 indexer(orientation.niveaux);
 function afficher(){
  grille.replaceChildren();
  for(const {id,code,libelle} of resultats.slice(0,limite)){
   const ouvrir=locaux.has(id)?()=>{if(!viewer)read(locaux.get(id))}:null;
   grille.append(carte(id,code,selection.size===1?'':libelle,ouvrir));
  }
  suite.hidden=resultats.length<=6;
  suite.textContent=limite>=resultats.length?'Réduire la liste':'Afficher la suite ('+(resultats.length-limite)+')';
 }
 suite.onclick=()=>{
  const avant=limite;
  if(limite>=resultats.length){limite=6;zone.scrollIntoView({block:'start'})}
  else limite+=6;
  afficher();
  if(limite>avant)grille.children[avant]?.querySelector('.fs-lecture').focus({preventScroll:true});
 };
 function filtrer(codes,mots){
  selection=new Set(codes);
  const trouves=new Map();
  for(const code of selection)for(const d of cours.get(code)||[]){
   if(!documents[d.id][1]&&!locaux.has(d.id))continue;
   if(!trouves.has(d.id)&&mots.every(m=>d.texte.includes(m)))trouves.set(d.id,d);
  }
  resultats=Array.from(trouves.values());limite=6;
  zone.hidden=!resultats.length;
  zone.open=selection.size===1||mots.some(Boolean)||location.hash==='#docsFomesoutra'||!!lireAuDepart;
  $('compteFS').textContent='Fomesoutra · '+resultats.length+' PDF';
  const avis=selection.size===1?notes[codes[0]]:'';
  const sommaire=$('sommaireFS'),code=codes[0];
  sommaire.replaceChildren();
  if(selection.size===1){
   const {lecons,plan}=fomesoutra.cours(code);
   if(lecons.length){
    const a=element('a','fs-dpfc','Sommaire · '+lecons.length+(code.endsWith('.anglais')?' unités':' leçons'));
    a.href=code==='universite.l1.ssmt.s2.thermo'?'cours-thermodynamique.html#docsThermo':'./?parcours='+encodeURIComponent(code);sommaire.append(a);
   }
   if(plan.length)sommaire.append(fomesoutra.programme(code));
  }
  $('noticeFS').textContent=(avis?avis+' ':'Les liens ouvrent Fomesoutra. ')+'Importe les PDF d’origine ou le ZIP AlgoEntraîne pour lire hors connexion.';
  afficher();
  return resultats.length;
 }
 let actualiserListe;
 function actualiser(){
  const avant=locaux;
  locaux=retrouver();
  // La liste de raccourcis n'est jamais utilisée comme preuve de présence du PDF.
  try{stockage.setItem(cle,JSON.stringify([...locaux.keys()]))}catch{}
  if(avant.size!==locaux.size||[...avant.keys()].some(id=>!locaux.has(id))){
   const ouverte=zone.open;
   actualiserListe();
   zone.open=ouverte;
  }
  else afficher();
  if(lireAuDepart){
   const id=lireAuDepart;lireAuDepart=0;
   const url=new URL(location.href);url.searchParams.delete('lire');url.searchParams.delete('pageFS');history.replaceState(history.state,'',url);
   if(locaux.has(id)&&resultats.some(d=>d.id===id)&&!viewer&&!document.querySelector('dialog[open]'))read(locaux.get(id),query.has('pageFS')?Math.min(documents[id][3],Math.max(1,parseInt(query.get('pageFS'),10)||1)):undefined);
  }
 }
 // La base peut répondre avant le chargement du catalogue, surtout sur mobile.
 // Ouvrir un PDF demandé seulement une fois les filtres de cours appliqués.
 function activer(liste){
  actualiserListe=liste;
  window.rafraichirFomesoutra=actualiser;
  if(docs.length)actualiser();
 }

 // Import local. Le ZIP n'est jamais décompressé. Les plages de lecture sont celles
 // des archives fournies. Un PDF n'est accepté qu'après contrôle de son empreinte.
 const boite=$('choisirFS'),etat=$('statutFS'),progres=$('avancementFS');
 const bouton=$('importerFS'),entree=$('fichiersFS'),ok=$('validerFS'),autres=$('completFS'),fermer=$('fermerFS');
 let travail=false;
 const verifier=async fichier=>{
  const candidats=tailles.get(fichier.size);
  if(!candidats||fichier.size>50*1024*1024)return 0;
  if(!/^%PDF-\d\.\d/.test(await fichier.slice(0,8).text()))return 0;
  const octets=await fichier.arrayBuffer();
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',octets));
  const hash=Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('');
  return [...candidats].find(id=>documents[id][5]===hash)||0;
 };
 function preparer(fichiers){
  const liste=[];
  for(const f of fichiers){
   if(/\.zip$/i.test(f.name)&&Object.hasOwn(paquetsFomesoutra,f.size)){
    const [,index]=paquetsFomesoutra[f.size];
    for(const [numero,debut] of Object.entries(index)){
     const id=Number(numero),fin=debut+documents[id][4];
     liste.push({id,f:f.slice(debut,fin,'application/pdf')});
    }
   }else if(/\.pdf$/i.test(f.name)&&(!f.type||f.type==='application/pdf'))liste.push({id:0,f});
   else liste.push(null);
  }
  return liste;
 }
 function enregistrer(lot){
  return new Promise((resolve,reject)=>{
   const transaction=db.transaction('d','readwrite');
   const store=transaction.objectStore('d');
   transaction.oncomplete=resolve;transaction.onabort=reject;
   // Deux onglets peuvent importer le même lot en même temps.
   const requete=store.getAll();
   requete.onsuccess=()=>{
    const connus=new Set(requete.result.map(d=>d.fs));
    for(const item of lot)if(!connus.has(item.fs))store.add(item);
   };
  });
 }
 function afficherEtat(message){
  etat.textContent=message;ok.hidden=autres.hidden=progres.hidden=true;
  fermer.textContent='Fermer';fermer.disabled=false;
 }
 async function importer(liste){
  if(travail||adding||!db)return;
  travail=true;busy(true);ok.hidden=autres.hidden=true;fermer.disabled=true;
  progres.hidden=false;progres.value=0;progres.max=liste.length;
  const deja=new Set(locaux.keys());
  let ignores=0,doublons=0,ajoutes=0,lot=[],taille=0;
  const sauvegarder=async()=>{
   if(lot.length){await enregistrer(lot);ajoutes+=lot.length;lot=[];taille=0}
  };
  try{
   for(const item of liste){
    etat.textContent='Vérification et classement · '+(++progres.value)+' / '+liste.length;
    if(!item){ignores++;continue}
    const id=await verifier(item.f);
    if(!id||item.id&&item.id!==id){ignores++;continue}
    if(deja.has(id)){doublons++;continue}
    const d=resultats.find(x=>x.id===id)||disponibles.get(id);
    const n=documents[id][0]+(documents[id][1]?' · FS-'+id:'')+'.pdf';
    const f=new File([item.f],n,{type:'application/pdf'});
    lot.push({fs:id,n,f,m:d.matiere});deja.add(id);taille+=f.size;
    if(lot.length>=20||taille>=24*1024*1024)await sauvegarder();
   }
   await sauvegarder();
   afficherEtat(ajoutes+' PDF ajouté'+(ajoutes===1?'':'s')+' à « Mes documents ». '+
    (doublons?doublons+' déjà présent'+(doublons===1?'':'s')+'. ':'')+
    (ignores?ignores+' fichier'+(ignores===1?' non reconnu. ':'s non reconnus. ')+'Choisis les PDF d’origine ou le ZIP intact.':''));
  }catch{
   afficherEtat('Import interrompu après '+ajoutes+' ajout(s). Vérifie le fichier et l’espace libre, puis réessaie. Tes documents existants sont conservés.');
  }finally{
   busy(false);travail=false;ok.onclick=autres.onclick=null;reload();fermer.focus();
  }
 }
 boite.oncancel=e=>{if(travail)e.preventDefault()};
 fermer.onclick=()=>boite.close();
 boite.onclose=()=>{if(!boite.open)ok.onclick=autres.onclick=null};
 bouton.onclick=()=>{
  if(!db||adding||!globalThis.crypto?.subtle){
   afficherEtat('Import indisponible. Vérifie la connexion sécurisée et les autorisations de stockage du navigateur.');boite.showModal();return;
  }
  entree.click();
 };
 entree.onchange=()=>{
  if(!entree.files.length||travail)return;
  const tous=preparer(entree.files);
  const demandes=new Set(resultats.map(d=>d.id));
  for(const d of resultats){
   const id=fomesoutra.cours(d.code).livre;
   if(id)demandes.add(id);
  }
  const choix=tous.filter(x=>x?.id&&demandes.has(x.id));
  entree.value='';
  const restreint=choix.length>0&&choix.length<tous.length&&tous.every(x=>x?.id);
  const libelle=liste=>liste.length+' PDF · '+size(liste.reduce((n,x)=>n+(x?.f.size||0),0));
  if(!tous.some(Boolean)){
   afficherEtat('Ce fichier n’est pas reconnu. Choisis un ZIP AlgoEntraîne d’origine ou des PDF Fomesoutra non modifiés.');boite.showModal();return;
  }
  etat.textContent='Les PDF reconnus seront classés par matière dans « Mes documents » sur cet appareil. Aucun fichier ne sera envoyé ni remplacé.';
  ok.hidden=false;autres.hidden=!restreint;progres.hidden=true;
  ok.textContent=(restreint?'Ma sélection · ':'Importer · ')+libelle(restreint?choix:tous);
  autres.textContent='Tout importer · '+libelle(tous);fermer.textContent='Annuler';
  ok.onclick=()=>importer(restreint?choix:tous);
  autres.onclick=()=>importer(tous);
  boite.showModal();
 };
 return {filtrer,activer};
})();
