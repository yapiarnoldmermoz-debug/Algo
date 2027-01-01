// Les déplacements directs et la 3D partagent les mêmes verrous et la même sauvegarde.
const sallesJeu=(()=>{
 if(telephoneAlgo)return null;
 const id=k=>document.getElementById(k),plan=id('planSalles'),liste=id('destinations');
 const noms=['Salle informatique','Laboratoire','Salle serveur','Coffre','Entreprise'];
 const etapes=[4.5,-5.8,-14.65,-20.51,6.48],limites=[-4,-13.5,-20];
 const permis=n=>n===4||n===0||n===1||(n===2&&progressionJeu.ouvert())||(n===3&&progressionJeu.active()&&progressionJeu.ouvert());
 const numero=z=>z>5.5?4:limites.filter(l=>z<l).length;
 let actuelle=0,deplacer=null,simple=false;
 function indication(n){
  return [progressionJeu.ouvert()?'Rejoins le laboratoire':'Lance une mission sur un ordinateur',progressionJeu.ouvert()?'Rejoins la salle serveur':'Résous une mission pour ouvrir la suite',
   progressionJeu.active()?'Rejoins le coffre':'Active un serveur pour ouvrir le coffre','Découvre tes réussites','Rejoins l’équipe web'][n];
 }
 function situer(n){
  actuelle=n;
  const b=id('bureau41');
  b.hidden=n!==0&&n!==4;
  b.querySelector('span').textContent=n===4?'Informatique':'Entreprise';
  b.title=n===4?'Salle informatique (B)':'Salle d’entreprise (B)';
  id('lieu').textContent='0'+(n+1)+' · '+noms[n];
  id('objectif').textContent=indication(n);
  missionsChercheur.etiquette(n===4?'info-web':null);
  if(simple){
   id('nomSans3D').textContent=noms[n];
   id('laboSans39').hidden=n!==1;
   id('agir').querySelector('span').textContent=n===2?'Serveur':n===3?'Coffre':n===4?'Projet web':'Mission';
  }
 }
 function aller(n){
  if(!permis(n)||!deplacer)return;
  if(plan.open)plan.close();
  deplacer(n,etapes[n]);situer(n);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)id('monde').animate?.([{opacity:.25},{opacity:1}],{duration:360});
 }
 function afficher(){
  liste.replaceChildren();
  const trajet=id('itineraire39');
  trajet.replaceChildren();
  [4,0,1,2,3].forEach(n=>{
   const point=document.createElement('span');point.textContent='0'+(n+1);
   point.className=n===actuelle?'ici39':permis(n)?'libre39':'';
   trajet.append(point);
  });
  noms.forEach((nom,n)=>{
   const b=document.createElement('button'),num=document.createElement('span'),texte=document.createElement('strong'),info=document.createElement('small');
   num.textContent='0'+(n+1);texte.textContent=nom;
   b.dataset.salle=n;b.disabled=!permis(n);
   if(n===actuelle)b.setAttribute('aria-current','location');
   info.textContent=b.disabled?(n===2?'Réussis une mission pour entrer.':'Active une baie dans la salle serveur.'):n===actuelle?'Ici · Revenir au centre':indication(n);
   b.append(num,texte,info);b.onclick=()=>aller(n);liste.append(b);
  });
  if(!plan.open)plan.showModal();
 }
 id('planJeu').onclick=afficher;
 id('bureau41').onclick=()=>aller(actuelle===4?0:4);
 document.addEventListener('keydown',e=>{
  if(!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&e.key.toLowerCase()==='b'&&
   !id('bureau41').hidden&&!document.querySelector('dialog[open]'))id('bureau41').click();
 });
 id('recentrer').onclick=()=>aller(0);
 document.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.key.toLowerCase()!=='p'||document.querySelector('dialog[open]')||!deplacer)return;
  e.preventDefault();afficher();
 });
 function connecter(fn){
  deplacer=fn;id('planJeu').disabled=false;
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',()=>situer(actuelle)));
 }
 function sans3D(){
  if(simple)return;
  document.addEventListener('keydown',e=>{
   if(actuelle===1&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&e.key.toLowerCase()==='f')missionsChercheur('info-hyg');
  });
  const labo=document.createElement('button');
  labo.id='laboSans39';labo.onclick=()=>missionsChercheur('info-hyg');labo.textContent='Défi cybersécurité →';
  id('modeSimple').append(labo);
  simple=true;id('aventure').classList.add('sans3d');
  id('chargement').hidden=true;id('modeSimple').hidden=false;
  id('decor41').hidden=true;id('qualite').hidden=true;id('joystick').hidden=true;
  const n=numero(progressionJeu.position()?.z??4);
  situer(permis(n)?n:0);
  connecter((n,z)=>progressionJeu.placer({x:0,z,angle:n===4?Math.PI:0,vertical:-.095}));
  id('agir').onclick=()=>actuelle===4?missionsChercheur('info-web'):actuelle<2?missionsChercheur():missionsChercheur.bilan(actuelle===2?'serveur':'prix');
  id('choisirSans3D').onclick=afficher;
 }
 return {actuelle:()=>actuelle,numero,connecter,sans3D,situer,aller,limites};
})();
