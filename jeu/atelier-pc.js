// Éléments du campus générés en unités métriques. Les composants de décor sont
// regroupés par matériau dans experience.js. Aucun téléchargement de texture.
window.atelierChercheur=function({T,scene,fixe,aspect,boite,cyl,texture,panneau,mat,renderer,cam}){
 const pi=Math.PI;
 let graine=735;
 const random=()=>((graine=(1664525*graine+1013904223)>>>0)/4294967296);
 const pbr=(color,roughness=.5,metalness=0,options={})=>new T.MeshStandardMaterial({color,roughness,metalness,...options});
 const acier=pbr(0x94a9bb,.29,.57),alu=pbr(0xc3c8d2,.26,.52),noir=pbr(0x111821,.44,.18),graphite=pbr(0x273240,.53,.1),
 blanc=pbr(0xe8e6dd,.36,.08),ambre='!#ffd192',turquoise='!#4ffddd',or=pbr(0xe9a546,.23,.43);
 function arrondi(x,y,z,l,h,d,r,c){
  return aspect(new T.RoundedBoxGeometry(l,h,d,1,r),c,x,y,z);
 }
 function fil(points,rayon,c,n=16){
  return aspect(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),n,rayon,6,false),c,0,0,0);
 }
 function brossage(c,w,h){
  for(let j=0;j<h;j++){
   c.fillStyle=random()>.55?'#0e183422':'#fffeec15';
   c.fillRect(0,j,w,1);
  }
 }
 // Plusieurs essences et textures partagent les mêmes UV que le relief.
 function bois(){
  const t=texture(1024,512,(c,w,h)=>{
   c.fillStyle='#ac7450';c.fillRect(0,0,w,h);
   for(let i=0;i<2800;i++){
    const y=random()*h,a=random()*7+1,u=random()*6;
    c.beginPath();c.strokeStyle=random()<.52?'#59260e19':'#ffce8530';c.lineWidth=.36+random()*.9;
    for(let x=0;x<=w;x+=20)c.lineTo(x,y+Math.sin(.007*x+y*.02)*a+Math.sin(.017*x+u)*1.5);
    c.stroke();
   }
   for(const y of [127,255,383]){c.fillStyle='#3b1f1844';c.fillRect(0,y,w,1)}
  });
  return pbr('#fff9f2',.44,.03,{map:t,bumpMap:t,bumpScale:.0014});
 }
 function surface(lab,collisions){
  const t=texture(1536,1536,(c,w,h)=>{
   const taille=96;
   for(let y=0;y<h;y+=taille)for(let x=0;x<w;x+=taille){
    const k=Math.round(random()*8)+(lab?156:80);
    c.fillStyle='rgb('+k+','+(k+(lab?15:10))+','+(k+(lab?17:18))+')';
    c.fillRect(x,y,taille,taille);c.strokeStyle='#16223196';c.lineWidth=1.6;c.strokeRect(x,y,taille,taille);
    c.strokeStyle='#e2f3ff51';c.lineWidth=1;c.strokeRect(x+1.5,y+1.5,taille-3,taille-3);
   }
   const image=c.getImageData(0,0,w,h);
   for(let i=0;i<image.data.length;i+=4){
    const bruit=(random()-.5)*13;
    for(let k=0;k<3;k++)image.data[i+k]+=bruit;
   }
   c.putImageData(image,0,0);
   // Ombres de contact à différentes échelles.
   for(const [x0,x1,z0,z1] of collisions){
    const x=(x0+5)*153.6,y=(z0+(lab?13.5:4))*h/9.5;
    if(y>h||y< -180)continue;
    c.fillStyle='#060d1b72';c.filter='blur(29px)';c.fillRect(x,y,(x1-x0)*153.6,(z1-z0)*h/9.5);c.filter='none';
   }
   for(const [r,a] of [[48,.32],[12,.50]]){
    c.lineWidth=r;c.filter='blur('+r+'px)';c.strokeStyle='rgba(0,10,23,'+a+')';c.strokeRect(0,0,w,h);
   }
  });
  return pbr(0xffffff,.38,.085,{map:t,bumpMap:t,bumpScale:.001});
 }
 const plafond=pbr(0xffffff,.83,0,{map:texture(1024,1024,(c,w,h)=>{
  c.fillStyle='#d7dce0';c.fillRect(0,0,w,h);
  for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=64){
   c.strokeStyle='#56636f';c.strokeRect(x,y,64,64);
   c.strokeStyle='#ffffff';c.strokeRect(x+1,y+1,62,62);
   for(let j=4;j<63;j+=4)for(let i=4;i<63;i+=4){c.fillStyle='#39455b44';c.fillRect(x+i,y+j,1.3,1.3)}
  }
 })});
 const mur=pbr(0xffffff,.7,.04,{map:texture(512,768,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#202b35');g.addColorStop(.18,'#344451');
  g.addColorStop(.73,'#1e2f41');g.addColorStop(1,'#101a25');c.fillStyle=g;c.fillRect(0,0,w,h);brossage(c,w,h);
  for(let i=0;i<w;i+=128){
   c.fillStyle='#030d19';c.fillRect(i,0,2,h);c.fillStyle='#ffffff44';c.fillRect(i+2,0,1,h);
  }
 })});
 const ciel=texture(1536,512,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);
  for(const [t,s] of [[0,'#679fd1'],[.45,'#d9edfd'],[.63,'#fff6d5'],[1,'#8d9eb0']])g.addColorStop(t,s);
  c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<420;i++){
   c.fillStyle='rgba(255,255,255,'+(random()*.14)+')';c.beginPath();c.ellipse(random()*w,random()*h*.52,random()*122,random()*7,0,0,pi*2);c.fill();
  }
  for(let i=0;i<60;i++){
   const x=i*27,y=202+random()*100;
   c.fillStyle=i%3?'#94acc2':'#b3bcc2';c.fillRect(x,y,34,350);
   c.fillStyle='#d8e4eb';for(let j=4;j<31;j+=6)for(let k=5;k<169;k+=7)c.fillRect(x+j,y+k,3,3);
  }
 });
 function fenetres(z){
  // Vraies ouvertures, avec des éléments extérieurs à plusieurs profondeurs.
  boite(-5.08,3.36,z,.16,.47,9.5,blanc);
  for(const de of [-4.49,-1.5,1.5,4.49])boite(-5.08,2.11,z+de,.16,2.15,Math.abs(de)>4?.6:.36,blanc);
  boite(-5.08,.58,z,.16,1.17,9.5,graphite);
  for(const de of [-3,0,3]){
   const Z=z+de;
   for(let k=0;k<3;k++)boite(-4.88,1.1+k*.013,Z,.13,.006,2.71,acier);
   boite(-4.815,2.55,Z-1.21,.012,1.05,.009,alu);
   boite(-4.796,2.055,Z-1.21,.022,.09,.024,graphite);
  }
  if(z<0)return;
  const horizon=panneau(-13.8,2,-4,48,16,ciel,pi/2);
  horizon.material.fog=false;
  for(let i=0;i<21;i++){
   const Z=-17+i*1.24;
   const r=.8+random()*.79;
   for(let j=0;j<4;j++){
    const x=-8-random()*1.9;
    const vert=['#467039','#7a993c','#416b50','#839c44'][j];
    aspect(new T.SphereGeometry(r*(.52+random()*.45),9,6),vert,x,.24+random()*.7,Z+random());
   }
  }
 }
 function lumieres(z,lab){
  for(const x of [-4.56,4.56]){
   boite(x,3.485,z,.18,.17,9.46,graphite);
   boite(x-Math.sign(x)*.087,3.44,z,.039,.037,9.46,lab?'!#85fff4':ambre);
  }
  for(const dx of [-2.54,2.54]){
   for(const dz of [-3,0,3]){
    const Z=z+dz;
    for(let j=0;j<9;j++)boite(dx-1.05+j*.25,3.453,Z,.013,.019,.46,alu);
   }
  }
  for(const x of [-1.06,1.06]){
   for(let k=0;k<8;k++){
    const Z=z-4+k*1.12;
    boite(x,.006,Z,.045,.009,.82,graphite);
    boite(x,.013,Z,.016,.006,.38,lab?turquoise:ambre);
   }
  }
 }
 function afficheur(type){
  return texture(1024,600,(c,w,h)=>{
   function texte(x,y,s,t,color,font='monospace'){
    c.font='bold '+s+'px '+font;c.fillStyle=color;c.fillText(t,x,y);
   }
   const g=c.createLinearGradient(0,h,w,0);g.addColorStop(0,'#08131d');g.addColorStop(1,'#193953');
   c.fillStyle=g;c.fillRect(0,0,w,h);
   c.fillStyle='#0a151f';c.fillRect(0,0,w,70);
   texte(36,45,24,'A / E    •    RESEARCH LAB', '#8cebe5');
   texte(875,45,22,'EN LIGNE','#8fffd9');
   if(type===0){
    for(let i=0;i<7;i++){
     c.strokeStyle=i%2?'#418fdc':'#42dce7';c.lineWidth=3;c.beginPath();
     for(let x=365;x<w;x+=3)c.lineTo(x,290+Math.sin(x/88+i*.26)*Math.pow((x-365)/21,1.55));
     c.stroke();
    }
    texte(48,194,29,'ESPACE  /  01','#91f7da');
    texte(40,300,92,'Mission','#fcfcff','system-ui');
    c.fillStyle='#ffc664';c.beginPath();c.roundRect(47,372,384,94,15);c.fill();
    texte(77,433,39,'Démarrer    →','#111e34','system-ui');
   }else if(type===1){
    texte(40,125,24,'exploration.py      ×     |     Console','#7fc2ea');
    const code=['def calculer(notes):','    total = 0','    for n in notes:','        total += n','    return total / len(notes)','','print(calculer([8, 12, 16]))'];
    code.forEach((l,i)=>{
     texte(41,188+42*i,22,String(i+1),'#6385a1');texte(108,188+42*i,31,l,['#eaa0fe','#dceefb','#85eae1','#ffc169'][i%4]);
    });
   }else{
    texte(35,134,28,'CAPTEURS   /   MESURES','#82ffe6');
    c.strokeStyle='#265675';c.lineWidth=2;
    for(let x=30;x<980;x+=50)for(let y=170;y<438;y+=50)c.strokeRect(x,y,50,50);
    for(let i=0;i<2;i++){
     c.beginPath();c.strokeStyle=i?'#ffc169':'#63f4e7';c.lineWidth=5;
     for(let x=30;x<980;x+=2)c.lineTo(x,304+Math.sin(x/53+i*.7)*82+Math.cos(x/17)*11+i*30);
     c.stroke();
    }
   }
   c.fillStyle='#184158';c.fillRect(0,527,w,73);
   texte(39,572,26,'ALGOENTRAÎNE   /   '+['TERMINAL','PYTHON','PHYSIQUE'][type],'#b0dae8');
   texte(691,572,30,'MISSION   →','#fff0a3');
  });
 }
 const ecrans=[0,1,2].map(afficheur);
 // Carter, rails, hublot transparent, lecteur d’accès et sérigraphie du sas.
 function habillerPorte(porte){
  const verre=new T.MeshStandardMaterial({color:0x88cbde,roughness:.13,metalness:.17,transparent:true,opacity:.215,depthWrite:false});
  const acierBrosse=pbr(0x83939f,.36,.42,{map:texture(256,512,(c,w,h)=>{c.fillStyle='#e4eef4';c.fillRect(0,0,w,h);brossage(c,w,h)})});
  boite(0,2.392,-4,2.06,.566,.117,acierBrosse,porte);
  boite(0,.425,-4,2.06,.85,.117,acierBrosse,porte);
  for(const d of [-1,1]){
   boite(d*.907,1.48,-4,.253,1.3,.117,acierBrosse,porte);
   boite(d*.793,1.48,-4,.064,1.305,.143,noir,porte);
   boite(0,1.48+d*.639,-4,1.594,.05,.151,noir,porte);
   boite(d*.941,1.48,-4,.015,2.23,.121,graphite,porte);
   for(let i=0;i<4;i++)boite(0,1.21+i*.05,-4+d*.022,1.52,.012,.008,'#aad3db',porte);
   boite(0,.207,-4+d*.067,1.96,.29,.02,acier,porte);
   boite(0,2.47,-4+d*.066,.53,.032,.02,turquoise,porte);
   boite(.884,1.22,-4+d*.093,.047,.391,.093,alu,porte);
   for(let i=0;i<3;i++)boite(0,.55+i*.057,-4+d*.063,.908,.024,.022,graphite,porte);
   boite(0,2.671,-4+d*.17,2.07,.025,.03,graphite);
  }
  boite(0,1.48,-4,1.554,1.27,.02,verre,porte).castShadow=false;
  const logo=texture(256,384,(c,w,h)=>{
   c.fillStyle='#0c1722';c.fillRect(0,0,w,h);c.fillStyle='#77f1dc';c.fillRect(16,17,w-32,9);
   c.font='700 36px system-ui';c.fillText('ACCÈS',20,96);
   c.font='bold 94px system-ui';c.fillText('02',16,207);c.fillStyle='#b3c7d3';
   for(let i=0;i<22;i++)c.fillRect(23+i*9,263,1+random()*6,68);
  });
  arrondi(1.245,1.28,-3.817,.245,.361,.134,.018,noir);
  panneau(1.245,1.28,-3.743,.206,.308,logo);
 }
 function plantes(x,z){
  const r=.247;
  const pot=pbr(0x626871,.45,.22);
  aspect(new T.CylinderGeometry(r,r*.76,.403,20),pot,x,.205,z);
  cyl(x,.426,z,r+.006,.052,acier,24);cyl(x,.456,z,.221,.012,'#312520');
  for(let j=0;j<21;j++){
   const a=j*2.4,h=.46+random()*.57,largeur=.036+.053*random();
   const t=aspect(new T.SphereGeometry(1,7,5),['#36714a','#265f4b','#538349','#738d42'][j%4],
    x+.132*Math.cos(a),.48+h*.39,z+.122*Math.sin(a));
   t.scale.set(largeur,h*.53,.018);t.rotation.order='YXZ';t.rotation.y=-a;t.rotation.z=-.245-random()*.325;
  }
 }
 const tissu=pbr(0xeeeeee,.8,0,{map:texture(192,192,(c,w,h)=>{
  c.fillStyle='#1b2631';c.fillRect(0,0,w,h);c.fillStyle='#475261';
  for(let i=0;i<w;i+=3)for(let j=0;j<h;j+=3)c.fillRect(i,j,1.65,1.65);
 })});
 function siege(x,z,s){
  const g=new T.Group();fixe.add(g);g.position.set(x,0,z);g.rotation.y=s*.34;
  const b=(x,y,z,l,h,d,r,c)=>aspect(new T.RoundedBoxGeometry(l,h,d,1,r),c,x,y,z,g);
  for(let i=0;i<5;i++){
   const a=pi*2*i/5,X=Math.sin(a),Z=Math.cos(a);
   boite(.15*X,.103,.15*Z,.036,.032,.30,acier,g).rotation.y=a;
   aspect(new T.CylinderGeometry(.043,.043,.043,10),noir,X*.277,.046,Z*.277,g).rotation.z=pi/2;
  }
  aspect(new T.CylinderGeometry(.031,.046,.36,10),acier,0,.27,0,g);
  b(0,.465,0,.54,.109,.51,.052,graphite);
  b(0,.828,.21,.534,.66,.049,.024,noir).rotation.x=.16;
  b(0,.838,.239,.485,.58,.047,.023,tissu).rotation.x=.16;
  b(0,.71,.295,.056,.41,.039,.017,noir).rotation.x=.125;
  b(0,.90,.277,.415,.047,.054,.019,noir);
  for(const d of [-1,1]){
   boite(.265*d,.563,.056,.025,.23,.042,acier,g);
   b(.27*d,.684,.0,.073,.057,.32,.026,noir);
  }
 }
 function bureau(x,z,y){
  const mode=z< -4?2:Math.abs(x)<2.4?0:x<0?1:2;
  const t=ecrans[mode];
  arrondi(x,y+.526,z,.997,.618,.069,.022,noir);
  panneau(x,y+.54,z+.036,.941,.548,t);
  boite(x,y+.224,z+.04,.074,.007,.004,alu);
  boite(x+.421,y+.224,z+.04,.018,.006,.004,turquoise);
  fil([[x,y+.40,z-.03],[x+.082,y+.105,z-.087],[x+.29,y+.022,z-.235],[x+.205,y-.108,z-.472],[x+.13,y-.245,z-.465]],.009,noir);
  fil([[x+.423,y+.04,z+.316],[x+.365,y+.018,z+.16],[x+.26,y+.018,z+.129],[x+.21,y+.007,z-.05]],.006,graphite);
  arrondi(x,y+.021,z+.392,.604,.044,.20,.012,noir);
  for(let i=0;i<15;i++)for(let j=0;j<5;j++){
   if(j===4&&i>3&&i<10&&i!==7)continue;
   const X=x+(i-7)*.038,Z=z+.322+j*.035;
   boite(X,y+.052,Z,j===4&&i===7?.222:.034,.021,.03,j===0&&i===0?'#c56e41':graphite);
   if(j<4)boite(X,y+.063,Z,.008,.001,.003,'#bdc9cb');
  }
  arrondi(x+.445,y+.042,z+.378,.079,.063,.134,.029,noir);
  boite(x+.445,y+.075,z+.347,.009,.005,.029,acier);
 }
 function accessoires(x,z){
  const X=x-Math.sign(x)*.10;
  for(let i=0;i<2;i++){
   const Z=z+.192;
   const a=i?.19:-.13;
   boite(X,.854+i*.034,Z,.256,.034,.32,blanc).rotation.y=a;
   boite(X,.873+i*.034,Z,.263,.005,.327,i?'#385867':noir).rotation.y=a;
  }
  fil([[X-.08,.921,z+.10],[X+.089,.921,z+.257]],.009,or,3);
  // Station de travail sous le bureau, façade perforée et prises.
  const X2=x+Math.sign(x)*1.12;
  arrondi(X2,.294,z,.243,.548,.462,.015,noir);
  boite(X2,.301,z+.233,.226,.48,.012,graphite);
  for(let j=0;j<25;j++)boite(X2,.117+j*.012,z+.242,.177,.006,.006,noir);
  cyl(X2,.033,z,.09,.044,graphite);
  boite(X2,.48,z+.241,.123,.008,.008,turquoise);
  for(let i=0;i<3;i++)boite(X2-.052+i*.034,.447,z+.241,.021,.014,.008,noir);
 }
 function microscope(x,z){
  arrondi(x,1.006,z,.365,.075,.434,.024,blanc);
  fil([[x,1.031,z-.10],[x,1.172,z-.125],[x,1.404,z-.136],[x,1.525,z]],.041,blanc);
  boite(x,1.211,z+.04,.264,.038,.224,noir);
  cyl(x,1.104,z+.053,.055,.152,acier);
  cyl(x,1.417,z+.06,.048,.126,graphite);
  cyl(x,1.339,z+.06,.033,.082,alu);
  cyl(x,1.549,z+.031,.085,.14,blanc);
  for(const d of [-1,1]){
   cyl(x+d*.036,1.665,z+.082,.027,.178,noir).rotation.x=.61;
   cyl(x+d*.036,1.744,z+.14,.033,.028,graphite).rotation.x=.61;
   cyl(x+d*.074,1.247,z-.121,.045,.05,noir).rotation.z=pi/2;
  }
 }
 function labo(x,z){
  microscope(x,z+.238);
  for(let i=0;i<3;i++){
   const X=x+.45+i*.316,Z=z+.088*i;
   for(let j=0;j<5;j++)boite(X,1.085+.019*j,Z+.118-j*.007,.035,.003,.005,blanc);
   cyl(X,1.371,Z,.041,.025,noir);
  }
  for(const d of [-1,1]){
   const X=x+d*1.08;
   for(let j=0;j<3;j++)boite(X-.31,.24+.28*j,z+.59,.07,.025,.008,graphite);
  }
 }
 function serveurs(){
  for(const s of [-1,1]){
   // Gaines, chemins de câbles et attaches suspendues.
   for(let j=0;j<7;j++){
    const X=(1.4+j*.098)*s;
    fil([[X,2.69,-14.86],[X,3.04,-14.88],[X,3.173,-15.44],[X,3.174,-18.18],[X,3.04,-18.61],[X,2.56,-18.83]],.032,[acier,graphite,'#178aca',noir,'#ff922b'][j%5],18);
   }
   for(let k=0;k<12;k++){
    const z=-14.2-.46*k;
    boite(1.8*s,3.119,z,1.14,.058,.083,acier);
    if(k%3===0)boite(1.24*s,3.31,z,.044,.4,.042,alu);
   }
   for(const z of [-14.95,-16.8,-18.65]){
    for(let k=0;k<12;k++){
     const y=.235+k*.182;
     boite(1.49*s,y,z,.032,.022,1.075,graphite);
     for(const d of [-1,1]){
      boite(1.462*s,y+.068,z+.452*d,.075,.127,.032,acier);
      boite(1.418*s,y+.067,z+.452*d,.014,.029,.03,k%5?turquoise:ambre);
     }
    }
    for(let k=0;k<3;k++)fil([[1.469*s,.93+k*.28,z-.389],[1.422*s,.9+k*.28,z-.26],[1.411*s,.77+k*.28,z+.09],[1.465*s,.97+k*.28,z+.307]],.009,['#e48c22','#17afc8','#cbd0e1'][k]);
    boite(1.474*s,.059,z,.063,.062,1.10,'!#4895ff');
    for(const d of [-1,1])boite(1.478*s,1.31,z+.537*d,.086,2.53,.056,noir);
   }
   if(s===1)for(const z of [-15.0,-17.7,-19.37,-21.5]){
    boite(0,3.49,z,1.6,.054,.16,acier);
    boite(0,3.45,z,1.54,.035,.118,'!#d3f3ff');
   }
   for(let j=0;j<9;j++)boite(s*(1.44+j*.33),1.8,-22.91,.135,3.55,.163,j%2?graphite:noir);
   boite(1.21*s,1.8,-22.91,.045,3.55,.085,ambre);
  }
  for(const r of [.90,1.004])aspect(new T.TorusGeometry(r,.014,6,64),r>.95?or:ambre,0,1.39,-22.85);
 }
 // Éclairage indirect localisé, lié à la pièce. Le nombre de sources reste
 // constant pour que le passage des portes ne recompile pas les shaders.
 const lampes=[0,1,2].map(()=>{
  const l=new T.PointLight(0xfff4e4,0,6.9,2);scene.add(l);return l;
 });
 const ambiances=[
  [[-3.97,2.57,2.7,0xffe2b4,10],[2.16,3.22,1.73,0xfff0df,7],[0,2.35,-2.95,0x88ddff,2.1]],
  [[-3.8,2.6,-6.7,0xddefff,10],[2.45,3.09,-7.14,0xfafffc,9],[0,2.1,-12.4,0x78ffdf,5]],
  [[0,2.67,-14.3,0x429aff,10],[0,2.77,-17.5,0x47bdff,13],[0,1.2,-19.12,0x0bbefa,3]],
  [[-.4,2.58,-21,0xffc37a,6],[.93,1.63,-21.5,0xffaf48,3],[0,3,-19,0x51d7fe,4]]
 ];
 let ancien=-1;
 function eclairer(salle,q){
  const mode=salle+q*4;
  if(ancien===mode)return;ancien=mode;
  lampes.forEach((l,i)=>{
   const [x,y,z,c,v]=ambiances[salle][i];
   l.visible=q===2;l.color.setHex(c);l.position.set(x,y,z);l.intensity=v;
  });
 }
 return {habillerPorte,plantes,plafond,bois,fenetres,lumieres,mur,siege,bureau,accessoires,labo,serveurs,surface,eclairer,acier,alu,noir,or};
};
