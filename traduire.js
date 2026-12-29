// Bergamot s’exécute dans un worker local. Les seuls téléchargements extérieurs sont
// les modèles publics nommés dans le registre, avec contrôle d’intégrité du navigateur.
function detecterLangue(texte){
 const indices={
  fr:'une le les aux des pour nous vous dans sur de est peut être un que qui du ces au ou elle en avec par sont et cette ainsi il ses plus ce son',
  en:'a an the of to is are for in and it by there not as we with can this will or you be have that which on was into using from these each',
  es:'una es el los las para nosotros por en del y sus se que un puede más entre también ejemplo con al como son cuando lo este todos',
  pt:'uma não para por nós dos das como os as com de que o um pode está mais são também na ao ou pelo esta exemplo onde quando',
  it:'una il per nel del gli che si nella dei come delle può sono anche non un da di con più questo della al fra esempio quando',
  de:'die der und zu ein einem durch auf im den mit von dem das ist sie einer in als werden wir für kann eine sich oder nicht sind auch wird'
 };
 const mots=texte.toLowerCase().match(/\p{L}+/gu)||[];
 return Object.entries(indices).map(([k,v])=>{
  const d=new Set(v.split(' '));return [k,mots.filter(m=>d.has(m)).length];
 }).sort((a,b)=>b[1]-a[1])[0][0];
}
let traducteur;
async function traduireTexte(texte,from,to){
 if(from===to)return texte;
 if(!traducteur){
  const {BatchTranslator,TranslatorBacking}=await import('./langues/translator.js');
  class Modeles extends TranslatorBacking{
   async fetch(url,hash,options){
    if(new URL(url).origin!=='https://bergamot.s3.amazonaws.com'||!hash)throw Error('Modèle inconnu');
    let cache;
    try{
     cache=await caches.open('modeles-algo-1');
     const rep=await cache.match(url);
     if(rep){
      const data=await rep.arrayBuffer();
      const somme=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('');
      if(somme===hash)return data;
      await cache.delete(url);
     }
    }catch{}
    const contenu=await super.fetch(url,hash,options);
    if(cache)try{await cache.put(url,new Response(contenu.slice(0)))}catch{}
    return contenu;
   }
  }
  const options={registryUrl:'langues/modeles.json',workers:1,downloadTimeout:100000};
  traducteur=new BatchTranslator(options,new Modeles(options));
 }
 const sections=[];
 for(const paragraphe of texte.split(/\n\s*\n/)){
  let reste=paragraphe.trim();
  while(reste.length>1000){
   let k=reste.lastIndexOf(' ',1000);if(k<500)k=1000;
   sections.push(reste.slice(0,k));reste=reste.slice(k).trim();
  }
  if(reste)sections.push(reste);
 }
 const resultats=[];
 for(const text of sections){
  const rep=await traducteur.translate({text,from,to,html:false});
  resultats.push(rep.target.text);
 }
 return resultats.join('\n\n');
}
function traductionPDF(doc,numero,aller){
 if(document.getElementById('lectureTrad'))return;
 const d=document.createElement('dialog');d.id='lectureTrad';
 d.innerHTML=`<div class="entete-cartes"><div><span>Lecture bilingue</span><h2>Traduction du PDF</h2></div><button class="fermer-cartes" aria-label="Retour au PDF">×</button></div>
 <div class="trad-corps"><div class="langues"><label>Du texte en<select id="depTrad"><option value="">Détection automatique</option></select></label>
 <label>Vers<select id="finTrad"></select></label></div>
 <small>Traduction locale du texte. Le premier téléchargement des langues demande environ 15 à 45 Mo. Les formules et la mise en page peuvent changer.</small>
 <div class="commandesTrad"><button id="precTrad">←</button><b></b><button id="suivTrad">→</button><button id="originalTrad">Original</button></div>
 <p role="status" id="statutTrad"></p><div id="texteTrad" translate="no"></div>
 <button id="scanTrad" hidden>Lire le scan en français</button>
 <div class="commandesTrad"><button id="toutTrad">Traduire tout le texte</button><button id="imprTrad" hidden>Imprimer / PDF</button></div></div>`;
 document.body.append(d);
 const el=s=>d.querySelector(s),src=el('#depTrad'),dest=el('#finTrad'),info=el('#statutTrad'),sortie=el('#texteTrad');
 const bouton=el('#toutTrad');
 let n=numero,jeton=0,worker,complet=false;
 for(const [k,v] of Object.entries(languesPDF)){src.add(new Option(v,k));dest.add(new Option(v,k))}
 dest.value=optionsAlgo.pdf||'fr';
 function fermer(){jeton++;worker?.terminate().catch(()=>{});d.remove();if(!document.getElementById('v').hidden)aller(n)}
 d.onclose=fermer;el('.fermer-cartes').onclick=el('#originalTrad').onclick=()=>d.close();
 async function afficher(tout=false,scan=false){
  const id=++jeton;
  complet=tout;
  el('.commandesTrad b').textContent='Page '+n+' / '+doc.numPages;
  el('#precTrad').disabled=n<=1;el('#suivTrad').disabled=n>=doc.numPages;
  el('#scanTrad').hidden=el('#imprTrad').hidden=true;
  bouton.textContent=tout?'Arrêter':'Traduire tout le texte';sortie.replaceChildren();
  const valide=()=>d.open&&jeton===id;
  let minuteur;
  try{
   let manquantes=0;
   for(let i=tout?1:n;i<=(tout?doc.numPages:n);i++){
    if(!valide())return;
    info.textContent='Lecture de la page '+i+'…';
    const page=await doc.getPage(i);
    let texte=etudierPDF.texte(await page.getTextContent());
    if(!valide())return;
    if(scan){
     info.textContent='Reconnaissance du texte en français…';
     worker=worker||await etudierPDF.ocr();
     if(!valide()){worker.terminate();return}
     texte=await etudierPDF.scanner(page,worker);
    }
    const from=src.value||detecterLangue(texte),to=dest.value;
    let resultat;
    if((texte.match(/\p{L}/gu)||[]).length<4){
     resultat='Aucun texte sélectionnable sur cette page.';manquantes++;el('#scanTrad').hidden=tout;
    }else{
     info.textContent='Page '+i+' · '+languesPDF[from]+' → '+languesPDF[to]+' · Préparation…';
     const blocs=texte.replace(/([.?!])\n/g,'$1\n\n').replace(/([^\n])\n(?!\n)/g,'$1 ');
     resultat=await Promise.race([traduireTexte(blocs,from,to),new Promise((_,rej)=>{minuteur=setTimeout(()=>rej(Error('délai')),130000)})]);clearTimeout(minuteur);
    }
    if(!valide())return;
    const section=document.createElement('section');section.lang=to;
    const titre=document.createElement('h3');titre.textContent='Page '+i+' · '+languesPDF[from]+' → '+languesPDF[to];
    const p=document.createElement('p');p.textContent=resultat;section.append(titre,p);sortie.append(section);
    if(tout&&Math.abs(n-i)>1)page.cleanup();
   }
   info.textContent=manquantes?manquantes+' page(s) sans texte exploitable.':tout?'Traduction terminée.':'Compare avec l’original pour vérifier les termes techniques.';
   el('#imprTrad').hidden=!sortie.children.length;
  }catch{
   if(valide())info.textContent='Traduction indisponible. Vérifie le réseau pour charger les langues, puis réessaie ou reviens à l’original.';
  }finally{
   clearTimeout(minuteur);
   if(valide()){complet=false;bouton.textContent='Traduire tout le texte'}
  }
 }
 src.onchange=dest.onchange=()=>afficher();
 el('#scanTrad').onclick=()=>afficher(false,true);
 el('#precTrad').onclick=()=>{if(n>1){n--;afficher()}};
 el('#suivTrad').onclick=()=>{if(n<doc.numPages){n++;afficher()}};
 bouton.onclick=()=>afficher(!complet);
 el('#imprTrad').onclick=()=>window.print();
 d.showModal();afficher();
}
