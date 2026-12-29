// Deux écritures par instruction. Les étapes sont calculées à partir des entrées,
// sans exécuter de texte provenant de l’utilisateur dans la page.
function visualiserAlgorithmes(initial=2){
 const fen=document.createElement('dialog');fen.id='visualiseur';fen.setAttribute('aria-labelledby','titreVisu');
 fen.innerHTML=`<header><h2 id="titreVisu">Visualiseur d’algorithmes</h2><button aria-label="Fermer">×</button></header>
 <div class="corpsVisu"><form><label>Exemple du cours<select id="modeVisu"></select></label>
 <label><span id="lEntrees"></span><input id="entreesVisu" maxlength="75"></label><button>Recalculer</button></form>
 <p role="alert"></p><div class="titresVisu"><b>Pseudocode</b><b>Python</b></div><div id="lignesVisu"></div>
 <div id="commandesVisu"><button id="precedent">Précédent</button><button id="lecture">Lecture</button><button id="suivant">Suivant</button>
 <select aria-label="Vitesse de lecture"><option value="1800">Lent</option><option value="1100" selected>Normal</option><option value="520">Rapide</option></select></div>
 <div class="etatVisu" aria-live="polite"><small></small><p></p><div id="variables"></div><div>Sortie <output id="sortieVisu"></output></div></div>
 <small>Les numéros alignent les deux écritures d’une instruction. Modifie les entrées pour comparer les résultats.</small></div>`;
 document.body.append(fen);
 const el=s=>fen.querySelector(s),mode=el('#modeVisu'),saisie=el('#entreesVisu'),liste=el('#lignesVisu');
 const exemples=[
  ['Échanger deux valeurs','Deux entiers','4 9'],
  ['Conditions et mentions','Note sur 20','12'],
  ['Somme avec une boucle','Dernier entier (1 à 25)','4'],
  ['Maximum d’un tableau','1 à 10 entiers','3 9 2 8 1'],
  ['Factorielle récursive','Entier de 0 à 10','4'],
  ['Recherche dichotomique','Nombre à chercher','14']
 ];
 exemples.forEach(([titre],i)=>mode.add(new Option(titre,i)));
 mode.value=exemples[initial]?String(initial):'2';
 let minuterie,etapes=[],index=0;
 function pause(){clearInterval(minuterie);minuterie=null;el('#lecture').textContent='Lecture'}
 function tracer(){
  pause();el('[role=alert]').textContent='';
  const k=+mode.value,entrees=saisie.value.trim().split(/[\s,;]+/),v=entrees.map(Number);
  if(entrees.some(x=>! /^-?\d{1,6}$/.test(x))||v.length<1||v.length>(k===3?10:k===0?2:1)||k===0&&v.length!==2||k===1&&(v[0]<0||v[0]>20)||k===2&&(v[0]<1||v[0]>25)||k===4&&(v[0]<0||v[0]>10)){
   el('[role=alert]').textContent='Vérifie les entrées. Sépare les entiers par un espace et respecte les limites indiquées.';return;
  }
  liste.replaceChildren();etapes=[];index=0;
  const vars={};let sortie='—';
  const ligne=(a,b)=>{
   const row=document.createElement('div');row.className='ligneVisu';
   for(const [lang,code] of [['algo',a],['py',b]]){
    const colonne=document.createElement('code');
    const numero=document.createElement('small');numero.textContent=liste.children.length+1;colonne.append(numero);
    if(window.colorerLigne)colorerLigne(colonne,code,lang);else{const s=document.createElement('span');s.textContent=code;colonne.append(s)}
    row.append(colonne);
   }
   liste.append(row);return liste.children.length-1;
  };
  const pas=(l,explication,modifs={},affichage)=>{
   Object.assign(vars,modifs);if(affichage!==undefined)sortie=String(affichage);
   etapes.push({l,explication,variables:{...vars},sortie});
  };
  const ecrire=(l,valeur)=>pas(l,'La sortie affiche '+valeur+'.',{},valeur);
  const [a,b]=v;
  if(k===0){
   pas(ligne('Lire(a, b)','a, b = map(int, input().split())'),'On lit les deux valeurs.',{a,b});
   pas(ligne('t ← a','t = a'),'On garde une copie de '+a+' avant de remplacer a.',{t:a});
   pas(ligne('a ← b','a = b'),'On copie b dans a. La variable t conserve la valeur de départ.',{a:b});
   pas(ligne('b ← t','b = t'),'On restaure la valeur de départ de a dans b.',{b:a});
   ecrire(ligne('Écrire(a, " ", b)','print(a, b)'),b+' '+a);
  }else if(k===1){
   pas(ligne('Lire(n)','n = int(input())'),'On lit la note.',{n:a});
   const test=ligne('Si n ≥ 16 Alors','if n >= 16:'),tb=ligne('  Écrire("très bien")','    print("très bien")'),test2=ligne('SinonSi n ≥ 10 Alors','elif n >= 10:'),ad=ligne('  Écrire("admis")','    print("admis")'),sinon=ligne('Sinon','else:'),aj=ligne('  Écrire("ajourné")','    print("ajourné")');
   ligne('FinSi','');
   pas(test,a+' ≥ 16 est '+(a>=16?'vrai. Les autres branches seront ignorées.':'faux. On teste le seuil suivant.'));
   if(a>=16)ecrire(tb,'très bien');
   else{
    pas(test2,a+' ≥ 10 est '+(a>=10?'vrai.':'faux.'));
    if(a>=10)ecrire(ad,'admis');else{pas(sinon,'Aucun des tests ne réussit. On passe au dernier cas.');ecrire(aj,'ajourné')}
   }
  }else if(k===2){
   pas(ligne('Lire(n)','n = int(input())'),'On additionnera les entiers de 1 à '+a+'.',{n:a});
   pas(ligne('s ← 0','s = 0'),'La somme commence à zéro.',{s:0});
   const pour=ligne('Pour i de 1 à n Faire','for i in range(1, n+1):'),ajout=ligne('  s ← s + i','    s = s + i');ligne('FinPour','');
   for(let i=1;i<=a;i++){
    pas(pour,'Tour '+i+' sur '+a+'. La borne n + 1 de range est exclue.',{i});
    pas(ajout,vars.s+' + '+i+' donne '+(vars.s+i)+'. On remplace la somme précédente.',{s:vars.s+i});
   }
   pas(pour,'Tous les entiers ont été utilisés. La boucle se termine.');
   ecrire(ligne('Écrire(s)','print(s)'),vars.s);
  }else if(k===3){
   pas(ligne('Lire le tableau t','t = list(map(int, input().split()))'),'Le cours numérote les cases à partir de 1. Python commence à 0.',{t:'['+v.join(', ')+']'});
   pas(ligne('m ← t[1]','m = t[0]'),'On part du premier élément, même si toutes les valeurs sont négatives.',{m:a});
   const pour=ligne('Pour i de 2 à taille(t)','for i in range(2, len(t)+1):'),test=ligne('  Si t[i] > m Alors','    if t[i-1] > m:'),garde=ligne('    m ← t[i]','        m = t[i-1]');ligne('  FinSi','');ligne('FinPour','');
   for(let i=2;i<=v.length;i++){
    const x=v[i-1];pas(pour,'On avance à la case '+i+', d’indice '+(i-1)+' en Python.',{i});
    pas(test,x+' > '+vars.m+' est '+(x>vars.m?'vrai.':'faux. On conserve le maximum.'));
    if(x>vars.m)pas(garde,'Le maximum provisoire devient '+x+'.',{m:x});
   }
   pas(pour,'Il ne reste plus de case à comparer.');ecrire(ligne('Écrire(m)','print(m)'),vars.m);
  }else if(k===4){
   const def=ligne('Fonction fact(n)','def fact(n):'),test=ligne('  Si n = 0 Alors','    if n == 0:'),un=ligne('    Retourner 1','        return 1'),suite=ligne('  Retourner n × fact(n−1)','    return n * fact(n-1)');
   ligne('FinFonction','');const fin=ligne('Écrire(fact('+a+'))','print(fact('+a+'))');
   pas(def,'On définit la fonction. Son corps sera exécuté à chaque appel.');pas(fin,'On demande la factorielle de '+a+'.');
   function fact(n){
    pas(def,'Nouvel appel de fact('+n+').',{n,profondeur:a-n+1});
    pas(test,n===0?'Le cas de base est atteint.':'n n’est pas nul.');
    if(n===0){pas(un,'La factorielle de 0 vaut 1.',{retour:1});return 1}
    pas(suite,'On attend le résultat de fact('+(n-1)+').');
    const r=fact(n-1);pas(suite,'On reprend le calcul. '+n+' × '+r+' = '+n*r+'.',{n,profondeur:a-n+1,retour:n*r});return n*r;
   }
   const r=fact(a);pas(fin,'Tous les appels sont terminés. Résultat final '+r+'.',{profondeur:0,n:'—'},r);
  }else{
   const t=[2,5,8,11,14,19];
   pas(ligne('t ← [2, 5, 8, 11, 14, 19]','t = [2, 5, 8, 11, 14, 19]'),'La recherche exige une liste triée.',{t:t.join(' ')});
   pas(ligne('Lire(x)','x = int(input())'),'On cherche '+a+'.',{x:a});
   pas(ligne('g, d, p ← 1, 6, 0','g, d, p = 1, 6, 0'),'Les positions vont de 1 à 6. La valeur 0 signale une absence.',{g:1,d:6,p:0});
   const tant=ligne('TantQue g ≤ d et p = 0','while g <= d and p == 0:'),milieu=ligne('  m ← (g+d) div 2','    m = (g+d) // 2'),egal=ligne('  Si t[m] = x Alors','    if t[m-1] == x:'),oui=ligne('    p ← m','        p = m'),plus=ligne('  SinonSi t[m] < x','    elif t[m-1] < x:'),gauche=ligne('    g ← m + 1','        g = m + 1'),autre=ligne('  Sinon','    else:'),droite=ligne('    d ← m − 1','        d = m - 1');
   ligne('  FinSi','');ligne('FinTantQue','');
   while(vars.g<=vars.d&&!vars.p){
    pas(tant,'La zone de recherche n’est pas vide et p vaut 0.');
    const m=Math.floor((vars.g+vars.d)/2),x=t[m-1];
    pas(milieu,'Le milieu est la position '+m+', d’indice '+(m-1)+' en Python.',{m});
    pas(egal,x===a?'La valeur cherchée est trouvée.':x+' est différent de '+a+'.');
    if(x===a)pas(oui,'On retient la position '+m+'.',{p:m});
    else{pas(plus,x+' < '+a+' est '+(x<a?'vrai.':'faux.'));
     if(x<a)pas(gauche,'On élimine la moitié gauche et le milieu.',{g:m+1});
     else{pas(autre,'La cible est plus petite.');pas(droite,'On élimine la moitié droite et le milieu.',{d:m-1})}}
   }
   pas(tant,vars.p?'La position est connue.':'La zone est vide. La cible est absente.');ecrire(ligne('Écrire(p)','print(p)'),vars.p);
  }
  afficher();
 }
 function afficher(){
  const e=etapes[index],avant=etapes[index-1]?.variables||{},fin=index===etapes.length-1;
  liste.querySelector('.active')?.classList.remove('active');
  const ligne=liste.children[e.l];ligne.classList.add('active');
  if(ligne.offsetTop<liste.scrollTop||ligne.offsetTop+ligne.offsetHeight>liste.scrollTop+liste.clientHeight)liste.scrollTop=ligne.offsetTop-liste.clientHeight/2;
  el('#precedent').disabled=!index;el('#suivant').disabled=fin;
  el('.etatVisu small').textContent='Étape '+(index+1)+' / '+etapes.length+' · Ligne '+(e.l+1);
  el('.etatVisu p').textContent=e.explication;el('#sortieVisu').textContent=e.sortie;
  const vars=el('#variables');vars.replaceChildren();
  for(const [k,v] of Object.entries(e.variables)){
   const b=document.createElement('b');b.textContent=k+' = '+v;if(avant[k]!==v)b.className='change';vars.append(b);
  }
  if(fin){pause();el('#lecture').textContent='Rejouer'}
 }
 mode.onchange=()=>{el('#lEntrees').textContent=exemples[mode.value][1];saisie.value=exemples[mode.value][2];tracer()};
 el('form').onsubmit=e=>{e.preventDefault();tracer()};
 el('#suivant').onclick=()=>{pause();index++;afficher()};
 el('#precedent').onclick=()=>{pause();index--;afficher()};
 el('#lecture').onclick=()=>{
  if(minuterie){pause();return}
  if(index===etapes.length-1){index=0;afficher()}
  el('#lecture').textContent='Pause';
  minuterie=setInterval(()=>{index++;afficher()},+el('#commandesVisu select').value);
 };
 el('#commandesVisu select').onchange=pause;
 el('header button').onclick=()=>fen.close();fen.onclose=()=>{pause();fen.remove()};
 fen.showModal();mode.onchange();
}
