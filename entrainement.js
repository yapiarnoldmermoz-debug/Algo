// Un cas concret par chapitre. Le premier choix est juste avant le mélange.
const casConcrets={
web:[
["Un champ que l’on peut toucher","Le formulaire d’un club demande un prénom. Dans <label for=\"prenom\">Prénom</label>, for cible un seul champ dans la page. Dans <input id=\"prenom\" name=\"membre\">, id permet cette association et name désigne la clé utilisée lors de l’envoi. Changer name ne casse donc pas le lien avec l’étiquette.","Le club veut recevoir membre=Awa. Quel attribut doit valoir « membre » ?",["name","id","for"],"Le navigateur forme une paire avec le nom du champ et la valeur saisie. Laisse for et id égaux à prenom, puis donne à name la valeur membre."],
["Une carte de révision trop large","La zone disponible mesure 320 px. Ta carte a une largeur de 100 %, 16 px de remplissage à gauche et à droite et deux bordures de 2 px. Avec content-box, le contenu seul occupe déjà les 320 px. La largeur totale atteint donc 356 px.","Avec border-box, quelle largeur reste pour le contenu ?",["284 px","320 px","288 px"],"Les bordures et les espacements intérieurs entrent dans les 320 px. Retire 2 × 16 puis 2 × 2. Il reste 284 px. Les marges extérieures restent en dehors du calcul."],
["Un clic, une seule action","Dans un formulaire, on peut valider avec le bouton ou avec Entrée depuis un champ texte. Un écouteur sur submit capte les deux chemins. Appelle event.preventDefault() pour traiter les données sur place. Laisse la validation des champs obligatoires au navigateur.","Où écouter submit pour traiter ces deux gestes ?",["Sur le formulaire","Sur le paragraphe du résultat","Sur le bouton uniquement"],"La soumission appartient au formulaire. Écouter aussi click pour effectuer le même calcul risque de compter deux fois une seule validation."]],
algo:[
["Garder la valeur de départ","Pour suivre un programme, trace une colonne par variable. Si a vaut 7 et b vaut 2, l’instruction a ← b copie 2 dans a. Le 7 disparaît si tu ne l’as pas gardé ailleurs.","Après a ← b puis b ← a, que vaut le couple (a, b) ?",["(2, 2)","(2, 7)","(7, 7)"],"La seconde ligne lit le nouveau a. Pour échanger les valeurs, commence par t ← a, puis fais a ← b et b ← t."],
["Tester la frontière","L’entrée est gratuite avant 12 ans, à tarif réduit de 12 à 17 ans et au plein tarif ensuite. Commence par âge < 12. Dans le cas contraire, tu sais déjà que l’âge atteint 12 ans.","Quel test suffit alors pour reconnaître le tarif réduit ?",["âge < 18","âge ≤ 18","âge > 12"],"Après le premier refus, l’âge est au moins 12. Le test strict exclut 18. Teste toujours les voisins du seuil, ici 11, 12, 17 et 18."],
["Distinguer compteur et somme","Un vendeur enregistre trois ventes de 4, 7 et 2 unités. Un compteur augmente de 1 par vente. La somme augmente du nombre d’unités vendues. Les deux commencent à zéro et suivent le même parcours.","Quel couple (compteur, somme) lis-tu juste après la deuxième vente ?",["(2, 11)","(2, 7)","(3, 13)"],"Après la première vente on a (1, 4). Ajoute 1 au compteur et 7 à la somme. Le 2 de la dernière vente ne sera lu qu’au troisième tour."],
["Le maximum peut être négatif","Pour trouver la température maximale dans [−4, −9, −2], pars de la première mesure. À chaque tour, garde la plus grande des valeurs déjà lues. Cette propriété justifie la méthode à chaque étape.","Pourquoi un départ à zéro donnerait-il un résultat faux ?",["Aucune mesure ne dépasserait zéro","Le tableau serait vide","Le parcours s’arrêterait à −9"],"Avec −4 comme premier maximum, −9 ne change rien. Puis −2 dépasse −4. La bonne réponse est −2, une valeur présente dans le tableau."],
["Revenir d’un appel récursif","Pour n entier positif ou nul, définis S(0)=0 et S(n)=n+S(n−1) si n>0. Pour S(3), suspends chaque addition tant que le terme suivant manque. La descente finit à zéro.","Quelle est la première addition au retour ?",["1 + 0","3 + 2","2 + 3"],"S(0) rend 0, donc S(1) rend 1. S(2) rend ensuite 2+1 et S(3) rend 3+3. Le résultat final vaut 6."],
["Éliminer la bonne moitié","Dans [2, 5, 8, 11, 14, 19, 23], le milieu vaut 11. On cherche 14. Comme la liste est triée, aucune case située avant 11 ne peut contenir 14.","Quelles valeurs restent après la première comparaison ?",["14, 19, 23","11, 14, 19, 23","2, 5, 8"],"Écarte aussi 11, déjà testé. Le nouveau milieu vaut 19, donc seul 14 reste à gauche. Sans tri, cette élimination serait injustifiée."]],
py:[
["Distinguer texte et nombre","Deux saisies au clavier donnent '12' et '3'. input() livre du texte, même lorsque tu tapes des chiffres. Sur du texte, + colle les valeurs. Sur des entiers, + calcule leur somme.","Que vaut int('12' + '3') ?",["123","15","Une erreur"],"Python termine d’abord l’intérieur des parenthèses. Le texte '123' devient ensuite l’entier 123. Pour obtenir 15, convertis chaque saisie avant le +."],
["Ne classer qu’une fois","Avec deux if séparés, une note de 17 peut valider à la fois note >= 10 et note >= 16. Une chaîne if, elif, else retient la première branche vraie.","Pour afficher uniquement la meilleure mention, quel test faut-il placer en premier ?",["note >= 16","note >= 10","note >= 0"],"Le cas le plus exigeant vient en premier. Ensuite, elif note >= 10 ne concerne plus que les notes comprises entre 10 inclus et 16 exclu."],
["Sauter de deux en deux","Dans range(début, fin, pas), Python fournit le début puis ajoute le pas tant que la borne de fin n’est pas atteinte ou dépassée. Pour descendre, utilise un pas négatif.","Que produit list(range(7, 1, -2)) ?",["[7, 5, 3]","[7, 5, 3, 1]","[5, 3, 1]"],"Pars de 7, retire 2 pour obtenir 5 puis 3. Le candidat suivant est 1, la borne exclue. Pour inclure 1, choisis 0 comme borne."],
["Compter des occurrences","Pour compter les mots, crée d = {}. Pour chaque mot m, écris d[m] = d.get(m, 0) + 1. Lors de la première rencontre, get fournit zéro. Les fois suivantes il donne le compteur existant.","Après 'riz', 'eau', 'riz', combien de clés contient d ?",["2","3","1"],"Les clés sont 'riz' et 'eau'. Leurs compteurs valent 2 et 1. len(d) compte les mots distincts, sum(d.values()) compte toutes les occurrences."],
["Afficher ou renvoyer","Une fonction qui exécute print(x*x) écrit le résultat à l’écran. L’appelant a besoin de return x*x pour récupérer ce résultat et l’utiliser dans un calcul.","Si carre(3) affiche 9 sans return, que reçoit y = carre(3) ?",["None","9","'9'"],"Sans return explicite, Python renvoie None en fin de fonction. Teste la différence avec print(carre(3) + 1) après avoir remplacé print par return dans carre."],
["Réduire les essais","Pour savoir si 29 est premier, essaie les diviseurs entiers à partir de 2. Si deux facteurs étaient tous deux supérieurs à la racine de 29, leur produit dépasserait 29. Un facteur suffirait donc avant cette limite.","Quel est le dernier entier à tester pour 29 ?",["5","6","14"],"5² vaut 25 et 6² vaut 36. Teste 2, 3, 4 et 5. Aucun ne divise 29. Dans le programme, utilise d*d <= n pour inclure la racine des carrés parfaits et écarte n < 2."]],
lx:[
["Lire une chaîne de commandes","Dans printf 'B\\nA\\nB\\n' | sort | uniq -c, printf produit trois lignes. sort rapproche les deux B. uniq -c affiche ensuite le nombre d’occurrences de chaque groupe de lignes identiques consécutives.","Que se passe-t-il sans sort ?",["Les deux B restent séparés","Les B sont toujours regroupés","A disparaît"],"uniq compare des voisins. Sans tri, B, A et B forment trois groupes d’une ligne. Après le tri, A forme un groupe et B un groupe de deux."],
["Garder un argument intact","Le script reçoit deux noms de dossiers, dont « Mes notes ». Avec for dossier in \"$@\", Bash transmet chaque argument entier à la boucle, y compris les espaces.","Combien de tours fait le script appelé avec \"Mes notes\" Audio ?",["2","3","1"],"Les guillemets de l’appel réunissent Mes et notes. Dans la boucle, les guillemets autour de $@ conservent cette séparation. Vérifie le nombre d’arguments avec echo \"$#\"."]],
ia:[
["Reconnaître la tâche","Un café veut prévoir le nombre de commandes demain et classer chaque avis comme positif ou négatif. Le premier résultat est une quantité. Le second est une catégorie, même si on code les avis par 0 et 1.","Quelle tâche relève de la régression ?",["Prévoir le nombre de commandes","Classer les avis","Les deux, car on utilise des chiffres"],"La question décisive est ce que représente la sortie. Une différence de dix commandes a un sens quantitatif. Les codes des catégories servent seulement à les identifier."],
["Choisir le bon parcours","Une carte possède les liaisons A–B, B–D, A–C, C–E et E–D. Depuis A, le parcours en largeur (BFS) visite d’abord les voisins immédiats, puis les sommets à deux liaisons. Il utilise une file, premier entré, premier sorti.","Si chaque liaison dure une minute, quel trajet mène le plus vite à D ?",["A–B–D","A–C–E–D","Les deux se valent"],"D est accessible dès la deuxième couche. Le détour par C demande trois minutes. Si les durées diffèrent, minimiser le nombre de liaisons ne garantit plus la durée minimale."],
["Remonter une implication","La règle du club dit que toute personne inscrite reçoit une carte. Awa possède une carte. Peut-être que les invités en reçoivent aussi. Une implication donne une conclusion lorsque sa condition est vraie.","Que peut-on déduire sur l’inscription d’Awa avec cette seule règle ?",["On ne peut pas conclure","Elle est inscrite","Elle est invitée"],"La règle garantit inscrite ⇒ carte. Elle ne garantit pas carte ⇒ inscrite. Pour réfuter cette réciproque, il suffit de trouver un invité qui possède une carte."],
["Éviter de mémoriser le test","Sur 1 000 photos, on peut en réserver 700 pour apprendre, 150 pour comparer les réglages et 150 pour l’évaluation finale. Si la même photo apparaît dans deux lots, le score risque d’être trompeur.","Quel lot utiliser pour choisir le nombre de voisins de k-NN ?",["La validation","Le test final","Les trois réunis"],"Compare les réglages sur la validation. Quand ton choix est arrêté, utilise le test pour estimer la performance sur des données inédites. Ces proportions sont un exemple."]],
hyg:[
["Un SMS annonce un colis bloqué","Un message demande de payer dans les dix minutes. Le logo et le nom affichés sont faciles à imiter. L’urgence sert à te faire agir avant de vérifier.","Quel premier geste permet de vérifier la livraison ?",["Ouvrir soi-même l’application officielle","Répondre avec son adresse","Payer pour éviter le retard"],"Consulte le suivi depuis un accès que tu connais déjà. En cas de doute, contacte le transporteur avec un numéro obtenu indépendamment du message."],
["Un mot de passe par service","Supposons qu’un compte peu utilisé divulgue ton mot de passe. Si tu utilises aussi ce mot de passe pour ta messagerie, celle-ci est exposée. Un gestionnaire peut générer et retenir une valeur différente pour chaque compte.","Que faire si tu reçois une demande de validation que tu n’as pas lancée ?",["La refuser puis vérifier le compte","L’accepter pour fermer la notification","Envoyer le code au support par SMS"],"Refuse la demande, consulte les sessions depuis le site officiel et sécurise le compte. Ne communique jamais un code de validation à une personne qui le réclame."],
["Limiter les données collectées","Pour compter les places à prévoir à un atelier, le club a besoin du nombre de participants. Demander une date de naissance complète ou une photo du document d’identité ajoute des données sensibles à protéger.","Si aucun suivi individuel n’est nécessaire, que conserver ?",["Le total des participants","La liste des pièces d’identité","Les adresses personnelles"],"Définis d’abord le but. Garde le minimum utile pendant la durée nécessaire. Un simple total suffit pour préparer les sièges."],
["Distinguer les faits des hypothèses","À 14 h, un journal indique une connexion depuis un appareil inconnu. À 14 h 05, la titulaire signale qu’elle ne reconnaît pas cette connexion. Le rapport doit garder la chronologie et séparer les pistes des observations.","Quelle phrase est vérifiable avec ces éléments ?",["La titulaire a signalé la connexion à 14 h 05","Un proche a utilisé le compte","Le téléphone a été volé"],"Le signalement est daté. La cause reste à établir. Préviens le responsable, conserve les éléments utiles et évite de diffuser des renseignements personnels."]],
proba:[
["Groupe ou classement","Quatre élèves veulent former un binôme. Il y a quatre choix pour le premier nom et trois pour le suivant. Mais Awa puis Ali désigne le même groupe qu’Ali puis Awa. Chaque groupe a été compté deux fois.","Combien de binômes différents peut-on former ?",["6","12","4"],"Divise 4 × 3 par 2. Si tu désignes une présidente et un secrétaire, les rôles sont distincts et les 12 affectations comptent."],
["Ne pas compter deux fois","Sur 30 personnes, 18 étudient Python, 14 le web et 7 les deux. Additionner les deux premières valeurs compte deux fois les 7 personnes de l’intersection.","Combien n’étudient aucune des deux matières ?",["5","7","2"],"L’union contient 18 + 14 − 7 = 25 personnes. Son complément en contient 30 − 25 = 5. Pour une personne choisie au hasard, la probabilité vaut 5/30."],
["Changer de population","Sur 100 élèves, 40 prennent le bus, 20 arrivent en retard et 8 font les deux. « Parmi les retardataires » fixe la population de référence à 20. « Parmi les usagers du bus » la fixe à 40.","Quelle part des retardataires prend le bus ?",["8/20","8/40","8/100"],"Dans le groupe des 20 retardataires, 8 prennent le bus. Cela fait 40 %. En inversant la condition, 8 usagers du bus sur 40 sont en retard, soit 20 %."],
["Un gain moyen qui n’arrive jamais","Un jeu verse 900 F avec une probabilité de 1/3 et zéro sinon. L’espérance du montant versé vaut 900 × 1/3 + 0 × 2/3, soit 300 F. Il faut encore tenir compte du prix payé pour jouer.","Si la partie coûte 350 F, quelle est l’espérance du gain net ?",["−50 F","300 F","550 F"],"Retranche les 350 F à chaque partie. La moyenne théorique vaut 300 − 350 = −50 F, même si une partie isolée rapporte soit 550 F, soit −350 F."]],
alg:[
["Composer une commande","Une ligne [2, 3] représente deux cahiers et trois stylos. La colonne des prix contient 400 puis 100. Le produit ligne par colonne associe chaque quantité à son prix puis additionne les coûts.","Quel est le prix total ?",["1 100 F","500 F","1 400 F"],"On calcule 2 × 400 + 3 × 100 = 1 100. Pour une deuxième commande, ajoute une deuxième ligne de quantités. Le produit d’une matrice 2 × 2 par une colonne 2 × 1 donne deux totaux."],
["Deux équations qui disent la même chose","Le système x + y = 4 et 2x + 2y = 8 donne un déterminant nul. En retirant deux fois la première ligne à la seconde, il reste 0 = 0. Le second renseignement n’ajoute aucune contrainte.","Combien de solutions réelles existe-t-il ?",["Une infinité","Aucune","Une seule"],"Choisis librement x = t et prends y = 4 − t. Si le 8 avait été 9, il resterait 0 = 1. Un déterminant nul ne suffit donc pas à distinguer ces deux cas."],
["Une droite passant par l’origine","Tout vecteur du plan vérifiant y = 3x s’écrit (t, 3t) = t(1, 3). On peut fabriquer tous ces vecteurs avec un seul vecteur non nul. Celui-ci forme une base de cette droite.","Quelle est la dimension de cet espace ?",["1","2","3"],"La dimension compte les vecteurs d’une base. Le fait que chaque vecteur ait deux coordonnées indique la dimension du plan ambiant. Il n’y a ici qu’un seul paramètre libre."],
["Ce qu’une projection oublie","La transformation f(x, y) = (x, 0) conserve la première coordonnée. Son image est l’axe horizontal. Son noyau rassemble les vecteurs envoyés sur (0, 0).","Quel vecteur appartient au noyau ?",["(0, 7)","(7, 0)","(1, 1)"],"Pour annuler la sortie, impose x = 0. La seconde coordonnée reste libre. Le noyau est donc l’axe vertical. Sa dimension 1 plus le rang 1 redonnent la dimension 2 du départ."]],
en:[
["Storage ou memory ?","Un ordinateur affiche « Not enough storage space ». Storage désigne l’espace pour conserver les fichiers. Dans « The app uses too much memory », memory désigne généralement la mémoire vive utilisée pendant l’exécution.","Comment demander de libérer de l’espace sur le disque ?",["Free up disk space.","Restart the keyboard.","Turn up the volume."],"Free up signifie libérer. Disk précise qu’il s’agit du stockage et space désigne la place disponible."],
["Lire une erreur avant de traduire","Dans « File not found. Check the path. », repère le nom file, l’état not found puis le verbe check. Le problème concerne un fichier introuvable. Le message suggère de vérifier son emplacement.","Comment traduire « Check the file name » ?",["Vérifie le nom du fichier.","Enregistre le fichier.","Change le dossier."],"Le dernier nom, name, est le mot central. File précise quel nom contrôler. Check invite à vérifier avant de modifier."],
["Décrire un échange réseau","The browser sends a request. The server returns a response. Le navigateur envoie une requête. Le serveur renvoie une réponse. Request désigne la demande et response ce que l’autre machine retourne.","Quel mot complète « The server sends a … back » dans cet échange ?",["response","password manager","keyboard"],"Back exprime le retour vers le client. On peut aussi dire « The server responds to the request ». Respond est ici le verbe."],
["Découper une expression longue","Dans « an AI-powered spam filter », le dernier nom filter désigne l’objet. Spam indique ce qu’il filtre. AI-powered explique la technologie utilisée.","Quelle traduction garde les trois informations ?",["Un filtre antispam utilisant l’IA","Un outil pour envoyer du spam","Un filtre qui désactive l’IA"],"Pars du nom central, ajoute sa fonction, puis son moyen. La même méthode fonctionne pour « a cloud-based backup service », un service de sauvegarde dans le cloud."],
["Écrire une consigne sans ambiguïté","La phrase « Save it and close it » devient confuse s’il y a plusieurs fenêtres. Écris une action par phrase et nomme sa cible. « Save the report. Close the editor. »","Quelle instruction demande de joindre le fichier ?",["Attach the file.","Open the file.","Delete the file."],"Attach signifie joindre. Pour préciser la destination, écris « Attach the file to your email ». Retiens ensemble le verbe et sa préposition."],
["Poser une question au présent","The app works offline. Pour poser une question au présent simple avec un sujet singulier comme the app, place does avant le sujet et remets le verbe à sa forme de base.","Quelle question est correcte ?",["Does the app work offline?","Does the app works offline?","Do the app works offline?"],"Does porte déjà la marque de la troisième personne. Work reste donc sans s. Au pluriel, on dit « Do the apps work offline? »."],
["Décrire un problème reproductible","« It is broken » dit peu de chose. Compare avec « When I tap Save, the page goes blank. I expected a confirmation. » On peut reproduire le geste et comparer le résultat affiché à celui attendu.","Quelle phrase donne le résultat attendu ?",["I expected a confirmation.","I use Chrome.","I tapped Save."],"Expected indique l’attente. La deuxième réponse décrit l’environnement et la troisième le geste. Réunis ces informations dans ton rapport."]]
};

