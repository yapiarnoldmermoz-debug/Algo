// Pipeline PC en deux vues. L'écran du dessus reçoit la couleur et la profondeur.
// La seconde caméra est symétrique par rapport au plan du sol. Une résolution
// réduite et plusieurs niveaux de flou imitent une surface polie non métallique.
window.renduChercheur=function(T,renderer,scene,cam,sols){
 const miroir=new T.PerspectiveCamera(),ecran=new T.Scene();
 const ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const taille=new T.Vector2(),res=new T.Vector2();
 let principal,reflet;
 const hdr=renderer.extensions.has("EXT_color_buffer_float");
 const u={
  couleur:{value:null},distanceVue:{value:null},imageSol:{value:null},pas:{value:new T.Vector2()},
  inverseProjection:{value:cam.projectionMatrixInverse},monde:{value:cam.matrixWorld},
  salle:{value:0},intensite:{value:1}
 };
 const effet=new T.ShaderMaterial({
  depthTest:false,depthWrite:false,uniforms:u,
  vertexShader:`varying vec2 uvEcran;
   void main(){uvEcran=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`varying vec2 uvEcran;
   uniform sampler2D couleur,distanceVue,imageSol;
   uniform mat4 inverseProjection,monde;
   uniform vec2 pas;
   uniform float salle,intensite;
   vec3 cameraPoint(vec2 uv){
    float d=texture2D(distanceVue,uv).x;
    vec4 v=inverseProjection*vec4(uv*2.-1.,2.*d-1.,1.);
    return v.xyz/v.w;
   }
   float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(0.06711056,0.00583715))));}
   void main(){
    vec2 uv=uvEcran;
    vec3 P=cameraPoint(uv),W=(monde*vec4(P,1.)).xyz;
    vec3 L=texture2D(couleur,uv).rgb;
    // Occlusion de proximité à deux rayons dans le repère de la caméra.
    vec3 N=normalize(cross(dFdx(P),dFdy(P))+vec3(.00000001));
    float a=grain(gl_FragCoord.xy)*.92;
    vec2 dir=vec2(cos(a),sin(a));
    float occ=0.;
    float r=clamp(.115/max(.15,-P.z),.005,.086);
    for(int i=0;i<12;i++){
      vec2 q=uv+dir*r*vec2(pas.x/pas.y,1.)*(.22+.082*float(i));
      vec3 delta=cameraPoint(q)-P;
      float d=max(.0001,length(delta));
      occ+=max(0.,dot(N,delta)/d-.088)*(1.-smoothstep(.03,.48,d));
      dir=mat2(-.737,.676,-.676,-.737)*dir;
    }
    L*=max(.39,1.-.144*occ);
    // Le masque en coordonnées du monde exclut meubles, objets et murs.
    if(abs(W.y)<.018&&abs(W.x)<5.&&P.z<-.2){
      float variation=.00042*sin(W.x*108.)+.00034*cos(W.z*134.)+.00031*grain(W.xz);
      vec2 p=vec2(uv.x,1.-uv.y+variation);
      float f=smoothstep(1.6,8.,-P.z);
      vec3 R=textureLod(imageSol,p,1.8+f*1.15).rgb;
      float k=salle>3.5?.118:salle>1.5?.28:.195;
      L=mix(L,R*vec3(.97,1.,1.05),(.48+.65*f)*k*intensite);
    }
    // Diffusion locale des luminaires et des diodes, sans passe RGB globale.
    vec3 halo=vec3(0.);
    vec2 s=pas*clamp(1./(pas.y*720.),.75,2.);
    for(int j=0;j<8;j++){
      vec3 C=texture2D(couleur,uv+dir*s*(3.+float(j)*1.67)).rgb;
      halo+=min(C,vec3(1.45))*smoothstep(.68,1.,max(C.r,max(C.g,C.b)));
      dir=mat2(-.737,.676,-.676,-.737)*dir;
    }
    L+=halo*.024;
    // Rebond de la lumière des fenêtres et éclairage rasant des bords.
    if(W.z>-13.5&&W.x>-5.1){
     float jour=1.-smoothstep(-5.,3.9,W.z>5.5?-W.x:W.x);
     L*=mix(vec3(1.),vec3(1.22,1.12,1.04),jour*.85);
     float s=clamp(min(5.-abs(W.x),min(3.6-W.y,W.y)),0.,1.);
     L*=1.-.125*(1.-smoothstep(.0,.28,s))*(1.-step(W.y,.03));
    }
    // Compression douce des hautes lumières en espace linéaire.
    vec3 clair=max(L-.68,vec3(0.));
    L=min(L,vec3(.68))+.36*(1.-exp(-clair/.36));
    L=mix(vec3(dot(L,vec3(.2126,.7152,.0722))),L,1.08);
    vec2 v=uv-.5;
    L*=1.085-.48*dot(v,v);
    L=pow(max(vec3(0.),L),vec3(1.06));
    gl_FragColor=vec4(L,1.);
    #include <colorspace_fragment>
   }`
 });
 ecran.add(new T.Mesh(new T.PlaneGeometry(2,2),effet));
 function liberer(){
  principal?.dispose();reflet?.dispose();
  principal=reflet=null;
  u.couleur.value=u.imageSol.value=u.distanceVue.value=null;
 }
 function initialiser(){
  renderer.getDrawingBufferSize(taille);
  if(principal&&res.equals(taille))return;
  liberer();res.copy(taille);
  const w=res.x,h=res.y;
  const d=new T.DepthTexture(w,h,T.UnsignedIntType);
  principal=new T.WebGLRenderTarget(w,h,{depthTexture:d,depthBuffer:true,
   ...(hdr?{type:T.HalfFloatType}:{}),samples:Math.min(renderer.capabilities.maxSamples,2)});
  reflet=new T.WebGLRenderTarget(Math.max(2,w>>1),Math.max(2,h>>1),
   {minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true});
  u.couleur.value=principal.texture;u.imageSol.value=reflet.texture;
  u.distanceVue.value=d;u.pas.value.set(1/w,1/h);
 }
 function dessiner(salle){
  initialiser();
  u.salle.value=salle;
  miroir.copy(cam);miroir.position.y*=-1;
  miroir.rotation.set(-cam.rotation.x,cam.rotation.y,0,'YXZ');
  // Écarter aussi la signalisation au ras du sol de la vue réfléchie.
  try{
   for(const m of sols)m.visible=false;
   renderer.setRenderTarget(reflet);renderer.render(scene,miroir);
  }finally{
   for(const m of sols)m.visible=true;
   renderer.setRenderTarget(null);
  }
  try{renderer.setRenderTarget(principal);renderer.render(scene,cam)}
  finally{renderer.setRenderTarget(null)}
  renderer.render(ecran,ortho);
 }
 return {dessiner,liberer};
};
