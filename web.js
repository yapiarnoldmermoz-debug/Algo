// Trois étapes autonomes pour fabriquer une liste de révision.
const approfondirWeb=[
[
['Comment le navigateur construit-il la page ?','Le serveur envoie du texte HTML. Le navigateur transforme les éléments imbriqués en un arbre, le DOM. Dans cet exemple, le titre et le paragraphe sont deux enfants de main. head contient les réglages de la page. body contient ce que tu lis.','<!doctype html>\n<html lang="fr">\n  <head>\n    <meta charset="utf-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1">\n    <title>Mon carnet</title>\n  </head>\n  <body>\n    <main>\n      <h1>Mes révisions</h1>\n      <p>Objectif du jour</p>\n    </main>\n  </body>\n</html>','title nomme l’onglet. h1 annonce le sujet dans la page. lang aide notamment les lecteurs d’écran à prononcer le français. Le réglage viewport permet au navigateur mobile de travailler avec la largeur de l’appareil.'],
['Quelle balise choisir pour un lien, une image ou une action ?','Commence par le rôle de l’élément. Un lien avec href mène à une destination. Un bouton lance une action. Une image informative a besoin d’un texte alternatif qui transmet son information.','<a href="cours.html">Lire le cours</a>\n<img src="courbe.png" alt="Les résultats passent de 8 à 14 sur 20.">\n<button type="button">Afficher la suite</button>','Le navigateur cherche cours.html dans le dossier de la page actuelle. img est un élément vide. Pour une décoration, écris alt="". Pour ajouter un comportement au bouton, on utilisera JavaScript.'],
['Quand employer une liste ou un tableau ?','Choisis ul pour un ensemble sans ordre, ol pour une suite d’étapes. Chaque élément de liste est un li. Un tableau convient lorsque le croisement d’une ligne et d’une colonne donne une information.','<table>\n  <caption>Résultats du lundi</caption>\n  <tr><th scope="col">Matière</th><th scope="col">Note</th></tr>\n  <tr><th scope="row">Web</th><td>14</td></tr>\n</table>','Le 14 prend son sens avec les en-têtes Web et Note. th désigne un en-tête, td une donnée et tr une ligne. Pour aligner des éléments décoratifs, utilise le CSS.']
],
[
['Pourquoi mon style ne s’applique-t-il pas ?','Lis .fiche p comme « les paragraphes situés dans un élément de classe fiche ». Le point indique une classe réutilisable. Le symbole # cible un identifiant unique. Les accolades regroupent les déclarations.','<style>\n  p { color: navy; }\n  .fiche p { color: teal; }\n  .fiche p { color: purple; }\n</style>\n<section class="fiche"><p>Réviser le DOM</p></section>','Dans cette feuille, les deux règles .fiche p sont plus spécifiques que p. À spécificité égale et dans les mêmes conditions de cascade, la dernière déclaration gagne. Le texte devient violet.'],
['Comment placer les éléments sur deux axes ?','Flexbox organise les enfants directs du conteneur. Avec une écriture horizontale et flex-direction: row, l’axe principal suit la ligne. justify-content répartit la place libre sur cet axe. align-items règle la position dans l’autre direction.','.outils {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}','Pour deux boutons de 90 px qui ne rétrécissent pas dans une ligne de 210 px, l’intervalle final atteint 30 px. Sur une ligne de 180 px, les boutons et les 12 px minimum ne tiennent plus. Le second passe à la ligne.'],
['Comment adapter une grille au téléphone ?','Grid organise à la fois les lignes et les colonnes. Commence avec une colonne. Quand la largeur de la fenêtre atteint 640 px, la règle @media active deux colonnes égales.','.cartes {\n  display: grid;\n  gap: 16px;\n  grid-template-columns: 1fr;\n}\n@media (min-width: 640px) {\n  .cartes { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}','Pour une grille de 700 px sur un écran assez large, retire les 16 px du milieu. Chaque colonne reçoit 342 px. minmax(0, 1fr) permet aux pistes de rétrécir. Si le texte contient un mot très long, ajoute overflow-wrap: anywhere sur la carte.']
],
[
['Pourquoi querySelector renvoie-t-il null ?','Le DOM est la représentation de la page en mémoire. querySelector prend un sélecteur CSS et renvoie le premier élément correspondant. Si l’élément manque ou si le script s’exécute avant la lecture du HTML, le résultat est null.','<p id="etat">En attente</p>\n<script>\n  const etat = document.querySelector("#etat");\n  etat.textContent = "Prêt";\n</script>','Le # indique un id. Pour une classe, écris .etat. Place le script après les éléments concernés ou charge un fichier externe avec defer. Avec querySelectorAll tu obtiens une liste de correspondances.'],
['Quand une fonction de clic se lance-t-elle ?','addEventListener associe une fonction à un événement. Quand le navigateur observe cet événement, il appelle la fonction et lui fournit un objet qui décrit ce qui vient de se passer.','let clics = 0;\nfunction compter(event) {\n  clics += 1;\n  event.currentTarget.textContent = clics;\n}\nbouton.addEventListener("click", compter);','Ici bouton doit déjà désigner un élément. Écris compter sans parenthèses pour fournir la fonction. Avec compter(), tu l’appellerais immédiatement sans lui passer l’événement attendu.'],
['Comment ajouter une tâche sans effacer les précédentes ?','Sépare la saisie, la validation et la mise à jour. trim() retire les espaces aux deux extrémités. Une valeur vide doit arrêter le traitement. Fabrique ensuite un élément li pour chaque nouvelle tâche.','const texte = champ.value.trim();\nif (texte) {\n  const ligne = document.createElement("li");\n  ligne.textContent = texte;\n  liste.append(ligne);\n}','champ et liste sont ici les deux éléments déjà sélectionnés. Grâce à textContent, le texte saisi reste du texte, même s’il contient des signes < ou >. append ajoute le nouvel enfant à la fin de la liste.']
]];
function leconWeb(i){
 return `<section class="concepts"><h3>Comprendre par la pratique</h3>${approfondirWeb[i].map(([titre,texte,code,bilan],n)=>`<details ${n===0?'open':''}><summary>${esc(titre)}</summary><p>${esc(texte)}</p><pre>${esc(code)}</pre><p>${esc(bilan)}</p></details>`).join('')}</section>`;
}
const baseCarnet=`<main>
  <h1>Mon carnet</h1>
  <form id="ajout">
    <label for="sujet">Sujet à réviser</label>
    <div class="ligne">
      <input id="sujet" required>
      <button>Ajouter</button>
    </div>
  </form>
  <ul id="liste">
    <li>Lire un formulaire HTML</li>
  </ul>
</main>`;
const styleCarnet=`<style>
  * { box-sizing: border-box; }
  body { font: 16px system-ui; color: #27265c; }
  main { padding: 10px; }
  h1 { font-size: 21px; }
  .ligne {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 6px;
  }
  input, button {
    padding: 9px;
    border: 1px solid #bab9ef;
    border-radius: 8px;
    font: inherit;
  }
  input { min-width: 0; flex: 1 1 130px; }
  button { color: white; background: #4942ce; }
  li { overflow-wrap: anywhere; }
</style>`;
const actionCarnet=`<script>
  const form = document.querySelector("#ajout");
  const champ = document.querySelector("#sujet");
  const liste = document.querySelector("#liste");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const sujet = champ.value.trim();
    if (!sujet) return;
    const ligne = document.createElement("li");
    ligne.textContent = sujet;
    liste.append(ligne);
    champ.value = "";
    champ.focus();
  });
</script>`;
function projetWeb(i){
 const sources=[baseCarnet,styleCarnet,actionCarnet],noms=['HTML','CSS','JavaScript'];
 const missions=[
 'Ajoute un deuxième li sous le premier. Lance l’aperçu puis touche l’étiquette du champ. Le curseur doit arriver dans la zone de saisie.',
 'Remplace gap: 8px par gap: 20px et change la couleur du bouton. Observe le résultat, puis essaie flex-direction: column dans .ligne.',
 'Ajoute deux sujets par Entrée et par clic. Change liste.append(ligne) en liste.prepend(ligne), relance et observe dans quel ordre les sujets apparaissent.'
 ];
 const zone=$('#projet');
 zone.innerHTML=`<span class="kicker">Projet web · Étape ${i+1} sur 3</span><h3>Mon carnet de révision</h3>
 <p>${missions[i]}</p><small>Chaque étape repart d’une base fonctionnelle. ${i<2?'L’ajout interactif sera activé à l’étape JavaScript. ':''}Seul le code modifié est sauvegardé dans ce navigateur.</small>
 <label for="sourceWeb"><b>${noms[i]} à modifier</b></label>
 <textarea id="sourceWeb" spellcheck="false" autocapitalize="off" autocorrect="off"></textarea>
 <div class="liensFiche"><button id="apercu" class="p">Lancer l’aperçu</button><button id="origine">Code de départ</button></div>
 <small id="enregistre" role="status"></small>
 <iframe id="rendu" title="Aperçu du carnet de révision" sandbox="allow-scripts"></iframe>
 <small>Le carnet fonctionne ici en local. Son contenu est remis à zéro à chaque lancement.</small>`;
 const edit=$('#sourceWeb'),cle='carnetWeb'+i,statut=$('#enregistre');
 edit.value=sources[i];symboles(edit,'web');
 const peindre=code=>{
  const rendu=sources.slice(0,i+1);rendu[i]=code;
  frame('<meta name="viewport" content="width=device-width, initial-scale=1">'+rendu.join('\n'),$('#rendu'),i===2);
 };
 peindre(edit.value);
 try{
  const saved=localStorage.getItem(cle);
  if(saved!==null&&saved!==edit.value){edit.value=saved;statut.textContent='Brouillon retrouvé. Lance l’aperçu pour le tester.'}
 }catch{}
 edit.oninput=()=>{try{localStorage.setItem(cle,edit.value);statut.textContent='Brouillon enregistré.'}catch{statut.textContent='Enregistrement indisponible.'}};
 $('#apercu').onclick=()=>{peindre(edit.value);statut.textContent='Aperçu actualisé.';$('#rendu').scrollIntoView({block:'nearest'})};
 $('#origine').onclick=()=>{
  if(edit.value!==sources[i]&&!confirm('Remplacer ton code par le code de départ ?'))return;
  edit.value=sources[i];edit.dispatchEvent(new Event("input"));peindre(edit.value);
 };
 $('#tester').onclick=()=>zone.scrollIntoView();
}
