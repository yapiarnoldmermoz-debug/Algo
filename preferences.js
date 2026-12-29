(()=>{
 const defaut={interface:'fr',pdf:'',taille:'16',animation:true,guide:true,voix:false,personnage:'mina',theme:'auto',couleur:'violet',tableau:true};
 const pref=window.optionsAlgo={...defaut};
 try{Object.assign(pref,JSON.parse(stockage.getItem('preferences7')))}catch{}
 const doc=document.documentElement;
 window.languesPDF={fr:'Français',en:'English',es:'Español',pt:'Português',de:'Deutsch',it:'Italiano'};
 const systeme=matchMedia('(prefers-color-scheme: dark)');
 function apparence(theme,couleur){
  doc.classList.toggle('nuit',theme==='sombre'||theme==='auto'&&systeme.matches);
  doc.dataset.couleur=['bleu','lagon'].includes(couleur)?couleur:'violet';
 }
 const reinitialiser=()=>apparence(pref.theme,pref.couleur);
 systeme.addEventListener?.('change',reinitialiser);
 const vocabulaire={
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
  doc.lang=pref.interface;doc.classList.toggle('calme',!pref.animation);doc.style.setProperty('--taille-code',pref.taille+'px');
  obs.disconnect();langue(document.body);
  if(pref.interface==='en')obs.observe(document.body,{childList:true,subtree:true});
 }
 const btn=document.getElementById('reglages');
 const boite=document.createElement('dialog');boite.id='prefs';
 boite.innerHTML=`<form><div class="pref-titre"><h2>Paramètres</h2><button type="button" aria-label="Fermer">×</button></div>
 <div class="pref-options">
 <div class="aspect10">
 <label>Thème<select name="theme"><option value="auto">Comme mon appareil</option><option value="clair">Clair</option><option value="sombre">Sombre</option></select></label>
 <label>Couleur principale<select name="couleur"><option value="violet">Violet</option><option value="bleu">Bleu</option><option value="lagon">Lagon</option></select></label>
 </div>
 <label class="pref-ligne">Afficher mes révisions sur l’accueil<input type="checkbox" name="tableau"></label>
 <label>Langue de l’interface<select name="interface"><option value="fr">Français</option><option value="en">English</option></select></label><small>Leçons et exercices restent dans leur langue d’origine.</small>
 <label>Traduction automatique des PDF<select name="pdf"><option value="">Garder la version originale</option></select></label><small>À la lecture, les langues nécessaires sont téléchargées une fois (environ 15 à 45 Mo). Le texte reste sur cet appareil.</small>
 <label>Taille du code<select name="taille"><option value="14">14 px</option><option value="16">16 px</option><option value="18">18 px</option><option value="20">20 px</option></select></label>
 <label class="pref-ligne">Animations<input type="checkbox" name="animation"></label>
 <label>Personnage<select name="personnage"><option value="mina">Mina</option><option value="teo">Téo</option></select></label>
 <label class="pref-ligne">Afficher le personnage<input type="checkbox" name="guide"></label>
 <label class="pref-ligne">Voix du personnage<input type="checkbox" name="voix"></label>
 </div><div class="bouton-pref"><button class="pref-ok">Enregistrer</button></div></form>`;
 document.body.append(boite);
 const formulaire=boite.querySelector('form'),champs=formulaire.elements;
 champs.theme.onchange=champs.couleur.onchange=()=>apparence(champs.theme.value,champs.couleur.value);
 boite.addEventListener('close',reinitialiser);
 for(const [code,nom] of Object.entries(languesPDF))champs.pdf.add(new Option(nom,code));
 boite.querySelector('.pref-titre button').onclick=()=>boite.close();
 btn.onclick=()=>{
  for(const cle of Object.keys(defaut)){
   const e=champs[cle];if(e.type==='checkbox')e.checked=pref[cle];else e.value=pref[cle];
  }
  boite.showModal();
 };
 formulaire.onsubmit=e=>{
  e.preventDefault();
  for(const cle of Object.keys(defaut)){
   const x=champs[cle];pref[cle]=x.type==='checkbox'?x.checked:x.value;
  }
  try{stockage.setItem('preferences7',JSON.stringify(pref))}catch{}
  appliquer();boite.close();
  if(!pref.guide||!pref.voix)window.speechSynthesis?.cancel();
  document.querySelector('.mina')?.remove();
  if(pref.guide)mina('bonjour');
 };
 appliquer();
 const phrases={
  bonjour:['Bienvenue ! Choisis une matière et on commence ensemble.','Quel plaisir de te revoir ! On fait un exercice ?','Te revoilà ! On révise quelques cartes ?'],
  courage:['Essaie de redire la règle avec tes mots. Tu peux y arriver !','Un pas à la fois. Cherche un exemple avant de regarder le corrigé.','Fais une pause après cet exemple et prédis le résultat.'],
  bravo:['Bravo ! Tu as réussi. Essaie maintenant sans indice.','Bien joué ! Pense à ce qui t’a permis de trouver la réponse.','Super travail ! Tu peux passer à la suite.']
 };
 const english={bonjour:['Welcome! Choose a subject and let’s begin.','Welcome back! Shall we try an exercise?'],courage:['Keep going! Try to explain this in your own words.'],bravo:['Well done! Can you do it again without a hint?']};
 let compte=0,timer;
 window.imagePersonnage=(nom,action='repos',style=pref.tenues?.[nom])=>'mina/'+(nom==='teo'?'teo-':'')+(['azur','rose'].includes(style)?style+'-':'')+action+'.webp';
 window.mina=(type,zone)=>{
  clearTimeout(timer);document.querySelector('.mina')?.remove();
  if(document.body.classList.contains('concentration')||!pref.guide||document.querySelector('#end:not([hidden])'))return;
  const en=pref.interface==='en',liste=(en?english:phrases)[type];
  const premier=type==='bonjour'&&document.querySelector('.portail.debut');
  const texte=premier?(en?'Welcome! Let’s choose your study path.':compte?'Quel plaisir de te revoir ! On reprend ensemble ?':'Bienvenue ! Je suis là pour t’aider à réviser.'):liste[compte++%liste.length],b=document.createElement('aside');
  const garcon=pref.personnage==="teo";
  b.className='mina '+type;b.setAttribute('role','status');
  const image=pref.animation&&!matchMedia('(prefers-reduced-motion: reduce)').matches?type:'repos';
  b.innerHTML=`<img src="${imagePersonnage(pref.personnage,image)}" width="88" height="98" alt=""><div><strong>${garcon?"Téo":"Mina"}</strong><span></span></div><button aria-label="Fermer">×</button>`;
  b.querySelector('span').textContent=texte;
  const alias=pref.nomsGuides?.[pref.personnage];
  if(typeof alias==='string'&&alias.trim())b.querySelector('strong').textContent=alias.slice(0,18);
  const img=b.querySelector('img');
  img.onerror=()=>{img.onerror=null;img.src=imagePersonnage(pref.personnage,'repos','classique')};
  b.querySelector('button').onclick=()=>{b.remove();if(pref.voix)window.speechSynthesis?.cancel()};
  const ancre=document.querySelector('#accueil .hero,#lecon .bandeau,.lecture-longue .bandeau');
  if(zone)zone.querySelector('.interieur-cartes')?.append(b);
  else if(type!=='bravo'&&ancre)ancre.after(b);
  else{b.classList.add('toast');document.body.append(b)}
  if(pref.voix&&'speechSynthesis' in window){
   const son=new SpeechSynthesisUtterance(texte);son.lang=en?'en-US':'fr-FR';son.rate=1;
   speechSynthesis.cancel();speechSynthesis.speak(son);
  }
  if(b.classList.contains('toast'))timer=setTimeout(()=>b.remove(),4600);
 };
 addEventListener('DOMContentLoaded',()=>{
  if(pref.interface==='en')langue(document.body);
  try{compte=Number(stockage.getItem('visitesAlgo')||0);stockage.setItem('visitesAlgo',compte+1)}catch{}
  if(document.querySelector('#accueil'))mina('bonjour');
  if(document.querySelector('.lecture-longue'))mina('courage');
 });
})();
