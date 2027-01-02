// Le studio occupe l'aile sud, derrière la salle informatique, de z=5,5 à 16,8 m.
// Les volumes du bâtiment, les contacts au sol et les ouvrants partagent les mêmes repères.
function entreprise41({T,scene,fixe,pc,campus,boite,aspect,cyl,texture,panneau,panneauTexte,mat,planche,cell,cible}){
 const pi=Math.PI, seuil=5.5, noir=pc?.noir||'#19252f',alu=pc?.alu||'#839195',or=pc?.or||'#cb9456';
 const lumiere='!#fff1cb',chaud='!#ffbc68',ivoire='#f4ead7',ardoise='#223037',turquoise='!#84f8e8';
 let graine=2984;
 const hasard=()=>((graine=(1664525*graine+1013904223)>>>0)/4294967296);
 const arrondi=(x,y,z,w,h,d,r,c,g)=>pc?aspect(new T.RoundedBoxGeometry(w,h,d,1,r),c,x,y,z,g):boite(x,y,z,w,h,d,c,g);
 // Porte commune. Les deux vantaux ont un dégagement réel dans les cloisons latérales.
 const vitres=[],verre=new T.MeshStandardMaterial({color:0x9cdbdf,metalness:.13,roughness:.16,opacity:.24,transparent:true,depthWrite:false});
 for(const s of [-1,1]){
  boite(3.08*s,1.81,seuil,3.86,3.62,.28,ardoise);
  for(let i=0;i<20;i++)boite(s*(1.32+i*.19),1.8,seuil,.103,3.6,.332,planche);
  boite(1.14*s,1.39,seuil,.093,2.78,.32,noir);
  boite(1.101*s,1.39,seuil,.026,2.78,.34,chaud);
  const g=new T.Group();scene.add(g);g.position.set(s*.551,0,seuil);vitres.push([s,g]);
  boite(0,1.4,0,1.094,2.76,.025,verre,g).castShadow=false;
  for(const k of [-1,1]){
   boite(k*.532,1.39,0,.031,2.76,.052,noir,g);
   boite(0,1.38+k*.057,0,1.052,.021,.032,ivoire,g);
  }
  for(const y of [.082,2.725])boite(0,y,0,1.085,.151,.072,alu,g);
  boite(-s*.419,1.14,0,.03,.63,.114,or,g);
 }
 boite(0,3.205,seuil,2.38,.88,.28,noir);
 boite(0,2.774,seuil,2.36,.054,.33,lumiere);
 panneau(0,3.119,seuil-.147,2.14,.36,panneauTexte('05   ENTREPRISE','#ffdb9c','#20292e',68),pi);
 panneau(0,3.119,seuil+.147,2.14,.36,panneauTexte('01   INFORMATIQUE','#83f9eb','#20292e',62));
 const porte=boite(0,1.387,seuil,2.18,2.77,.085,noir,scene);porte.visible=false;porte.updateMatrixWorld();
 let ouverture=0;
 function porteOuverte(t){
  ouverture=t;
  for(const [s,g] of vitres)g.position.x=s*(.551+1.114*t*t*(3-2*t));
 }
 function entree(z){porteOuverte(Math.abs(z-seuil)<.52?1:0)}
 function coulisser(p,angle,dt,reduit){
  const dz=p.z-seuil,d=Math.abs(dz);
  const approche=d<1.82&&Math.abs(p.x)<1.74&&(dz*Math.cos(angle)>0||d<.6||ouverture>0);
  const t=approche?Math.min(1,ouverture+dt*1.8):Math.max(0,ouverture-dt*1.5);
  if(t===ouverture)return false;
  porteOuverte(reduit?(approche?1:0):t);return true;
 }
 const passage=(x,z,r)=>Math.abs(z-seuil)>.17+r||Math.abs(x)+r<Math.min(1.085,1.114*ouverture*ouverture*(3-2*ouverture));
 const depart=fixe.children.length,partie=new T.Group();scene.add(partie);
 // Parquet à lames décalées. Les ombres de contact sont aussi visibles sans ombres dynamiques.
 function ombre(c,x,y,w,h,alpha){
  c.save();c.translate(x,y);c.scale(w,h);
  const g=c.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,'rgba(14,15,23,'+alpha+')');g.addColorStop(1,'rgba(12,16,19,0)');
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
 }
 const teck=texture(pc?1536:768,pc?1536:768,(c,w,h)=>{
  c.scale(w/1000,h/1130);
  for(let x=0;x<1000;x+=25)for(let y=-Math.round(hasard()*237);y<1130;y+=248){
   c.fillStyle='hsl('+(28+hasard()*5)+' 31% '+(47+hasard()*11)+'%)';c.fillRect(x,y,25,249);
   c.strokeStyle='#391e0d63';c.lineWidth=.64;c.strokeRect(x,y,25,248);
   for(let i=0;i<130;i++){
    c.fillStyle=hasard()<.5?'#ffe5b721':'#48220315';
    c.fillRect(x+hasard()*24,y+hasard()*245,.26+hasard(),hasard()*57);
   }
  }
  // Soleil de fin d'après-midi découpé par les meneaux.
  for(let i=0;i<6;i++){
   const y=31+i*183;
   const g=c.createLinearGradient(425,0,970,0);g.addColorStop(0,'#ffcb7c00');g.addColorStop(1,'#ffedbaaf');
   c.fillStyle=g;c.beginPath();c.moveTo(995,y);c.lineTo(460,y+235);c.lineTo(460,y+394);c.lineTo(995,y+161);c.fill();
  }
  for(const x of [63,937])for(const y of [131,980])ombre(c,x,y,114,128,.84);
  ombre(c,55,560,106,517,.6);
  c.filter='blur(16px)';c.strokeStyle='#1a1017a6';c.lineWidth=31;c.strokeRect(0,0,1000,1130);
 });
 const sol=boite(0,-.061,11.15,10,.12,11.3,new T.MeshStandardMaterial({map:teck,roughness:.43,bumpMap:teck,bumpScale:.0013}));
 sol.castShadow=false;sol.userData.sol=true;
 const tapis=texture(768,1024,(c,w,h)=>{
  c.fillStyle='#30414a';c.fillRect(0,0,w,h);
  for(let j=0;j<h;j+=3){
   c.fillStyle=j%2?'#b1aa8e35':'#10192745';c.fillRect(0,j,w,1);
   for(let x=0;x<w;x+=7){c.fillStyle=hasard()>.6?'#b8c3bd2e':'#24201d30';c.fillRect(x,j,5,2)}
  }
  for(const n of [12,18,46]){c.strokeStyle='#a898758c';c.lineWidth=n===18?4:1;c.strokeRect(n,n,w-2*n,h-2*n)}
  ombre(c,384,512,334,597,.86);
  for(const x of [181,587])for(const z of [232,419,605,792])ombre(c,x,z,102,105,.87);
 });
 boite(0,.012,11.58,5.14,.023,6.52,new T.MeshStandardMaterial({map:tapis,roughness:.99})).castShadow=false;
 // Plafond acoustique et deux suspensions annulaires en laiton.
 boite(0,3.67,11.15,10,.13,11.3,pc?.plafond||ivoire).castShadow=false;
 for(const s of [-1,1]){
  boite(s*2.35,3.576,11.15,.12,.074,11.28,noir);
  boite(s*2.35,3.53,11.15,.054,.025,11.24,lumiere);
  boite(s*4.57,3.51,11.15,.93,.19,11.3,ardoise);
  boite(s*4.105,3.436,11.15,.044,.05,11.25,chaud);
 }
 for(let j=0;j<26;j++)boite(-1.8+j*.144,3.56,11.53,.088,.083,8.6,planche);
 for(const [z,r,y] of [[10.36,.877,2.695],[12.93,.957,2.9]]){
  for(let k=0;k<3;k++){
   const a=2*pi*k/3;
   cyl(Math.sin(a)*r,(y+3.55)/2,z+r*Math.cos(a),.006,3.55-y,noir,6);
  }
  for(const [offset,e,c] of [[0,.044,or],[-.035,.028,lumiere]]){
   aspect(new T.TorusGeometry(r,e,8,pc?72:36),c,0,y+offset,z).rotation.x=pi/2;
  }
 }
 // Ciel lointain et immeubles à plusieurs profondeurs, visibles en se déplaçant.
 const ciel=texture(1536,512,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);
  for(const [t,col] of [[0,'#5d91bd'],[.38,'#b3d6de'],[.53,'#ffe1ac'],[.61,'#f8b980'],[.64,'#abbfc5'],[1,'#597690']])g.addColorStop(t,col);
  c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let j=0;j<240;j++){
   const x=hasard()*w,y=hasard()*286;
   c.fillStyle='#fff5da27';c.beginPath();c.ellipse(x,y,hasard()*108,hasard()*4+.3,-.025,0,pi*2);c.fill();
  }
  for(let i=0;i<160;i++){
   const x=hasard()*w,y=316-hasard()*75;
   c.fillStyle=hasard()<.4?'#788ea9a8':'#92a1b6ad';c.fillRect(x,y,13+hasard()*38,344-y);
  }
  const soleil=c.createRadialGradient(565,251,7,565,251,154);soleil.addColorStop(0,'#fffdef');soleil.addColorStop(.125,'#fffcdf');soleil.addColorStop(.14,'#fff2b8c1');soleil.addColorStop(1,'#ffd88000');
  c.fillStyle=soleil;c.fillRect(0,0,w,h);
 });
 for(const [x,z,a] of [[0,29,pi],[18.1,11.6,-pi/2]]){
  const plan=panneau(x,2.9,z,62,19,ciel,a);plan.material.fog=false;
 }
 const facades=['#526a80','#688496','#89929e','#a2a5ab'].map((col,i)=>{
  const map=texture(192,640,(c,w,h)=>{
   c.fillStyle=col;c.fillRect(0,0,w,h);
   const reflet=c.createLinearGradient(0,0,0,h);
   reflet.addColorStop(0,'#f5d3b549');reflet.addColorStop(1,'#07234275');
   c.fillStyle=reflet;c.fillRect(0,0,w,h);
   for(let y=8;y<h;y+=26)for(let x=3;x<w;x+=24){
    c.fillStyle=hasard()<.08?'#ffdc97c2':hasard()<.4?'#18304d6b':'#eaf9ff24';c.fillRect(x,y,19,21);
   }
  });return new T.MeshBasicMaterial({map,fog:false});
 });
 for(let j=0;j<28;j++){
  const lateral=j<13,x=lateral?10+hasard()*6:(j-20)*1.51,z=lateral?j*1.58+1:21+hasard()*5;
  const haut=hasard()*5.4-.88,largeur=1.25+hasard()*2.3;
  boite(x,haut-5,z,largeur,10,largeur,facades[j%4]);
  if(j%3===0)boite(x,haut+.23,z,largeur*.5,.46,.86,facades[j%4]);
 }
 for(let i=0;i<=6;i++){
  const z=5.58+1.85*i;
  boite(4.942,1.85,z,.135,3.7,.09,noir);
  boite(4.859,1.85,z,.016,3.7,.04,alu);
  if(i&&i<6)boite(4.945,1.078,z+.925,.085,.046,1.8,alu);
 }
 for(const y of [.095,3.301])boite(4.93,y,11.15,.16,.18,11.3,ardoise);
 for(const s of [-1,1]){
  for(const x of [2.76,3.85,4.93])boite(x*s,1.82,16.76,.069,3.65,.145,noir);
  boite(s*3.88,.089,16.75,2.21,.18,.17,ardoise);
 }
 // Mur média, joint creux rétroéclairé, écran du projet web.
 boite(0,1.8,16.82,5.55,3.65,.18,ardoise);
 for(let i=0;i<43;i++)boite((i-21)*.128,1.81,16.673,.097,3.62,.099,planche);
 for(const x of [-2.61,2.61])boite(x,1.81,16.61,.033,3.48,.018,chaud);
 boite(0,1.86,16.559,4.91,2.71,.097,noir);
 boite(0,1.87,16.494,4.74,2.56,.052,'!#0a1e29');
 const ecran=texture(1024,512,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#0c2e3e');g.addColorStop(1,'#132136');
  c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='#9bf9dc';c.font='bold 28px monospace';c.fillText('ALGOENTRAÎNE    /    STUDIO 05',52,69);
  c.fillStyle='#fff5de';c.font='bold 72px system-ui';c.fillText('Équipe web',48,171);
  c.fillStyle='#c0d9f2';c.font='34px system-ui';c.fillText('Projet du jour',52,236);
  c.fillStyle='#ffce7c';c.beginPath();c.roundRect(49,320,380,100,20);c.fill();
  c.fillStyle='#12233c';c.font='bold 38px system-ui';c.fillText('Mission     →',95,383);
  for(let i=0;i<4;i++){c.strokeStyle='#4993a755';c.lineWidth=2;c.beginPath();c.moveTo(549,177+i*80);c.lineTo(968,177+i*80);c.stroke()}
  c.font='bold 25px monospace';c.fillStyle='#a3c8dc';c.fillText('ACTIVITÉ',553,126);
 });
 panneau(0,1.87,16.461,4.74,2.56,ecran,pi);
 cible(0,1.87,16.42,4.78,2.58,.16,'web');
 const barres=[];
 for(let i=0;i<10;i++){
  const m=boite(-.286-i*.187,1.09,16.451,.112,1,.009,i===7?'!#ffd280':'!#65dfbc',partie);
  barres.push(m);
 }
 for(const s of [-1,1]){
  const x=3.568*s;
  cyl(x,.35,15.92,.398,.7,ivoire,24);
  cyl(x,.694,15.92,.387,.04,'#303a35');
  if(campus)campus.arbuste(x,.694,15.92,1.49);
  else for(let k=0;k<9;k++){
   const l=aspect(new T.SphereGeometry(1,6,5),'#367056',x,.97,15.92);
   l.scale.set(.107,.55,.06);l.rotation.order='YXZ';l.rotation.y=k*2.4;l.rotation.z=.61;
  }
  cell(x,15.92,.84,.84);
 }
 // Huit fauteuils et une table de réunion. La surface du plateau est à 76 cm.
 const places={};
 const cuir=new T.MeshStandardMaterial({color:0xb4663d,roughness:.56});
 const noyer=new T.MeshStandardMaterial({map:planche.map,roughness:.36,color:0xdebe9a});
 arrondi(0,.725,11.58,1.97,.086,4.94,.046,noyer);
 arrondi(0,.669,11.58,1.86,.04,4.83,.02,noir);
 for(const z of [9.99,13.17]){
  arrondi(0,.341,z,1.288,.65,.29,.078,ardoise);
  boite(0,.052,z,1.44,.052,.417,or);
 }
 cell(0,11.58,1.98,4.96);
 for(const s of [-1,1])for(const [i,z] of [9.78,10.98,12.18,13.38].entries()){
  const x=s*(1.33+hasard()*.152);
  if(i===0)places[s===1?"ines":"lea"]={x,z};
  if(i===2&&s===-1)places.marc={x,z};
  const g=new T.Group();fixe.add(g);g.position.set(x,0,z);g.rotation.y=s*pi/2+hasard()*.27-.135;
  const b=(y,d,w,h,l,r,m)=>arrondi(0,y,d,w,h,l,r,m,g);
  aspect(new T.CylinderGeometry(.036,.042,.33,12),alu,0,.267,0,g);
  for(let k=0;k<5;k++){
   const a=k*2*pi/5;
   boite(Math.sin(a)*.139,.101,Math.cos(a)*.139,.042,.045,.31,noir,g).rotation.y=a;
   aspect(new T.CylinderGeometry(.041,.041,.045,8),noir,Math.sin(a)*.267,.05,Math.cos(a)*.267,g).rotation.z=pi/2;
  }
  b(.461,0,.565,.123,.55,.056,cuir);
  b(.828,.225,.548,.778,.082,.04,noir).rotation.x=.15;
  b(.841,.188,.522,.74,.098,.047,cuir).rotation.x=.15;
  b(.866,.277,.474,.63,.031,.015,cuir).rotation.x=.15;
  for(let j=0;j<6;j++)boite(0,.648+j*.086,.245+j*.013,.443,.003,.036,'#713f29',g);
  for(const k of [-1,1]){
   boite(.265*k,.555,.03,.022,.227,.05,alu,g);
   arrondi(.265*k,.682,0,.059,.047,.328,.019,noir,g);
  }
  cell(x,z,.623,.67);
  if((s===1&&i%2===0)||(s===-1&&i===1)){
   const portable=new T.Group();fixe.add(portable);portable.position.set(s*.662,.774,z);
   portable.rotation.y=s*pi/2;
   boite(0,.009,0,.419,.018,.29,alu,portable);
   boite(0,.019,-.026,.38,.004,.136,noir,portable);
   boite(0,.019,.083,.14,.003,.079,'#90979e',portable);
   for(let k=0;k<5;k++)boite(0,.022,-.082+.026*k,.367,.003,.002,alu,portable);
   boite(0,.137,-.143,.42,.267,.015,alu,portable).rotation.x=-.16;
   boite(0,.14,-.134,.408,.25,.005,noir,portable).rotation.x=-.16;
   for(let j=0;j<7;j++)boite(-.092+(j%3)*.025,.227-.026*j,-.144+.0042*j,.131+j%3*.05,.006,.003,j%2?turquoise:chaud,portable);
   cible(s*.57,.94,z,.56,.47,.61,'web');
  }else{
   const X=s*.704;
   boite(X,.785,z,.251,.029,.342,'#203343').rotation.y=.1*s;
   boite(X,.802,z,.233,.005,.323,ivoire).rotation.y=.1*s;
   boite(X,.813,z,.18,.011,.011,noir).rotation.y=-.66*s;
  }
  cyl(s*.781,.838,z+.313,.051,.133,ivoire,24);
  cyl(s*.781,.906,z+.313,.045,.004,'#4d2b1b');
  aspect(new T.TorusGeometry(.035,.009,8,16),ivoire,s*.835,.837,z+.313);
 }
 // La tablette en bout de table évite de placer le repère devant la présentatrice.
 cible(0,.81,10.04,.29,.095,.47,'web').userData.tablette=true;
 for(const z of [10.04,11.58,13.11]){
  arrondi(0,.791,z,.24,.042,.435,.02,ardoise);
  boite(0,.813,z,.165,.006,.03,turquoise);
 }
 // Bibliothèque intégrée et bandeau lumineux.
 boite(-5.04,1.82,11.15,.15,3.7,11.29,'#525651');
 for(const z of [7.54,14.6]){
  boite(-4.927,1.84,z,.21,3.5,3.41,noyer);
  for(const y of [.81,1.504,2.198,2.892]){
   boite(-4.688,y,z,.565,.057,3.426,planche);
   boite(-4.522,y-.039,z,.027,.019,3.331,lumiere);
  }
  for(const k of [-1,0,1])boite(-4.666,1.84,z+k*1.687,.52,3.44,.05,noir);
  for(let j=0;j<5;j++){
   const y=.863+(j%3)*.694;
   for(let k=0;k<7;k++){
    const h=.24+hasard()*.123;
    boite(-4.645,y+h*.5,z+(j<3?.47:-1.54)+k*.111,.32,h,.102,[ivoire,ardoise,'#54676d','#aa7953','#1f403e'][Math.floor(hasard()*5)]);
   }
  }
  boite(-4.61,.42,z,.682,.784,3.357,ardoise);cell(-4.64,z,.74,3.43);
 }
 // Pendule locale avec aiguilles indépendantes.
 const horloge=texture(512,512,(c,w,h)=>{
  c.fillStyle='#f5e9cf';c.beginPath();c.arc(256,256,250,0,2*pi);c.fill();
  c.translate(256,256);c.fillStyle='#18333a';
  for(let k=0;k<60;k++){c.fillRect(-2,-230,k%5?3:9,k%5?12:31);c.rotate(pi/30)}
 });
 const Z=10.24;
 cyl(-4.896,2.36,Z,.543,.123,noir,48).rotation.z=pi/2;
 panneau(-4.827,2.36,Z,1.054,1.054,horloge,pi/2,true);
 const aiguilles=[.227,.365,.399].map((r,i)=>{
  const g=new T.Group();partie.add(g);g.position.set(-4.81+i*.007,2.36,Z);
  boite(0,r*.48,0,.005,r,i===2?.007:.023,i===2?'#d56135':noir,g);return g;
 });
 // Multifonction, bac et feuille qui avance puis disparaît dans le module recto verso.
 boite(-4.503,.563,11.71,.822,1.08,.827,'#dddcd2');
 for(let i=0;i<3;i++)boite(-4.085,.214+i*.25,11.71,.014,.022,.321,noir);
 boite(-4.487,1.17,11.71,.8,.159,.784,noir);
 boite(-4.485,1.293,11.71,.81,.107,.82,ivoire);
 boite(-4.083,1.29,11.96,.031,.055,.142,turquoise);
 boite(-3.992,1.116,11.61,.329,.029,.414,ardoise);
 const feuille=boite(-4.161,1.143,11.61,.322,.006,.269,ivoire,partie);
 cell(-4.44,11.71,1.035,.842);
 // Les objets distants sont masqués lorsque les portes sont fermées.
 for(const e of fixe.children.slice(depart))e.userData.studio=true;
 function animer(t){
  for(const [j,b] of barres.entries()){
   const h=.325+.85*(.49+.27*Math.sin(t*1.52+j*1.6)+.2*Math.sin(t*.87+j*.56));
   b.scale.y=h;b.position.y=1.086+h/2;
  }
  const d=new Date(),m=d.getMinutes()+d.getSeconds()/60;
  aiguilles[0].rotation.x=-(d.getHours()+m/60)*pi/6;
  aiguilles[1].rotation.x=-m*pi/30;aiguilles[2].rotation.x=-d.getSeconds()*pi/30;
  feuille.position.x=-4.263+.319*(.5-.5*Math.cos(t*1.85));
 }
 animer(0);
 return {places,partie,porte,passage,entree,coulisser,animer,visible:()=>ouverture>0};
}
