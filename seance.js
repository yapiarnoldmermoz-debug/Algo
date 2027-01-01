// Une séance réutilise la leçon, ses exemples et les mêmes rappels que les flashcards.
// Seuls les identifiants et les positions validés sont conservés pour ce profil.
const seanceGuidee=(()=>{
 const cle='seance38',txt=orientation.texte;
 const valide=(c,i)=>typeof c==='string'&&Object.hasOwn(BOOK,c)&&Number.isInteger(i)&&!!BOOK[c][i];
 const matieresGuidees=()=>Object.keys(matieres).filter(c=>valide(c,0));
 const etapes=()=>[txt('Notion','Idea'),txt('Exemple','Example'),txt('Mémoire','Recall'),txt('Défi','Challenge')];
 function lire(){
  try{
   const v=JSON.parse(stockage.getItem(cle));
   if(valide(v?.c,v?.i)&&Number.isInteger(v.n)&&v.n>=0&&v.n<4)return v;
  }catch{}
  return null;
 }
 const titre=()=>txt('Séance guidée','Guided study');
 function entree(c,i){
  const v=lire(),suite=v&&(!c||v.c===c&&v.i===i);
  const sous=suite?chapitres[v.c][v.i]+' · '+etapes()[v.n]+' ('+(v.n+1)+'/4)':
   txt('Comprends un exemple, réponds de mémoire et relève un défi.','A worked example, a recall exercise and a challenge with feedback.');
  return `<button type="button" id="seance" aria-haspopup="dialog">
   <svg class="carnet38" width="64" height="64" viewBox="0 0 72 72" fill="none" aria-hidden="true">
    <circle cx="35" cy="38" r="32" fill="var(--pale10)"/>
    <g stroke="#27255e" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4" transform="rotate(-11 33 34)">
     <rect x="13" y="12" rx="5" width="39" height="46" fill="#8678fb"/>
     <rect x="18" y="9" rx="5" width="38" height="45" fill="#fff"/>
     <path d="M15 18h6m-6 9h6m-6 9h6m-6 9h6m8-24h18M29 28h12M29 35h8"/>
     <circle cx="49" cy="48" r="13" fill="#74e6ca"/><path d="m43 48 4 4 8-9" stroke-width="3"/>
    </g>
    <path d="m60 4 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#ffbb45"/>
   </svg>
   <span><strong>${titre()}</strong><small>${esc(sous)}</small></span>
   <b>${suite?txt('Reprendre','Resume'):txt('Commencer','Start')} ${icone('fleche')}</b></button>`;
 }
 function brancher(c,i){
  const b=document.getElementById('seance');
  b.onclick=()=>ouvrir(c,i,b);
 }
 function ouvrir(c,i,b){
  if(document.getElementById('guide38'))return;
  const d=document.createElement('dialog');
  d.id='guide38';d.setAttribute('aria-labelledby','titre38');
  d.innerHTML=`<div class="haut38"><strong>${icone('livre')} ${titre()}</strong><button type="button" aria-label="${txt('Fermer','Close')}">×</button></div>
   <div class="corps38"></div><p class="alerte38" role="status"></p>`;
  document.body.append(d);
  const zone=d.querySelector('.corps38'),voir=s=>zone.querySelector(s);
  const fermer=()=>d.close();
  d.querySelector('button').onclick=fermer;
  d.onclose=()=>{
   d.remove();
   if(!b.isConnected)return;
   const focus=document.activeElement===b;
   b.outerHTML=entree(c,i);brancher(c,i);
   if(focus)document.getElementById('seance').focus({preventScroll:true});
  };
  const recent=lire(),cours=lectureLocale.lire();
  let code=c||recent?.c||(valide(cours?.code,cours?.i)?cours.code:matieresGuidees()[0]);
  let index=i??recent?.i??(code===cours?.code?cours.i:0);
  let n=0,pas=0,champ='',corrige=false,juge='',choix=null,rappelOk=true;
  // La position des étapes est bornée par le nombre de lignes de l’exemple.
  function afficher(html){
   zone.innerHTML=html;
   zone.scrollTop=0;
   if(d.open)voir('h2').focus({preventScroll:true});
  }
  function choisir(){
   afficher(`<h2 id="titre38" tabindex="-1">${txt('Que veux-tu réviser ?','What will you study?')}</h2>
    <p>${txt('Choisis un chapitre du catalogue. Tu avances à ton rythme, sans chrono.','Pick a chapter. Take your time, there is no timer.')}</p>
    <label>${txt('Matière','Subject')}<select id="matiere38">${matieresGuidees().map(k=>'<option value="'+k+'">'+esc(matieres[k])+'</option>').join('')}</select></label>
    <label>${txt('Chapitre','Chapter')}<select id="chapitre38"></select></label>
    <div class="actions38"><button id="nouveau38" hidden>${txt('Recommencer','Restart')}</button><button class="suite38" id="lancer38"></button></div>`);
   const m=voir('#matiere38'),ch=voir('#chapitre38');
   m.value=code;
   function actualiser(){
    const suite=recent&&code===recent.c&&index===recent.i;
    voir('#nouveau38').hidden=!suite;
    voir('#lancer38').textContent=suite?txt('Reprendre','Resume')+' · '+(recent.n+1)+'/4':txt('Commencer','Start')+' →';
   }
   function chap(){
    ch.replaceChildren();
    BOOK[code].forEach((_,j)=>ch.add(new Option((j+1)+'. '+chapitres[code][j],String(j))));
    ch.value=String(index);actualiser();
   }
   m.onchange=()=>{code=m.value;index=0;chap()};
   ch.onchange=()=>{index=+ch.value;actualiser()};
   voir('#lancer38').onclick=()=>lancer(lire());voir('#nouveau38').onclick=()=>lancer(null);
   chap();
  }
  function lancer(v){
   n=0;pas=0;rappelOk=true;champ='';corrige=false;juge='';choix=null;
   if(v&&code===v.c&&index===v.i){
    n=v.n;
    if(Number.isInteger(v.pas)&&v.pas>=0)pas=Math.min(v.pas,lignes().length);
   }
   rendre();
  }
  function lignes(){return DETAIL[code][index][2].split('\n').filter(s=>s.trim())}
  function garder(){
   try{
    if(n===4){
     const v=lire();
     if(v?.c===code&&v.i===index)stockage.removeItem(cle);
    }else stockage.setItem(cle,JSON.stringify({c:code,i:index,n,pas}));
   }catch{d.querySelector('.alerte38').textContent=txt('Impossible de mémoriser la séance sur cet appareil.','Unable to save on this device.')}
  }
  function trame(){
   return `<div class="meta38"><span>${esc(matieres[code])} · ${txt('Chapitre','Chapter')} ${index+1}</span>
    <button id="autre38">${txt('Changer','Change')}</button></div>
    <h2 tabindex="-1" id="titre38">${esc(chapitres[code][index])}</h2>
    <ol>${etapes().map((e,j)=>`<li ${j===n?'aria-current="step"':''} class="${j<n?'fait38':''}"><span>${j<n?'✓':j+1}</span>${e}</li>`).join('')}</ol>`;
  }
  function rendre(){
   garder();
   const f=DETAIL[code][index],l=lignes(),carte=cartesChapitre(code,index)[2];
   const [nom,texte,q,opts,exp]=casConcrets[code][index];
   const titres=etapes();
   let contenu='',suite=titres[n+1],bloque=false;
   if(n===0){
    contenu=`<h3>${txt('L’idée à retenir','The key idea')}</h3><p>${esc(f[0])}</p>
     <details><summary>${txt('Afficher le mémo du cours','Show key points')}</summary><p>${esc(BOOK[code][index])}</p></details>`;
   }else if(n===1){
    contenu=`<h3>${txt('Comment ça marche ?','How does it work?')}</h3><pre>${esc(f[1])}</pre>
     <div class="lignes38" aria-live="polite">${l.slice(0,pas).map((s,j)=>'<p><b>'+(j+1)+'</b>'+esc(s)+'</p>').join('')}</div>
     ${pas===l.length?'<div class="piege38"><strong>'+txt('Piège à éviter','Watch out')+'</strong><p>'+esc(f[3])+'</p></div>':''}`;
    if(pas<l.length)suite=txt('Étape ','Step ')+(pas+1)+'/'+l.length;
   }else if(n===2){
    contenu=`<h3>${txt('À toi de l’expliquer','Explain it yourself')}</h3><label for="essai38">${esc(carte.q)}</label>
     <textarea id="essai38" rows="3" maxlength="1500" placeholder="${txt('Écris ta réponse de mémoire…','Answer from memory…')}" ${corrige?'readonly':''}></textarea>
     ${corrige?`<div class="retour38"><strong>${txt('Compare avec le corrigé','Compare your answer')}</strong><p>${esc(carte.r)}</p></div>
      <div class="auto38"><button id="revoir38">${txt('À revoir demain','Review tomorrow')}</button><button id="compris38">${txt('J’ai compris','Got it')}</button></div>`:
      `<small>${txt('La réponse reste ici et disparaît à la fermeture.','Your answer is discarded on closing.')}</small>`}`;
    if(!corrige)suite=txt('Voir le corrigé','Show answer');
    bloque=!corrige&&!champ.trim()||corrige&&!juge;
   }else if(n===3){
    contenu=`<h3>${esc(nom)}</h3><p>${esc(texte)}</p><strong>${esc(q)}</strong>
     <div class="options38">${mix(opts.map((_,j)=>j)).map(j=>`<button data-rep38="${j}">${esc(opts[j])}</button>`).join('')}</div>
     <div role="status" id="verdict38"></div>`;
    suite=txt('Terminer','Finish');bloque=choix===null;
   }else{
    contenu=`<h3>${txt('Séance terminée !','Session completed!')}</h3>
     <p>${choix===0?txt('Tu as résolu le défi.','You solved the challenge.'):txt('Relis le raisonnement du défi avant de continuer.','Review the challenge before moving on.')}</p>
     <p>${!rappelOk?txt('Tu peux refaire cette séance depuis le chapitre.','Try the session again from your lesson.'):juge==='revoir'||choix!==0?txt('Retrouve les questions à revoir dans « Révision espacée » dès demain.','Find questions to revisit in Spaced review tomorrow.'):txt('Pour renforcer ta mémoire, essaie maintenant un exercice sans le mémo.','Try an exercise without your notes.')}</p>
     <div class="actions38"><button id="fin38">${txt('Fermer','Close')}</button><a class="suite38" href="./?cours=${code}&amp;chapitre=${index+1}&amp;exercice=1">${txt('Faire un exercice','Practice')} →</a></div>`;
   }
   const actions=n<4?`<div class="actions38">
    <button id="retour38">← ${n?txt('Retour','Back'):txt('Chapitres','Chapters')}</button>
    <button id="suite38" class="suite38" ${bloque?'disabled':''}>${suite} →</button></div>`:'';
   afficher(trame()+contenu+actions);
   voir('#autre38').onclick=choisir;
   if(n===4){voir('#fin38').onclick=fermer;return}
   const avant=voir('#retour38'),apres=voir('#suite38');
   avant.onclick=()=>{
    if(n===0)return choisir();
    if(n===1&&pas)pas--;else n--;
    rendre();
   };
   apres.onclick=()=>{
    if(n===1&&pas<l.length)pas++;
    else if(n===2&&!corrige)corrige=true;
    else n++;
    rendre();
    if(n===1&&pas||n===2&&corrige){
     const cible=voir('.piege38,.retour38')||voir('.lignes38 p:last-child');
     cible?.scrollIntoView({block:'nearest'});
    }
   };
   if(n===2){
    const reponse=voir('#essai38');
    reponse.value=champ;
    reponse.oninput=()=>{champ=reponse.value;apres.disabled=!champ.trim()};
    if(!corrige)return;
    const revoir=voir('#revoir38'),ok=voir('#compris38');
    const marquer=val=>{
     if(val==='revoir'&&!juge){
      const sauve=memoire.erreur('cours/'+code+'/'+carte.id,carte.source,carte.q,carte.r);
      if(!sauve)rappelOk=false;
      if(!sauve)d.querySelector('.alerte38').textContent=txt('Rappel non enregistré. Vérifie l’espace disponible.','Could not save this reminder. Check available storage.');
     }
     juge=val;
     revoir.setAttribute('aria-pressed',val==='revoir');ok.setAttribute('aria-pressed',val==='ok');
     if(val){apres.disabled=false;revoir.disabled=ok.disabled=true}
    };
    marquer(juge);
    revoir.onclick=()=>marquer('revoir');ok.onclick=()=>marquer('ok');
   }
   if(n===3){
    const boutons=zone.querySelectorAll('[data-rep38]');
    const repondre=j=>{
     if(choix===null&&j!==0){
      const sauve=memoire.erreur('cas/'+code+'/'+index,nom,texte+'\n'+q,opts[0]+'\n'+exp);
      if(!sauve)rappelOk=false;
      if(!sauve)d.querySelector('.alerte38').textContent=txt('Rappel non enregistré. Vérifie l’espace disponible.','Could not save this reminder. Check available storage.');
     }
     choix=j;
     for(const bouton of boutons){
      const k=+bouton.dataset.rep38;
      bouton.disabled=true;
      if(k===0)bouton.className='juste38';
      else if(k===j)bouton.className='rate38';
     }
     const verdict=voir('#verdict38');
     verdict.className='retour38';
     verdict.innerHTML='<strong>'+esc(j===0?txt('Bravo, bonne réponse !','Well done!'):txt('Bonne réponse — ','Correct answer — ')+opts[0])+'</strong><p>'+esc(exp)+'</p>';
     apres.disabled=false;
     verdict.scrollIntoView({block:'nearest'});
    };
    for(const bouton of boutons)bouton.onclick=()=>repondre(+bouton.dataset.rep38);
    if(choix!==null)repondre(choix);
   }
  }
  if(c)lancer(recent);else choisir();
  d.showModal();
  voir('h2').focus({preventScroll:true});
 }
 return {entree,brancher};
})();
