// Versionner ensemble la page et les ressources locales, sans toucher aux données des élèves.
const prefix='algo-entrainement-';
const version=prefix+'v34';
const root=self.registration.scope;
const essentiel=['fonds-fomesoutra.js?v=19','index.html','bac.html','profil.html','commun.css','devoirs.html','bibliotheque.html',
  'cours-thermodynamique.html','cours-espaces-vectoriels.html','cours-raisonnements.html','qcm.js','symboles.js'];
const tenues=['azur-','rose-','teo-azur-','teo-rose-'];
const paysages=['cosmos','ocean','foret','horizon','sakura','vent'].flatMap(d=>['decors/'+d+'.svg','decors/'+d+'-motifs.svg']);
const horizons=Array.from({length:17},(_,n)=>'decors/series/'+n+'.svg');
const outils=[...paysages,...horizons,'decors/ayo.svg','decors/ayo-vent.svg','decors/vent-fleurs.svg','decors/itachi-vent.webp?v=30','supports/tp-physique.pdf','supports/tp-chimie.pdf','supports/expression.pdf','supports/cinetique.pdf','communaute.html','mina/teo-bonjour.webp','mina/teo-courage.webp','mina/teo-repos.webp','mina/teo-bravo.webp',
  'moteurs/bash.js','moteurs/python.js','moteurs/katex.css','moteurs/katex.js',
  'pdf.min.mjs','pdf.worker.min.mjs','illustration.svg','univers.svg','mina/repos.webp','mina/bonjour.webp','mina/bravo.webp','mina/courage.webp','manifest.json','icon-192.png','icon-512.png'];
const url=path=>new URL(path,root).href;
// Le moteur de lecture des scans est mis en cache uniquement à la première utilisation.
const jeu=['parcours.html','jeu/moteur.js?v=13','jeu/atelier-pc.js?v=13','jeu/rendu-pc.js?v=13','jeu/experience.js?v=13','jeu/missions.js?v=24','jeu/progression.js','jeu/informatique.glb','jeu/labo.glb'];
const film='decors/itachi-vent.mp4?v=30';
const scans=[film,'moteurs/peerjs.min.js',...tenues.flatMap(t=>['bonjour','courage','repos','bravo'].map(a=>'mina/'+t+a+'.webp')),
 ...jeu,'iles-du-vent/index.html',
 'langues/translator.js','langues/modeles.json','langues/worker/translator-worker.js',
 'langues/worker/bergamot-translator-worker.js','langues/worker/bergamot-translator-worker.wasm',
 ...['alg','algo','py','web','proba','lx','en','hyg','ia','algebre-1','python-lycee','analyse-1','python2'].map(s=>'supports/'+s+'.pdf'),
 'ocr/tesseract.min.js','ocr/worker.min.js','ocr/tesseract-core-lstm.wasm.js','ocr/fra.traineddata.gz'];
// Uniquement les portraits consultés. Une nouvelle installation ne charge pas la galerie.
// Liste générée depuis catalogue-anime.js par _outils/assembler.py.
const fichiersPortraits=new Set('001.png 002.png 003.png 004.png 005.png 006.png 007.png 008.png 009.png 010.png 011.png 012.png 013.png 014.png 015.png 016.png 017.png 018.png 019.png 020.png 021.png 022.png 023.png 024.png 025.png 026.png 027.png 028.png 029.png 030.png 031.png 032.png 033.png 034.png 035.png 036.png 037.webp 038.webp 039.webp 040.webp 041.webp 042.webp 043.webp 044.webp 045.webp 046.webp 047.webp 048.webp 049.webp 050.webp 051.gif 052.gif 053.gif 054.gif 055.gif 056.gif 057.jpg 058.jpg 059.jpg 060.jpg 061.jpg 062.jpg 063.jpg 064.jpg 065.jpg 066.jpg 067.jpg 068.jpg 069.jpg 070.gif 071.gif 072.gif 073.gif 074.jpg 075.jpg 076.jpg 077.jpg 078.jpg 079.jpg 080.jpg 081.jpg 082.jpg 083.jpg 084.jpg 085.png 086.png 087.png 088.png 089.png 090.png 091.png 092.png 093.png 094.png 095.png 096.png 097.png 098.png 099.png 100.png 101.png 102.png 103.png 104.png 105.webp 106.webp 107.webp 108.webp 109.webp 110.webp 111.webp 112.png 113.png 114.png 115.png 116.png 117.png 118.png 119.png 120.png 121.png 122.png 123.png 124.png 125.png 126.png 127.png 128.png 129.png 130.png 131.png 132.png 133.png 134.png 135.png 136.webp 137.webp 138.webp 139.webp 140.webp 141.webp 142.webp 143.webp 144.webp 145.webp 146.png 147.png 148.png 149.png 150.png 151.png 152.webp 153.webp 154.webp 155.webp 156.webp 157.webp 158.webp 159.png 160.png 161.png 162.png 163.png 164.png 165.png 166.png 167.png 168.png 169.png 170.png 171.png 172.png 173.png 174.png 175.png 176.png 177.png 178.jpg 179.jpg 180.jpg 181.png 182.jpg 183.png 184.png 185.png 186.png 187.png 188.png 189.png 190.png 191.jpg 192.jpg 193.jpg 194.jpg 195.jpg 196.jpg 197.jpg 198.jpg 199.png 200.png 201.png 202.png 203.png 204.png 205.png 206.png 207.png 208.png 209.png 210.png 211.png 212.png 213.png 214.png 215.png 216.png 217.webp 218.webp 219.webp 220.webp 221.webp 222.png 223.webp 224.webp 225.png 226.webp 227.webp 228.png 229.webp 230.png 231.png 232.png 233.webp 234.webp 235.webp 236.webp 237.webp'.split(' '));
const portrait=nom=>fichiersPortraits.has(nom);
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
  const video=event.data?.type==='film';
  if(video||(event.data?.type==='portrait'&&portrait(event.data.fichier))){
    const adresse=video?url(film):repertoire+event.data.fichier;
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
