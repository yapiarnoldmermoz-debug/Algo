// Les explications sont calculées à partir de la variante effectivement proposée.
function traceProgramme(x){
 const [entree,sortie]=x.c[0],v=entree.split(' ').map(Number),[a,b,c]=v;
 const [u,k,seuil]=(x.d.match(/\d+/g)||[]).map(Number);
 const tri=()=>[...v].sort((p,q)=>p-q).join(' < ');
 const t=x.t.startsWith('Remise')?'Remise':x.t;
 switch(t){
 case 'Fonction Puissance':return ['Pars de p = 1 puis multiplie par x, n fois.','Si n = 0, la boucle ne s’exécute pas et le résultat vaut 1.'];
 case 'Fonction Cube':return ['La fonction retourne x * x * x.','Le programme principal lit n et affiche Cube(n).'];
 case 'Procédure Convertir':return ['Les heures valent total div 3600, les minutes (total mod 3600) div 60 et les secondes total mod 60.','h, m et s sont en E/S : la procédure les renvoie au programme principal.'];
 case 'Fonction EstPremier':return ['Un nombre premier est au moins égal à 2. Aucun entier entre 2 et sa racine carrée incluse ne le divise exactement.','Teste chaque nombre de 2 à N avec la fonction.'];
 case 'Fonctions PGCD et PPCM':return ['Euclide : remplace (a, b) par (b, a mod b) jusqu’à b = 0.','PPCM = (a × b) div PGCD(a, b).'];
 case 'Procédures Echanger et Trier':return ['Echanger utilise une variable temporaire, avec a et b en E/S.','Trier compare chaque case aux suivantes et échange si la suivante est plus petite.'];
 case "Somme et moyenne":return ["Cumule les éléments dans s.", "La moyenne vaut s / n."];
 case "Nombre d’occurrences":return ["Lis x après le tableau.", "Ajoute 1 au compteur à chaque case égale à x."];
 case "Maximum et sa position":return ["Commence avec la première case comme maximum.", "Utiliser > (et non ≥) garde la première position."];
 case "Remplir, somme et maximum":return ["Chaque sous-programme parcourt les n cases.", "Le maximum part de T[1], même si les valeurs sont négatives."];
 case "Procédure Echanger":return ["Garde a dans une variable temporaire.", "E/S renvoie les nouvelles valeurs à x et y."];
 case "Fonction EstPair":return ["Un nombre est pair si son reste par 2 vaut 0.", "Compte les réponses Vrai."];
 case "Plus grand de trois avec Max2":return ["Max2 renvoie le plus grand de deux nombres.", "Emboîte les appels : Max2(Max2(x, y), z)."];
 case "Factorielle récursive":return ["Le cas de base est 0! = 1.", "Sinon, renvoie n × Factorielle(n − 1)."];
 case "Gestion des notes":return ["La moyenne est la somme des notes divisée par n.", "Passe la moyenne comme seuil à NbSuperieures."];
 case 'Rectangle':return [`Multiplie les côtés pour obtenir l’aire : ${a} × ${b} = ${a*b}.`,`Le contour comprend deux longueurs et deux largeurs. Son périmètre vaut 2 × (${a} + ${b}) = ${2*(a+b)}.`];
 case 'Conversion en durée':return [`La division entière de ${a} par 3 600 donne ${a/3600|0} h. Il reste ${a%3600} s.`,`Divise le reste par 60. Le quotient donne ${a%3600/60|0} min et le dernier reste donne ${a%60} s.`];
 case 'Remise':return [`La part à payer vaut 100 − ${u} = ${100-u} %.`,`Multiplie d’abord par ${100-u}, puis divise par 100. Le prix passe de ${a} à ${sortie}.`];
 case 'Chiffres':return [`Décompose ${a} en ${a/10|0} × 10 + ${a%10}.`,'La division entière par 10 donne les dizaines. Le reste donne les unités.'];
 case 'Multiplier puis ajouter':return [`Calcule le produit ${u} × ${a} = ${u*a}.`,`Ajoute ensuite ${k} pour obtenir ${sortie}. Des parenthèses autour de x + ${k} changeraient le calcul.`];
 case 'Permutation de trois':return [`Conserve ${a} dans une variable temporaire avant de modifier a.`,`Recopie b dans a, puis c dans b. Tu obtiens (${b}, ${c}, ${c}).`,`Recopie enfin la valeur temporaire dans c. Résultat : (${b}, ${c}, ${a}).`];
 case 'Seuil':return [`« Au moins » inclut l’égalité. Compare la note à ${k} avec >=.`,`Pour ${a}, le test est ${a>=k?'vrai':'faux'}. La branche correspondante affiche « ${sortie} ».`];
 case 'Signe':return [`Teste si ${a} est strictement positif, puis strictement négatif.`,`Quand aucun test ne réussit, il reste le cas zéro. Ici, le résultat est « ${sortie} ».`];
 case 'Médiane de trois':return [`Imagine les nombres rangés : ${tri()}.`,'Teste si a est entre b et c, dans les deux ordres. Sinon, teste b. Si les deux tests échouent, c est au milieu.'];
 case 'Divisibilité':return [`Division euclidienne : ${a} = ${a/u|0} × ${u} + ${a%u}.`,`Un multiple a un reste nul. Ici, on répond « ${sortie} ».`];
 case 'Tarif dégressif':return [`Le seuil de ${seuil} est inclus. Pour ${a} unités, le prix unitaire vaut ${a>=seuil?400:500}.`,`Le prix retenu concerne toute la quantité. Multiplie-le par ${a} pour trouver ${sortie}.`];
 case 'Année bissextile':return [`Pour ${a}, les restes des divisions par 4, 100 et 400 sont ${a%4}, ${a%100} et ${a%400}.`,'Les multiples de 4 conviennent sauf les siècles non divisibles par 400. Ainsi, 1900 est exclue et 2000 est incluse.'];
 case 'Table inversée':return [`Pars du multiplicateur 10. Le premier produit vaut ${10*a}.`,`Diminue le multiplicateur de 1 à chaque tour. Inclus 1 pour terminer par ${a}.`];
 case 'Factorielle par boucle':return ['Initialise le produit à 1. Les factorielles de 0 et de 1 valent déjà 1.',`Multiplie par chaque entier de 2 à ${a} si la borne le permet. Ici, ${Array.from({length:a},(_,i)=>i+1).join(' × ')||'produit vide'} = ${sortie}.`];
 case 'Somme des chiffres':return [`Le reste de ${a} par 10 donne ${a%10}. Le quotient ${a/10|0} contient les chiffres restants.`,`Répète jusqu’à zéro en cumulant les restes : ${[...entree].reverse().join(' + ')} = ${sortie}.`];
 case 'Multiples':return [`Parcours les entiers de 1 à ${a}. Garde ceux dont le reste par ${u} est nul.`,`Additionne les valeurs retenues, pas leur nombre : ${Array.from({length:a/u|0},(_,i)=>(i+1)*u).join(' + ')} = ${sortie}.`];
 case 'Puissance':case 'Puissance récursive':return [`À l’exposant 0, le résultat vaut 1. Chaque niveau supplémentaire multiplie le résultat par ${a}.`,`Pour ${b} multiplication(s), les valeurs depuis le cas de base sont ${Array.from({length:b+1},(_,i)=>a**i).join(' → ')}.`];
 case 'Saisie jusqu’à zéro':return ['Lis une première valeur avant le test. Tant qu’elle est non nulle, ajoute-la, incrémente le compteur et lis la suivante.',`Le zéro final sert uniquement à arrêter la boucle. Additionne ${v.slice(0,-1).join(' + ')} = ${sum(v)}. Il y a ${v.length-1} valeurs.`];
 case 'Inverser':return [`Mémorise les cinq nombres. La dernière valeur lue est ${v[4]}.`,`Parcours les positions 5, 4, 3, 2, 1. Tu termines par ${a}. Il n’y a aucun tri.`];
 case 'Minimum et position':return [`Prends ${a} comme minimum provisoire, à la position 1.`,`Pour toute valeur plus petite, conserve sa position. Le minimum est ${Math.min(...v)} à la position ${v.indexOf(Math.min(...v))+1} en comptant à partir de 1.`];
 case 'Au-dessus du seuil':return [`Compare chaque case à ${k}. Une valeur égale à ${k} ne compte pas.`,`Valeurs retenues : ${v.filter(z=>z>k).join(', ')||'aucune'}. Le compteur termine à ${sortie}.`];
 case 'Recherche':return [`La dernière entrée, ${v[5]}, est la cible. Cherche-la seulement dans les cinq premières cases.`,'Initialise un indicateur à faux. Dès qu’il y a égalité, mémorise vrai et conserve cette information jusqu’à la fin.'];
 case 'Au-dessus de la moyenne':return [`La somme est ${sum(v)}. La moyenne vaut ${sum(v)}/4 = ${sum(v)/4}.`,`Teste chaque valeur avec 4 × valeur > ${sum(v)} pour éviter l’arrondi. Conserve l’ordre initial.`];
 case 'Tri croissant':case 'Deuxième plus grand':case 'Médiane de cinq':return ['Compare chaque paire de voisins et échange leurs valeurs si elles sont dans le mauvais ordre. Le maximum arrive à droite dès le premier passage.',`Réduis la zone à trier après chaque passage. Ordre final : ${[...v].sort((p,q)=>p-q).join(', ')}.`,t==='Tri croissant'?'Affiche les cinq cases dans cet ordre.':t==='Médiane de cinq'?'Deux valeurs de chaque côté de la médiane la placent en troisième position.':'Le maximum occupe la cinquième position. Le deuxième plus grand occupe donc la quatrième.'];
 case 'Fonction maximum':return [`Compare ${a} à ${b}. La fonction renvoie ${Math.max(a,b)}.`,`Réutilise cette valeur dans le second appel avec ${c}. Le résultat est ${sortie}.`];
 case 'Fibonacci':{let f=[0,1];while(f.length<=a)f.push(f.at(-1)+f.at(-2));return ['F(0) = 0 et F(1) = 1 arrêtent la récursion. Chaque terme suivant additionne les deux précédents.',`De F(0) à F(${a}) : ${f.slice(0,a+1).join(', ')}.`]}
 case 'Somme récursive':return [`Décompose S(${a}) en ${a} + S(${a-1}). Continue jusqu’à S(0) = 0.`,`Les appels ajoutent les entiers en remontant. Vérifie avec ${a} × ${a+1} / 2 = ${sortie}.`];
 case 'Combinaisons':return [`Choisir ${b} objets parmi ${a} sans tenir compte de l’ordre donne ${a}! / (${b}! × ${a-b}!).`,`Remplace les factorielles : ${fact(a)} / (${fact(b)} × ${fact(a-b)}) = ${sortie}.`];
 case 'PGCD et PPCM':{let r=a,s=b,etapes=[];while(s){etapes.push(`${r} mod ${s} = ${r%s}`);[r,s]=[s,r%s]}return [etapes.join(' → ')+'.',`Le dernier diviseur non nul est ${r}. Le PPCM vaut ${a} × ${b} / ${r} = ${a*b/r}.`]}
 case 'Premiers':case 'Somme de premiers':{let l=[];for(let z=2;t==='Premiers'?z<=a:l.length<a;z++)if(prime(z))l.push(z);return ['Commence à 2. Pour chaque candidat, cherche un diviseur entier entre 2 et le candidat exclu. Si aucun ne convient, le candidat est premier.',t==='Premiers'?`Arrête la recherche à ${a}, borne incluse. Les nombres retenus sont ${l.join(', ')}.`:`Arrête-toi après ${a} nombres retenus. La somme vaut ${l.join(' + ')} = ${sortie}.`]}
 case 'Binaire':{const r=[];for(let z=a;z;z=z>>1)r.push(`${z} = 2 × ${z>>1} + ${z%2}`);return [r.join(' → '),'Lis les restes dans leur ordre de calcul. Cet exercice demande le bit de poids faible en premier.']}
 case 'Doublons':return ['Pour chaque valeur, examine les cases précédentes. Le compteur augmente seulement si la valeur est nouvelle.',`Premières apparitions : ${[...new Set(v)].join(', ')}. Il y a ${sortie} valeurs distinctes.`];
 case 'Palindrome':return ['Conserve le nombre original. Prélève les chiffres de droite à gauche avec le reste par 10. Décale le nombre reconstruit en le multipliant par 10 avant chaque ajout.',`Compare ${a} à ${Number([...entree].reverse().join(''))}. S’ils coïncident, le nombre est un palindrome.`];
 case 'Plus longue série':return ['Initialise la longueur courante et le record à 1. Un changement de valeur remet la longueur courante à 1.',`Les blocs sont ${entree.replaceAll(' ','').match(/(.)\1*/g).join(' | ')}. Garde la plus grande longueur, soit ${sortie}.`];
 case 'Les dix premiers multiples':return ['Fais varier i de 1 à 10 et affiche n × i.',`Ici n = ${a}.`];
 case 'PGCD d’Euclide':return ['Remplace (a, b) par (b, a mod b) jusqu’à b = 0. Le PGCD est alors dans a.',`Résultat : ${sortie}.`];
 case 'Affichage à l’envers':return ['Remplis le tableau, puis parcours-le de n jusqu’à 1.',`La première valeur lue est n. Résultat : ${sortie}.`];
 case 'Tri par sélection':return ['À chaque position, cherche le plus petit élément restant et échange-le avec l’élément courant.',`Résultat : ${sortie}.`];
 case 'Tableau trié ?':return ['Compare chaque élément au suivant. Une seule paire décroissante suffit pour répondre « non trié ».',`Réponse : « ${sortie} ».`];
 case 'Nombre miroir':return ['Prends le dernier chiffre avec mod 10, ajoute-le à r × 10, puis retire-le avec div 10.',`Résultat : ${sortie}.`];
 case 'Puissance rapide':return ['Si n est impair, multiplie r par a. Puis élève a au carré et divise n par 2.',`Résultat : ${sortie}.`];
 case 'Nombre d’Armstrong':return ['Additionne le cube de chaque chiffre et compare la somme au nombre de départ.',`Résultat : ${sortie}.`];
 case 'Tri à bulles':return ['Compare les voisins et échange-les s’ils sont dans le mauvais ordre. Répète à chaque passage.',`Résultat : ${sortie}.`];
 case 'Tri par insertion':return ['Prends chaque élément et décale les plus grands pour l’insérer à sa place.',`Résultat : ${sortie}.`];
 case 'Fusion de tableaux triés':return ['Compare les deux plus petits éléments restants et prends le moins grand.',`Résultat : ${sortie}.`];
 case "Suite de Syracuse":return ["Teste la parité avec mod 2 et compte chaque transformation.",`Résultat : ${sortie}.`];
 case "Division par soustractions":return ["Retire b tant que c’est possible. Le nombre de retraits est le quotient.",`Résultat : ${sortie}.`];
 case "Maximum et minimum":return ["Initialise les deux valeurs avec le premier élément puis compare les suivants.",`Résultat : ${sortie}.`];
 case "Occurrences d’une valeur":return ["Ajoute 1 au compteur à chaque case égale à x.",`Résultat : ${sortie}.`];
 case "Rotation à droite":return ["Sauve le dernier élément, décale en partant de la fin, puis place-le en tête.",`Résultat : ${sortie}.`];
 case "Somme de la diagonale":return ["Les cases de la diagonale sont aux positions 1, 5 et 9.",`Résultat : ${sortie}.`];
 case "Compter les chiffres":return ["Divise par 10 jusqu’à 0 en comptant les tours.",`Résultat : ${sortie}.`];
 case "Plus grand chiffre":return ["Compare chaque chiffre au maximum courant.",`Résultat : ${sortie}.`];
 case "Pairs et impairs":return ["Compte les restes nuls dans la division par 2.",`Résultat : ${sortie}.`];
 case "Somme des carrés":return ["Ajoute le carré de chaque entier.",`Résultat : ${sortie}.`];
 case "Binaire vers décimal":return ["Chaque chiffre est multiplié par la puissance de 2 de son rang.",`Résultat : ${sortie}.`];
 case "Décimal vers octal":return ["Les restes par 8 donnent les chiffres de droite à gauche.",`Résultat : ${sortie}.`];
 case "Crible d’Ératosthène":return ["Barre les multiples de chaque premier.",`Résultat : ${sortie}.`];
 case "Facteurs premiers":return ["Divise par d tant que possible, puis essaie le suivant.",`Résultat : ${sortie}.`];
 case "Premiers jumeaux":return ["Teste si p et p + 2 sont tous deux premiers.",`Résultat : ${sortie}.`];
 case "Nombre fort":return ["Additionne la factorielle de chaque chiffre.",`Résultat : ${sortie}.`];
 case "Nombre de Harshad":return ["Calcule la somme des chiffres puis teste le reste.",`Résultat : ${sortie}.`];
 case "Nombre heureux":return ["La valeur 4 signale un cycle qui n’atteint jamais 1.",`Résultat : ${sortie}.`];
 case "Racine carrée entière":return ["Augmente r tant que le carré suivant ne dépasse pas n.",`Résultat : ${sortie}.`];
 case "Triangle de Pascal":return ["Chaque coefficient se calcule à partir du précédent.",`Résultat : ${sortie}.`];
 case "Transposée de matrice":return ["Lis les colonnes comme des lignes.",`Résultat : ${sortie}.`];
 case "Somme de matrices":return ["Additionne les cases de même position.",`Résultat : ${sortie}.`];
 case "Produit de matrices":return ["Multiplie chaque ligne de A par chaque colonne de B.",`Résultat : ${sortie}.`];
 case "Produit scalaire":return ["Multiplie les composantes de même rang puis additionne.",`Résultat : ${sortie}.`];
 case "Sous-tableau de somme maximale":return ["Algorithme de Kadane : abandonne une somme négative.",`Résultat : ${sortie}.`];
 case "Doublons d’un tableau trié":return ["Affiche une valeur seulement si elle diffère de la précédente.",`Résultat : ${sortie}.`];
 case 'Premier ou non':return ['Un nombre premier est au moins égal à 2 et n’a que 1 et lui-même comme diviseurs. Essaie les diviseurs à partir de 2 tant que leur carré ne dépasse pas n.',`Pour n = ${a}, la réponse est « ${sortie} ».`];
 case 'Nombre de diviseurs':return ['Teste chaque entier de 1 à n. Ajoute 1 au compteur quand le reste de la division vaut 0.',`${a} a ${sortie} diviseur(s). Il est premier seulement s’il en a exactement 2.`];
 case 'Nombres parfaits':return ['Pour chaque entier, additionne les diviseurs strictement inférieurs à celui-ci. Repars de zéro pour le candidat suivant.',`Par exemple, 1 + 2 + 3 = 6. En allant jusqu’à ${a}, les nombres qui vérifient le test sont ${sortie}.`];
 case 'Recherche dichotomique':{let g=0,d=5,r=[];while(g<=d){const m=(g+d)>>1;r.push(`Position ${m+1} : compare ${v[m]} à ${v[6]}.`);if(v[m]===v[6])break;if(v[m]<v[6])g=m+1;else d=m-1}return ['Le tableau est trié. Commence au milieu et élimine la moitié où la cible ne peut pas se trouver.',...r,g>d?'La zone est vide. Renvoie 0.':`Égalité trouvée à la position ${sortie}.`]}
 case 'Voyelles':return ['Teste si chaque lettre appartient à a, e, i, o, u, y.',`Dans « ${entree} », on retient ${[...entree].filter(l=>'aeiouy'.includes(l)).join(', ')}. Chaque occurrence compte.`];
 case 'Envers':return [`Le dernier caractère est « ${entree.at(-1)} ». Commence par celui-ci.`,`Le pas −1 dans [::-1] parcourt les caractères en sens inverse et donne « ${sortie} ».`];
 case 'Fréquence':return ['Un ensemble conserve un seul exemplaire de chaque caractère.',`L’ensemble contient ${[...new Set(entree)].join(', ')}. Sa taille vaut ${sortie}.`];
 }
 return [`Teste le programme avec les données suivantes dans l’ordre de lecture · ${entree}.`,
  `Suis les variables après chaque instruction. À la fin, l’affichage attendu est « ${sortie} ».`];
}
function calcul(x){
 const nums=(s)=>Array.from(s.matchAll(/-?\d+(?:\.\d+)?/g),m=>+m[0]);
 const [a,b,c,d,e,f,g,h,j]=nums(x.d),[r,s,t,z]=x.ans.split(' ').map(Number);
 const A=x.ans,T=x.t;
 switch(T){
 case 'Union':case 'Union de probabilités':return ['Les éléments de l’intersection ont été comptés dans les deux groupes. Retire-les une fois.',`${a} + ${b} − ${c} = ${A}.`];
 case 'Arrangements':case 'Combinaisons':return [`Le premier choix offre ${b} possibilités, puis il en reste une de moins à chaque rang. Produit : ${Array.from({length:a},(_,i)=>b-i).join(' × ')}.`,T==='Arrangements'?'Chaque ordre donne un podium différent. Conserve le produit.':`Chaque comité apparaît dans ${a}! = ${fact(a)} ordres. Divise le produit par ce nombre.`];
 case 'Permutations':return [`Place successivement les ${a} livres. Il reste un choix de moins à chaque position.`,`${a}! = ${Array.from({length:a},(_,i)=>a-i).join(' × ')} = ${A}.`];
 case 'Répétition':return [`Représente les ${a} objets par des marques et sépare les ${b} types par ${b-1} barres.`,`Il faut choisir les positions des marques sur ${a+b-1} emplacements. Cela donne C(${a+b-1}, ${a}) = ${A}.`];
 case 'Tirage':return [`Les ${a+b} boules sont équiprobables, dont ${a} rouges.`,`Cas favorables divisés par cas possibles : ${a}/${a+b} ≈ ${A}.`];
 case 'Deux boules':return [`La première boule a une probabilité ${a}/${a+b} d’être rouge. On ne la remet pas.`,`Il reste alors ${a-1} rouges sur ${a+b-1} boules. Multiplie les deux fractions pour obtenir environ ${A}.`];
 case 'Conditionnelle':return [`Le nouvel univers est B, de probabilité ${a}. On retient la partie commune à A et B.`,`P(A | B) = P(A ∩ B) / P(B) = ${b} / ${a} ≈ ${A}.`];
 case 'Probabilités totales':return [`Part de la première machine : ${b/100}. Part de la seconde : ${(100-b)/100}.`,`Additionne les probabilités des deux chemins conformes : ${b/100} × ${c} + ${(100-b)/100} × ${e} = ${A}.`];
 case 'Bayes':return [`P(M ∩ T) = ${a} × ${b} = ${f3(a*b)}.`,`P(T) inclut aussi les cas hors de M. P(T) = ${f3(a*b)} + ${f3(1-a)} × ${c} = ${f3(a*b+(1-a)*c)}.`,`Divise la première valeur par la deuxième. P(M | T) ≈ ${A}.`];
 case 'Espérance':return [`E(X) = 0 × ${d} + 1 × ${e} + 2 × ${f} = ${r}.`,`E(X²) = ${e} + 4 × ${f} = ${f3(e+4*f)}.`,`V(X) = E(X²) − E(X)² = ${f3(e+4*f)} − ${r}² = ${s}.`];
 case 'Binomiale':return [`Choisis les ${c} succès parmi ${a} essais. Il y a C(${a}, ${c}) = ${C_(a,c)} choix.`,`Chaque séquence a ${a-c} échecs. P(X = ${c}) = ${C_(a,c)} × ${b}^${c} × ${f3(1-b)}^${a-c} ≈ ${A}.`];
 case 'Géométrique':return ['On compte le nombre d’essais jusqu’au premier succès, essai réussi compris.',`La moyenne vaut 1/p, soit 1 / ${a} ≈ ${A} essais.`];
 case 'Poisson':return [`Le paramètre λ = ${a} représente le nombre moyen d’événements sur l’intervalle.`,`Pour la loi de Poisson, la variance est également égale à λ. L’écart-type serait √${a}.`];
 case 'Uniforme':return [`L’espérance est le milieu de l’intervalle, soit (0 + ${b})/2 = ${r}.`,`La densité est constante. La longueur favorable vaut ${c} sur une longueur totale de ${b}, donc P(X < ${c}) ≈ ${s}.`];
 case 'Somme':return ['Additionne les coefficients de même position dans les deux matrices.',...[a,b,c,d].map((k,i)=>`Position (${1+(i>>1)}, ${1+i%2}) : ${k} + (${[e,f,g,h][i]}) = ${[r,s,t,z][i]}.`)];
 case 'Produit':case 'Ex3 : produit':{const [p,q,u,v,w,y,m,n]=nums(x.d.split('A =').at(-1));return ['Pour chaque position, multiplie la ligne de A par la colonne de B, puis additionne les produits.',...[[p,q],[u,v]].flatMap(([l,k],i)=>[[w,m],[y,n]].map(([o,h],j)=>`Position (${i+1}, ${j+1}) : (${l}) × (${o}) + (${k}) × (${h}) = ${l*o+k*h}.`))]}
 case 'Transposée':return ['Une matrice de deux lignes et trois colonnes devient une matrice de trois lignes et deux colonnes.',`Les colonnes initiales deviennent les lignes (${a}, ${d}), (${b}, ${e}) et (${c}, ${f}).`];
 case 'Déterminant 2×2':return [`Produit de la diagonale principale : (${a}) × (${d}) = ${a*d}.`,`Soustrais le produit de l’autre diagonale : ${a*d} − (${b*c}) = ${A}.`];
 case 'Système de Cramer':return [`Déterminant : ${a} × ${e} − ${b} × ${d} = ${a*e-b*d}.`,`Remplace la colonne de x par le second membre. Le déterminant est ${c*e-b*f}. En divisant par le premier déterminant, x = ${r}.`,`Pour y, remplace la seconde colonne. Le déterminant est ${a*f-c*d}, donc y = ${s}.`,`Vérifie : ${a} × (${r}) + ${b} × (${s}) = ${c} et ${d} × (${r}) + ${e} × (${s}) = ${f}.`];
 case 'Triangulaire':return ['Tous les coefficients sous la diagonale sont nuls. Seul le produit des termes diagonaux contribue au déterminant.',`Multiplie ${a} × ${e} × ${j} = ${A}.`];
 case 'Colinéarité':return [`La première coordonnée est multipliée par ${c}/${a} = ${c/a}.`,`Multiplie aussi la deuxième par ce facteur. On trouve m = ${b} × ${c/a} = ${A}.`];
 case 'Combinaison linéaire':return [`La somme αu + βv a pour coordonnées (α + β, β). La deuxième donne β = ${f}.`,`La première donne α = ${e} − ${f} = ${r}. Rends les coefficients dans l’ordre α, β.`];
 case 'Rang':return [`Le second vecteur est ${c} fois le premier, car ${c} × ${b} = ${d}.`,'Le premier vecteur est non nul. Il suffit à engendrer les deux vecteurs, donc le rang vaut 1.'];
 case 'Image d’un vecteur':return [`Remplace x par ${c} et y par ${d}. Première composante : ${a} × (${c}) + (${d}) = ${r}.`,`Seconde composante : ${c} − ${b} × (${d}) = ${s}.`];
 case 'Théorème du rang':return [`La dimension de départ vaut ${a}. Le noyau a pour dimension ${c}.`,`Le rang est la différence ${a} − ${c} = ${A}. La dimension d’arrivée ne sert pas dans cette soustraction.`];
 case 'Matrice de f':return [`Applique f au premier vecteur (1, 0). Son image (${a}, 0) forme la première colonne.`,`L’image du second vecteur (0, 1) est (${b}, 1). Regroupe les colonnes et lis la matrice ligne par ligne.`];
 case 'Ex3 : déterminant':return [`Développe selon la première colonne. Les signes sont +, −, +. Le terme du milieu est nul.`,`Le premier mineur vaut ${e} × ${j} − (${f}) × ${h} = ${e*j-f*h}. Le dernier vaut ${b} × (${f}) − (${c}) × ${e} = ${b*f-c*e}.`,`On obtient ${a} × (${e*j-f*h}) + ${g} × (${b*f-c*e}) = ${A}.`];
 case 'Ex3 : système':return [`Les équations sont x + ${b}y = ${e} et ${c}x + ${d}y = ${f}.`,`Soustrais ${c} fois la première à la seconde. Le coefficient de y devient ${d} − ${b*c} = 1. Donc y = ${f} − ${c} × (${e}) = ${s}.`,`Remplace y dans la première ligne. x = ${e} − ${b} × (${s}) = ${r}.`];
 case 'Ex3 : inverse':return [x.sol,'Échange les deux coefficients de la diagonale principale, puis change les signes des deux autres coefficients. La division par le déterminant 1 ne modifie rien.',`Vérification sur la première ligne du produit : ${r} + ${b} × (${t}) = 1 et ${s} + ${b} × ${z} = 0.`];
 case 'Ex2 : coordonnées':return [`La première composante impose α = ${r}.`,`La seconde impose ${c}α + β = ${nums(x.d).at(-1)}. On soustrait ${c*r} pour obtenir β = ${s}.`];
 case 'Ex2 : famille':return [`Développe suivant la première ligne. Le déterminant vaut (${e} × ${j} − ${f} × ${h}) − ${b} × (${d} × ${j} − ${f} × ${g}) = ${r}.`,x.sol];
 case 'Ex2 : dimension':return ['Choisis x et t librement. Alors y = −x et z est le multiple de t fixé par la seconde équation.',x.sol];
 case 'Ex2 : sous-espace':return ['Commence par remplacer toutes les coordonnées par 0. Si le vecteur nul est absent, le test est terminé.','Sinon, vérifie que les combinaisons de deux vecteurs de cet ensemble respectent encore la condition.',x.sol];
 case 'Ex1 : négation':return [x.sol,'Pour vérifier, cherche le cas exact qui rend l’énoncé initial faux. La négation doit être vraie précisément dans ce cas.'];
 case 'Ex1 : table de vérité':return ['Évalue les parenthèses. Une implication est fausse uniquement pour V ⇒ F. Une équivalence exige deux résultats identiques.',...A.split(' ').map((y,i)=>`Pour (P, Q) = ${['VV','VF','FV','FF'][i]}, la formule vaut ${y}.`)];
 }
}

