const matieres={algo:'Algorithmique',py:'Python',lx:'Linux',web:'Développement web',ia:'Intelligence artificielle',hyg:'Hygiène numérique',proba:'Probabilités',alg:'Algèbre linéaire',en:'Anglais'};
const orientation=(()=>{
 const cle='parcoursScolaire1';
 const texte=(fr,en)=>optionsAlgo.interface==='en'?en:fr;
 const cours=(c,n=1,nom=matieres[c])=>[nom,'?cours='+c+'&chapitre='+n,'livre'];
 const devoir=(nom,ancre)=>['Devoir · '+nom,'devoirs.html#'+ancre,'crayon'];
 const editeur=c=>['Éditeur · '+matieres[c],'?editeur='+c,'code'];
 const logique=['Récurrence et contraposée','cours-raisonnements.html','livre'];
 const espaces=['Espaces vectoriels en détail','cours-espaces-vectoriels.html','livre'];
 const algebre=['Algèbre en première année · Exo7','bibliotheque.html?cours=alg','dossier'];
 const matrices=[cours('alg',1,'Matrices'),cours('alg',2,'Déterminants et systèmes'),devoir('Calcul matriciel et suites','matrices')];
 const vecteurs=[cours('alg',3,'Espaces vectoriels'),espaces,cours('alg',4,'Applications linéaires'),devoir('Espaces vectoriels','espaces')];
 const probabilites=[cours('proba'),devoir('Probabilité et logique','probabilite')];
 const programmation=[cours('algo'),cours('py'),editeur('algo'),editeur('py')];
 const anglais=[cours('en',1,'Anglais · vocabulaire du matériel'),cours('en',6,'Anglais · grammaire et oral'),cours('en',7,'Anglais · communication et méthode')];
 const mat=(id,nom,liens=[])=>({id,nom,liens});
 const commun=[mat('fr','Français'),mat('maths','Maths'),mat('anglais','Anglais',anglais)];
 const tronc=[mat('hg','Histoire-Géo'),mat('svt','SVT'),mat('pc','Physique-Chimie'),mat('edhc','EDHC'),mat('eps','EPS')];
 const college=[...commun,...tronc,mat('arts','Arts plastiques ou Musique'),mat('tic','TIC',[cours('hyg'),cours('web')])];
 const langues=mat('lv2','Allemand ou Espagnol');
 function lycee(classe,serie){
  // Liens complémentaires en fonction des thèmes de la progression de mathématiques.
  let maths=[];
  if(classe==='1re')maths=[cours('proba',1,'Dénombrement')];
  if(classe==='tle'||classe==='1re'&&['C','D'].includes(serie))maths.push(cours('proba',2,'Événements et probabilités'));
  if(classe==='tle'&&['C','D'].includes(serie))maths.push(cours('proba',3,'Probabilités conditionnelles et Bayes'));
  const liste=[commun[0],mat('maths','Maths',maths),commun[2],mat('lv2','LV2'),...tronc];
  if(classe!=='2nde')liste.push(mat('philo','Philosophie'));
  return liste;
 }
 const ssmt={
  l1:{
   s1:[
    mat('methodes','Méthodes mathématiques',[logique,cours('alg')]),
    mat('electricite','Électricité'),mat('mecanique','Mécanique du point'),
    mat('informatique','Initiation à l’informatique',[cours('algo'),cours('py'),cours('lx')]),
    mat('atomistique','Atomistique et liaisons chimiques'),mat('securite','Hygiène et sécurité'),mat('tp-physique','TP de physique')
   ],
   s2:[
    mat('analyse','Analyse réelle'),{id:'thermo',nom:'Thermodynamique',chapitre:'cours-thermodynamique.html'},mat('cinetique','Cinétique et équilibre en solution'),
    mat('optique','Optique'),mat('circuits','Circuits électriques'),mat('tp-chimie','TP de chimie'),
    mat('expression','Technique d’expression'),mat('environnement','Protection de l’environnement')
   ]
  }
 };
 const mi={
  l1:{
   s1:[
    mat('suites','Suites, fonctions et dérivabilité',[devoir('Calcul matriciel et suites','matrices'),logique]),
    mat('integral','Calcul intégral'),mat('structures','Structures algébriques',[algebre]),
    mat('mecanique','Mécanique du point'),mat('architecture','Architecture des ordinateurs'),mat('bureautique','Outils bureautiques'),
    mat('logique','Éléments de logique',[logique,cours('ia',3,'Connaissances et raisonnement'),devoir('Logique mathématique','logique')]),
    mat('economie','Économie générale')
   ],
   s2:[
    mat('matrices','Calcul matriciel',matrices),mat('vecteurs','Espaces vectoriels',vecteurs),
    mat('algo-py','Algorithme et Python',programmation),mat('proba','Probabilités',probabilites),
    mat('statistique','Statistique descriptive'),mat('electro','Électrocinétique et électrostatique'),
    mat('optique','Optique'),mat('tp-physique','TP de physique')
   ]
  },
  l2:{
   s1:[
    mat('algo','Algorithme et programmation',programmation),mat('anglais','Anglais',anglais),
    mat('electromagnetisme','Électromagnétisme'),mat('geometrie','Géométrie affine'),
    mat('reduction','Réduction et espaces euclidiens',[cours('alg',3,'Rappel · espaces vectoriels'),cours('alg',4,'Rappel · applications linéaires')]),
    mat('stats-proba','Statistique et probabilités',probabilites),mat('series','Séries et intégrales')
   ],
   s2:[
    mat('calcul','Calcul numérique'),mat('fonctions','Fonctions de plusieurs variables'),mat('lecture','Lecture et synthèse'),
    mat('quantique','Mécanique quantique'),mat('systemes','Mécanique des systèmes'),mat('thermo','Thermodynamique'),mat('tp','TP')
   ]
  },
  l3:{
   s1:[
    mat('algebre','Algèbre et géométrie',[cours('alg'),algebre]),mat('analyse','Analyse complexe'),mat('didactique','Didactique'),
    mat('integration','Intégration'),mat('milieux','Milieux continus'),mat('recherche','Recherche opérationnelle'),mat('topologie','Topologie')
   ],
   s2:[
    mat('anglais','Anglais et entrepreneuriat',anglais),mat('analyse','Analyse numérique'),mat('calcul','Calcul différentiel'),
    mat('mecanique','Mécanique analytique'),mat('optimisation','Optimisation'),mat('proba','Probabilités',probabilites),mat('stat','Statistique inférentielle')
   ]
  }
 };
 const choix=(id,nom,enfants,info='')=>({id,nom,enfants,info});
 const niveaux=[
  choix('college','Collège',['6e','5e','4e','3e'].map((c,i)=>choix(c,c,i<2?college:[...college,langues])),'6e · 5e · 4e · 3e'),
  choix('lycee','Lycée',['2nde','1re','Tle'].map(c=>{
   const series=c==='2nde'?['A','C']:['A1','A2','C','D'];
   return choix(c.toLowerCase(),c,series.map(s=>choix(s,s,lycee(c.toLowerCase(),s))));
  }),'2nde · 1re · Tle'),
  choix('universite','Université',['l1','l2','l3'].map(a=>{
   const semestres=liste=>liste?[
    choix('s1','S1',liste.s1,liste===mi.l2?'Classe Étoile':''),
    choix('s2','S2',liste.s2)
   ]:[];
   return choix(a,a.toUpperCase(),[
    choix('ssmt','Physique-Chimie (SSMT)',semestres(ssmt[a])),
    choix('mi','Math-Info (UFR MI)',semestres(mi[a])),
    choix('bio','Biologie et Biochimie',[])
   ]);
  }),'L1 · L2 · L3')
 ];
 function chemin(valeur){
  const chemin=[];
  if(!valeur||typeof valeur!=='string'||valeur.length>110)return chemin;
  let liste=niveaux;
  for(const id of valeur.split('.')){
   const element=liste?.find(e=>e.id===id);
   if(!element||element.chapitre)break;
   chemin.push(element);liste=element.enfants;
  }
  return chemin;
 }
 const code=liste=>liste.map(e=>e.id).join('.');
 function lire(){
  try{return chemin(stockage.getItem(cle))}catch{return []}
 }
 return {cle,niveaux,texte,chemin,code,lire};
})();
