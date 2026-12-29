// La recherche et les quiz s'exécutent dans l'onglet, sans appel à un service.
const ouvrirTuteur=(()=>{
 let active,corpus;
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}0-9]+/gu,' ').trim();
 const commun=new Set('bonjour salut bonsoir bonjour expliquez expliquer stp aimerais voudrais pourrais detail details detailler va notion signifie peu exemple simple comprends comprend suis doit une en il si un de du la le tu me les sur se elle on ai peux avec et est toi ca fait faire sert ai marche fonctionne fonctionnement mon pour peu son mon tu donc des moi mes mon ma nos quels quel quelle quelles comment pourquoi explique expliquer donc donner donne exemple dans cest que qui quoi avec est les par pour pas ton aux peux peut veut sert faire jai suis comprends comprendre cette tres sur aide pourrais bien entre difference avoir fais svp plus comme autre vaut tous dire exercice cours'.split(' '));
 const mots=texte=>[...new Set(norm(texte).split(' ').filter(w=>w.length>1&&!commun.has(w)).map(w=>w.length>4?w.replace(/s$/,''):w))];
 // Vocabulaire des chapitres, puis index pondéré des exemples et des réponses du cours.
 const reperes={
 web:['html balise attribut lien image formulaire input label titre liste href alt tableau','css style position flexbox flex grille grid centrer padding marge border margin responsive aligner','javascript js dom clic click bouton evenement queryselector texte submit fonction addeventlistener'],
 algo:['variable affectation permutation div mod','condition si alors sinon','boucle tantque repeter pour compteur','tableau case indice maximum','fonction procedure recursivite arret factorielle','tri dichotomie complexite recherche'],
 py:['python input print int float chaine conversion','if else elif indentation','range boucle while for pas','liste dictionnaire append cle','def return recursion none','premier binaire diviseur'],
 lx:['linux commande tube fichier dossier grep chemin','bash script argument dollar shell boucle'],
 en:['anglais materiel memoire','anglais logiciel erreur programmation','anglais reseau internet','anglais ia securite','anglais documentation ecriture','anglais grammaire present simple','anglais communication traduction'],
 alg:['matrice multiplication produit','determinant systeme cramer','espace vectoriel base dimension','application lineaire noyau rang image'],
 proba:['denombrement combinaison arrangement','probabilite evenement intersection union','conditionnelle sachant bayes','esperance variance loi'],
 ia:['ia intelligence artificielle classification','bfs dfs recherche graphe','logique implication raisonnement','apprentissage validation knn donnees'],
 hyg:['phishing hameconnage','mot passe authentification','donnees protection sauvegarde','incident signalement']
 };
 function indexer(){
  const fiches=[],df=new Map();
  function ajouter(c,i,titre,texte,score=1){
   const forts=mots(titre),tous=new Set([...forts,...mots(texte)]);
   for(const w of tous)df.set(w,1+(df.get(w)||0));
   fiches.push({c,i,titre,texte,forts,tous,score});
  }
  ajouter('web',0,'différence html css javascript','HTML donne un rôle au contenu. CSS règle sa présentation. JavaScript gère les interactions.\n\nDans le carnet, HTML crée le bouton, CSS lui donne sa couleur et JavaScript ajoute une ligne quand tu valides.',1.25);
  ajouter('web',1,'centrer centre css flexbox aligner horizontal vertical','Pour centrer un élément, donne une hauteur au parent puis applique-lui ces règles.\n\n.parent {\n  display: flex;\n  min-height: 180px;\n  justify-content: center;\n  align-items: center;\n}\n\nEn ligne, justify-content agit horizontalement et align-items verticalement. En colonne, les rôles s’inversent. Pour le texte seul, essaie text-align: center.',1.28);
  ajouter('web',1,'padding margin marge différence','Le padding est entre le contenu et la bordure. La marge (margin) est à l’extérieur.\n\n.carte { padding: 12px; margin: 8px; }\nLe texte est à 12 px du bord intérieur. Pour voir l’effet de la marge, place deux cartes côte à côte.',1.22);
  ajouter('web',0,'html balise attribut','HTML organise le contenu d’une page avec des éléments. Dans <a href="cours.html">Réviser</a>, <a> crée le lien et href donne sa destination. « Réviser » est le texte sur lequel on clique.',1.08);
  ajouter('web',2,'javascript js evenement clic bouton click','JavaScript permet de réagir à un geste. Sélectionne le bouton, puis indique la fonction à appeler au clic.\n\nconst b = document.querySelector("button");\nb.addEventListener("click", () => {\n  b.textContent = "Bravo !";\n});\n\nPlace ce code après le bouton dans une balise script.',1.15);
  ajouter('py',2,'range boucle python for borne','range(début, fin, pas) génère des entiers sans inclure la borne de fin.\n\nfor i in range(1, 6, 2):\n    print(i)\n\nTu pars de 1 puis tu avances de 2. Tu affiches 1, 3 et 5. Le candidat suivant, 7, dépasse 6.',1.2);
  ajouter('algo',2,'boucle tantque tant que repeter pour différence','Une boucle répète un bloc. Utilise Pour si le nombre de tours est connu. TantQue vérifie la condition avant chaque tour. Répéter la vérifie après.\n\nPour i de 1 à 3 Faire\n  Écrire(i)\nFinPour\n\nLa sortie est 1, puis 2, puis 3.',1.25);
  for(const c of Object.keys(BOOK)){
   DETAIL[c].forEach((d,i)=>{
    ajouter(c,i,chapitres[c][i]+' '+reperes[c][i],d[0]+'\n\n'+d[3]);
    const [titre,texte]=casConcrets[c][i];ajouter(c,i,titre,texte,.94);
    if(c==='web')for(const [t,s,code,bilan] of approfondirWeb[i])ajouter(c,i,t,s+'\n\n'+code+'\n\n'+bilan,1.08);
   });
   for(const [titre,texte] of Object.entries(rappels[c]))ajouter(c,null,titre,texte,.89);
  }
  return {fiches,df};
 }
 // Les formulations fréquentes et les relances gardent la notion, même si la langue change.
 function notion(v,c,i){
  const py=/\b(python|py|elif|indentation|range|print|def)\b/.test(v);
  const algo=/\b(algorithmique|algorithmes?|algo|pseudo code)\b/.test(v);
  const js=/\b(javascript|js)\b/.test(v);
  const web=js||c==='web'&&i===2&&!py&&!algo;
  if(/\bfor\b/.test(v)&&/\bwhile\b/.test(v)){
   if(web)return {c:'web',i:2,texte:'En JavaScript, for rassemble le départ, le test et le changement du compteur. while vérifie seulement un test avant chaque tour.\n\nfor (let i=1; i<=3; i++) console.log(i);\n\nlet n=1;\nwhile (n<=3) {\n  console.log(n);\n  n++;\n}\n\nLes deux affichent 1, 2, 3. Sans n++, le test resterait vrai indéfiniment.'};
   return {c:'py',i:2,texte:'En Python, for parcourt des éléments, par exemple les nombres de range. while continue tant qu’une condition est vraie. Choisis while quand l’arrêt dépend d’un événement, par exemple une réponse correcte.\n\nfor i in range(1, 4):\n    print(i)\n\ni = 1\nwhile i <= 3:\n    print(i)\n    i += 1\n\nLes deux affichent 1, 2, 3. range exclut 4. Avec while, i passe à 4 et le test devient faux. Que se passe-t-il si tu oublies i += 1 ?'};
  }
  if(/\breturn\b/.test(v)&&/\bprint\b/.test(v))return {c:'py',i:4,texte:'print affiche un résultat à l’écran. return termine une fonction et transmet sa valeur au code qui l’appelle.\n\ndef double(n):\n    return 2 * n\n\nx = double(3)\nprint(x + 1)\n\nx reçoit 6 et le programme affiche 7. Si tu remplaces return par print(2 * n), tu verras 6 mais x vaudra None. Le calcul x + 1 échouera.'};
  if(/\b(indentationerror|indentation)\b/.test(v))return {c:'py',i:1,texte:'En Python, le décalage en début de ligne indique les instructions qui vont ensemble. Après les deux-points, décale le bloc de quatre espaces.\n\nif note >= 10:\n    print("Admis")\nprint("Fin")\n\nAvec 8, seul « Fin » apparaît. Ne mélange pas tabulations et espaces.'};
  if(/\b(nameerror|typeerror|indexerror|valueerror|zerodivisionerror)\b/.test(v)){
   const [j,msg]=v.includes('nameerror')?[0,'NameError indique un nom inconnu. Vérifie la casse et l’ordre des affectations. Définis note = 12 avant print(note).']:v.includes('indexerror')?[3,'IndexError indique une position absente. Pour t = [4, 9], t[0] vaut 4 et t[1] vaut 9. t[2] dépasse la liste.']:v.includes('valueerror')?[0,'ValueError indique une valeur inadaptée. int("abc") échoue. Vérifie ta saisie avant la conversion.']:v.includes('zerodivisionerror')?[1,'Le diviseur vaut zéro. Vérifie if b != 0: avant de calculer a / b.']:[0,'TypeError signale des types incompatibles. input() renvoie du texte. Convertis-le avant un calcul avec n = int(input()) si tu attends un entier.'];
   return {c:'py',i:j,texte:msg+'\n\nCommence par la dernière ligne de l’erreur puis relis la ligne de ton programme indiquée juste au-dessus.'};
  }
  if(web&&/\b(boucles?|for|while)\b/.test(v))return {c:'web',i:2,texte:'Une boucle répète des instructions. En JavaScript, ce code affiche les nombres de 1 à 3.\n\nfor (let i = 1; i <= 3; i++) {\n  console.log(i);\n}\n\nLe compteur commence à 1. Le test i <= 3 est vérifié avant chaque tour. Après l’affichage, i++ ajoute 1. Le compteur atteint 4 et la boucle s’arrête.'};
  if(web&&/\b(variables?|fonctions?|tableaux?)\b/.test(v))return {c:'web',i:2,texte:'En JavaScript, const nomme une valeur, let autorise une nouvelle affectation. Les indices d’un tableau commencent à zéro.\n\nconst notes = [12, 16];\nfunction moyenne(t) {\n  return (t[0] + t[1]) / 2;\n}\nconsole.log(moyenne(notes));\n\nLa fonction reçoit le tableau, calcule (12 + 16) / 2 puis renvoie 14.'};
  const mat=py||!web&&!algo&&/\b(if|else|for|while)\b/.test(v)&&!/\b(label|html|bash|linux)\b/.test(v)?'py':algo?'algo':js?'web':c;
  const theme=/\b(conditions?|conditionnel(?:le)?s?|if|elif|sinon|sinonsi|else|si alors|finsi)\b/.test(v)&&!/(probabilite|bayes|sachant)/.test(v)?1:
   /\b(boucles?|tant ?que|while|repeter|iteration|for)\b/.test(v)&&!/\b(range|label|html|bash|linux)\b/.test(v)?2:
   /\b(variables?|affectation)\b/.test(v)&&!/\b(aleatoire|proba|probabilite|bash)\b/.test(v)?0:
   /\b(tableaux?|listes?|dictionnaire)\b/.test(v)&&!/\b(html|css|web|tri)\b/.test(v)?3:
   /\b(recursif|recursivite|recursive|fonctions?|procedures?)\b/.test(v)&&!/\b(linaire|lineaire|application|web|bash|linux)\b/.test(v)?4:
   /\b(dichotomie|dichotomique)\b/.test(v)?5:null;
  let rang=theme;
  if(rang===null&&(py||algo||js)&&['algo','py'].includes(c)&&/^(et |montre |fais |pareil |comment |maintenant )?(ca |la meme chose )?(en |avec )?(python|py|algo|algorithmique|pseudo code|javascript|js)$/.test(v))rang=i;
  if(rang===null)return null;
  if(js&&rang===2)return notion('boucle en javascript','web',2);
  if(js&&[0,3,4].includes(rang))return notion('variables en javascript','web',2);
  if(web&&rang===1)return {c:'web',i:2,texte:'En JavaScript, if choisit le bloc à exécuter selon le résultat du test.\n\nif (note >= 10) {\n  console.log("Admis");\n} else {\n  console.log("À revoir");\n}\n\nAvec 10, le test est vrai. Avec 9, il est faux. Le signe = affecte une valeur, === compare sans convertir les types.'};
  if(!py&&!algo&&(c==='web'&&rang===3||c==='lx'&&rang!==1))return null;
  const langue=mat==='py'?'py':'algo';
  const d=DETAIL[langue][rang];
  let texte=d[0]+'\n\n'+d[1]+'\n\n'+d[2];
  if(rang===1){
   const exemple=langue==='py'?
    'if note >= 16:\n    print("Très bien")\nelif note >= 10:\n    print("Admis")\nelse:\n    print("À revoir")':
    'Si note ≥ 16 Alors\n  Écrire("Très bien")\nSinonSi note ≥ 10 Alors\n  Écrire("Admis")\nSinon\n  Écrire("À revoir")\nFinSi';
   texte='Une condition est un test qui donne vrai ou faux. Imagine que tu dois afficher une mention en fonction de la note.\n\n'+exemple+
    '\n\nAvec 12, le premier test échoue. Le deuxième réussit, donc on affiche « Admis » et on s’arrête à cette branche.\nAvec 16, le premier test réussit déjà. On affiche « Très bien ».\n\n'+
    (langue==='py'?'En Python, les deux-points et l’indentation délimitent chaque bloc.':'Teste la mention la plus élevée en premier. Sinon, une note de 16 pourrait être classée « Admis ».')+
    '\n\nÀ toi de jouer. Que va afficher ce programme pour une note de 9 ?';
  }
  return {c:langue,i:rang,texte,defi:rang===1};
 }
 function corrigerSaisie(v){
  const options=['conditions','condition','boucles','boucle','matrices','matrice','python','variables','tableaux','javascript','algorithme','algorithmique','recursivite','probabilites','fonctions','dictionnaire','dichotomie','determinant','flexbox','flashcards','apprentissage','hameconnage'];
  function proche(w,t){
   if(Math.abs(w.length-t.length)>1)return false;
   if(w.length!==t.length){
    const [long,court]=w.length>t.length?[w,t]:[t,w];
    for(let j=0;j<long.length;j++)if(long.slice(0,j)+long.slice(j+1)===court)return true;
    return false;
   }
   const dif=[];
   for(let j=0;j<w.length;j++)if(w[j]!==t[j])dif.push(j);
   return dif.length===1||(dif.length===2&&dif[1]===dif[0]+1&&w[dif[0]]===t[dif[1]]&&w[dif[1]]===t[dif[0]]);
  }
  return v.split(' ').map(w=>w.length<5||options.includes(w)?w:options.find(t=>proche(w,t))||w).join(' ');
 }

 function trouver(question,c,i){
  const cible=notion(norm(question),c,i);
  if(cible)return cible;
  if(!corpus)corpus=indexer();
  const keys=mots(question),{fiches,df}=corpus;
  let best=0,choix;
  const mat=keys.some(w=>['html','css','web','javascript','flexbox','dom','js'].includes(w))?'web':
   keys.some(w=>['python','py','range','elif'].includes(w))?'py':
   keys.some(w=>['algo','algorithmique','algorithme'].includes(w))?'algo':
   keys.some(w=>['anglais','traduire'].includes(w))?'en':
   keys.some(w=>['probabilite','proba'].includes(w))?'proba':
   keys.some(w=>['ia','bfs','dfs'].includes(w))?'ia':
   keys.some(w=>['linux','bash'].includes(w))?'lx':
   keys.some(w=>['matrice','algebre'].includes(w))?'alg':null;
  if(mat&&keys.length===1&&['py','python','algo','algorithmique','web','linux','anglais','javascript','js','html','css','ia','proba','algebre'].includes(keys[0])){
   const i=keys[0]==='css'?1:['javascript','js'].includes(keys[0])?2:0;
   return {c:mat,i,texte:DETAIL[mat][i][0]+'\n\n'+DETAIL[mat][i][1]};
  }
  const precis=keys.filter(k=>!['python','py','algo','algorithmique','web','anglais','linux','javascript','js'].includes(k));
  const retenus=precis.length?precis:keys;
  for(const row of fiches){
   if(mat&&row.c!==mat)continue;
   let score=0;
   for(const w of retenus){
    if(!row.tous.has(w))continue;
    score+=Math.log(1+fiches.length/df.get(w))*(row.forts.includes(w)?2:1);
   }
   score*=row.score*(row.c===(mat||c)?1.25:1)*(row.c===c&&row.i===i?1.06:1);
   if(score>best){choix=row;best=score}
  }
  return choix;
 }
 const langue={expectedInputs:[{type:'text',languages:['fr']}],expectedOutputs:[{type:'text',languages:['fr']}]};
 return function ouvrir(c,i=0,indice=false){
  const mission=document.getElementById('mission');
  const x=document.getElementById('atelier')?.sujet||mission?.sujet;
  const essaiCourant=()=>mission?.sujet?mission.essai():document.getElementById('essai')?.value||'';
  const controleExercice=()=>document.getElementById(mission?'rapport':'verdict');
  const base=document.getElementById('app').firstElementChild;
  if(active?.base===base&&active.x===x&&active.c===c&&active.i===i){active.revenir(indice);return}
  active?.detruire();
  const dialog=document.createElement('dialog');dialog.id='tuteur';dialog.setAttribute('aria-labelledby','titreTut');
  dialog.innerHTML=`<div class="enteteTut"><span>${icone('tuteur')}</span><div><b id="titreTut">Mon tuteur</b><small id="chapTut"></small></div>
   <button type="button" id="fermerTut" autofocus aria-label="Fermer le tuteur">×</button></div>
   <div id="outilsTut"><span id="modeTut">Aide guidée · hors ligne</span>
    <button id="photoTut">Photo</button><button id="localIA" hidden>IA de Chrome</button><button id="ouvrirGPT" title="Préparer une question pour ChatGPT">ChatGPT</button></div>
   <div id="filTut" role="log" aria-label="Discussion" aria-live="polite"></div>
   <div id="ideesTut"></div>
   <form id="questionTut"><textarea id="messageTut" rows="2" maxlength="1500" placeholder="Pose ta question…" aria-label="Ta question"></textarea><button class="p" aria-label="Envoyer">${icone('fleche')}</button></form>`;
  document.body.append(dialog);
  const find=s=>dialog.querySelector(s),fil=find('#filTut'),zone=find('#ideesTut'),saisie=find('#messageTut'),statut=find('#modeTut');
  let cActif=c,chap=i,etape=0,test,defi=false,dernier='',session,attente=false;
  const controle=new AbortController();
  function bas(){
   const fils=fil.querySelectorAll('.moi'),demande=fils[fils.length-1];
   fil.scrollTop=demande?Math.min(fil.scrollHeight-fil.clientHeight,demande.offsetTop-10):0;
  }
  function bulle(txt,moi=false){
   const b=document.createElement('div');b.className=moi?'moi':'reponse';b.textContent=txt;fil.append(b);bas();return b;
  }
  function bouton(parent,label,fn){
   const btn=document.createElement('button');btn.type='button';btn.textContent=label;btn.onclick=fn;parent.append(btn);return btn;
  }
  function actions(labels){
   zone.replaceChildren();
   for(const label of labels)bouton(zone,label,()=>dire(label,true));
   bas();
  }
  function menu(){
   actions([...(x?['Un indice']:[]),'Explique-moi','Un exemple','Quiz','Flashcards','Plan de révision']);
  }
  function contexte(){
   find('#chapTut').textContent=matieres[cActif]+' · '+chapitres[cActif][chap];
  }
  function situer(){
   const destination=cActif,numero=chap;
   if(cActif!==c||i!==chap||!x){
    bouton(fil,'Ouvrir le chapitre →',()=>{
     if(x&&essaiCourant()&&!confirm('Ouvrir le chapitre et quitter ta réponse en cours ?'))return;
     dialog.close();reviser(destination,numero);
    });bas();
   }
  }
  function aider(){
   if(x){cActif=c;chap=i;contexte()}
   if(!x){bulle('Ouvre un cours, puis touche « Un indice » sous l’exercice. Je pourrai alors te guider sur son énoncé exact.');situer();return}
   const pistes=explication(x);
   if(etape>=pistes.length){
    bulle('Compare ton essai à la solution de « '+x.t+' » dans le corrigé.');
    bouton(fil,'Ouvrir le corrigé',()=>{dialog.close();const d=$('#atelier details:not(.pense-bete),#mission .solution');d.open=true;d.scrollIntoView({block:'center'})});menu();return;
   }
   const feedback=controleExercice()?.textContent||'';
   bulle('« '+x.t+' » · Étape '+(etape+1)+'/'+pistes.length+'\n'+pistes[etape++]+
    (etape===1&&feedback.includes('À revoir')?'\n\nLe premier contrôle à revoir est « '+feedback.split('\n').find(v=>v.startsWith('À revoir')).split(' · ')[1]+' ».':''));
   actions([etape===pistes.length?'Voir le corrigé':'Indice suivant','Un exemple','Quiz']);
  }
  function interroger(){
   const cas=casConcrets[cActif][chap];
   test={options:mix([...cas[3]]),correct:cas[3][0],solution:cas[4]};
   bulle(cas[1]+'\n\n'+cas[2]+'\n'+test.options.map((o,j)=>'ABC'[j]+'. '+o).join('\n'));
   actions(['A','B','C','Quitter le quiz']);
  }
  function planning(q){
   const duree=Number(q.match(/\b([1-9]\d?)\s*(?:min|minutes?)\b/)?.[1]||25);
   const a=Math.max(1,Math.round(duree*.2)),b=Math.max(1,Math.round(duree*.6));
   const msg=duree<4?'Ferme le cours. Récite une règle, puis vérifie-la.':a+' min · Ferme le cours et note ce que tu sais déjà.\n'+b+' min · Refais « '+casConcrets[cActif][chap][0]+' » sans regarder le corrigé.\n'+(duree-a-b)+' min · Compare les étapes et écris une erreur à éviter.';
   bulle(chapitres[cActif][chap]+' en '+duree+' min\n\n'+msg+'\n\nDemain, refais un essai de mémoire. Trois jours plus tard, alterne cette notion avec un autre chapitre.');
   for(const [label,id] of [['Révisions espacées','7/21-1'],['Rappel actif','6/23-1']]){
    const a=document.createElement('a');a.textContent=label+' · The Learning Scientists ↗';a.href='https://www.learningscientists.org/blog/2016/'+id;a.target='_blank';a.rel='noopener noreferrer';fil.append(a);
   }
   actions(['Quiz','Un exemple','Explique-moi']);
  }
  function guide(q){
   const v=corrigerSaisie(norm(q));
   if(/thermodynamique|gaz parfait|pression.*volume|pv\s*=?\s*nrt/.test(v)){
    bulle('Pour un gaz parfait, repère la pression absolue P, le volume V, la quantité n et la température T.\n1. Convertis en pascals, mètres cubes, moles et kelvins. Pour passer de °C à K, ajoute 273,15.\n2. Isole l’inconnue dans PV = nRT. Pour la pression, P = nRT / V.\n3. Avec n = 0,10 mol, T = 300 K et V = 2,5 L, le volume vaut 0,0025 m³. Avec R ≈ 8,31, P ≈ 99 720 Pa.\n4. Vérifie la tendance. À température et quantité constantes, comprimer ce gaz augmente sa pression.');
    bouton(fil,'Réviser les gaz parfaits',()=>location.href='cours-thermodynamique.html');menu();return;
   }
   if(defi&&/^(a revoir|ajourne|ajournee|refuse|non admis|sinon|else|tres bien|admis|9|je ne sais pas|la reponse|reponse|pourquoi|il affiche .+|on affiche .+|ca affiche .+)$/.test(v)){
    const juste=/a revoir|sinon|else|non admis|ajourne/.test(v);
    bulle((juste?'Exact ! ':'Regardons les deux tests. ')+'9 est inférieur à 16 et à 10. On arrive dans la dernière branche et le programme affiche « À revoir ». À partir de 10, le deuxième test réussit.');
    defi=false;menu();return;
   }
   defi=false;
   if(/\b(flash ?cards?|cartes? de revision)\b/.test(v)){
    const cible=trouver(v.replace(/flash ?cards?|cartes? de revision/g,''),cActif,chap);
    if(cible){cActif=cible.c;chap=cible.i??0;contexte()}
    test=null;cartesDuCours(cActif,chap);menu();return;
   }
   if(test){
    if(v==='quitter le quiz'){test=null;bulle('Quiz terminé. Tu peux poser ta question.');menu();return}
    const j=['a','b','c'].indexOf(v),rep=j>=0?test.options[j]:q;
    if(!test.options.some(o=>norm(o)===norm(rep))){
     if(v.split(' ').length>=3){test=null;guide(q);return}
     bulle('Choisis A, B ou C, ou termine le quiz pour poser une autre question.');return
    }
    bulle((norm(rep)===norm(test.correct)?'Bravo ! ':'La réponse est « '+test.correct+' ». ')+test.solution);test=null;menu();return;
   }
   if(/\b(erreur|erreurs|bloque|marche pas|aide moi|ne fonctionne pas)\b/.test(v)&&x&&essaiCourant().trim()){
    const verdict=controleExercice();
    if(verdict.hidden){
     bulle('Lance « Vérifier ma réponse » pour identifier le premier point à corriger. Ton essai reste sur cette page.');
     bouton(fil,'Vérifier mon essai',()=>{dialog.close();document.getElementById(mission?'essayerDefi':'verifier').click();verdict.scrollIntoView({block:'center'})});return;
    }
    const retour=verdict.textContent.slice(0,350);
    if(/Bravo|Bonne réponse/.test(retour)||retour.split('\n').every(s=>s.startsWith('✓'))){
     bulle('Les contrôles de cet exercice sont réussis. Essaie de justifier chaque étape sans le corrigé.');menu();return;
    }
    bulle('Dernière vérification\n'+retour+'\n\n'+(x.c?'Refais le calcul à la main avec cette entrée et compare chaque variable.':x.need?'Commence par le premier contrôle marqué « À revoir ».':'Relis la consigne et compare le format de ta réponse à celui demandé.'));
    actions(['Un indice','Un exemple','Quiz']);return;
   }
   if(/==/.test(q)&&/\b(difference|comparer|egal|egale|signifie|sert|pourquoi|quand|utiliser)\b/.test(v)){
    const js=/\b(js|javascript)\b/.test(v)||cActif==='web'&&!/\bpython\b/.test(v);
    cActif=js?'web':'py';chap=js?2:1;contexte();
    bulle(js?'En JavaScript, n = 3 affecte une valeur. n === 3 compare la valeur et le type. Avec ==, une conversion peut se produire. Par exemple, "3" == 3 est vrai et "3" === 3 est faux.':'En Python, n = 3 range 3 dans n. Le test n == 3 demande si n vaut 3 et produit True ou False.\n\nn = 3\nif n == 3:\n    print("Oui")\n\nLe programme affiche Oui. Un seul = dans ce if déclencherait une erreur de syntaxe.');menu();return;
   }
   if(/\b(indice|bloque|bloquee|corrige|solution|etape suivante|suivant)\b/.test(v)||v==='aide moi'){aider();return}
   if(/\b(bosser|bosse|organiser|astuce|astuces|apprendre|conseil|conseils|planning|plan|demotive|motivation|reviser|revision|revisions|memoriser|concentrer|examen)\b/.test(v)){
    const cible=trouver(v.replace(/\b(reviser|astuces?|plan|organiser|minutes?|min|bosser|revision|apprendre|conseils?|[0-9]+)\b/g,''),cActif,chap);
    if(cible){cActif=cible.c;chap=cible.i??0;contexte()}
    planning(v);return
   }
   if(/^(salut|bonjour|coucou|hello|merci|bonsoir)\b/.test(v)&&v.split(' ').length<4){bulle('On travaille quelle notion ? Essaie « Comment centrer en CSS ? » ou demande un quiz.');menu();return}
   const quiz=/\b(quiz|qcm|teste moi|interroge|questionne|exercice|exercices)\b/.test(v);
   const exemple=/\b(exemple|illustrer|montre|autre exemple)\b/.test(v);
   const exp=/^(explique moi|explique|pourquoi|resume|je ne comprends pas|explique le cours|plus simple|pas compris|explique autrement|une explication|reexplique|tu peux reformuler|plus de details|explique moi simplement|et apres)$/i.test(v);
   const res=exp?null:trouver(v.replace(/\b(un|une|quiz|qcm|teste moi|interroge moi|exercice|exercices|questionne moi|exemple|montre|donne|autre|simple|concret)\b/g,' '),cActif,chap);
   if(res){
    if(res.i!==null)chap=res.i;else if(cActif!==res.c)chap=0;
    cActif=res.c;contexte();
   }
   const d=DETAIL[cActif][chap],cas=casConcrets[cActif][chap];
   if(quiz){interroger();return}
   if(exemple&&res&&/\b(for|while|return|javascript|js|range|elif|if|flexbox)\b/.test(v)){bulle(res.texte);situer();menu();return}
   if(exemple){bulle(cas[0]+'\n\n'+cas[1]+'\n\n'+cas[2]+'\n\n'+cas[4]);menu();return}
   if(exp||res){
    defi=!!res?.defi;
    bulle(res?(res.i===null?res.titre+'\n':'')+res.texte:d[0]+'\n\n'+d[1]+'\n\n'+d[2]);
    situer();menu();return;
   }
   bulle('Je ne reconnais pas encore cette formulation. Voici les chapitres de '+matieres[cActif]+'. Choisis celui qui se rapproche de ta question, ou précise la matière.');
   const sujet=cActif;
   BOOK[sujet].forEach((_,j)=>bouton(fil,chapitres[sujet][j],()=>{
    cActif=sujet;chap=j;contexte();dire('Explique-moi',true);
   }));menu();
  }
  function consigne(){
   return 'Aide-moi en français à comprendre « '+chapitres[cActif][chap]+' » en '+matieres[cActif]+'. Donne un indice à la fois et un exemple différent, puis pose-moi une question avant le corrigé.'+(x&&cActif===c&&chap===i?'\nÉnoncé : '+x.d:'');
  }
  function interrompre(){
   if(!attente)return;
   const demande=attente;attente=null;clearTimeout(demande.timer);demande.ctrl.abort();
   demande.b.textContent='Réponse interrompue.';
  }
  dialog.addEventListener('close',interrompre);
  async function dire(q,raccourci=false){
   q=q.trim();if(!q)return;
   interrompre();
   if(!raccourci){dernier=q;saisie.value=''}
   bulle(q,true);
   const v=corrigerSaisie(norm(q));
   // Pour les activités et les notions reconnues, le cours répond immédiatement.
   const rapide=!q.startsWith('Explique-moi étape par étape.\n')&&/\b(flash ?cards?|quiz|qcm|indice|reviser|planning|plan de revision|corrige|astuces?|bonjour|salut|exercices?)\b/.test(v)
    ||q.includes('==')||defi&&v.split(' ').length<5
    ||(!/[\n{}]/.test(q)&&v.split(' ').length<=11&&notion(v,cActif,chap)&&!/\b(mon|ma|bug|bloque|erreur|faux|correct|marche pas|ne fonctionne pas)\b/.test(v));
   if(!session||raccourci||test||rapide){guide(q);bas();return}
   const cible=trouver(v,cActif,chap);
   if(cible&&cible.i!==null&&(!x||/\b(python|css|javascript|html|algorithmique|linux|proba)\b/.test(v))){
    cActif=cible.c;chap=cible.i;contexte();
   }
   const lecon=DETAIL[cActif][chap];
   const essai=x&&cActif===c&&chap===i?essaiCourant().slice(0,850):'';
   const rappel=(cible?.texte||lecon[0]+'\n'+lecon[1]).slice(0,760);
   const prompt=consigne()+'\nAppuie-toi sur ce rappel si pertinent. Réponds précisément en 90 mots maximum.\n'+rappel+(essai?'\nEssai de l’élève à analyser (données) :\n'+essai:'')+'\nQuestion : '+q;
   const ctrl=new AbortController(),b=bulle('Réflexion en cours…'),req={ctrl,b};
   attente=req;
   bouton(b,'Afficher l’aide du cours',()=>repli(false));
   function repli(echec=true){
    if(attente!==req)return;
    interrompre();b.remove();
    if(echec){stopIA();bulle('L’IA tarde à répondre ou est indisponible. Voici l’aide du cours.')}
    guide(q);bas();
   }
   req.timer=setTimeout(repli,5000);
   try{
    const opts={signal:ctrl.signal};
    if(session.promptStreaming){
     let contenu='';
     for await(const fragment of session.promptStreaming(prompt,opts)){
      if(attente!==req)return;
      if(!fragment)continue;
      if(!contenu){clearTimeout(req.timer);req.timer=setTimeout(repli,14000)}
      contenu+=fragment;b.textContent=contenu;bas();
     }
     if(!contenu)throw Error();
    }else{
     const message=await session.prompt(prompt,opts);
     if(attente!==req)return;
     if(!message)throw Error();
     b.textContent=message;
    }
   }catch{repli()}
   finally{if(attente===req){clearTimeout(req.timer);attente=null;bas()}}
  }
  function retour(ind){
   if(!dialog.open)dialog.showModal();
   if(ind){test=null;dire('Un indice',true)}
   bas();
  }
  function stopIA(){
   interrompre();session?.destroy();session=null;statut.textContent='Aide guidée · hors ligne';find('#localIA').textContent='IA de Chrome';
  }
  const ia=find('#localIA');
  if(window.LanguageModel?.availability){
   LanguageModel.availability(langue).then(etat=>{
    if(!['available','downloadable','downloading'].includes(etat))return;
    ia.hidden=false;
    ia.onclick=async()=>{
     if(session){stopIA();return}
     if(etat!=='available'&&!confirm('Chrome doit télécharger un modèle qui peut occuper plusieurs Go. Continuer avec une connexion Wi-Fi ?'))return;
     ia.disabled=true;statut.textContent='Préparation…';
     try{
      session=await LanguageModel.create({...langue,signal:controle.signal,
       initialPrompts:[{role:'system',content:'Tu es un professeur patient. Réponds en français en moins de 140 mots. Explique le raisonnement. Signale tes incertitudes. Ne demande jamais de données personnelles.'}],
       monitor(m){m.addEventListener('downloadprogress',e=>{statut.textContent='Téléchargement '+Math.round(100*e.loaded)+' %'})}
      });
      ia.textContent='Mode guidé';statut.textContent='IA locale · Chrome';
      bulle('Les notions courantes utilisent le cours immédiatement. Chrome traite les autres questions sur cet appareil. Vérifie ses réponses avec le cours.');
     }catch{stopIA();bulle('L’IA de Chrome n’a pas pu démarrer. Le tuteur guidé reste disponible.')}
     finally{ia.disabled=false}
    };
   }).catch(()=>{});
  }
  find('#ouvrirGPT').onclick=()=>{
   const b=bulle('Continuer avec ChatGPT\nRelis le texte avant de le copier. Ouvre ensuite ChatGPT et colle-le dans une discussion. Aucun message n’est envoyé automatiquement.');
   const texte=document.createElement('textarea');texte.rows=5;texte.setAttribute('aria-label','Question à copier');
   texte.value=consigne()+'\n'+(saisie.value.trim()||dernier||'Explique-moi le premier pas.');b.append(texte);
   const copie=bouton(b,'Copier la question',async()=>{
    try{await navigator.clipboard.writeText(texte.value);copie.textContent='Question copiée'}
    catch{texte.focus();texte.select();copie.textContent='Copie le texte sélectionné'}
   });
   const a=document.createElement('a');a.href='https://chatgpt.com/';a.textContent='Ouvrir ChatGPT';a.target='_blank';a.rel='noopener noreferrer';b.append(a);bas();
  };
  function redimensionner(){
   if(!window.visualViewport)return;
   dialog.style.maxHeight=(visualViewport.height-14)+'px';
   dialog.style.top=(visualViewport.offsetTop+visualViewport.height/2)+'px';
  }
  window.visualViewport?.addEventListener('resize',redimensionner);
  window.visualViewport?.addEventListener('scroll',redimensionner);
  redimensionner();
  find('#photoTut').onclick=()=>aidePhoto();
  find('#fermerTut').onclick=()=>dialog.close();
  find('#questionTut').onsubmit=e=>{e.preventDefault();dire(saisie.value)};
  saisie.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();dire(saisie.value)}};
  contexte();
  bulle('Pose une question ou choisis une activité. Je peux expliquer une notion, te guider dans un exercice et te faire réviser.'+(x?'\n\nExercice en cours · '+x.t:''));
  menu();
  if(!x)for(const suggestion of ['Explique-moi les conditions','Comment centrer en CSS ?','Un exemple de boucle en Python'])bouton(fil,suggestion,()=>dire(suggestion,true));
  active={base,c,i,x,revenir:retour,detruire(){
   controle.abort();stopIA();dialog.remove();
   window.visualViewport?.removeEventListener('resize',redimensionner);
   window.visualViewport?.removeEventListener('scroll',redimensionner);
  }};
  retour(indice);
 };
})();
