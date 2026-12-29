// Ces outils ne sont nécessaires ni pour l’accueil ni pour lire les cours.
const chargements=new Map();
function chargerOutil(nom){
  const outils={bash:'JB',python:'AlgoSkulpt',katex:'katex'};
  if(window[outils[nom]])return Promise.resolve();
  if(chargements.has(nom))return chargements.get(nom);
  const promesse=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    const timer=setTimeout(echec,30000);
    function echec(){
      clearTimeout(timer);
      script.remove();
      chargements.delete(nom);
      reject(new Error("Chargement de "+nom+" impossible. Vérifie ta connexion puis réessaie."));
    }
    script.onload=()=>{
      if(!window[outils[nom]])return echec();
      clearTimeout(timer);
      resolve();
    };
    script.onerror=echec;
    script.src="moteurs/"+nom+".js";
    document.head.appendChild(script);
  });
  chargements.set(nom,promesse);
  return promesse;
}
// bac.html est un document statique du site que le service worker peut servir
// hors connexion. Seul son cadre interne, d'origine opaque, reçoit le code.
const politiqueAtelier=`<!doctype html><meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">`;
function frame(code,el,demoForm=false){
  el.referrerPolicy='no-referrer';
  function montrer(){
    const vue=el.contentDocument?.getElementById('sortieIsolee');
    if(!vue||vue.tagName!=='IFRAME')return false;
    vue.setAttribute('sandbox',demoForm?'allow-scripts allow-forms':'allow-scripts');
    vue.srcdoc=politiqueAtelier+code;
    return true;
  }
  if(montrer())return;
  el.onload=()=>{el.onload=null;montrer()};
  el.src='bac.html';
}
function isolated(html,validate,timeout=7000){
  return new Promise((resolve,reject)=>{
    const el=document.createElement('iframe');
    el.style.cssText='position:fixed;left:-2000px;width:800px;height:600px';
    el.inert=true;
    const timer=setTimeout(()=>end(null,'Délai dépassé. Vérifie ton programme.'),timeout);
    function end(value,error){
      clearTimeout(timer);
      removeEventListener('message',receive);
      el.remove();
      if(error)reject(Error(error));else resolve(value);
    }
    function receive({source,data,origin}){
      if(!source||source!==el.contentWindow?.frames[0]||origin!=='null'||!validate(data))return;
      end(data,data.error);
    }
    addEventListener('message',receive);
    document.body.append(el);
    frame(html,el);
  });
}
async function checkWeb(x,code){
  const tests=x.need.map(([,fn])=>fn.toString()).join(',');
  const script=`<script>(()=>{
    const {th,col,n,px,v}=${JSON.stringify(x.params||{})};
    const q=(d,s)=>d.querySelector(s),all=(d,s)=>d.querySelectorAll(s).length;
    const css=(w,e)=>w.getComputedStyle(w.document.querySelector(e));
    const click=(d,k)=>{while(k--)q(d,"#b").click()};
    addEventListener('load',()=>parent.parent.postMessage([${tests}].map(f=>{
      try{return !!f(document,window)}catch{return false}
    }),'*'));
  })()</script>`;
  const results=await isolated(script+code,a=>Array.isArray(a)&&a.length===x.need.length&&a.every(b=>typeof b==='boolean'));
  return x.need.map(([name],i)=>[name,results[i]]);
}
async function executeStudent(language,code,input){
  if(language==='py')await chargerOutil('python');
  const source=language==='py'?window.AlgoSkulpt:'';
  const program=source+'\n'+document.getElementById('interpreter').textContent+`
    self.onmessage=async({data:[code,input]})=>{
      try{
        const result=await ${language==='py'?'python_run':'run'}(code,input);
        postMessage({result:result.slice(0,100000)});
      }catch(e){postMessage({error:String(e.message||e).slice(0,5000)})}
    }`;
  const encode=value=>JSON.stringify(value).replaceAll('<','\\u003c');
  const response=await isolated(`<script>
    const worker=new Worker(URL.createObjectURL(new Blob([${encode(program)}],{type:'text/javascript'})));
    worker.onmessage=e=>{worker.terminate();parent.parent.postMessage(e.data,'*')};
    worker.onerror=e=>parent.parent.postMessage({error:e.message||'Interpréteur indisponible'},'*');
    worker.postMessage(${encode([code,input])});
  </script>`,d=>d&&(typeof d.error==='string'||typeof d.result==='string'));
  return response.result;
}
const run=(code,input)=>executeStudent('algo',code,input);
const python_run=(code,input)=>executeStudent('py',code,input);
