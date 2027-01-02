// Répertoire strictement local. Le catalogue et les empreintes sont produits par assembler.py.
const prefix='algo-entrainement-';
const version=prefix+'v42';
// APPAREIL
// Indépendant de la largeur de la fenêtre du PC et de la rotation du téléphone.
// Le même test d'agent est inclus dans le service worker par l'assembleur.
const telephoneAlgo=(()=>{
 if(typeof window==='undefined'&&new URL(self.location.href).searchParams.get('telephone')==='1')return true;
 const ua=navigator.userAgent||'';
 if(/iPad|Tablet|PlayBook|Silk\//i.test(ua))return false;
 if(navigator.userAgentData?.mobile||/iPhone|iPod|Windows Phone|Android.+Mobile|Opera Mini|IEMobile|Mobi\b/i.test(ua))return true;
 return typeof window!=='undefined'&&matchMedia('(pointer: coarse)').matches&&
   Math.min(screen.width,screen.height)>0&&Math.min(screen.width,screen.height)<600;
})();
if(telephoneAlgo&&typeof document!=='undefined')document.documentElement.classList.add('sur-telephone');
// FIN APPAREIL
const root=self.registration.scope;
const url=path=>new URL(path,root).href;
const groupes={"base":["fonds-fomesoutra.js?v=19","index.html","bac.html","profil.html","commun.css","devoirs.html","bibliotheque.html","cours-thermodynamique.html","cours-espaces-vectoriels.html","cours-raisonnements.html","qcm.js","symboles.js"],"interface":["decors/cosmos.svg","decors/cosmos-motifs.svg","decors/ocean.svg","decors/ocean-motifs.svg","decors/foret.svg","decors/foret-motifs.svg","decors/horizon.svg","decors/horizon-motifs.svg","decors/sakura.svg","decors/sakura-motifs.svg","decors/vent.svg","decors/vent-motifs.svg","decors/series/0.svg","decors/series/1.svg","decors/series/2.svg","decors/series/3.svg","decors/series/4.svg","decors/series/5.svg","decors/series/6.svg","decors/series/7.svg","decors/series/8.svg","decors/series/9.svg","decors/series/10.svg","decors/series/11.svg","decors/series/12.svg","decors/series/13.svg","decors/series/14.svg","decors/series/15.svg","decors/series/16.svg","decors/ayo.svg","decors/ayo-vent.svg","decors/vent-fleurs.svg","decors/itachi-vent.webp?v=30","communaute.html","mina/teo-bonjour.webp","mina/teo-courage.webp","mina/teo-repos.webp","mina/teo-bravo.webp","moteurs/katex.css","moteurs/katex.js","illustration.svg","univers.svg","mina/repos.webp","mina/bonjour.webp","mina/bravo.webp","mina/courage.webp","manifest.json","icon-192.png","icon-512.png"],"code":["moteurs/python.js","moteurs/bash.js"],"lecteur":["pdf.min.mjs","pdf.worker.min.mjs"],"ocr":["ocr/tesseract.min.js","ocr/worker.min.js","ocr/tesseract-core-lstm.wasm.js","ocr/fra.traineddata.gz"],"chercheur":["parcours.html","jeu/defis.js?v=40","jeu/progression.js?v=40","jeu/missions.js?v=41","jeu/moteur.js?v=39","jeu/atelier-pc.js?v=41","jeu/rendu-pc.js?v=41","jeu/campus.js?v=41","jeu/trajets.js?v=39","jeu/laboratoire.js?v=40","jeu/entreprise.js?v=42","jeu/mouvements.js?v=42","jeu/regard.js?v=42","jeu/equipe.js?v=42","jeu/reunion.js?v=42","jeu/experience.js?v=42","jeu/informatique.glb","jeu/labo.glb","jeu/reunion.mp3"],"pdf-algo":["supports/algo.pdf"],"pdf-py":["supports/py.pdf"],"pdf-web":["supports/web.pdf"],"pdf-lx":["supports/lx.pdf"],"pdf-ia":["supports/ia.pdf"],"pdf-hyg":["supports/hyg.pdf"],"pdf-alg":["supports/alg.pdf"],"pdf-proba":["supports/proba.pdf"],"pdf-en":["supports/en.pdf"],"pdf-tp-physique":["supports/tp-physique.pdf"],"pdf-tp-chimie":["supports/tp-chimie.pdf"],"pdf-cinetique":["supports/cinetique.pdf"],"pdf-expression":["supports/expression.pdf"],"pdf-python-lycee":["supports/python-lycee.pdf"],"pdf-python2":["supports/python2.pdf"],"pdf-analyse-1":["supports/analyse-1.pdf"],"pdf-algebre-1":["supports/algebre-1.pdf"]};
const livres={"algo":["Algorithmique",6],"py":["Python",6],"web":["Développement web",3],"lx":["Linux",2],"ia":["IA",4],"hyg":["Hygiène numérique",4],"alg":["Algèbre",4],"proba":["Probabilités",4],"en":["Anglais",7],"tp-physique":["TP de physique",4],"tp-chimie":["TP de chimie",4],"cinetique":["Cinétique et équilibre en solution",4],"expression":["Techniques d’expression",4],"python-lycee":["Python au lycée",216],"python2":["Python au lycée · Tome 2",285],"analyse-1":["Analyse en première année",207],"algebre-1":["Algèbre en première année",246]};
const proprietes={"fonds-fomesoutra.js?v=19":[185860,"29e0e8f0943bf8f2312bdf90152634020bfbf8b393aa933afe0090847959c07a"],"index.html":[906310,"b76cefcafbefcc429aca09fd035af2aec04dfca9cfaac769b853aa2843c92f4e"],"bac.html":[705,"ddde7c645e6f90313d5fc6c0d084d60af3e116269e76c81c02d5cb2d6dddf126"],"profil.html":[328624,"a53edbd2acfa7a6a5eee604f75399b031a5e632c7c96e9c6adb0e3ed0a93547a"],"commun.css":[3952,"8b06e32f4b5b438bbb3cca24271f4fb7d04501aa0b3a321ebc74be8f1a1956e4"],"devoirs.html":[317530,"790eff0a0ec0daf535ee3cb877b43d08d521a41a29d7b555cfae84f88bd70454"],"bibliotheque.html":[480813,"5919e154adbd2a5669affc73495758aa9c4b5208c7372389b49da3556e74a409"],"cours-thermodynamique.html":[311761,"e26c4250a753b5f35ed91b5254d7cde6af532dedad32c4a5c2a8faad5753a134"],"cours-espaces-vectoriels.html":[289912,"929d1739ad91c4b543d24fb4bf10dc78e6c14cc1c200fe689df2537af6729ab8"],"cours-raisonnements.html":[288230,"4206bfa2386c1d919ae392c1d3f8c5f007b5bc7ab9b52f2e86fa5d21fe134ee1"],"qcm.js":[2938,"53df11a4aecc9b2c5881032a8f602735103c181999301c9874cf88e0c02e976f"],"symboles.js":[2945,"1561083a0c9d20d88e1e96ad954e6f5b8719adb0eb30f090bee4026a18a63b85"],"decors/cosmos.svg":[11915,"19f41185eef0b4176c47dc99b64edda441ebba490595c01c8cf1e4676227ec30"],"decors/cosmos-motifs.svg":[1830,"06ba2e111b3122f532fe834d27bd76f5639229a96192223d3d1214b1bc7f5f3d"],"decors/ocean.svg":[18563,"b45e25fc465254b841e8e2aa3382d77422196d7b189ba8ab38c7ce45c95be4d3"],"decors/ocean-motifs.svg":[2137,"2dee3f1932046281890ada91467afe684e2279d320211b1d90634631a95be3fb"],"decors/foret.svg":[18955,"b3dd648e01f216c1749e6325e7d6ce6cf4fd59609258ce59045da5f9afa0e0c5"],"decors/foret-motifs.svg":[1134,"9b8407614b33dba885e52e480c75515806ce0b24ae6987e5c588592fb795ecfa"],"decors/horizon.svg":[4645,"c8010e69574643923dd0280ec3c26706936f1b0e6ae5d6f27dd7aa122327f71e"],"decors/horizon-motifs.svg":[2421,"692b16d0d32f7281301ec2ae1aead922e5c219fb9d6c0eff468fc3c5647dae22"],"decors/sakura.svg":[31410,"8970e25ee59f901bf4ad63fafbf3e9fbc7a4dc5b4938006c6800c187efce1945"],"decors/sakura-motifs.svg":[2311,"60bb80a79789e6e8ed58cf5500bd5d5db2e4ac0ddd5a5ea829f137b4765877a2"],"decors/vent.svg":[2566,"9ef225dda621055c238e95d3b515cf8681189954f5c1fbe3a546896dc4db7986"],"decors/vent-motifs.svg":[422,"ded80c90b8863eb233b763e2b7442ec8e44b46989942cb60caa223e2758c89f6"],"decors/series/0.svg":[5673,"d4dbd3111e061bbe597644969594bd6b997b4acb93275cace5ceef361e93f987"],"decors/series/1.svg":[8797,"540cd032c4f7f474521fef0000be62baa4a83a549c1fb91c5361710e7eaaf5c9"],"decors/series/2.svg":[7035,"cfe5ec850b677d731ab4e548e846cd4a575313916621fa2558ab5921cf941454"],"decors/series/3.svg":[7553,"04343f23bc1fe14426648aa94e827a58ef94b742e6802bf19e85d36939c7ad0f"],"decors/series/4.svg":[5669,"d749810034aa54aac53a271b06cc425eab7d6bc3d2d15c399178389d638047e9"],"decors/series/5.svg":[6100,"4129d87d5f9f07e9244e42ad20356cbb9ce0bf589c2ef9ca2a07e641d51ca782"],"decors/series/6.svg":[4247,"3bb045e4edf7284ee61d53448a4aa686e2c76b5661661580973288179f8b8572"],"decors/series/7.svg":[9422,"6a07d3d9803dd34cf4be199712e427ed0695546bf120b9e5b5481186aafc8d91"],"decors/series/8.svg":[9919,"de96b72de0f8fa54ea09ec1a98d072f4cff909d0442f9f5256468e6e5391208d"],"decors/series/9.svg":[8979,"e85d90f5b5fdc4277b1092dfdfbe6b803d84a964f578bd0c7cf8a99aa3244cb7"],"decors/series/10.svg":[9065,"21aa6dedb347e988ef8116cca2c94973b26a259061bcbbc56556e2ba3c83321e"],"decors/series/11.svg":[7460,"22ab2571b3e46b4538a6fb91fa3aa0b5f74797450ba0388303e1101feca09c49"],"decors/series/12.svg":[7454,"677b233dda32bc5559e30dedb9be905226ba22ede1f5c6c9329a7817c932410c"],"decors/series/13.svg":[7944,"3efac146e82ba078b73e704ad92c1d793f1fd8f4efff73ec0aff1aeee3588d03"],"decors/series/14.svg":[9075,"8b5f48b7f84645b583d7c42edc1ab7f3ec22fea3366377679f4ace7940519bc9"],"decors/series/15.svg":[9923,"bbb585ea6c982be122dc24e3e9b1d587fe54473cadf02c9c58387bcdbb9bbf2b"],"decors/series/16.svg":[9510,"f2d56eb3734f5d62ea5d8494c37b07f1f39e115cc029b684495e0c4e066c5139"],"decors/ayo.svg":[12041,"c15dc34b034b54c1f69af6523f6cec7101227c220e88597d15cb2b4c30652c27"],"decors/ayo-vent.svg":[96409,"752e90936888d4fe5487eac9eed9488c59cdb77b8515b6ab5815ecfd441afe0e"],"decors/vent-fleurs.svg":[1905,"c7942ec72daf4552580466c3c6a277b865297bb1270bd860256facfbf3422a3e"],"decors/itachi-vent.webp?v=30":[48598,"ae9044e11be2829e2e5da4af7a735422fef64fc879062b43ced228eaccc514e8"],"communaute.html":[289877,"68d5973df4e8451f8ab776100ff06847c9d3801c5e27077643621eb033783d33"],"mina/teo-bonjour.webp":[143434,"7a77b562f774d050947d4746020802ea0b87b423ca1744e31ef1a4f52ea5d639"],"mina/teo-courage.webp":[148656,"0688a0efac7f1293b97fdbf5da82bbf5ee9b2a313c079ffaf6420780fe464d6c"],"mina/teo-repos.webp":[9378,"6f117aea18e230ebb2e7ee11cb628fc64efc1105ad0cf03344b8e170dde81e49"],"mina/teo-bravo.webp":[323450,"9b400b4351e3656547739b0da1982ab1d2b41911799af0d9b6a161efe9799cc2"],"moteurs/katex.css":[368026,"f04df436b2f593ba0459041e1c6142e912caccb56329b8ab5d8566a7512d7009"],"moteurs/katex.js":[272538,"7163e59e4582c957841d52cedff87f3dec1fe066cc71288a93ba332519f9ee97"],"illustration.svg":[2161,"6490f3191e6863174388155b85813bd57bf599a1951554bef5be5d662285fae3"],"univers.svg":[4652,"5924894ae34aba1dea3fb63305da3ae5c26d1a322b4f7e2fc26dfba84f996be9"],"mina/repos.webp":[10926,"43d72c1266a2d2a38d9a56dab372f1653207648f43df4e395e42c6ef7937c1fa"],"mina/bonjour.webp":[169218,"3228b47df8fd854af5fc11675b5a573e00d201f35bfa81a74428871af539c697"],"mina/bravo.webp":[388286,"3e0e65ae412258ef46865cb016f23c28fb425a21148f97cdd183340516b50294"],"mina/courage.webp":[175648,"596aa877022a131f6bc2df7605add0b7263f02e5e64d0bffc8f6e10267cce58e"],"manifest.json":[1474,"4e1cae689bd2bf2c6808484c805b96967a516112b14c02e0939b01a7fde22ff8"],"icon-192.png":[8543,"ed2aba1c68d362a53a6930ffebac169223ccd8fc6e55030167b1ed07905f52b2"],"icon-512.png":[13712,"9c15ea94314f435b6cc5d8bdb7c4e8ee46a4cf428589fc6dbaee6b3fe78e1e24"],"moteurs/python.js":[998425,"a39032fe527f73805e48a1da8e4e3e0ec66d1c86d941a0bd314570562d1a1ce0"],"moteurs/bash.js":[1281766,"3f7a29748716fac3b36e2f3e3530382a7810f917518e8e12dfbe7e884b047be6"],"pdf.min.mjs":[352645,"27fc2a057a00f92a4334ad06e17dbd7259912954e9fb7f76400bcca5fd190a9c"],"pdf.worker.min.mjs":[1375838,"1baa1844c89c80a5b2797c916e75ab29254be46d8e9cb53cb6364d7aad84be36"],"ocr/tesseract.min.js":[62961,"10fff78484067759c43028a02a72d76d0b90eb17302bb23b58a9ec5410bc928b"],"ocr/worker.min.js":[111162,"38645599043239c0eb6db08a6504a92dcdc292200535f3e9339cd77c4443b842"],"ocr/tesseract-core-lstm.wasm.js":[3954181,"775a35df6f2ae100e02609443e6bd5cafcd07983dd6175454ca4a432a7730687"],"ocr/fra.traineddata.gz":[707406,"d611139672b3752c7097e671e4a1d9209dfd37f2aeb081ef6487fba3351e9255"],"parcours.html":[98955,"366670eb33183c9569ac33119f00fd0226f3a52d8b9c5061ceafada0150d1f78"],"jeu/defis.js?v=40":[12869,"836980149ff94303f8d7f5b1d2d5e70c8c4cd0c73ac06c595519d8468bc71610"],"jeu/progression.js?v=40":[1580,"a0959a6e92b6a0410cf5324d4780fd93733e3f5c659d19284aa95ecbfae35e3b"],"jeu/missions.js?v=41":[6673,"9dfe06fe4aea4f3365f94fe95ddfb901676c506f3b275e93f31e97471eea0f44"],"jeu/moteur.js?v=39":[588862,"401cdf276ed18ea1b77cd15bb5e5cd05526f9072a0eae69e01716f115e63aff9"],"jeu/atelier-pc.js?v=41":[15576,"b6f89aed8da42b24a3b97ff38685c4d38629fd63e83e8cc3d24e815d76e336fe"],"jeu/rendu-pc.js?v=41":[5153,"b6b5364dc99a800953f88b5cb7a57c6e66a0a32da7643a22a3f6e864ec17604b"],"jeu/campus.js?v=41":[7813,"b7e71a4e4b3188cf27e86d2bf4e4a9c51526c02f052e23fe3cdabea6fe5bbaf0"],"jeu/trajets.js?v=39":[1434,"e24696188e59ab996972a6ac57be0fbb64ca6e326c9c68b770fd2cb8529444a3"],"jeu/laboratoire.js?v=40":[2298,"c1bc63bfe17df0cb3669d33ff4a9b1c2c1195f68c267d891a18dc27fc8442aae"],"jeu/entreprise.js?v=42":[15230,"b1a1a24e8ede231b0194670a95ea92838d37e0b4adf7ec3994fe9364023ffb4c"],"jeu/mouvements.js?v=42":[5290,"0f925c0ca6842d66fae811686aea625b140d1fbad78b7b946564ffec90d61a08"],"jeu/regard.js?v=42":[2220,"7f2537e6001671399bf45458a4553e27dea5ef00eb915cfa440a4786ec203a53"],"jeu/equipe.js?v=42":[11685,"ad29950e582ff1f04c8b8a1c5b02465ddd2befea9f2f649572fcef2cea214f2a"],"jeu/reunion.js?v=42":[6144,"79193bdd8e51b0c0125e9aca7ac622cf2f21fad1632b69a4454e3776f7be5306"],"jeu/experience.js?v=42":[41606,"996404059164bb631594bbd28a8d1b1d100f5ad1b7828a1f594efcdd275e08ff"],"jeu/informatique.glb":[75588,"d100493a1097ff7b823680b1896b49b02da15d509dcc0f2cdcbf12826ae5805f"],"jeu/labo.glb":[59260,"b502b09684997deee11aae1aa0d20157aa7510580d30972724676e3336eaed6f"],"jeu/reunion.mp3":[454364,"735b71c2dd114ae4516adf6dab1c04a96988496aaf4f24c8004185fd4d02cdac"],"supports/algo.pdf":[79174,"317909733f2676d55020f69f4b9a4251ce5d272bed8c232f23248ad67a224de0"],"supports/py.pdf":[77250,"86a7dbbb3197dc0e0a8ff231b4efeb13ad91db0735667aa7f78d5d5c15081e5b"],"supports/web.pdf":[70957,"e87718b14f31b9380a490068527fa2d795b1d87c87179fc4d23d832abd491c78"],"supports/lx.pdf":[67809,"1a76a0e3d80b32bafd9fd9309f1344f18a4bb10dadf5d4318747c316de7cba83"],"supports/ia.pdf":[74692,"26ac866209d3bcdb4fd51ce442c38108f957b0c57fd4c6cd9af3ab8d579ec171"],"supports/hyg.pdf":[74567,"2e7f8abfc0559c1c003d07ae5e815ec655d691fdc71b933a9a10f5ab372207ed"],"supports/alg.pdf":[74049,"f01e0bbc80211e9ff26c21b66a7c1dc53830188469efa6fe292523c1dab2f780"],"supports/proba.pdf":[74217,"434ac06589e5d346844e02fd49dec6c10d4c9ae934222d231bc7458c2b749ab9"],"supports/en.pdf":[81417,"6f7525c0e4424fc6b60da632246181e9b3ed7347bcdc4fe6103c096705034a76"],"supports/tp-physique.pdf":[57368,"7294ff7519100280ff67f1f9fbb4959e4c69c4f5f89967bc7dedf0ec19272075"],"supports/tp-chimie.pdf":[57175,"7a68911d3f649a22918a7920a662d445ba1631a63f8318a02cc0e214cf9fad45"],"supports/cinetique.pdf":[57807,"64604bc26d388ba1339e14c0964c9a564aeadf9879ae6bb8fc458ecc70b9a5c0"],"supports/expression.pdf":[57582,"c37e954871ca51f6ceebc99f783e4a5eb6cd3a27c87841bd8f4d1274bf2ebb61"],"supports/python-lycee.pdf":[2956481,"0ec5d26011baaa91f55cb671e48137da24f025224047592b9c77f3fd0a9a418f"],"supports/python2.pdf":[10439239,"76810836bc0125c2ef5e69d65f1e0ccf47a3484f142ddfc081cae0a14638b0ce"],"supports/analyse-1.pdf":[1785802,"84c8f241a89865e737ca42d75982cbd111474f9ee8f8a433a2cd4352fe6943aa"],"supports/algebre-1.pdf":[1371180,"62a570153402d8d326fc65c1cc6117144566453875be110e9b33067c00bf9db0"]};
const fichiersPortraits=new Set('001.png 002.png 003.png 004.png 005.png 006.png 007.png 008.png 009.png 010.png 011.png 012.png 013.png 014.png 015.png 016.png 017.png 018.png 019.png 020.png 021.png 022.png 023.png 024.png 025.png 026.png 027.png 028.png 029.png 030.png 031.png 032.png 033.png 034.png 035.png 036.png 037.webp 038.webp 039.webp 040.webp 041.webp 042.webp 043.webp 044.webp 045.webp 046.webp 047.webp 048.webp 049.webp 050.webp 051.gif 052.gif 053.gif 054.gif 055.gif 056.gif 057.jpg 058.jpg 059.jpg 060.jpg 061.jpg 062.jpg 063.jpg 064.jpg 065.jpg 066.jpg 067.jpg 068.jpg 069.jpg 070.gif 071.gif 072.gif 073.gif 074.jpg 075.jpg 076.jpg 077.jpg 078.jpg 079.jpg 080.jpg 081.jpg 082.jpg 083.jpg 084.jpg 085.png 086.png 087.png 088.png 089.png 090.png 091.png 092.png 093.png 094.png 095.png 096.png 097.png 098.png 099.png 100.png 101.png 102.png 103.png 104.png 105.webp 106.webp 107.webp 108.webp 109.webp 110.webp 111.webp 112.png 113.png 114.png 115.png 116.png 117.png 118.png 119.png 120.png 121.png 122.png 123.png 124.png 125.png 126.png 127.png 128.png 129.png 130.png 131.png 132.png 133.png 134.png 135.png 136.webp 137.webp 138.webp 139.webp 140.webp 141.webp 142.webp 143.webp 144.webp 145.webp 146.png 147.png 148.png 149.png 150.png 151.png 152.webp 153.webp 154.webp 155.webp 156.webp 157.webp 158.webp 159.png 160.png 161.png 162.png 163.png 164.png 165.png 166.png 167.png 168.png 169.png 170.png 171.png 172.png 173.png 174.png 175.png 176.png 177.png 178.jpg 179.jpg 180.jpg 181.png 182.jpg 183.png 184.png 185.png 186.png 187.png 188.png 189.png 190.png 191.jpg 192.jpg 193.jpg 194.jpg 195.jpg 196.jpg 197.jpg 198.jpg 199.png 200.png 201.png 202.png 203.png 204.png 205.png 206.png 207.png 208.png 209.png 210.png 211.png 212.png 213.png 214.png 215.png 216.png 217.webp 218.webp 219.webp 220.webp 221.webp 222.png 223.webp 224.webp 225.png 226.webp 227.webp 228.png 229.webp 230.png 231.png 232.png 233.webp 234.webp 235.webp 236.webp 237.webp'.split(' '));
const tenues=['azur-','rose-','teo-azur-','teo-rose-'];
const film='decors/itachi-vent.mp4?v=30';
const autres=[film,'moteurs/peerjs.min.js',...tenues.flatMap(t=>['bonjour','courage','repos','bravo'].map(a=>'mina/'+t+a+'.webp')),
 'langues/translator.js','langues/modeles.json','langues/worker/translator-worker.js',
 'langues/worker/bergamot-translator-worker.js','langues/worker/bergamot-translator-worker.wasm'];
const portrait=nom=>fichiersPortraits.has(nom);
const repertoire=url('decors/anime/');
const autorises=new Set([...Object.keys(proprietes),...autres].map(url));
const ouvrir=()=>caches.open(version);
const demande=path=>new Request(url(path),{cache:'reload',redirect:'error',credentials:'omit'});

// Migrer uniquement les ressources publiques identiques. Les documents privés restent dans IndexedDB.
async function conforme(reponse,path){
 if(!reponse?.ok||reponse.redirected||reponse.status!==200)return false;
 const [taille,empreinte]=proprietes[path];
 const octets=await reponse.clone().arrayBuffer();
 if(octets.byteLength!==taille)return false;
 const hash=await crypto.subtle.digest('SHA-256',octets);
 return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')===empreinte;
}
async function charger(cache,path,ancienne){
 const cible=url(path);
 if(await cache.match(cible))return;
 if(ancienne&&await conforme(ancienne,path).catch(()=>false)){
  await cache.put(cible,ancienne);return;
 }
 const controle=new AbortController(),timer=setTimeout(()=>controle.abort(),45000);
 try{
  const rep=await fetch(demande(path),{signal:controle.signal});
  if(!await conforme(rep,path))throw Error('incomplet');
  await cache.put(cible,rep);
 }finally{clearTimeout(timer)}
}
async function parLots(items,operation){
 let prochain=0;
 await Promise.all(Array.from({length:5},async()=>{
  while(prochain<items.length)await operation(items[prochain++]);
 }));
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await ouvrir();
 let precedent;
 for(const cle of (await caches.keys()).reverse()){
  if(cle===version||!cle.startsWith(prefix))continue;
  const candidat=await caches.open(cle);
  if(await candidat.match(url('index.html'))){precedent=candidat;break}
 }
 const economie=!!self.navigator.connection?.saveData||new URL(self.location.href).searchParams.get('leger')==='1';
 const avant=async path=>precedent?.match(url(path));
 // L'installation échoue en cas de page essentielle incohérente et conserve la version active.
 await parLots(groupes.base,async path=>charger(cache,path,await avant(path)));
 const initiaux=['code','lecteur','pdf-tp-physique','pdf-tp-chimie','pdf-cinetique','pdf-expression'];
 const options=Object.entries(groupes).filter(([id])=>id!=='base')
   .flatMap(([id,paths])=>paths.map(path=>({id,path})));
 const jeuOuvert=!!await avant('parcours.html');
 await parLots(options,async({id,path})=>{
  if(telephoneAlgo&&id==='chercheur')return;
  const rep=await avant(path);
  const automatique=!precedent&&!economie&&initiaux.includes(id);
  if(rep||id==='interface'||automatique||id==='chercheur'&&jeuOuvert&&(!economie||path.includes('.js'))){
   await charger(cache,path,rep).catch(()=>{});
  }
 });
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()){
    if(!key.startsWith(prefix)||key===version)continue;
    const ancien=await caches.open(key);
    if(!await ancien.match(url('index.html')))continue;
    // Ne retirer que les fichiers du site si plusieurs projets partagent l’origine.
    const fichiers=await ancien.keys();
    const ici=fichiers.filter(r=>r.url.startsWith(root));
    if(ici.length===fichiers.length)await caches.delete(key);
    else await Promise.all(ici.map(r=>ancien.delete(r)));
  }
  await clients.claim();
})()));

