// Salles communicantes en mètres, axe vertical Y. Le rendu utilise des ressources locales.
(async()=>{
 const T=window.Atelier,id=k=>document.getElementById(k),canvas=id('monde'),racine=id('aventure');
 const tactile=matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0;
 const mobile=matchMedia('(pointer: coarse)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent);
 racine.classList.toggle('tactile',tactile);
 const conseil=msg=>{id('aideJeu').textContent=msg;clearTimeout(conseil.fin);conseil.fin=setTimeout(()=>id('aideJeu').textContent='',3700)};
 id('agir').onclick=missionsChercheur;
 id('plein').onclick=async()=>{
  try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else if(racine.requestFullscreen)await racine.requestFullscreen();
   else conseil('Le plein écran n’est pas disponible dans ce navigateur.');
  }catch{conseil('Le navigateur a refusé le plein écran.')}
 };
 let renderer;
 try{
  renderer=new T.WebGLRenderer({canvas,antialias:!mobile,powerPreference:mobile?'low-power':'high-performance'});
 }catch{
  sallesJeu.sans3D();return;
 }
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(68,1,.038,45);
 scene.background=new T.Color(0xbbd5f4);
 scene.fog=new T.Fog(0xd2e5fc,13,34);
 const pi=Math.PI,fixe=new T.Group(),collisions=[],cibles=[],materiaux=new Map();
 scene.add(fixe);
 const cell=(x,z,w,d)=>collisions.push([x-w/2,x+w/2,z-d/2,z+d/2]);
 function mat(c){
  if(typeof c!=='string')return c;
  if(!materiaux.has(c))materiaux.set(c,c.startsWith('!')?new T.MeshBasicMaterial({color:c.slice(1)}):new T.MeshStandardMaterial({color:c,roughness:.7}));
  return materiaux.get(c);
 }
 const aspect=(geom,c,x,y,z,sceneCible=fixe)=>{
  const m=new T.Mesh(geom,mat(c));m.position.set(x,y,z);sceneCible.add(m);
  m.castShadow=m.receiveShadow=!m.material.isMeshBasicMaterial;return m;
 };
 const boite=(x,y,z,w,h,d,c,g)=>aspect(new T.BoxGeometry(w,h,d),c,x,y,z,g);
 const cyl=(x,y,z,r,h,c,n=16)=>aspect(new T.CylinderGeometry(r,r,h,n),c,x,y,z);
 function texture(w,h,peint){
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;peint(cv.getContext('2d'),w,h);
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map;
 }
 function panneau(x,y,z,w,h,map,ry=0,trans=false){
  const m=aspect(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:trans,depthWrite:!trans}),x,y,z);
  m.rotation.y=ry;return m;
 }
 const panneauTexte=(mot,couleur='#eef7ff',fond='#21304f',taille=64)=>texture(768,128,(c,w,h)=>{
  c.fillStyle=fond;c.fillRect(0,0,w,h);c.font='800 '+taille+'px system-ui';c.fillStyle=couleur;c.textAlign='center';c.textBaseline='middle';c.fillText(mot,384,63,720)
 });
 const fonce='#23304c',sombre='#121f37',blanc='#f2f7ff',menthe='!#73ffde',bleu='!#82d5ff',laiton='#f2b74f';
 const metal=new T.MeshStandardMaterial({color:0x617591,metalness:.44,roughness:.33});
 const sols=new Set();
 const pc=!mobile&&window.atelierChercheur?.({T,scene,fixe,aspect,boite,cyl,texture,panneau,mat,renderer,cam});
 const campus=pc&&campus39({T,pc,aspect,boite,cyl,texture,panneau});
 let cinema=pc&&window.renduChercheur?.(T,renderer,scene,cam,sols);
 const source=new T.HemisphereLight(0xe4f2ff,0xffdfc4,pc?1.31:1.82);scene.add(source);
 const soleil=new T.DirectionalLight(0xffe0bb,pc?2.56:2.04);
 soleil.position.set(-9,5.25,1.05);soleil.target.position.set(0,0,-3);
 soleil.castShadow=true;
 Object.assign(soleil.shadow.camera,{left:-15,right:10,top:11,bottom:-10,near:.15,far:37});
 soleil.shadow.camera.updateProjectionMatrix();soleil.shadow.normalBias=.022;soleil.shadow.bias=-.00025;
 scene.add(soleil,soleil.target);renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.shadowMap.autoUpdate=false;
 const remplissage=new T.DirectionalLight(0xbceaff,.64);remplissage.position.set(1,1,-2);scene.add(remplissage);
 const materiauxQualite=[];
 let echelle=1,changement=true,qualite=mobile?0:2,derniereMesure=0,images=0;
 function dimensions(){
  changement=true;
  const w=Math.max(1,racine.clientWidth),h=Math.max(1,racine.clientHeight);
  cam.aspect=w/h;cam.fov=cam.aspect<.9?Math.min(100,Math.max(78,360/Math.PI*Math.atan(.555/cam.aspect))):pc?62:67;cam.updateProjectionMatrix();
  const pixels=[710000,1600000,2950000][qualite];
  renderer.setPixelRatio(Math.min(devicePixelRatio,[1,1.35,1.8][qualite],Math.sqrt(pixels/(w*h)))*(qualite===0?echelle:1));
  renderer.setSize(w,h,false);
 }
 function definir(q,auto=false){
  qualite=q;echelle=1;
  if(q<2&&cinema)cinema.liberer();
  if(!auto)try{stockage.setItem(mobile?'jeu.mobile13':'jeu.pc13',String(q))}catch{}
  for(const [mesh,detail,rapide] of materiauxQualite)mesh.material=q?detail:rapide;
  const nom=['basse','moyenne','haute'][q];
  id('qualite').querySelector('span').textContent='Qualité : '+nom;
  id('qualite').setAttribute('aria-label','Qualité graphique : '+nom+'. Changer la qualité');
  renderer.shadowMap.enabled=q>0;
  if(soleil.shadow.map){soleil.shadow.map.dispose();soleil.shadow.map=null}
  soleil.shadow.mapSize.setScalar(q===2?2048:1024);
  renderer.shadowMap.needsUpdate=true;derniereMesure=0;images=0;
  dimensions();
  if(auto&&id("chargement").hidden)conseil('Qualité réduite pour améliorer la fluidité.');
 }
 id('qualite').onclick=()=>definir((qualite+1)%3);
 try{
  const choix=stockage.getItem(mobile?'jeu.mobile13':'jeu.pc13');
  if(['0','1','2'].includes(choix))qualite=Number(choix);
 }catch{}
 definir(qualite,true);
 addEventListener('resize',dimensions);
 document.addEventListener('fullscreenchange',dimensions);
 // Motifs dessinés sur place. La lumière au sol et les ombres de contact
 // restent visibles sur les tablettes même sans carte d’ombres.
 let graine=132;
 const rand=()=>((graine=(1664525*graine+1013904223)>>>0)/4294967296);
 const bois=texture(512,256,(c,w,h)=>{
  c.fillStyle='#dfb68b';c.fillRect(0,0,w,h);
  for(let i=0;i<750;i++){
   c.fillStyle='rgba(114,54,19,'+(rand()*.135)+')';c.fillRect(rand()*w-80,rand()*h,rand()*180+40,rand()*2+.5);
  }
 });
 const planche=pc?pc.bois():new T.MeshStandardMaterial({map:bois,roughness:.52});
 function sol(lab){
  if(pc){
   const dalle=boite(0,-.061,lab?-8.75:.75,10,.12,9.5,pc.surface(lab,collisions));
   dalle.castShadow=false;dalle.userData.sol=true;return;
  }
  const map=texture(1024,1024,(c,w,h)=>{
   const taille=lab?128:64;
   for(let j=0;j<w;j+=taille)for(let i=0;i<h;i+=taille){
    const l=Math.round(rand()*8);
    c.fillStyle=lab?'rgb('+(184+l)+','+(203+l)+','+(207+l)+')':'rgb('+(110+l)+','+(127+l)+','+(151+l)+')';
    c.fillRect(j,i,taille,taille);c.strokeStyle='#21365439';c.strokeRect(j,i,taille,taille);
   }
   for(let i=0;i<55000;i++){c.fillStyle=rand()<.5?'#21416a0c':'#ffffff1a';c.fillRect(rand()*w,rand()*h,2,2)}
   for(let i=0;i<3;i++){
    const g=c.createLinearGradient(0,0,725,0);g.addColorStop(0,'#fff7df96');g.addColorStop(1,'#f9f7ef00');
    c.fillStyle=g;c.beginPath();let y=75+i*320;c.moveTo(0,y);c.lineTo(735,y+190);c.lineTo(735,y+354);c.lineTo(0,y+155);c.fill();
   }
   for(const [x0,x1,z0,z1] of collisions){
    let x=(x0+5)*102.4,y=(z0+(lab?13.5:4))*1024/9.5;
    c.fillStyle='#0a192839';c.filter='blur(15px)';c.fillRect(x,y,(x1-x0)*102.4,(z1-z0)*108);c.filter='none';
   }
   c.strokeStyle='#15304f60';c.lineWidth=18;c.filter='blur(16px)';c.strokeRect(0,0,w,h);
  });
  const m=boite(0,-.061,lab?-8.75:.75,10,.12,9.5,new T.MeshStandardMaterial({map,roughness:.7}));m.castShadow=false;
 }
 const panorama=texture(768,384,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#82c6f1');g.addColorStop(.68,'#fff3cf');g.addColorStop(1,'#bddeea');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<16;i++){
   const x=i*55-20,y=135+rand()*142;c.fillStyle=i%2?'#99b3cc':'#b8ccde';c.fillRect(x,y,64,260);
   c.fillStyle='#dce7ed';for(let k=0;k<4;k++)for(let j=0;j<6;j++)c.fillRect(x+k*13+5,y+12+j*19,8,9);
  }
  for(let i=0;i<66;i++){c.fillStyle=['#529c95','#74b48b','#b1dcb0'][i%3];c.beginPath();c.arc(rand()*w,300+rand()*100,22+rand()*42,0,pi*2);c.fill()}
 });
 const schema=texture(768,384,(c,w,h)=>{
  c.fillStyle='#192e4c';c.fillRect(0,0,w,h);c.strokeStyle='#334c6a';
  for(let i=0;i<768;i+=32){c.beginPath();c.moveTo(i,0);c.lineTo(i,384);c.moveTo(0,i);c.lineTo(768,i);c.stroke()}
  c.fillStyle='#84f8d5';c.font='bold 31px monospace';c.fillText('01    /    LINUX',48,57);
  c.fillStyle='white';c.font='bold 44px monospace';c.fillText('$ pwd',52,147);
  c.fillStyle='#88e9d5';c.font='29px monospace';c.fillText('/home/campus',52,193);
  c.fillStyle='white';c.font='bold 44px monospace';c.fillText('$ ls',52,269);
  c.fillStyle='#ffcd64';c.font='29px monospace';c.fillText('cours   projets',52,316);
  c.lineWidth=5;c.strokeStyle='#87b3d8';
  for(const y of [101,196,291]){
   c.beginPath();c.moveTo(480,101);c.lineTo(480,y);c.lineTo(530,y);c.stroke();
   c.fillStyle=y===101?'#85f9dc':'#ffcd64';c.fillRect(525,y-18,41,34);
   c.fillStyle='white';c.font='bold 23px monospace';
   c.fillText(y===101?'campus':y===196?'cours':'projets',584,y+8);
  }
 });
 for(const lab of [false,true]){
  const z=lab?-8.75:.75,accent=lab?'#23847e':'#5553ac';
  boite(0,3.63,z,10,.12,9.5,pc?pc.plafond:'#e7ebf1').castShadow=false;
  if(pc){pc.fenetres(z);pc.lumieres(z,lab)}
  for(const x of [-5.08,5.08]){
   if(x>0||!pc)boite(x,1.8,z,.16,3.6,9.5,lab?'#d5e6e9':'#d5dced').castShadow=false;
   boite(x*.973,.48,z,.14,.96,9.5,lab?'#386679':'#424f74');
   boite(x*.963,.06,z,.15,.12,9.5,fonce);
   boite(x*.966,.98,z,.15,.045,9.5,accent);
  }
  for(const dx of [-3,0,3]){
   if(!pc)panneau(-4.97,2.13,z+dx,2.66,1.95,panorama,pi/2);
   for(const d of [-1.34,0,1.34])boite(-4.91,2.13,z+dx+d,.13,2.08,.08,fonce);
   for(const y of [1.13,2.73,3.13])boite(-4.91,y,z+dx,.13,.08,2.75,fonce);
   boite(-4.83,1.05,z+dx,.36,.09,2.89,blanc);
   for(let i=0;i<5;i++)boite(-4.82,3.1-i*.075,z+dx,.135,.031,2.73,blanc).rotation.z=.13;
  }
  for(const zz of [-3,0,3])for(const xx of [-2.65,2.65]){
   boite(xx,3.53,z+zz,2.5,.07,.57,metal);boite(xx,3.48,z+zz,2.37,.04,.45,'!#fffef8');
  }
  for(const xx of [-4,-2,0,2,4])boite(xx,3.56,z,.025,.022,9.5,'#c9cfdb');
  for(const zz of [-4,-2,0,2,4])boite(0,3.56,z+zz,10,.022,.025,'#c9cfdb');
  if(!pc)for(const x of [-.96,.96])boite(x,.003,z,.045,.007,9.45,lab?menthe:'!#efe0a2');
  for(const zz of [-2.85,.2,3.2])for(const s of [-1,1])boite(s*.12,.005,z+zz,.295,.009,.058,lab?'!#257b7b':'!#ffe099').rotation.y=-s*.52;

  panneau(4.973,2.24,z-1.75,3.1,1.55,schema,-pi/2);
  for(let i=0;i<20;i++)boite(4.91,1.8,z+1.22+i*.143,.12,3.58,.095,lab?'#78989c':planche);
 }

 // Cloison et porte coulissante motorisée.
 for(const s of [-1,1]){
  boite(3.07*s,1.8,-4,3.86,3.6,.22,pc?pc.mur:s===-1?'#394785':'#263c61');
  for(let j=0;j<9;j++)boite(s*(3.6+.154*j),1.79,-3.865,.08,3.58,.055,'#465581');
  boite(1.11*s,1.36,-4,.14,2.72,.4,sombre);
  boite(1.03*s,1.36,-4,.035,2.66,.41,menthe);
  boite(s*3.08,.085,-4,3.85,.17,.29,fonce);
 }
 boite(0,3.155,-4,2.33,.89,.25,fonce);
 boite(0,2.71,-4,2.35,.12,.42,sombre);
 panneau(0,3,-3.856,2.02,.34,panneauTexte('02   LABORATOIRE','#8df6db','#182e48',61));
 panneau(0,3,-4.16,2.03,.34,panneauTexte('01   INFORMATIQUE','#cae3ff','#202643',60),pi);
 panneau(-2.39,2.49,-3.851,2.06,.35,panneauTexte('INFORMATIQUE','#fbfdff','#263367',71));
 panneau(2.43,2.46,-3.851,1.88,.32,panneauTexte('ALGOENTRAÎNE','#ffdb84','#182b48',75));


 const porte=new T.Group();scene.add(porte);
 const vantail=boite(0,1.345,-4,2.08,2.69,.11,'#729cae',porte);
 if(pc){vantail.visible=false;pc.habillerPorte(porte)}
 else for(const s of [-1,1]){
  boite(0,1.58,-4+.064*s,1.86,1.38,.022,fonce,porte);
  boite(0,1.58,-4+.08*s,1.72,1.24,.02,'#2a6975',porte);
  for(let j=0;j<4;j++)boite(0,1.32+j*.085,-4+.095*s,1.72,.03,.005,'#81afb1',porte);
  boite(0,.21,-4+.064*s,1.98,.28,.019,metal,porte);
  boite(-.76,1.16,-4+.114*s,.072,.39,.09,laiton,porte);
  boite(0,2.51,-4+.069*s,.85,.039,.02,menthe,porte);
 }
 // Un seul écran partagé par les postes. Les zones de clic gardent leur
 // géométrie propre, indépendamment du regroupement des maillages.
 const ecran=texture(768,448,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#171f50');g.addColorStop(1,'#4e46be');
  c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<15;i++)for(let j=0;j<12;j++){c.fillStyle='#ffffff24';c.beginPath();c.arc(400+i*26,j*40,3,0,pi*2);c.fill()}
  c.fillStyle='#95fadc';c.font='bold 29px monospace';c.fillText('ALGOENTRAÎNE   /   01',48,75);
  c.fillStyle='white';c.font='800 86px system-ui';c.fillText('Mission',42,215);
  c.fillStyle='#ffce65';c.fillRect(51,280,308,88);
  c.fillStyle='#14203b';c.font='bold 38px system-ui';c.fillText('Démarrer  →',74,339);
  c.fillStyle='#72ffdc';c.font='bold 148px monospace';c.fillText('›_',515,278);
 });
 const chargeur=new T.GLTFLoader();
 const elements=new Map();
 await Promise.all(['informatique','labo'].map(async fichier=>{
  try{
   const pack=await chargeur.loadAsync('jeu/'+fichier+'.glb');
   for(const o of pack.scene.children)elements.set(o.name,o);
  }catch{conseil('Mobilier simplifié. Vérifie ta connexion pour charger les modèles.')}
 }));
 function modele(n,x,y,z,h,angle=0){
  const ref=elements.get(n);if(!ref)return;
  const m=ref.clone(),taille=new T.Box3().setFromObject(m).getSize(new T.Vector3());
  m.scale.multiplyScalar(h/taille.y);m.position.set(x,y+h/2,z);m.rotation.y=angle;
  m.traverse(obj=>{
   if(!obj.isMesh)return;
   obj.castShadow=obj.receiveShadow=true;
   const cle=obj.material.name.split('.')[0];
   const teinte={metalDark:'#1a2742',metalMedium:'#475675',metal:'#89a0ae',metalLight:blanc,wood:n==='bookcaseOpen'?fonce:'#bd9872',woodDark:'#6e5747',plant:'#26946e',carpet:n==='stoolBar'?'#037d79':'#445489',carpetDarker:'#e36947',carpetWhite:'#efc259'}[cle];
   if(teinte)obj.material=mat(teinte);
  });
  fixe.add(m);
 }
 const posteCyber=postesCyber({boite,panneau,texture,cible,pc});
 const ciblePC=(x,z,y)=>{
  const obj=boite(x,y,z,1.26,.94,.39,sombre,scene);
  obj.visible=false;obj.updateMatrixWorld();cibles.push(obj);
 };
 function ordinateur(x,z,y){
  boite(x,y+.055,z,.43,.05,.24,metal);boite(x,y+.24,z,.09,.42,.075,fonce);
  if(pc){pc.bureau(x,z,y);ciblePC(x,z,y+.49);return}
  boite(x,y+.529,z,.99,.606,.064,sombre);
  boite(x,y+.225,z,.96,.034,.075,'#28395b');
  boite(x+.415,y+.225,z+.04,.05,.009,.005,menthe);
  panneau(x,y+.54,z+.034,.938,.546,ecran);
  ciblePC(x,z,y+.49);
  modele('computerKeyboard',x,y+.017,z+.366,.054);
  for(let i=-6;i<=6;i++)for(let j=0;j<4;j++)boite(x+i*.038,y+.073,z+.332+.034*j,.034,.014,.028,fonce);
  modele('computerMouse',x+.422,y+.021,z+.375,.045);
  boite(x+.44,y+.008,z+.38,.296,.013,.264,'#28375b');
 }
 for(const z of [1.12,-1.52])for(const s of [-1,1]){
  const x=s*2.74;
  boite(x,.793,z,3.1,.084,1.04,planche);
  boite(x,.72,z,3.04,.062,.99,fonce);
  cell(x,z,3.1,1.04);
  for(const k of [-1,1]){
   for(const d of [-1,1])boite(x+k*1.37,.36,z+d*.37,.079,.72,.079,fonce);
   boite(x+k*1.37,.058,z,.08,.116,.88,fonce);
   ordinateur(x+k*.74,z-.13,.837);
   const chaise=x+k*.74+s*.31;
   if(pc)pc.siege(chaise,z+.86,s);else modele('chairDesk',chaise,0,z+.86,1.04,pi+s*.25);
   cell(chaise,z+.87,.57,.57);
  }
  if(pc){pc.accessoires(x,z);campus.poste(x,z)}
  modele('plantSmall2',x,.836,z-.15,.344);
  boite(x,.61,z-.475,2.91,.2,.05,metal);
 }
 // Poste frontal décalé vers le centre pour un accès facile en portrait.
 for(const s of [-1,1]){
  if(pc)pc.plantes(s*1.68,-3.35);else modele('pottedPlant',s*1.68,0,-3.35,1.53);
  cell(s*1.68,-3.35,.62,.62);
  modele('bookcaseOpen',s*3.03,0,-3.48,2.13,pi);
  cell(s*3.03,-3.48,1,.69);
  for(let j=0;j<4;j++)for(let k=0;k<6;k++){
   const h=.23+rand()*.13;
   boite(s*3.03-.34+k*.123,.13+j*.48+h/2,-3.31,.101,h,.22,[laiton,'#588ab0','#80b6b1','#eee0c8'][Math.floor(rand()*4)]);
  }
  modele('pottedPlant',4.42*s,0,4.49,1.74);cell(4.42*s,4.49,.74,.74);
 }
 for(const s of [-1,1])for(const z of [-7,-10.6]){
  const x=s*2.72;
  if(pc)pc.labo(x,z);
  cell(x,z,3.05,1.23);boite(x,.91,z,3.05,.12,1.23,'#243b52');
  for(const dec of [-1.08,1.08]){
   boite(x+dec,.44,z,.84,.88,1.13,'#d8e4e7');
   for(const y of [.2,.49,.755]){
    boite(x+dec,y,z+.562,.79,.24,.03,'#afcad1');
    boite(x+dec,y+.05,z+.6,.35,.025,.044,metal);
   }
  }
  modele('stoolBar',x,0,z+.76,.72);cell(x,z+.76,.52,.52);
  boite(x,.134,z-.46,2.95,.25,.091,'#456987');
  posteCyber(x,z);
 }
 for(const x of [-3.14,3.14]){
  if(pc)pc.plantes(x+Math.sign(x),-12.79);else modele('pottedPlant',x+Math.sign(x),0,-12.79,1.54);
  cell(x+Math.sign(x),-12.79,.77,.77);
 }
 if(campus)campus.murs();
 sol(false);sol(true);
 // Deux sas et une allée de serveurs. Les voyants sont dessinés sur une
 // texture commune pour éviter de créer un objet 3D par diode.
 const progres=progressionJeu;
 function cible(x,y,z,w,h,d,type){
  const objet=boite(x,y,z,w,h,d,sombre,scene);
  objet.userData.action=type;objet.visible=false;objet.updateMatrixWorld();cibles.push(objet);return objet;
 }
 for(const z of [-1,-10.5]){
  cible(4.95,2.21,z,.16,1.84,3.2,'tableau');
  panneau(4.96,1.28,z,2.02,.32,panneauTexte('MES MISSIONS   ↗','#78ffdf','#162d56',68),-pi/2);
 }
 function sas(z,nom,condition,raison,retour){
  const mobile=new T.Group();scene.add(mobile);
  const face=boite(0,1.32,z,2.12,2.64,.105,'#324f6e',mobile);
  for(const s of [-1,1]){
   boite(s*3.065,1.8,z,3.87,3.6,.26,pc?pc.mur:'#204455');
   boite(1.103*s,1.34,z,.134,2.68,.4,fonce);
   boite(s*.94,1.31,z,.04,2.58,.15,bleu,mobile);
   boite(0,1.54,z+s*.07,1.55,.91,.032,sombre,mobile);
   for(let i=-2;i<=2;i++)boite(0,1.54+i*.15,z+s*.099,1.4,.046,.012,'#446687',mobile);
   boite(0,.165,z+s*.073,1.86,.16,.042,fonce,mobile);
  }
  boite(0,3.12,z,2.28,.96,.26,fonce);
  panneau(0,3.06,z+.14,2.25,.39,panneauTexte(nom,'#c2edff','#172944',57));
  panneau(0,3.06,z-.14,2.25,.39,panneauTexte(retour,'#9af7ef','#172944',57),pi);
  const diode=boite(0,2.62,z,2.14,.088,.44,'!#ffb55a',scene);
  return {z,condition,raison,face,mobile,diode,ouverture:0,demande:false};
 }
 const portes=[
  sas(-13.5,'03   SALLE SERVEUR',progres.ouvert,'Réussis une mission pour débloquer la salle serveur.','02   LABORATOIRE'),
  sas(-20,'04   COFFRE',progres.active,'Touche un serveur pour activer le système.','03   SALLE SERVEUR')
 ];
 const avantServeurs=new Set(fixe.children);
 if(pc)pc.serveurs();
 const rack=texture(384,768,(c,w,h)=>{
  c.fillStyle='#0c1628';c.fillRect(0,0,w,h);
  for(let i=0;i<12;i++){
   const y=i*64;
   c.fillStyle='#29374f';c.fillRect(6,y+4,w-12,55);
   c.fillStyle='#10192e';c.fillRect(22,y+10,335,40);
   for(let j=0;j<6;j++){
    const x=29+j*42;
    c.fillStyle='#344664';c.fillRect(x,y+14,35,32);
    c.fillStyle='#151f35';c.fillRect(x+4,y+17,27,17);
    c.fillStyle=rand()>.12?'#67ffd8':'#ffbd74';c.fillRect(x+5,y+38,12,5);
   }
   for(let j=0;j<4;j++){
    c.fillStyle=j===1?'#41ebff':'#7183be';c.fillRect(295+j*14,y+18,7,7);
    c.fillStyle='#3a5177';c.fillRect(295+j*14,y+29,7,14);
   }
  }
 });
 const bande=panneauTexte('SERVEUR    ›','#80fce3','#0b1e3c',83);
 const solTechnique=texture(pc?1024:512,pc?1024:512,(c,w,h)=>{
  if(pc){c.scale(2,2);w=h=512}
  const g=c.createLinearGradient(0,0,w,0);
  for(const [n,couleur] of [[0,'#18253d'],[.32,'#142339'],[.39,'#354960'],[.5,'#52617b'],[.61,'#354960'],[.68,'#142339'],[1,'#18253d']])g.addColorStop(n,couleur);
  c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<18000;i++){c.fillStyle=i%2?'#ffffff09':'#08103225';c.fillRect(rand()*w,rand()*h,2,2)}
  for(let i=0;i<10;i++){
   c.fillStyle='#0f1e35';c.fillRect((i+.5)*51.2,0,1,h);
   for(const x of [183,319]){
    c.fillStyle='#0f2336';c.fillRect(x,i*51.2,10,44);
    for(let k=0;k<12;k++){c.fillStyle='#476178';c.fillRect(x+1,i*51.2+k*3.5+1,8,1)}
   }
  }
 });
 boite(0,-.075,-18.25,10,.15,9.5,new T.MeshBasicMaterial({map:solTechnique})).userData.sol=true;
 boite(0,3.65,-18.25,10,.12,9.5,'#131f38');
 for(const s of [-1,1]){
  boite(5*s,1.8,-18.25,.16,3.6,9.5,'#1d2841');
  boite(1.01*s,.013,-16.75,.034,.015,6.5,bleu);
  for(const z of [-15.7,-17.7,-19.35])boite(.124*s,.008,z,.301,.006,.045,menthe).rotation.y=-s*.55;
  boite(1.06*s,3.53,-16.75,.12,.045,6.5,bleu);
  for(const z of [-14.95,-16.8,-18.65]){
   const x=2.58*s;
   cell(x,z,2.16,1.14);
   boite(x,1.29,z,2.16,2.58,1.14,'#111a2e');
   boite(x,2.58,z,2.2,.1,1.18,'#576682');
   for(const k of [-1,1]){
    const xx=x+.532*k;
    panneau(xx,1.26,z+.575,.975,2.19,rack);
    boite(xx,2.45,z+.58,.89,.038,.03,menthe);
   }
   panneau(x-1.084*s,1.246,z,.963,2.17,rack,-s*pi/2);
   panneau(x-1.088*s,2.41,z,.82,.14,bande,-s*pi/2);
   cible(x,1.29,z,2.24,2.64,1.24,'serveur');
  }
  for(let j=0;j<5;j++)boite(s*2.34,3.38,-14-j*1.25,3.75,.045,.1,'#53688c');
 }
 for(let j=0;j<10;j++)boite(0,.004,-13.55-j,10,.004,.011,'#16233f');
 boite(0,1.8,-23,10,3.6,.12,'#182a47');
 panneau(0,2.57,-22.92,2.08,.366,panneauTexte('PARCOURS RÉUSSI','#ffdc7d','#182a47',74));
 cyl(0,.305,-21.98,.65,.61,fonce,24);
 cyl(0,.627,-21.98,.68,.056,menthe,24);cell(0,-21.98,1.27,1.27);
 const departPrix=fixe.children.length;
 if(campus)campus.trophee();
 else{
 cyl(0,.74,-21.98,.364,.2,'#bb7423');
 cyl(0,1.028,-21.98,.103,.41,'#ffbc49');
 aspect(new T.CylinderGeometry(.415,.14,.57,32),pc?pc.or:'#ffbf4f',0,1.47,-21.98);
 cyl(0,1.76,-21.98,.44,.06,'!#ffe09f',24);
 for(const s of [-1,1])aspect(new T.TorusGeometry(.226,.046,8,20),'#ffbc49',s*.365,1.48,-21.98);
 }
 const prix=new T.Group();scene.add(prix);prix.position.z=-21.98;
 for(const o of fixe.children.slice(departPrix)){
  o.position.z+=21.98;o.castShadow=false;prix.add(o);
 }
 cible(0,1.32,-21.98,1.5,1.85,1.37,'prix');
 const serveur=new T.Group();scene.add(serveur);
 for(const enfant of fixe.children)if(!avantServeurs.has(enfant))enfant.userData.serveur=true;

 const studio=entreprise41({T,scene,fixe,pc,campus,boite,aspect,cyl,texture,panneau,panneauTexte,mat,planche,cell,cible});
 const reunion=reunion42();
 const equipe=equipe42(T,studio.partie,studio.places,reunion);
 const mouvement=mouvements41({T,scene,aspect,boite,mat,pc,studio,prix});
 // Réduire les appels au GPU. Les objets mobiles et les verres restent séparés.
 fixe.updateMatrixWorld(true);
 const lots=new Map(),uniques=[];
 fixe.traverse(obj=>{
  if(!obj.isMesh)return;
  if(obj.material.transparent){uniques.push(obj);return}
  const cible=obj.userData.studio?studio.partie:obj.userData.serveur?serveur:scene;
  const sol=obj.userData.sol||obj.position.y>=0&&obj.position.y<=.017&&obj.geometry.type==='BoxGeometry';
  const cle=cible.uuid+obj.material.uuid+(obj.castShadow?'1':'0')+(sol?'s':'');
  if(!lots.has(cle))lots.set(cle,{cible,material:obj.material,ombre:obj.castShadow,formes:[],sol});
  const geometrie=obj.geometry.index?obj.geometry.toNonIndexed():obj.geometry.clone();
  geometrie.applyMatrix4(obj.matrixWorld);
  for(const attr of Object.keys(geometrie.attributes)){
   if(attr!=='position'&&attr!=='normal'&&!(attr==='uv'&&obj.material.map))geometrie.deleteAttribute(attr);
  }
  lots.get(cle).formes.push(geometrie);
 });
 for(const obj of uniques)(obj.userData.studio?studio.partie:scene).attach(obj);
 for(const {cible,material,ombre,formes,sol} of lots.values()){
  const geometrie=T.mergeGeometries(formes);
  const fusion=new T.Mesh(geometrie,material);fusion.castShadow=ombre;fusion.receiveShadow=!material.isMeshBasicMaterial;cible.add(fusion);if(sol)sols.add(fusion);
  // L'éclairage du décor fixe est précalculé aux sommets en qualité basse.
  if(!material.isMeshBasicMaterial){
   const normales=geometrie.attributes.normal,couleurs=new Uint8Array(normales.count*3);
   for(let i=0;i<normales.count;i++){
    const x=normales.getX(i),y=normales.getY(i),z=normales.getZ(i);
    const l=.57+.22*y+.56*Math.max(0,-x*.60+y*.71+z*.36)+.19*Math.max(0,x*.4+y*.5-z*.7);
    couleurs[3*i]=Math.min(255,l*232);couleurs[3*i+1]=Math.min(255,l*238);couleurs[3*i+2]=Math.min(255,l*249);
   }
   geometrie.setAttribute('color',new T.BufferAttribute(couleurs,3,true));
   const rapide=new T.MeshBasicMaterial({map:material.map,color:material.color,vertexColors:true});
   materiauxQualite.push([fusion,material,rapide]);if(!qualite)fusion.material=rapide;
  }
  for(const geom of formes)geom.dispose();
 }
 scene.remove(fixe);fixe.clear();lots.clear();elements.clear();

 // Le mode photo n'inclut aucun élément HTML, pseudonyme ou énoncé.
 const modePhoto=()=>racine.classList.toggle('sans-interface');
 let capture=false;
 id('photo13').hidden=!pc;
 id('photo13').onclick=()=>{
  id('instructions').close();capture=true;changement=true;
 };
 const sensibilite=id('sens13');
 try{sensibilite.value=stockage.getItem('regard13')||'100'}catch{}
 sensibilite.oninput=()=>{try{stockage.setItem('regard13',sensibilite.value)}catch{}};
 const touches=new Set(),joystick=new T.Vector2(),rayon=new T.Raycaster();
 const manette=id('joystick'),manche=id('manche');
 let angle=0,vertical=-.095,rotation=null,pouce=null,ouverture=0,volontaire=false,zonePorte=false,salle=-1;
 const pos=cam.position;
 let sauvegarde=0,sale=false;
 const numero=sallesJeu.numero;
 let cibleSol=null,chemin=[];
 const arrivee=id('but39'),repere=id('repere39');
 function arreter(){chemin=[];cibleSol=null;arrivee.hidden=true}
 function actionObjet(obj){
  bloquer();enregistrer();
  const type=obj.userData.action;
  if(type==='web')missionsChercheur('info-web');
  else if(type==='cyber')missionsChercheur('info-hyg');
  else if(type)missionsChercheur.bilan(type);
  else missionsChercheur();
 }
 // Un seul repère à la fois, projeté dans l'espace de la pièce active.
 const projection=new T.Vector3();
 function projeter39(point,hausse=0){
  projection.set(point.x,point.y+hausse,point.z).project(cam);
  if(projection.z< -1||projection.z>1)return null;
  return [(projection.x+1)*racine.clientWidth*.5,(1-projection.y)*racine.clientHeight*.5];
 }
 function indices(){
  cam.updateMatrixWorld();
  const final=chemin.at(-1)||cibleSol;
  if(final){
   const p=projeter39({x:final.x,y:.024,z:final.z});
   arrivee.hidden=!p;
   if(p){arrivee.style.left=p[0]+'px';arrivee.style.top=p[1]+'px'}
  }
  const w=racine.clientWidth,h=racine.clientHeight;
  let meilleur=null,note=Infinity;
  for(const o of cibles){
   const v=o.position,type=o.userData.action;
   if(numero(v.z)!==salle||type==='prix')continue;
   const distance=Math.hypot(v.x-pos.x,v.z-pos.z);
   if(distance>9||distance<.52)continue;
   const point=type==='serveur'?{x:Math.sign(v.x)*1.44,y:v.y,z:v.z}:v;
   let p=projeter39(point,o.userData.tablette?.054:type==='cyber'?.435:type==='serveur'?.39:type==='tableau'?.52:.382);
   if(!p||p[0]<14||p[0]>w-14||p[1]<Math.min(156,h*.34)||p[1]>h-120)continue;
   p[0]=Math.max(55,Math.min(w-55,p[0]));
   const score=distance-(o.userData.tablette?.65:0)+Math.abs(p[0]/w-.5)*5+(type==='tableau'?4:0)+(salle===1&&type!=='cyber'?9:0);
   if(score<note){note=score;meilleur={o,p,type}}
  }
  repere.hidden=!meilleur;
  if(!meilleur){repere.onclick=null;return}
  const {o,p,type}=meilleur;
  const texte=({web:'Projet web',cyber:'Cyber',tableau:'Bilan',serveur:progres.active()?'Console':'Activer'})[type]||'Mission';
  if(repere.dataset.nom!==texte){repere.querySelector('span').textContent=texte;repere.dataset.nom=texte}
  repere.style.left=p[0]+'px';repere.style.top=p[1]+'px';
  repere.onclick=()=>actionObjet(o);
 }
 function enregistrer(){
  if(!sale)return;
  progressionJeu.placer({x:pos.x,z:pos.z,angle,vertical});sale=false;sauvegarde=performance.now();
 }
 addEventListener('pagehide',enregistrer);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)enregistrer()});
 function replacer(){
  cam.position.set(0,pc?1.54:1.55,pc?4.73:4.5);angle=0;vertical=-.095;
  if(cam.aspect<.92)cam.position.z=5
  volontaire=false;ouverture=0;porte.position.x=0;salle=-1;
  changement=sale=true;
 }
 replacer();
 const mem=progres.position();
 if(mem&&[mem.x,mem.z,mem.angle,mem.vertical].every(Number.isFinite)){
  equipe.accueillir(mem);studio.entree(mem.z);
  if(mem.z< -3.5){ouverture=1;volontaire=true;porte.position.x=-2.18}
  for(const p of portes)if(mem.z<p.z+.5&&p.condition()){p.demande=true;p.ouverture=1;p.mobile.position.x=-2.22}
  if((mem.z>=-13.5||progres.ouvert())&&(mem.z>=-20||progres.active())&&possible(mem.x,mem.z)){
   pos.x=mem.x;pos.z=mem.z;angle=mem.angle;vertical=T.MathUtils.clamp(mem.vertical,-1.43,1.43);
  }
 }
 sallesJeu.connecter((n,z)=>{
  bloquer();replacer();pos.z=z;if(n===3)vertical=-.01;
  if(n===4){angle=pi;vertical=-.066}
  studio.entree(z);zonePorte=false;
  if(n>0&&n<4){ouverture=1;volontaire=true;porte.position.x=-2.18}
  for(const [i,p] of portes.entries()){
   if(n<4&&n>=i+2&&p.condition()){p.demande=true;p.ouverture=1;p.mobile.position.x=-2.22}
  }
  id('aideJeu').textContent='';enregistrer();
 });
 function possible(x,z){
  const r=.258;
  if(Math.abs(x)>4.56||z>16.26||z< -22.62||!studio.passage(x,z,r)||z>14&&!equipe.libre(x,z))return false;
  if(Math.abs(z+4)<r+.17){
   if(Math.abs(x)>1.02-r)return false;
   if(x<1.04+porte.position.x+r)return false;
  }
  for(const p of portes){
   if(Math.abs(z-p.z)<.45&&(Math.abs(x)>.754||x<1.06+p.mobile.position.x+r))return false;
  }
  for(const [a,b,c,d] of collisions)if(x>a-r&&x<b+r&&z>c-r&&z<d+r)return false;
  return true;
 }
 function bloquer(){
  arreter();touches.clear();joystick.set(0,0);rotation=null;pouce=null;manche.style.transform='';
 }
 const pause=()=>document.hidden||document.querySelector('dialog[open]');
 function interagir(){
  if(zonePorte===studio.porte)sallesJeu.aller(salle===4?0:4);
  else if(zonePorte===true)traverser(0);
  else if(zonePorte&&zonePorte.condition())traverser(portes.indexOf(zonePorte)+1);
  else if(salle===4)missionsChercheur('info-web');
  else if(salle===2)missionsChercheur.bilan('serveur');
  else if(salle===3)missionsChercheur.bilan('prix');
  else missionsChercheur();
  bloquer();
 }
 id('agir').onclick=interagir;
 addEventListener('blur',bloquer);
 addEventListener('visibilitychange',bloquer);
 // L'événement close peut arriver après une nouvelle pression sur une touche.
 // Remettre les commandes à zéro dès l'ouverture, sans effacer cette pression.
 document.querySelectorAll('dialog').forEach(d=>{
  d.addEventListener('focusin',bloquer);
  d.addEventListener('close',()=>{if(!pause())canvas.focus({preventScroll:true})});
 });
 addEventListener('keydown',e=>{
  if(pause()||e.ctrlKey||e.metaKey||e.altKey)return;
  const k=e.key.toLowerCase();
  if(!e.repeat&&k==='h'&&pc)modePhoto();
  if(k==='escape')racine.classList.remove('sans-interface');
  if(['shift','z','q','w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(k)){e.preventDefault();touches.add(k)}
  if(!e.repeat&&k==='e')interagir();
  if(!e.repeat&&k==='f'&&salle===1){bloquer();enregistrer();missionsChercheur('info-hyg')}
  if(!e.repeat&&k==='r')sallesJeu.aller(0);
 });
 addEventListener('keyup',e=>touches.delete(e.key.toLowerCase()));
 function diriger(e){
  const b=manette.getBoundingClientRect(),r=b.width*.335;
  const x=(e.clientX-b.left-b.width/2)/r,y=(e.clientY-b.top-b.height/2)/r;
  // Éviter la dérive latérale lors d’une poussée presque verticale.
  joystick.set(Math.abs(x)<.18*Math.abs(y)?0:x,Math.abs(y)<.18*Math.abs(x)?0:y).clampLength(0,1);
  if(joystick.length()<.09)joystick.set(0,0);
  arreter();
  manche.style.transform='translate('+joystick.x*r+'px,'+joystick.y*r+'px)';
 }
 manette.onpointerdown=e=>{if(pouce!==null)return;pouce=e.pointerId;manette.setPointerCapture(pouce);diriger(e)};
 manette.onpointermove=e=>{if(pouce===e.pointerId)diriger(e)};
 manette.onpointerup=manette.onpointercancel=manette.onlostpointercapture=e=>{
  if(e.pointerId===pouce){pouce=null;joystick.set(0,0);manche.style.transform=''}
 };
 function orienter(dx,dy){
  angle=(angle+dx)%(2*pi);
  vertical=T.MathUtils.clamp(vertical+dy,-1.43,1.43);
  changement=sale=true;
 }
 const regard=regard42(canvas,id('vue42'),touches,sensibilite,pause,orienter,conseil);
 canvas.onpointerdown=e=>{
  if(regard.libre()){
   if(e.button===0&&!pause()){
    cam.rotation.set(vertical,angle,0,'YXZ');cam.updateMatrixWorld();
    const r=canvas.getBoundingClientRect();viser(r.left+r.width/2,r.top+r.height/2);
   }
   return;
  }
  if(e.button!==0||rotation)return;
  canvas.setPointerCapture(e.pointerId);rotation={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,dy:0};
 };
 canvas.onpointermove=e=>{
  if(regard.libre()||e.pointerId!==rotation?.id)return;
  const dx=e.clientX-rotation.x,dy=e.clientY-rotation.y;
  rotation.x=e.clientX;rotation.y=e.clientY;rotation.dx+=Math.abs(dx);rotation.dy+=Math.abs(dy);
  const vitesse=(e.pointerType==='touch'?.0056:.0036)*Number(sensibilite.value)/100;
  if(rotation.dx+rotation.dy>=11)arreter();
  orienter(-dx*vitesse,-dy*vitesse);
 };
 function traverser(i){
  const z=sallesJeu.limites[i];
  if(i&&!portes[i-1].condition()){conseil(portes[i-1].raison);return}
  if(Math.abs(numero(pos.z)-i-.5)>.51)return;
  sallesJeu.aller(pos.z>=z?i+1:i);
 }
 function viser(x,y){
  const rect=canvas.getBoundingClientRect();
  rayon.setFromCamera(new T.Vector2((x-rect.left)*2/rect.width-1,1-(y-rect.top)*2/rect.height),cam);
  const [clic]=rayon.intersectObjects([...cibles,studio.porte,vantail,...portes.map(p=>p.face)],false);
  if(!clic||clic.distance>10.5){
   const direction=rayon.ray.direction;
   if(direction.y>=-.01)return;
   const distance=-rayon.ray.origin.y/direction.y;
   if(distance>12)return;
   const pt=rayon.ray.at(distance,new T.Vector3());
   arreter();
   if(numero(pt.z)!==salle){conseil('Touche la porte ou utilise Salles pour changer de pièce.');return}
   chemin=cheminDansSalle(pos,pt,collisions,possible,numero);
   if(!chemin.length){conseil('Choisis un espace libre au sol.');return}
   cibleSol=chemin.shift();changement=true;return;
  }
  if(clic.object===studio.porte&&(salle===0||salle===4)){sallesJeu.aller(salle===4?0:4);return}
  if(clic.object===vantail&&salle<2){traverser(0);return}
  const sas=portes.find(p=>p.face===clic.object);
  if(sas){
   if(Math.abs(pos.z-sas.z)>9.6)return;
   if(!sas.condition()){conseil(sas.raison);return}
   traverser(portes.indexOf(sas)+1);return;
  }
  if(numero(clic.point.z)!==numero(pos.z))return;
  actionObjet(clic.object);
 }
 canvas.onpointerup=e=>{
  if(rotation?.id!==e.pointerId)return;
  const clic=rotation.dx+rotation.dy<11;
  rotation=null;if(clic)viser(e.clientX,e.clientY);
 };
 canvas.onpointercancel=canvas.onlostpointercapture=()=>rotation=null;
 const appui=(...cles)=>Number(cles.some(k=>touches.has(k)));
 addEventListener('blur',bloquer);
 // Une seule image d’ambiance en attente. Les commandes du joueur restent prioritaires.
 const gl=renderer.getContext();
 let finImage=null,debutImage=0,reposJusqua=0;
 function decorPret(){
  const maintenant=performance.now();
  if(finImage){
   if(gl.clientWaitSync(finImage,0,0)===gl.TIMEOUT_EXPIRED)return false;
   gl.deleteSync(finImage);finImage=null;
   const cout=maintenant-debutImage;
   if(cout>100)reposJusqua=maintenant+Math.min(4000,cout*1.5);
  }
  return maintenant>=reposJusqua;
 }
 let dernierePosition=performance.now(),dernierRendu=0,actif=true;
 function boucle(temps){
  requestAnimationFrame(boucle);
  if(!actif||document.hidden||pause()){reunion.afficher(false);mouvement.interrompre();changement=true;enregistrer();dernierePosition=temps;derniereMesure=0;images=0;bloquer();return}
  if(qualite===0&&temps-dernierRendu<30)return;
  dernierRendu=temps;
  const dt=Math.min(.22,Math.max(.001,(temps-dernierePosition)*.001));dernierePosition=temps;
  regard.clavier(Math.min(dt,.085),appui);
  if(studio.coulisser(pos,angle,dt,matchMedia('(prefers-reduced-motion: reduce)').matches))changement=true;
  const x=appui('arrowright','d')-appui('arrowleft','q','a')+joystick.x;
  const z=appui('arrowdown','s')-appui('arrowup','z','w')+joystick.y;
  const pas=dt*(appui('shift')?5.25:3.35)/Math.max(1,Math.hypot(x,z));
  let dx=(x*Math.cos(angle)+z*Math.sin(angle))*pas,dz=(-x*Math.sin(angle)+z*Math.cos(angle))*pas;
  if(x||z)arreter();
  if(cibleSol){
   const vx=cibleSol.x-pos.x,vz=cibleSol.z-pos.z,d=Math.hypot(vx,vz);
   if(d<.042){cibleSol=chemin.shift()||null;arrivee.hidden=!cibleSol;changement=true}
   else{const k=Math.min(1,pas/d);dx=vx*k;dz=vz*k}
  }
  if(dx||dz){
   const avantX=pos.x,avantZ=pos.z;
   // Des sous-pas évitent de traverser une paroi après une image lente.
   const nb=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.085));
   for(let i=0;i<nb;i++){
    let nx=pos.x+dx/nb;
    for(const [j,seuil] of sallesJeu.limites.entries()){
     const ecart=seuil-pos.z;
     if((j===0||portes[j-1].condition())&&Math.abs(pos.x)<1.65&&Math.abs(ecart)<1.68&&
        ecart*dz>0&&Math.abs(dx)<.68*Math.abs(dz)){
      const correction=Math.abs(dz)/nb*1.24;
      nx=Math.sign(pos.x)*Math.max(0,Math.abs(pos.x)-correction);
     }
    }
    if(possible(nx,pos.z))pos.x=nx;
    if(possible(pos.x,pos.z+dz/nb))pos.z+=dz/nb;
   }
   if(avantX!==pos.x||avantZ!==pos.z)changement=sale=true;
   else if(cibleSol){
    const attend=Math.abs(pos.z-5.5)<.65||Math.abs(pos.z+4)<.65&&ouverture<1||portes.some(p=>p.condition()&&p.ouverture<1&&Math.abs(pos.z-p.z)<.65);
    if(!attend){arreter();conseil('Passage bloqué. Utilise Salles pour changer de pièce.')}
   }
  }
  cam.rotation.set(vertical,angle,0,'YXZ');
  const distance=Math.abs(pos.z+4);
  if(distance<1.86&&Math.abs(pos.x)<1.68)volontaire=true;
  if(volontaire&&ouverture<1){
   changement=true;
   ouverture=Math.min(1,ouverture+dt*1.24);
   porte.position.x=-2.18*ouverture*ouverture*(3-2*ouverture);
  }
  let passage=distance<2.65&&Math.abs(pos.x)<1.56&&(pos.z+4)*Math.cos(angle)>0;
  for(const p of portes){
   const libre=p.condition(),d=Math.abs(pos.z-p.z);
   if(libre!==p.libre){p.libre=libre;p.diode.material=mat(libre?menthe:'!#ffaf57');changement=true}
   if(d<2.7&&Math.abs(pos.x)<1.68&&(pos.z-p.z)*Math.cos(angle)>0)passage=p;
   if(d<2.05&&Math.abs(pos.x)<1.68){
    if(libre)p.demande=true;
    else if(!p.avertie)conseil(p.raison);
    p.avertie=true;
   }else p.avertie=false;
   if(p.demande&&p.ouverture<1){
    p.ouverture=Math.min(1,p.ouverture+dt*1.27);
    p.mobile.position.x=-2.22*p.ouverture*p.ouverture*(3-2*p.ouverture);changement=true;
   }
  }
  if(Math.abs(pos.z-5.5)<2.35&&Math.abs(pos.x)<1.47&&(pos.z-5.5)*Math.cos(angle)>0)passage=studio.porte;
  zonePorte=passage;
  if(salle!==numero(pos.z)){
   salle=numero(pos.z);
   sallesJeu.situer(salle);
   enregistrer();
  }
  const action=passage===studio.porte||passage===true||passage?.libre?'Traverser':salle===2?'Serveur':salle===3?'Coffre':salle===4?'Projet web':'Mission';
  if(action!==id('agir').dataset.action){id('agir').dataset.action=action;id('agir').querySelector('span').textContent=action}
  if(sale&&temps-sauvegarde>800)enregistrer();
  // Les images d'ambiance ont une cadence distincte de la mesure des déplacements.
  reunion.afficher(salle===4);
  if(salle===4)reunion.actualiser(temps);
  const deplacement=changement;
  if(!deplacement){
   derniereMesure=0;images=0;
   if(!decorPret())return;
  }
  const animation=mouvement.jouer(salle,pos,temps,deplacement,qualite);
  if(!deplacement&&!animation)return;
  if(finImage){gl.deleteSync(finImage);finImage=null}
  debutImage=performance.now();
  changement=false;
  serveur.visible=salle===2||salle===3||salle===1&&portes[0].ouverture>0;
  studio.partie.visible=salle===4||studio.visible()||salle===0&&Math.cos(angle)<.21;
  const aile=salle===4;
  if(aile!==(soleil.position.z>5)){
   soleil.position.set(aile?9:-9,aile?6.22:5.25,aile?16.45:1.05);
   soleil.target.position.set(0,0,aile?11:-3);renderer.shadowMap.needsUpdate=true;
  }
  if(pc){
   pc.eclairer(salle,qualite);
   source.intensity=salle===2?.78:salle===3?.91:1.55;
   source.color.setHex(salle===0?0xe1f1ff:0xe9f6ff);
   soleil.color.setHex(aile?0xffd19b:salle===0?0xffdbad:0xfff0d9);
   soleil.intensity=aile?2.6:salle>=2?0:salle===0?3.18:2.62;
   remplissage.intensity=aile?.63:salle>=2?.21:.48;
  }
  if(aile)equipe.animer(mouvement.temps(),pos,animation);
  indices();
  if(aile)equipe.pointer(projeter39);
  if(qualite===2&&cinema){
   try{cinema.dessiner(salle)}
   catch(err){
    console.warn('Rendu standard activé',err);cinema.liberer();cinema=null;
    definir(1,true);renderer.render(scene,cam);
   }
  }else renderer.render(scene,cam);
  if(animation)finImage=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  if(capture){
   capture=false;
   try{canvas.toBlob(blob=>{
    if(!blob)return conseil('Capture indisponible dans ce navigateur.');
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.download='AlgoEntraine-salle-'+(salle+1)+'.png';a.href=url;a.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
   },'image/png')}catch{conseil('Capture indisponible dans ce navigateur.')}
  }
  if(!deplacement)return;
  if(!derniereMesure)derniereMesure=temps;
  if(temps-derniereMesure>=2000){
   const cadence=images*1000/(temps-derniereMesure);
   id('fluidite').textContent='Dernière mesure en mouvement · '+Math.round(cadence)+' images/s';
   if(qualite>0&&images>=1&&cadence<24)definir(qualite-1,true);
   else if(qualite===0&&cadence<21&&echelle>.66){echelle=Math.max(.66,echelle-.17);dimensions()}
   derniereMesure=temps;images=0;
  }
  images++;
 }
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();actif=false;finImage=null;bloquer();conseil('Rendu 3D interrompu, rétablissement en cours…')});
 canvas.addEventListener('webglcontextrestored',()=>{definir(0);actif=true});
 id('chargement').hidden=true;
 if(tactile)conseil('Pousse le joystick ou touche le sol pour avancer.');
 requestAnimationFrame(boucle);
})().catch(erreur=>{
 console.error(erreur);
 sallesJeu.sans3D();
});
