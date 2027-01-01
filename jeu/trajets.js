// Graphe de visibilité local. Les mêmes volumes et le même rayon de joueur
// servent au guidage et à la marche manuelle. Les portes gardent leurs verrous.
function cheminDansSalle(depart,but,meubles,possible,numero){
 const salle=numero(depart.z);
 const libre=p=>numero(p.z)===salle&&possible(p.x,p.z);
 const distance=(a,b)=>Math.hypot(b.x-a.x,b.z-a.z);
 function segment(a,b){
  const n=Math.ceil(distance(a,b)/.055);
  for(let j=1;j<n;j++){
   const t=j/n;
   if(!possible(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t))return false;
  }
  return true;
 }
 if(!libre(but))return [];
 if(segment(depart,but))return [but];
 const points=[depart,but];
 for(const [x0,x1,z0,z1] of meubles){
  if(numero((z0+z1)/2)!==salle)continue;
  for(const x of [x0-.36,x1+.36])for(const z of [z0-.36,z1+.36]){
   if(libre({x,z}))points.push({x,z});
  }
 }
 const cout=points.map(()=>Infinity),parent=[],visite=new Set();
 cout[0]=0;
 while(visite.size<points.length){
  let i=-1;
  for(let j=0;j<points.length;j++){
   if(!visite.has(j)&&Number.isFinite(cout[j])&&(i<0||cout[j]<cout[i]))i=j;
  }
  if(i<0)return [];
  if(i===1){
   const resultat=[];
   for(;i!==0;i=parent[i])resultat.unshift(points[i]);
   return resultat;
  }
  visite.add(i);
  for(let j=1;j<points.length;j++){
   if(visite.has(j))continue;
   const d=cout[i]+distance(points[i],points[j]);
   if(d<cout[j]&&segment(points[i],points[j])){cout[j]=d;parent[j]=i}
  }
 }
 return [];
}
