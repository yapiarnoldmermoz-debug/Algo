// Adaptations originales des mini-exercices d’Exo7 déjà présents dans la bibliothèque.
// Collectif Exo7, Analyse et Algèbre 1, CC BY-NC-SA 3.0 FR. Voir supports/CREDITS.txt.
const missionsLivres=(()=>{
 function exercice(page,titre,texte,question,options,solution,livre='analyse-1'){
  return {titre,texte,question,options,bon:options[0],solution,
   lien:'bibliotheque.html?livre='+livre+'&page='+page,source:'Exo7 · '+(livre==='analyse-1'?'Analyse':'Algèbre')+' · PDF p. '+page};
 }
 const suite=exercice(24,'Comparer deux termes','Pour n entier positif ou nul, uₙ = n / (n + 1).','Comment évolue cette suite ?',
 ['Elle augmente et reste inférieure à 1.','Elle diminue vers 0.','Elle finit par dépasser 1.'],
 'Écris uₙ = 1 − 1/(n + 1). Quand n augmente, la fraction positive diminue. On retranche donc de moins en moins à 1, sans jamais atteindre 1.');
 const limite=exercice(29,'Trouver la limite','On pose uₙ = (2n + 1)/(n + 2).','De quelle valeur les termes se rapprochent-ils quand n devient très grand ?',
 ['2','1/2','1'],'Divise le numérateur et le dénominateur par n. Il reste (2 + 1/n)/(1 + 2/n). Comme 1/n et 2/n tendent vers 0, le quotient tend vers 2/1.');
 const integrale=exercice(111,'Une intégration par parties','On cherche l’intégrale de t sin(t) entre 0 et π/2.','Quelle valeur obtiens-tu ?',
 ['1','0','π/2'],'Choisis u = t et v′ = sin(t). Alors u′ = 1 et v = −cos(t). Une primitive est −t cos(t) + sin(t). Elle vaut 1 en π/2 et 0 en 0. La différence vaut 1.');
 const derivee=exercice(79,'Du taux de variation à la dérivée','Soit f(x) = x³.','Quelle est la valeur de f′(2) ?',
 ['12','8','6'],'Pour h non nul, développe ((2 + h)³ − 8)/h. On trouve 12 + 6h + h². Quand h tend vers 0, la limite est 12.');
 return {suites:[suite,limite,derivee],integral:[integrale],integration:[integrale],series:[integrale],analyse:[suite,limite,derivee,integrale],
  structures:[exercice(82,'Un groupe multiplicatif','On considère les réels strictement positifs avec la multiplication.','Quel est le symétrique de 5 pour cette opération ?',
   ['1/5','−5','0'],'L’élément neutre est 1. Il faut donc résoudre 5 × y = 1. On trouve 1/5, qui est strictement positif. −5 serait l’opposé pour l’addition.','algebre-1')]};
})();

const progressionJeu=(()=>{
 const chemin=orientation.lire().filter(e=>e.enfants);
 const cle='chercheur.v1.'+(orientation.code(chemin)||'invite');
 let donnees={};
 try{donnees=JSON.parse(stockage.getItem(cle))||{}}catch{}
 const succes=new Set(Array.isArray(donnees.succes)?donnees.succes.filter(s=>typeof s==='string'):[]);
 let active=donnees.serveur===true,position=donnees.position;
 const points=()=>succes.size*10+(active?5:0);
 const score=document.getElementById('scoreJeu');
 function afficher(){score.textContent='★ '+points()+' pts';score.setAttribute('aria-label','Progression · '+points()+' points')}
 function sauver(){
  try{stockage.setItem(cle,JSON.stringify({succes:[...succes],serveur:active,position}))}
  catch{document.getElementById('memoJeu').textContent='Sauvegarde indisponible. Progression limitée à cette session.'}
 }
 afficher();
 return {points,position:()=>position,placer:p=>{position=p;sauver()},
  ouvert:()=>succes.size>0,active:()=>active,
  calibrer(){if(succes.size&&!active){active=true;afficher();sauver()}},
  compter:s=>[...succes].filter(x=>x.startsWith(s.id+'/')).length,
  reussir(s,q){
   const identifiant=s.id+'/'+q.lien;
   if(succes.has(identifiant))return 0;
   succes.add(identifiant);afficher();sauver();return 10;
  }
 };
})();
