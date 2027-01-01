// Un résumé extractif avec une référence par phrase. Ni le fichier ni le texte ne quittent l'appareil.
const etudierPDF=(()=>{
 const sansAccents=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const vides=new Set(('afin alors apres aussi autre autres avec aucun aucune avant avoir bien car cause cette comme comment dans donc dont deux elle elles entre etre faire fait font leur leurs mais meme notre nous pour plus puis peuvent quand quels quelle quelles quelque sont sous sans sera souvent texte tous tout toute ainsi cela celui ceux chapitre partie exemple exercices exercice figure tableau page peut forme terme ici soit permet trouve donne selon toujours etude tres vous votre chaque cours document donner rien par these they where from have into your that this there which when with their what will about other some then than').split(' '));
 const lexique=texte=>[...new Set((sansAccents(texte).match(/[a-z]{4,}/g)||[]).filter(m=>!vides.has(m)))];
 function nettoyer(s){
  return s.normalize('NFKC').replace(/\u00ad/g,'').replace(/(\p{L})-\s*\n\s*(\p{Ll})/gu,'$1$2').replace(/[ \t]+/g,' ').replace(/\s+([,.])/g,'$1').replace(/\s*\n\s*/g,'\n').trim();
 }
 function textePage(contenu){
  let chaine='',y;
  for(const t of contenu.items){
   if(typeof t.str!=='string')continue;
   const niveau=t.transform[5];
   if(y!==undefined&&Math.abs(niveau-y)>Math.max(4,t.height*.75)&&!chaine.endsWith('\n'))chaine+='\n';
   chaine+=t.str+(t.hasEOL?'\n':' ');
   y=niveau;
  }
  return nettoyer(chaine);
 }
 // Les guides ont des rubriques distinctes. Séparer la leçon du code,
 // de l'exercice et de la correction avant de créer des questions.
 function sections(brut){
  if(!/^ALGOENTRA[IÎ]NE\b/i.test(brut))return;
  const titre=brut.split('\n',2)[1]?.trim();
  const notion=brut.match(/\n01\s+La notion\n([\s\S]+?)\nExemple\b/i);
  const l1=!notion&&brut.match(/^[^\n]+\n[^\n]+\n([\s\S]+?)\nEXEMPLE RÉSOLU\n/i);
  if(!titre||!(notion||l1))return;
  const vigilance=brut.match(/\nPoint de vigilance\n([\s\S]+?)\n03\s+/i)?.[1]||'';
  const exercice=brut.match(/À toi de jouer\n([\s\S]+?)\n(?:Corrigé|Correction)\n([\s\S]+?)\n(?:Reprendre ce chapitre|Guide de révision|Fiche \d)/i);
  return {titre,notion:!!notion,texte:(notion||l1)[1],vigilance,exercice};
 }
 function candidats(texte,page){
  const brut=nettoyer(texte),guide=sections(brut);
  const selection=guide?guide.texte+'\n'+guide.vigilance:brut;
  const lignes=selection.split('\n').filter(l=>l.length>1&&!/^(?:\d{1,4}|page \d+|https?:\/\/|www\.|sommaire|bibliographie|table des mati[eè]res)\b[ ./\d]*$/i.test(l));
  const paragraphes=[];
  for(const l of lignes){
   const last=paragraphes.length-1;
   if(last<0||/[.!?:;]$/.test(paragraphes[last])||/^[•▪–]/.test(l)||(/^\p{Lu}/u.test(l)&&lignes.length>1&&paragraphes[last].length<48&&!/[,:]$/.test(paragraphes[last])))paragraphes.push(l);
   else paragraphes[last]+=' '+l;
  }
  const items=[];
  for(const phrase of paragraphes.flatMap(s=>s.split(/(?<=[.!?;])\s+(?=[A-ZÀ-Ü0-9•])/u))){
   const txt=phrase.replace(/^[\s\d.)•▪–-]+/,'').trim();
   if(txt.length<20||txt.length>490||txt.includes('http')||/\.{4,}/.test(txt))continue;
   if(/(?:\b(?:FinSi|FinPour|FinTantQue|FinAlgorithme|FinFonction)\b|(?:<-.*){2}|[{}].*[{}]|^.{0,30}\? *$)/i.test(txt))continue;
   const mots=lexique(txt);
   if(!mots.length||(txt.match(/\p{L}/gu)||[]).length<txt.length*.52)continue;
   const def=/\b(?:est|sont|signifie|désigne|représente|appelle|contient|consiste|permet|correspond|définit|sert|utilise|mesure|is|are|means)\b/i.test(txt);
   const score=(def?4:0)+(txt.length>=50&&txt.length<230?2:0)+(/[.!?]$/.test(txt)?1:0)+Math.min(2,mots.length/5);
   items.push({page,txt,mots,score,ordre:items.length});
  }
  return items.sort((a,b)=>b.score-a.score).slice(0,20);
 }
 function fabriquer(liste){
  const freq=new Map(),vus=new Set(),phrases=[];
  for(const entree of liste){
   const key=sansAccents(entree.txt).replace(/[^a-z0-9]/g,'');
   if(vus.has(key))continue;
   vus.add(key);phrases.push(entree);
   for(const mot of entree.mots)freq.set(mot,(freq.get(mot)||0)+1);
  }
  const poids=mot=>Math.log(1+(freq.get(mot)||0));
  for(const e of phrases)e.score+=e.mots.reduce((s,m)=>s+poids(m),0)/Math.max(3,e.mots.length);
  const trie=phrases.sort((a,b)=>b.score-a.score);
  const extrait=[],cartes=[],pages=new Set(),termes=new Set();
  const objectif=Math.min(10,Math.max(3,Math.ceil(Math.sqrt(trie.length))));
  for(const tour of [0,1]){
   for(const e of trie){
    if(extrait.length>=objectif)break;
    if(!tour&&pages.has(e.page)||extrait.includes(e))continue;
    if(extrait.some(x=>x.mots.filter(m=>e.mots.includes(m)).length/Math.max(x.mots.length,e.mots.length)>.7))continue;
    pages.add(e.page);extrait.push(e);
   }
  }
  extrait.sort((a,b)=>a.page-b.page||a.ordre-b.ordre);
  const faits=new Set();
  for(const e of [...extrait,...trie]){
   if(faits.has(e.txt)||e.txt.length>340)continue;
   faits.add(e.txt);
   const def=e.txt.match(/^(.{3,58}?)\s+(est|sont|désigne|représente|permet|sert|signifie|consiste|correspond|mesure|contient|utilise)\s+(.{9,})/i);
   let q,r;
   if(def&&def[1].split(' ').length<=7&&!/\b(qui|que|suivantes?|précédentes?|corrigé|question|exemple)\b/i.test(def[1])&&!/[,;=]|^(?:il|elle|ce|ces|cela|on|cette|lorsque|ainsi|si|dans|c['’]|ils|elles)\b/i.test(def[1])){
    const sujet=def[1].replace(/^(Le|La|Les|Un|Une|Des|L['’])\b/,s=>s.toLowerCase());
    const verbe=def[2].toLowerCase(),mot=def[3].split(' ')[0];
    const debut={est:'Comment définir',sont:'Comment décrire',désigne:'Que désigne',signifie:'Que signifie',permet:'Que permet',représente:'Que représente',sert:'À quoi sert',consiste:'En quoi consiste',correspond:'À quoi correspond',mesure:'Que mesure',contient:'Que contient',utilise:'Que peut utiliser'};
    if(!/^(pas|un?e?|des|le|la|les|à|de|par|se|dans)$/i.test(sujet)&&!termes.has(sujet)&&!['pas','très','souvent','aussi','toujours'].includes(mot)){
     q=debut[verbe]+' '+sujet+' ?';r=e.txt;termes.add(sujet);
    }
   }
   if(!q){
    const choix=[...e.txt.matchAll(/\p{L}{4,}/gu)].map(m=>m[0]).filter(m=>e.mots.includes(sansAccents(m)));
    const priorite=m=>poids(sansAccents(m))*.8+Math.min(10,m.length)*.18;
    choix.sort((a,b)=>priorite(b)-priorite(a));
    const mot=choix.find(v=>!termes.has(sansAccents(v)))||choix[0];
    if(!mot)continue;
    termes.add(sansAccents(mot));
    const masque=e.txt.replace(new RegExp('(?<!\\p{L})'+mot+'(?!\\p{L})','giu'),'[…]');
    if(masque===e.txt)continue;
    q='Quel mot manque ?\n\n'+masque;r=mot+'\n\n'+e.txt;
   }
   cartes.push({q,r,page:e.page,source:'Page '+e.page});
   if(cartes.length>=18)break;
  }
  const resume=extrait.map(e=>{
   const sujet=e.txt.match(/^(.{4,57}?)\s+(?:est|sont|désigne|permet|signifie|sert|consiste|utilise|is|are)\s/i)?.[1];
   const mots=[...e.txt.matchAll(/\p{L}{4,}/gu)].map(x=>x[0]).filter(m=>e.mots.includes(sansAccents(m))).sort((a,b)=>poids(sansAccents(b))-poids(sansAccents(a)));
   const voisins=phrases.filter(v=>v.page===e.page&&!extrait.includes(v)&&Math.abs(v.ordre-e.ordre)<=2);
   const suite=voisins.find(v=>v.ordre===e.ordre+1&&(/^(?:elle|il|ce |cette|on |par exemple|ainsi|pour|si |cela|elles|donc|exemple|it |this )/i.test(v.txt)||v.mots.some(m=>e.mots.includes(m))))||voisins.find(v=>v.mots.filter(m=>e.mots.includes(m)).length>=2);
   const complement=explicationSimple(e.txt);
   const titre=sujet&&!/[,;=]/.test(sujet)?sujet:[...new Set(mots)].slice(0,2).join(' · ');
   return {page:e.page,txt:e.txt,titre,contexte:suite?.txt,complement};
  });
  return {resume,cartes};
 }
 function explicationSimple(t){
  const exemples=[
   [/\bcondition\b.*\b(vrai|faux|test)\b/i,'Pour note ≥ 10, une note de 12 donne vrai. Avec 8, le même test donne faux.'],
   [/\bboucle\b.*(itération|répèt|fois|instructions)/i,'Imagine trois passages. Note la valeur du compteur avant et après chacun et vérifie à quel moment la boucle s’arrête.'],
   [/\bpile\b.*(dernier|lifo|empil)/i,'Comme une pile d’assiettes. Si tu déposes A puis B, tu retires B en premier.'],
   [/\bfile\b.*(premier|fifo)/i,'À une caisse, A arrive avant B et passe en premier. La file respecte cet ordre.'],
   [/matrice (?:unité|identité)/i,'La matrice identité joue le rôle de 1 pour un produit. Multiplier par elle laisse la matrice inchangée si les tailles sont compatibles.'],
   [/matrice nulle/i,'Dans une matrice nulle à deux lignes et trois colonnes, les six cases contiennent 0.'],
   [/(produit|multiplication).*(matrice|AB)/i,'Une matrice 2 × 3 peut multiplier une matrice 3 × 4. Les deux 3 coïncident et le résultat est de taille 2 × 4.'],
   [/matrice.*inversible/i,'L’inverse permet d’annuler l’effet de la matrice. Vérifie en retrouvant l’identité par multiplication.'],
   [/probabilité conditionnelle/i,'Restreins d’abord le groupe aux cas qui vérifient la condition. Compte ensuite les cas favorables dans ce groupe.'],
   [/contraposée/i,'Si un objet est un carré, il a quatre côtés. Par contraposée, un objet qui n’a pas quatre côtés ne peut pas être un carré.'],
   [/variable.*(valeur|mémoris|stock)/i,'Si tu donnes la valeur 4 à x puis que tu ajoutes 1 à x, sa nouvelle valeur est 5.']
  ];
  return exemples.find(([mot])=>mot.test(t))?.[1];
 }
 let moteur;
 async function ocr(){
  if(!moteur)moteur=new Promise((resolve,reject)=>{
   const s=document.createElement('script');s.src='ocr/tesseract.min.js';
   s.onload=resolve;s.onerror=()=>{moteur=null;reject(Error('ocr'))};document.head.append(s);
  });
  await moteur;
  const racine=new URL('ocr/',document.baseURI).href;
  // Une ressource OCR absente ou un worker bloqué ne doit pas figer la fiche.
  let delai,expire=false,echouer;
  const echec=new Promise((_,reject)=>{
   echouer=()=>reject(Error('ocr'));
   delai=setTimeout(echouer,90000);
  });
  const creation=Tesseract.createWorker('fra',1,{
   workerPath:racine+'worker.min.js',workerBlobURL:false,corePath:racine+'tesseract-core-lstm.wasm.js',
   langPath:racine.slice(0,-1),cacheMethod:'none',gzip:true,
   errorHandler:echouer
  }).then(worker=>{
   if(expire){worker.terminate().catch(()=>{});throw Error('ocr')}
   return worker;
  });
  try{return await Promise.race([creation,echec])}
  finally{expire=true;clearTimeout(delai)}

 }
 async function scanner(page,worker){
  const original=page.getViewport({scale:1});
  const viewport=page.getViewport({scale:Math.min(1700/original.height,1450/original.width)});
  const canvas=document.createElement('canvas');canvas.width=viewport.width;canvas.height=viewport.height;
  try{
   await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
   return (await worker.recognize(canvas)).data.text;
  }finally{canvas.width=canvas.height=0}
 }

 function etudier(item){
  const fen=document.createElement('dialog');fen.className='etude';fen.setAttribute('aria-labelledby','pdfNom');
  fen.innerHTML=`<div class="entete-cartes"><div><span>Résumé et flashcards</span><h2 id="pdfNom"></h2></div>
   <button class="fermer-cartes" aria-label="Fermer la fiche" autofocus>×</button></div>
   <div class="contenuPDF">
   <div class="avancement"><p role="status"></p><progress aria-label="Analyse des pages"></progress></div>
   <div class="resultatPDF"></div>
   <details class="optionsPDF"><summary>Pages et reconnaissance de texte</summary>
    <form><div class="plage"><label>De la page<input type="number" min="1" name="deb" required value="1"></label>
    <label>À la page<input type="number" min="1" name="fin" placeholder="Fin"></label></div>
    <label class="scan"><input type="checkbox" name="ocr"> Lire aussi les pages scannées en français</label>
    <small>La reconnaissance des scans est plus lente. Le premier usage télécharge environ 5 Mo d’outils sur ton appareil. Choisis quelques pages pour commencer.</small>
    <button class="fort" type="submit">Générer une nouvelle fiche</button></form>
   </details></div>`;
  document.body.append(fen);
  const el=s=>fen.querySelector(s),note=el('[role=status]'),avance=el('progress'),sortie=el('.resultatPDF'),opt=el('details'),form=el('form');
  el('#pdfNom').textContent=item.n;
  const key='pdf/'+item.id;
  let actif=null;
  function arreter(){
   if(!actif)return;
   actif.annule=true;
   actif.tache?.destroy().catch(()=>{});
   actif.worker?.terminate().catch(()=>{});
   actif=null;
  }
  el('.fermer-cartes').onclick=()=>fen.close();
  fen.onclose=()=>{arreter();fen.remove()};
  function element(tag,txt,zone=sortie){
   const e=document.createElement(tag);e.textContent=txt;zone.append(e);return e;
  }
  function montrer(fiche){
   sortie.replaceChildren();
   avance.hidden=true;
   note.textContent='Pages '+fiche.deb+' à '+fiche.fin+' sur '+fiche.total+' · '+(fiche.scan?'Avec reconnaissance de texte':'Texte du PDF');
   form.elements.deb.value=fiche.deb;form.elements.fin.value=fiche.fin;
   const bouton=element('button','Réviser les flashcards ('+fiche.cartes.length+')');bouton.className='fort';
   bouton.onclick=()=>{
    // Les anciennes fiches indiquaient la page dans le libellé seulement.
    const cartes=fiche.cartes.map(c=>({...c,page:c.page||Number(/^Page (\d+)$/.exec(c.source)?.[1])}));
    const possibles=cartes.every(c=>Number.isInteger(c.page)&&c.page>=1&&c.page<=fiche.total);
    reviserCartes(item.n,cartes,key,possibles?page=>{fen.close();read(item,page)}:undefined);
   };
   element('h3','Résumé');
   element('small','Idées principales du document, avec leur contexte quand il est disponible. Touche le numéro pour retrouver le passage.');
   const titres=[...new Set(fiche.resume.map(v=>v.titre).filter(Boolean))];
   if(titres.length)element('p','À retenir · '+titres.slice(0,4).join(' / ')).className='synthesePDF';
   if(fiche.manque)element('p',fiche.manque+' page(s) sans texte exploitable. Tu peux activer la lecture des scans ci-dessous.').className='oubliPDF';
   for(const passage of fiche.resume){
    const ligne=element('div','');ligne.className='lignePDF';
    const page=element('button','p. '+passage.page,ligne);
    page.onclick=()=>{fen.close();read(item,passage.page)};
    const texte=element('div','',ligne);
    if(passage.titre)element('b',passage.titre,texte);
    element('p',passage.txt,texte);
    if(passage.contexte)element('p',passage.contexte,texte);
    if(passage.complement){
     const aide=element('aside','',texte);
     element('b','Exemple du tuteur',aide);element('p',passage.complement,aide);
    }
   }
   element('h3','Vérifie ta compréhension');
   for(const carte of fiche.cartes.slice(0,3)){
    const d=element('details','');d.className='bilanPDF';
    element('summary',carte.q,d);element('p',carte.r+' · '+carte.source,d);
   }
   opt.open=false;
  }
  async function analyser(debut,fin,scan){
   arreter();
   const job=actif={annule:false};
   sortie.replaceChildren();avance.hidden=false;avance.removeAttribute('value');
   note.textContent='Ouverture du PDF…';el('form button').disabled=true;opt.open=false;
   let lectureScan=false;
   try{
    const tache=await chargerPDF(item.f);
    if(job.annule){tache.destroy().catch(()=>{});return}
    job.tache=tache;
    const doc=await tache.promise;
    if(job.annule)return;
    fin=Math.min(doc.numPages,fin||doc.numPages);
    form.elements.fin.max=form.elements.deb.max=doc.numPages;
    if(debut>fin){note.textContent='Vérifie la plage de pages.';opt.open=true;return}
    avance.max=fin-debut+1;avance.value=0;
    let liste=[],manque=0;
    const parPage=Math.max(1,Math.ceil(2400/avance.max));
    for(let i=debut;i<=fin;i++){
     if(job.annule)return;
     note.textContent='Analyse locale · Page '+i+' sur '+fin;
     const page=await doc.getPage(i);
     try{
      let texte=textePage(await page.getTextContent());
      let donnees=candidats(texte,i);
      if(!(donnees.length&&texte.length>=55)&&scan&&!job.annule){
       lectureScan=true;
       if(!job.worker){
        note.textContent='Préparation de la reconnaissance de texte…';
        job.worker=await ocr();
        if(job.annule){job.worker.terminate();return}
       }
       note.textContent='Lecture du scan · Page '+i+' sur '+fin;
       const scanPage=candidats(await scanner(page,job.worker),i);
       if(scanPage.length)donnees=scanPage;
       lectureScan=false;
      }
      if(!donnees.length)manque++;
      else liste.push(...donnees.slice(0,parPage));
     }finally{page.cleanup()}
     avance.value=i-debut+1;
     if(i%10===0)await new Promise(resolve=>setTimeout(resolve,0));
    }
    if(job.annule)return;
    const fiche={...fabriquer(liste),deb:debut,fin,total:doc.numPages,scan,manque};
    if(!fiche.resume.length||!fiche.cartes.length){
     note.textContent=scan?'Trop peu de phrases lisibles. Essaie un scan plus net ou des pages avec davantage de texte.':'Je ne trouve pas assez de texte. Pour un PDF scanné, active la reconnaissance de texte ci-dessous.';
     opt.open=true;form.elements.ocr.checked=true;
     if(item.fiche)element('button','Revenir à la fiche enregistrée').onclick=()=>montrer(item.fiche);
     return;
    }
    montrer(fiche);
    try{stockage.removeItem('flash6/'+key)}catch{}
    // Mettre à jour l'enregistrement existant, sans déplacer le fichier ni modifier ses favoris.
    update(store=>{
     const requete=store.get(item.id);
     requete.onsuccess=()=>{if(requete.result)store.put({...requete.result,fiche})};
    },()=>{item.fiche=fiche},()=>{note.textContent='Fiche prête. Espace insuffisant pour la conserver après fermeture.'});
   }catch(e){
    if(job.annule)return;
    note.textContent=lectureScan?'Lecture du scan indisponible. Vérifie la connexion au premier usage puis réessaie.':
     e?.name==='PasswordException'?'Ce document est protégé. Importe une copie accessible.':'Impossible de lire ce PDF. Vérifie le fichier ou réduis le nombre de pages.';
    opt.open=true;
   }finally{
    if(actif===job){arreter();avance.hidden=true;el('form button').disabled=false}
   }
  }
  form.onsubmit=e=>{e.preventDefault();analyser(+form.elements.deb.value,+form.elements.fin.value,form.elements.ocr.checked)};
  fen.showModal();
  if(item.fiche)montrer(item.fiche);
  else analyser(1,null,false);
 };

 return Object.assign(etudier,{texte:textePage,ocr,scanner,candidats,fabriquer,sections});
})();
