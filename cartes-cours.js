function cartesChapitre(c,i){
 const [q,r,q2,r2]=rappelsCartes[c][i],d=DETAIL[c][i],cas=casConcrets[c][i];
 const besoin=['algo4','algo5','py5','lx1','web0','ia2','hyg3','proba1','proba2','proba3','alg2','alg3'].includes(c+i);
 return [[q,r],[q2,r2],[(besoin?d[1]+'\n\n':'')+d[4],d[5]],[cas[1]+'\n\n'+cas[2],cas[3][0]+'\n\n'+cas[4]]]
 .map(([q,r],j)=>({q,r,id:i+'-'+j,source:chapitres[c][i]}));
}
function cartesDuCours(c,i){
 const toutes=i===undefined;
 const liste=toutes?BOOK[c].flatMap((_,j)=>cartesChapitre(c,j)):cartesChapitre(c,i);
 reviserCartes(toutes?matieres[c]:chapitres[c][i],liste,'cours/'+c);
}
