// Catalogue fermé du jeu. Seuls les cas explicitement choisis ci-dessous sont
// repris des cours. Un identifiant reste le même quand on réordonne les défis.
const themesChercheur=(()=>{
 function theme(c,nom,lignes){
  const questions=lignes.map(([id,chapitre,titre,texte,question,options,solution,code])=>{
   const partage=!titre;
   if(partage)[titre,texte,question,options,solution]=casConcrets[c][chapitre-1];
   const lien='./?cours='+c+'&chapitre='+chapitre;
   return {id,titre,texte,question,options,bon:options[0],solution,code,lien,partage};
  });
  return {id:'info-'+c,nom,questions};
 }
 return [
  theme('lx','Linux',[
   ['dossier',1,'Se repérer dans le terminal','Tu reprends une session sur un poste du campus. Avant de travailler, tu veux vérifier où tu te trouves.',
    'Quelle commande affiche le chemin du dossier courant ?',['pwd','ls','cd ..'],
    'pwd affiche le chemin du répertoire courant. ls en énumère le contenu et cd .. te fait remonter au dossier parent.'],
   ['liste',1,'Retrouver un fichier de configuration','Le fichier .config est masqué dans une liste ordinaire.',
    'Comment afficher aussi les noms commençant par un point ?',['ls -a','ls -l','pwd'],
    'Avec -a, ls inclut les entrées cachées. L’option -l détaille les fichiers visibles sans ajouter les entrées cachées.'],
   ['espaces',1,'Un dossier en deux mots','Le dossier Mes notes se trouve dans le répertoire courant.',
    'Comment entrer dans ce dossier ?',['cd "Mes notes"','cd Mes notes','ls "Mes notes"'],
    'Les guillemets conservent le nom complet dans un seul argument. cd change de dossier. ls affiche simplement son contenu.'],
   ['sortie',1,'Préserver le journal','Tu veux ajouter « terminé » à la fin du fichier suivi.txt en conservant les lignes existantes.',
    'Quelle redirection choisir ?',['echo terminé >> suivi.txt','echo terminé > suivi.txt','cat suivi.txt'],
    'Le double chevron ajoute la sortie en fin de fichier. Un seul chevron remplace le contenu existant. cat lit le fichier.'],
   ['chaine',1],
   ['arguments',2],
   ['variable',2,'Une variable dans un script','La variable nom contient le texte Mina. Tu veux afficher sa valeur avec une salutation.',
    'Quelle ligne affiche Bonjour Mina ?',['echo "Bonjour $nom"',"echo 'Bonjour $nom'",'echo "Bonjour nom"'],
    'Les guillemets doubles laissent Bash remplacer $nom par sa valeur. Les guillemets simples conservent le texte littéral.','nom="Mina"'],
   ['condition',2,'Vérifier le fichier du jour','Le script doit lancer la lecture uniquement si notes.txt est un fichier ordinaire.',
    'Quel test Bash convient ?',['[ -f "notes.txt" ]','[ -d "notes.txt" ]','[ -n "notes.txt" ]'],
    'Le test -f vérifie qu’il s’agit d’un fichier ordinaire. -d recherche un dossier et -n vérifie si une chaîne contient des caractères.']
  ]),
  theme('hyg','Cybersécurité',[
   ['message',1],
   ['validation',2],
   ['droits',2,'Partager un cours sans risque','Un camarade veut consulter ton document. Il n’a besoin ni de modifier le contenu ni de le partager.',
    'Quel accès lui donner ?',['Lecture seule sur ce document','Modification du dossier entier','Administration du compte'],
    'Accorde le minimum de droits nécessaire. Invite son compte en lecture seule sur le document et vérifie les autorisations avant de partager.'],
   ['collecte',3],
   ['sauvegarde',3,'Préparer la reprise','Une copie de ton projet a été sauvegardée sur un autre support. Tu veux t’assurer qu’elle est utilisable.',
    'Comment vérifier la sauvegarde sans risquer l’original ?',['Restaurer dans un dossier séparé et ouvrir les fichiers','Remplacer directement le projet actuel','Lire uniquement le nom de la copie'],
    'Restaure une copie à part. Vérifie la date et ouvre plusieurs fichiers importants. Tu testes ainsi la récupération tout en gardant le projet actuel intact.'],
   ['journal',4],
   ['session',2,'Un poste partagé','Tu as consulté ta messagerie sur un ordinateur de la bibliothèque. Le navigateur peut restaurer les onglets.',
    'Quel geste protège ta session avant de partir ?',['Se déconnecter du service puis fermer le navigateur','Réduire la fenêtre','Fermer seulement l’onglet'],
    'La déconnexion demande au service de terminer la session. Sur un poste partagé, refuse aussi la mémorisation de tes identifiants.'],
   ['incident',4,'Un appareil perdu','Ton téléphone connecté à l’espace de cours a été perdu. Tu as accès à un autre appareil de confiance.',
    'Quelle action coupe l’accès de cette session au compte ?',['Révoquer la session du téléphone depuis le compte','Effacer l’historique du second appareil','Renommer le profil'],
    'Dans la gestion des appareils, révoque la session concernée puis vérifie les connexions récentes. Signale toute activité inconnue au responsable du service.']
  ]),
  theme('py','Python',[
   ['affichage',1,'Afficher le pseudo','Tu veux afficher le contenu de la variable pseudo.',
    'Quelle instruction affiche Mina ?',['print(pseudo)','print("pseudo")','input()'],
    'Python remplace pseudo par sa valeur dans print(pseudo). Entre guillemets, "pseudo" est du texte fixe.','pseudo = "Mina"'],
   ['alternative',2,'Un badge par statut','Le programme choisit un seul message selon la connexion de l’utilisateur.',
    'Que va-t-il afficher ?',['Invité','Connecté','Les deux messages'],
    'La valeur False fait passer le programme dans la branche else. Seul son bloc est exécuté.','connecte = False\nif connecte:\n    print("Connecté")\nelse:\n    print("Invité")'],
   ['boucle',3,'Parcourir les fichiers','Il faut afficher le nom de chaque fichier de la liste.',
    'Quelle instruction mettre dans la boucle ?',['print(nom)','print(fichiers)','print("nom")'],
    'À chaque passage, nom désigne le fichier courant. print(fichiers) afficherait la liste entière à chaque passage.','fichiers = ["a.txt", "b.txt"]\nfor nom in fichiers:\n    …'],
   ['cles',4],
   ['retour',5],
   ['copie',4,'Préserver le brouillon','La suppression de la première note doit concerner seulement la copie de la liste.',
    'Par quoi remplacer la deuxième ligne ?',['copie = notes.copy()','copie = notes','copie = [notes]'],
    'Une affectation simple partage la même liste. copy() crée une nouvelle liste externe, suffisante ici pour des chaînes de caractères.','notes = ["intro", "conclusion"]\ncopie = notes\ncopie.pop(0)']
  ]),
  theme('web','Développement web',[
   ['lien',1,'Relier deux pages','La page cours.html se trouve dans le même dossier que la page d’accueil.',
    'Quel code crée un lien utilisable au clavier ?',['<a href="cours.html">Cours</a>','<a src="cours.html">Cours</a>','<p href="cours.html">Cours</p>'],
    'Un élément a doté de href crée un hyperlien. Le navigateur peut le sélectionner avec Tab et l’ouvrir avec Entrée.'],
   ['formulaire',1],
   ['mobile',2,'Une image sur téléphone','Une grande image dépasse de sa carte sur les petits écrans.',
    'Quelle règle limite sa largeur en conservant ses proportions ?',['max-width: 100%; height: auto;','width: 1200px;','min-width: 1200px;'],
    'max-width borne la largeur à celle du conteneur. height: auto garde le rapport entre la hauteur et la largeur de l’image.'],
   ['classe',2,'Un style commun','Plusieurs cartes portent la classe fiche.',
    'Quel sélecteur CSS les cible toutes ?',['.fiche','#fiche','fiche'],
    'Un point cible une classe. Le signe # cible un identifiant unique. Un nom seul désigne une balise.','<article class="fiche">Linux</article>'],
   ['validation',3],
   ['texte',3,'Afficher un commentaire','Un visiteur saisit du texte contenant des chevrons. Il faut conserver les caractères tels quels.',
    'Quelle propriété utiliser pour un paragraphe ordinaire ?',['textContent','innerHTML','outerHTML'],
    'textContent insère du texte brut. Le navigateur affiche les chevrons sans les interpréter comme des balises.','const zone = document.querySelector("p")']
  ]),
  theme('algo','Algorithmique',[
   ['ordre',1,'Préparer un message','Le programme doit saluer la personne avec le pseudo qu’elle vient de saisir.',
    'Quelle étape vient avant la construction du message ?',['Lire le pseudo','Afficher le message','Effacer le pseudo'],
    'Le programme lit le pseudo puis construit le texte avec cette valeur et l’affiche. Chaque étape utilise le résultat de la précédente.'],
   ['acces',2,'Vérifier un accès','Une page est réservée aux membres connectés dont l’inscription est validée.',
    'Quelle condition vérifie les deux exigences ?',['connecté ET validé','connecté OU validé','NON connecté'],
    'ET impose que les deux conditions soient vraies. OU accepterait une seule condition satisfaite.'],
   ['arret',3,'Une boucle qui ne s’arrête plus','La variable réponse vaut « non ». La boucle doit attendre que l’utilisateur réponde « oui ».',
    'Quelle instruction doit permettre de modifier la réponse ?',['Lire à nouveau réponse','Afficher réponse','Recopier réponse dans réponse'],
    'Relis la saisie dans la boucle. À la prochaine vérification, une réponse « oui » rend la condition fausse et termine la boucle.','TantQue réponse ≠ "oui"\n    …\nFinTantQue'],
   ['recherche',4,'Chercher dans des fichiers','La liste des noms de fichiers est dans un ordre quelconque.',
    'Comment trouver un nom sans réorganiser la liste ?',['Parcourir les noms jusqu’à la correspondance ou la fin','Éliminer la moitié selon le nom du milieu','Comparer seulement le dernier nom'],
    'Une recherche séquentielle compare chaque nom au nom recherché. Éliminer une moitié avec certitude demanderait une liste triée.'],
   ['fonction',5,'Réutiliser une vérification','Plusieurs formulaires doivent vérifier si un champ est vide et réagir chacun à sa façon.',
    'Quel rôle donner à la fonction estVide ?',['Renvoyer vrai ou faux','Fermer systématiquement la page','Afficher toujours le même formulaire'],
    'Une fonction qui renvoie un booléen laisse chaque formulaire choisir la réaction adaptée. La règle de vérification reste à un seul endroit.'],
   ['tri',6,'Trier des tickets','Les tickets sont rangés par heure d’arrivée. Tu les tries ensuite par priorité.',
    'Quel type de tri conserve l’ordre d’arrivée à priorité égale ?',['Un tri stable','Un tri qui inverse les égalités','Un mélange aléatoire'],
    'Un tri stable conserve l’ordre relatif des éléments dont les clés de tri sont égales. Les tickets de même priorité restent dans leur ordre initial.']
  ]),
  theme('ia','Intelligence artificielle',[
   ['filtre',1,'Trier les courriels','Un filtre attribue une étiquette « légitime » ou « indésirable » à chaque message.',
    'Quel type de tâche le filtre réalise-t-il ?',['Une classification','Une compression de fichier','Une sauvegarde'],
    'Classer un exemple consiste à lui attribuer une catégorie. Ici les deux catégories possibles décrivent le type de courriel.'],
   ['verification',1,'Une référence à vérifier','Un assistant propose un article pour ton exposé. Le titre semble convaincant.',
    'Que faire avant de le citer ?',['Retrouver la publication et vérifier son contenu','Citer le titre sans ouvrir la source','Se fier au ton assuré de la réponse'],
    'Une réponse générée peut inventer une référence. Vérifie l’auteur, la publication et le passage qui soutient ton idée.'],
   ['agent',2,'Un robot dans le campus','Le robot perçoit un obstacle sur son trajet.',
    'Laquelle de ces opérations est une action du robot ?',['Changer de direction','Recevoir une image','Mesurer une distance'],
    'Le robot reçoit des observations par ses capteurs. Il agit sur le monde lorsqu’il commande ses moteurs pour tourner.'],
   ['regles',3,'Un assistant à règles','Une seule règle indique de proposer une sauvegarde si le fichier est modifié et si le stockage est disponible. Seul le premier fait est connu.',
    'Peut-on déjà déclencher cette règle ?',['Non, il manque une condition','Oui, un fait suffit','Oui, le stockage est forcément disponible'],
    'Les conditions sont reliées par ET. Le système a besoin de la confirmation de disponibilité pour appliquer la règle.'],
   ['donnees',4,'Évaluer un classificateur','Des copies des mêmes photos se trouvent dans les données d’apprentissage et de test.',
    'Pourquoi faut-il corriger ce partage ?',['Le test peut surestimer les performances','Les photos changent de format','Le modèle ne pourra plus afficher ses résultats'],
    'Un modèle peut reconnaître les exemples déjà vus. Sépare les groupes de photos similaires avant l’entraînement pour tester sur des exemples inédits.'],
   ['validation',4]
  ])
 ];
})();