// Préparer hors ligne uniquement la tenue choisie, sans recevoir de données du profil.
self.addEventListener('message',event=>{
  const video=event.data?.type==='film';
  if(video||(event.data?.type==='portrait'&&portrait(event.data.fichier))){
    const adresse=video?url(film):repertoire+event.data.fichier;
    event.waitUntil(ouvrir().then(async cache=>{
      if(!await cache.match(adresse))await cache.add(adresse);
    }).catch(()=>{}));
    return;
  }
  if(event.data?.type!=='tenue'||!tenues.includes(event.data.prefixe))return;
  event.waitUntil((async()=>{
    const cache=await ouvrir();
    await Promise.allSettled(['bravo','courage','repos','bonjour'].map(async action=>{
      const chemin='mina/'+event.data.prefixe+action+'.webp';
      if(!await cache.match(url(chemin)))await cache.add(demande(chemin));
    }));
  })());
});
// Les seules opérations disponibles portent sur des groupes connus. Aucune URL fournie par la page.
const gerables=id=>Object.hasOwn(groupes,id)&&id!=='base'&&id!=='interface';
async function bilan(cache){
 const presents=new Set((await cache.keys()).map(r=>r.url));
 const lots={};
 for(const [id,chemins] of Object.entries(groupes)){
  const tailles=chemins.map(p=>proprietes[p][0]);
  const taille=tailles.reduce((s,n)=>s+n,0);
  const octets=chemins.reduce((s,p,i)=>s+(presents.has(url(p))?tailles[i]:0),0);
  lots[id]={taille,octets,pret:octets===taille};
 }
 return {version:version.slice(prefix.length),lots,livres};
}
let occupé=false;
async function gerer({action,id},port){
 const cache=await ouvrir();
 if(action==='etat'){port.postMessage(await bilan(cache));return}
 if(id==='chercheur'&&telephoneAlgo&&action==='preparer'){port.postMessage({erreur:'indisponible'});return}
 if(!gerables(id)||!['preparer','retirer'].includes(action))return;
 if(occupé){port.postMessage({erreur:'occupe'});return}
 occupé=true;
 try{
  const avecLecteur=id==='ocr'||id.startsWith('pdf-');
  const chemins=action==='preparer'&&avecLecteur?[...groupes.lecteur,...groupes[id]]:groupes[id];
  let fait=0;
  for(const chemin of chemins){
   if(action==='preparer')await charger(cache,chemin);
   else await cache.delete(url(chemin));
   port.postMessage({fait:++fait,total:chemins.length});
  }
  port.postMessage(await bilan(cache));
 }finally{occupé=false}
}
self.addEventListener('message',event=>{
 const port=event.ports[0];
 if(event.data?.type!=='horsligne35'||!port||!event.source?.url?.startsWith(root))return;
 event.waitUntil(gerer(event.data,port).catch(e=>port.postMessage({
  erreur:e.name==='QuotaExceededError'?'quota':'indisponible'
 })));
});

