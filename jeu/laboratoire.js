// Les postes partagent leurs textures. Le défi s'ouvre dans le même dialogue
// que sur les autres ordinateurs, avec le thème Cybersécurité présélectionné.
function postesCyber({boite,panneau,texture,cible,pc}){
 const ecran=texture(768,448,(c,w,h)=>{
  const fond=c.createLinearGradient(0,0,w,h);
  fond.addColorStop(0,'#083447');fond.addColorStop(1,'#05202d');
  c.fillStyle=fond;c.fillRect(0,0,w,h);
  c.fillStyle='#77ffdc';c.font='bold 27px monospace';c.fillText('02   /   SÉCURITÉ',48,65);
  c.font='bold 74px system-ui';c.fillStyle='white';c.fillText('Défi cyber',43,193);
  c.font='29px monospace';c.fillStyle='#accee5';c.fillText('Protection des comptes',48,256);
  c.fillStyle='#80ffdf';c.fillRect(48,311,300,79);
  c.fillStyle='#073345';c.font='bold 35px system-ui';c.fillText('Démarrer  →',79,362);
  c.translate(593,195);c.lineWidth=11;c.strokeStyle='#76e7da';
  c.beginPath();c.moveTo(0,-105);c.lineTo(90,-72);c.bezierCurveTo(91,36,67,75,0,115);
  c.bezierCurveTo(-67,75,-91,36,-90,-72);c.closePath();c.stroke();
  c.strokeStyle='#ffce65';c.beginPath();c.moveTo(-44,-4);c.lineTo(-9,30);c.lineTo(48,-35);c.stroke();
 });
 const ports=texture(768,108,(c,w,h)=>{
  c.fillStyle='#16253a';c.fillRect(0,0,w,h);
  for(let j=0;j<8;j++){
   const x=22+72*j;
   c.fillStyle='#748392';c.fillRect(x,34,57,50);
   c.fillStyle='#020915';c.fillRect(x+5,39,47,39);
   c.fillStyle=j%3===0?'#ffbc55':'#67ffdb';c.fillRect(x,13,18,8);
   for(let i=0;i<6;i++)c.fillRect(x+8+i*7,41,2,9);
  }
  c.fillStyle='#88ffe4';c.font='bold 41px monospace';c.fillText('LAN',642,67);
 });
 return (x,z)=>{
  const alu=pc?.alu||'#657386',fonce=pc?.noir||'#142234';
  const X=x-.63;
  boite(X,1,z,.46,.044,.32,alu);boite(X,1.26,z,.106,.52,.075,alu);
  boite(X,1.55,z,1.18,.722,.058,fonce);
  panneau(X,1.56,z+.031,1.134,.662,ecran);
  boite(X,1.214,z+.032,.086,.006,.004,'!#7dffcf');
  boite(X,1.001,z+.389,.72,.045,.199,fonce);
  if(pc)for(let i=0;i<4;i++)boite(X,1.026,z+.32+i*.045,.68,.005,.028,alu);
  const Y=x+.776;
  for(let i=0;i<3;i++){
   const y=1.066+i*.17;
   boite(Y,y,z,.988,.155,.56,fonce);
   panneau(Y,y,z+.281,.95,.132,ports);
  }
  for(const s of [-1,1])boite(Y+s*.398,1.69,z-.228,.029,.45,.029,fonce);
  cible(X,1.50,z,1.25,.94,.39,'cyber');
  cible(Y,1.27,z,.99,.6,.59,'cyber');
 };
}
