// Lecture locale et contrôlée par l’élève. Aucun envoi au chargement d’une image.
function aidePhoto(destinataire){
 if(document.getElementById('lireImage'))return;
 const d=document.createElement('dialog'),binome=typeof destinataire==='function';
 d.id='lireImage';d.setAttribute('aria-labelledby','titreImage');
 d.innerHTML=`<header><h2 id="titreImage">Un exercice en photo</h2><button aria-label="Fermer">×</button></header>
 <p>Cadre uniquement l’énoncé. Évite les visages et les noms. La lecture se fait sur cet appareil.</p>
 <div class="actionsPhoto"><label>Importer une image<input type="file" accept="image/jpeg,image/png,image/webp"></label>
 <label>Prendre une photo<input type="file" accept="image/*" capture="environment"></label></div>
 <small>JPEG, PNG ou WebP · 12 Mo maximum</small>
 <canvas hidden></canvas><p role="status"></p>
 <label>Texte à vérifier et question<textarea rows="5" maxlength="1450" placeholder="Vérifie les nombres et les signes, puis indique ce qui te bloque."></textarea></label>
 <small>Les équations et l’écriture manuscrite sont parfois mal reconnues.</small>
 <button id="utiliserPhoto">${binome?'Préparer pour mon binôme':'Préparer pour mon tuteur'} →</button>
 ${binome?'':'<button id="transmettreTexte">Préparer pour un binôme</button>'}`;
 document.body.append(d);
 const el=s=>d.querySelector(s),texte=el('textarea'),etat=el('[role=status]'),canvas=el('canvas');
 let actif,annule=false,travailler=false;
 const stop=()=>{actif?.terminate().catch(()=>{});actif=null};
 d.onclose=()=>{annule=true;stop();d.remove()};
 el('header button').onclick=()=>d.close();
 async function lire(f){
  if(!f||travailler)return;
  travailler=true;canvas.hidden=true;texte.value='';texte.readOnly=true;
  const entrees=d.querySelectorAll('input[type=file]');entrees.forEach(i=>i.disabled=true);
  etat.textContent='Ouverture de la photo…';
  let timer;
  try{
   if(!['image/jpeg','image/png','image/webp'].includes(f.type)||!f.size||f.size>12582912)throw Error();
   const img=await createImageBitmap(f);
   try{
    if(annule)return;
    const rapport=Math.min(1,1800/Math.max(img.width,img.height));
    canvas.width=Math.max(1,Math.round(img.width*rapport));canvas.height=Math.max(1,Math.round(img.height*rapport));
    const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(img,0,0,canvas.width,canvas.height);canvas.hidden=false;
   }finally{img.close()}
   etat.textContent='Lecture locale du texte… La première fois, le moteur doit être téléchargé.';
   let refuser;
   const echec=new Promise((_,rej)=>{refuser=rej;timer=setTimeout(rej,75000)});
   const lireTexte=async()=>{
    if(!window.Tesseract)await new Promise((resolve,reject)=>{
     const s=document.createElement('script');s.src='ocr/tesseract.min.js';s.onload=resolve;s.onerror=reject;document.head.append(s);
    });
    if(annule||!travailler)return;
    const racine=new URL('ocr/',document.baseURI).href;
    const worker=await Tesseract.createWorker('fra',1,{workerPath:racine+'worker.min.js',workerBlobURL:false,
     corePath:racine+'tesseract-core-lstm.wasm.js',langPath:racine.slice(0,-1),cacheMethod:'none',gzip:true,errorHandler:refuser});
    if(annule||!travailler){worker.terminate().catch(()=>{});return}
    actif=worker;
    return (await worker.recognize(canvas)).data.text.trim();
   };
   const resultat=await Promise.race([lireTexte(),echec]);
   if(annule)return;
   texte.value=resultat.slice(0,1450);
   etat.textContent=!resultat?'Aucun texte reconnu. Recopie la partie utile.':resultat.length>1450?'Seuls les premiers caractères sont repris. Sélectionne un passage court.':'Texte reconnu. Corrige-le avant de continuer.';
  }catch{
   etat.textContent=canvas.hidden?'Image illisible ou format non accepté.':'Lecture automatique indisponible. Tu peux recopier l’énoncé ci-dessous.';
  }finally{
   clearTimeout(timer);stop();travailler=false;texte.readOnly=false;entrees.forEach(i=>i.disabled=false);
  }
 }
 for(const i of d.querySelectorAll('input'))i.onchange=()=>{lire(i.files[0]);i.value=''};
 function soumettre(bin){
  if(travailler){etat.textContent='Attends la fin de la lecture.';return}
  const q=texte.value.trim();
  if(!q&&!(binome&&!canvas.hidden)){texte.focus();etat.textContent='Ajoute une question ou un énoncé.';return}
  if(binome){
   let jpeg=null;
   if(!canvas.hidden){
    const c=document.createElement('canvas'),r=Math.min(1,1120/Math.max(canvas.width,canvas.height));
    c.width=Math.max(1,canvas.width*r);c.height=Math.max(1,canvas.height*r);c.getContext('2d').drawImage(canvas,0,0,c.width,c.height);
    jpeg=c.toDataURL('image/jpeg',.78);
   }
   destinataire(q,jpeg);d.close();return;
  }
  if(bin){
   try{sessionStorage.setItem(stockage.prefix+'brouillonPhoto',q)}catch{etat.textContent='Copie ton texte avant d’ouvrir la communauté.';return}
   location.href='communaute.html#binome';return;
  }
  d.close();
  if(!document.querySelector('#tuteur[open]'))ouvrirTuteur(C,0);
  const zone=document.getElementById('messageTut');
  zone.value='Explique-moi étape par étape.\n'+q;zone.focus();
 }
 el('#utiliserPhoto').onclick=()=>soumettre(false);
 if(!binome)el('#transmettreTexte').onclick=()=>soumettre(true);
 d.showModal();
}
