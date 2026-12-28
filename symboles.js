// Les comparaisons ont la syntaxe de l'éditeur actif.
function symboles(champ,langue='math'){
 if(!champ || champ.dataset.symboles)return;
 champ.dataset.symboles=langue;
 const texte=langue==='math', algo=langue==='algo', bash=langue==='lx';
 const commun=texte?'< > ≤ ≥ = ≠ + − × ÷ ( )':bash?'< > >> | -lt -gt -le -ge -eq -ne $ "':algo?'< > <= >= = <> <- + - * / ( )':'< > <= >= == != = + - * / ( )';
 const extra={
  math:'± ≈ ≡ ∞ ∈ ∉ ⊂ ⊆ ∪ ∩ ∅ ∀ ∃ ¬ ∧ ∨ ⇒ ⇔ → ℕ ℤ ℚ ℝ α β λ μ σ π Σ √ ² ³ ⁻¹ ^ / | [ ] { } ;',
  algo:'← ≤ ≥ ≠ [ ] { } : ; , " ^ mod div et ou non',
  py:'[ ] { } : , . " \' % // ** += -= _ # and or not',
  web:'</ /> === !== => && || ! { } [ ] " \' : ; # . , % _',
  lx:'<< && || & ; \' ` ( ) [ ] { } / ~ * ? # ! = % _ \\'
 };
 const noms={'<':'Inférieur à','>':'Supérieur à','<=':'Inférieur ou égal à','>=':'Supérieur ou égal à','≤':'Inférieur ou égal à','≥':'Supérieur ou égal à','≠':'Différent de','!=':'Différent de','<>':'Différent de','<-':'Affectation','←':'Affectation','-lt':'Inférieur à','-gt':'Supérieur à','-ge':'Supérieur ou égal','-le':'Inférieur ou égal'};
 const zone=document.createElement('div');
 zone.className='symboles';zone.setAttribute('role','group');zone.setAttribute('aria-label','Insérer un symbole');
 const autres=document.createElement('div');autres.hidden=true;
 function bouton(s,parent,action){
  const b=document.createElement('button');
  b.type='button';b.textContent=s;b.title=noms[s]||s;
  b.setAttribute('aria-label',noms[s]?s+' · '+noms[s]:s);
  b.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')e.preventDefault()});
  b.onclick=action;parent.append(b);return b;
 }
 function remplir(cible,liste){
  liste.split(' ').forEach(s=>bouton(s,cible,()=>{
   if(champ.disabled||champ.readOnly)return;
   const valeur=/^[a-z]+$|^-[a-z]+$/.test(s)?' '+s+' ':s;
   const debut=champ.selectionStart,fin=champ.selectionEnd;
   champ.focus({preventScroll:true});
   champ.setRangeText(valeur,debut,fin,'end');
   champ.dispatchEvent(new Event('input',{bubbles:true}));
   if(champ.getBoundingClientRect().bottom>innerHeight)champ.scrollIntoView({block:'center'});
  }));
 }
 remplir(zone,commun);
 const plus=bouton('Plus',zone,()=>{
  autres.hidden=!autres.hidden;plus.textContent=autres.hidden?'Plus':'Moins';
  plus.setAttribute('aria-expanded',String(!autres.hidden));
 });
 plus.setAttribute('aria-expanded','false');plus.className='plus';
 remplir(autres,extra[langue]);zone.append(autres);
 const cible=champ.id==='cli'?champ.closest('#tw'):champ;
 cible.before(zone);
 // Laisser l'appelant terminer la création du champ et restaurer son brouillon.
 if(!texte&&typeof colorerEditeur==='function')queueMicrotask(()=>colorerEditeur(champ,langue));
 if(!champ.hasAttribute('aria-label'))champ.setAttribute('aria-label',texte?'Ta réponse':'Code à modifier');
}
