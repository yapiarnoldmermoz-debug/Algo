// Chaque série complète les exercices du chapitre par deux rappels courts.
const rappelsCartes={
 algo:[
 ['Que fait x ← x + 1 ?','On lit la valeur de x, on ajoute 1, puis on remplace l’ancienne valeur.','Quel est le reste de 17 divisé par 5 ?','17 mod 5 vaut 2 car 17 = 3 × 5 + 2.'],
 ['À quoi sert une condition ?','Elle décide quelle branche exécuter selon que le test est vrai ou faux.','Quel test signifie « au moins 10 » ?','n ≥ 10. La valeur 10 est incluse.'],
 ['Quelle boucle peut ne jamais démarrer ?','TantQue vérifie son test avant le premier tour.','Quelle valeur initiale pour cumuler un produit ?','1, car multiplier par 1 conserve la valeur.'],
 ['Que représente un indice ?','C’est la position de la case dans un tableau. La première position dépend de la convention choisie.','Comment rechercher une valeur dans un tableau non trié ?','Parcours les éléments jusqu’à une égalité ou jusqu’à la fin.'],
 ['Pourquoi une fonction récursive a-t-elle besoin d’un cas de base ?','Il fournit un résultat sans nouvel appel. Chaque appel doit s’en rapprocher.','Que vaut 0! ?','1. Cela permet notamment de retrouver 1! = 1 × 0! = 1.'],
 ['À quelle condition peut-on utiliser la dichotomie dans un tableau ?','Les éléments doivent être ordonnés selon le critère de recherche.','Quel est le coût de cette recherche ?','O(log n), car à chaque comparaison on élimine environ la moitié des candidats.']],
 py:[
 ['Quel type renvoie input() ?','Une chaîne de caractères, même si on saisit des chiffres.','Que donnent 7 // 2 et 7 % 2 ?','Le quotient entier 3 et le reste 1.'],
 ['Comment tester l’égalité ?','Avec ==. Le signe = affecte une valeur.','Quand Python teste-t-il elif ?','Lorsque les conditions précédentes de cette chaîne ont échoué.'],
 ['Que produit range(3) ?','Les valeurs 0, 1 et 2. La borne finale est exclue.','Quelle différence entre break et continue ?','break quitte la boucle. continue passe au tour suivant.'],
 ['Comment ajouter 8 à la fin de L ?','L.append(8) modifie la liste sur place.','À quoi sert d.get("nom", "") ?','Lire la valeur de la clé nom ou obtenir une chaîne vide si la clé manque.'],
 ['Que fait return ?','Il termine l’appel de la fonction et rend une valeur à l’appelant.','Comment commencer une fonction double ?','def double(x):\n    return 2 * x'],
 ['Comment extraire le dernier chiffre d’un entier positif n ?','n % 10 donne le chiffre des unités.','Pourquoi 1 n’est-il pas premier ?','Un nombre premier a exactement deux diviseurs positifs distincts. 1 n’en a qu’un.']],
 web:[
 ['À quoi sert HTML ?','À donner une structure et un rôle au contenu de la page.','Comment relier un label à un champ ?','La valeur de for sur le label doit correspondre à l’id du champ.'],
 ['Quelle différence entre padding et margin ?','Le padding sépare le contenu de la bordure. La marge se trouve à l’extérieur.','Où placer display: flex ?','Sur le parent des éléments que tu veux disposer.'],
 ['Que renvoie querySelector si aucun élément ne correspond ?','null. Vérifie le sélecteur et le moment où le script s’exécute.','Pourquoi utiliser textContent ?','Pour écrire du texte sans demander au navigateur de l’interpréter comme du HTML.']],
 lx:[
 ['Comment connaître le répertoire courant ?','La commande pwd affiche son chemin absolu.','Quel est le rôle du tube | ?','Il transmet la sortie standard d’une commande à l’entrée standard de la suivante.'],
 ['Que contient $1 dans un script Bash ?','Le premier argument transmis au script.','Comment créer une variable n qui vaut 4 ?','n=4, sans espace autour du signe =.']],
 alg:[
 ['Quel est le format de la matrice de deux lignes et trois colonnes ?','2 × 3. On écrit le nombre de lignes en premier.','Quand peut-on multiplier A par B ?','Lorsque le nombre de colonnes de A égale le nombre de lignes de B.'],
 ['Quel est le déterminant de [[a,b],[c,d]] ?','ad − bc.','Quand une matrice carrée est-elle inversible ?','Lorsque son déterminant est non nul.'],
 ['Qu’est-ce qu’une base ?','Une famille libre et génératrice de l’espace.','Quel vecteur appartient à tout sous-espace vectoriel ?','Le vecteur nul. Son absence suffit à exclure un sous-espace.'],
 ['Qu’est-ce que le noyau de f ?','L’ensemble des vecteurs x vérifiant f(x) = 0.','Comment tester l’injectivité d’une application linéaire ?','Son noyau doit se réduire au vecteur nul.']],
 proba:[
 ['Quand l’ordre intervient-il ?','Pour un classement ou une suite de choix distingués. Dans un groupe simple, l’ordre ne compte pas.','Quelle est la valeur de 4! ?','4 × 3 × 2 × 1 = 24.'],
 ['Que vaut la probabilité du complément de A ?','1 − P(A).','Quand deux événements sont-ils incompatibles ?','Lorsque leur intersection est vide.'],
 ['Comment calculer P(A sachant B) ?','Divise P(A ∩ B) par P(B), à condition que P(B) soit strictement positive.','Quelle relation traduit l’indépendance ?','P(A ∩ B) = P(A) × P(B).'],
 ['Que mesure l’espérance ?','La moyenne théorique de la variable, pondérée par les probabilités.','Comment obtenir l’écart-type ?','En prenant la racine carrée de la variance.']],
 ia:[
 ['Qu’est-ce qu’une classification ?','Une prédiction parmi plusieurs catégories possibles.','Qu’est-ce qu’un exemple étiqueté ?','Un exemple accompagné de la réponse attendue.'],
 ['Qu’est-ce qu’un agent ?','Un système qui perçoit son environnement et agit pour atteindre un objectif.','Quel parcours utilise une file ?','BFS, le parcours en largeur.'],
 ['Quand P ⇒ Q est-elle fausse ?','Quand P est vraie et Q fausse.','Quelle est la contraposée de P ⇒ Q ?','Non Q ⇒ non P. Elle a la même valeur de vérité.'],
 ['Quel est le rôle du jeu de test ?','Évaluer le modèle final sur des exemples qui n’ont pas servi à ses réglages.','Que représente k dans k-NN ?','Le nombre de voisins pris en compte pour faire la prédiction.']],
 hyg:[
 ['Comment vérifier un message suspect ?','Contacte l’organisme par un canal officiel que tu connais déjà.','Pourquoi un logo ne prouve-t-il rien ?','Une copie du logo peut être intégrée à un faux message.'],
 ['Pourquoi des mots de passe différents ?','Une fuite sur un service ne fournit alors pas le mot de passe des autres comptes.','Que faire d’une demande de connexion inattendue ?','Refuse-la et vérifie le compte par un accès officiel.'],
 ['À quoi sert une sauvegarde ?','À restaurer des fichiers après une perte ou un incident.','Que signifie minimiser les données ?','Collecter seulement les informations utiles au but annoncé.'],
 ['Que doit contenir la chronologie d’un incident ?','Des observations datées et leurs sources.','Comment présenter une hypothèse ?','Comme une piste à vérifier, en la distinguant des faits établis.']],
 en:[
 ['Comment dit-on clavier ?','Keyboard.','Que signifie storage ?','Le stockage, par exemple l’espace disponible pour les fichiers.'],
 ['Que signifie “File not found” ?','Fichier introuvable.','Comment traduire “Run the program” ?','Exécute le programme.'],
 ['Comment dit-on requête ?','Request.','Que signifie database ?','Une base de données.'],
 ['Que signifie spam filter ?','Un filtre antispam.','Comment dit-on intelligence artificielle ?','Artificial intelligence, en abrégé AI.'],
 ['Comment dire « joins le fichier » ?','Attach the file.','Que veut dire “Save the report” ?','Enregistre le rapport.'],
 ['Que marque should ?','Un conseil. Par exemple « You should save » signifie « Tu devrais enregistrer ».','Avec does, quelle forme prend le verbe ?','La base verbale. Par exemple « Does it work? ».'],
 ['Comment indiquer le résultat attendu ?','I expected… suivi du résultat attendu.','Comment signaler un écran blanc ?','The page goes blank.']]
};
function cartesChapitre(c,i){
 const [q,r,q2,r2]=rappelsCartes[c][i],d=DETAIL[c][i],cas=casConcrets[c][i];
 const besoin=['algo4','algo5','py5','lx1','web0','ia2','hyg3','proba1','proba2','proba3','alg2','alg3'].includes(c+i);
 return [[q,r],[q2,r2],[(besoin?d[1]+'\n\n':'')+d[4],d[5]],[cas[1]+'\n\n'+cas[2],cas[3][0]+'\n\n'+cas[4]]]
 .map(([q,r],j)=>({q,r,id:i+'-'+j,source:chapitres[c][i]}));
}
function cartesDuCours(c,i){
 const toutes=i===undefined;
 const liste=toutes?BOOK[c].flatMap((_,j)=>cartesChapitre(c,j)):cartesChapitre(c,i);
 reviserCartes(toutes?matieres[c]:chapitres[c][i],liste,'cours/'+c);
}
