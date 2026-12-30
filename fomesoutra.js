// Les liens partent directement vers la source. Le site ne lit aucun compte Fomesoutra.
const fomesoutra=(()=>{
 const fonds=typeof fondsFomesoutra==='undefined'?{documents:{},selections:{},notes:{}}:fondsFomesoutra;
 const {documents,selections,notes}=fonds;
 const ids=code=>Object.hasOwn(selections,code)?selections[code]:[];
 const nombre=code=>ids(code).length;
 const cle='pdfFS1';
 const element=(tag,classe,texte)=>{
  const el=document.createElement(tag);
  if(classe)el.className=classe;
  if(texte)el.textContent=texte;
  return el;
 };
 const lien=(texte,url,classe,externe=false)=>{
  const el=element('a',classe,texte);el.href=url;
  if(externe){el.target='_blank';el.rel='noopener noreferrer'}
  return el;
 };
 const langue=(fr,en)=>typeof optionsAlgo!=='undefined'&&optionsAlgo.interface==='en'?en:fr;
 const url=code=>'bibliotheque.html?collection='+encodeURIComponent(code);
 const poids=n=>n<1048576?Math.ceil(n/1024)+' Ko':(n/1048576).toLocaleString('fr',{maximumFractionDigits:1})+' Mo';
 function carte(id,code,contexte='',ouvrir=null){
  const [titre,chemin,genre,pages,octets]=documents[id];
  const source=chemin?'https://www.fomesoutra.com/'+chemin:'';
  const bloc=element('div','fs-carte');
  bloc.dataset.fs=id;
  const local=!!ouvrir;
  const action=typeof ouvrir==='function'?element('button','fs-lecture'):lien('',local?url(code)+'&lire='+id:source+'/file','fs-lecture',!local);
  if(typeof ouvrir==='function'){action.type='button';action.onclick=ouvrir}
  const bandeau=element('span','fs-tete');
  bandeau.append(element('span','fs-pdf','PDF'),element('span','fs-genre',genre));
  const details=element('span','fs-details',pages+' p. · '+poids(octets));
  const consigne=local?langue('Lire ici','Read here'):langue('Ouvrir sur Fomesoutra','Open on Fomesoutra');
  action.append(bandeau);
  if(contexte)action.append(element('span','fs-contexte',contexte));
  action.append(element('strong','fs-titre',titre),details,element('span','fs-ouvrir',consigne));
  const fiche=lien(langue('Fiche','Source'),source,'fs-fiche',true);
  fiche.setAttribute('aria-label','Fomesoutra · '+titre);
  if(!local)action.classList.add('fs-externe');
  bloc.append(action);
  if(source)bloc.append(fiche);
  return bloc;
 }
 function cours(code){return fonds.annees?.[code]||{lecons:[],cours:[],plan:[],livre:0}}
 function cibles(code){
  const {livre}=cours(code);
  return livre?[livre,...ids(code)]:ids(code);
 }
 function programme(code){
  const {plan}=cours(code);
  const bloc=element('div','fs-programme');
  for(const [index,page] of plan){
   const libelle=index===15?(page===plan[0][1]?'Histoire · DPFC':'Géographie · DPFC'):{1:'Allemand',10:'Espagnol',4:'Arts plastiques',6:'Musique'}[index]||'Progression officielle';
   const a=lien(libelle+' · p. '+page,fonds.dpfc[index]+'#page='+page,'fs-dpfc',true);
   a.title='DPFC · Côte d’Ivoire · 2026–2027';
   bloc.append(a);
  }
  return bloc;
 }
 function sommaire(code,locaux){
  const {livre,lecons,geographie,support}=cours(code);
  const ici=!!livre&&locaux.includes(livre);
  const section=element('div','fs-sommaire');
  const resume=element('div','fs-resume');
  const titre=element('strong','',lecons.length+(code.endsWith('.anglais')?' unités':' leçons')+(livre?' · 2026–2027':support?' · Guide AlgoEntraîne':' · Plan de lecture'));
  const details=element('div');
  details.append(titre);
  if(livre)details.append(programme(code));
  resume.append(details);
  const volume=lecons[0][1];
  const ouvrir=(id,page)=>url(code)+'&lire='+id+'&pageFS='+page;
  const source=(id,page)=>'https://www.fomesoutra.com/'+documents[id][1]+'/file#page='+page;
  const guide=page=>url(code)+'&livre='+encodeURIComponent(support)+'&page='+page;
  const unique=lecons.every(l=>l[1]===volume);
  if(support){
   resume.append(lien('Lire le guide',guide(1),'fs-volume'));
  }else if(ici||unique){
   const id=ici?livre:volume,local=locaux.includes(id);
   resume.append(lien((local?'Lire ici':'PDF source')+' · '+documents[id][3]+' p.',local?ouvrir(id,1):source(id,1),'fs-volume',!local));
  }else{
   resume.append(lien(livre?'Importer le recueil':'Voir les PDF',url(code)+'#docsFomesoutra','fs-volume'));
  }
  section.append(resume);
  if(!livre)section.append(element('p','fs-note',notes[code]||'Programme de l’UFHB à vérifier.'));
  let liste,externe=false;
  for(const [i,[nom,id,debut,fin,page,fiche]] of lecons.entries()){
   if(i===0||i===geographie){
    if(geographie)section.append(element('h3','fs-discipline',i?'Géographie':'Histoire'));
    liste=element('ol','fs-lecons');
    liste.start=i+1;
    section.append(liste);
   }
   // Les pages du recueil et celles du support original peuvent différer.
   const fichier=ici?livre:fiche&&locaux.includes(fiche)?fiche:locaux.includes(id)?id:fiche||id;
   const surPlace=!!support||locaux.includes(fichier);
   const depart=ici?page:fichier===fiche?1:debut;
   const item=element('li');
   const cible=support?guide(debut):surPlace?ouvrir(fichier,depart):source(fichier,depart);
   const a=lien('',cible,'fs-lecon',!surPlace);
   if(!surPlace)externe=true;
   const info=surPlace?langue('Lire ici','Read here')+' · p. '+depart:'Fomesoutra'+(fichier===fiche||debut===1&&fin===documents[id][3]?'':' · p. '+debut);
   a.append(element('span','fs-num',String(i+1).padStart(2,'0')),element('span','fs-notion',nom),element('span','fs-page',info));
   a.title=nom+' · '+(support?'AlgoEntraîne':surPlace?'Dans ma bibliothèque':'Fomesoutra')+' · '+(ici||support?'p. '+depart:fichier===fiche?'Fiche individuelle':'p. '+debut+'–'+fin);
   item.append(a);liste.append(item);
  }
  if(externe)section.append(element('p','fs-note','Les pages indiquées sont celles des PDF d’origine. Si ton navigateur télécharge le fichier, importe-le dans « Ma bibliothèque » pour accéder directement aux leçons.'));
  return section;
 }
 function selection(code){
  if(!nombre(code))return null;
  const {livre,plan,lecons,cours:principaux}=cours(code);
  const section=element('div','fs-ensemble');
  const entete=element('div','fs-entete'),grille=element('div','fs-grille');
  const titre=element('h2','',livre?langue('Les leçons de l’année','This year’s lessons'):lecons.length?langue('Leçons de révision','Study guide'):langue('Pour réviser','Study materials'));
  entete.append(titre,lien(langue('Ma bibliothèque →','My library →'),url(code)+'#docsFomesoutra'));
  let locaux=[];
  try{
   const deja=JSON.parse(stockage.getItem(cle));
   if(Array.isArray(deja))locaux=deja;
  }catch{}
  section.append(entete);
  if(lecons.length){
   section.append(sommaire(code,locaux));
   if(/^lycee\.1re\.A[12]\.maths$/.test(code))section.append(element('p','fs-note','Pour les suites et les systèmes, les chapitres sont tirés d’un cours de Première scientifique.'));
   if(code==='lycee.1re.C.maths')section.append(element('p','fs-note','La géométrie analytique est complétée par un support de Première C du groupe Grandprofs de maths.'));
  }
  else if(plan.length)section.append(programme(code));
  const liste=ids(code);
  const generer=id=>carte(id,code,'',locaux.includes(id));
  if(!lecons.length){
   const conseil=notes[code]||'';
   section.append(element('p','fs-note','Fomesoutra · '+liste.length+' PDF'+(conseil?' · '+conseil:'')));
   const premier=principaux.length?principaux:liste;
   for(const id of premier)grille.append(generer(id));
   section.append(grille);
  }
  const extras=lecons.length?liste:principaux.length?liste.filter(id=>!principaux.includes(id)):[];
  if(extras.length){
   const detail=element('details','fs-suite');
   const libelle=lecons.length?'Sources et fiches':'Fiches et exercices complémentaires';
   detail.append(element('summary','',libelle+' · '+extras.length+' PDF'));
   const ressources=element('div','fs-grille');
   for(const id of extras)ressources.append(generer(id));
   detail.append(ressources);section.append(detail);
  }
  return section;
 }
 return {documents,cle,ids,cibles,cours,programme,nombre,carte,selection,element,notes};
})();
