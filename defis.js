// Les repères de méthode sont distincts de la solution complète.
function aideExercice(x,c,rang){
 const nom=x.t||'',texte=nom+' '+x.d,py=c==='py';
 let titre,idee,code;
 if(c==='py'||c==='algo'){
  const type=/récurs|fonction|fibonacci|combinaison/i.test(texte)?4:
   /chiffres$|saisie jusqu|PGCD|binaire|jusqu’à 0/i.test(nom)&&nom!=='Chiffres'?6:
   /boucle|puissance|table invers|multiples|premiers|voyelles|compter/i.test(nom)?2:
   /tableau|inverser|position|doublons|deuxième|seuil|palindrome/i.test(texte)&&nom!=='Seuil'?3:
   /seuil|signe|médiane|divisib|dégressif|bissextile/i.test(nom)?1:Number(rang)||0;
  [titre,idee,code]=({
   1:['Conditions','Commence par le cas le plus restrictif. Teste ensuite une valeur juste à la limite.',py?'if test:\n    action()\nelif autre_test:\n    autre_action()\nelse:\n    dernier_cas()':'Si test Alors\n  …\nSinonSi autre_test Alors\n  …\nSinon\n  …\nFinSi'],
   2:['Boucle à compteur',/factorielle|puissance/i.test(nom)?'Initialise le produit à 1. Vérifie le cas où la boucle ne passe jamais.':/invers/i.test(nom)?'Pars de la borne haute et descends de 1 à chaque tour.':'Décide du premier et du dernier tour. Initialise ton compteur ou ton total avant la boucle.',py?(/invers/i.test(nom)?'for i in range(n, 0, -1):\n    …':'for i in range(1, n + 1):\n    …\n# La borne finale est exclue.'):(/invers/i.test(nom)?'Pour i de n à 1 pas -1 Faire\n  …\nFinPour':'Pour i de 1 à n Faire\n  …\nFinPour')],
   6:['Boucle avec arrêt','Vérifie la condition avant chaque tour. Fais évoluer la variable testée. Un reste se calcule avec '+(py?'%.':'mod.'),py?'while condition:\n    # traiter, puis mettre à jour\n    …':'TantQue condition Faire\n  …\nFinTantQue'],
   3:['Parcours d’un tableau','Distingue l’indice de la valeur. Si tu cherches un minimum, conserve aussi sa position.',py?'for i in range(len(valeurs)):\n    x = valeurs[i]':'Pour i de 0 à n - 1 Faire\n  x ← T[i]\nFinPour'],
   4:['Fonctions et récursivité','Écris le cas de base avant les appels. À chaque appel récursif, le problème doit devenir plus petit.',py?'def f(n):\n    if n == 0:\n        return base\n    return operation(n, f(n - 1))':'Fonction f(n : entier) : entier\n  Si n = 0 Alors\n    Retourner base\n  FinSi\n  Retourner operation(n, f(n - 1))\nFinFonction'],
   5:['Algorithme','Décompose ton problème et note les valeurs intermédiaires après chaque passage.',py?'for valeur in valeurs:\n    …':'Pour i de 1 à n Faire\n  …\nFinPour']
  })[type]||['Lecture et calcul',/durée|chiffres/i.test(nom)?'Sépare le quotient entier du reste de la division.':/permut/i.test(nom)?'Conserve la valeur qui risque d’être écrasée dans une variable temporaire.':'Lis les données dans l’ordre de l’énoncé. Calcule chaque résultat avant de l’afficher.',py?'x = int(input())\n# quotient : x // 10, reste : x % 10\nprint(resultat)':'Lire(x)\n// quotient : x div 10, reste : x mod 10\nÉcrire(resultat)'];
 }else if(c==='web'){
  const js=/onclick|addEvent|<script|clic|javascript/i.test(x.ans+' '+texte),css=/<style|css|flex|couleur|marge/i.test(x.ans+' '+texte);
  [titre,idee,code]=js?['Événement JavaScript','Vérifie que les sélecteurs correspondent aux id du HTML. Lis les valeurs lors du clic.',"const bouton = document.querySelector('#b');\nbouton.addEventListener('click', () => {\n  // réagir au clic\n});"]:css?['Règle CSS','Sélectionne le bon élément. Un point cible une classe et # un identifiant.','<style>\n  .classe { propriété: valeur; }\n</style>']:['Structure HTML','Imbrique correctement les éléments et ferme chaque balise. '+(/form|champ/i.test(texte)?'Le for du label doit correspondre au id du champ.':'Compare le texte et les balises avec la consigne.'),/liste/i.test(texte)?'<ul><li>Élément</li></ul>':/tableau/i.test(texte)?'<tr><th>Titre</th></tr>':'<balise attribut="valeur">…</balise>'];
 }else if(c==='lx'){
  const boucle=/\b(for|while)\b/.test(x.ans),test=/\bif\b/.test(x.ans);
  [titre,idee,code]=boucle?['Boucle Bash','Place le traitement entre do et done. Cite les variables qui contiennent du texte.','for x in "$@" ; do\n  echo "$x"\ndone']:test?['Conditions Bash','Laisse un espace de chaque côté des crochets. Pour les entiers, compare avec -gt, -le ou -eq.','if [ condition ]; then\n  …\nelse\n  …\nfi']:['Commande Linux',x.kind==='sh'?'Lis la saisie puis affiche le résultat.':'Repère la commande, les options puis les chemins. Vérifie le dossier de départ.',x.kind==='sh'?'read valeur\necho "$valeur"':String(x.ans||'').split(' ')[0]+' [options] [chemin]'];
 }else{
  const i=Number.isInteger(+rang)&&BOOK[c]?.[rang]?+rang:0;
  [titre,idee,code]=[chapitres[c]?.[i]||nom,DETAIL[c]?.[i]?.[0]||'Identifie les données utiles.',DETAIL[c]?.[i]?.[3]||''];
 }
 return `<details class="pense-bete"><summary>Aide-mémoire · ${esc(titre)}</summary><strong>${esc(nom)}</strong><p>${esc(idee)}</p><pre>${esc(code)}</pre></details>`;
}
function espaceDefis(lang){
 const web=lang==='web',linux=lang==='lx',atelier=$('.atelier-code'),ed=$('.edition');
 const lecons=chapitres[lang].slice(0,BOOK[lang].length);
 const bloc=document.createElement('div');bloc.className='defis';
 bloc.innerHTML=`<label>Exercices guidés<select id="serieDefi"><option value="">Pratique libre</option>${lecons.map((v,i)=>`<option value="${i}">${esc(v)}</option>`).join('')}</select></label>
 <div id="mission" hidden></div>`;ed.before(bloc);
 let sujet,indice,dernier='',mode='',inputs=[],projet;
 const select=bloc.querySelector('select'),mission=$('#mission');
 const espace=id=>'atelier7-'+lang+'-'+id;
 const get=id=>{try{return stockage.getItem(espace(id))}catch{return null}};
 const mettre=(id,v)=>{try{stockage.setItem(espace(id),v)}catch{}};
 if(web){
  const donnees=[['HTML','html','<main>\n  <h1>Mes révisions</h1>\n  <button id="b">Commencer</button>\n  <p id="r"></p>\n</main>'],['CSS','css','body { font: 16px system-ui; padding: 16px; }\nh1 { color: #4338ca; }\nbutton { padding: 10px 16px; }'],['JavaScript','js',`document.querySelector('#b').onclick = () => {\n  document.querySelector('#r').textContent = 'Bravo !';\n};`]];
  ed.innerHTML=`<div><div class="ongletsWeb">${donnees.map(([nom,key])=>`<button data-src="${key}">${nom}</button>`).join('')}</div>
  ${donnees.map(([nom,key])=>`<div class="langWeb" data-pane="${key}"><textarea id="code-${key}" aria-label="${nom}" spellcheck="false" autocapitalize="off"></textarea></div>`).join('')}</div>
  <div><button class="p" id="go">Lancer l’aperçu</button><iframe id="vueWeb" title="Aperçu"></iframe><small id="etatProjet"></small></div>`;
  inputs=donnees.map(([nom,key,base])=>{
   const e=$('#code-'+key);e.dataset.syntaxe=key;e.value=get(key)??base;
   symboles(e,'web');e.oninput=()=>{mettre(mode+key,e.value);$('#etatProjet').textContent='Relance l’aperçu pour voir tes modifications.'};
   e.onkeydown=tab=>{if(tab.key==='Tab'){tab.preventDefault();e.setRangeText('  ',e.selectionStart,e.selectionEnd,'end');e.dispatchEvent(new Event('input'))}};
   return e;
  });
  for(const btn of ed.querySelectorAll('[data-src]'))btn.onclick=()=>{
   for(const e of ed.querySelectorAll('[data-src]'))e.classList.toggle('p',e===btn);
   for(const e of ed.querySelectorAll('[data-pane]'))e.hidden=e.dataset.pane!==btn.dataset.src;
  };
  ed.querySelector('[data-src]').click();
  projet=()=>'<style>'+inputs[1].value+'</style>\n'+inputs[0].value+'\n<script>'+inputs[2].value+'</'+'script>';
  $('#go').onclick=()=>{frame(projet(),$('#vueWeb'),true);$('#etatProjet').textContent='Aperçu mis à jour.'};
  $('#go').click();
 }else{
  inputs=[$('#code'),$('#inp')];projet=()=>inputs[0].value;
 }
 const libre=inputs.map(e=>e.value),origine=inputs.map(e=>e.oninput);
 function revenir(){
  mode='';mission.sujet=null;mission.hidden=true;mission.replaceChildren();
  inputs.forEach((e,k)=>{e.value=libre[k];e.oninput=origine[k];e.dispatchEvent(new Event('input'))});
  if(web)$('#go').click();
 }
 function suivant(){
  if(!select.value)return revenir();
  if(!mode)inputs.forEach((e,i)=>libre[i]=e.value);
  indice=+select.value;
  const banque=draw(indice);
  sujet=banque.find(x=>x.t!==dernier)||banque[0];dernier=sujet.t;
  const x=sujet;mode='defi-'+indice+'-';
  mission.sujet=x;mission.essai=projet;mission.hidden=false;
  mission.innerHTML=`<h3>${esc(x.t)}</h3><p>${esc(x.d)}</p>
   ${x.c?`<p>Exemple · ${esc(x.c[0][0])} → <b>${esc(x.c[0][1])}</b></p>`:''}
   ${aideExercice(x,lang,indice)}
   <div class="liensFiche"><button id="essayerDefi" class="p">Tester mon code</button><button id="autreDefi">Exercice suivant</button>
   <button id="finDefi">Revenir au brouillon</button></div><pre id="rapport" role="status" hidden></pre>
   <details class="solution"><summary>Solution commentée</summary>${reponseModele(x,lang)}</details>`;
  inputs.forEach((e,k)=>{
   e.oninput=null;
   e.value=web?'':k===1?(x.c?.[0][0]||'').split(' ').join('\n'):lang==='algo'?'Algorithme Essai\nVariables\n\nDébut\n\nFin':linux&&indice?'#!/bin/bash\n':'';
   e.dispatchEvent(new Event('input'));
  });
  if(web){ed.querySelector('[data-src]').click();$('#go').click()}
  $('#finDefi').onclick=()=>{select.value='';revenir()};
  $('#autreDefi').onclick=suivant;
  $('#essayerDefi').onclick=async e=>{
   const btn=e.currentTarget,etat=$('#rapport'),val=projet();btn.disabled=true;etat.hidden=false;etat.textContent='Vérification en cours…';
   try{
    let ok=false;
    if(x.c){
     let n=0;
     for(const [test,reponse] of x.c){
      const res=await(lang==='py'?python_run(val,test.split(' ')):run(val,test));
      if(!same(res,reponse)){etat.textContent=`Entrées · ${test}\nRésultat · ${res||'aucune sortie'}\nAttendu · ${reponse}`;return}
      n++;
     }
     ok=true;etat.textContent='Bravo ! '+n+' tests réussis.';
    }else if(x.need){
     const tests=await grade(x,val);
     ok=tests.every(([,passe])=>passe);
     etat.textContent=tests.map(([txt,oui])=>(oui?'✓ ':'À revoir · ')+txt).join('\n');
    }else{
     ok=new RegExp('^(?:'+x.rx+')$').test(val.trim().replace(/\s+/g,' '));
     etat.textContent=ok?'Bonne réponse !':'Vérifie la commande et ses arguments.';
    }
    if(ok&&etat.isConnected)window.mina?.('bravo');
   }catch(err){etat.textContent=err.message}finally{btn.disabled=false}
  };
 }
 select.onchange=suivant;
 $('#aideCode').onclick=()=>ouvrirTuteur(lang,mode?indice:0);
}