function afficherCas(c,i){
 const [nom,texte,q,opts,exp]=casConcrets[c][i];
 const box=$('#cas');
 box.innerHTML=`<span class="kicker">Cas pratique</span><h3>${esc(nom)}</h3><p>${esc(texte)}</p>
 <strong>${esc(q)}</strong><div class="optionsCas"></div><p id="expCas" role="status"></p>`;
 const choix=box.querySelector('.optionsCas');
 for(const v of mix([...opts])){
  const b=document.createElement('button');b.textContent=v;
  b.setAttribute('aria-pressed','false');
  b.onclick=()=>{
   for(const btn of choix.children)btn.setAttribute('aria-pressed',btn===b);
   if(v!==opts[0])memoire.erreur('cas/'+c+'/'+i,nom,texte+'\n'+q,opts[0]+'\n'+exp);
   b.classList.toggle('juste',v===opts[0]);if(v===opts[0])window.mina?.('bravo');
   $('#expCas').textContent=v===opts[0]?'Bravo ! '+exp:'À revoir. La bonne réponse est « '+opts[0]+' ». '+exp;
  };choix.append(b);
 }
}
const documentsCours={
 algo:[['France-IOI · Parcours et problèmes','https://www.france-ioi.org/algo/chapters.php']],
 py:[['Python · Tutoriel officiel en français','https://docs.python.org/fr/3/tutorial/'],
 ['Python · Conditions, boucles et fonctions','https://docs.python.org/fr/3/tutorial/controlflow.html'],
 ['Python · Structures de données','https://docs.python.org/fr/3/tutorial/datastructures.html']],
 ia:[['Google · Introduction à l’apprentissage automatique','https://developers.google.com/machine-learning/intro-to-ml?hl=fr'],
 ['Google · Entraînement, validation et test','https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets?hl=fr']],
 lx:[['GNU Bash · Les tubes (anglais)','https://www.gnu.org/software/bash/manual/html_node/Pipelines.html'],
 ['GNU Bash · Les paramètres (anglais)','https://www.gnu.org/software/bash/manual/html_node/Shell-Parameter-Expansion.html']],
 hyg:[['Bercy · Se protéger de l’hameçonnage','https://www.economie.gouv.fr/particuliers/numerique-et-cybersecurite/comment-se-premunir-contre-lhameconnage'],
 ['CNIL · Les mots de passe','https://www.cnil.fr/fr/les-conseils-de-la-cnil-pour-un-bon-mot-de-passe'],
 ['CNIL · Tes droits sur tes données','https://www.cnil.fr/fr/mes-demarches/les-droits-pour-maitriser-vos-donnees-personnelles']],
 en:[['British Council · Le présent simple (anglais)','https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-simple'],
 ['MDN · Le fonctionnement d’Internet (anglais)','https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work']],
 proba:[['Wikipédia · Probabilités','https://fr.wikipedia.org/wiki/Probabilit%C3%A9s'],['Wikipédia · Probabilité conditionnelle','https://fr.wikipedia.org/wiki/Probabilit%C3%A9_conditionnelle']]
};
const videoCours={
 'web0':[['Grafikart · Les formulaires','r-X7DutXeIY','form-html-1032']],
 'web1':[['Grafikart · Les flexbox','6I29C_6FPPA','css-flexbox-2325']],
 'web2':[['Grafikart · Manipuler le DOM','sXwPfnsKGiE','javascript-dom-2071'],['Grafikart · Les écouteurs d’évènements','55EXq7ZjL4Q','javascript-eventlistener-2072']],
 'py0':[['Exo7 · Premiers pas avec Python','Q63Tpbhnt1E','algo']],
 'py5':[['Exo7 · Écriture des entiers','I31DDwdm6HE','algo']],
 'algo0':[['Exo7 · Premiers pas avec Python','Q63Tpbhnt1E','algo']],
 'algo1':[['Exo7 · Logique','aWSe1fjJHEM','logique']],
 'algo5':[['Exo7 · Écriture des entiers','I31DDwdm6HE','algo']],
 'ia2':[['Exo7 · Raisonnements','B-I5yZd0Wbk','logique']],
 'alg0':[['Exo7 · Multiplication de matrices','rxz6nYDwE1Q','matrices']],
 'alg1':[['Exo7 · Déterminant en dimension 2 et 3','llMn-67irWo','determinants']],
 'alg2':[['Exo7 · Sous-espace vectoriel','yyO3GMjLXHU','ev']],
 'alg3':[['Exo7 · Applications linéaires en dimension finie','UW_GIbUl9n4','matlin']]
};
const autresLiens={
 "algo": [
  [
   "Algorithmes et exemples",
   "https://fr.wikipedia.org/wiki/Algorithme"
  ],
  [
   "Visualgo · Voir les tris en action (anglais)",
   "https://visualgo.net/en/sorting"
  ]
 ],
 "py": [
  [
   "Python · Entrées et sorties",
   "https://docs.python.org/fr/3/tutorial/inputoutput.html"
  ],
  [
   "Python · Comprendre les erreurs",
   "https://docs.python.org/fr/3/tutorial/errors.html"
  ]
 ],
 "web": [
  [
   "MDN · Répertoire des éléments HTML",
   "https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements"
  ],
  [
   "MDN · Guide JavaScript",
   "https://developer.mozilla.org/fr/docs/Web/JavaScript/Guide"
  ]
 ],
 "ia": [
  [
   "Google · Classification",
   "https://developers.google.com/machine-learning/crash-course/classification?hl=fr"
  ],
  [
   "Scikit-learn · Premiers pas (anglais)",
   "https://scikit-learn.org/stable/getting_started.html"
  ]
 ],
 "hyg": [
  [
   "CNIL · Sécuriser ses données",
   "https://www.cnil.fr/fr/guide-de-la-securite-des-donnees-personnelles"
  ],
  [
   "CNIL · Sauvegarder ses données",
   "https://www.cnil.fr/fr/securite-sauvegarder"
  ]
 ],
 "proba": [
  [
   "Loi binomiale et exemples",
   "https://fr.wikipedia.org/wiki/Loi_binomiale"
  ],
  [
   "Exemples de dénombrement",
   "https://fr.wikipedia.org/wiki/D%C3%A9nombrement"
  ]
 ],
 "alg": [
  [
   "Exo7 · Systèmes linéaires",
   "https://exo7.emath.fr/cours/ch_syslin.pdf"
  ],
  [
   "Exo7 · Algèbre, première année",
   "https://exo7.emath.fr/cours/livre-algebre-1.pdf"
  ]
 ],
 "en": [
  [
   "British Council · Compréhension écrite A2",
   "https://learnenglish.britishcouncil.org/skills/reading/a2-reading"
  ],
  [
   "British Council · Compréhension orale B1",
   "https://learnenglish.britishcouncil.org/skills/listening/b1-listening"
  ]
 ],
 "lx": [
  [
   "LinuxCommand · Le terminal (anglais)",
   "https://linuxcommand.org/lc3_learning_the_shell.php"
  ],
  [
   "LinuxCommand · Scripts (anglais)",
   "https://linuxcommand.org/lc3_writing_shell_scripts.php"
  ]
 ]
};
function sourcesCours(c,i){
 const mdn='https://developer.mozilla.org/fr/docs/Learn_web_development/Core/';
 const docs=c==='web'?[
  [['MDN · Syntaxe HTML',mdn+'Structuring_content/Basic_HTML_syntax'],['W3C · Associer étiquettes et champs (anglais)','https://www.w3.org/WAI/tutorials/forms/labels/'],['MDN · Tableaux',mdn+'Structuring_content/HTML_table_basics']],
  [['MDN · Les axes de Flexbox',mdn+'CSS_layout/Flexbox'],['MDN · Les grilles',mdn+'CSS_layout/Grids'],['MDN · Calcul des dimensions','https://developer.mozilla.org/fr/docs/Web/CSS/Reference/Properties/box-sizing']],
  [['MDN · Introduction aux évènements',mdn+'Scripting/Events'],['MDN · querySelector','https://developer.mozilla.org/fr/docs/Web/API/Document/querySelector'],['MDN · textContent','https://developer.mozilla.org/fr/docs/Web/API/Node/textContent']]
 ][i]:documentsCours[c]||[];
 const lien=(titre,url)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${esc(titre)} ↗</a>`;
 const videos=videoCours[c+i]||[];
 return '<h3>Pour aller plus loin</h3><div id="docs8" class="sources8"><h4>Documents et sites de référence</h4>'+docs.map(x=>lien(...x)).join('')+
 autresLiens[c].map(x=>lien(...x)).join('')+lien('Guides à télécharger','bibliotheque.html?cours='+c)+
 videos.map(([nom,id,page])=>lien(c==='web'?'Fiche vidéo · '+nom:'Support PDF · '+nom,c==='web'?'https://grafikart.fr/tutoriels/'+page:'https://exo7.emath.fr/cours/ch_'+page+'.pdf')).join('')+
 '</div>'+(videos.length?'<div id="videos8" class="sources8 videos8"><h4>Vidéos</h4>'+videos.map(([nom,id])=>lien('▷ YouTube · '+nom,'https://www.youtube.com/watch?v='+id)).join('')+'</div>':'')+
 '<small>Liens externes à ouvrir avec une connexion. '+(videos.length?'Fais une pause avant chaque résultat et essaie de le prévoir.':'Lis un exemple, ferme la page puis refais-le de mémoire.')+'</small>';
}