const raisons={
 'IA ou pas IA':'Distingue les tâches de reconnaissance, de recherche ou de prédiction des automatismes simples. On suppose ici que les appareils classiques utilisent uniquement leur fonctionnement de base.',
 'Familles':'Les règles explicites relèvent du symbolique. L’apprentissage automatique utilise des exemples. Le profond utilise des réseaux à plusieurs couches. On classe ici la génération de texte par sa fonction principale.',
 'Dates':'Repères chronologiques : Turing (1950), Dartmouth (1956), perceptron (1958), ELIZA (1966), Deep Blue (1997), AlexNet (2012), AlphaGo (2016), Transformer (2017), ChatGPT (2022).',
 'Chemin BFS':'Ajoute les voisins non visités dans une file, par ordre alphabétique. Retire chaque fois le premier élément. Mémorise le prédécesseur de chaque nouveau sommet.',
 'Chemin DFS':'Descends vers le premier voisin non visité dans l’ordre donné. Si tu arrives à une impasse, reviens au sommet précédent et poursuis avec le voisin suivant.',
 'Taquin du TD':'Les tuiles 3 et 6 sont décalées. Fais monter le 3 dans la case vide, puis le 6. Chaque déplacement replace une tuile. Deux coups sont donc nécessaires et suffisants.',
 'File':'Le plus ancien élément sort en premier. Retire A, puis ajoute D derrière B et C. Au second retrait, B est le premier.',
 'Pile':'Le dernier élément ajouté sort en premier. C sort avant B et A. Quand D est ajouté, il passe au sommet et sort au retrait suivant.',
 'Chaînage avant':'Vérifie toutes les conditions d’une règle. Si elles sont vraies, ajoute la conclusion aux faits. Recommence avec ces nouveaux faits et ne recopie pas les faits initiaux.',
 'Implication':'Le seul cas qui dément A ⇒ B est A vrai et B faux. Si A est faux, la condition de départ ne s’applique pas et l’implication est vraie.',
 'Matrice de priorité':'Classe chaque axe de 0 à 2 par intensité croissante. Dans la matrice du cours, la somme des deux indices donne 0 pour très basse, 1 pour basse, 2 pour modérée, 3 pour haute et 4 pour très haute.',
 'Triade CID':'Une lecture non autorisée touche la confidentialité. Une modification indue affecte l’intégrité. Une interruption d’accès touche la disponibilité.',
 'Fonctions NIST':'Gouverner fixe les responsabilités, identifier recense les actifs, protéger limite le risque, détecter repère les anomalies, répondre contient l’incident et rétablir restaure le service.',
 'Facteurs':'Un secret mémorisé est une connaissance. Un objet détenu représente la possession. Une caractéristique physique relève de la biométrie.',
 'Vocabulaire':'Vérifier qui se connecte relève de l’authentification. Accorder ou refuser une action relève de l’autorisation.',
 'Session et droits':'Les droits de S1 sont chargés avant le changement dans l’annuaire. S2 est ouverte après celui-ci. Relis les événements dans l’ordre et conserve pour chaque session son rôle initial.',
 'Trois opérations':'Encoder donne une représentation. Chiffrer réserve la lecture aux personnes disposant de la clé. Une empreinte permet de vérifier une correspondance.',
 'Tailles':'Les deux premières tailles portent sur les empreintes produites. La troisième est une taille de bloc. La taille de bloc AES reste de 128 bits quelle que soit la taille de clé utilisée.',
 'Lien suspect':'Lis le nom de domaine de droite à gauche. Le nom officiel doit terminer l’adresse, précédé d’un point pour un sous-domaine. Une ressemblance au début de l’adresse ne suffit pas.',
 'Session à révoquer':'Repère l’ancien poste puis la session ouverte avec ce rôle. Révoque cette session pour retirer les droits devenus inutiles et conserve la nouvelle session.',
 'Fait ou hypothèse':'Un fait se lit directement dans la trace. Une cause supposée ou l’identité de la personne au clavier demande une preuve supplémentaire.',
 'Thème anglais':'Identifie le nom principal et le contexte informatique. Pour un groupe nominal, place en général le qualificatif avant le nom anglais.',
 'Écris l’abréviation':'Prends l’initiale de chaque mot de l’expression anglaise et conserve leur ordre. Écris les initiales en majuscules.',
 'Nom de l’erreur Python':'Une variable inconnue concerne un nom, une position invalide concerne un indice et une entrée de dictionnaire absente concerne une clé. Une instruction mal formée entraîne une erreur de syntaxe.',
 'Verbe SQL ou CRUD':'SELECT lit, INSERT ajoute, UPDATE modifie et DELETE supprime. Repère d’abord si l’on veut consulter une information ou changer les données.',
 'Sigle anglais':'Traduis d’abord les mots dans l’ordre anglais. Artificial Intelligence, Multi-Factor Authentication et Virtual Private Network donnent chacun un sigle.',
 'Code HTTP (nombre)':'Les codes 2xx signalent une réussite, les 4xx portent sur la requête ou son accès et les 5xx sur le serveur. Distingue 200 (succès) de 201 (création).',
 'Complète avec must, should ou may':'Pour une obligation, emploie must. Pour un conseil, préfère should. Pour une possibilité, choisis may. Chacun est suivi du verbe à la base.',
 'Partie d’un email':'Le sujet figure dans l’en-tête, la formule de politesse à la fin et le document joint accompagne le courriel.',
 'Version inverse':'Repère d’abord le sens du terme dans un contexte informatique. Vérifie ensuite que ta traduction fonctionne pour la même notion en français.'
};
function explication(x){
 if(x.c)return traceProgramme(x);
 if(x.kind==='web'||x.kind==='sh')return pratique(x);
 if(x.rx)return commande(x.ans);
 const calculs=calcul(x);if(calculs)return calculs;
 if(x.sol)return x.sol.split('\n');
 const a=x.ans.split(' '),n=(x.d.match(/\d+/g)||[]).map(Number);
 switch(x.t){
 case 'Labyrinthe':return [true,false].map(l=>{const p=chemin("11","44",l,maze);return (l?'BFS, avec une file':'DFS, par exploration d’une branche')+' : '+p.map(s=>'('+[...s].join(', ')+')').join(' → ')+'. Le départ ne compte pas, soit '+(p.length-1)+' déplacements.'});
 case 'Chemin BFS':case 'Chemin DFS':return [raisons[x.t],'En remontant les prédécesseurs depuis le but, on obtient '+[...a].reverse().join(' ← ')+'. Inverse cet ordre pour donner le chemin demandé.'];
 case 'Table de vérité':return ['Trois variables donnent 2³ = 8 affectations possibles.',x.d.includes('⇒')?'Pour rendre l’implication fausse, impose le membre de gauche vrai et celui de droite faux. Une seule des huit lignes convient, donc sept sont vraies.':x.d.includes('NON C')?'C doit être faux. Pour A et B, les possibilités sont VV, VF et FV. Il reste trois cas.':'A doit être vrai. Pour B et C, on peut choisir VV, VF ou FV, soit trois cas.'];
 case 'Matrice de confusion':return [`Sur ${n[2]} alertes, ${n[3]} sont des fraudes avérées. Les autres sont ${n[2]-n[3]} faux positifs.`,`Fraudes manquées : ${n[1]} − ${n[3]} = ${a[2]}.`,`Vrais négatifs : ${n[0]} − ${n[1]} − ${a[1]} = ${a[3]}. La somme des quatre cases redonne le total.`];
 case 'Distance':return [`Les écarts sur les deux axes valent ${n[2]-n[0]} et ${n[3]-n[1]}.`,`Par Pythagore, la distance est √(${(n[2]-n[0])**2} + ${(n[3]-n[1])**2}) = ${x.ans}.`];
 case 'k-NN':{
 const [k,p,q]=n.slice(-3),points=[...x.d.matchAll(/\((\d+);(\d+);([^)]+)\)/g)].map(([,u,v,l])=>({u,v,l,d:(u-p)**2+(v-q)**2})).sort((a,b)=>a.d-b.d);
 return [`Pour chaque point, calcule (CC − ${p})² + (TP − ${q})². L’ordre est inchangé sans la racine carrée.`,'Distances au carré par ordre croissant : '+points.map(o=>`(${o.u}, ${o.v}) → ${o.d}`).join(' · ')+'.','Votes retenus : '+points.slice(0,k).map(o=>o.l).join(', ')+'. La majorité détermine la classe.']}
 case 'Mémoire Argon2id':return ['Les vérifications ont lieu en même temps. Il faut additionner les besoins de mémoire de chacune.',`${n[1]} × ${n[0]} Mio = ${x.ans} Mio.`];
 case 'Coût des vérifications':return [`Les durées s’ajoutent car les opérations se suivent : ${n[0]} × ${n[1]} = ${n[0]*n[1]} ms.`,'Divise par 1 000 pour convertir les millisecondes en secondes.'];
 case 'Empreinte à la main':return ['Dans cette activité de calcul de reste, le texte déjà traité donne la valeur initiale 45.','Traite le chiffre des dizaines, puis celui des unités. À chaque étape, utilise le code du caractère et conserve le reste indiqué dans l’énoncé.'];
 case 'Lien suspect':return [raisons[x.t],`L’adresse à écarter est « ${x.d.split('\n')[+x.ans].slice(3)} ».`];
 }
 const lignes=x.d.split('\n').slice(1);
 const paires=x.paires||(['IA ou pas IA','Familles','Dates'].includes(x.t)?lignes.map((v,i)=>[v.replace(/^\d+\. /,''),a[i]]):[]);
 return [raisons[x.t],...paires.map(([mot,reponse])=>mot+' → '+reponse+'.')].filter(Boolean);
}
function commande(s){
 const opt={'-l':'-l donne le format détaillé pour ls ou compte les lignes pour wc.','-i':'-i ignore la casse.','-v':'-v inverse la sélection.','-n':'-n précise le nombre de lignes pour head et tail ou leur numéro pour grep.','-c':'-c compte les lignes correspondantes.','-r':'-r inverse le tri avec sort ou parcourt le contenu d’un dossier avec cp ou rm.','-p':'-p crée les répertoires parents manquants.','-w':'-w compte les mots.','-la':'-l détaille les fichiers et -a inclut les noms cachés.','-name':'-name limite les résultats aux noms demandés.','-type':'-type d sélectionne uniquement les dossiers.'};
 const actions={ls:'liste le contenu du dossier',cp:'copie la source vers la destination donnée en dernier',mv:'déplace ou renomme la source en utilisant le second chemin',mkdir:'crée un répertoire',rm:'supprime la cible indiquée dans le terminal simulé. Vérifie toujours le chemin',chmod:'change les permissions. Chaque chiffre additionne lecture (4), écriture (2) et exécution (1), dans l’ordre propriétaire, groupe, autres. u+x ajoute l’exécution au propriétaire',cat:'lit le texte du fichier',grep:'filtre les lignes selon un motif',wc:'compte des éléments de texte',head:'retient les premières lignes',tail:'retient les dernières lignes',find:'parcourt les dossiers à partir du chemin donné',ps:'affiche la liste des processus. La ligne d’en-tête compte aussi avec wc -l',tar:'regroupe les fichiers. c crée une archive et f annonce son nom',pwd:'affiche le chemin absolu du dossier courant',touch:'crée le fichier s’il manque ou actualise son horodatage',echo:'écrit ses arguments sur la sortie standard',sort:'trie les lignes',uniq:'regroupe les lignes identiques consécutives, d’où le tri préalable',tr:'remplace les caractères du premier ensemble par ceux du second',cut:'découpe chaque ligne avec le séparateur de -d et sélectionne le champ donné par -f',ln:'crée un lien. Avec -s le premier chemin est la cible, le second est le nom du lien',whoami:'affiche le nom de l’utilisateur effectif',cd:'change de répertoire. Le chemin .. désigne le parent'};
 const lignes=s.split('|').map((bloc,i)=>{
  const [nom,...args]=bloc.trim().split(/\s+/);
  return (i?'Le tube transmet le résultat à ':'La commande ')+nom+', qui '+actions[nom]+'. '+args.map(o=>opt[o]||'').filter(Boolean).join(' ');
 });
 if(s.includes('>'))lignes.push(s.includes('>>')?'La double redirection >> ajoute le résultat en fin de fichier sans effacer les lignes existantes.':'La redirection > enregistre le résultat dans le fichier et remplace son contenu précédent.');
 if(lignes.length===1)lignes.push('Lis la commande de gauche à droite. '+(s.includes(' ')?'Les arguments à transmettre après le nom de commande sont '+s.slice(s.indexOf(' ')+1)+'.':'Ici, la commande seule suffit. Aucun chemin supplémentaire n’est demandé.'));
 return lignes;
}
function pratique(x){
 const debut={
 'Titre et paragraphe':'Place le titre exact entre <h1> et </h1>. Referme ce titre avant de commencer un paragraphe <p> contenant une phrase.',
 'Liste':'Utilise ul comme conteneur de la liste non ordonnée. Place chaque entrée dans son propre li, directement sous ul. Le nombre de li doit correspondre à la consigne.',
 'Lien et image':'Écris la destination dans href et un texte cliquable entre les balises du lien. Pour l’image, src indique le fichier et alt fournit son équivalent textuel.',
 'Tableau':'Place les cellules th dans la première ligne tr du tableau. Crée ensuite une ligne tr par élément de données et utilise td pour ses valeurs. Le nombre demandé exclut l’en-tête.',
 'Formulaire':'Regroupe tous les contrôles dans form. Choisis le même identifiant pour for du label et id du champ texte. Utilise ensuite type="password" et ajoute un bouton.',
 'Couleur':'Cible le titre avec h1. La propriété color détermine la couleur des lettres. Pour le centrage du texte dans sa ligne, utilise text-align: center.',
 'Flexbox':'Donne la classe box au parent. Active display: flex sur ce parent puis justify-content: center pour placer les trois enfants au centre de l’axe horizontal.',
 'Boîte':'Cible .carte. Ajoute de l’espace entre le texte et sa bordure avec padding. La propriété border doit préciser à la fois l’épaisseur de 2px et le style solid.',
 'Sélecteurs':'Écris trois paragraphes et donne à un seul la classe important. La règle .important { font-weight: bold; } doit laisser les deux autres paragraphes à leur graisse normale.',
 'Grille':'Utilise display: grid puis repeat(3, 1fr) pour répartir également la largeur disponible après retrait des deux intervalles. Avec six enfants, on obtient deux rangées de trois cases.',
 'Fonction carré':'Déclare carre avant son appel. Dans cette fonction, $1 représente le premier argument. Multiplie cette valeur par elle-même dans une expression arithmétique.',
 'Pairs':'Commence à 2 et augmente le compteur de 2 à chaque tour. La condition <= inclut la borne haute demandée.',
 'Table':'Le multiplicateur parcourt les entiers de 1 à 10 inclus. Place echo dans la boucle afin de produire dix résultats, un par ligne.',
 'Fichier existant':'Le test -f vérifie que le chemin correspond à un fichier ordinaire. Sépare les crochets des arguments par des espaces. Affiche le résultat de la branche choisie avec echo.',
 'Fichiers .sh':'Initialise le compteur à 0 puis parcours le motif *.sh. Vérifie chaque chemin avant de compter, car le motif peut rester littéral en l’absence de correspondance.',
 'Menu case':'Lis la saisie, puis ouvre un bloc case. Termine chaque branche avec deux points-virgules. Le motif * placé en dernier capture les autres saisies.',
 'Somme et maximum':'Initialise la somme à 0 et le maximum au premier argument. Ainsi, même si tous les nombres sont négatifs, le maximum reste une valeur de la liste.',
 'Premier':'Teste les diviseurs à partir de 2 tant que leur carré ne dépasse pas n. Tout nombre composé a un facteur au plus égal à sa racine carrée. Un reste nul suffit à le reconnaître.',
 'Sauvegarde':'Crée le répertoire de destination avant la boucle. Parcours les fichiers texte, copie chacun vers la destination puis incrémente le compteur des copies réussies.',
 'Compteur':'Initialise la valeur hors du gestionnaire de clic pour la conserver. À chaque clic, ajoute le pas puis actualise le texte du résultat.',
 'Addition':'Lis les deux champs au clic et convertis chaque valeur avec Number avant le signe +. Sinon, deux chaînes seraient accolées.',
 'Ajouter à la liste':'Crée un nouvel élément li à chaque clic, renseigne son texte puis ajoute-le à la liste sans écraser les éléments précédents.',
 'Masquer':'Inverse la propriété hidden au clic. Le second clic rétablit la valeur d’origine.',
 'Liste de tâches':'Ignore le texte vide, ajoute un élément par saisie valide et recalcule le nombre après chaque ajout ou suppression.',
 'Validation':'Intercepte la soumission pour éviter le rechargement. Teste ensuite la présence du caractère demandé et actualise le résultat.',
 'Factorielle':'Multiplie les entiers de 2 à la borne demandée en partant de 1.',
 'Somme':'Pars de 0. Ajoute la valeur du compteur à chaque tour, puis affiche le cumul en dehors de la boucle.',
 'Arguments':'Le nombre de paramètres est dans $#. La forme "$@" conserve les arguments contenant des espaces.',
 'Maximum':'Lis les deux valeurs et compare-les comme des entiers avec -gt. Si le premier ne dépasse pas le second, retourne le second.',
 'Compte à rebours':'Initialise le compteur à la borne haute. Affiche sa valeur avant de la diminuer pour inclure 1 sans afficher 0.',
 'Pair ou impair':'Calcule le reste de la division par 2. Il est nul pour un entier pair et vaut 1 ou −1 pour un entier impair.',
 'Répertoire ou fichier':'Teste -d pour un dossier puis -f pour un fichier. Utilise des guillemets autour du chemin pour préserver les espaces.'
 };
 const hints=x.need.map(([nom])=>nom).join(' · ');
 const expr=x.ans.includes('<style>')?'Identifie le sélecteur qui cible les éléments demandés. Applique les propriétés CSS entre accolades et vérifie le rendu dans l’aperçu.':'Commence par la structure HTML. Respecte les relations parent-enfant et les noms des attributs indiqués.';
 return [debut[x.t]||(x.kind==='web'?expr:'Relève les valeurs de départ et choisis une boucle pour répéter un calcul ou un test pour distinguer les cas.'),'Contrôles demandés : '+hints+'.',x.kind==='web'?'Compare l’aperçu au résultat attendu. Pour un bouton, teste plusieurs clics afin de vérifier que son comportement reste correct.':'Dans la solution, repère les affectations, puis suis les variables jusqu’à la commande qui affiche le résultat. Le vérificateur contrôle la structure du script, son exécution reste à tester.'];
}
function reponseModele(x,c){
 const exemple=x.c?`<h4>Vérification sur les données de l’exercice</h4><table><thead><tr><th>Entrées</th><th>Sortie attendue</th></tr></thead><tbody>${x.c.map(([a,b])=>`<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</tbody></table>`:'';
 const rep=x.c?(c==='py'?python(x):pseudo(x)):x.ans;
 return `<h4>Comment résoudre l’exercice</h4><ol class="calcul">${explication(x).map(l=>`<li>${esc(l)}</li>`).join('')}</ol><h4>${x.kind==='ia'?'Réponse attendue':'Une solution possible'}</h4><pre>${esc(rep)}</pre>${exemple}`;
}
function atelier(c,i,neuf=false){
 const zone=$('#atelier');
 if(!zone)return;
 const proposer=({x,fiche,reprise,obsolete,autreProfil})=>{
  const code=!!x.c||x.kind==='web'||x.kind==='sh';
  zone.dataset.essai=fiche.id;
  zone.innerHTML=`<div class="entete34"><span>EXERCICE D’APPLICATION</span><button id="mesEssais34">Mes exercices</button></div>
  <h3>${esc(x.t)}</h3><p class="enonce">${esc(x.d)}</p>
  ${x.c?`<p>Exemple d’entrée · <code>${esc(x.c[0][0])}</code></p>`:''}
  ${aideExercice(x,c,i)}
  <label for="essai">${code?'Écris ton programme':'Ta réponse'} · Entraînement sans note</label>
  <textarea id="essai" rows="${code?7:3}" spellcheck="false" autocapitalize="off" aria-label="Réponse à l’exercice"></textarea>
  <div class="suivi34"><span id="sauve34" role="status"></span><button type="button" id="vider34">Effacer</button></div>
  <div class="controle34"><button id="verifier" class="p">Vérifier ma réponse</button><button id="aider">${icone('tuteur')} Un indice</button></div>
  <pre role="status" hidden id="verdict"></pre>
  <details><summary>Voir le corrigé pas à pas</summary>${reponseModele(x,c)}</details>
  <button id="autre">Autre exercice du chapitre →</button>`;
  const champ=$('#essai'),out=$('#verdict'),bouton=$('#verifier'),effacer=$('#vider34'),info=$('#sauve34'),autre=$('#autre');
  let souci='',reussi=false;
  champ.value=fiche.texte;
  symboles(champ,x.kind==='ia'?'math':c);
  zone.sujet=x;
  $('#aider').onclick=()=>ouvrirTuteur(c,i,true);
  $('#mesEssais34').onclick=exercices.ouvrir;
  function etat(texte){
   info.textContent=souci||texte;
   info.classList.toggle('probleme34',!!souci);
   effacer.disabled=!champ.value&&!fiche.erreur;
   exercices.actualiser();
  }
  if(obsolete)etat('Le sujet a changé. Ton ancien essai reste dans Mes exercices.');
  else if(autreProfil)etat('Essai introuvable. Voici le dernier essai de ce profil pour ce chapitre.');
  else if(reprise)etat(fiche.erreur?'À corriger · Essai retrouvé':'Brouillon retrouvé');
  else etat('Sauvegarde automatique sur cet appareil');
  function sauver(){
   fiche.texte=champ.value;
   souci=exercices.enregistrer(fiche);
   etat(fiche.erreur?'À corriger · Essai enregistré':fiche.texte.trim()?'Brouillon enregistré':'Sauvegarde automatique sur cet appareil');
  }
  champ.addEventListener('input',()=>{
   reussi=false;out.hidden=true;sauver();
  });
  effacer.onclick=()=>{
   if(!confirm('Effacer cette réponse et la retirer de Mes exercices ?'))return;
   fiche.erreur=false;champ.value='';champ.dispatchEvent(new Event('input'));champ.focus();
  };
  function verdict(ok,texte){
   if(!champ.isConnected)return;
   out.hidden=false;out.dataset.issue=ok?'ok':'erreur';out.textContent=texte;
   if(ok){
    fiche.erreur=false;
    souci=exercices.retirer(fiche.id)?'':'Impossible de retirer cet essai du stockage local.';
    exercices.adresse(null);
    etat('Exercice réussi · Retiré de la liste');
    if(!reussi)window.mina?.('bravo');
    reussi=true;
   }else{
    fiche.erreur=true;sauver();
   }
   if(out.getBoundingClientRect().bottom>innerHeight-84)out.scrollIntoView({block:'center',behavior:'instant'});
  }
  bouton.onclick=async()=>{
   const val=champ.value;
   out.hidden=false;out.removeAttribute('data-issue');
   if(!val.trim()){out.textContent='Écris d’abord ta réponse.';champ.focus();return}
   bouton.disabled=autre.disabled=effacer.disabled=true;
   champ.readOnly=true;out.textContent='Vérification en cours…';
   const actuel=()=>champ.isConnected&&champ.value===val;
   try{
    if(x.c){
     let n=0;
     for(const [entree,attendu] of x.c){
      const resultat=await (c==='py'?python_run(val,entree.split(' ')):run(val,entree));
      if(!actuel())return;
      if(!same(resultat,attendu)){
       verdict(false,`Test ${n+1} sur ${x.c.length} à corriger\nEntrée · ${entree}\nTa sortie · ${resultat||'(vide)'}\nRésultat attendu · ${attendu}\n\n${resultat.trim()?'Refais les calculs avec cette entrée et vérifie l’ordre des valeurs affichées.':'Vérifie que ton programme affiche le résultat avec '+(c==='py'?'print().':'Écrire().')}`);
       return;
      }
      n++;
     }
     verdict(true,`Bravo, les ${n} tests sont réussis !`);
    }else if(x.need){
     const tests=await grade(x,val);
     if(!actuel())return;
     const n=tests.filter(([,ok])=>ok).length;
     verdict(n===tests.length,`${n} / ${tests.length} critères respectés\n`+tests.map(([label,ok])=>(ok?'✓ ':'À revoir · ')+label).join('\n')+(x.kind==='sh'?'\nVérification de la structure du script uniquement.':''));
    }else{
     const ok=x.rx?new RegExp('^(?:'+x.rx+')$').test(val.trim().replace(/\s+/g,' ')):juste(x,val);
     verdict(ok,ok?'Bonne réponse !':'Vérifie l’ordre et le format des valeurs. Tu peux demander un indice ou ouvrir le corrigé.');
    }
   }catch(e){if(actuel())verdict(false,e.message||'Vérification impossible. Réessaie.')}
   finally{bouton.disabled=autre.disabled=false;champ.readOnly=false;effacer.disabled=!champ.value&&!fiche.erreur}
  };
  champ.addEventListener('keydown',e=>{
   if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&!e.isComposing){e.preventDefault();bouton.click()}
  });
  autre.onclick=()=>{
   if(souci&&!confirm('Ta réponse n’a pas été enregistrée. Changer quand même d’exercice ?'))return;
   exercices.adresse(null);
   proposer(exercices.nouveau(c,i,x.t));exercices.rejoindre();
  };
 };
 proposer(neuf?exercices.nouveau(c,i):exercices.retrouver(c,i));
}
function correction(){
 const lignes=L[S.i][2].map((x,k)=>`<details ${k?'':'open'}><summary><b>${k+1}. ${esc(x.t)}</b><small>${S.sc[k]} %</small></summary>
 <p class="enonce">${esc(x.d)}</p><h4>Ta réponse</h4><pre>${esc(db.code[S.i+'-'+k]||'Aucune réponse')}</pre>${reponseModele(x,C)}</details>`);
 const qcm=S.q?.map(([q,choix,bon],i)=>`<details><summary><b>${i+1}. ${esc(q)}</b><small>${S.qa[i]===bon?'Réussi':'À revoir'}</small></summary>
 <p>Ta réponse · ${esc(choix[S.qa[i]]??'Aucune')}</p><p class="solution">Réponse attendue · ${esc(choix[bon])}</p>${rappel(q,choix[bon],C)}</details>`).join('');
 return `<section class="bilan"><h3>Corrigé détaillé</h3>${lignes.join('')}${qcm?'<h3>Questions à choix multiples</h3>'+qcm:''}</section>`;
}
function rappel(question,bon,c){
 const texte=rappels[c]?.[question];
 return texte?`<p><strong>Pourquoi ?</strong> ${esc(texte)}</p>`:'';
}
