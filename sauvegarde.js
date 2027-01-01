// Schéma versionné. Aucun parcours générique des valeurs du stockage.
// Les réponses saisies, brouillons, documents, sessions et clés ne sont pas copiés.
(()=>{
 const cleCopie='avantRestauration8',id=n=>document.getElementById(n),etat=id('etatSauve');
 const lire=(k,d)=>{try{return JSON.parse(stockage.getItem(k))??d}catch{return d}};
 const mat=['algo','py','lx','web','alg','proba','ia','hyg','en'];
 const gaz=['kelvins','compression','quantite','manometre','fuite'];
 const valider=v=>{if(!v)throw Error('format')};
 const entier=(v,max=100000000)=>{valider(Number.isSafeInteger(v)&&v>=0&&v<=max);return v};
 const reel=(v,a,b)=>{valider(Number.isFinite(v)&&v>=a&&v<=b);return v};
 const texte=(v,n)=>{valider(typeof v==='string'&&v.length<=n);return v};
 const selection=(v,l)=>{valider(l.includes(v));return v};
 const bool=v=>selection(v,[true,false]);
 const tableau=(v,n)=>{valider(Array.isArray(v)&&v.length<=n);return v};
 function objet(v){
  valider(v&&typeof v==='object'&&!Array.isArray(v)&&Object.getPrototypeOf(v)===Object.prototype);
  for(const k of Object.keys(v))valider(!['constructor','prototype','__proto__'].includes(k));
  return v;
 }
 const parcours=s=>{texte(s,110);valider(orientation.code(orientation.chemin(s))===s);return s};
 const options=v=>{
  objet(v);const tenues={};
  for(const c of ['mina','teo'])if(v.tenues?.[c])tenues[c]=selection(v.tenues[c],['classique','azur','rose']);
  const resultat={interface:selection(v.interface,['fr','en']),pdf:selection(v.pdf,['',...Object.keys(languesPDF)]),taille:selection(v.taille,['14','16','18','20']),guide:bool(v.guide),voix:bool(v.voix),animation:bool(v.animation),personnage:selection(v.personnage,['mina','teo']),tenues};
  // Conserver le format et l’ordre des champs des sauvegardes antérieures.
  if(Object.hasOwn(v,'theme'))resultat.theme=selection(v.theme,['auto','clair','sombre']);
  if(Object.hasOwn(v,'couleur'))resultat.couleur=selection(v.couleur,['accord','violet','bleu','lagon']);
  if(Object.hasOwn(v,'decor'))resultat.decor=portraits27.choisir(v.decor)?v.decor:selection(v.decor,['cosmos','ocean','foret','horizon','sakura','classique','itachi-vent','vent']);
  if(Object.hasOwn(v,'mouvement'))resultat.mouvement=bool(v.mouvement);
  if(Object.hasOwn(v,'tableau'))resultat.tableau=bool(v.tableau);
  if(Object.hasOwn(v,'simple'))resultat.simple=bool(v.simple);
  if(Object.hasOwn(v,'lecture')){
   const r=objet(v.lecture);
   resultat.lecture={taille:entier(r.taille,2),papier:bool(r.papier),guide:bool(r.guide)};
  }
  return resultat;
 };
 function resultats(a){
  objet(a);
  const best={},err={},d={best,err,xp:entier(a.xp??0),serie:entier(a.serie??0)};
  if(a.jour){valider(/^[A-Za-z]{3} [A-Za-z]{3} \d\d \d{4}$/.test(a.jour));d.jour=a.jour}
  for(const [k,v] of Object.entries(objet(a.best||{}))){
   if(/^(algo|py|lx|web|alg|proba|ia|hyg|en)([0-6]|x|g|s1|s2)$/.test(k))best[k]=entier(v,100);
  }
  for(const c of mat){
   d['r'+c]=entier(a['r'+c]??0);
   // Le stock d'erreurs ne contient que les lignes des QCM du site.
   if(Array.isArray(a.err?.[c]))err[c]=a.err[c].filter(q=>typeof q==='string'&&q.length<1500&&q.split('~').length>=3).slice(-350);
  }
  return d;
 }
 function rappels(r){
  return tableau(r,550).filter(e=>/^(cas|q|cours|gaz|mission|devoir)\//.test(e?.id)).map(e=>{
   const k=texte(e.id,150);valider(/^[a-zA-Z0-9./-]+$/.test(k));
   return {id:k,titre:texte(e.titre,180),q:texte(e.q,2000),r:texte(e.r,2000),fautes:entier(e.fautes),etape:entier(e.etape,2),depart:entier(e.depart,100000),echeance:entier(e.echeance,100000)};
  });
 }
 const jeu=/^chercheur\.v1\.[a-zA-Z0-9.-]{1,110}$/,indice=/^jeu3d\.[a-zA-Z0-9.-]{1,110}$/;
 function jour(v){
  valider(/^\d{4}-\d\d-\d\d$/.test(texte(v,10))&&new Date(v+'T00:00:00Z').toISOString().slice(0,10)===v);
  return v;
 }
 function heure(v){
  valider(/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(texte(v,5)));
  return v;
 }
 function planning(plan){
  if(plan===null)return null;
  const lignes=tableau(objet(plan).lignes,112).map(l=>{
   objet(l);const plage=texte(l.h,13).split(' – ');
   valider(plage.length===2&&heure(plage[0])<heure(plage[1]));
   return {m:texte(l.m,1024),j:jour(l.j),h:l.h,d:texte(l.d,240),ok:bool(l.ok)};
  });
  const r={lignes};
  if(plan.config){
   const c=objet(plan.config);
   r.config={temps:selection(c.temps,['30','60','90','120']),nbJours:selection(c.nbJours,['3','7','14','28']),
    matPlan:texte(c.matPlan,1024),heure:heure(c.heure),depart:jour(c.depart),priorite:texte(c.priorite,45)};
   valider(lignes.length===Number(c.nbJours)*Number(c.temps)/30);
  }
  if(Object.hasOwn(plan,'ia'))r.ia=bool(plan.ia);
  return r;
 }
 function progres(k,v){
  if(k==='ae')return resultats(v);
  if(k==='plan7')return planning(v);
  if(k==='examens24'){
   if(v===null)return null;
   const dates=tableau(objet(v).dates,250).map(e=>({j:jour(e.j),h:heure(e.h),m:texte(e.m,80)}));
   return {dates,infoA:bool(v.infoA)};
  }
  if(k==='lecture10'){const x=lectureLocale.valider(v);valider(x);return x}
  if(k==='preferences7')return options(v);
  if(k==='revisions8')return rappels(v);
  if(k==='parcoursScolaire1')return parcours(v);
  if(k==='thermodynamique-gaz-1')return tableau(v,5).map(t=>selection(t,gaz));
  if(k==='bilanDevoirs8'){
   const r={};for(const [nom,val] of Object.entries(objet(v))){
    selection(nom,['Espaces','IA','Logique','Matrices','Probabilité']);
    r[nom]={nombre:entier(val.nombre),qcm:val.qcm===null?null:entier(val.qcm,20)};
   }return r;
  }
  if(/^flash6\/cours\/(algo|py|lx|web|alg|proba|ia|hyg|en)$/.test(k)){
   const cartes={};for(const [i,x] of Object.entries(objet(v))){valider(/^[0-6]-[0-3]$/.test(i));cartes[i]=bool(x)}
   return cartes;
  }
  if(indice.test(k))return entier(v,200);
  if(jeu.test(k)){
   const succes=tableau(v.succes,180).map(t=>{
    if(/^info-(lx|hyg|web|algo|py|ia)\/[a-z-]{1,28}$/.test(texte(t,140)))return t;
    const defi=/^([a-z0-9-]+)\/\.\/\?parcours=([a-zA-Z0-9.-]+)$/.exec(texte(t,140));
    if(defi){
     valider(parcours(defi[2])===k.slice('chercheur.v1.'.length)+'.'+defi[1]);
     return t;
    }
    valider(/^[a-z-]+\/(?:\.\/\?cours=[a-z]+&chapitre=\d{1,2}|cours-thermodynamique\.html#[a-z-]+|bibliotheque\.html\?livre=(analyse|algebre)-1&page=\d{1,3})$/.test(texte(t,140)));return t;
   });
   valider(new Set(succes).size===succes.length);
   const r={succes,serveur:bool(v.serveur)};
   if(v.position){const p=v.position;r.position={x:reel(p.x,-5,5),z:reel(p.z,-23,17),angle:reel(p.angle,-1e6,1e6),vertical:reel(p.vertical,-1.24,1.24)}}
   return r;
  }
  throw Error('clé inconnue');
 }
 function prendre(){
  const dossier={ae:resultats(lire('ae',{})),preferences7:options(optionsAlgo),revisions8:rappels(lire('revisions8',[]))};
  for(const k of ['plan7','examens24'])dossier[k]=progres(k,JSON.parse(stockage.getItem(k)));
  for(const k of ['parcoursScolaire1','lecture10','thermodynamique-gaz-1','bilanDevoirs8',...mat.map(c=>'flash6/cours/'+c)]){
   const v=k==='parcoursScolaire1'?stockage.getItem(k):lire(k,null);
   if(v!==null)dossier[k]=progres(k,v);
  }
  for(let i=0;i<localStorage.length;i++){
   const n=localStorage.key(i);if(!n?.startsWith(stockage.prefix))continue;
   const k=n.slice(stockage.prefix.length);
   if(jeu.test(k)||indice.test(k))dossier[k]=progres(k,lire(k,null));
  }
  return dossier;
 }
 function verifier(data){
  objet(data);valider(data.ae&&data.preferences7&&data.revisions8&&Object.keys(data).length<=550);
  const valide={};for(const [k,v] of Object.entries(data))valide[k]=progres(k,v);
  valider(JSON.stringify(valide)===JSON.stringify(data));return valide;
 }
 const limite=3*1024*1024;
 async function empreinte(v){
  const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(v)));
  return Array.from(new Uint8Array(h),n=>n.toString(16).padStart(2,'0')).join('');
 }
 async function preparer(donnees){
  const contenu={format:'AlgoEntraine',version:2,cree:new Date().toISOString(),pdfInclus:false,donnees:verifier(donnees)};
  const fichier=JSON.stringify({contenu,empreinte:await empreinte(contenu)});
  valider(new Blob([fichier]).size<=limite);return fichier;
 }
 async function verifierFichier(texteBrut){
  const {contenu,empreinte:somme}=JSON.parse(texteBrut);
  valider(contenu?.format==='AlgoEntraine'&&[1,2].includes(contenu.version)&&contenu.pdfInclus===false&&typeof contenu.cree==='string'&&Number.isFinite(Date.parse(contenu.cree)));
  valider(await empreinte(contenu)===somme);
  for(const cle of ['plan7','examens24'])valider(Object.hasOwn(contenu.donnees,cle)===(contenu.version===2));
  return verifier(contenu.donnees);
 }
 function restaurer(nouveau,ancien,copie){
  const cles=new Set([...Object.keys(ancien),...Object.keys(nouveau)]),originaux=new Map();
  const precedente=stockage.getItem(cleCopie);
  try{
   stockage.setItem(cleCopie,copie);
   for(const cle of cles){
    // Une sauvegarde v1 ne contient pas de planning. Garder celui de l'appareil.
    if((cle==='plan7'||cle==='examens24')&&!Object.hasOwn(nouveau,cle))continue;
    originaux.set(cle,stockage.getItem(cle));
    let v=nouveau[cle];
    if(cle==='ae'){
     const a=lire('ae',{});
     v={...v,code:a.code||{}};
     for(const n of ['name','libre'])if(Object.hasOwn(a,n))v[n]=a[n];
    }
    if(cle==='preferences7'&&optionsAlgo.nomsGuides)v={...v,nomsGuides:optionsAlgo.nomsGuides};
    if(cle==='revisions8')v=[...v,...lire(cle,[]).filter(x=>x.id?.startsWith('pdf/'))].slice(-550);
    if(v==null)stockage.removeItem(cle);
    else stockage.setItem(cle,cle==='parcoursScolaire1'?v:JSON.stringify(v));
   }
  }catch{
   for(const [k] of originaux)stockage.removeItem(k);
   if(precedente===null)stockage.removeItem(cleCopie);else stockage.setItem(cleCopie,precedente);
   for(const [k,v] of originaux)if(v!==null)stockage.setItem(k,v);
   throw Error('stockage');
  }
 }
 function bilan(d){
  const points=Object.entries(d).filter(([k])=>jeu.test(k)).reduce((s,[,v])=>s+v.succes.length*10+(v.serveur?5:0),0);
  const nombre=(n,nom)=>n+' '+nom+(n>1?'s':'');
  const total=Object.keys(d.ae.best).length+Object.keys(d.bilanDevoirs8||{}).length;
  const calendrier=Object.hasOwn(d,'plan7')?nombre(d.plan7?.lignes.length||0,'séance')+' · '+nombre(d.examens24?.dates.length||0,'examen'):'Ancien format · planning et examens actuels conservés';
  return d.ae.xp+' XP · '+nombre(points,'point')+' en 3D · '+nombre(total,'résultat')+' · '+nombre(d.revisions8.length,'rappel')+' · '+calendrier;
 }
 async function importer(fichier){
  try{
   const donnees=await verifierFichier(fichier),d=id('confirmationSauve');
   id('detailSauve').textContent='Progression actuelle · '+bilan(prendre())+'. Après import · '+bilan(donnees)+'.';
   d.showModal();id('confirmerImport').onclick=async()=>{
    d.close();
    try{
     const avant=prendre(),copie=await preparer(avant);
     restaurer(donnees,avant,copie);
     history.replaceState({restaure:true},'',location.pathname+'#sauvegarde');location.reload();
    }catch{etat.textContent='Restauration annulée. Vérifie l’espace libre du navigateur.'}
   };
  }catch{etat.textContent='Fichier refusé. Format, version ou intégrité incorrects. Aucune donnée modifiée.'}
 }
 id('annulerImport').onclick=()=>id('confirmationSauve').close();
 id('exporter').onclick=async()=>{
  try{
   const data=prendre(),fichier=await preparer(data);
   const lien=document.createElement('a');lien.href=URL.createObjectURL(new Blob([fichier],{type:'application/json'}));
   lien.download='AlgoEntraine-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json';
   document.body.append(lien);lien.click();lien.remove();setTimeout(()=>URL.revokeObjectURL(lien.href),30000);
   etat.textContent='Export préparé · '+bilan(data)+'. Sans PDF.';
  }catch{etat.textContent='Export impossible. Utilise le site en HTTPS et vérifie le stockage.'}
 };
 id('importerProgression').onclick=()=>id('choixSauve').click();
 id('choixSauve').onchange=async e=>{
  const f=e.target.files[0];e.target.value='';if(!f)return;
  if(!/\.json$/i.test(f.name)||f.size>limite||!f.size){etat.textContent='Choisis un fichier JSON AlgoEntraîne de moins de 3 Mo.';return}
  try{await importer(await f.text())}catch{etat.textContent='Fichier inaccessible.'}
 };
 try{
  id('ancienneSauve').hidden=!stockage.getItem(cleCopie);
  id('ancienneSauve').onclick=()=>importer(stockage.getItem(cleCopie));
  if(history.state?.restaure&&!id('ancienneSauve').hidden){
   etat.textContent='Import terminé. Tu peux restaurer la copie précédente.';
   history.replaceState(null,'',location.href);
  }
 }catch{}
})();
