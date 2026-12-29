const EXAMENS=[["Lun. 4 janv.",[["08h00 – 12h00","Algorithmique fondamentale","PC"],["13h00 – 15h00","Anglais, communication, méthodologie",""],["15h00 – 17h00","Intelligence artificielle",""]]],["Mer. 6 janv.",[["08h00 – 12h00","Programmation Python et bonnes pratiques","PC"],["14h00 – 16h00","Logique, ensembles et probabilités",""]]],["Ven. 8 janv.",[["09h00 – 11h00","Analyse et algèbre linéaire",""],["13h00 – 17h00","Introduction aux systèmes Linux","PC"]]]];
const jourISO=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function calendrierAlgo(zone){
 const now=new Date(),auj=jourISO(now),locale=optionsAlgo.interface==='en'?'en-GB':'fr-FR';
 let date=now;
 const evenements={};
 EXAMENS.forEach(([,l],i)=>evenements['2027-01-0'+(4+2*i)]=l.map(([h,m,p])=>({h,m,d:'Examen · Salle Ki-Zerbo · L1 Info A'+(p?' · PC obligatoire':'')+' · Arrive 15 min avant',exam:true})));
 try{
  for(const e of JSON.parse(stockage.getItem('plan7'))?.lignes||[])(evenements[e.j]||=[]).push(e);
 }catch{}
 zone.className='calendrier7';
 zone.innerHTML=`<div class="hautCal"><button aria-label="Mois précédent">‹</button><strong></strong><button aria-label="Mois suivant">›</button></div>
 <div class="cal-corps"><div><div class="grilleCal"></div><div class="legende"><span>● Révisions</span><span>● Examens</span></div></div>
 <div class="jourCal" aria-live="polite"></div></div>
 <div class="liensCal"><button>Aujourd’hui</button><button>Examens · janv. 2027</button><a href="profil.html#planning">Planning →</a></div>`;
 const jours=zone.querySelector('.grilleCal'),fiche=zone.querySelector('.jourCal');
 // Un seul minuteur par calendrier, recalculé depuis l’heure absolue après chaque mise en veille.
 const rdv=Object.entries(evenements).flatMap(([jour,items])=>items.filter(e=>!e.ok).map(e=>{
  const debut=e.h.match(/(\d{1,2})[h:](\d{2})/);
  if(!debut)return null;
  const heure=debut[1].padStart(2,'0')+':'+debut[2];
  return {...e,jour,heure,a:Date.parse(jour+'T'+heure+':00'+(e.exam?'Z':''))};
 })).filter(Boolean).sort((a,b)=>a.a-b.a);
 const chrono=document.createElement('section'),en=locale==='en-GB';
 chrono.className='temps8';
 chrono.innerHTML=`<div><label>${en?'Countdown':'Compte à rebours'}<select aria-label="${en?'Event':'Échéance'}"></select></label><span></span></div><div class="compteurs" role="timer">${(en?['Days','Hours','Minutes','Seconds']:['Jours','Heures','Minutes','Secondes']).map(n=>'<div><b>00</b>'+n+'</div>').join('')}</div>`;
 zone.prepend(chrono);
 const sel=chrono.querySelector('select'),texte=chrono.querySelector('span'),compteurs=chrono.querySelectorAll('b');
 const liste=rdv.filter(r=>r.a>Date.now());
 sel.add(new Option(en?'Next event':'Prochaine échéance',''));
 liste.forEach((r,i)=>sel.add(new Option((r.exam?(en?'Exam · ':'Examen · '):'')+r.m+' · '+r.jour.split('-').reverse().slice(0,2).join('/')+' '+r.heure,i)));
 let precedent;
 function actualiser(){
  const maintenant=Date.now(),e=sel.value===''?liste.find(r=>r.a>maintenant):liste[sel.value];
  const reste=e?Math.max(0,Math.ceil((e.a-maintenant)/1000)):0;
  const titre=e?[(e.exam?(en?'Exam · ':'Examen · '):'')+e.m,new Date(e.jour+'T12:00:00').toLocaleDateString(locale,{day:'numeric',month:'short',year:'numeric'}),e.heure+(e.exam?' (Abidjan)':'')].join(' · ')+(reste?'':en?' · Started':' · Échéance atteinte'):en?'No upcoming event. Add a study session.':'Aucune échéance à venir. Ajoute une séance dans Planning.';
  if(precedent!==titre){texte.textContent=titre;precedent=titre}
  ;[86400,3600,60,1].forEach((n,i)=>{
   const v=String(Math.floor(reste/n)%(i===0?Infinity:i===1?24:60)).padStart(2,'0');
   if(compteurs[i].textContent!==v)compteurs[i].textContent=v;
  });
 }
 sel.onchange=actualiser;actualiser();
 clearInterval(zone.minuteur);
 const minuteur=zone.minuteur=setInterval(()=>{
  if(!chrono.isConnected){clearInterval(minuteur);return}
  if(!document.hidden)actualiser();
 },1000);
 function rendre(){
  const year=date.getFullYear(),mois=date.getMonth(),actif=jourISO(date);
  zone.querySelector('.hautCal strong').textContent=date.toLocaleDateString(locale,{month:'long',year:'numeric'});
  jours.replaceChildren();fiche.replaceChildren();
  for(const j of (locale==='fr-FR'?'L M M J V S D':'M T W T F S S').split(' ')){
   const b=document.createElement('small');b.textContent=j;jours.append(b);
  }
  for(let n=0;n<(new Date(year,mois,1).getDay()+6)%7;n++)jours.append(document.createElement('span'));
  for(let n=1;n<=new Date(year,mois+1,0).getDate();n++){
   const t=new Date(year,mois,n),cle=jourISO(t),b=document.createElement('button');
   b.type='button';b.textContent=n;b.setAttribute('aria-label',t.toLocaleDateString(locale,{dateStyle:'full'}));
   b.setAttribute('aria-pressed',String(cle===actif));if(cle===auj)b.setAttribute('aria-current','date');
   if(evenements[cle])b.className=evenements[cle].some(e=>e.exam)?'exam':'revision';
   b.onclick=()=>{date=t;rendre();jours.querySelector('[aria-pressed=true]').focus({preventScroll:true})};jours.append(b);
  }
  const titre=document.createElement('strong');titre.textContent=date.toLocaleDateString(locale,{weekday:'long',day:'numeric',month:'long'});fiche.append(titre);
  for(const e of evenements[actif]||[]){
   const ligne=document.createElement('div');ligne.className='rendezVous'+(e.exam?' examen':'');
   for(const [tag,txt] of [['small',e.h],['b',e.m],['span',e.d+(e.ok?' ✓':'')]]){
    const n=document.createElement(tag);n.textContent=txt;ligne.append(n);
   }
   fiche.append(ligne);
  }
  if(!evenements[actif]){
   const p=document.createElement('p');p.textContent='Aucune séance ce jour. Crée ton programme dans Planning.';fiche.append(p);
   const prochain=Object.keys(evenements).sort().find(j=>j>actif);
   if(prochain){
    const b=document.createElement('button');b.textContent='Prochaine séance →';b.onclick=()=>{date=new Date(prochain+'T12:00:00');rendre()};fiche.append(b);
   }
  }
 }
 const [avant,apres,actuel,exams]=zone.querySelectorAll('button');
 avant.onclick=()=>{date=new Date(date.getFullYear(),date.getMonth()-1,1);rendre()};
 apres.onclick=()=>{date=new Date(date.getFullYear(),date.getMonth()+1,1);rendre()};
 actuel.onclick=()=>{date=new Date();rendre()};exams.onclick=()=>{date=new Date(2027,0,4);rendre()};
 rendre();
}
