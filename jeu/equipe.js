// Personnages originaux en mètres. Chaque articulation porte un seul maillage
// coloré. Dans le repère local, le regard va vers +Z et le haut vers +Y.
function equipe42(T,parent,places,reunion){
 const pi=Math.PI,sin=Math.sin,cos=Math.cos,clamp=T.MathUtils.clamp;
 const matiere=new T.MeshStandardMaterial({vertexColors:true,roughness:.79,side:T.DoubleSide});
 const ivoire='#f8f0db',or='#f1b34d',noir='#201a22',tissu='#26324c',encre='#151421';
 const groupe=(g,x=0,y=0,z=0)=>{
  const o=new T.Group();g.add(o);o.position.set(x,y,z);return o;
 };
 const ensemble=groupe(parent),personnes={};
 // Les primitives statiques d'un même os sont réunies avant le premier rendu.
 function forme(g,geo,c,x,y,z,a=0,b=0,r=0){
  geo.rotateX(a);geo.rotateY(b);geo.rotateZ(r);geo.translate(x,y,z);
  const f=geo.index?geo.toNonIndexed():geo;
  if(f!==geo)geo.dispose();
  f.deleteAttribute('uv');
  const rgb=new T.Color(c),couleurs=new Uint8Array(f.attributes.position.count*3);
  for(let i=0;i<couleurs.length;i+=3){
   couleurs[i]=rgb.r*255;couleurs[i+1]=rgb.g*255;couleurs[i+2]=rgb.b*255;
  }
  f.setAttribute('color',new T.BufferAttribute(couleurs,3,true));
  (g.userData.formes??=[]).push(f);
 }
 function fin(g){
  if(g.userData.formes){
   const geo=T.mergeGeometries(g.userData.formes);
   for(const f of g.userData.formes)f.dispose();
   delete g.userData.formes;
   const m=new T.Mesh(geo,matiere);m.receiveShadow=true;g.add(m);
  }
  for(const enfant of g.children)if(enfant.isGroup)fin(enfant);
 }
 const rond=(g,c,x,y,z,w,h,d,a=0,b=0,r=0,n=14)=>forme(g,new T.SphereGeometry(1,n,Math.max(6,Math.round(n*.65))).scale(w,h,d),c,x,y,z,a,b,r);
 const boite=(g,c,x,y,z,w,h,d,r=0,a=0,b=0)=>forme(g,new T.BoxGeometry(w,h,d),c,x,y,z,a,b,r);
 const profil=(g,c,pts,epaisseur=1,x=0,y=0,z=0)=>{
  const geo=new T.LatheGeometry(pts.map(([h,r])=>new T.Vector2(r,h)),20);
  forme(g,geo.scale(1,1,epaisseur),c,x,y,z);
 };
 const anneau=(g,c,x,y,z,r,t,ry=0)=>forme(g,new T.TorusGeometry(r,t,6,24),c,x,y,z,0,ry);
 function personne(id,peau,cheveux,veste,haut,pantalon,place){
  const debout=id==='awa',homme=id==='marc',boucles=id==='lea',lunettes=homme||id==='ines';
  const racine=groupe(ensemble),bassin=groupe(racine,0,debout?.93:.597,0);
  const dos=groupe(bassin),tete=groupe(dos,0,.703,.023);
  const yeux=groupe(tete,0,.006),bouche=groupe(tete,0,-.055,.098);
  const bras=[],jambes=[];
  if(place){
   racine.position.set(place.x,0,place.z);
   racine.rotation.y=-Math.sign(place.x)*(pi/2+.118);
  }
  const ampleur=homme?1.12:1;
  dos.scale.x=ampleur;
  // Veste cintrée, revers et col de chemise.
  rond(bassin,pantalon,0,0,0,.171,.113,.115);
  profil(dos,veste,[[-.028,0],[-.026,.184],[.058,.173],[.174,.143],[.291,.165],[.383,.183],[.457,.179],[.495,.12],[.517,.071],[.501,0]],.711);
  profil(dos,peau,[[.474,.056],[.547,.049],[.627,.057]],.95);
  rond(dos,haut,0,.375,.099,.089,.135,.039,-.16);
  for(const s of [-1,1]){
   boite(dos,veste,s*.067,.357,.133,.057,.29,.024,-s*.312,-.083,s*.175);
   boite(dos,haut,s*.044,.48,.093,.064,.061,.018,s*.43,-.39,s*.3);
   boite(dos,veste,s*.112,.078,.09,.089,.023,.016,s*.14,0,s*.35);
  }
  for(let i=0;i<3;i++)rond(dos,or,-.016,.085+i*.064,.114,.008,.008,.004);
  // Badge personnel et fine chaîne.
  boite(dos,'#1a3240',.106,.374,.132,.081,.05,.01,.03,0,.42);
  boite(dos,'#91eadb',.106,.375,.138,.052,.01,.005,.03,0,.42);
  if(!homme)rond(dos,or,0,.403,.14,.011,.014,.005);
  // Contour du visage, nez, bouche articulée et clignement.
  profil(tete,peau,[[-.112,0],[-.105,.036],[-.085,.062],[-.035,.09],[.016,.099],[.068,.095],[.104,.079],[.123,.046],[.127,0]],1.036);
  rond(tete,peau,0,-.019,.101,.012,.031,.013,-.27);
  rond(tete,peau,0,-.035,.113,.016,.011,.013);
  const rouge=homme?'#603830':id==='awa'?'#802f39':'#a33c4d';
  rond(bouche,'#441f2e',0,0,0,.026,.008,.005);
  rond(bouche,rouge,0,-.005,.001,.022,.005,.006);
  for(const s of [-1,1]){
   rond(tete,peau,s*.096,-.012,-.004,.018,.028,.015);
   if(!homme)anneau(tete,or,.109*s,-.045,0,.017,.003,.67*s);
   rond(yeux,'#fff7eb',s*.038,.001,.094,.019,.0105,.006,0,.36*s);
   rond(yeux,'#382533',s*.036,.001,.1,.0087,.009,.004,0,.36*s);
   rond(yeux,'#fff6d7',s*.036-.002,.004,.104,.0024,.0024,.0024,0,0,0,8);
   rond(tete,cheveux,s*.038,.034,.096,.024,.005,.005,0,.37*s,-s*.115);
   if(lunettes){
    anneau(tete,homme?noir:'#753a26',s*.04,.008,.11,.029,.0038,.21*s);
    boite(tete,noir,.092*s,.013,.051,.005,.006,.126,0,0,-.34*s);
   }
  }
  if(lunettes)boite(tete,noir,0,.013,.116,.026,.005,.006);
  // Les coiffures ne dépendent pas de l'angle de la caméra.
  rond(tete,cheveux,0,.054,-.039,.116,.108,.105);
  rond(tete,cheveux,0,.109,.005,.114,.054,.102);
  for(const s of [-1,1])rond(tete,cheveux,s*.09,.064,.009,.024,.066,.064,-.1,0,.19*s);
  if(debout){
   rond(tete,cheveux,0,.141,-.079,.119,.103,.12);
   for(let i=0;i<22;i++){
    const a=i*2.4;
    rond(tete,i%4?cheveux:'#36212a',.09*sin(a),.146+.064*sin(i*1.5),-.069+.078*cos(a),.044,.046,.05,0,0,0,9);
   }
   rond(tete,or,0,.157,-.016,.083,.012,.094);
  }else if(boucles){
   rond(tete,cheveux,0,.013,-.105,.151,.158,.103);
   for(let i=0;i<38;i++){
    const a=i*2.4;
    rond(tete,i%3?cheveux:'#8c4238',.128*sin(a),.031+.116*sin(i*1.44),-.094+.078*cos(a),.044,.057,.055,.18,0,0,10);
   }
   rond(tete,cheveux,-.041,.111,.077,.087,.038,.055,0,0,.28);
  }else if(homme){
   rond(tete,cheveux,0,.135,.044,.099,.047,.084,.1,0,-.14);
   for(const s of [-1,1])rond(tete,cheveux,.073*s,-.068,.029,.024,.052,.044,0,.26*s,s*.48);
   rond(tete,cheveux,0,-.098,.041,.068,.029,.041);
  }else{
   rond(tete,cheveux,0,-.021,-.104,.119,.179,.071);
   for(const s of [-1,1])rond(tete,cheveux,s*.103,-.024,-.043,.034,.134,.085,.1,0,.07*s);
   rond(tete,cheveux,.031,.102,.073,.085,.035,.055,0,0,-.33);
  }
  for(const s of [-1,1]){
   const epaule=groupe(dos,.187*s,.441,0),coude=groupe(epaule,0,-.288,0),main=groupe(coude,0,-.251,0);
   bras.push({s,epaule,coude,main});
   profil(epaule,veste,[[-.33,0],[-.318,.036],[-.284,.052],[-.094,.061],[0,.068],[.042,.052],[.057,.024],[.061,0]],.99);
   profil(coude,veste,[[-.226,.042],[-.081,.054],[-.006,.05],[.024,.035],[.03,0]]);
   profil(coude,haut,[[-.25,0],[-.248,.04],[-.223,.041],[-.216,.037]]);
   if(s===1)profil(coude,or,[[-.257,.039],[-.245,.04]]);
   rond(main,peau,0,-.037,0,.024,.054,.042);
   for(let i=0;i<4;i++)rond(main,peau,0,-.094,(i-1.5)*.018,.011,.037-Math.abs(i-1.4)*.004,.009,0,0,-s*.1,8);
   rond(main,peau,-s*.008,-.038,.04,.013,.037,.014,-.54);
   if(homme&&s===1){
    boite(main,encre,-.022,-.084,0,.015,.159,.079,0,0,0);
    boite(main,'#9edbfe',-.031,-.084,0,.003,.143,.068);
   }
   const hanche=groupe(bassin,s*.084,0,0),genou=groupe(hanche,0,-.44,0),pied=groupe(genou,0,-.419,0);
   jambes.push({s,hanche,genou,pied});
   profil(hanche,pantalon,[[-.486,0],[-.472,.058],[-.426,.071],[-.24,.076],[-.064,.089],[.018,.079],[.045,.05],[.054,0]],1.08);
   profil(genou,pantalon,[[-.404,0],[-.401,.055],[-.286,.056],[-.129,.068],[-.047,.067],[.01,.064],[.034,0]],1.08);
   rond(pied,noir,0,-.019,.067,.066,.054,.134,.062);
   rond(pied,'#49342b',0,-.055,.068,.067,.022,.137);
   if(!debout){
    hanche.rotation.x=-1.39;genou.rotation.x=1.36+s*.149;pied.rotation.x=.03-s*.149;
   }
  }
  if(debout){
   const ombre=new T.Mesh(new T.SphereGeometry(1,20,8),new T.MeshBasicMaterial({color:0x1a1011,transparent:true,opacity:.31,depthWrite:false}));
   ombre.scale.set(.38,.002,.189);ombre.position.y=.016;racine.add(ombre);
  }
  fin(racine);
  personnes[id]={id,racine,bassin,dos,tete,yeux,bouche,bras,jambes,debout};
 }
 personne('awa','#884733','#201722','#107069',ivoire,'#1e2c39');
 personne('ines','#c2845d','#271d29','#167285','#fff2dd','#29394a',places.ines);
 personne('lea','#ecaa83','#722e28','#58558c','#ffffff','#202534',places.lea);
 personne('marc','#8f523d','#201d23','#235789','#e8f5fa','#182438',places.marc);

 const point=new T.Vector3(),awa=personnes.awa.racine;
 let marche=0,phase=0,dernier=null,parole=null;
 const lisse=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
 const xDe=t=>1.37-2.57*lisse((t%20-4)/3.7)+2.57*lisse((t%20-13)/3.7);
 awa.position.set(xDe(0),0,14.98);awa.rotation.y=pi;
 function animer(t,joueur,bouge){
  const dt=dernier===null?0:clamp(t-dernier,0,.15);
  dernier=t;
  const {qui,ouverture,temps,index}=reunion.etat();
  parole=qui;
  // L'oratrice s'arrête si le joueur passe entre l'écran et la table.
  const avance=xDe(marche+dt);
  const distance=x=>Math.hypot(joueur.x-x,joueur.z-awa.position.z);
  if(bouge&&(distance(avance)>.79||distance(avance)>=distance(awa.position.x)))marche+=dt;
  const x=xDe(marche),dx=x-awa.position.x;
  const pas=dt?clamp(Math.abs(dx)/dt/.72,0,1):0;
  phase+=Math.abs(dx)*pi/.46;
  awa.position.x=x;
  const glisse=1-Math.exp(-dt*7);
  const direction=pi-Math.sign(dx)*pas*1.42;
  awa.rotation.y+=(direction-awa.rotation.y)*glisse;
  const cible=personnes[qui]?.racine.position;
  let j=0;
  for(const p of Object.values(personnes)){
   const {racine,bassin,dos,tete,yeux,bouche,bras,jambes,debout,id}=p;
   const actif=id===qui,f=j++*2.48,cycle=t+f;
   const prendreNotes=!actif&&!debout&&(id==='ines'&&index>=5||sin(.62*cycle)>.74);
   const interlocuteur=actif?(debout?personnes.ines.racine.position:personnes[id==='lea'?'ines':'lea'].racine.position):cible;
   let regard=0;
   if(interlocuteur&&!prendreNotes){
    const a=Math.atan2(interlocuteur.x-racine.position.x,interlocuteur.z-racine.position.z)-racine.rotation.y;
    regard=clamp(Math.atan2(sin(a),cos(a)),-.86,.86);
   }
   const amplitude=debout?1-pas:1;
   const geste=actif?(.56+.44*sin(temps*3.91))*amplitude:0;
   const souffle=.006*sin(2.14*cycle);
   dos.rotation.x=(debout?.017:.067)+(prendreNotes?.09:0)+souffle+.034*geste;
   dos.rotation.y+=(regard*.27*amplitude-dos.rotation.y)*glisse;
   dos.rotation.z=(debout?.027:.012)*sin(1.59*cycle)*amplitude;
   tete.rotation.y+=((regard*.72+.084*sin(1.16*cycle))*amplitude-tete.rotation.y)*glisse;
   const inclination=(prendreNotes?.34:debout?.084:-.099)+(actif?.058*sin(temps*5.1):.042*sin(cycle*2.59));
   tete.rotation.x+=(inclination-tete.rotation.x)*glisse;
   tete.rotation.z=.04*sin(cycle*1.6);
   yeux.scale.y=1-.95*Math.pow(Math.max(0,cos(cycle*1.97)),145);
   bouche.scale.y=actif?.55+ouverture*1.04:.43;
   bouche.scale.x=actif?.88+ouverture*.19:1;
   if(debout){
    bassin.position.y=.93-.034*pas*Math.abs(cos(phase));
    for(const {s,hanche,genou,pied} of jambes){
     const flexion=.41*pas*Math.max(0,s*sin(phase));
     hanche.rotation.x=pas*s*.31*cos(phase)-flexion*.53;
     genou.rotation.x=flexion;
     pied.rotation.x=-hanche.rotation.x-flexion;
    }
   }
   for(const {s,epaule,coude,main} of bras){
    const signe=s===(id==='lea'?-1:1);
    const explique=geste*(signe?1:.45);
    const telephone=id==='marc'&&signe;
    const tape=prendreNotes?.055*sin(cycle*14+s*2):0;
    const pointe=debout&&actif&&s===-1;
    epaule.rotation.z=s*(.113+.08*explique+(pointe?.77*geste:0));
    epaule.rotation.x=debout?-.14+s*.3*cos(phase)*pas-.32*explique:-.41-.21*explique-tape;
    coude.rotation.x=telephone?-1.94:debout?-.25-1.28*explique:-1.27-.69*explique+tape;
    coude.rotation.z=-s*(debout?.075:.27);
    main.rotation.x=telephone?-.24:.205+.15*explique;
    main.rotation.y=s*(.46+.25*sin(cycle*2.6));
   }
  }
 }
 function pointer(projeter){
  const tete=personnes[parole]?.tete;
  if(tete)tete.getWorldPosition(point);
  reunion.pointer(tete?point:null,projeter);
 }
 function accueillir(position){
  if(Math.hypot(position.x-awa.position.x,position.z-awa.position.z)<.82){
   marche=9;awa.position.x=xDe(marche);
  }
 }
 return {animer,pointer,accueillir,libre:(x,z)=>Math.hypot(x-awa.position.x,z-awa.position.z)>.555};
}
