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
  const source='https://www.fomesoutra.com/'+chemin;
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
  bloc.append(action,fiche);
  return bloc;
 }
 function selection(code){
  if(!nombre(code))return null;
  const section=element('div','fs-ensemble');
  const entete=element('div','fs-entete'),grille=element('div','fs-grille');
  const titre=element('h2','',langue('Pour réviser','Study materials'));
  entete.append(titre,lien(langue('Ma bibliothèque →','My library →'),url(code)+'#docsFomesoutra'));
  const provenance=element('p','fs-note','Fomesoutra · '+'3 PDF'+(notes[code]?' · '+notes[code]:''));
  let locaux=[];
  try{
   const deja=JSON.parse(stockage.getItem(cle));
   if(Array.isArray(deja))locaux=deja;
  }catch{}
  for(const id of ids(code))grille.append(carte(id,code,'',locaux.includes(id)));
  section.append(entete,provenance,grille);
  return section;
 }
 return {documents,cle,ids,nombre,carte,selection,element,notes};
})();
