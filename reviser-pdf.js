// Révisions directement dans le lecteur. Le texte est extrait localement et les sources
// sont des numéros de page du document ouvert. Aucun lien du PDF n'est exécuté.
const revisionLivre=(()=>{
 const cle=ref=>'cartes37/'+ref;
 const serie=ref=>'pdf/'+ref.replace(/^prive\//,'').replace(/^public\//,'guide-')+'/lecteur';
 function effacer(ref){
  try{stockage.removeItem(cle(ref));stockage.removeItem('flash6/'+serie(ref))}catch{}
 }
 const nettoyer=s=>s.replace(/\s+/g,' ').trim();
 const identique=(a,b)=>a.page===b.page&&nettoyer(a.q)===nettoyer(b.q)&&nettoyer(a.r)===nettoyer(b.r);
 function lire(ref,total){
  let donnees;
  try{donnees=JSON.parse(stockage.getItem(cle(ref)))}catch{}
  return Array.isArray(donnees)?donnees.filter(v=>v&&typeof v.id==='string'&&/^[a-z0-9-]{1,80}$/.test(v.id)&&
   Number.isInteger(v.page)&&v.page>0&&v.page<=total&&typeof v.q==='string'&&typeof v.r==='string'&&
   v.q.length<=2000&&v.r.length<=2000&&typeof v.source==='string'):[];
 }
 // Un identifiant par question et corrigé. Refaire une fiche ne mélange pas deux
 // questions placées au même rang dans des sélections de pages différentes.
 async function identifier(c){
  const contenu=new TextEncoder().encode(JSON.stringify([c.page,c.q,c.r]));
  if(!globalThis.crypto?.subtle)return 'tmp-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  const empreinte=await crypto.subtle.digest('SHA-256',contenu);
  return 'f-'+Array.from(new Uint8Array(empreinte,0,16),n=>n.toString(16).padStart(2,'0')).join('');
 }
 function structure(texte,page,livre){
  const sections=etudierPDF.sections(texte);
  if(!sections)return;
  const {titre,notion,vigilance,exercice}=sections;
  const resume={titre,page,txt:nettoyer(sections.texte),vigilance:nettoyer(vigilance)};
  const cartes=[];
  // Correspondances vérifiées dans les neuf guides du site. Jamais déduites du seul nom d'un fichier privé.
  const rappels=notion&&Object.hasOwn(rappelsCartes,livre)&&rappelsCartes[livre][page-1];
  if(rappels){
   for(let j=0;j<4;j+=2)cartes.push({q:rappels[j],r:rappels[j+1],page,source:'Rappel du cours'});
   resume.cours=livre;
  }
  if(exercice){
   const q=nettoyer(exercice[1]),r=nettoyer(exercice[2]);
   if(q&&r&&q.length<=1800&&r.length<=1800)cartes.push({q,r,page,source:'Exercice du PDF'});
  }
  return {resume,cartes};
 }
 async function preparer({item,extraire},pages,scan,job,progression){
  const liste=[],direct=[],cartes=[],sansTexte=[],echecs=[];
  const maximum=Math.max(1,Math.ceil(2400/pages.length));
  for(const [i,n] of pages.entries()){
   if(job.stop)return;
   progression(i,'Page '+n+' · '+(i+1)+' / '+pages.length);
   try{
    await extraire(n,async page=>{
     let texte=etudierPDF.texte(await page.getTextContent());
     if(job.stop)return;
     if(scan&&texte.trim().length<55){
      progression(i,'Lecture du scan · page '+n);
      if(!job.worker){
       const w=await etudierPDF.ocr();
       if(job.stop){w.terminate().catch(()=>{});return}
       job.worker=w;
      }
      const lu=await etudierPDF.scanner(page,job.worker);
      if(lu.trim().length>texte.trim().length)texte=lu;
     }
     if(job.stop)return;
     const guide=pages.length<=50&&structure(texte,n,item.livre);
     if(guide){
      direct.push(guide.resume);cartes.push(...guide.cartes);
      if(guide.resume.cours)return;
     }
     const phrases=etudierPDF.candidats(texte,n);
     if(!phrases.length&&!guide)sansTexte.push(n);
     else liste.push(...phrases.slice(0,maximum));
    });
   }catch{if(!job.stop)echecs.push(n)}
   if(job.stop)return;
   if(i%5===0)await new Promise(resolve=>setTimeout(resolve,0));
  }
  const f=etudierPDF.fabriquer(liste);
  const deja=new Set(direct.map(p=>p.page));
  const resume=[...direct,...f.resume.filter(p=>!deja.has(p.page))].sort((a,b)=>a.page-b.page);
  for(const c of f.cartes)cartes.push({...c,source:'Texte du PDF'});
  cartes.sort((a,b)=>a.page-b.page);
  for(const c of cartes){
   if(job.stop)return;
   c.id=await identifier(c);
  }
  return {resume,cartes,sansTexte,echecs};
 }
 function ouvrir(contexte){
  const {item,ref,numero,total,signets,aller,fenetre}=contexte;
  const marques=[...signets.keys()].filter(n=>n<=total).sort((a,b)=>a-b);
  const d=fenetre('Réviser ce PDF',`
   <div id="atelier37">
    <div class="choix37">
     <button id="fiche37" type="button" aria-pressed="true">Fiche rapide</button>
     <button id="cartes37" type="button" aria-pressed="false">Mes cartes</button>
    </div>
    <div class="defile37">
     <section id="selection37">
      <form id="regles37">
       <button id="reprendre37" type="button" hidden>Reprendre la dernière fiche</button>
       <label for="portee37">Pages à étudier</label>
       <select id="portee37">
        <option value="ici">Page actuelle · ${numero} sur ${total}</option>
        <option value="plage">Choisir plusieurs pages</option>
        <option value="signets" ${marques.length?'':'disabled'}>Mes marque-pages (${marques.length})</option>
       </select>
       <div id="plage37" hidden>
        <label>De la page<input inputmode="numeric" type="number" required min="1" max="${total}" id="debut37" value="${numero}"></label>
        <label>À la page<input inputmode="numeric" type="number" required min="1" max="${total}" id="fin37" value="${Math.min(total,numero+2)}"></label>
       </div>
       <p id="marques37" hidden></p>
       <label class="scan37"><input type="checkbox" id="ocr37"> Lire aussi les scans en français</label>
       <p class="indice37" id="infoScan37" hidden>La première lecture peut télécharger le module français (environ 5 Mo). Vérifie les formules sur le PDF.</p>
       <button type="submit" class="principal37" id="generer37">Créer ma fiche</button>
       <p class="indice37">Résumé et flashcards sur cet appareil. Le PDF et tes notes restent dans ce navigateur.</p>
      </form>
      <div id="travail37" hidden><progress aria-label="Pages traitées"></progress><button id="annuler37">Annuler</button></div>
      <div id="resultat37" hidden></div>
     </section>
     <section id="collection37" hidden>
      <div id="outils37" class="ligne37"><button type="button" id="lire37" class="principal37">Réviser mes cartes</button>
       <button type="button" id="ajout37">+ Nouvelle carte</button></div>
      <form id="edition37" hidden>
       <label>Page source<input type="number" inputmode="numeric" required min="1" max="${total}" id="origine37"></label>
       <label>Question<textarea required id="question37" maxlength="1500" rows="2" placeholder="Que veux-tu retenir ?"></textarea></label>
       <label>Réponse<textarea required id="reponse37" maxlength="2000" rows="3" placeholder="Explique avec tes mots…"></textarea></label>
       <button type="button" id="noteVersCarte37" hidden>Utiliser ma note comme réponse</button>
       <div class="ligne37"><button type="submit" class="principal37">Enregistrer</button><button type="button" id="abandon37">Annuler</button></div>
      </form>
      <p class="indice37">Cartes de ce document, sur ce profil et ce navigateur. « À revoir » programme les rappels à J+1, J+3 et J+7.</p>
      <div id="liste37"></div>
     </section>
    </div>
    <div role="status" id="statut37"></div>
   </div>`);
  if(!d)return;
  const el=nom=>d.querySelector('#'+nom+'37');
  const defile=d.querySelector('.defile37'),regles=el('regles'),resultat=el('resultat'),edition=el('edition');
  const obtenir=()=>lire(ref,total);
  let actif,modification;
  const dire=txt=>el('statut').textContent=txt;
  function ligne(zone,tag,txt,style){
   const b=document.createElement(tag);if(style)b.className=style;
   b.textContent=txt;zone.append(b);return b;
  }
  function bouton(zone,txt,action,style){
   const b=ligne(zone,'button',txt,style);
   b.type='button';b.onclick=action;return b;
  }
  function source(page){if(d.open){d.close();aller(page)}}
  function reviser(cartes){
   if(cartes.length)reviserCartes(item.n,cartes,serie(ref),source);
  }
  function arreter(){
   if(!actif)return;
   actif.stop=true;actif.worker?.terminate().catch(()=>{});actif=null;
   el('travail').hidden=true;
  }
  function modifierPages(){
   arreter();regles.hidden=false;resultat.hidden=true;defile.scrollTop=0;dire('');
  }
  function affichage(){
   const portee=el('portee').value;
   el('plage').hidden=el('debut').disabled=el('fin').disabled=portee!=='plage';
   el('marques').hidden=portee!=='signets';
   el('marques').textContent='Pages '+marques.slice(0,12).join(', ')+(marques.length>12?'…':'');
   el('infoScan').hidden=!el('ocr').checked;
  }
  function selection(){
   if(el('portee').value==='ici')return [numero];
   if(el('portee').value==='signets')return marques;
   const a=+el('debut').value,b=+el('fin').value;
   return a>=1&&b<=total&&a<=b?Array.from({length:b-a+1},(_,k)=>a+k):[];
  }
  function ecrire(cartes){
   try{
    if(!ref)throw Error();
    if(cartes.length)stockage.setItem(cle(ref),JSON.stringify(cartes));else stockage.removeItem(cle(ref));
    compteur();return true;
   }catch{dire('Enregistrement impossible. Vérifie l’espace disponible dans ton navigateur.');return false}
  }
  function compteur(){
   const n=obtenir().length;
   el('cartes').textContent=n?'Mes cartes ('+n+')':'Mes cartes';
  }
  function montrer(fiche,pages){
   regles.hidden=true;resultat.hidden=false;resultat.replaceChildren();defile.scrollTop=0;
   if(fiche.resume.length||fiche.cartes.length){
    contexte.session.fiche={fiche,pages};el('reprendre').hidden=false;
   }
   const {cartes,resume,sansTexte,echecs}=fiche;
   const entete=ligne(resultat,'div','','ligne37');
   ligne(entete,'strong',pages.length===1?'Page '+pages[0]:pages.length+' pages choisies');
   bouton(entete,'Changer les pages',modifierPages,'action37');
   if(cartes.length){
    const commandes=ligne(resultat,'div','','ligne37');
    bouton(commandes,'Réviser les cartes ('+cartes.length+')',()=>reviser(cartes),'principal37');
    const garder=bouton(commandes,'Enregistrer',()=>{
     const liste=obtenir();
     const nouvelles=cartes.filter(c=>!liste.some(v=>v.id===c.id||identique(c,v)));
     if(!ecrire([...liste,...nouvelles]))return;
     garder.textContent='Enregistrées ✓';
     dire(nouvelles.length?nouvelles.length+(nouvelles.length===1?' carte ajoutée.':' cartes ajoutées.'):'Ces cartes sont déjà enregistrées.');
    });
   }
   if(sansTexte.length||echecs.length){
    const info=ligne(resultat,'div','','avertir37');
    if(sansTexte.length)ligne(info,'p','Texte insuffisant aux pages '+sansTexte.slice(0,12).join(', ')+(sansTexte.length>12?'…':'.'));
    if(echecs.length)ligne(info,'p','Lecture impossible aux pages '+echecs.slice(0,12).join(', ')+(echecs.length>12?'…':'.'));
    ligne(info,'p',el('ocr').checked?'Vérifie le module de lecture des scans et la netteté des pages.':'Pour des images, active « Lire aussi les scans » dans le choix des pages.');
   }
   if(!resume.length&&!cartes.length){
    ligne(resultat,'p','Tu peux créer tes propres questions ou utiliser une note de cette page dans Mes cartes.','indice37');
    return;
   }
   if(resume.length)ligne(resultat,'h3','À retenir');
   for(const p of resume){
    const bloc=ligne(resultat,'div','','idee37');
    const titre=ligne(bloc,'div','','ligne37');
    bouton(titre,'Page '+p.page,()=>source(p.page),'page37');
    ligne(titre,'strong',p.titre||'Extrait');
    ligne(bloc,'p',p.txt);
    if(p.contexte)ligne(bloc,'p',p.contexte);
    if(p.vigilance)ligne(bloc,'aside','À surveiller · '+p.vigilance);
    if(p.complement)ligne(bloc,'aside','Exemple du tuteur · '+p.complement);
    if(p.cours){
     const a=ligne(bloc,'a','Ouvrir le chapitre et ses exercices →');
     a.href='./?cours='+encodeURIComponent(p.cours)+'&chapitre='+p.page;
    }
   }
   ligne(resultat,'p','Synthèse des passages retenus. Vérifie les chiffres et les formules en touchant leur numéro de page.','indice37');
  }
  el('reprendre').hidden=!contexte.session.fiche;
  el('reprendre').onclick=()=>{
   const precedent=contexte.session.fiche;
   if(precedent){dire('');montrer(precedent.fiche,precedent.pages)}
  };
  el('portee').onchange=el('ocr').onchange=affichage;
  el('annuler').onclick=modifierPages;
  regles.onsubmit=async e=>{
   e.preventDefault();
   const pages=selection();
   if(!pages.length){dire('Choisis une page de fin supérieure ou égale à la page de début.');return}
   arreter();const job=actif={};
   regles.hidden=true;el('travail').hidden=false;
   const progression=d.querySelector('progress');progression.max=pages.length;progression.value=0;
   try{
    const fiche=await preparer(contexte,pages,el('ocr').checked,job,(i,msg)=>{
     if(!job.stop){progression.value=i;dire(msg)}
    });
    if(job.stop||!d.open)return;
    arreter();dire('');montrer(fiche,pages);
   }catch{
    if(!job.stop){modifierPages();dire('Analyse interrompue. Essaie de sélectionner moins de pages.')}
   }
  };
  function retirerResultat(id){
   const k=serie(ref);
   memoire.oublierCartePDF(k+'/'+id);
   try{
    const notes=JSON.parse(stockage.getItem('flash6/'+k));
    if(notes&&Object.hasOwn(notes,id)){
     delete notes[id];stockage.setItem('flash6/'+k,JSON.stringify(notes));
    }
   }catch{}
  }
  function collection(){
   const cartes=obtenir(),zone=el('liste');
   zone.replaceChildren();el('lire').hidden=!cartes.length;
   if(!cartes.length)ligne(zone,'p','Garde les flashcards d’une fiche ou crée ta première carte.','vide37');
   for(const c of cartes){
    const div=ligne(zone,'div','','idee37');
    const barre=ligne(div,'div','','ligne37');
    bouton(barre,'Page '+c.page,()=>source(c.page),'page37');
    ligne(barre,'span',c.source,'indice37');
    ligne(div,'strong',c.q);
    const details=ligne(div,'details','');
    ligne(details,'summary','Voir la réponse');ligne(details,'p',c.r);
    const actions=ligne(div,'div','','ligne37');
    bouton(actions,'Modifier',()=>ouvrirEdition(c),'action37');
    bouton(actions,'Supprimer',()=>{
     if(!confirm('Supprimer cette carte et son éventuel rappel ?'))return;
     if(!ecrire(obtenir().filter(v=>v.id!==c.id)))return;
     retirerResultat(c.id);collection();dire('Carte supprimée.');
    },'retirer37');
   }
  }
  function notePossible(){
   el('noteVersCarte').hidden=!signets.get(+el('origine').value)?.trim();
   el('noteVersCarte').disabled=(signets.get(+el('origine').value)||'')===el('reponse').value;
  }
  function ouvrirEdition(c){
   modification=c;
   el('origine').value=c?.page||numero;
   el('question').value=c?.q||'';el('reponse').value=c?.r||'';
   el('outils').hidden=el('liste').hidden=true;edition.hidden=false;
   defile.scrollTop=0;dire('');notePossible();el('question').focus({preventScroll:true});
  }
  function nonEnregistre(){
   return !edition.hidden&&(el('question').value!==(modification?.q||'')||el('reponse').value!==(modification?.r||'')||
    +el('origine').value!==(modification?.page||numero));
  }
  const peutFermer=()=>!nonEnregistre()||confirm('Abandonner les modifications de cette carte ?');
  function fermerEdition(){
   edition.hidden=true;el('outils').hidden=el('liste').hidden=false;modification=null;
   defile.scrollTop=0;collection();
  }
  el('lire').onclick=()=>reviser(obtenir());
  el('ajout').onclick=()=>ouvrirEdition();
  el('abandon').onclick=()=>{if(peutFermer()){fermerEdition();dire('')}};
  el('origine').oninput=el('reponse').oninput=notePossible;
  el('noteVersCarte').onclick=()=>{
   const note=signets.get(+el('origine').value);
   if(!note||el('reponse').value.trim()&&!confirm('Remplacer la réponse par ta note ?'))return;
   el('reponse').value=note;notePossible();
  };
  edition.onsubmit=e=>{
   e.preventDefault();
   const q=el('question').value.trim(),r=el('reponse').value.trim(),page=+el('origine').value;
   if(!q||!r){dire('Écris une question et sa réponse.');return}
   const carte={q,r,page,source:'Ma carte',id:modification?.id||'m-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)};
   const liste=obtenir(),i=liste.findIndex(c=>c.id===carte.id);
   if(liste.some(c=>c.id!==carte.id&&identique(c,carte))){dire('Cette carte existe déjà.');return}
   if(modification&&(!liste[i]||!identique(liste[i],modification))){dire('Carte modifiée dans un autre onglet. Copie ton texte avant de rouvrir la liste.');return}
   const change=modification&&!identique(carte,modification);
   // Une version corrigée manuellement ne doit pas partager ses résultats avec la carte extraite.
   if(change&&carte.id.startsWith('f-'))carte.id='m-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
   if(i<0)liste.unshift(carte);else liste[i]=carte;
   if(!ecrire(liste))return;
   if(change)retirerResultat(modification.id);
   fermerEdition();dire('Carte enregistrée pour la page '+page+'.');
  };
  function onglet(perso){
   if(!peutFermer())return;
   if(actif)modifierPages();
   el('selection').hidden=perso;el('collection').hidden=!perso;
   el('fiche').setAttribute('aria-pressed',String(!perso));el('cartes').setAttribute('aria-pressed',String(perso));
   if(!edition.hidden||perso)fermerEdition();
   defile.scrollTop=0;dire('');
  }
  el('fiche').onclick=()=>onglet(false);el('cartes').onclick=()=>onglet(true);
  d.querySelector('.fermer36').onclick=()=>{if(peutFermer())d.close()};
  d.oncancel=e=>{if(!peutFermer())e.preventDefault()};
  d.fin=arreter;compteur();affichage();
 }
 return {ouvrir,effacer};
})();
