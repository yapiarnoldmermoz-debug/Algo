const policy = `<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; worker-src blob:; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">`;
function frame(code, el) {
  el.setAttribute('sandbox','allow-scripts');
  el.referrerPolicy='no-referrer';
  el.srcdoc=policy+code;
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
      if(source!==el.contentWindow||origin!=='null'||!validate(data))return;
      end(data,data.error);
    }
    addEventListener('message',receive);
    frame(html,el);
    document.body.append(el);
  });
}
async function checkWeb(x,code){
  const tests=x.need.map(([,fn])=>fn.toString()).join(',');
  const script=`<script>(()=>{
    const {th,col,n,px,v}=${JSON.stringify(x.params||{})};
    const q=(d,s)=>d.querySelector(s),all=(d,s)=>d.querySelectorAll(s).length;
    const css=(w,e)=>w.getComputedStyle(w.document.querySelector(e));
    const click=(d,k)=>{while(k--)q(d,"#b").click()};
    addEventListener('load',()=>parent.postMessage([${tests}].map(f=>{
      try{return !!f(document,window)}catch{return false}
    }),'*'));
  })()</script>`;
  const results=await isolated(script+code,a=>Array.isArray(a)&&a.length===x.need.length&&a.every(b=>typeof b==='boolean'));
  return x.need.map(([name],i)=>[name,results[i]]);
}
async function executeStudent(language,code,input){
  const source=language==='py'?document.getElementById('python-source').textContent:'';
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
    worker.onmessage=e=>{worker.terminate();parent.postMessage(e.data,'*')};
    worker.onerror=e=>parent.postMessage({error:e.message||'Interpréteur indisponible'},'*');
    worker.postMessage(${encode([code,input])});
  </script>`,d=>d&&(typeof d.error==='string'||typeof d.result==='string'));
  return response.result;
}
const run=(code,input)=>executeStudent('algo',code,input);
const python_run=(code,input)=>executeStudent('py',code,input);
