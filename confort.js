// Outils de lecture communs aux fiches et aux cours longs. Un seul écouteur de
// défilement, même après plusieurs changements de chapitre sans recharger la page.
window.confort39=(()=>{
 const doc=document,id=k=>doc.getElementById(k);
 const txt=(fr,en)=>optionsAlgo.interface==='en'?en:fr;
 let cours,barre,parties=[],cadre,observe,indice=0;
 const cle='preferences7',initial={taille:0,papier:false,guide:false};
 function lire(){
  const v=optionsAlgo.lecture;
  return {taille:[0,1,2].includes(v?.taille)?v.taille:0,papier:v?.papier===true,guide:v?.guide===true};
 }
 function appliquer(v){
  cours.dataset.taille39=v.taille;
  cours.classList.toggle('papier39',v.papier);
  cours.classList.toggle('guide39',v.guide);
  if(!v.guide)cours.querySelector('.ligne39')?.classList.remove('ligne39');
 }
 function reglages(){
  const d=doc.createElement('dialog');
  d.id='lecture39';d.setAttribute('aria-labelledby','titreLecture39');
  d.innerHTML=`<form>
   <div class="titreLecture39"><strong id="titreLecture39">${txt('Confort de lecture','Reading preferences')}</strong><button type="button" aria-label="${txt('Fermer','Close')}">×</button></div>
   <fieldset><legend>${txt('Taille du texte','Text size')}</legend><div class="tailles39">
    ${[txt('Standard','Regular'),txt('Grand','Large'),txt('Très grand','Extra large')].map((s,i)=>`<label><input type="radio" name="taille" value="${i}"><b aria-hidden="true">Aa</b>${s}</label>`).join('')}
   </div></fieldset>
   <label class="option39"><input type="checkbox" name="papier">${txt('Fond papier doux','Warm paper')}</label>
   <label class="option39"><input type="checkbox" name="guide">${txt('Surligner le paragraphe touché','Highlight the paragraph I tap')}</label>
   <p id="extrait39"></p>
   <div class="fin39"><button type="reset">${txt('Réinitialiser','Reset')}</button><button>${txt('Enregistrer','Save')}</button></div></form>`;
  doc.body.append(d);
  const form=d.querySelector('form'),champs=form.elements;
  const valeur=()=>({taille:Number(champs.taille.value),papier:champs.papier.checked,guide:champs.guide.checked});
  const apercu=()=>{
   const v=valeur();
   d.dataset.taille39=v.taille;
   d.classList.toggle('papier39',v.papier);d.classList.toggle('guide39',v.guide);
  };
  function remplir(v){
   champs.taille.value=v.taille;champs.papier.checked=v.papier;champs.guide.checked=v.guide;apercu();
  }
  const sujet=parties[indice];
  const phrase=sujet.querySelector('p')||sujet.nextElementSibling?.closest('p')||cours.querySelector('.fiche p,.corps-cours section p,.texte-thermo p');
  const texte=phrase?.textContent.trim()||txt('Voici un aperçu du texte de ta leçon.','Preview your reading settings.');
  id('extrait39').textContent=texte.slice(0,135)+(texte.length>135?'…':'');
  d.querySelector('button').onclick=()=>d.close();
  d.onclose=()=>d.remove();
  form.onchange=apercu;
  form.onreset=e=>{e.preventDefault();remplir(initial)};
  form.onsubmit=e=>{
   e.preventDefault();
   const v=valeur(),haut=sujet.getBoundingClientRect().top;
   optionsAlgo.lecture=v;appliquer(v);
   try{
    const pref=JSON.parse(stockage.getItem(cle))||optionsAlgo;
    stockage.setItem(cle,JSON.stringify({...pref,lecture:v}));
   }catch{barre.querySelector('output').textContent=txt('Non mémorisé','Not saved')}
   d.close();
   if(haut<innerHeight*.4)scrollBy({top:sujet.getBoundingClientRect().top-haut,behavior:'instant'});
   mettreAJour();
  };
  remplir(lire());d.showModal();
 }
 function dimensions(){
  if(!cours?.isConnected)return;
  const h=doc.querySelector('.site-top');
  const tete=getComputedStyle(h).position==='sticky'?h.offsetHeight:0;
  cours.style.setProperty('--haut39',tete+'px');
  cours.style.setProperty('--marge39',(tete+barre.offsetHeight+14)+'px');
  mettreAJour();
 }
 function mettreAJour(){
  if(!cours?.isConnected||!parties.length)return;
  const bas=doc.documentElement.scrollHeight-innerHeight;
  const pct=Math.round(100*Math.max(0,Math.min(1,scrollY/Math.max(1,bas))));
  const ligne=barre.getBoundingClientRect().bottom+32;
  let n=0;
  for(let i=1;i<parties.length;i++)if(parties[i].getBoundingClientRect().top<=ligne)n=i;
  indice=n;
  if(doc.activeElement!==id('sections39'))id('sections39').selectedIndex=n;
  barre.querySelector('output').textContent=pct+' %';
  barre.style.setProperty('--lu39',pct+'%');
 }
 function defilement(){
  if(cadre||!cours?.isConnected)return;
  cadre=requestAnimationFrame(()=>{cadre=0;mettreAJour()});
 }
 addEventListener('scroll',defilement,{passive:true});
 addEventListener('resize',dimensions);
 function installer(zone){
  observe?.disconnect();cours=zone;
  if(!cours||cours.querySelector('#boussole39'))return;
  const lecon=cours.id==='lecon';
  parties=[...cours.querySelectorAll(lecon?'.fiche>.introFiche,.fiche>h3,.fiche>#cas,.fiche>#atelier,.fiche>#references':'.corps-cours section[id],.texte-thermo>section[id]')];
  if(!parties.length)return;
  barre=doc.createElement('div');barre.id='boussole39';barre.setAttribute('role','group');
  barre.setAttribute('aria-label',txt('Navigation dans la leçon','Lesson navigation'));
  barre.innerHTML=`<output aria-live="off" aria-label="${txt('Position de lecture','Reading position')}"></output>
   <select id="sections39" aria-label="${txt('Aller à une partie du cours','Jump to a section')}"></select>
   <button type="button" id="confort39" aria-haspopup="dialog" aria-label="${txt('Confort de lecture','Reading preferences')}" title="${txt('Confort de lecture','Reading preferences')}">Aa<span> ${txt('Lecture','Reading')}</span></button>`;
  cours.querySelector('.bandeau').after(barre);
  const noms={cas:'Cas pratique',atelier:'Exercice',references:'Ressources'};
  parties.forEach((p,i)=>{
   const titre=noms[p.id]||p.querySelector('h2')?.textContent.replace(/^\s*\d+\s*/,'')||p.textContent;
   id('sections39').add(new Option((i+1)+' · '+titre.trim(),i));
  });
  id('sections39').onchange=e=>{
   const cible=parties[e.target.selectedIndex];
   e.target.blur();
   cible.scrollIntoView({block:'start',behavior:'instant'});
   mettreAJour();
  };
  id('sections39').onblur=defilement;
  id('confort39').onclick=reglages;
  cours.addEventListener('click',e=>{
   if(!cours.classList.contains('guide39')||e.target.closest('a,button,input,label,textarea,select,summary')||window.getSelection()?.toString())return;
   const p=e.target.closest('.fiche :is(p,li,.memo),.corps-cours section :is(p,li),.texte-thermo :is(p,li)');
   if(!p)return;
   const precedent=cours.querySelector('.ligne39');
   precedent?.classList.remove('ligne39');
   if(p!==precedent)p.classList.add('ligne39');
  });
  appliquer(lire());dimensions();
  if('ResizeObserver' in window){
   observe=new ResizeObserver(dimensions);observe.observe(doc.querySelector('.site-top'));observe.observe(barre);
  }
 }
 return {installer};
})();
