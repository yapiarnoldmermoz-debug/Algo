// L'éditeur natif reste responsable du clavier, du curseur et de l'historique.
(()=>{
 if(!window.Prism?.languages)return;
 const mots=liste=>({
  pattern:new RegExp('(^|[^\\p{L}\\p{N}_])(?:'+liste+')(?![\\p{L}\\p{N}_])','iu'),
  lookbehind:true
 });
 const algo={
  comment:{pattern:/\/\/.*/,greedy:true},
  string:{pattern:/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/,greedy:true},
  keyword:mots("algorithme|constantes?|variables?|d[ée]but|fin|si|alors|sinon|sinonsi|finsi|selon|cas|autre|finselon|pour|de|à|pas|faire|finpour|tant|que|tantque|fintant|fintantque|r[ée]p[ée]ter|jusqu['’]?[àa]|fonction|proc[ée]dure|retourner?|finfonction|finproc[ée]dure|et|ou|non|mod|div"),
  builtin:mots('[ée]crire|lire|racine|abs|longueur|empiler|d[ée]piler|sommet|estvide|enfiler|d[ée]filer'),
  'class-name':mots('entier|r[ée]el|cha[iî]ne|bool[ée]en|caract[èe]re|tableau|liste|pile|file'),
  boolean:mots('vrai|faux'),
  function:/[\p{L}_][\p{L}\p{N}_]*(?=\s*\()/u,
  number:/\b\d+(?:[.,]\d+)?\b/,
  operator:/<-|<=|>=|<>|[←=≠+*/^≤≥<>-]/,
  punctuation:/[()[\],:;]/
 };
 const langues={algo,py:Prism.languages.python,lx:Prism.languages.bash,web:Prism.languages.markup};
 function deposer(parent,token){
  if(typeof token==='string'){parent.append(token);return}
  if(Array.isArray(token)){for(const t of token)deposer(parent,t);return}
  const e=document.createElement('span');
  const type=token.type==='keyword'&&token.content==='print'?'builtin':token.type;
  e.className='tok-'+type;
  deposer(e,token.content);parent.append(e);
 }
 window.colorerLigne=(colonne,code,lang)=>{
  const contenu=document.createElement('span');
  deposer(contenu,Prism.tokenize(code,langues[lang]));colonne.append(contenu);
 };
 window.colorerEditeur=(champ,langue)=>{
  if(!champ.isConnected||!Object.hasOwn(langues,langue)||champ.closest('.editeur-colore'))return;
  const ligne=champ.id==='cli';
  const cadre=document.createElement('span'),fond=document.createElement('span'),texte=document.createElement('span');
  cadre.className='editeur-colore'+(ligne?' commande':'');
  fond.className='coloration';fond.setAttribute('aria-hidden','true');
  texte.className='code-couleur';
  champ.before(cadre);fond.append(texte);cadre.append(fond,champ);
  if(!ligne)champ.wrap='off';
  function ajuster(){
   texte.style.transform='translate('+-champ.scrollLeft+'px,'+-champ.scrollTop+'px)';
   fond.style.width=champ.clientWidth+'px';
   fond.style.height=champ.clientHeight+'px';
  }
  function peindre(){
   const code=champ.value;
   // Garder la saisie réactive après un collage très volumineux.
   if(code.length>50000){cadre.classList.remove('actif');texte.replaceChildren();return}
   try{
    let langueActive=langues[langue];
    if(champ.dataset.syntaxe)langueActive=Prism.languages[champ.dataset.syntaxe];
    else if(langue==='web'&&!/<[a-z!/?]/i.test(code)){
     langueActive=/^\s*(?:@[a-z]+|[.#\w:[*][^{;]*\{[^{}]*[\w-]+\s*:)/i.test(code)
      ?Prism.languages.css:Prism.languages.javascript;
    }
    const lignes=document.createDocumentFragment();
    deposer(lignes,Prism.tokenize(code,langueActive));
    texte.replaceChildren(lignes);cadre.classList.add('actif');
    ajuster();
   }catch{
    // La saisie demeure visible et utilisable si la coloration échoue.
    cadre.classList.remove('actif');
   }
  }
  champ.addEventListener('input',peindre);
  champ.addEventListener('scroll',ajuster,{passive:true});
  if(window.ResizeObserver)new ResizeObserver(ajuster).observe(champ);
  peindre();
 };
})();
