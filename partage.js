// L’onglet public reste accessible même si IndexedDB est bloqué.
function espaceLivres(publics){
 const perso=publics==='perso';
 $('perso').hidden=!perso;$('partages').hidden=publics!==true;$('prive').hidden=publics!==false;
 $('ongletPerso').setAttribute('aria-pressed',perso);
 $('ongletPrive').setAttribute('aria-pressed',publics===false);
 $('ongletPublic').setAttribute('aria-pressed',publics===true);
 if(!location.search)try{history.replaceState(null,'',location.pathname+(perso?'#matieres':publics?'':'#prive'))}catch{}
}
$('ongletPrive').onclick=()=>espaceLivres(false);
$('ongletPublic').onclick=()=>espaceLivres(true);
function lireOnglet(){
 espaceLivres(location.hash==='#matieres'?'perso':location.hash!=='#prive');
 if(location.hash==='#matieres')window.rafraichirPerso?.();
}
lireOnglet();window.addEventListener('hashchange',lireOnglet);

function proposerLivre(item){
 const d=document.createElement('dialog');
 d.className='offre8';d.setAttribute('aria-labelledby','proposeTitre');
 d.innerHTML=`<h2 id="proposeTitre">Proposer un PDF</h2>
 <p>Seul l’administrateur ajoute ou retire un livre du catalogue. Ton fichier reste ici. Fournis le lien public de l’original et son autorisation de diffusion.</p>
 <form><label>Titre public<input name="titre" required maxlength="100"></label>
 <label>Classe, filière et matière<input name="classe" maxlength="155" required></label>
 <label>Lien public vers le PDF<input type="url" name="source" placeholder="https://…" maxlength="400" required></label>
 <label>Auteur et licence ou autorisation<input name="droits" maxlength="180" required></label>
 <label><input type="checkbox" required> Je peux proposer ce document à la diffusion et je n’ai inclus aucune donnée privée.</label>
 <small>La proposition sera publique si tu la confirmes sur GitHub. Compte GitHub nécessaire. Ne joins aucun fichier confidentiel.</small>
 <p role="alert"></p><div class="row"><button type="button">Annuler</button><button class="primary">Vérifier sur GitHub ↗</button></div></form>`;
 document.body.append(d);
 const f=d.querySelector('form'),els=f.elements;
 els.titre.value=item.n.replace(/\.pdf$/i,'').slice(0,100);
 els.classe.value=[...orientation.lire().filter(e=>e.enfants).map(e=>e.nom),item.m].join(' · ').slice(0,155);
 d.querySelector('button').onclick=()=>d.close();
 f.onsubmit=e=>{
  e.preventDefault();
  const erreur=d.querySelector('[role=alert]');
  if(item.f.size>25*1024*1024){erreur.textContent='Pour le catalogue, la limite est de 25 Mo par livre.';return}
  const lien=new URL(els.source.value);
  if(lien.protocol!=='https:'||lien.username||lien.password){erreur.textContent='Utilise un lien HTTPS public, sans identifiants.';return}
  const url=new URL('https://github.com/yapiarnoldmermoz-debug/Algo/issues/new');
  url.searchParams.set('title','[Livre] '+els.titre.value);
  url.searchParams.set('body',['Parcours · '+els.classe.value,'Source · '+lien.href,'Droits · '+els.droits.value,'Je propose ce livre pour vérification par l’administrateur.'].join('\n\n'));
  window.open(url.href,'_blank','noopener,noreferrer');
 };
 d.onclose=()=>d.remove();d.showModal();
}
