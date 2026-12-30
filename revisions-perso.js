const revisionsPerso=(()=>{
 const etat=$('avancePerso'),liste=$('extraitsPerso'),message=$('erreurRevision'),resultat=$('resultatPerso');
 let travail=null,passages=[];
 function el(zone,tag,txt=''){const e=document.createElement(tag);e.textContent=txt;zone.append(e);return e}
 function bouton(zone,nom,action){const b=el(zone,'button',nom);b.type='button';b.onclick=action;return b}
 const ref=p=>p.doc.n+' · p. '+p.page;
 function lien(zone,p){bouton(zone,ref(p),()=>read(p.doc,p.page)).className='refPerso'}
 function liberer(){
  const ancien=travail;travail=null;
  ancien?.controle.abort();ancien?.worker?.terminate().catch(()=>{});ancien?.tache?.destroy().catch(()=>{});
  $('arreterPerso').hidden=true;$('analyserPerso').disabled=false;
 }
 function effacer(){
  liberer();passages=[];moteurRevision.annuler();liste.replaceChildren();resultat.replaceChildren();
  $('controlePerso').hidden=true;message.textContent=etat.textContent='';
 }
 for(const id of ['premiere','derniere','scanPersoActif'])$(id).onchange=effacer;
 $('arreterPerso').onclick=()=>{liberer();etat.textContent='Analyse arrêtée.'};
 function debut(){
  $('arreterPerso').hidden=false;$('analyserPerso').disabled=true;
  return travail={controle:new AbortController()};
 }
 $('analyserPerso').onclick=async()=>{
  effacer();
  const fichiers=[...document.querySelectorAll('#fichiersPerso input:checked')].map(e=>docs.find(x=>x.id===+e.value)).filter(Boolean);
  const a=+$('premiere').value,b=+$('derniere').value,scan=$('scanPersoActif').checked;
  if(!fichiers.length||fichiers.length>6){etat.textContent='Choisis entre 1 et 6 PDF.';return}
  if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<a||b>99999||b-a>=60){etat.textContent='Choisis une plage valide de 1 à 60 pages.';return}
  const job=debut(),groupes=[];let total=0,absentes=0,coupes=0;
  try{
   for(const doc of fichiers){
    const t=await chargerPDF(doc.f);
    if(job!==travail){t.destroy().catch(()=>{});return}
    job.tache=t;
    const pdf=await t.promise,vues=[],fin=Math.min(b,pdf.numPages);
    if(a>fin)absentes++;
    if(total+Math.max(0,fin-a+1)>60){etat.textContent='Plus de 60 pages au total. Réduis la plage ou le nombre de PDF.';return}
    for(let page=a;page<=fin;page++){
     if(travail!==job)return;
     total++;etat.textContent='Lecture locale · '+doc.n+' · page '+page+' / '+fin;
     const p=await pdf.getPage(page);
     try{
      let texte=etudierPDF.texte(await p.getTextContent()),phrases=etudierPDF.candidats(texte,page);
      if(!phrases.length&&scan&&job===travail&&texte.trim().length<160){
       etat.textContent='Lecture du scan en français · page '+page;
       if(!job.worker)job.worker=await etudierPDF.ocr();
       if(travail!==job){job.worker.terminate().catch(()=>{});return}
       texte=await etudierPDF.scanner(p,job.worker);phrases=etudierPDF.candidats(texte,page);
      }
      const extrait=phrases.length?phrases.slice(0,4).sort((u,v)=>u.ordre-v.ordre).map(x=>x.txt).join('\n').slice(0,1200):texte.trim().slice(0,1200);
      if(extrait.length>=24)vues.push({doc,page,extrait,score:phrases[0]?.score||0});else coupes++;
     }finally{p.cleanup()}
    }
    groupes.push(vues.sort((a,b)=>b.score-a.score));await t.destroy();job.tache=null;
   }
   if(travail!==job)return;
   for(let i=0;i<6&&passages.length<6;i++)for(const g of groupes)if(g[i]&&passages.length<6)passages.push(g[i]);
   if(!passages.length){etat.textContent='Aucun passage lisible. Vérifie les pages, active l’OCR ou choisis une numérisation plus nette.';return}
   passages.sort((x,y)=>x.doc.id-y.doc.id||x.page-y.page);
   for(const p of passages){
    const article=el(liste,'article'),l=el(article,'label'),case8=el(l,'input');case8.type='checkbox';case8.checked=true;l.append(' Inclure');
    lien(article,p);
    const champ=el(article,'textarea');champ.rows=3;champ.maxLength=1200;champ.value=p.extrait;champ.setAttribute('aria-label',ref(p));
    champ.oninput=case8.onchange=()=>{if(travail)liberer();message.textContent='';moteurRevision.annuler();resultat.replaceChildren()};
    p.choisi=case8;p.texte=champ;
   }
   $('controlePerso').hidden=false;
   etat.textContent=total+' page(s) lue(s) · '+passages.length+' extrait(s) sélectionné(s) au maximum parmi les passages lisibles.'+(coupes?' '+coupes+' page(s) peu lisible(s).':'')+(absentes?' '+absentes+' fichier(s) hors plage.':'');
  }catch(e){if(job===travail)etat.textContent=e?.name==='PasswordException'?'Un PDF est protégé par un mot de passe.':'Lecture impossible. Réduis la plage et vérifie la connexion pour le premier scan.'}
  finally{if(travail===job)liberer()}
 };
 function produire(p,texte,ia){
  const phrases=etudierPDF.candidats(texte,p.page);
  const f=etudierPDF.fabriquer(phrases);
  // Conserver la priorité choisie par le modèle en ligne ou par l'élève.
  const phrase=texte.split('\n').find(l=>l.length>=20)||texte;
  const principal=f.resume.find(v=>v.txt===phrase);
  const mots=phrases.find(v=>v.txt===phrase)?.mots||[];
  const termes=Array.from(phrase.matchAll(/\p{L}{3,}/gu),m=>m[0]);
  const mot=termes.find(t=>mots.includes(norm(t)))||termes.find(t=>t.length>=5)||termes[0]||phrase.split(/\s+/)[0];
  const sujet=principal?.titre||mot;
  const quiz=termes.includes(mot)?phrase.replace(new RegExp('(?<!\\p{L})'+mot+'(?!\\p{L})','giu'),'[…]'):phrase.replace(mot,'[…]');
  const suite=f.resume.find(v=>v.txt!==phrase&&v.txt!==principal?.contexte&&v.txt.length<270&&mots.some(m=>norm(v.txt).includes(m)));
  const resume=ia||[phrase,suite?.txt].filter(Boolean).join(' ');
  const cartes=f.cartes.length?f.cartes:[{q:'Complète ce passage\n'+quiz,r:mot}];
  const explication=ia||principal?.complement||principal?.contexte||('Repère « '+mot+' » dans la phrase. Cache la page et reformule le lien entre cette notion et les autres mots. Compare ensuite ton explication au texte original.');
  return {p,sujet,resume,explication,quiz,mot,cartes,phrase};
 }
 function montrer(fiches,mode){
  resultat.replaceChildren();
  const noms=['Programme','Résumé et explications','Flashcards','Quiz'];
  el(resultat,'h3','Ma séance de révision');
  el(resultat,'small',mode==='local'?'Fiche locale extraite des passages choisis.':(mode==='chrome'?'IA locale de Chrome':'Classement par l’IA Supabase et fiches locales')+' · Vérifie les réponses avec les pages sources.');
  const nav=el(resultat,'nav');nav.className='ongletsRevision';
  const sections=noms.map((nom,i)=>{
   const section=el(resultat,'section');section.hidden=i!==0;
   const b=bouton(nav,nom,()=>{sections.forEach((s,j)=>{s.hidden=i!==j;nav.children[j].setAttribute('aria-pressed',i===j)})});b.setAttribute('aria-pressed',!i);
   return section;
  });
  const cartes=[];
  const compteur=el(sections[3],'b');let n=0,corrects=0;compteur.textContent='0 / '+fiches.length+' réponses';
  fiches.forEach((f,i)=>{
   const plan=el(sections[0],'article');
   el(plan,'strong','Séance '+(i+1)+' · '+f.sujet);lien(plan,f.p);
   el(plan,'p','5 min pour lire et repérer les notions, 10 min pour expliquer « '+f.mot+' » sans regarder et 5 min pour répondre au quiz.');
   const resume=el(sections[1],'article');lien(resume,f.p);
   el(resume,'h4',f.sujet);el(resume,'p',f.resume);
   if(f.explication!==f.resume){el(resume,'b','Pour comprendre');el(resume,'p',f.explication)}
   const extrait=el(resume,'details');el(extrait,'summary','Vérifier le passage');el(extrait,'p',f.p.texte.value);
   for(const carte of f.cartes.slice(0,4))cartes.push({q:carte.q,r:carte.r,source:ref(f.p),id:f.p.doc.id+'-'+f.p.page+'-'+cartes.length});
   const zone=el(sections[3],'article'),form=el(zone,'form'),l=el(form,'label','Complète la phrase. '+f.quiz),champ=el(l,'input');
   champ.required=true;champ.placeholder='Mot manquant';champ.maxLength=100;
   const verifier=el(form,'button','Vérifier'),note=el(form,'p');note.setAttribute('role','status');
   form.onsubmit=e=>{
    e.preventDefault();if(verifier.disabled||!champ.value.trim())return;
    const ok=norm(champ.value)===norm(f.mot);champ.disabled=verifier.disabled=true;n++;if(ok)corrects++;
    if(ok)window.mina?.(corrects===fiches.length?'objectif':'bravo',form.closest('dialog')?zone:null);
    if(!ok)memoire.erreur('pdf/'+f.p.doc.id+'/quiz/'+f.p.page,ref(f.p),f.quiz,f.phrase);
    note.textContent=(ok?'Bravo ! ':'À revoir. La réponse est « '+f.mot+' ». ')+f.phrase;
    compteur.textContent=corrects+' bonne(s) réponse(s) sur '+n+' · '+(fiches.length-n)+' restante(s)';
    lien(zone,f.p);
   };
  });
  bouton(sections[2],'Réviser les '+cartes.length+' flashcards',()=>reviserCartes($('nomPerso').textContent,cartes,'perso/'+fiches.map(f=>f.p.doc.id+'-'+f.p.page).join('/'))).className='primary';
  for(const f of fiches)lien(sections[2],f.p);
  resultat.scrollIntoView({block:'start'});
 }
 async function generer(mode){
  if(travail)return;
  const choisis=passages.filter(p=>p.choisi.checked);
  let textes=choisis.map(p=>p.texte.value.trim());
  if(!choisis.length||textes.some(t=>t.length<24)){message.textContent='Sélectionne des extraits de 24 caractères au minimum.';return}
  const job=debut();message.textContent='Préparation des révisions…';
  try{
   let ia=[];
   if(mode==='chrome')ia=await moteurRevision.chrome(textes,job.controle.signal);
   if(mode==='serveur')textes=await moteurRevision.classer(textes,job.controle.signal);
   if(travail!==job)return;
   montrer(choisis.map((p,i)=>produire(p,textes[i],ia[i])),mode);
   message.textContent='';
  }catch(e){if(travail===job)message.textContent=mode==='serveur'?e.message:'Analyse indisponible. Essaie les révisions locales.'}
  finally{if(travail===job)liberer()}
 }
 $('localPerso').onclick=()=>generer('local');$('genererIA').onclick=()=>generer('serveur');$('chromePerso').onclick=()=>generer('chrome');
 addEventListener('pagehide',effacer);
 return {effacer};
})();
