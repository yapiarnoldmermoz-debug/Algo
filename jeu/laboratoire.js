// Loi des gaz parfaits avec les valeurs du cours local. Le point de vue
// d'observation n'est jamais enregistré à la place de celui du joueur.
function bancDeMesure({T,scene,boite,aspect,texture,panneau,cible,cam,rafraichir}){
 const id=k=>document.getElementById(k),d=id('mesure39'),v=id('volume39');
 const affichage=new Intl.NumberFormat('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2});
 const inox=new T.MeshStandardMaterial({color:0xc3d0da,metalness:.42,roughness:.32});
 const vitre=new T.MeshStandardMaterial({color:0x95e4fc,transparent:true,opacity:.19,depthWrite:false,side:T.DoubleSide});
 const graduations=texture(128,512,(c,w,h)=>{
  c.fillStyle='#10283c';c.fillRect(0,0,w,h);
  c.fillStyle='#f1faff';c.font='bold 27px monospace';
  for(let j=0;j<21;j++){
   const y=502-j*24;
   c.fillRect(0,y,j%5?25:52,3);
   if(j%5===0)c.fillText((j/4).toFixed(2).replace('.',','),55,y+9);
  }
 });
 const air=new T.MeshStandardMaterial({color:0x27c4b6,roughness:.26,metalness:.07});
 const appareils=[];
 let actif=null;
 function installer(x,z){
  const limite=1.106;
  const base=boite(x,1.035,z,.881,.135,.648,'#1e374b');
  base.castShadow=false;
  const cyl=(r,h,y,mat,g)=>aspect(new T.CylinderGeometry(r,r,h,36),mat,x,y,z,g);
  cyl(.243,.045,limite-.018,inox);
  cyl(.211,.64,limite+.32,vitre);
  for(const s of [-1,1])boite(x+s*.277,limite+.364,z,.027,.78,.046,inox);
  boite(x,limite+.767,z,.59,.048,.103,'#203b52');
  for(const s of [-1,1])boite(x+s*.277,limite+.789,z,.044,.025,.062,inox);
  panneau(x-.206,limite+.32,z+.222,.16,.668,graduations);
  const gaz=cyl(.207,1,0,air,scene),tete=new T.Group();scene.add(tete);
  cyl(.212,.048,.023,inox,tete);cyl(.214,.012,.006,'#122337',tete);
  cyl(.036,.756,.41,inox,tete);
  boite(x,.807,z,.346,.041,.095,'#f6af45',tete);
  gaz.castShadow=false;
  tete.children.forEach(m=>m.castShadow=false);
  const objet=cible(x,1.62,z,.786,1.4,.72,'piston');
  const banc={x,z,objet,regler(litres){
   const h=litres*.12;
   gaz.position.y=limite+h/2;gaz.scale.y=h;tete.position.y=limite+h;
  }};
  banc.regler(2.5);appareils.push(banc);
 }
 function actualiser(){
  if(!actif)return;
  const litres=Number(v.value),pression=.1*8.31*300/litres;
  actif.regler(litres);
  for(const b of d.querySelectorAll("[data-volume]"))b.setAttribute("aria-pressed",Number(b.dataset.volume)===litres);
  id('litres39').value=affichage.format(litres)+' L';
  id('pression39').value=affichage.format(pression)+' kPa';
  id('constat39').textContent=litres===1.25?'Volume divisé par deux, pression doublée.':litres===5?'Volume doublé, pression divisée par deux.':litres===2.5?'Divise le volume par deux. Que prévois-tu ?':'À température constante, le produit p × V reste égal à 249,3 kPa·L.';
  rafraichir();
 }
 v.oninput=actualiser;
 for(const b of d.querySelectorAll('[data-volume]'))b.onclick=()=>{v.value=b.dataset.volume;actualiser()};
 function ouvrir(obj){
  if(d.open)return;
  actif=appareils.find(b=>b.objet===obj)||appareils[2];
  v.value=2.5;actualiser();d.showModal();
 }
 function observer(){
  if(!actif||!d.open)return;
  const portrait=cam.aspect<=1.13;
  const decalage=portrait?0:Math.min(1.08,cam.aspect*.39);
  // Garder la poignée levée au-dessus de la fiche, même en mode portrait.
  const champ=Math.tan(cam.fov*Math.PI/360);
  const recul=portrait?Math.min(2.65,1.08+1/champ):1.62;
  cam.position.set(actif.x+decalage,1.74,actif.z+recul);
  cam.rotation.set(portrait?-Math.atan(.385*champ):-.045,0,0,'YXZ');
 }
 d.addEventListener('close',()=>{actif?.regler(2.5);actif=null;rafraichir()});
 return {installer,ouvrir,observer,actif:()=>d.open};
}
