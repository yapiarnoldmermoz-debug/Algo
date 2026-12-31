// Versionner ensemble la page et les ressources locales, sans toucher aux données des élèves.
const prefix='algo-entrainement-';
const version=prefix+'v27';
const root=self.registration.scope;
const essentiel=['fonds-fomesoutra.js?v=19','index.html','bac.html','profil.html','commun.css','devoirs.html','bibliotheque.html',
  'cours-thermodynamique.html','cours-espaces-vectoriels.html','cours-raisonnements.html','qcm.js','symboles.js'];
const tenues=['azur-','rose-','teo-azur-','teo-rose-'];
const paysages=['cosmos','ocean','foret','horizon','sakura'].flatMap(d=>['decors/'+d+'.svg','decors/'+d+'-motifs.svg']);
const outils=[...paysages,'supports/tp-physique.pdf','supports/tp-chimie.pdf','supports/expression.pdf','supports/cinetique.pdf','communaute.html','mina/teo-bonjour.webp','mina/teo-courage.webp','mina/teo-repos.webp','mina/teo-bravo.webp',
  'moteurs/bash.js','moteurs/python.js','moteurs/katex.css','moteurs/katex.js',
  'pdf.min.mjs','pdf.worker.min.mjs','illustration.svg','univers.svg','mina/repos.webp','mina/bonjour.webp','mina/bravo.webp','mina/courage.webp','manifest.json','icon-192.png','icon-512.png'];
const url=path=>new URL(path,root).href;
// Le moteur de lecture des scans est mis en cache uniquement à la première utilisation.
const jeu=['parcours.html','jeu/moteur.js?v=13','jeu/atelier-pc.js?v=13','jeu/rendu-pc.js?v=13','jeu/experience.js?v=13','jeu/missions.js?v=24','jeu/progression.js','jeu/informatique.glb','jeu/labo.glb'];
const scans=['moteurs/peerjs.min.js',...tenues.flatMap(t=>['bonjour','courage','repos','bravo'].map(a=>'mina/'+t+a+'.webp')),
 ...jeu,'iles-du-vent/index.html',
 'langues/translator.js','langues/modeles.json','langues/worker/translator-worker.js',
 'langues/worker/bergamot-translator-worker.js','langues/worker/bergamot-translator-worker.wasm',
 ...['alg','algo','py','web','proba','lx','en','hyg','ia','algebre-1','python-lycee','analyse-1','python2'].map(s=>'supports/'+s+'.pdf'),
 'ocr/tesseract.min.js','ocr/worker.min.js','ocr/tesseract-core-lstm.wasm.js','ocr/fra.traineddata.gz'];
// Uniquement les portraits consultés. Une nouvelle installation ne charge pas la galerie.
const portrait=nom=>typeof nom==='string'&&/^(?:00[1-9]|0[1-9][0-9]|1[0-4][0-9]|15[0-8])\.(?:jpg|png|gif|webp)$/.test(nom);
const repertoire=url('decors/anime/');
const autorises=new Set([...essentiel,...outils,...scans].map(url));
const ouvrir=()=>caches.open(version);
const demande=path=>new Request(url(path),{cache:'reload'});
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await ouvrir();
  await cache.addAll(essentiel.map(demande));
  // Une ressource facultative indisponible ne doit pas bloquer l’accueil.
  await Promise.allSettled(outils.map(path=>cache.add(demande(path))));
  // Remettre les salles à disposition hors connexion si le jeu a déjà été ouvert.
  if(await caches.match(url('parcours.html')))await cache.addAll(jeu.map(demande)).catch(()=>{});
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()){
    if(!key.startsWith(prefix)||key===version)continue;
    const ancien=await caches.open(key);
    if(!await ancien.match(url('index.html')))continue;
    // Ne retirer que les fichiers du site si plusieurs projets partagent l’origine.
    const fichiers=await ancien.keys();
    const ici=fichiers.filter(r=>r.url.startsWith(root));
    if(ici.length===fichiers.length)await caches.delete(key);
    else await Promise.all(ici.map(r=>ancien.delete(r)));
  }
  await clients.claim();
})()));

// Préparer hors ligne uniquement la tenue choisie, sans recevoir de données du profil.
self.addEventListener('message',event=>{
  if(event.data?.type==='portrait'&&portrait(event.data.fichier)){
    const adresse=repertoire+event.data.fichier;
    event.waitUntil(ouvrir().then(async cache=>{
      if(!await cache.match(adresse))await cache.add(adresse);
    }).catch(()=>{}));
    return;
  }
  if(event.data?.type!=='tenue'||!tenues.includes(event.data.prefixe))return;
  event.waitUntil((async()=>{
    const cache=await ouvrir();
    await Promise.allSettled(['bravo','courage','repos','bonjour'].map(async action=>{
      const chemin='mina/'+event.data.prefixe+action+'.webp';
      if(!await cache.match(url(chemin)))await cache.add(demande(chemin));
    }));
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const u=new URL(req.url);
  const relance=u.searchParams.has('actualiser');
  if(req.mode==='navigate'){u.search='';u.hash='';}
  const key=u.href===root?url('index.html'):u.href;
  if(!autorises.has(key)&&!(req.destination==='image'&&key.startsWith(repertoire)&&portrait(key.slice(repertoire.length))))return;
  const local=ouvrir().then(c=>c.match(key)).catch(()=>undefined);
  if(req.mode==='navigate'&&key!==url("bac.html")){
    // Si le réseau se fige, rouvrir rapidement la dernière copie valide.
    const reseau=fetch(req,{cache:'no-cache'}).catch(()=>null);
    event.waitUntil(reseau.then(async res=>{
      if(res?.ok&&!res.redirected){
        const copie=res.clone();
        await (await ouvrir()).put(key,copie);
      }
    }).catch(()=>{}));
    event.respondWith((async()=>{
      const saved=await local;
      const response=saved
        ?await Promise.race([reseau,new Promise(resolve=>setTimeout(()=>resolve(null),relance?4500:1800))])
        :await reseau;
      if(response?.ok)return response;
      return saved||response||Response.error();
    })());
    return;
  }
  event.respondWith((async()=>{
    const saved=await local;
    if(saved)return saved;
    const res=await fetch(req);
    if(res.ok&&!res.redirected){
      const copie=res.clone();
      await ouvrir().then(c=>c.put(key,copie)).catch(()=>{});
    }
    return res;
  })());
});