// Si un jeu n’a jamais été ouvert, garder un chemin de retour même sans Internet.
function repli(){
 const lien=url('index.html?outil=horsligne');
 return new Response(`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Hors connexion · AlgoEntraîne</title><style>body{margin:12vh auto;max-width:32rem;padding:24px;background:#f1f3fe;color:#172244;font:17px/1.55 system-ui}b{color:#4437ad}a{display:inline-block;padding:12px 16px;background:#4437ad;color:white;border-radius:12px;font-weight:700;text-decoration:none}</style>
 <b>AlgoEntraîne</b><h1>Ce contenu est indisponible.</h1><p>Vérifie ta connexion. Pour l’utiliser sans réseau, enregistre-le à l’avance dans l’espace Hors connexion.</p><a href="${lien}">Mes contenus disponibles</a></html>`,
 {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"}});
}
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const u=new URL(req.url);
 const relance=u.searchParams.has('actualiser');
 if(req.mode==='navigate'){u.search='';u.hash=''}
 const key=u.href===root?url('index.html'):u.href;
 if(!autorises.has(key)&&!(req.destination==='image'&&key.startsWith(repertoire)&&portrait(key.slice(repertoire.length))))return;
 if(telephoneAlgo&&key===url('parcours.html')){
  if(req.mode==='navigate')event.respondWith(fetch(req,{cache:'no-cache'}).catch(()=>Response.redirect(url('index.html'),302)));
  return;
 }
 const local=ouvrir().then(c=>c.match(key)).catch(()=>undefined);
 if(req.mode==='navigate'&&key!==url('bac.html')){
  const reseau=fetch(req,{cache:'no-cache'}).catch(()=>null);
  event.waitUntil(reseau.then(async res=>{
   if(res?.status===200&&!res.redirected){
    const copie=res.clone();
    await (await ouvrir()).put(key,copie);
   }
  }).catch(()=>{}));
  event.respondWith((async()=>{
   const saved=await local;
   const response=saved?await Promise.race([reseau,new Promise(r=>setTimeout(r,relance?4500:1800))]):await reseau;
   if(response?.ok)return response;
   return saved||response||repli();
  })());
  return;
 }
 event.respondWith((async()=>{
  const saved=await local;
  if(saved)return saved;
  const res=await fetch(req);
  if(res.status===200&&!res.redirected){
   const copie=res.clone();
   await ouvrir().then(c=>c.put(key,copie)).catch(()=>{});
  }
  return res;
 })());
});
