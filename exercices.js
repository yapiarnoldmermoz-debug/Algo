// Les réponses restent sur cet appareil, dans l’espace du profil courant.
const exercices=(()=>{
 const cle='ateliers34',limite=40,taille=30000;
 const chapitre=(c,i)=>typeof c==='string'&&Object.hasOwn(BOOK,c)&&Number.isInteger(i)&&i>=0&&i<BOOK[c].length;
 const serie=g=>Number.isInteger(g)&&g>=0&&g<=4294967295;
 const identifiant=s=>typeof s==='string'&&/^[a-z0-9-]{1,48}$/.test(s);
 const nouveauId=()=>Date.now().toString(36)+'-'+Math.floor(Math.random()*4294967296).toString(36);
 // Seuls les anciens exercices d’algorithmique contenaient des données de test.
 function ancien(x){
  if(!x||typeof x.t!=='string'||typeof x.d!=='string'||x.t.length>180||x.d.length>4000||
     !Array.isArray(x.c)||!x.c.length||x.c.length>10||
     !x.c.every(p=>Array.isArray(p)&&p.length===2&&p.every(v=>typeof v==='string'&&v.length<=1500)))return;
  return {t:x.t,d:x.d,c:x.c};
 }
 function importer(){
  if(stockage.utilisateur)return [];
  const liste=JSON.parse(stockage.getItem('algo-arevoir'));
  if(!Array.isArray(liste))return [];
  return liste.slice(0,30).flatMap((e,k)=>{
   const x=ancien(e?.x);
   if(!x||!['algo','py'].includes(e.c)||!chapitre(e.c,e.i))return [];
   return [{id:'ancien-'+k,c:e.c,i:e.i,t:x.t,d:x.d,x,texte:'',erreur:true}];
  });
 }
 function lire(){
  try{
   const brut=stockage.getItem(cle);
   if(brut===null)return importer();
   const liste=JSON.parse(brut);
   if(!Array.isArray(liste))return [];
   return liste.slice(0,limite).filter(e=>e&&chapitre(e.c,e.i)&&identifiant(e.id)&&
    typeof e.texte==='string'&&e.texte.length<=taille&&typeof e.t==='string'&&e.t.length<=180&&
    typeof e.d==='string'&&e.d.length<=4000&&(serie(e.g)||(['algo','py'].includes(e.c)&&ancien(e.x))));
  }catch{return []}
 }
 function ecrire(liste){
  try{stockage.setItem(cle,JSON.stringify(liste));return true}catch{return false}
 }
 function retirer(id){return ecrire(lire().filter(e=>e.id!==id))}
 // Le tirage est local à cette opération synchrone. Les tests, expressions et
 // fonctions de correction sont reconstruits à partir du code du site uniquement.
 function sujet(c,i,g){
  const avant=C,source=sourceAtelier;
  let n=g;
  C=c;
  sourceAtelier=()=>{
   n=(n+0x6d2b79f5)>>>0;
   let v=Math.imul(n^(n>>>15),1|n);
   v^=v+Math.imul(v^(v>>>7),61|v);
   return ((v^(v>>>14))>>>0)/4294967296;
  };
  try{
   const liste=draw(i);
   return liste[R(0,liste.length-1)];
  }finally{C=avant;sourceAtelier=source}
 }
 function nouveau(c,i,precedent){
  let x,g;
  for(let k=0;k<18;k++){
   g=Math.floor(Math.random()*4294967296);
   x=sujet(c,i,g);
   if(x.t!==precedent)break;
  }
  return {x,fiche:{c,i,id:nouveauId(),g,t:x.t,d:x.d,texte:'',erreur:false}};
 }
 function retrouver(c,i){
  const id=new URLSearchParams(location.search).get('essai');
  // Un lien copié ou rouvert après un changement de profil peut désigner
  // un essai absent. Seul le dernier travail du profil actif est alors proposé.
  const fiches=lire().filter(e=>e.c===c&&e.i===i);
  const cible=fiches.find(e=>e.id===id);
  const fiche=cible||fiches[0];
  if(id&&!cible)adresse(fiche?.id||null);
  if(!fiche)return nouveau(c,i);
  const x=serie(fiche.g)?sujet(c,i,fiche.g):ancien(fiche.x);
  if(x&&x.t===fiche.t&&x.d===fiche.d)return {x,fiche,reprise:true,autreProfil:!!id&&!cible};
  // Ne jamais appliquer une ancienne réponse à un autre sujet.
  return {...nouveau(c,i),obsolete:true};
 }
 function rejoindre(){
  const z=$('#atelier');
  if(z)z.scrollIntoView({block:'start',behavior:'instant'});
 }
 function lien(f){return './?cours='+f.c+'&chapitre='+(f.i+1)+'&essai='+f.id}
 function adresse(id){
  const u=new URL(location.href);
  if(!u.searchParams.has('cours')||u.searchParams.get('essai')===id)return;
  if(id)u.searchParams.set('essai',id);
  else u.searchParams.delete('essai');
  try{history.replaceState(history.state,'',u)}catch{}
 }
 function enregistrer(f){
  if(f.texte.length>taille)return 'Réponse trop longue pour la sauvegarde locale. Copie-la avant de quitter.';
  const l=lire().filter(e=>e.id!==f.id),vide=!f.texte.trim()&&!f.erreur;
  if(!vide&&l.length>=limite)return '40 exercices en attente. Termine ou retire un exercice pour enregistrer celui-ci.';
  if(!ecrire(vide?l:[f,...l]))return 'Sauvegarde indisponible. Copie ta réponse avant de quitter.';
  adresse(vide?null:f.id);
  return '';
 }
 function ouvrir(){
  if($('#mesEx34'))return;
  const d=document.createElement('dialog');
  d.id='mesEx34';d.setAttribute('aria-labelledby','titreEx34');
  d.innerHTML=`<header><div><small>ENTRAÎNEMENT</small><h2 id="titreEx34">Mes exercices</h2></div>
   <button type="button" id="sortir34" aria-label="Fermer">×</button></header>
   <div class="filtres34" role="group" aria-label="État de la réponse"><button>Tous</button><button>À corriger</button><button>Brouillons</button></div>
   <div class="liste34"></div>
   <footer><span role="status">Tes essais restent dans ce navigateur, hors sauvegarde exportée.</span></footer>`;
  document.body.append(d);
  const liste=d.querySelector('.liste34'),filtres=[...d.querySelectorAll('.filtres34 button')];
  let filtre=0;
  function afficher(){
   const l=lire(),erreurs=l.filter(e=>e.erreur);
   const groupes=[l,erreurs,l.filter(e=>!e.erreur)];
   filtres.forEach((b,i)=>{
    b.setAttribute('aria-pressed',String(i===filtre));
    b.textContent=['Tous','À corriger','Brouillons'][i]+' ('+groupes[i].length+')';
   });
   liste.replaceChildren();
   for(const f of groupes[filtre]){
    const ligne=document.createElement('div'),a=document.createElement('a'),sup=document.createElement('button');
    ligne.className='ligne34';
    a.href=lien(f);a.innerHTML='<i></i><span><small></small><strong></strong><span></span></span>';
    a.querySelector('i').textContent=f.erreur?'↻':'✎';
    a.querySelector('small').textContent=(f.erreur?'À corriger':'Brouillon')+' · '+matieres[f.c];
    a.querySelector('strong').textContent=f.t;
    a.querySelector('span span').textContent=chapitres[f.c][f.i];
    if(f.erreur)ligne.classList.add('erreur34');
    sup.textContent='Retirer';sup.setAttribute('aria-label','Retirer « '+f.t+' »');
    sup.onclick=()=>{
     if(!confirm('Retirer « '+f.t+' » et sa réponse de cet appareil ?'))return;
     if(!retirer(f.id)){d.querySelector('[role=status]').textContent='Suppression impossible.';return}
     if($('#atelier')?.dataset.essai===f.id){
      adresse(null);atelier(f.c,f.i,true);
     }
     if(!lire().length)filtre=0;
     actualiser();
     afficher();filtres[filtre].focus({preventScroll:true});
    };
    ligne.append(a,sup);liste.append(ligne);
   }
   if(!groupes[filtre].length){
    const vide=document.createElement('div');vide.className='vide34';
    vide.innerHTML='<strong></strong><p></p><a>Commencer un exercice →</a>';
    vide.querySelector('strong').textContent=['Aucun exercice en attente','Aucune réponse à corriger','Aucun brouillon'][filtre];
    vide.querySelector('p').textContent="Commence à écrire dans l’exercice d’un chapitre. Tu pourras reprendre ici, avec le même énoncé.";
    const lecture=lectureLocale.lire();
    const cible=lecture&&chapitre(lecture.code,lecture.i)?[lecture.code,lecture.i]:['algo',0];
    vide.querySelector('a').href='./?cours='+cible[0]+'&chapitre='+(cible[1]+1)+'&exercice=1';
    liste.append(vide);
   }
  }
  filtres.forEach((b,i)=>b.onclick=()=>{filtre=i;afficher()});
  d.querySelector('#sortir34').onclick=()=>d.close();
  d.onclose=()=>{d.remove();actualiser()};
  afficher();d.showModal();
 }
 function actualiser(){
  const n=lire().length;
  const titre='Mes exercices'+(n?' ('+n+')':'');
  for(const b of document.querySelectorAll('#mesEssais34,#navExercices'))if(b.textContent!==titre)b.textContent=titre;
  if($('#accueil.portail'))parcoursScolaire.rafraichir();
 }
 $('#navExercices').onclick=e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!S){e.preventDefault();ouvrir()}};
 addEventListener('pageshow',actualiser);
 addEventListener('storage',e=>{if(e.key===stockage.prefix+cle)actualiser()});
 return {nouveau,retrouver,lire,lien,enregistrer,retirer,adresse,ouvrir,actualiser,rejoindre};
})();
