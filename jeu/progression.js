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
 // Reconnaître aussi les cas déjà validés dans un ancien cursus, sans
 // réécrire les anciens identifiants ni compter deux fois le même chapitre.
 const anciens=new Set([...succes].map(k=>k.slice(k.indexOf('/')+1)));
 const resolu=(s,q)=>succes.has(s.id+'/'+q.id)||(q.partage&&anciens.has(q.lien));
 afficher();
 return {points,resolu,position:()=>position,placer:p=>{position=p;sauver()},
  ouvert:()=>succes.size>0,active:()=>active,
  calibrer(){if(succes.size&&!active){active=true;afficher();sauver()}},
  compter:s=>s.questions.filter(q=>resolu(s,q)).length,
  reussir(s,q){
   if(resolu(s,q))return 0;
   const identifiant=s.id+'/'+q.id;
   succes.add(identifiant);afficher();sauver();return 10;
  }
 };
})();
