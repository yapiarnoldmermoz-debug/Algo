// Métadonnées locales séparées du fichier et du catalogue. Aucun extrait de recherche n'est enregistré.
const outilsPDF=(()=>{
 const identifiant=item=>{
  if(Number.isSafeInteger(item.id)&&item.id>0)return 'prive/'+item.id;
  if(typeof item.livre==='string'&&/^[a-z0-9-]+$/.test(item.livre))return 'public/'+item.livre;
 };
 function lire(cle,defaut){
  try{return JSON.parse(stockage.getItem(cle))??defaut}catch{return defaut}
 }
 function ecrire(cle,valeur){
  try{
   if(valeur==null)stockage.removeItem(cle);
   else stockage.setItem(cle,JSON.stringify(valeur));
   return true;
  }catch{return false}
 }
 const derniere=ref=>{
  const n=lire('page36/'+ref,1);
  return Number.isSafeInteger(n)&&n>0?n:1;
 };
 function signets(ref){
  const notes=lire('signets36/'+ref,{});
  const valides=new Map();
  if(notes&&typeof notes==='object'&&!Array.isArray(notes)){
   for(const [page,texte] of Object.entries(notes)){
    if(/^[1-9]\d{0,6}$/.test(page)&&typeof texte==='string')valides.set(+page,texte.slice(0,1500));
   }
  }
  return valides;
 }
 function oublier(item){
  const ref=identifiant(item);
  if(ref){ecrire('page36/'+ref,null);ecrire('signets36/'+ref,null);revisionLivre.effacer(ref)}
 }
 function indication(zone,item){
  const ref=identifiant(item);
  if(!ref)return;
  const badge=document.createElement('span');
  badge.dataset.lecture=ref;badge.className='reprendre36';
  zone.append(badge);afficher(badge,derniere(ref));
 }
 function afficher(badge,n){
  badge.hidden=n<=1;
  badge.textContent=n>1?'Reprendre p. '+n:'';
 }
 function creer({doc,item,position,aller,actives,blocs}){
  const ref=identifiant(item),total=doc.numPages;
  let courante=0,attente,ferme=false,selection,dialogue;
  const signet=$('signetsPDF'),recherche=$('chercherPDF'),lecture=$('textePDF');
  const enregistrer=()=>{
   clearTimeout(attente);
   if(!ref||!courante)return;
   if(!ecrire('page36/'+ref,courante>1?courante:null))return;
   for(const badge of document.querySelectorAll('[data-lecture]')){
    if(badge.dataset.lecture===ref)afficher(badge,courante);
   }
  };
  const changement=()=>{if(document.hidden)enregistrer()};
  window.addEventListener('pagehide',enregistrer);
  document.addEventListener('visibilitychange',changement);
  function marque(){
   const actif=signets(ref).has(courante);
   signet.classList.toggle('marque36',actif);
   signet.title=actif?'Page marquée · Afficher les notes':'Marque-pages et notes';
  }
  function suivre(n){
   if(courante===n)return;
   courante=n;
   marque();clearTimeout(attente);
   attente=setTimeout(enregistrer,220);
  }
  function fenetre(titre,contenu){
   if(ferme||document.querySelector('dialog[open]'))return;
   const d=document.createElement('dialog');
   d.id='lecture36';d.setAttribute('aria-labelledby','titreLecture36');
   d.innerHTML='<div class="entete36"><h2 id="titreLecture36"></h2><button type="button" aria-label="Fermer" class="fermer36">×</button></div>'+contenu;
   d.querySelector('h2').textContent=titre;
   d.querySelector('.fermer36').onclick=()=>d.close();
   d.onclose=()=>{d.fin?.();d.remove();if(dialogue===d)dialogue=null};
   document.body.append(d);dialogue=d;d.showModal();return d;
  }
  function notes(){
   const n=position();
   const d=fenetre('Marque-pages et notes',`
    <div class="corps36">
     <label for="note36">Page ${n} sur ${total}</label>
     <textarea id="note36" rows="3" maxlength="1500" placeholder="Une idée à retenir, une question… (facultatif)"></textarea>
     <div class="rang36"><button class="principal36" id="enregistrer36"></button><button id="export36">Exporter .txt</button></div>
     <p class="aide36" id="etatNote36" role="status">Sur ce navigateur et ce profil uniquement. Le PDF original reste intact.</p>
     <h3>Pages enregistrées</h3><div id="signets36"></div>
    </div>`);
   if(!d)return;
   const note=$('note36'),etat=$('etatNote36'),zone=$('signets36'),sauver=$('enregistrer36');
   let initial=signets(ref).get(n)||'';
   note.value=initial;
   function changer(liste){
    if(!ref||!ecrire('signets36/'+ref,liste.size?Object.fromEntries(liste):null)){
     etat.textContent='Enregistrement impossible. Copie ta note et vérifie le stockage du navigateur.';return false;
    }
    marque();remplir();return true;
   }
   const ordonner=()=>[...signets(ref)].filter(([page])=>page<=total).sort(([a],[b])=>a-b);
   function remplir(){
    zone.replaceChildren();
    const liste=ordonner();
    sauver.textContent=signets(ref).has(n)?'Mettre à jour':'Marquer cette page';
    $('export36').hidden=!liste.length;
    if(!liste.length)zone.textContent='Aucun marque-page dans ce document.';
    for(const [page,t] of liste){
     const ligne=document.createElement('div');ligne.className='rang36';
     const b=document.createElement('button');b.className='resultat36';
     const titre=document.createElement('strong');titre.textContent='Page '+page;
     b.append(titre,document.createTextNode(t||'Page marquée'));
     b.onclick=()=>{if(peutFermer()){d.close();aller(page)}};
     const retrait=document.createElement('button');
     retrait.className='retirer36';retrait.innerHTML=icon('del');
     retrait.title='Retirer le marque-page et la note de la page '+page;
     retrait.setAttribute('aria-label',retrait.title);
     retrait.onclick=()=>{
      if(!confirm(retrait.title+' ?'))return;
      const liste=signets(ref);liste.delete(page);
      if(!changer(liste))return;
      if(page===n)initial=note.value='';
      etat.textContent='Marque-page retiré.';
     };
     ligne.append(b,retrait);zone.append(ligne);
    }
   }
   function peutFermer(){
    return initial===note.value||confirm('Fermer sans enregistrer les modifications de ta note ?');
   }
   d.oncancel=e=>{if(!peutFermer())e.preventDefault()};
   d.querySelector('.fermer36').onclick=()=>{if(peutFermer())d.close()};
   sauver.onclick=()=>{
    const liste=signets(ref);liste.set(n,note.value);
    if(!changer(liste))return;
    initial=note.value;etat.textContent='Page '+n+' enregistrée sur cet appareil.';
   };
   $('export36').onclick=()=>{
    const texte=[item.n,...ordonner().map(([p,t])=>'Page '+p+(t?'\n'+t:''))].join('\n\n');
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([texte],{type:'text/plain;charset=utf-8'}));
    a.download='AlgoEntraine-marque-pages.txt';a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),5000);
   };
   remplir();
  }
  // Extraction à la demande. Conserver uniquement les pages en cours de rendu dans le lecteur.
  async function extraire(n,operation){
   const page=await doc.getPage(n);
   try{return await operation(page)}
   finally{if(!actives.has(blocs[n-1]))page.cleanup()}
  }
  // Recomposer les paragraphes à partir de la position et de la police des lignes
  // sans modifier les textes des extraits sources ni les lignes de code.
  function replier(contenu){
   const lignes=[];
   let ligne;
   for(const i of contenu.items){
    if(typeof i.str!=='string'||!i.str.trim())continue;
    const y=i.transform[5],h=Math.max(1,i.height||Math.abs(i.transform[3]));
    if(!ligne||ligne.fin||Math.abs(ligne.y-y)>Math.max(4,h*.72)){
     ligne={y,h,texte:'',police:i.fontName,mono:/mono/i.test(contenu.styles[i.fontName]?.fontFamily)};
     lignes.push(ligne);
    }
    const ecart=i.transform[4]-ligne.droite;
    if(ligne.texte&&(ecart>h*.08||/^\s/.test(i.str)||ligne.espace))ligne.texte+=' ';
    ligne.texte+=i.str.trim();
    ligne.espace=/\s$/.test(i.str);
    ligne.droite=i.transform[4]+i.width;
    ligne.fin=i.hasEOL;
   }
   const tailles=lignes.map(l=>l.h).sort((a,b)=>a-b);
   const base=tailles[Math.floor(tailles.length/2)]||12;
   const rendu=document.createDocumentFragment();
   let bloc,precedente;
   for(const l of lignes){
    const contenu=l.texte.trim();
    const continu=precedente&&l.police===precedente.police&&Math.abs(l.h-precedente.h)<1&&
     precedente.y-l.y>0&&precedente.y-l.y<l.h*1.65;
    const tag=l.mono?'pre':l.h>base*1.25?'h3':/^(0\d\s+.{2,60}|Exemple|Corrigé|Point de vigilance)$/.test(contenu)?'h4':'p';
    if(!bloc||!continu||bloc.localName!==tag||tag==='h4'){
     bloc=document.createElement(tag);rendu.append(bloc);
    }else{
     const phrase=precedente.texte.length>50&&!/[.?!:;]$/.test(precedente.texte)&&!/^([•▪–]|\d+[.)])/.test(contenu);
     bloc.append(phrase&&!l.mono?' ':'\n');
    }
    bloc.append(contenu);
    precedente=l;
   }
   return rendu;
  }
  function texte(){
   const d=fenetre('Lecture en gros caractères',`
    <div class="rang36 reglage36">
     <button id="petit36" aria-label="Réduire les caractères">A−</button>
     <button id="grand36" aria-label="Agrandir les caractères">A+</button>
     <button id="copie36">Voir l’original</button>
    </div>
    <div class="corps36" id="feuille36" tabindex="0" role="region" aria-label="Texte extrait">
     <p class="aide36" id="avis36">Les formules, les tableaux et les schémas sont à vérifier sur l’original.</p>
     <article id="passage36" dir="auto"></article>
     <button id="ocr36" class="principal36" hidden>Lire ce scan en français</button>
    </div>
    <div class="rang36 pied36"><button id="avant36" aria-label="Page précédente">←</button>
     <strong role="status" id="numero36"></strong><button id="apres36" aria-label="Page suivante">→</button></div>`);
   if(!d)return;
   const passage=$('passage36'),ocr=$('ocr36'),avis=$('avis36'),info=avis.textContent;
   let taille=Number(lire('tailleTexte36',20)),jeton=0,worker;
   function police(k){
    taille=Math.min(32,Math.max(16,k||20));passage.style.fontSize=taille+'px';
    $('petit36').disabled=taille<=16;$('grand36').disabled=taille>=32;
   }
   function ajuster(delta){police(taille+delta);ecrire('tailleTexte36',taille)}
   $('petit36').onclick=()=>ajuster(-2);$('grand36').onclick=()=>ajuster(2);police(taille);
   const arreter=()=>{jeton++;worker?.terminate().catch(()=>{});worker=null};
   async function montrer(n,scanner=false){
    arreter();const t=jeton;
    $('avant36').disabled=n===1;$('apres36').disabled=n===total;
    $('numero36').textContent='Page '+n+' sur '+total;
    $('feuille36').scrollTop=0;avis.textContent=info;
    ocr.hidden=true;passage.textContent=scanner?'Reconnaissance en cours…':'Lecture…';
    try{
     if(scanner){
      const w=await etudierPDF.ocr();
      if(t!==jeton||!d.open){w.terminate().catch(()=>{});return}
      worker=w;
     }
     const contenu=await extraire(n,async page=>scanner?etudierPDF.scanner(page,worker):
       replier(await page.getTextContent()));
     if(t!==jeton||!d.open)return;
     const lisible=(scanner?contenu:contenu.textContent).trim();
     passage.replaceChildren(lisible?contenu:'Aucun texte lisible sur cette page.');
     ocr.hidden=!!lisible;
     if(scanner)avis.textContent='Reconnaissance automatique du scan. Vérifie les mots et les nombres sur l’original.';
     else if(!ocr.hidden)avis.textContent='La lecture de cette image s’effectue ici. Le premier usage nécessite le module de reconnaissance en français.';
    }catch{
     if(t!==jeton||!d.open)return;
     passage.textContent=scanner?'Lecture du scan indisponible. Vérifie le téléchargement du module dans Hors connexion.':'Texte indisponible. Consulte la page originale.';
     ocr.hidden=false;
    }finally{if(t===jeton)arreter()}
   }
   const changer=delta=>{aller(position()+delta);montrer(position())};
   $('avant36').onclick=()=>changer(-1);$('apres36').onclick=()=>changer(1);
   $('copie36').onclick=()=>d.close();
   ocr.onclick=()=>montrer(position(),true);d.fin=arreter;montrer(position());
  }
  // La recherche ne conserve que les extraits des résultats. Les coordonnées sont
  // celles de la ligne trouvée, converties dans le repère de la page rendue par PDF.js.
  let mot='',resultats=[],examinees=0,vides=0,erreurs=0;
  const normaliser=s=>norm(s.normalize('NFKC')).replace(/\s+/g,' ');
  function correspondance(page,items,n,terme){
   let texte='';
   const fragments=[];
   for(const i of items){
    if(!i.str?.trim())continue;
    const morceau=i.str.normalize('NFKC').replace(/\s+/g,' ').trim();
    if(texte&&!texte.endsWith(' '))texte+=' ';
    fragments.push({debut:texte.length,fin:texte.length+morceau.length,i});
    texte+=morceau;
   }
   if(!texte){vides++;return}
   const indice=normaliser(texte).indexOf(terme);
   if(indice<0)return;
   const v=page.getViewport({scale:1});
   const zones=[];
   for(const {debut,fin,i} of fragments){
    if(debut>=indice+terme.length)break;
    if(fin<=indice)continue;
    const [, , , ,x,y]=i.transform;
    const h=Math.max(2,i.height);
    const [x1,y1,x2,y2]=v.convertToViewportRectangle([x,y-h*.23,x+i.width,y+h*.95]);
    zones.push([Math.min(x1,x2)/v.width,Math.min(y1,y2)/v.height,Math.abs(x2-x1)/v.width,Math.abs(y2-y1)/v.height]);
   }
   resultats.push({n,zones,avant:(indice>50?'…':'')+texte.slice(Math.max(0,indice-50),indice),
    trouve:texte.slice(indice,indice+terme.length),apres:texte.slice(indice+terme.length,indice+terme.length+90)+(texte.length>indice+terme.length+90?'…':'')});
  }
  function surligner(bloc){
   bloc.querySelectorAll('.repere36').forEach(el=>el.remove());
   if(!selection||+bloc.dataset.n!==selection.n)return;
   for(const [x,y,w,h] of selection.zones){
    const repere=document.createElement('span');
    repere.className='repere36';repere.setAttribute('aria-hidden','true');
    Object.assign(repere.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'});
    bloc.append(repere);
   }
  }
  function chercher(){
   const d=fenetre('Rechercher dans le PDF',`
    <form id="form36" role="search" class="rang36">
     <input id="requete36" type="search" placeholder="Un mot ou une expression…" maxlength="80" required autofocus aria-label="Rechercher dans le texte">
     <button class="principal36" type="submit" aria-label="Chercher">${icon('search')}</button>
    </form>
    <p id="compte36" class="aide36" role="status"></p>
    <div id="resultats36" class="corps36"></div>
    <div class="rang36 pied36" id="suite36" hidden><button id="continuer36"></button></div>`);
   if(!d)return;
   const saisie=$('requete36'),compte=$('compte36'),suite=$('suite36'),continuer=$('continuer36'),zone=$('resultats36');
   let jeton=0,travail=false;
   saisie.value=mot;saisie.focus();saisie.select();
   function actualiser(){
    if(!mot){
     compte.textContent='Recherche dans le texte du PDF, sans tenir compte des accents. Les images ne sont pas analysées.';
     return;
    }
    const nb=resultats.length;
    compte.textContent=(nb?nb+(nb>1?' pages trouvées':' page trouvée'):'Aucun résultat')+
     ' · '+examinees+' / '+total+' pages examinées'+(vides?' · '+vides+' sans texte':'')+(erreurs?' · '+erreurs+' illisibles':'');
    suite.hidden=examinees>=total;
    continuer.textContent=travail?'Pause':'Continuer la recherche';
   }
   function ajouter(r){
    const b=document.createElement('button');b.type='button';b.className='resultat36';
    const titre=document.createElement('strong'),match=document.createElement('mark'),texte=document.createElement('span');
    titre.textContent='Page '+r.n;match.textContent=r.trouve;
    texte.append(r.avant,match,r.apres);b.append(titre,texte);
    b.onclick=()=>{
     if(selection)surlignageOff();
     selection=r;d.close();aller(r.n);
     const bloc=blocs[r.n-1];
     if(bloc.querySelector('canvas'))surligner(bloc);
     // Garder le passage visible sur les grandes pages au format portrait.
     const y=r.zones[0]?.[1]||0;
     const libre=innerHeight-$('barrePDF').offsetHeight;
     const decalage=y*bloc.offsetHeight-libre*.3;
     if(decalage>0)scrollBy({top:decalage,behavior:'instant'});
    };
    zone.append(b);
   }
   function pause(){jeton++;travail=false;actualiser()}
   async function chercherSuite(){
    const t=++jeton,terme=normaliser(mot);
    travail=true;actualiser();
    // Une seule extraction en vol, par lots pour éviter de parcourir 500 Mo sans demande.
    const fin=Math.min(total,examinees+50);
    while(examinees<fin&&t===jeton&&d.open){
     const n=examinees+1,avant=resultats.length;
     try{
      await extraire(n,async page=>{
       const contenu=await page.getTextContent();
       if(t===jeton&&d.open)correspondance(page,contenu.items,n,terme);
      });
     }catch{if(t===jeton)erreurs++}
     if(t!==jeton||!d.open)return;
     examinees=n;
     if(resultats.length>avant)ajouter(resultats.at(-1));
     if(n%5===0){actualiser();await new Promise(resolve=>setTimeout(resolve,0))}
    }
    if(t===jeton)pause();
   }
   $('form36').onsubmit=e=>{
    e.preventDefault();
    if(!normaliser(saisie.value))return;
    pause();mot=saisie.value.trim();examinees=vides=erreurs=0;
    resultats=[];zone.replaceChildren();saisie.blur();surlignageOff();chercherSuite();
   };
   continuer.onclick=()=>travail?pause():chercherSuite();
   d.fin=pause;
   resultats.forEach(ajouter);actualiser();
  }
  function surlignageOff(){
   const r=selection;selection=null;
   if(r)surligner(blocs[r.n-1]);
  }
  function touches(e){
   if(e.defaultPrevented||document.querySelector('dialog[open]')||e.target.closest('textarea,input,select,[contenteditable]'))return;
   if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'){e.preventDefault();chercher();return}
   if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
   if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();aller(position()+(e.key==='ArrowRight'?1:-1));
   }
  }
  document.addEventListener('keydown',touches);
  lecture.onclick=texte;signet.onclick=notes;recherche.onclick=chercher;
  // Garder la dernière fiche seulement pendant la lecture de ce fichier.
  const session={};
  $('reviserPDF').onclick=()=>revisionLivre.ouvrir({session,item,ref,total,numero:position(),aller,extraire,fenetre,signets:signets(ref)});
  function fermer(){
   ferme=true;enregistrer();dialogue?.close();
   document.removeEventListener('keydown',touches);
   window.removeEventListener('pagehide',enregistrer);
   document.removeEventListener('visibilitychange',changement);
   $('reviserPDF').onclick=lecture.onclick=signet.onclick=recherche.onclick=null;
  }
  return {derniere:derniere(ref),suivre,surligner,fermer};
 }
 return {creer,oublier,indication};
})();
