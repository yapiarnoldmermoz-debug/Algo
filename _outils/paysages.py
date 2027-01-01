"""Générer les 17 horizons fixes et transparents de la galerie avec Python 3."""
from pathlib import Path
from random import Random

sortie=Path(__file__).resolve().parents[1]/'decors'/'series'
sortie.mkdir(exist_ok=True)
noms=['Les portes du couchant','Tokyo sous les étoiles','La vallée des cascades','Le sanctuaire des glycines',
      'La cité des remparts','Le passage de cristal','Le stade de nuit','Les gratte-ciel','Les hauts-fourneaux',
      'Les météores','Le ciel insolite','Les collines du voyage','Les flèches de la tour','La mer des îles',
      'La ville écarlate','Les rues du marché','Le pont des lumières']
for n,nom in enumerate(noms):
    hasard=Random(700+n)
    tirage=hasard.randint
    nuit='#101433'
    ciel='#fff6c3'
    encre=['#41192e','#191346','#0d3039','#361335','#0e2551','#1a1646','#08154c','#073348',
           '#361921','#211538','#301446','#063444','#24163d','#0a335a','#330e2a','#123437','#2e152d'][n]
    lignes=['<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620" preserveAspectRatio="none">',
            '<title>'+nom+'</title>',f'''<defs>
 <linearGradient id="v" x2="0" y2="1"><stop stop-color="{encre}" stop-opacity=".32"/><stop offset="1" stop-color="{nuit}"/></linearGradient>
 <pattern id="fen" width="19" height="27" patternUnits="userSpaceOnUse"><path fill="#ffd685" opacity=".6" d="M2 2h7v3H2zM3 15h3v6H3zM12 12h5v2h-5z"/></pattern>
 <path id="sapin" d="M0 0V-15L-24 -9L-9 -38L-18 -32L-6 -63L-12 -59L0 -108L12 -59L6 -63L18 -32L9 -38L24 -9L3 -15V0Z"/>
 <path id="tour" d="M-28 0V-181H-36L-9 -244L0 -321L9 -244L36 -181H28V0ZM-19 -149V-112H-11V-149ZM4 -149V-112H11V-149Z" fill-rule="evenodd"/>
 <path id="etoile" d="M0 -10L2 -2L9 0L2 2L0 10L-2 2L-9 0L-2 -2Z"/>
 <path id="toit" d="M-74 -18Q-41 -16 0 -49Q41 -16 74 -18L54 -6H39V19H-39V-6H-54Z"/>
</defs>''']
    ajouter=lignes.append
    def forme(d,c=encre,o=1):
        ajouter(f'<path fill="{c}" opacity="{o}" d="{d}"/>')
    def motif(k,x,y,e=1,c=encre):
        ajouter(f'<use href="#{k}" transform="translate({x} {y}) scale({e})" fill="{c}"/>')
    for _ in range(26):
        x,y=tirage(0,900),tirage(3,315)
        ajouter(f'<circle cx="{x}" cy="{y}" r="{tirage(1,3)}" fill="#fff7d9" opacity=".65"/>')
    for _ in range(5):
        motif('etoile',tirage(10,890),tirage(0,280),tirage(3,10)/10,ciel)
    for _ in range(6):
        x,y=tirage(-190,800),tirage(94,300)
        forme(f'M{x} {y}l218 -22l-71 16l142 -5l-230 26l78 -17Z','#fff4e3',.26)
    def montagnes(y,haut,c,o):
        x=-20;chaine=f'M-30 620'
        while x<1080:
            chaine+=f'L{x} {tirage(y-haut,y+15)}'
            x+=tirage(36,125)
        forme(chaine+'V620Z',c,o)
    def ville(y,haut,c,o):
        x=-16
        ajouter(f'<g opacity="{o}">')
        while x<920:
            l=tirage(25,76)
            h=tirage(y-haut,y)
            forme(f'M{x} 620V{h}h{l//3}v-11h8v-18h2v18h8v11H{x+l}V620Z',c)
            forme(f'M{x+4} {h+7}h{l-8}V611H{x+4}Z','url(#fen)',.65)
            x+=l+tirage(0,7)
        ajouter('</g>')
    if n in (1,7,8,9,10,14,15,16):
        ville(372,163,encre,.48)
        ville(505,218,encre,.87)
        if n in (1,14):
            x=122 if n==1 else 757
            ajouter(f'<g transform="translate({x} 442)" stroke="{encre}" stroke-width="8" fill="none"><path d="M-80 0Q-8 -113 0 -356Q8 -113 80 0M-40 -167H40M-27 -223H27M-53 -61L25 -132H-25L53 -61M0 -356V-407"/><circle cy="-403" r="6" fill="#ff4a6a" stroke="none"/></g>')
        elif n==10:
            ajouter('<g transform="translate(146 161) rotate(-13)"><path fill="#aff" opacity=".25" d="M-33 0L-174 376H184L33 0Z"/><ellipse rx="64" ry="47" fill="#8afff2"/><ellipse rx="113" ry="21" fill="#211740" stroke="#ffec85" stroke-width="6"/></g>')
        elif n==16:
            ajouter(f'<path d="M0 282Q109 278 161 160Q390 470 800 201L913 260M161 116V520M800 149V520M0 371H900" stroke="{encre}" fill="none" stroke-width="19"/><path d="M0 365H900" stroke="#ffcf55" stroke-width="7" stroke-dasharray="6 14"/>')
        elif n==8:
            for x in (39,84,742,820):
                forme(f'M{x} 484l5 -291h24l6 291Z')
                forme(f'M{x+6} 210h23v11h-23Z','#ff7144')
        elif n==15:
            for x in (100,221,674,837):
                forme(f'M{x} 460V174h-42v7h36v279Z')
                ajouter(f'<ellipse cx="{x-35}" cy="212" rx="21" ry="32" fill="#ffa455" stroke="#da4127" stroke-width="4"/>')
        else:
            for x in (55,179,757,903):
                forme(f'M{x} 30l-88 183l73 -95l26 -35Z',ciel,.81)
    elif n==13:
        montagnes(329,48,encre,.56)
        forme('M0 327H900V620H0Z',encre,.49)
        for _ in range(50):
            forme(f'M{tirage(-50,900)} {tirage(332,516)}l{tirage(34,130)} -6l-39 9Z',ciel,.54)
        for x,y,e in [(177,367,1),(762,331,.56)]:
            ajouter(f'<g transform="translate({x} {y}) scale({e})">')
            forme('M-121 -30L108 -19L75 8H-68ZM-6 -34V-245L3 -242L5 -24ZM-14 -220Q-113 -123 -102 -55L-14 -41ZM15 -183L105 -42L16 -56Z')
            forme('M-21 -203Q-93 -119 -95 -62L-20 -48ZM22 -159L87 -53L23 -61Z',ciel)
            forme('M0 -241L65 -222L0 -212Z','#ff5942')
            ajouter('</g>')
        forme('M0 423Q75 326 179 427L224 477Q84 410 40 459Q117 430 214 554L342 570H0ZM900 363Q805 314 698 396Q743 367 807 398Q734 391 686 479L900 553Z')
    elif n==6:
        forme('M0 211Q450 502 900 211V620H0Z')
        for y in (284,337,398):
            ajouter(f'<path stroke="#83dbff" stroke-width="6" fill="none" stroke-dasharray="7 12" d="M0 {y}q450 227 900 0"/>')
        for x in (49,715):
            forme(f'M{x} 97h142v83H{x}zM{x+66} 176h12v226h-12Z')
            forme(f'M{x+8} 105h126v68h-126Z','#f1ffff')
    else:
        montagnes(345,156,encre,.41)
        montagnes(409,121,encre,.67)
        if n in (0,3,4):
            for x,y,t in [(147,198,1.18),(748,300,.87),(843,349,.55)]:
                for j in range(4):
                    motif('toit',x,y+int(48*j*t),round(t*(1+.14*j),2))
                forme(f'M{x-3} {y-81}h6v320h-6Z')
            forme('M617 195Q731 226 886 195L863 224H636ZM631 246H873V259H631ZM674 215H691L686 463H665ZM816 215H831L839 463H822Z')
            if n==3:
                for i in range(26):
                    ajouter(f'<ellipse cx="{tirage(720,900)}" cy="{tirage(-20,79)}" rx="17" ry="53" fill="#e797ed" opacity=".68"/>')
        elif n==5:
            for x in range(0,900,72):
                y=tirage(106,362)
                forme(f'M{x} {y}l56 92l14 288h-83Z')
                forme(f'M{x} {y}l56 92l14 288Z','#8ef8ff',.59)
        else:
            if n in (11,12):
                for x in (56,152,222,716,800,890):
                    motif('tour',x,425,tirage(54,107)/100)
                forme('M20 413V312H236V413ZM650 423V302H900V423Z')
            else:
                forme('M65 303L120 314L167 517L77 494ZM755 342L834 332L782 513L673 538Z','#88eedd',.81)
            for x in range(0,900,29):
                motif('sapin',x,tirage(430,497),tirage(6,18)/10)
        montagnes(490,87,encre,.98)
        for x in (28,58,849,883):
            motif('sapin',x,529,tirage(12,27)/10)
    forme('M0 431Q289 536 498 457T900 431V620H0Z','url(#v)')
    forme('M0 495Q324 589 668 558L900 478V620H0Z',nuit,.68)
    ajouter('</svg>')
    (sortie/f'{n}.svg').write_text('\n'.join(lignes)+'\n',encoding='utf8')
