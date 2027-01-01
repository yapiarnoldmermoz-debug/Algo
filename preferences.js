(()=>{
 const defaut={interface:'fr',pdf:'',taille:'16',animation:true,guide:true,voix:true,personnage:'mina',theme:'auto',couleur:'accord',decor:'cosmos',mouvement:true,tableau:true,simple:false};
 const pref=window.optionsAlgo={...defaut};
 try{Object.assign(pref,JSON.parse(stockage.getItem('preferences7')))}catch{}
 const doc=document.documentElement;
 window.languesPDF={fr:'Français',en:'English',es:'Español',pt:'Português',de:'Deutsch',it:'Italiano'};
 const systeme=matchMedia('(prefers-color-scheme: dark)');
 const decors={cosmos:'Cosmos',ocean:'Océan',foret:'Forêt',horizon:'Horizon',sakura:'Sakura',classique:'Classique'};
 const vivants={'itachi-vent':'Itachi · Corbeaux',vent:'Ayo · Vent d’automne'};
 const reduire=matchMedia('(prefers-reduced-motion: reduce)');
 const decorValide=k=>Object.hasOwn(decors,k)||Object.hasOwn(vivants,k)||!!portraits27.choisir(k);
 if(!decorValide(pref.decor))pref.decor=defaut.decor;
 const fond=document.createElement('div');
 fond.id='fond26';fond.setAttribute('aria-hidden','true');
 for(let i=0;i<12;i++)fond.append(document.createElement('i'));
 document.body.append(fond);
 let film,revisionFilm=0;
 const teinte=document.querySelector('meta[name="theme-color"]');
 function apparence(p){
  // L’affichage allégé suspend le décor sans remplacer celui du profil.
  const simple=(p.simple??pref.simple)===true;
  doc.classList.toggle('simple38',simple);
  for(const bouton of document.querySelectorAll('[data-interface38]')){
   bouton.setAttribute('aria-pressed',String((bouton.dataset.interface38==='simple')===simple));
  }
  if(simple)p={...p,decor:'classique',mouvement:false};
  doc.classList.toggle('calme',!p.animation);
  doc.classList.toggle('nuit',p.theme==='sombre'||p.theme==='auto'&&systeme.matches);
  doc.dataset.couleur=['bleu','lagon','violet'].includes(p.couleur)?p.couleur:'accord';
  const portrait=portraits27.choisir(p.decor);
  doc.classList.toggle('portrait27',!!portrait);
  portraits27.habiller(doc,portrait);
  doc.dataset.decor=p.decor;
  doc.classList.toggle('paysage26',p.decor!=='classique');
  meteo34.poser(doc,portrait);
  if(portrait)meteo34.installer();
  doc.classList.toggle('pause26',!p.mouvement||!p.animation||reduire.matches||!!navigator.connection?.saveData);
  const revision=++revisionFilm;
  const anime=p.mouvement&&p.animation&&!reduire.matches&&!navigator.connection?.saveData;
  const lecture=p.decor==='itachi-vent'&&anime;
  if(lecture&&!film)film=filmDecor29(fond);
  film?.(lecture);
  // Charger uniquement la vidéo associée au portrait actif de ce profil.
  if(portrait&&anime&&!document.querySelector('#portraits27[open],#apercu31[open]')){
   fondsPrives31.charger().then(async()=>{
    if(revision!==revisionFilm||!fondsPrives31.contient(portrait.code))return;
    const clip=await fondsPrives31.lire(portrait.code);
    if(revision!==revisionFilm||!(clip instanceof Blob))return;
    if(!film)film=filmDecor29(fond);
    film(true,clip);
   }).catch(()=>{}); // Le fond illustré reste disponible sans IndexedDB.
  }
  if(teinte)teinte.content=portrait?.base||({cosmos:'#201a54',ocean:'#06325c',foret:'#053933',horizon:'#431a4d',sakura:'#501b46',vent:'#122748','itachi-vent':'#291522'})[p.decor]||'#312e81';
 }
 let dernierPortrait;
 const reinitialiser=()=>{
  apparence(pref);
  const fichier=portraits27.choisir(pref.decor)?.fichier;
  if(!fichier||fichier===dernierPortrait||!('serviceWorker' in navigator))return;
  dernierPortrait=fichier;
  navigator.serviceWorker.ready.then(r=>r.active?.postMessage({type:'portrait',fichier})).catch(()=>{dernierPortrait=null});
 };
 // Après une mise à jour, le nouveau cache doit aussi garder le décor enregistré.
 if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('controllerchange',()=>{
  const fichier=portraits27.choisir(pref.decor)?.fichier;
  if(fichier)navigator.serviceWorker.controller?.postMessage({type:'portrait',fichier});
  if(doc.dataset.decor==='itachi-vent'&&!doc.classList.contains('pause26')){
   navigator.serviceWorker.controller?.postMessage({type:'film'});
  }
 });
 // Un retour depuis le cache de navigation doit reprendre les choix faits sur une autre page.
 const relireAspect=()=>{
  try{
   const autre=JSON.parse(stockage.getItem('preferences7'))||{};
   for(const k of ['theme','couleur','decor','animation','mouvement','simple']){
    const valeur=autre[k]??defaut[k];
    if(typeof valeur===typeof defaut[k]&&(k!=='decor'||decorValide(valeur)))pref[k]=valeur;
   }
   reinitialiser();
  }catch{}
 };
 addEventListener('pageshow',e=>{if(e.persisted&&!boite.open)relireAspect()});
 addEventListener('storage',e=>{if(!boite.open&&e.key===stockage.prefix+'preferences7')relireAspect()});
 document.addEventListener('visibilitychange',()=>doc.classList.toggle('veille26',document.hidden));
 reinitialiser();
 window.choisirInterface=simple=>{
  if(pref.simple===simple)return;
  pref.simple=simple;
  try{
   const actuels=JSON.parse(stockage.getItem('preferences7'))||pref;
   stockage.setItem('preferences7',JSON.stringify({...actuels,simple}));
  }catch{
   const zone=document.querySelector('.modes38');
   if(zone&&!document.getElementById('temporaire38')){
    const note=document.createElement('p');note.id='temporaire38';note.setAttribute('role','status');
    note.textContent=pref.interface==='en'?'Setting available for this visit only.':'Ce réglage ne peut pas être mémorisé sur cet appareil.';
    zone.after(note);
   }
  }
  reinitialiser();
  if(simple)window.mina?.fermer();
  else if(pref.guide)window.mina?.('bonjour');
 };
 const vocabulaire={
 'Interface simple':'Simple interface',
 'Les outils secondaires sont regroupés et le décor est en pause.':'Extra tools are grouped and the background is paused.',
 'Décoche « Interface simple » pour retrouver ton décor.':'Turn off the simple interface to restore your background.',
 'Fonds animés':'Live backgrounds','Itachi · Corbeaux':'Itachi · Crows','Ayo · Vent d’automne':'Ayo · Autumn wind',
 'Voir en grand':'Expand preview','Enregistrer ce décor':'Save background',
 'Fermer l’aperçu':'Close preview','Le portrait est fixe. Choisis « Itachi · Corbeaux » pour le voir en mouvement.':'This portrait is still. Choose “Itachi · Crows” for motion.',
 'Pour animer ce personnage, ouvre « Voir le fond » et ajoute ta vidéo.':'Open “See background” and add your video to animate this character.',
 'Système':'System','Décor du site':'Site scenery','Océan':'Ocean','Forêt':'Forest','Horizon':'Sunset','Classique':'Classic',
 'Animer le fond':'Animate background','Mode':'Mode','Accent':'Accent','Assorti':'Matching',
 'Le décor classique est fixe.':'The classic background is static.',
 'Les animations sont en pause pour économiser les données.':'Data saver has paused background animations.',
 'Les mouvements sont réduits sur cet appareil.':'Reduced motion is enabled on this device.',
 'Active les animations du site pour animer le décor.':'Enable site animations to animate the scenery.',
 'Tester la victoire':'Try the celebration','Écouter la voix et voir la danse':'Preview voice and dance',
 'Tu peux comparer les voix et ajouter tes répliques dans Mon profil.':'Compare voices and add your own clips in My profile.',
 'Afficher mes révisions sur l’accueil':'Show my studies on the home page','Apprendre':'Learn','Pratiquer':'Practice','Explorer':'Explore','Mon espace':'My space','Quitter':'Exit','Thème':'Theme','Comme mon appareil':'Match my device','Clair':'Light','Sombre':'Dark','Couleur principale':'Accent color','Violet':'Purple','Bleu':'Blue','Lagon':'Teal','Tous les cours':'All courses',
 'Accueil':'Home','Cours':'Courses','Éditeur':'Editor','Devoirs':'Assignments','Bibliothèque':'Library','Paramètres':'Settings',
 'Espace de révision':'Study space','Que veux-tu travailler ?':'What would you like to study?',
 'Choisis une matière pour retrouver ses cours, ses exercices et ses corrigés.':'Choose a subject to find lessons, exercises and worked answers.',
 'Matière':'Subject','Voir le cours':'Open course','Éditeur de code':'Code editor','Algo, Python, Linux et web':'Algorithms, Python, Linux and web',
 'Devoirs et corrigés':'Assignments and solutions','Mathématiques et IA':'Math and AI','Ma bibliothèque':'My library',
 'Mes PDF et images':'My PDFs and images','Mon tuteur':'My tutor','Questions et astuces':'Questions and tips','Mon parcours':'My progress','Déverrouiller tous les niveaux pour réviser':'Unlock all levels to study',
 'Réviser':'Study','Révision rapide':'Quick review','Examens blancs':'Practice exams','Examen blanc':'Practice exam','Préparer une épreuve':'Prepare for a test','Activer la caméra et le micro':'Enable camera and microphone','Règles de l’épreuve':'Test rules','Nom et matricule':'Name and student ID',
 'Algorithmique':'Algorithms','Algorithme':'Algorithm','Anglais':'English','Hygiène numérique':'Digital safety','Algèbre linéaire':'Linear algebra','Probabilités':'Probability','Développement web':'Web development','Intelligence artificielle':'Artificial intelligence','Algèbre':'Algebra','Logique':'Logic','Autre':'Other',
 'Pratique libre':'Free practice','Choisis un langage, teste ton programme et vérifie le résultat.':'Choose a language, test your code and check the result.',
 'Entrées':'Inputs','Programme':'Program','Écris une valeur par ligne.':'Enter one value per line.','Exécuter le programme':'Run program','Résultat':'Output','En attente d’exécution.':'Waiting for a run.','← Accueil':'← Home','← Mes sujets':'← My assignments','Retour':'Back',
 'Place le curseur puis choisis un symbole. Le bouton « Plus » affiche les autres caractères.':'Place the cursor, then pick a symbol. Use “More” for extra characters.',
 'Plus':'More','Moins':'Less','Exercices guidés':'Guided exercises','Choisis un défi':'Choose a challenge','Tester mon code':'Check my code','Indice':'Hint','Solution commentée':'Worked solution','Exercice suivant':'Next exercise','Revenir au brouillon':'Return to draft','Lancer l’aperçu':'Run preview','Aperçu':'Preview','Code de départ':'Starter code','Mon projet':'My project',
 'Séquences et variables':'Sequences and variables','Boucles':'Loops','Tableaux':'Arrays','Fonctions et récursivité':'Functions and recursion','Algorithmes classiques':'Classic algorithms','Séquence':'Sequence','Entrées et calculs':'Input and calculations','Listes et dictionnaires':'Lists and dictionaries','Commandes et fichiers':'Commands and files','Structure HTML':'HTML structure','Mise en page CSS':'CSS layout','Interactions JavaScript':'JavaScript interactions',
 'Exercice ↓':'Exercise ↓','Sommaire':'Contents','La leçon':'Lesson','Vidéos et docs':'Videos and resources','Projet web ↓':'Web project ↓','Les points clés':'Key ideas','Exemple commenté':'Worked example','Le raisonnement étape par étape':'Step-by-step explanation','Piège à éviter':'Common pitfall','Pour aller plus loin':'Further reading','Cas pratique':'Case study',
 'Voir le corrigé pas à pas':'See step-by-step solution','Vérifier ma réponse':'Check my answer','Un indice':'Hint','Autre exercice du chapitre':'Another exercise','Une solution possible':'One possible solution','Comment résoudre l’exercice':'How to solve this exercise',
 'Mélanger':'Shuffle','⇄  Mélanger':'⇄  Shuffle','Ta réponse':'Your answer','· facultative':'· optional','Voir la réponse':'Show answer','Comparer ma réponse':'Compare my answer','À revoir':'Review','Je sais':'Got it','Réponse':'Answer','↻  Revoir la question':'↻  Show question','↻  Touche la carte pour la retourner':'↻  Tap to flip','Revoir les difficultés':'Review difficult cards','Recommencer':'Start over','Terminer':'Finish','← Précédente':'← Previous','Série terminée':'Session complete','Bilan':'Results',
 'Espace personnel':'Personal space','Classe tes PDF et tes images par matière et retrouve tes favoris.':'Organize your PDFs and images by subject and find your favorites.',
 'Ajouter des fichiers':'Add files','Mes documents':'My documents','Images':'Images','Tous':'All','Favoris':'Favorites','Plus récents':'Newest first','Nom de A à Z':'Name A to Z','Taille décroissante':'Largest first','Toutes les matières':'All subjects','Ton premier document':'Your first document','Choisir des fichiers':'Choose files','Ajouter à ma bibliothèque':'Save to my library','Cours pour tous':'Shared courses','Lire':'Read','Télécharger':'Download','Supprimer':'Delete','Traduire':'Translate','Langue du PDF':'PDF language','Aller':'Go','Original':'Original','← Fermer':'← Close','Résumé et flashcards':'Summary and flashcards','Voir le résumé et les flashcards':'Summary and flashcards','Résumé':'Summary',
 'Mes sujets':'My assignments','Fiches de cours':'Study guides','Choisir un devoir ↓':'Choose an assignment ↓','Commencer':'Start','Choisis un sujet et compare tes réponses au corrigé détaillé.':'Choose an assignment and compare your answers with the worked solutions.',
 'Générer un autre devoir':'Generate another assignment','Terminer et voir le corrigé':'Finish and see solution','Corrigé détaillé':'Worked solution','Reprendre le devoir':'Resume assignment','Espaces vectoriels':'Vector spaces','Calcul matriciel et suites':'Matrices and sequences','Logique mathématique':'Mathematical logic','Probabilité et logique':'Probability and logic','Initiation à l’intelligence artificielle':'Introduction to AI',
 'Préférences':'Preferences','Langue de l’interface':'Interface language','Traduction automatique des PDF':'Automatic PDF translation','Garder la version originale':'Keep original','Taille du code':'Code size','Afficher le personnage':'Show character','Personnage':'Character','Animations':'Animations','Voix du personnage':'Character voice','Enregistrer':'Save','Annuler':'Cancel',
 'Leçons et exercices restent dans leur langue d’origine.':'Lessons and exercises stay in their original language.',
 'À la lecture, les langues nécessaires sont téléchargées une fois (environ 15 à 45 Mo). Le texte reste sur cet appareil.':'When reading, language files are downloaded once (roughly 15–45 MB). Text stays on this device.',
 'Aide guidée · hors ligne':'Guided help · offline','IA de Chrome':'Chrome AI','Un exemple':'Example','Explique-moi':'Explain','Plan de révision':'Study plan','Entraînement · Licence 1':'Practice · Year 1','Rechercher un titre':'Search titles','Essaie de mémoire…':'Try from memory…','Pose ta question…':'Ask a question…',
 'Mon espace':'My space','Profil':'Profile','Planning':'Study plan','Calendrier':'Calendar','Invité':'Guest','Mon profil':'My profile','Enregistrer le profil':'Save profile','Mode invité':'Guest mode',
 'Choisir une photo':'Choose a photo','Photo locale · PNG, JPEG ou WebP jusqu’à 5 Mo':'Local photo · PNG, JPEG or WebP up to 5 MB','Prénom ou pseudo':'First name or nickname','Comment t’appeler ?':'Your name','Formation':'Study program','Ex. Licence 1 informatique':'E.g. First-year computer science','Objectif de la semaine':'Weekly goal','Ex. Réussir les exercices de boucles':'E.g. Master loop exercises','Ton personnage 3D':'Your 3D character',
 'Connexion':'Sign in','Continuer avec Google':'Continue with Google','Continuer en invité':'Continue as guest','Mode invité · Accès libre aux cours et aux outils.':'Guest mode · Free access to lessons and tools.','Connexion Google non activée. Tu peux utiliser le profil invité.':'Google sign-in is unavailable. Use the guest profile.','Les fichiers, notes et préférences restent dans ce navigateur. Sur un appareil partagé, utilise un profil de navigateur personnel.':'Files, scores and settings stay in this browser. On shared devices, use a personal browser profile.',
 'Compte Google':'Google account','Ouvre ton profil Google ou continue sans compte.':'Sign in with Google or continue without an account.',
 'Tu peux accéder aux cours et aux outils sans compte.':'You can use lessons and tools without an account.',
 'La connexion Google sera disponible après sa configuration.':'Google sign-in is waiting for activation.',
 'Se déconnecter et passer en invité':'Sign out and continue as guest','Réessayer avec Google':'Try Google again',
 'Tes progrès et tes PDF restent dans ce navigateur. Les profils Google et invité sont séparés.':'Progress and PDFs stay in this browser. Google and guest profiles are separate.',
 'Tes données restent dans ce navigateur. En te déconnectant, tu retrouves les fichiers et les progrès de l’invité.':'Your data stays in this browser. Sign out to access your guest files and progress.',
 'Hors connexion. Tu peux continuer en invité.':'You are offline. You can continue as a guest.',
 'Préparation de la connexion…':'Preparing sign-in…','Vérification du compte…':'Checking your account…',
 'Le navigateur bloque la déconnexion. Ferme cet onglet pour quitter ton profil.':'Your browser is blocking sign-out. Close this tab to end your session.',
 'Ouvre le site en HTTPS dans un navigateur récent pour te connecter.':'Open this site over HTTPS in a recent browser to sign in.',
 'Google met trop de temps à répondre. Vérifie ta connexion puis réessaie.':'Google took too long to respond. Check your connection and try again.',
 'Compte non vérifié. Vérifie ta connexion et l’heure de ton appareil puis réessaie.':'Account verification failed. Check your connection and device time, then try again.',
 'Le stockage de session est bloqué. Autorise-le pour utiliser ton compte.':'Session storage is blocked. Allow it to use your account.',
 'Impossible de charger Google. Vérifie ta connexion ou les réglages du navigateur.':'Unable to load Google. Check your connection or browser settings.',
 'Enregistrement automatique sur cet appareil':'Autosave on this device','Enregistré sur cet appareil':'Saved on this device',
 'Modifications enregistrées sur cet appareil.':'Changes saved on this device.','Photo enregistrée sur cet appareil.':'Photo saved on this device.',
 'Avatar enregistré sur cet appareil.':'Avatar saved on this device.','Échec de sauvegarde. Vérifie le stockage du navigateur.':'Save failed. Check browser storage.',
 'Préparation de la photo…':'Preparing photo…','Photo non enregistrée. Vérifie le stockage du navigateur.':'Photo could not be saved. Check browser storage.',
 'Avatar non enregistré. Vérifie le stockage du navigateur.':'Avatar could not be saved. Check browser storage.',
 'Ma progression':'My progress','Planifier mes révisions →':'Plan my studies →','Créer mon programme':'Create my study plan','Matières à réviser, séparées par des virgules':'Subjects, separated by commas','Priorité ou matière difficile':'Priority or difficult subject','Facultatif':'Optional','Premier jour':'First day','Heure de début':'Start time','Durée par jour':'Time per day','Nombre de jours':'Number of days','1 heure':'1 hour','2 heures':'2 hours','Le planificateur local espace les rappels, alterne les matières et donne plus de temps aux priorités. Une pause de 5 min sépare les blocs.':'The local planner spaces reviews, alternates subjects and allocates more time to priorities. Each session includes a 5-minute break.','Générer mon planning':'Generate my study plan','Mes séances':'My sessions','Imprimer / PDF':'Print / PDF','Jour':'Day','Heure':'Time','Matière et activité':'Subject and activity','Fait':'Done',
 'Aujourd’hui':'Today','Examens · janv. 2027':'Exams · Jan 2027','● Examens':'● Exams','● Révisions':'● Reviews','Planning →':'Study plan →','Prochaine séance →':'Next session →','Aucune séance ce jour. Crée ton programme dans Planning.':'No sessions today. Create your schedule in Study plan.',
 '9 guides corrigés et 2 livres d’Exo7 à télécharger':'9 study guides and 2 Exo7 books to download','Lire le PDF':'Read PDF','+ Mes documents':'+ My documents','Voir les 11 cours':'See all 11 courses','Réduire la sélection':'Show less','Lancer l’aperçu':'Run preview','Aperçu mis à jour.':'Preview updated.','Relance l’aperçu pour voir tes modifications.':'Refresh the preview to see your changes.',
 'Conserve les originaux de tes documents.':'Keep your original files.'
 };
 const originals=new WeakMap();
 const traduire=texte=>{
  if(vocabulaire[texte]&&Object.hasOwn(vocabulaire,texte))return vocabulaire[texte];
  return texte.replace(/^(\d+) \/ (\d+) séances terminées$/,'$1 / $2 sessions complete').replace(/^Carte (\d+) sur (\d+)$/,'Card $1 of $2').replace(/^(\d+) sur (\d+) maîtrisées · (\d+) à revoir$/,'$1 of $2 mastered · $3 to review').replace(/^Cours · Chapitre (\d+) sur (\d+)/,'Course · Chapter $1 of $2').replace(/^(\d+) fichiers?$/,'$1 files').replace(/^(\d+) chapitres à réviser librement. Les épreuves chronométrées nécessitent une caméra./,'$1 chapters to review. Timed tests require a camera.').replace(/^Flashcards · (\d+) cartes/,'Flashcards · $1 cards').replace(/^(\d+) min · (Commencer|Reprendre le devoir)$/,(s,n,t)=>n+' min · '+vocabulaire[t]);
 };
 function langue(racine){
  if(!racine.isConnected)return;
  const modifier=(e,attribut)=>{
   const txt=attribut?e.getAttribute(attribut):e.data;
   if(!txt?.trim())return;
   const avant=originals.get(e);
   const original=avant?.tr===txt?avant.fr:txt;
   const tr=pref.interface==='en'?original.replace(original.trim(),()=>traduire(original.trim())):original;
   if(txt===tr)return;
   originals.set(e,{fr:original,tr});
   if(attribut)e.setAttribute(attribut,tr);else e.data=tr;
  };
  const ignore='script,style,svg,pre,code,textarea,.editeur-colore,.symboles,.reponse,.moi,.enonce-carte,.compare-carte,.q,.s,#l h3,#docname,#pdfNom,#titre-cartes,.katex,[translate="no"]';
  if(racine.nodeType===3){if(!racine.parentElement?.closest(ignore))modifier(racine);return}
  if(racine.nodeType!==1||racine.closest(ignore))return;
  const arbre=document.createTreeWalker(racine,NodeFilter.SHOW_TEXT);
  while(arbre.nextNode())if(!arbre.currentNode.parentElement.closest(ignore))modifier(arbre.currentNode);
  racine.querySelectorAll('[placeholder]').forEach(e=>modifier(e,'placeholder'));
 }
 let obs=new MutationObserver(ms=>{
  for(const m of ms)for(const n of m.addedNodes)langue(n);
 });
 function appliquer(){
  reinitialiser();
  doc.lang=pref.interface;doc.style.setProperty('--taille-code',pref.taille+'px');
  obs.disconnect();langue(document.body);
  if(pref.interface==='en')obs.observe(document.body,{childList:true,subtree:true});
 }
 const btn=document.getElementById('reglages');
 const boite=document.createElement('dialog');boite.id='prefs';
 boite.innerHTML=`<form><div class="pref-titre"><h2>Paramètres</h2><button type="button" aria-label="Fermer">×</button></div>
 <div class="pref-options">
 <label class="pref-ligne mode38">Interface simple<input type="checkbox" name="simple" role="switch" aria-describedby="noteMode38"></label>
 <small id="noteMode38">Les outils secondaires sont regroupés et le décor est en pause.</small>
 <fieldset class="galerie26">
  <legend>Décor du site</legend><div class="liste26">${Object.entries(decors).map(([cle,nom])=>`<label data-decor="${cle}"><input type="radio" name="decor" value="${cle}"><i aria-hidden="true"></i><span>${nom}</span></label>`).join('')}</div>
  <div class="titre29">Fonds animés</div>
  <div class="liste26 vivants29">${Object.entries(vivants).map(([cle,nom])=>`<label data-decor="${cle}"><input type="radio" name="decor" value="${cle}"><i class="${cle==='itachi-vent'?'film-carte29':'ayo29'}" aria-hidden="true"></i><span>${nom}</span></label>`).join('')}</div>
  <div id="details29" hidden><button type="button" id="agrandir29">Voir en grand</button><a href="https://www.tiktok.com/@noname_999991/video/7646649700447440136" target="_blank" rel="noopener noreferrer" translate="no">@noname_999991</a></div>
  <button id="ouvrir27" type="button" aria-haspopup="dialog" aria-controls="portraits27" translate="no"><i aria-hidden="true"></i><span><strong></strong><small></small></span><b aria-hidden="true">›</b></button>
  <label class="animer26">Animer le fond<input type="checkbox" name="mouvement" role="switch" aria-describedby="infoFond26"></label>
  <small class="motifInfo26" id="infoFond26" role="status"></small>
 </fieldset>
 <div class="aspect10">
 <label>Mode<select name="theme"><option value="auto">Système</option><option value="clair">Clair</option><option value="sombre">Sombre</option></select></label>
 <label>Accent<select name="couleur"><option value="accord">Assorti</option><option value="violet">Violet</option><option value="bleu">Bleu</option><option value="lagon">Lagon</option></select></label>
 </div>
 <label class="pref-ligne">Afficher mes révisions sur l’accueil<input type="checkbox" name="tableau"></label>
 <label>Langue de l’interface<select name="interface"><option value="fr">Français</option><option value="en">English</option></select></label><small>Leçons et exercices restent dans leur langue d’origine.</small>
 <label>Traduction automatique des PDF<select name="pdf"><option value="">Garder la version originale</option></select></label><small>À la lecture, les langues nécessaires sont téléchargées une fois (environ 15 à 45 Mo). Le texte reste sur cet appareil.</small>
 <label>Taille du code<select name="taille"><option value="14">14 px</option><option value="16">16 px</option><option value="18">18 px</option><option value="20">20 px</option></select></label>
 <label class="pref-ligne">Animations<input type="checkbox" name="animation"></label>
 <label>Personnage<select name="personnage"><option value="mina">Mina</option><option value="teo">Téo</option></select></label>
 <label class="pref-ligne">Afficher le personnage<input type="checkbox" name="guide"></label>
 <label class="pref-ligne">Voix du personnage<input type="checkbox" name="voix"></label>
 <button id="essayerGuide" type="button">Tester la victoire</button>
 <div id="essaiGuide"><small>Tu peux comparer les voix et ajouter tes répliques dans Mon profil.</small></div>
 </div><div class="bouton-pref"><button class="pref-ok">Enregistrer</button></div></form>`;
 document.body.append(boite);
 const plein=document.createElement('dialog');plein.id='plein29';plein.setAttribute('aria-labelledby','titrePlein29');
 plein.innerHTML=`<div class="ecran29" aria-hidden="true"></div>
  <div class="actions29"><strong id="titrePlein29">Itachi · Corbeaux</strong><button type="button" id="fin29">Fermer l’aperçu</button></div>
  <button type="button" id="sauver29">Enregistrer ce décor</button>`;
 document.body.append(plein);
 boite.querySelector('#agrandir29').onclick=()=>plein.showModal();
 plein.querySelector('#fin29').onclick=()=>plein.close();
 plein.querySelector('#sauver29').onclick=()=>{plein.close();sauver('itachi-vent')};
 const formulaire=boite.querySelector('form'),champs=formulaire.elements;
 const essai=document.getElementById('essaiGuide'),essayer=document.getElementById('essayerGuide');
 const resetEssai=()=>{
  if(essai.querySelector('.mina'))window.mina.fermer();
  essayer.disabled=!champs.guide.checked;
  essai.querySelector('small').textContent=champs.interface.value==='en'?'Compare voices and add your own clips in My profile.':'Tu peux comparer les voix et ajouter tes répliques dans Mon profil.';
  essai.querySelector('small').hidden=!champs.voix.checked||!champs.guide.checked;
 };
 for(const k of ['guide','voix','personnage','animation','interface'])champs[k].onchange=resetEssai;
 essayer.onclick=()=>{
  window.mina.essayer(essai,{personnage:champs.personnage.value,animation:champs.animation.checked,voix:champs.voix.checked,interface:champs.interface.value});
  essai.scrollIntoView({block:'nearest'});
 };
 const valeurDecor=()=>champs.decor.value||pref.decor;
 const galerie=galeriePortraits27({
  bouton:boite.querySelector('#ouvrir27'),langue:()=>pref.interface,actuel:valeurDecor,
  previsualiser:code=>apercu(code),annuler:()=>apercu(),
  animation:()=>champs.mouvement.checked&&champs.animation.checked&&!reduire.matches&&!navigator.connection?.saveData,
  versionAnimee:()=>{champs.decor.value='itachi-vent';apercu();plein.showModal()},
  enregistrer:code=>{apercu(code);sauver(code)}
 });
 function apercu(decor=valeurDecor()){
  const animation=champs.animation.checked;
  galerie.afficherBouton(decor);
  boite.querySelector('#details29').hidden=decor!=='itachi-vent';
  let note='';
  if(champs.simple.checked)note='Décoche « Interface simple » pour retrouver ton décor.';
  else if(reduire.matches)note='Les mouvements sont réduits sur cet appareil.';
  else if(navigator.connection?.saveData)note='Les animations sont en pause pour économiser les données.';
  else if(decor==='classique')note='Le décor classique est fixe.';
  else if(!animation)note='Active les animations du site pour animer le décor.';
  champs.mouvement.disabled=!!note;
  document.getElementById('infoFond26').textContent=note;
  for(const radio of champs.decor)radio.closest('label').classList.toggle('choisi26',radio.checked);
  apparence({simple:champs.simple.checked,theme:champs.theme.value,couleur:champs.couleur.value,decor,animation,mouvement:champs.mouvement.checked});
 }
 formulaire.addEventListener('change',e=>{
  if(['theme','couleur','decor','animation','mouvement','simple'].includes(e.target.name))apercu();
 });
 const actualiser=()=>boite.open?apercu():reinitialiser();
 systeme.addEventListener?.('change',actualiser);
 reduire.addEventListener?.('change',actualiser);
 let economie=!!navigator.connection?.saveData;
 navigator.connection?.addEventListener?.('change',()=>{
  if(economie!==!!navigator.connection.saveData){economie=!!navigator.connection.saveData;actualiser()}
 });
 boite.addEventListener('close',reinitialiser);
 for(const [code,nom] of Object.entries(languesPDF))champs.pdf.add(new Option(nom,code));
 boite.querySelector('.pref-titre button').onclick=()=>boite.close();
 btn.onclick=()=>{
  for(const cle of Object.keys(defaut)){
   const e=champs[cle];
   if(e.type==='checkbox')e.checked=pref[cle];
   else if(cle==='decor'){for(const radio of e)radio.checked=radio.value===pref.decor}
   else e.value=pref[cle];
  }
  if(portraits27.choisir(valeurDecor()))fondsPrives31.charger().then(()=>{
   if(boite.open&&!document.getElementById('portraits27').open)apercu();
  });
  resetEssai();apercu();boite.showModal();boite.querySelector('.pref-options').scrollTop=0;
 };
 formulaire.onsubmit=e=>{e.preventDefault();sauver(valeurDecor())};
 function sauver(decor){
  for(const cle of Object.keys(defaut)){
   const x=champs[cle];pref[cle]=x.type==='checkbox'?x.checked:x.value;
  }
  pref.decor=decor;
  try{stockage.setItem('preferences7',JSON.stringify(pref))}catch{}
  appliquer();boite.close();
  window.mina.fermer();
  if(pref.guide)mina('bonjour');
 };
 appliquer();
 addEventListener('DOMContentLoaded',()=>{
  if(pref.interface==='en')langue(document.body);
  const lien=new URL(location.href);
  const vue=lien.searchParams.get('apparence');
  const personnage=portraits27.choisir(vue);
  if((personnage||['1','anime','itachi','vent'].includes(vue))&&!document.querySelector('dialog[open]')){
   btn.click();
   if(personnage)galerie.ouvrir(personnage.code);
   else if(vue==='anime')galerie.ouvrir();
   if(vue==='itachi'||vue==='vent'){
    champs.decor.value=vue==='itachi'?'itachi-vent':'vent';
    apercu();
    if(vue==='itachi')plein.showModal();
   }
   lien.searchParams.delete('apparence');
   try{history.replaceState(history.state,'',lien)}catch{}
  }
  if(document.querySelector('#accueil'))mina('bonjour');
  if(document.querySelector('.lecture-longue'))mina('courage');
 });
})();
