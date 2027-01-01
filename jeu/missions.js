// La classe fixe le point de départ. La matière étudiée sur l'accueil reste inchangée.
const missionsChercheur=(()=>{
 const el=id=>document.getElementById(id),dialog=el('missions'),choix=el('sujetJeu'),zone=el('probleme');
 const p=progressionJeu,sujets=themesChercheur;
 const cursus=orientation.lire().filter(e=>e.enfants),etudes=orientation.code(cursus)||'invite';
 const classe=cursus[1],cycle=cursus[0]?.id;
 const niveau=cycle==='universite'?2:cycle==='lycee'?1:0;
 const prefixe='jeu3d.'+etudes+'.';
 function entier(cle,defaut,max){
  try{
   const s=stockage.getItem(prefixe+cle);
   if(s!==null&&/^\d+$/.test(s)&&Number(s)<max)return Number(s);
  }catch{}
  return defaut;
 }
 function garder(cle,n){try{stockage.setItem(prefixe+cle,String(n))}catch{}}
 for(const s of sujets)choix.add(new Option(s.nom,s.id));
 choix.selectedIndex=entier('theme-info',0,sujets.length);
 const actif=()=>sujets[choix.selectedIndex];
 const profil=classe?.nom||cursus[0]?.nom||'Découverte';
 el('parcoursActif').textContent='Informatique · '+profil+' · '+sujets.length+' thèmes';
 function etiquette(theme){el('cursusJeu').textContent=profil+' · '+(sujets.find(s=>s.id===theme)||actif()).nom}
 etiquette();
 function ajout(type,texte,parent=zone,classe=''){
  const t=document.createElement(type);t.textContent=texte;t.className=classe;parent.append(t);return t;
 }
 function lancer(){
  if(dialog.querySelector('.mina'))window.mina?.fermer();
  etiquette();zone.replaceChildren();dialog.scrollTop=0;
  const s=actif(),banque=s.questions;
  garder('theme-info',choix.selectedIndex);
  // Continuer par une question inédite, puis proposer un nouveau tour sans doubler les gains.
  const debut=entier(s.id,niveau*2,banque.length);
  let index=debut;
  while(p.resolu(s,banque[index])){
   index=(index+1)%banque.length;
   if(index===debut)break;
  }
  const q=banque[index],deja=p.resolu(s,q);
  const palier=index<2?'Découverte':index<4?'Pratique':'Approfondissement';
  ajout('small',palier+' · '+p.compter(s)+' / '+banque.length+' réussies'+(deja?' · Révision':''),zone,'indiceNiveau');
  ajout('h2',q.titre);
  ajout('p',q.texte);
  if(q.code)ajout('pre',q.code,zone,'codeMission');
  ajout('strong',q.question);
  const reponses=ajout('div','',zone,'reponsesJeu'),info=ajout('div','');
  info.setAttribute('role','status');
  function corriger(btn,option){
   if(btn.disabled)return;
   const bon=option===q.bon;
   info.replaceChildren();
   if(!bon){
    const enonce=[q.texte,q.code,q.question].filter(Boolean).join('\n');
    memoire.erreur('mission/'+etudes+'/'+s.id+'/'+q.id,s.nom,enonce,q.bon+'\n'+q.solution);
    btn.disabled=true;btn.classList.add('erreurJeu');
    ajout('p','Relis la correction puis essaie encore.',info,'feedback');
   }else{
    for(const b of reponses.children)b.disabled=true;
    btn.classList.add('succes');
    ajout('h3','Mission réussie !',info);
    const premier=!p.ouvert(),gain=p.reussir(s,q);
    ajout('p',gain?(premier?'★ +10 points · Salle serveur débloquée !':'★ +10 points · Total de '+p.points()+' points'):'Déjà réussi · Tes points sont conservés.',info,'gainJeu');
    window.mina?.(premier?'objectif':'bravo',info);
    garder(s.id,(index+1)%banque.length);
    el('objectif').textContent='Mission réussie !';
   }
   ajout('strong','Réponse · '+q.bon,info);
   ajout('p',q.solution,info,'corrigeJeu');
   if(bon){
    const ici=sallesJeu.actuelle();
    if(ici<2)ajout('button',ici===0?'Explorer le laboratoire':'Accéder aux serveurs',info,'suite').onclick=()=>{
     dialog.close();sallesJeu.aller(ici+1);
    };
    ajout('button','Mission suivante',info,'suite').onclick=lancer;
    ajout('button','Revenir dans la salle',info).onclick=()=>dialog.close();
   }
   info.scrollIntoView({block:'nearest'});
  }
  const options=[...q.options];
  for(let j=options.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[options[j],options[k]]=[options[k],options[j]]}
  for(const o of options){
   const btn=ajout('button',o,reponses);
   btn.onclick=()=>corriger(btn,o);
  }
  ajout('a','Revoir le cours →').href=q.lien;
 }
 choix.onchange=lancer;
 document.querySelectorAll('[data-fermer]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
 el('aide').onclick=()=>el('instructions').showModal();
 function ouvrir(theme){
  if(document.querySelector('dialog[open]'))return;
  if(sujets.some(s=>s.id===theme))choix.value=theme;
  dialog.showModal();lancer();
 }
 function bilan(type='tableau'){
  if(document.querySelector('dialog[open]'))return;
  const d=el('progression'),haut=el('synthese'),grille=el('bilanJeu');
  function contenu(){
   haut.replaceChildren();grille.replaceChildren();
   el('titreProgres').textContent=type==='serveur'?'Console du serveur':type==='prix'?'Salle des réussites':'Ma progression';
   const validees=sujets.reduce((n,s)=>n+p.compter(s),0),total=sujets.reduce((n,s)=>n+s.questions.length,0);
   ajout('div','★ '+p.points()+' points · '+validees+' / '+total+' missions informatiques',haut,'totalJeu');
   const acquis=p.points()-validees*10-(p.active()?5:0);
   if(acquis>0)ajout('p','Dont '+acquis+' points conservés des anciennes missions.',haut);
   const etapes=ajout('div','',haut,'accesJeu');
   for(const [texte,ok] of [['Laboratoire',true],['Salle serveur',p.ouvert()],['Coffre',p.active()]])
    ajout('span',(ok?'✓ ':'◇ ')+texte,etapes,ok?'fait':'');
   if(!p.ouvert())ajout('p','Réussis une mission pour ouvrir la porte au fond du laboratoire.',haut);
   else if(!p.active()){
    if(type==='serveur'){
     ajout('p','Active les serveurs pour ouvrir la porte du coffre.',haut);
     ajout('button','Activer les serveurs · +5 points',haut,'boutonServeur').onclick=()=>{p.calibrer();contenu();window.mina?.('objectif',haut);el('objectif').textContent='Rejoins le coffre'};
    }else ajout('p','Entre dans la salle serveur et touche une baie pour déverrouiller le coffre.',haut);
   }else ajout('p',type==='prix'?'Bravo ! Tu as déverrouillé les deux portes. Poursuis les missions pour compléter ta collection.':'Coffre ouvert · Choisis une autre mission pour progresser.',haut);
   if(type==='serveur'&&p.active())ajout('button','Voir mon trophée',haut,'boutonServeur').onclick=()=>{
    d.close();sallesJeu.aller(3);
   };
   for(const s of sujets){
    const n=p.compter(s),b=ajout('button','',grille);
    ajout('b',s.nom,b);ajout('span',(n===s.questions.length?'✓ ':'')+n+' / '+s.questions.length+' →',b);
    b.onclick=()=>{d.close();ouvrir(s.id)};
   }
  }
  contenu();d.showModal();d.scrollTop=0;
 }
 el('scoreJeu').onclick=()=>bilan();
 ouvrir.bilan=bilan;ouvrir.etiquette=etiquette;
 return ouvrir;
})();
