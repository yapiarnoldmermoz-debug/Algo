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
  const consigne=local?langue('Lire ici','Read here'):langue('Ouvrir le PDF','Open PDF');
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
   const libelle={1:'Allemand',10:'Espagnol',4:'Arts plastiques',6:'Musique'}[index]||'Progression officielle';
   const a=lien(libelle+' · p. '+page,fonds.dpfc[index]+'#page='+page,'fs-dpfc',true);
   a.title='DPFC · Côte d’Ivoire · 2026–2027';
   bloc.append(a);
  }
  return bloc;
 }
 function sommaire(code,locaux){
  const {livre,lecons}=cours(code);
  const ici=locaux.includes(livre);
  const section=element('div','fs-sommaire');
  const resume=element('div','fs-resume');
  const titre=element('div');
  titre.append(element('strong','',lecons.length+(code.endsWith('.anglais')?' unités':' leçons')+' · 2026–2027'),programme(code));
  resume.append(titre);
  const volume=lecons[0][1];
  const ouvrir=(id,page)=>url(code)+'&lire='+id+'&pageFS='+page;
  const source=(id,page)=>'https://www.fomesoutra.com/'+documents[id][1]+'/file#page='+page;
  const unique=lecons.every(l=>l[1]===volume);
  const local=ici||unique&&locaux.includes(volume);
  if(local||unique){
   const id=ici?livre:volume;
   resume.append(lien((local?'Lire ici':'PDF source')+' · '+documents[id][3]+' p.',local?ouvrir(id,1):source(id,1),'fs-volume',!local));
  }else resume.append(lien('Importer le recueil',url(code)+'#docsFomesoutra','fs-volume'));
  section.append(resume);
  const liste=element('ol','fs-lecons');
  for(const [i,[nom,id,debut,fin,page,fiche]] of lecons.entries()){
   // Le recueil suit la progression scolaire. L’original a sa propre pagination.
   const fichier=ici?livre:fiche&&locaux.includes(fiche)?fiche:locaux.includes(id)?id:fiche||id;
   const surPlace=locaux.includes(fichier);
   const depart=ici?page:fichier===fiche?1:debut;
   const item=element('li');
   const a=lien('',surPlace?ouvrir(fichier,depart):source(fichier,depart),'fs-lecon',!surPlace);
   const info=surPlace?'Lire · p. '+depart:fichier===fiche?'PDF':'p. '+debut;
   a.append(element('span','fs-num',String(i+1).padStart(2,'0')),element('span','fs-notion',nom),element('span','fs-page',info));
   a.title=nom+' · '+(surPlace?'Dans ma bibliothèque':'Fomesoutra')+' · '+(fichier===livre?'p. '+page:fichier===fiche?'Fiche individuelle':'p. '+debut+'–'+fin);
   item.append(a);liste.append(item);
  }
  section.append(liste);
  if(!ici)section.append(element('p','fs-note','Les pages indiquées sont celles des PDF d’origine. Si ton navigateur télécharge le fichier, importe-le dans « Ma bibliothèque » pour accéder directement aux leçons.'));
  return section;
 }
 function selection(code){
  if(!nombre(code))return null;
  const {livre,plan,cours:principaux}=cours(code);
  const section=element('div','fs-ensemble');
  const entete=element('div','fs-entete'),grille=element('div','fs-grille');
  const titre=element('h2','',livre?langue('Les leçons de l’année','This year’s lessons'):langue('Pour réviser','Study materials'));
  entete.append(titre,lien(langue('Ma bibliothèque →','My library →'),url(code)+'#docsFomesoutra'));
  let locaux=[];
  try{
   const deja=JSON.parse(stockage.getItem(cle));
   if(Array.isArray(deja))locaux=deja;
  }catch{}
  section.append(entete);
  if(livre){
   section.append(sommaire(code,locaux));
   if(/^lycee\.1re\.A[12]\.maths$/.test(code))section.append(element('p','fs-note','Pour les suites et les systèmes, les chapitres sont tirés d’un cours de Première scientifique.'));
   if(code==='lycee.1re.C.maths')section.append(element('p','fs-note','La géométrie analytique est complétée par un support de Première C du groupe Grandprofs de maths.'));
  }
  else if(plan.length)section.append(programme(code));
  const liste=ids(code);
  const generer=id=>carte(id,code,'',locaux.includes(id));
  if(!livre){
   const conseil=notes[code]||'';
   section.append(element('p','fs-note','Fomesoutra · '+liste.length+' PDF'+(conseil?' · '+conseil:'')));
   const premier=principaux.length?principaux:liste;
   for(const id of premier)grille.append(generer(id));
   section.append(grille);
  }
  const extras=livre?liste:principaux.length?liste.filter(id=>!principaux.includes(id)):[];
  if(extras.length){
   const detail=element('details','fs-suite');
   const libelle=livre?'Sources et fiches':'Fiches et exercices complémentaires';
   detail.append(element('summary','',libelle+' · '+extras.length+' PDF'));
   const ressources=element('div','fs-grille');
   for(const id of extras)ressources.append(generer(id));
   detail.append(ressources);section.append(detail);
  }
  return section;
 }
 return {documents,cle,ids,cibles,cours,programme,nombre,carte,selection,element,notes};
})();
