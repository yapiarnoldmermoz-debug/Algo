(()=>{
 const id=k=>document.getElementById(k);
 const lire=(cle,def)=>{try{return JSON.parse(stockage.getItem(cle))||def}catch{return def}};
 const compte=stockage.utilisateur;
 const afficherCursus=()=>{id('cursus').textContent=orientation.lire().map(e=>e.nom).join(' · ')||'Choisis ton niveau sur l’accueil pour adapter les missions.'};
 afficherCursus();addEventListener('pageshow',afficherCursus);
 const profil=lire('profil7',{}),form=id('identite');
 const photoValide=v=>/^data:image\/jpeg;base64,[a-zA-Z0-9+/=]+$/.test(v);
 let photo=photoValide(profil.photo)?profil.photo:'';
 const tenues={...optionsAlgo.tenues},surnoms={...optionsAlgo.nomsGuides};
 const avatar=choix=>{
  id('portrait').src=photo||imagePersonnage(choix,'repos',tenues[choix]);
  for(const btn of form.querySelectorAll('[data-avatar]'))btn.setAttribute('aria-pressed',String(!photo&&btn.dataset.avatar===choix));
 };
 avatar(profil.avatar||optionsAlgo.personnage);
 for(const btn of form.querySelectorAll('[data-avatar]'))btn.onclick=()=>{photo='';avatar(btn.dataset.avatar);id('etatPhoto').textContent='Avatar sélectionné.'};
 form.elements.guide.value=optionsAlgo.personnage;
 function cabine(){
  const nom=form.elements.guide.value;
  id('tenue').value=['azur','rose'].includes(tenues[nom])?tenues[nom]:'classique';
  id('surnom').placeholder=nom==='teo'?'Téo':'Mina';
  id('surnom').value=surnoms[nom]||'';
  id('apercuGuide').src=imagePersonnage(nom,optionsAlgo.animation&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'bonjour':'repos',id('tenue').value);
  for(const btn of form.querySelectorAll('[data-avatar]')){
   const image=imagePersonnage(btn.dataset.avatar,'repos',tenues[btn.dataset.avatar]);
   btn.querySelector('img').src=image;
   if(!photo&&btn.getAttribute('aria-pressed')==='true')id('portrait').src=image;
  }
 }
 for(const radio of form.querySelectorAll('[name=guide]'))radio.onchange=cabine;
 id('tenue').onchange=()=>{tenues[form.elements.guide.value]=id('tenue').value;cabine()};
 id('surnom').oninput=()=>surnoms[form.elements.guide.value]=id('surnom').value;
 cabine();
 for(const k of ['pseudo','classe','objectif'])id(k).value=profil[k]||'';
 if(compte&&!id('pseudo').value)id('pseudo').value=compte.prenom||'';
 id('photo').onchange=async e=>{
  const f=e.target.files[0];if(!f)return;
  e.target.value='';
  try{
   if(!['image/jpeg','image/webp','image/png'].includes(f.type)||f.size>5242880)throw Error();
   const img=await createImageBitmap(f);
   try{
    const c=document.createElement('canvas');c.width=c.height=224;
    const ctx=c.getContext('2d');ctx.fillStyle='#ecebff';ctx.fillRect(0,0,224,224);
    const d=Math.min(img.width,img.height);
    ctx.drawImage(img,(img.width-d)/2,(img.height-d)/2,d,d,0,0,224,224);
    photo=c.toDataURL('image/jpeg',.88);avatar();id('etatPhoto').textContent='Aperçu prêt. Enregistre pour conserver la photo.';
   }finally{img.close()}
  }catch{id('etatPhoto').textContent='Choisis une photo lisible en JPEG, PNG ou WebP de 5 Mo maximum.'}
 };
 form.onsubmit=e=>{
  e.preventDefault();
  const data={photo,avatar:form.querySelector('[aria-pressed=true]')?.dataset.avatar};
  for(const k of ['pseudo','classe','objectif'])data[k]=id(k).value.trim();
  optionsAlgo.personnage=form.elements.guide.value;optionsAlgo.tenues={...tenues};optionsAlgo.nomsGuides={...surnoms};
  try{
   stockage.setItem('profil7',JSON.stringify(data));stockage.setItem('preferences7',JSON.stringify(optionsAlgo));
   id('sauve').textContent='Profil enregistré dans ce navigateur.';window.mina?.('bravo');
  }catch{id('sauve').textContent='Impossible de conserver le profil. Vérifie le stockage du navigateur.'}
 };
 document.getElementById('prefs').addEventListener('close',()=>{
  form.elements.guide.value=optionsAlgo.personnage;cabine();
 });
 const progression=lire('ae',{}),notes=Object.values(progression.best||{});
 const reussies=notes.filter(s=>s>=60).length,seances=(lire('plan7',{}).lignes||[]).filter(e=>e.ok).length;
 const stats=id('statsProfil');
 stats.textContent=(progression.xp||0)+' XP · '+reussies+' épreuve'+(reussies>1?'s':'')+' à 60 % ou plus · '+seances+(seances>1?' séances terminées':' séance terminée');
 const devoirs=Object.entries(lire('bilanDevoirs8',{}));
 if(devoirs.length){
  const liste=document.createElement('ul');
  for(const [nom,bilan] of devoirs){
   const ligne=document.createElement('li');
   ligne.textContent=nom+' · '+bilan.nombre+(bilan.nombre>1?' devoirs':' devoir')+(Number.isInteger(bilan.qcm)?' · Dernier QCM '+bilan.qcm+'/20':'');
   liste.append(ligne);
  }
  stats.append(liste);
 }
 // Identifiant OAuth public « Application Web ». Ne jamais mettre de secret dans ce site.
 const clientGoogle='';
 id('compte').textContent=compte?'Compte Google · '+compte.email:'Mode invité · Accès libre aux cours et aux outils.';
 id('invite').onclick=()=>{
  try{sessionStorage.removeItem('algo.session')}catch{}
  location.replace('./');
 };
 if(compte){
  id('modeCompte').textContent='Google · '+compte.prenom;
  id('google').hidden=true;id('invite').textContent='Se déconnecter et passer en invité';
 }else if(!clientGoogle){
  id('google').disabled=true;id('statut').textContent='Connexion Google non activée. Tu peux utiliser le profil invité.';
 }else{
  id('google').onclick=()=>{
   const b=id('google');b.disabled=true;
   const erreur=()=>{b.disabled=false;id('statut').textContent='Connexion non terminée. Tu peux réessayer.'};
   const lancer=()=>{
    const client=google.accounts.oauth2.initTokenClient({
     client_id:clientGoogle,scope:'openid email profile',include_granted_scopes:false,error_callback:erreur,
     callback:async reponse=>{
      try{
       if(reponse.error||!reponse.access_token)throw Error();
       const r=await fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+reponse.access_token},cache:'no-store',credentials:'omit',redirect:'error'});
       if(!r.ok)throw Error();
       const u=await r.json();
       if(!u.email_verified||!/^\d{8,40}$/.test(u.sub))throw Error();
       sessionStorage.setItem('algo.session',JSON.stringify({id:u.sub,email:u.email,prenom:u.given_name||'',fin:Date.now()+Math.min(3600,Number(reponse.expires_in)||3600)*1000}));
       location.replace('profil.html');
      }catch{erreur()}
     }
    });
    client.requestAccessToken({prompt:'select_account'});
   };
   if(window.google?.accounts?.oauth2)return lancer();
   const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.onerror=erreur;
   script.onload=()=>{b.disabled=false;id('statut').textContent='Google est prêt. Sélectionne à nouveau le bouton pour ouvrir la connexion.'};
   document.head.append(script);
  };
 }
 const domaines=['Algorithmique','Python','Linux','Développement web','Anglais','IA','Probabilités','Algèbre','Hygiène numérique'];
 const parcours=[
  ['Tracer une permutation sur papier','Comparer Pour et TantQue de mémoire','Écrire une boucle qui cherche le maximum','Vérifier les bornes avec une seule valeur','Résoudre un tri sans consulter le cours'],
  ['Expliquer les types renvoyés par input et int','Reconstituer une boucle for avec range','Coder une fonction qui calcule la moyenne','Vérifier le résultat avec une liste vide','Écrire un compteur de mots sans modèle'],
  ['Dessiner une arborescence et expliquer trois chemins','Décrire ls, cd, pwd et grep sans notes','Combiner un filtre et un comptage par tube','Relire les guillemets et les chemins du script','Écrire une boucle Bash sur les arguments'],
  ['Dessiner la structure HTML d’un formulaire','Retrouver les deux axes de Flexbox','Coder un bouton qui modifie le texte au clic','Tester le formulaire au clavier et corriger les labels','Construire une fiche responsive sans modèle'],
  ['Noter cinq mots informatiques avec une phrase chacun','Retrouver les cinq mots et les prononcer','Résumer un paragraphe technique en anglais','Corriger les verbes et préparer deux flashcards','Expliquer ton dernier programme à voix haute'],
  ['Distinguer classification et régression sur deux cas','Comparer BFS et DFS sans notes','Calculer la précision sur une matrice de confusion','Rechercher une fuite de données dans un exemple','Expliquer comment évaluer un modèle sur de nouvelles données'],
  ['Représenter deux événements sur un diagramme','Retrouver la formule des probabilités conditionnelles','Résoudre un arbre de probabilités à deux niveaux','Vérifier les dénominateurs et la somme des branches','Refaire un exercice de Bayes sans notes'],
  ['Justifier les dimensions d’un produit de matrices','Retrouver la formule du déterminant en dimension 2','Résoudre un système à deux inconnues','Vérifier les solutions par substitution','Justifier si deux vecteurs forment une base'],
  ['Relever trois signes de hameçonnage sur un exemple fictif','Expliquer les deux facteurs de connexion de mémoire','Proposer un plan de sauvegarde pour tes cours','Revoir les permissions dans une étude de cas','Décrire la conduite à tenir après un message suspect']
 ];
 const normal=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const termes=()=>[...new Map(id('matPlan').value.split(/[,;\n]/).map(s=>s.trim()).filter(Boolean).map(s=>[normal(s),s])).values()];
 for(const m of domaines){
  const b=document.createElement('button');b.type='button';b.textContent='+ '+m;
  b.onclick=()=>{const l=termes();if(!l.some(v=>normal(v)===normal(m)))l.push(m);id('matPlan').value=l.join(', ')};
  document.querySelector('.choix-matieres').append(b);
 }
 let plan=lire('plan7',null);
 id('depart').value=jourISO(new Date());
 const noms=['temps','nbJours','matPlan','heure','depart','priorite'];
 if(plan?.config)for(const n of noms)id(n).value=plan.config[n];
 const sauver=()=>{try{stockage.setItem('plan7',JSON.stringify(plan))}catch{id('messagePlan').textContent="Le planning n’a pas pu être sauvegardé."}};
 function montrer(){
  if(!plan)return;
  id('creation').open=false;id('tableauPlan').hidden=false;
  const tab=id('seances');tab.innerHTML='<div class="ligne-plan titre-plan"><b>Jour</b><b>Heure</b><b>Matière et activité</b><b>Fait</b></div>';
  const score=()=>{
   const n=plan.lignes.filter(l=>l.ok).length;
   id('avancePlan').max=plan.lignes.length;id('avancePlan').value=n;
   id('bilanPlan').textContent=n+' / '+plan.lignes.length+' séances terminées';
  };score();
  plan.lignes.forEach((l,i)=>{
   const row=document.createElement('label');row.className='ligne-plan';row.style.setProperty('--i',Math.min(10,i));
   const date=new Date(l.j+'T12:00:00');
   row.innerHTML='<strong></strong><time></time><div><b></b><small></small></div><input type="checkbox">';
   row.querySelector('strong').textContent=date.toLocaleDateString(optionsAlgo.interface==='en'?'en-GB':'fr-FR',{weekday:'short',day:'numeric',month:'short'});
   row.querySelector('time').textContent=l.h;row.querySelector('b').textContent=l.m;row.querySelector('small').textContent=l.d;
   const coche=row.querySelector('input');coche.checked=l.ok;coche.onchange=()=>{l.ok=coche.checked;score();sauver();if(l.ok)window.mina?.('bravo')};
   tab.append(row);
  });
 }
 const hh=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
 id('configPlan').onsubmit=e=>{
  e.preventDefault();
  const sujets=termes(),nb=+id('nbJours').value,duree=+id('temps').value,blocs=duree/30;
  const [h,min]=id('heure').value.split(':').map(Number),start=h*60+min,priorite=normal(id('priorite').value.trim());
  const msg=id('messagePlan');msg.textContent='';
  if(!sujets.length||sujets.length>nb*blocs){msg.textContent='Prévois au moins un créneau par matière.';return}
  if(start+duree>1440){msg.textContent='Choisis une heure permettant de terminer avant minuit.';return}
  if(priorite&&!sujets.some(m=>normal(m).includes(priorite))){msg.textContent='Ajoute ta priorité à la liste de matières.';return}
  if(plan?.lignes.some(l=>l.ok)&&!confirm('Remplacer ce planning et sa progression ?'))return;
  const etats=sujets.map((m,i)=>({m,fois:0,poids:priorite&&normal(m).includes(priorite)?1.85:1,dernier:-5,i}));
  const etapes=['Reformuler la leçon et noter trois idées clés','Rappeler sans notes puis vérifier avec le cours','Faire un exercice et expliquer la méthode','Reprendre les erreurs et créer deux cartes','Mini-test chronométré puis correction'];
  const lignes=[];
  for(let j=0;j<nb;j++){
   const date=new Date(id('depart').value+'T12:00:00');date.setDate(date.getDate()+j);
   for(let k=0;k<blocs;k++){
    // Couverture d'abord, puis priorité, intervalle de rappel et alternance.
    const poids=a=>(a.fois?0:100)+a.poids*(j+1)/(a.fois+1)+Math.min(3,j-a.dernier)*.4-(a.dernier===j?4:0)-(a.m===lignes.at(-1)?.m?3:0);
    const a=[...etats].sort((u,v)=>poids(v)-poids(u)||u.i-v.i)[0],debut=start+30*k;
    const cle=normal(a.m),index=domaines.findIndex((m,i)=>normal(m)===cle||[['algo'],['py'],['bash'],['web','dev web','html','css','js'],['english'],['intelligence artificielle'],['proba','probabilite'],['algebre lineaire'],['cybersecurite']][i].includes(cle));
    const activites=parcours[index]||etapes;
    lignes.push({m:a.m,j:jourISO(date),h:hh(debut)+' – '+hh(debut+25),d:activites[a.fois%5],ok:false});a.fois++;a.dernier=j;
   }
  }
  id('etatIA').textContent='';plan={lignes,config:Object.fromEntries(noms.map(k=>[k,id(k).value]))};sauver();montrer();
 };
 // Les horaires et les cases cochées restent sous le contrôle du planificateur.
 const ia=id('personnaliserIA'),etatIA=id('etatIA');
 const langues={expectedInputs:[{type:'text',languages:['fr']}],expectedOutputs:[{type:'text',languages:['fr']}]};
 if(window.LanguageModel?.availability){
  LanguageModel.availability(langues).then(etat=>{
   if(etat==='available')ia.hidden=false;
  }).catch(()=>{});
 }
 ia.onclick=async()=>{
  const cible=plan,ctrl=new AbortController();
  const sujets=[...new Set(cible.lignes.map(l=>l.m))];
  const etapes=['Comprendre','Réciter','Appliquer','Corriger','Se tester'];
  const donnees=sujets.map(m=>[m,Math.min(5,cible.lignes.filter(l=>l.m===m).length)]);
  let session,timer;
  ia.disabled=true;etatIA.textContent='Création des activités sur cet appareil…';
  async function generer(){
   session=await LanguageModel.create({...langues,signal:ctrl.signal});
   if(ctrl.signal.aborted){session.destroy();throw Error()}
   const brut=await session.prompt('Tu planifies des révisions en français. Réponds uniquement par un tableau JSON de tableaux de chaînes. Pour chaque paire [matière, nombre], donne le nombre demandé de consignes concrètes adaptées à la matière, 12 mots maximum par consigne, une activité de 25 minutes. Suis cet ordre : '+etapes.join(', ')+'. Aucune URL. Données : '+JSON.stringify(donnees),{signal:ctrl.signal});
   const t=JSON.parse(brut.slice(brut.indexOf('['),brut.lastIndexOf(']')+1));
   if(!Array.isArray(t)||t.length!==sujets.length||!t.every((a,i)=>Array.isArray(a)&&a.length===donnees[i][1]&&a.every(v=>typeof v==='string'&&v.trim().length>=6&&v.length<=180&&!/[<>]|https?:|www\./i.test(v))))throw Error();
   return t;
  }
  try{
   const activites=await Promise.race([generer(),new Promise((_,rej)=>{timer=setTimeout(()=>rej(Error()),16000)})]);
   if(cible!==plan)return;
   const position=sujets.map(()=>0);
   for(const l of cible.lignes){
    const i=sujets.indexOf(l.m),j=position[i]++%activites[i].length;
    if(!l.ok)l.d=etapes[j]+' · '+activites[i][j];
   }
   cible.ia=true;sauver();montrer();etatIA.textContent='Activités proposées par Chrome. Vérifie-les avec tes cours.';
  }catch{if(cible===plan)etatIA.textContent='Personnalisation indisponible. Ton programme initial est conservé.'}
  finally{clearTimeout(timer);ctrl.abort();session?.destroy();ia.disabled=false}
 };
 if(plan?.ia)etatIA.textContent='Activités proposées par Chrome. Vérifie-les avec tes cours.';
 id('imprimer').onclick=()=>window.print();
 montrer();
 function onglet(){
  const actif=['#planning','#calendrier'].includes(location.hash)?location.hash.slice(1):'profil';
  for(const n of ['profil','planning','calendrier'])id(n).hidden=n!==actif;
  for(const a of document.querySelectorAll('.sous-menu a'))a.setAttribute('aria-current',a.hash==='#'+actif?'page':'false');
  if(actif==='calendrier')calendrierAlgo(id('dates'));
  if(location.hash==='#sauvegarde')requestAnimationFrame(()=>id('sauvegarde').scrollIntoView());else scrollTo(0,0);
 }
 addEventListener('hashchange',onglet);onglet();
})();
