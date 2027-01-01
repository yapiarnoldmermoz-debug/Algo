// Détails architecturaux exclusifs au rendu PC. Toutes les dimensions sont en mètres.
// Ces objets rejoignent les lots statiques du moteur, sans téléchargement de modèles.
window.campus39=function({T,pc,aspect,boite,cyl,texture,panneau}){
 const {noir,alu,acier,or}=pc,pi=Math.PI;
 let graine=193;
 const hasard=()=>((graine=(Math.imul(graine,1664525)+1013904223)>>>0)/4294967296);
 // Carte d'éclairage des fenêtres, des appliques et du plafond pour les métaux.
 // Three.js la préfiltre selon la rugosité de chaque surface.
 const studio=texture(512,256,(c,w,h)=>{
  const ciel=c.createLinearGradient(0,0,0,h);
  for(const [t,col] of [[0,'#626570'],[.33,'#a09c94'],[.48,'#374252'],[.58,'#19212a'],[1,'#614837']])ciel.addColorStop(t,col);
  c.fillStyle=ciel;c.fillRect(0,0,w,h);
  for(let i=0;i<4;i++){
   c.fillStyle='#d6eaff';c.fillRect(183+i*36,84,31,57);
   c.fillStyle='#282c34';c.fillRect(183+i*36,99,31,3);
   c.fillStyle='#fff4df';c.fillRect(i*128+12,51,97,12);
   c.fillStyle='#fff2c2';c.fillRect(i*128+8,75,5,85);
  }
 });
 studio.mapping=T.EquirectangularReflectionMapping;
 for(const m of [alu,acier,or]){
  m.envMap=studio;m.envMapIntensity=m===or?2.15:1.25;
 }
 Object.assign(or,{metalness:.89,roughness:.21});
 const bois=pc.bois(),creme='#e9dfcd',charbon='#182636';
 const feuille=[0x173c2c,0x376135,0x4d7f35,0x89a94e].map(color=>new T.MeshStandardMaterial({color,roughness:.55,side:T.DoubleSide}));
 // Feuilles incurvées autour de la nervure, plutôt que des volumes sphériques.
 function palme(x,y,z,angle,longueur,largeur,pente,courbe,c){
  const g=new T.PlaneGeometry(1,1,2,7),p=g.attributes.position;
  for(let j=0;j<p.count;j++){
   const u=p.getX(j)*2,t=p.getY(j)+.5;
   const a=Math.pow(Math.sin(t*pi),.7);
   const l=t*longueur;
   p.setXYZ(j,u*a*largeur,l*pente-courbe*t*t+Math.abs(u)*largeur*.26*a,l);
  }
  g.computeVertexNormals();
  const m=aspect(g,c,x,y,z);m.rotation.y=angle;
 }
 function arbuste(x,y,z,s){
  for(let k=0;k<6;k++){
   const a=k*2.4,h=(.52+hasard()*.71)*s,d=(.1+hasard()*.13)*s;
   const dx=Math.sin(a)*d,dz=Math.cos(a)*d;
   const t=cyl(x+dx/2,y+h/2,z+dz/2,.009*s,Math.hypot(h,d),'#4c6127',6);
   t.rotation.order='YXZ';t.rotation.y=a;t.rotation.x=Math.atan2(d,h);
   for(let i=0;i<6;i++){
    const f=.42+.115*i;
    palme(x+dx*f,y+h*f,z+dz*f,a+i*2.39,(.19+hasard()*.15)*s,.083*s,.63+hasard()*.83,(.13+hasard()*.09)*s,feuille[(k+i)%4]);
   }
  }
 }
 function fenetre(){
  // Plusieurs plans de ville et des cimes en relief pour la parallaxe.
  for(let k=0;k<16;k++){
   const x=-10.7-hasard()*1.5,z=-24+k*2.21,h=1.6+hasard()*2.2;
   boite(x,(h-3)/2,z,1.7,h+3,1.95,k%2?'#ccd4d5':'#b3c0c6').castShadow=false;
   for(let j=0;j<5;j++){
    boite(x+.86,h-.38-j*.55,z,.05,.32,1.88,'#63809a').castShadow=false;
    boite(x+.92,h-.15-j*.55,z,.14,.067,1.94,creme).castShadow=false;
   }
  }
  for(let j=0;j<29;j++){
   const z=-16+j*.85,x=-7.2-hasard()*1.32,y=.16+hasard()*.86;
   for(let k=0;k<18;k++){
    const a=2.4*k,r=.28+hasard()*.25;
    const m=aspect(new T.SphereGeometry(r,7,5),feuille[k%4],x+.62*Math.cos(a),y+hasard()*.69,z+.72*Math.sin(a));
    m.scale.y=.59;m.castShadow=false;
   }
  }
  for(const z of [-12,-6,1,3.85]){
   cyl(-4.77,1.21,z,.102,.22,creme);
   arbuste(-4.77,1.32,z,.52);
  }
 }
 function poster(labo,droite){
  return texture(512,768,(c,w,h)=>{
   c.fillStyle=labo?'#102e37':'#172338';c.fillRect(0,0,w,h);
   const couleur=labo?'#6ef3cc':'#ffc781';
   c.strokeStyle='#ffffff1a';c.lineWidth=1;
   for(let x=20;x<w;x+=34)for(let y=20;y<h;y+=34)c.strokeRect(x,y,1.6,1.6);
   c.fillStyle=couleur;c.fillRect(36,42,48,6);
   c.font='600 24px monospace';c.fillText(labo?'LAB  /  SÉCURITÉ':'LAB  /  NUMÉRIQUE',102,55);
   c.save();c.translate(w/2,h*.48);
   for(let i=0;i<24;i++){
    const t=i/23;c.strokeStyle=couleur;c.globalAlpha=.28+.72*t;c.lineWidth=3;
    c.beginPath();
    if(labo){
     c.ellipse(0,0,179,58+i,pi*t,0,2*pi);
    }else for(let u=-210;u<211;u+=3)c.lineTo(u,Math.sin(u/61+2*t)*112+133*t-60);
    c.stroke();
   }
   c.restore();
   c.fillStyle='#ffffff';c.font='bold 53px system-ui';
   c.fillText(labo?(droite?'Protéger':'Vérifier'):(droite?'Construire':'Comprendre'),33,656,445);
   c.font='26px monospace';c.fillStyle=couleur;
   c.fillText(labo?'Accès sécurisé':'< AlgoEntraîne />',36,713);
  });
 }
 function murs(){
  for(const labo of [false,true]){
   const Z=labo?-8.75:.75,accent=labo?'!#8cffe8':'!#ffdb9c',z=Z-4.55;
   for(const s of [-1,1]){
    const X=s*(labo?2.76:2.57);
    // Montants, cadre d'ombre, lèvre lumineuse et panneaux suspendus.
    for(const x of [1.34,4.62]){
     boite(s*x,1.81,z,.088,3.53,.07,acier);
     boite(s*x,1.85,z+.045,.024,3.14,.014,accent);
    }
    boite(s*3,3.33,z,3.31,.14,.21,noir);
    boite(s*3,3.251,z+.05,3.12,.018,.103,accent);
    if(labo||s<0){
     const x=labo?X:s*4.11;
     const taille=labo?1.02:.77;
     boite(x,1.97,z+.056,taille+.076,taille*1.5+.076,.073,alu);
     panneau(x,1.97,z+.099,taille,taille*1.5,poster(labo,s>0));
    }
    for(const d of [-3,0,3]){
     // Fentes de soufflage et tubes du faux plafond.
     const p=Z+d,x=s*1.38;
     boite(x,3.54,p,.31,.047,1.86,acier);
     for(let j=-2;j<=2;j++)boite(x+.041*j,3.514,p,.021,.012,1.81,charbon);
    }
    if(!labo)arbuste(s*1.68,.51,-3.34,1.2);
    else arbuste(s*4.13,.46,-12.77,1.3);
   }
   for(const s of [-1,1]){
    const x=s*.78;
    boite(x,3.48,Z,.08,.13,9.4,noir);
    boite(x,3.408,Z,.046,.018,9.32,accent);
   }
   // Planchettes et retombée acoustique au-dessus de la circulation.
   for(let k=0;k<39;k++)boite(0,3.485,Z-4.6+k*.24,1.46,.125,.063,labo?alu:bois);
  }
  fenetre();
 }
 function poste(x,z){
  const s=Math.sign(x),y=.837;
  // Gobelet en céramique et café, carnet et feuille de calcul.
  if(s<0){
   const X=x+.335,Z=z+.31;
   cyl(X,y+.086,Z,.078,.17,creme,24);
   cyl(X,y+.172,Z,.069,.003,'#371909',24);
   aspect(new T.TorusGeometry(.052,.013,8,20),creme,X+.076,y+.095,Z);
  }else{
   const papier=texture(300,400,(c,w,h)=>{
    c.fillStyle='#f8f2e4';c.fillRect(0,0,w,h);
    c.fillStyle='#304775';c.font='bold 17px sans-serif';c.fillText('Carnet de recherche',18,38);
    for(let i=0;i<14;i++)c.fillRect(18,69+i*21,140+hasard()*114,2);
    c.fillStyle='#daa33d';c.fillRect(19,187,147,13);
   });
   const a=panneau(x-.29,y+.003,z+.301,.237,.316,papier);
   a.rotation.x=-pi/2;a.rotation.z=-.26;
  }
  for(const k of [-1,1]){
   const X=x+k*.74;
   boite(X,y+.842,z-.134,.117,.032,.047,noir);
   cyl(X,y+.84,z-.105,.012,.013,'#355977',12).rotation.x=pi/2;
   boite(X,y+.841,z-.094,.007,.007,.009,'!#91f5d9');
  }
 }
 function trophee(){
  const Z=-21.98;
  const profil=[[.26,.644],[.31,.68],[.31,.74],[.29,.763],[.164,.784],[.1,.825],[.073,.88],[.058,1.05],[.105,1.103],[.13,1.122],[.103,1.151],[.207,1.186],[.282,1.25],[.355,1.35],[.405,1.481],[.419,1.63],[.441,1.663],[.445,1.692],[.412,1.693],[.402,1.64],[.388,1.48],[.347,1.357],[.272,1.27],[.182,1.203],[.001,1.168]];
  aspect(new T.LatheGeometry(profil.map(([r,y])=>new T.Vector2(r,y)),72),or,0,0,Z);
  for(const [r,y,e] of [[.313,.731,.009],[.31,.684,.014],[.435,1.683,.016],[.086,1.01,.014],[.404,1.523,.007]]){
   aspect(new T.TorusGeometry(r,e,8,64),or,0,y,Z).rotation.x=pi/2;
  }
  for(const s of [-1,1]){
   const courbe=new T.CatmullRomCurve3([[.4,1.56],[.54,1.618],[.635,1.556],[.614,1.42],[.5,1.305],[.262,1.231]].map(([x,y])=>new T.Vector3(x*s,y,0)));
   aspect(new T.TubeGeometry(courbe,32,.026,10,false),or,0,0,Z);
  }
  cyl(0,1.393,Z+.381,.108,.022,or,40).rotation.x=pi/2;
  const etoile=texture(192,192,c=>{
   c.fillStyle='#56350c';c.beginPath();
   for(let i=0;i<10;i++){
    const r=i%2?40:91,a=i*pi/5;c.lineTo(96+Math.sin(a)*r,96-Math.cos(a)*r);
   }
   c.fill();
  });
  panneau(0,1.403,Z+.408,.17,.17,etoile,0,true);
 }
 return {murs,poste,trophee,arbuste};
};
