// Temps de simulation local, figé pendant les dialogues et lorsque l'onglet est masqué.
function mouvements41({T,scene,aspect,boite,mat,pc,studio,prix}){
 const pi=Math.PI,noir=pc?.noir||'#192430',metal=pc?.alu||'#7b9bab',ivoire='#eeeade',ligne='!#70ebf2',cuivre=pc?.or||'#d49643';
 const cadre=(parent,x,y,z)=>{
  const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
 };
 const rond=(g,x,y,z,r,h,m,n=24)=>aspect(new T.CylinderGeometry(r,r,h,n),m,x,y,z,g);
 const coque=(g,x,y,z,w,h,d,r,m)=>aspect(new T.RoundedBoxGeometry(w,h,d,2,r),m,x,y,z,g);
 const ombre=(parent,r)=>{
  const m=new T.MeshBasicMaterial({color:0x07111b,transparent:true,opacity:.31,depthWrite:false});
  const o=rond(parent,0,.014,0,r,.001,m);o.castShadow=false;
 };
 // Petit robot d'accueil à entraînement différentiel, avec une tête sur pivot.
 // Sa patrouille suit l'axe transversal entre les rangées de tables.
 const robot=cadre(scene,0,0,0),roues=[];
 ombre(robot,.321);
 rond(robot,0,.182,0,.246,.224,noir);
 rond(robot,0,.273,0,.261,.122,ivoire);
 rond(robot,0,.319,0,.264,.023,ligne);
 rond(robot,0,.36,0,.248,.036,metal);
 rond(robot,0,.51,0,.078,.32,metal);
 rond(robot,0,.494,0,.126,.158,noir);
 for(const s of [-1,1]){
  const roue=cadre(robot,0,.139,.241*s);roues.push(roue);
  rond(roue,0,0,0,.137,.063,noir).rotation.x=pi/2;
  rond(roue,0,0,.034*s,.098,.014,metal).rotation.x=pi/2;
  rond(roue,0,0,.042*s,.041,.023,noir).rotation.x=pi/2;
  for(let j=0;j<3;j++)boite(0,0,s*.044,.149,.012,.007,cuivre,roue).rotation.z=j*pi/3;
 }
 const tete=cadre(robot,0,.787,0),yeux=[];
 coque(tete,0,0,0,.533,.347,.358,.123,ivoire);
 coque(tete,0,.002,.12,.467,.272,.168,.081,'#061421');
 for(const s of [-1,1]){
  const oeil=coque(tete,.092*s,.013,.206,.044,.084,.016,.008,ligne);yeux.push(oeil);
  rond(tete,s*.259,0,0,.081,.026,noir).rotation.z=pi/2;
  rond(tete,s*.274,0,0,.051,.019,cuivre).rotation.z=pi/2;
 }
 rond(tete,.129,.224,0,.009,.144,metal,8);
 aspect(new T.SphereGeometry(.032,12,8),'!#ffb758',.129,.307,0,tete);
 for(const e of [robot,tete,...roues])e.traverse(m=>{m.castShadow=false});
 const rotors=[];
 function ventilateur(x,y,z,r,angle,salle){
  const cadreFixe=cadre(scene,x,y,z);cadreFixe.rotation.y=angle;
  const axe=cadre(cadreFixe,0,0,0);
  for(const [f,e,c] of [[1,.046,metal],[.917,.017,ligne],[.34,.019,noir]]){
   aspect(new T.TorusGeometry(r*f,r*e,6,36),c,0,0,.02,cadreFixe);
  }
  rond(cadreFixe,0,0,0,r*.19,.136,metal).rotation.x=pi/2;
  for(let j=0;j<5;j++){
   const a=j*2*pi/5;
   const pale=coque(axe,Math.sin(a)*r*.55,Math.cos(a)*r*.55,0,.238*r,.639*r,.038,.018,'#506878');
   pale.rotation.order='ZXY';pale.rotation.z=-a-.21;pale.rotation.y=.318;
  }
  cadreFixe.traverse(o=>{o.castShadow=false});
  rotors.push({cadreFixe,axe,salle});
 }
 for(const s of [-1,1]){
  ventilateur(s*1.91,2.749,-13.227,.433,0,1);
  ventilateur(s*2.24,2.913,-19.779,.406,0,2);
 }
 const bouton=document.getElementById('animer41'),reduit=matchMedia('(prefers-reduced-motion: reduce)');
 let marche=window.optionsAlgo?.animation!==false&&!reduit.matches;
 try{
  const reglage=stockage.getItem('jeu.animer41');
  if(reglage!==null)marche=reglage==='1'&&!reduit.matches&&window.optionsAlgo?.animation!==false;
 }catch{}
 bouton.checked=marche;
 bouton.onchange=()=>{marche=bouton.checked;try{stockage.setItem('jeu.animer41',marche?'1':'0')}catch{}};
 reduit.addEventListener?.('change',e=>{if(e.matches)bouton.checked=marche=false});
 let t=0,dernier=null,prochain=0,intervalle=0,mesure=0,images=0,ancienne=-1;
 function jouer(salle,p,temps,enMarche,q){
  const transition=ancienne!==salle;
  if(transition){
   ancienne=salle;dernier=null;prochain=0;intervalle=0;mesure=0;images=0;
   robot.visible=salle===0;prix.visible=salle===3;
   for(const r of rotors)r.cadreFixe.visible=r.salle===salle;
  }
  if(!transition&&!enMarche&&(!marche||temps<prochain))return false;
  if(marche&&dernier!==null)t+=Math.min(.21,(temps-dernier)*.001);
  dernier=temps;
  // Au repos, plafonner la fréquence du décor indépendamment du déplacement.
  // En rendu logiciel lent, espacer les images sans modifier la qualité choisie.
  if(!enMarche&&marche){
   if(!mesure)mesure=temps;
   images++;
   if(temps-mesure>1600){
    intervalle=images<8?260:images<18?112:0;
    mesure=temps;images=0;
   }
   prochain=temps+Math.max(intervalle,[80,48,31][q]);
  }else{mesure=0;images=0;prochain=temps+32}
  if(salle===0){
   const x=.82*Math.sin(t*1.13);
   // Une trajectoire décalée libère le centre à l'approche du joueur.
   const retrait=Math.max(0,Math.min(1,1.8-Math.abs(p.z+.063)));
   const voie=(p.x>.08?-.874:.874)*retrait+x*(1-retrait);
   robot.position.x+=(voie-robot.position.x)*(enMarche?.115:1);
   robot.position.z=-.063;
   for(const r of roues)r.rotation.z=-robot.position.x/.137;
   tete.rotation.y=.44*Math.sin(t*1.13+1.2);
   tete.rotation.x=.088*Math.sin(t*2.1)-.115;
   tete.position.y=.787+.031*Math.sin(t*2.6);
   for(const o of yeux)o.scale.y=1-.89*Math.pow(Math.max(0,Math.cos(t*1.7)),130);
  }else if(salle===3)prix.rotation.y=t*.54;
  else if(salle===4)studio.animer(t);
  else for(const r of rotors)if(r.salle===salle)r.axe.rotation.z=t*(salle===2?2.41:1.66);
  return marche;
 }
 return {jouer,temps:()=>t,interrompre:()=>{dernier=null;mesure=0;prochain=0}};
}
