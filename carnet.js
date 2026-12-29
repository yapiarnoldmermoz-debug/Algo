// Seules les références vérifiées du catalogue peuvent produire un lien de cours.
window.carnetAlgo=(()=>{
 const lien=document.getElementById('navCarnet'),nom='carnet.v1',chrono='minuteur.v1';
 const en=typeof optionsAlgo!=='undefined'&&optionsAlgo.interface==='en',txt=(a,b)=>en?b:a;
 lien.textContent=txt('Mon carnet','Notebook');
 let courant,dialogue;
 function lire(cle){try{return JSON.parse(stockage.getItem(cle))}catch{return null}}
 function entree(code,i){
  if(typeof code!=='string')return;
  const ref=lectureLocale.reference(code,i);
  if(ref)return {code,i,ref,cle:code+':'+i};
 }
 function liste(){
  const brut=lire(nom),resultat=new Map();
  if(Array.isArray(brut))for(const r of brut.slice(0,500)){
   const e=entree(r?.code,r?.i);
   if(e&&typeof r.note==='string')resultat.set(e.cle,{code:e.code,i:e.i,note:r.note.slice(0,5000),favori:r.favori===true});
  }
  return resultat;
 }
 function attacher(zone,code,i){
  courant={zone,...entree(code,i)};
  const outils=zone.querySelector('.outils-titre');
  if(!outils||outils.querySelector('.ouvrir13'))return;
  const b=document.createElement('button');
  b.type='button';b.className='ouvrir13';b.textContent=lien.textContent;
  b.onclick=()=>ouvrir(courant);outils.append(b);
 }
 function ouvrir(selection){
  if(dialogue?.open)return;
  const d=dialogue=document.createElement('dialog');
  d.id='carnet13';d.setAttribute('aria-labelledby','titre13');
  d.innerHTML=`<div class="rang13"><h2 id="titre13">${lien.textContent}</h2><button type="button" id="fermer13" aria-label="${txt('Fermer','Close')}">×</button></div>
  <p class="prive13">${txt('Sur ce navigateur uniquement. Les autres personnes qui utilisent ce profil peuvent lire tes notes.','On this browser only. Others using this profile can see your notes.')}</p>
  <div class="ecriture13" hidden>
    <div class="rang13"><div><small id="matiere13"></small><br><strong id="chapitre13"></strong></div><button type="button" id="favori13"></button></div>
    <textarea id="note13" rows="4" maxlength="5000" aria-label="${txt('Note du chapitre','Chapter notes')}" placeholder="${txt('Ce que je retiens, mes questions…','Key points, questions…')}"></textarea>
    <div class="rang13"><small role="status" id="etat13"></small><a id="lire13">${txt('Lire le cours','Open lesson')} →</a></div>
  </div>
  <div class="tempo13"><label for="temps13">${txt('Minuteur','Timer')}</label>
   <select id="temps13"><option value="5">5 min</option><option value="10">10 min</option><option value="25" selected>25 min</option><option value="45">45 min</option></select>
   <strong id="compteur13" role="timer"></strong>
   <button type="button" id="lancer13"></button><button type="button" id="reset13" aria-label="${txt('Réinitialiser','Reset')}">↺</button></div>
  <div class="rang13"><h3>${txt('Notes et favoris','Notes and bookmarks')}</h3><button type="button" id="export13">${txt('Exporter .txt','Save .txt')}</button></div>
  <input type="search" id="filtrer13" placeholder="${txt('Rechercher dans le carnet','Search notebook')}" aria-label="${txt('Rechercher dans le carnet','Search notebook')}">
  <div id="liste13"></div>`;
  document.body.append(d);
  const q=id=>d.querySelector('#'+id+'13'),zone=d.querySelector('.ecriture13');
  q('fermer').onclick=()=>d.close();
  let fiche,favori=false;
  function afficher(e){
   if(!e)return;
   zone.hidden=false;fiche=e;
   const r=liste().get(e.cle);
   q('matiere').textContent=e.ref[0];q('chapitre').textContent=e.ref[1];
   q('note').value=r?.note||'';q('etat').textContent=txt('Enregistrement automatique','Autosave');
   q('lire').href=e.ref[2];
   q('lire').hidden=courant?.zone.isConnected&&courant.cle===e.cle;
   favori=!!r?.favori;bouton();d.scrollTop=0;
  }
  function bouton(){
   q('favori').textContent=favori?txt('★ Favori','★ Saved'):txt('☆ Favori','☆ Save');
   q('favori').setAttribute('aria-pressed',String(favori));
  }
  function sauver(){
   const {code,i,cle}=fiche,note=q('note').value;
   try{
    const donnees=liste();donnees.delete(cle);
    if(favori||note.trim())donnees.set(cle,{code,i,note,favori});
    if(donnees.size)stockage.setItem(nom,JSON.stringify([...donnees.values()]));
    else stockage.removeItem(nom);
    q('etat').textContent=txt('Enregistré ici','Saved locally');remplir();
   }catch{q('etat').textContent=txt('Échec de sauvegarde. Copie ta note avant de fermer.','Save failed. Copy this note before closing.')}
  }
  q('favori').onclick=()=>{favori=!favori;bouton();sauver()};
  q('note').oninput=sauver;
  const normaliser=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  function remplir(){
   const cont=q('liste'),recherche=normaliser(q('filtrer').value.trim());
   const fiches=[...liste().values()].reverse().sort((a,b)=>Number(b.favori)-Number(a.favori));
   q('export').hidden=q('filtrer').hidden=!fiches.length;
   cont.replaceChildren();
   for(const r of fiches){
    const e=entree(r.code,r.i),titre=e.ref.slice(0,2).join(' · ');
    if(!normaliser(titre+' '+r.note).includes(recherche))continue;
    const b=document.createElement('button'),texte=document.createElement('small');
    b.type='button';b.textContent=(r.favori?'★ ':'')+titre;
    if(r.note){texte.textContent=r.note.slice(0,110);b.append(texte)}
    b.onclick=()=>{afficher(e);q('note').focus({preventScroll:true})};cont.append(b);
   }
   if(!cont.childElementCount)cont.textContent=fiches.length?txt('Aucun résultat.','No results.'):txt('Dans un chapitre, ouvre Mon carnet pour écrire une note ou ajouter un favori.','Open the notebook from a lesson to write a note or add a bookmark.');
  }
  q('filtrer').oninput=remplir;
  q('export').onclick=()=>{
   const lignes=[...liste().values()].map(r=>{
    const [matiere,titre]=entree(r.code,r.i).ref;
    return (r.favori?'★ ':'')+matiere+' · '+titre+'\n'+r.note;
   });
   const a=document.createElement('a');
   a.href=URL.createObjectURL(new Blob([lignes.join('\n\n')],{type:'text/plain;charset=utf-8'}));
   a.download='AlgoEntraine-notes.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  };
  // Une échéance absolue garde l'heure correcte même si l'onglet est suspendu.
  const t=lire(chrono),choix=q('temps');
  if([5,10,25,45].includes(t?.min))choix.value=t.min;
  const duree=()=>60000*Number(choix.value);
  let fin=Number.isFinite(t?.fin)&&t.fin<=Date.now()+duree()?t.fin:0;
  let reste=Number.isFinite(t?.reste)&&t.reste>=0&&t.reste<=duree()?t.reste:duree();
  const garder=()=>{try{stockage.setItem(chrono,JSON.stringify({fin,reste,min:+choix.value}))}catch{}};
  function tic(){
   if(fin){
    reste=Math.max(0,fin-Date.now());
    if(!reste){fin=0;garder()}
   }
   const s=Math.ceil(reste/1000);
   choix.disabled=!!fin;
   q('compteur').textContent=s?String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'):txt('Terminé','Done');
   q('lancer').textContent=fin?'Pause':reste&&reste<duree()?txt('Reprendre','Resume'):txt('Démarrer','Start');
  }
  q('lancer').onclick=()=>{tic();fin=fin?0:Date.now()+(reste||duree());garder();tic()};
  choix.onchange=q('reset').onclick=()=>{fin=0;reste=duree();garder();tic()};
  tic();const horloge=setInterval(tic,500);
  d.onclose=()=>{clearInterval(horloge);d.remove()};
  afficher(selection);remplir();d.showModal();
 }
 lien.onclick=e=>{e.preventDefault();ouvrir(courant?.zone.isConnected?courant:null)};
 document.addEventListener('DOMContentLoaded',()=>{
  const u=new URL(location.href);
  if(u.searchParams.get('outil')==='carnet'){
   u.searchParams.delete('outil');history.replaceState(history.state,'',u);lien.click();
  }
 });
 return {attacher};
})();
