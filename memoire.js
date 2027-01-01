// Échéances civiles J+1, J+3, J+7. Une erreur repart du jour courant.
const memoire=(()=>{
 const cle='revisions8',jour=()=>{
  const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
 };
 const lire=()=>{try{const l=JSON.parse(stockage.getItem(cle));if(Array.isArray(l))return l}catch{}return []};
 const date=n=>new Date(n*86400000).toLocaleDateString('fr-FR',{day:'numeric',month:'short',timeZone:'UTC'});
 function sauver(liste){
  try{stockage.setItem(cle,JSON.stringify(liste.slice(-550)))}catch{return false}
  const b=document.getElementById('nbRevisions');
  if(b)b.textContent=nombre()?' · '+nombre():'';
  return true;
 }
 function nombre(){return lire().filter(e=>e.echeance<=jour()).length}
 function erreur(id,titre,q,r){
  if(!q||!r)return;
  const liste=lire(),precedent=liste.find(e=>e.id===id);
  const x={id,titre:String(titre).slice(0,180),q:String(q).slice(0,2000),r:String(r).slice(0,2000),fautes:(precedent?.fautes||0)+1,etape:0,depart:jour(),echeance:jour()+1};
  return sauver([...liste.filter(e=>e.id!==id),x]);
 }
 function qcm(c,question){
  for(const [k,banque] of [['b',BANK],['h',HARD]]){
   const liste=banque[c]?.split('\n')||[];
   const j=liste.findIndex(v=>v.split('~')[0]===question);
   if(j<0)continue;
   const [q,r]=liste[j].split('~');
   erreur('q/'+c+'/'+k+'/'+j,matieres[c],q,r);return;
  }
 }
 function oublierPDF(id){sauver(lire().filter(e=>!e.id.startsWith('pdf/'+id+'/')))}
 function ouvrir(){
  if(document.getElementById('espacement'))return;
  const d=document.createElement('dialog');d.id='espacement';d.setAttribute('aria-labelledby','titreRappels');
  d.innerHTML=`<header><h2 id="titreRappels">Révision espacée</h2><button aria-label="Fermer">×</button></header>
   <div class="retours"><p>Après une erreur, retrouve la question à J+1, J+3 et J+7. Une nouvelle erreur relance le cycle. Prends le temps de répondre de mémoire.</p>
   <div id="questionRetour"></div><p id="alerteRetour" role="status"></p><div id="victoireRetour"></div>
   <h3>Mes points faibles</h3><div id="pointsFaibles"></div></div>`;
  document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();
  function el(z,k,t=''){const x=document.createElement(k);x.textContent=t;z.append(x);return x}
  const zone=d.querySelector('#questionRetour'),bilan=d.querySelector('#pointsFaibles'),note=d.querySelector('#alerteRetour');
  function rendre(){
   zone.replaceChildren();bilan.replaceChildren();
   const liste=lire().sort((a,b)=>a.echeance-b.echeance),due=liste.filter(x=>x.echeance<=jour()),x=due[0];
   if(!x){
    el(zone,'strong',liste.length?'À jour ! Prochaine révision le '+date(liste[0].echeance)+'.':'Aucune révision en attente.');
    el(zone,'p','Une réponse incorrecte à un QCM, un cas pratique ou une mission, et une carte marquée « À revoir » créent un rappel.');
   }else{
    el(zone,'small',due.length+' à revoir · '+x.titre+' · Passage '+(x.etape+1)+' / 3');
    el(zone,'h4',x.q);
    const reponse=el(zone,'textarea');reponse.placeholder='Essaie une réponse de mémoire';reponse.rows=2;reponse.setAttribute('aria-label','Ta réponse');
    const bouton=el(zone,'button','Voir la réponse');
    bouton.onclick=()=>{
     bouton.remove();reponse.readOnly=true;el(zone,'p',x.r).className='solutionRetour';
     for(const ok of [false,true]){
      const b=el(zone,'button',ok?'J’ai réussi':'À revoir');if(ok)b.className='p';
      b.onclick=()=>{
       const tous=lire(),y=tous.find(t=>t.id===x.id);
       if(!y||y.echeance>jour())return rendre();
       if(!ok){y.fautes++;y.etape=0;y.depart=jour();y.echeance=jour()+1}
       else{y.etape++;y.echeance=Math.max(jour()+1,y.depart+([1,3,7,8][y.etape]||1))}
       note.textContent=sauver(tous.filter(t=>t.etape<3))?(y.etape===3?'Cycle terminé. Bravo !':'Prochain rappel le '+date(y.echeance)+'.'):'Stockage indisponible. La réponse n’a pas été conservée.';
       rendre();
       if(ok)window.mina?.(y.etape===3?'objectif':'bravo',d.querySelector('#victoireRetour'));
       else if(d.querySelector('.mina'))window.mina.fermer();
      };
     }
    };
   }
   const groupes=new Map();
   for(const a of liste){
    const g=groupes.get(a.titre)||{erreurs:0,nb:0,date:a.echeance};
    g.erreurs+=a.fautes;g.nb++;groupes.set(a.titre,g);
   }
   if(!groupes.size){el(bilan,'p','Les thèmes à retravailler apparaîtront ici.');return}
   const table=el(bilan,'table'),tr=el(el(table,'thead'),'tr'),corps=el(table,'tbody');
   for(const k of ['Thème','Erreurs','À revoir','Échéance'])el(tr,'th',k);
   for(const [t,g] of [...groupes].sort((a,b)=>b[1].erreurs-a[1].erreurs)){
    const ligne=el(corps,'tr');for(const info of [t,g.erreurs,g.nb,g.date<=jour()?'Aujourd’hui':date(g.date)])el(ligne,'td',info);
   }
  }
  rendre();d.showModal();
 }
 function oublierCartePDF(id){
  if(!id.startsWith('pdf/'))return;
  const liste=lire();
  if(liste.some(e=>e.id===id))sauver(liste.filter(e=>e.id!==id));
 }
 return {erreur,ouvrir,nombre,qcm,oublierPDF,oublierCartePDF};
})();
