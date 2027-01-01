// Catalogue d’illustrations fixes. Les numéros restent stables dans les sauvegardes.
// Les noms de fichiers et les liens proviennent uniquement de cette liste locale.
const portraits27=(()=>{
 const series=[
  ["Naruto Shippuden","Naruto Shippuden","#301c32","#a53813","#ff9c3e","#ffbf77"],
  ["Jujutsu Kaisen","JJK","#251e50","#5642b8","#a389ff","#cfbdff"],
  ["Hunter × Hunter","Hunter x Hunter HxH","#102f32","#00684e","#37c992","#8af3c2"],
  ["Demon Slayer","Kimetsu no Yaiba KNY","#3e1934","#a62449","#fe7996","#ffa8c5"],
  ["Bleach","Bleach TYBW","#152049","#2854ad","#57c4ec","#8fe7ff"],
  ["Solo Leveling","Solo Leveling","#16163c","#4c46b9","#7490ff","#afc7ff"],
  ["Blue Lock","Blue Lock","#102b54","#1257b5","#4b9dfe","#a0cfff"],
  ["My Hero Academia","Boku no Hero Academia MHA","#093336","#006756","#4dc6a1","#85e8bb"],
  ["Chainsaw Man","Chainsaw Man CSM","#341f29","#a93417","#ff8244","#ffb78b"],
  ["One-Punch Man","One Punch Man OPM","#312235","#984118","#ffc338","#ffdc89"],
  ["Dandadan","Dan Da Dan","#36172e","#a11b62","#f06bb7","#ffa3db"],
  ["Frieren","Frieren","#113c48","#006374","#5ac5d3","#9ceae3"],
  ["Mashle","Mashle","#331d48","#7b348b","#cb8be4","#f0baff"],
  ["One Piece","One Piece OP Odyssey","#10244a","#075895","#28bbdf","#ffe083"],
  ["Tokyo Ghoul","Tokyo Ghoul re TG","#240f23","#a11238","#ed4867","#ffc1c9"],
  ["Sakamoto Days","Sakamoto Days","#0a3032","#006555","#43c9ac","#ffe085"],
  ["Tokyo Revengers","Tokyo Revengers Toman","#271d2e","#834311","#f8ab39","#ffdf8c"]
 ];
 const pages=[
  "https://www.tv-tokyo.co.jp/anime/naruto/chara/",
  "https://jujutsukaisen.jp/character/index_1st.php",
  "https://jujutsukaisen.jp/character/",
  "https://www.ntv.co.jp/hunterhunter/character/gon.html",
  "https://www.ntv.co.jp/hunterhunter/character/kirua.html",
  "https://www.ntv.co.jp/hunterhunter/character/kurapika.html",
  "https://www.ntv.co.jp/hunterhunter/character/hisoka.html",
  "https://www.ntv.co.jp/hunterhunter/character/reorio.html",
  "https://www.ntv.co.jp/hunterhunter/character/kaito.html",
  "https://www.ntv.co.jp/hunterhunter/character/genei.html",
  "https://www.ntv.co.jp/hunterhunter/character/kimera.html",
  "https://kimetsu.com/anime/risshihen/character/?chara=tanjiro",
  "https://kimetsu.com/anime/risshihen/character/?chara=neduko",
  "https://kimetsu.com/anime/risshihen/character/?chara=zennitsu",
  "https://kimetsu.com/anime/risshihen/character/?chara=inosuke",
  "https://kimetsu.com/anime/risshihen/character/?chara=giyuu",
  "https://kimetsu.com/anime/risshihen/character/?chara=shinobu",
  "https://kimetsu.com/anime/risshihen/character/?chara=kyojurou",
  "https://kimetsu.com/anime/risshihen/character/?chara=tengen",
  "https://kimetsu.com/anime/risshihen/character/?chara=mitsuri",
  "https://kimetsu.com/anime/risshihen/character/?chara=muichirou",
  "https://kimetsu.com/anime/risshihen/character/?chara=muzan",
  "https://bleach-anime.com/character/",
  "https://sololeveling-anime.net/character/",
  "https://sololeveling-anime.net/character/?chara=kenta",
  "https://sololeveling-anime.net/character/?chara=aoi",
  "https://sololeveling-anime.net/character/?chara=shizuku",
  "https://sololeveling-anime.net/character/?chara=shin",
  "https://sololeveling-anime.net/character/?chara=taiga",
  "https://sololeveling-anime.net/character/?chara=kiyoomi",
  "https://bluelock-pr.com/tv1st/character/",
  "https://heroaca.com/character/chara_group01/01-01/",
  "https://heroaca.com/character/chara_group01/01-02/",
  "https://heroaca.com/character/chara_group01/01-03/",
  "https://heroaca.com/character/chara_group01/01-05/",
  "https://heroaca.com/character/chara_group01/01-06/",
  "https://chainsawman.dog/tvseries/character/",
  "https://www.onepunchman-anime.net/character/#/hero/saitama",
  "https://www.onepunchman-anime.net/character/#/hero/genos",
  "https://www.onepunchman-anime.net/character/#/hero/tatsumaki",
  "https://www.onepunchman-anime.net/character/#/hero/fubuki",
  "https://www.onepunchman-anime.net/character/#/hero/silver",
  "https://www.onepunchman-anime.net/character/#/hero/king",
  "https://anime-dandadan.com/character/",
  "https://frieren-anime.jp/character/chara_group1/1-1/",
  "https://frieren-anime.jp/character/chara_group1/1-5/",
  "https://frieren-anime.jp/character/chara_group1/1-6/",
  "https://frieren-anime.jp/character/chara_group1/1-2/",
  "https://frieren-anime.jp/character/chara_group1/1-3/",
  "https://frieren-anime.jp/character/chara_group1/1-4/",
  "https://mashle.pw/character/",
  "https://opflag.bn-ent.net/character/index.php?chara=chara1",
  "https://opflag.bn-ent.net/character/index.php?chara=chara2",
  "https://opflag.bn-ent.net/character/index.php?chara=chara3",
  "https://opflag.bn-ent.net/character/index.php?chara=chara4",
  "https://opflag.bn-ent.net/character/index.php?chara=chara5",
  "https://opflag.bn-ent.net/character/index.php?chara=chara6",
  "https://opflag.bn-ent.net/character/index.php?chara=chara7",
  "https://opflag.bn-ent.net/character/index.php?chara=chara8",
  "https://opflag.bn-ent.net/character/index.php?chara=chara9",
  "https://opflag.bn-ent.net/character/index.php?chara=chara30",
  "https://opflag.bn-ent.net/character/index.php?chara=chara29",
  "https://opflag.bn-ent.net/character/index.php?chara=chara23",
  "https://opflag.bn-ent.net/character/index.php?chara=chara28",
  "https://opflag.bn-ent.net/character/index.php?chara=chara12",
  "https://opflag.bn-ent.net/character/index.php?chara=chara15",
  "https://opflag.bn-ent.net/character/index.php?chara=chara21",
  "https://opflag.bn-ent.net/character/index.php?chara=chara17",
  "https://opflag.bn-ent.net/character/index.php?chara=chara20",
  "https://opflag.bn-ent.net/character/index.php?chara=chara33",
  "https://www.marv.jp/special/tokyoghoul/first/story.html",
  "https://www.marv.jp/special/tokyoghoul/chara/chara_02_11.html",
  "https://www.marv.jp/special/tokyoghoul/first/story_1st.html",
  "https://www.marv.jp/special/tokyoghoul/first/chara_12.html",
  "https://www.marv.jp/special/tokyoghoul/first/chara_10.html",
  "https://www.marv.jp/special/tokyoghoul/first/chara_08.html",
  "https://www.marv.jp/special/tokyoghoul/chara_01.html",
  "https://www.marv.jp/special/tokyoghoul/chara_02.html",
  "https://www.marv.jp/special/tokyoghoul/chara_03.html",
  "https://www.marv.jp/special/tokyoghoul/chara_04.html",
  "https://www.marv.jp/special/tokyoghoul/chara_05.html",
  "https://www.marv.jp/special/tokyoghoul/chara/chara_01_09.html",
  "https://www.marv.jp/special/tokyoghoul/chara/chara_02_12.html",
  "https://www.marv.jp/special/tokyoghoul/chara/chara_02_14.html",
  "https://www.marv.jp/special/tokyoghoul/chara/chara_03_22.html",
  "https://www.marv.jp/special/tokyoghoul/chara/chara_04_30.html",
  "https://www.marv.jp/special/tokyoghoul/chara/chara_01_04.html",
  "https://www.marv.jp/special/tokyoghoul/chara/chara_02_10.html",
  "https://www.marv.jp/special/tokyoghoul/chara/chara_03_19.html",
  "https://sakamotodays.jp/character/?chara=taro",
  "https://sakamotodays.jp/character/?chara=shin",
  "https://sakamotodays.jp/character/?chara=lu",
  "https://sakamotodays.jp/character/?chara=aoi",
  "https://sakamotodays.jp/character/?chara=hana",
  "https://sakamotodays.jp/character/?chara=heisuke",
  "https://sakamotodays.jp/character/?chara=nagumo",
  "https://sakamotodays.jp/character/?chara=shishiba",
  "https://sakamotodays.jp/character/?chara=osaragi",
  "https://sakamotodays.jp/character/?chara=hyo",
  "https://sakamotodays.jp/character/?chara=takamura",
  "https://sakamotodays.jp/character/?chara=kanaguri",
  "https://sakamotodays.jp/character/?chara=slur",
  "https://sakamotodays.jp/character/?chara=gaku",
  "https://sakamotodays.jp/character/?chara=kashima",
  "https://sakamotodays.jp/character/?chara=rion",
  "https://tokyo-revengers-anime.com/character/#/s4_mikey",
  "https://tokyo-revengers-anime.com/character/#/s4_takemichi",
  "https://tokyo-revengers-anime.com/character/#/s4_doraken",
  "https://tokyo-revengers-anime.com/character/#/s4_hina",
  "https://tokyo-revengers-anime.com/character/#/s4_naoto",
  "https://tokyo-revengers-anime.com/character/#/s4_matsuno",
  "https://tokyo-revengers-anime.com/character/#/s4_mitsuya",
  "https://tokyo-revengers-anime.com/character/#/s4_shiba",
  "https://tokyo-revengers-anime.com/character/#/s4_peeyan",
  "https://tokyo-revengers-anime.com/character/#/s4_smily",
  "https://tokyo-revengers-anime.com/character/#/s4_angry",
  "https://tokyo-revengers-anime.com/character/#/s4_inui",
  "https://tokyo-revengers-anime.com/character/#/s4_kokonoi",
  "https://tokyo-revengers-anime.com/character/#/s4_shuji",
  "https://tokyo-revengers-anime.com/character/#/s4_ran",
  "https://tokyo-revengers-anime.com/character/#/s4_rindo",
  "https://tokyo-revengers-anime.com/character/#/s4_sano-shinichiro",
  "https://tokyo-revengers-anime.com/character/#/s4_senju"
 ];
 const fiches=[
  ["001.png",0,"Naruto Uzumaki","","",0,313,50,32.0],
  ["002.png",0,"Itachi Uchiwa","Akatsuki","Uchiha",0,313,50,26.7],
  ["003.png",0,"Sasuke Uchiwa","","Uchiha",0,313,50,32.2],
  ["004.png",0,"Kakashi Hatake","","",0,313,50,19.6],
  ["005.png",0,"Sakura Haruno","","",0,313,50,36.4],
  ["006.png",0,"Itachi Uchiwa","Réincarnation","Uchiha Edo Tensei",0,313,50,26.3],
  ["007.png",0,"Naruto Uzumaki","Chakra de Kyûbi","Kurama",0,251,50,31.9],
  ["008.png",0,"Minato Namikaze","","",0,313,50,21.7],
  ["009.png",0,"Madara Uchiwa","","Uchiha",0,251,50,17.7],
  ["010.png",0,"Shikamaru Nara","","",0,313,50,26.5],
  ["011.png",0,"Chôji Akimichi","","Choji",0,251,50,29.1],
  ["012.png",0,"Ino Yamanaka","","",0,313,50,19.8],
  ["013.png",0,"Rock Lee","","",0,313,50,30.3],
  ["014.png",0,"Tenten","","",0,313,50,35.1],
  ["015.png",0,"Neji Hyûga","","",0,313,50,29.9],
  ["016.png",0,"Hinata Hyûga","","",0,313,50,37.9],
  ["017.png",0,"Kiba Inuzuka","","",0,313,50,29.9],
  ["018.png",0,"Shino Aburame","","",0,313,50,27.6],
  ["019.png",0,"Saï","","",0,313,50,30.1],
  ["020.png",0,"Gaï Maito","","Might Guy",0,251,50,25.5],
  ["021.png",0,"Orochimaru","","",0,313,50,26.1],
  ["022.png",0,"Kabuto Yakushi","","",0,313,50,25.9],
  ["023.png",0,"Karin","","",0,313,50,36.4],
  ["024.png",0,"Jûgo","","",0,251,50,8.4],
  ["025.png",0,"Suigetsu Hôzuki","","",0,313,50,30.9],
  ["026.png",0,"Kushina Uzumaki","","",0,313,50,34.7],
  ["027.png",0,"Hashirama Senju","","",0,313,50,21.9],
  ["028.png",0,"Tobirama Senju","","",0,313,50,20.2],
  ["029.png",0,"Hiruzen Sarutobi","","",0,313,50,36.2],
  ["030.png",0,"Tsunade","","",0,313,50,34.7],
  ["031.png",0,"Gaara","","",0,313,50,31.1],
  ["032.png",0,"Ônoki","","",0,313,50,53.6],
  ["033.png",0,"Mei Terumî","","",0,313,50,16.9],
  ["034.png",0,"A","Quatrième Raikage","",0,251,50,13.2],
  ["035.png",0,"Killer Bee","","",0,152,50,0],
  ["036.png",0,"Tobi","Masque blanc","Obito Uchiha Uchiwa",0,313,50,16.9],
  ["037.webp",1,"Satoru Gojo","","JJK",1,233,50,0],
  ["038.webp",1,"Yuji Itadori","","",1,233,50,1.8],
  ["039.webp",1,"Ryomen Sukuna","","",1,233,50,0],
  ["040.webp",1,"Megumi Fushiguro","","",1,233,50,0],
  ["041.webp",1,"Nobara Kugisaki","","",1,233,50,4.4],
  ["042.webp",1,"Yuta Okkotsu","","",2,233,50,0],
  ["043.webp",1,"Maki Zenin","","",1,233,50,1.0],
  ["044.webp",1,"Toge Inumaki","","",1,233,50,3.2],
  ["045.webp",1,"Panda","","",1,233,50,1.8],
  ["046.webp",1,"Kento Nanami","","",1,233,50,0],
  ["047.webp",1,"Aoi Todo","","",1,233,50,0],
  ["048.webp",1,"Suguru Geto","","",1,233,50,0],
  ["049.webp",1,"Mahito","","",1,233,50,0.3],
  ["050.webp",1,"Choso","","",1,233,50,0],
  ["051.gif",2,"Gon Freecss","","",3,-262,104,24],
  ["052.gif",2,"Kirua Zoldik","","Killua Zoldyck",4,-262,104,21],
  ["053.gif",2,"Kurapika","","",5,-262,104,14],
  ["054.gif",2,"Hisoka Morow","","",6,-262,104,18],
  ["055.gif",2,"Léolio Paradinight","","Leorio",7,-262,104,17],
  ["056.gif",2,"Kaito","","Kite",8,-262,104,20],
  ["057.jpg",2,"Kuroro Lucifuru","","Chrollo Lucifer",9,-214,96,36],
  ["058.jpg",2,"Machi","","",9,-214,96,36],
  ["059.jpg",2,"Shizuku","","",9,-214,96,36],
  ["060.jpg",2,"Sharnalk","","Shalnark",9,-214,96,36],
  ["061.jpg",2,"Nobunaga","","",9,-214,96,36],
  ["062.jpg",2,"Pakunoda","","",9,-214,96,36],
  ["063.jpg",2,"Franklin","","",9,-214,96,36],
  ["064.jpg",2,"Phinks","","",9,-214,96,36],
  ["065.jpg",2,"Uvôguine","","Uvogin",9,-214,96,36],
  ["066.jpg",2,"Feitan","","",9,-214,96,36],
  ["067.jpg",2,"Hisoka Morow","Brigade fantôme","",9,-214,96,36],
  ["068.jpg",2,"Korutopi","","Kortopi",9,-214,96,36],
  ["069.jpg",2,"Bonolenov","","",9,-214,96,36],
  ["070.gif",2,"Meruem","","",10,135,50,0],
  ["071.gif",2,"Neferpitou","","",10,135,50,0],
  ["072.gif",2,"Shaiapouf","","",10,135,50,0],
  ["073.gif",2,"Menthuthuyoupi","","Youpi",10,135,50,0],
  ["074.jpg",3,"Tanjiro Kamado","","",11,107,50,45],
  ["075.jpg",3,"Nezuko Kamado","","",12,107,50,45],
  ["076.jpg",3,"Zenitsu Agatsuma","","",13,107,50,45],
  ["077.jpg",3,"Inosuke Hashibira","","",14,107,50,45],
  ["078.jpg",3,"Giyu Tomioka","","",15,107,50,45],
  ["079.jpg",3,"Shinobu Kocho","","",16,107,50,45],
  ["080.jpg",3,"Kyojuro Rengoku","","",17,107,50,45],
  ["081.jpg",3,"Tengen Uzui","","",18,107,50,45],
  ["082.jpg",3,"Mitsuri Kanroji","","",19,107,50,45],
  ["083.jpg",3,"Muichiro Tokito","","",20,107,50,45],
  ["084.jpg",3,"Muzan Kibutsuji","","",21,107,50,45],
  ["085.png",4,"Ichigo Kurosaki","","",22,223,50,0.1],
  ["086.png",4,"Rukia Kuchiki","","",22,223,50,10.4],
  ["087.png",4,"Uryu Ishida","","",22,223,50,0],
  ["088.png",4,"Orihime Inoue","","",22,223,50,7.4],
  ["089.png",4,"Yasutora Sado","","Chad",22,223,50,0],
  ["090.png",4,"Kisuke Urahara","","",22,223,50,0],
  ["091.png",4,"Yoruichi Shihoin","","",22,223,50,1.8],
  ["092.png",4,"Byakuya Kuchiki","","",22,223,50,0],
  ["093.png",4,"Renji Abarai","","",22,223,50,0],
  ["094.png",4,"Toshiro Hitsugaya","","",22,223,50,7.0],
  ["095.png",4,"Kenpachi Zaraki","","",22,223,50,0],
  ["096.png",4,"Sosuke Aizen","","",22,223,50,0],
  ["097.png",5,"Sung Jinwoo","Après l’éveil","Jin-woo Shun Mizushino",23,238,50,0],
  ["098.png",5,"Sung Jinwoo","Avant l’éveil","Jin-woo Shun Mizushino",23,238,50,0.3],
  ["099.png",5,"Yoo Jinho","","Yoo Jin-ho",24,238,50,0],
  ["100.png",5,"Sung Jinah","","Jin-ah",25,238,50,1.2],
  ["101.png",5,"Cha Hae-In","","",26,238,50,1.4],
  ["102.png",5,"Choi Jong-In","","",27,238,50,0],
  ["103.png",5,"Baek Yoonho","","",28,210,50,0],
  ["104.png",5,"Go Gunhee","","",29,238,50,0],
  ["105.webp",6,"Yoichi Isagi","","",30,177,50,0],
  ["106.webp",6,"Meguru Bachira","","",30,177,50,0],
  ["107.webp",6,"Rensuke Kunigami","","",30,177,50,0],
  ["108.webp",6,"Hyoma Chigiri","","",30,177,50,1.0],
  ["109.webp",6,"Shoei Baro","","Barou",30,177,50,0],
  ["110.webp",6,"Seishiro Nagi","","",30,177,50,7.3],
  ["111.webp",6,"Reo Mikage","","",30,177,50,7.3],
  ["112.png",7,"Izuku Midoriya","Costume","Deku",31,179,0,9.1],
  ["113.png",7,"Katsuki Bakugo","Costume","Kacchan",32,179,0,4.9],
  ["114.png",7,"Ochaco Uraraka","Costume","",33,179,0,3.4],
  ["115.png",7,"Shoto Todoroki","Costume","",34,179,0,6.0],
  ["116.png",7,"Tsuyu Asui","Costume","",35,179,0,18.2],
  ["117.png",7,"Izuku Midoriya","Expressions","Deku",31,187,-27,1],
  ["118.png",7,"Katsuki Bakugo","Expressions","Kacchan",32,187,-27,1],
  ["119.png",7,"Ochaco Uraraka","Expressions","",33,187,-27,1],
  ["120.png",7,"Shoto Todoroki","Expressions","",34,187,-27,1],
  ["121.png",7,"Tsuyu Asui","Expressions","",35,185,-17,29],
  ["122.png",8,"Denji","","",36,173,50,0],
  ["123.png",8,"Pochita","","",36,116,50,0],
  ["124.png",8,"Makima","","",36,173,50,0],
  ["125.png",8,"Aki Hayakawa","","",36,205,50,0],
  ["126.png",8,"Power","","",36,173,50,0],
  ["127.png",8,"Himeno","","",36,205,50,0],
  ["128.png",8,"Kobeni Higashiyama","","",36,205,50,0],
  ["129.png",8,"Kishibe","","",36,205,50,0],
  ["130.png",9,"Saitama","","",37,163,0,7.4],
  ["131.png",9,"Genos","","",38,163,0,0],
  ["132.png",9,"Tatsumaki","","",39,181,100,10],
  ["133.png",9,"Fubuki","","",40,181,100,10],
  ["134.png",9,"Bang","","Silver Fang",41,181,100,10],
  ["135.png",9,"King","","",42,181,100,10],
  ["136.webp",10,"Momo Ayase","","",43,213,50,4.9],
  ["137.webp",10,"Okarun","","Ken Takakura",43,213,50,6.2],
  ["138.webp",10,"Okarun","Transformation","Ken Takakura",43,213,50,5.9],
  ["139.webp",10,"Seiko Ayase","","",43,213,50,0],
  ["140.webp",10,"Aira Shiratori","","",43,213,50,5.7],
  ["141.webp",10,"Aira Shiratori","Transformation","",43,213,50,0],
  ["142.webp",10,"Jiji","","Jin Enjoji",43,213,50,0],
  ["143.webp",10,"Jiji","Transformation","Jin Enjoji",43,213,50,3.8],
  ["144.webp",10,"Kinta Sakata","","",43,213,50,9.9],
  ["145.webp",10,"Mémé Turbo","","Turbo Granny",43,116,50,1.7],
  ["146.png",11,"Frieren","","",44,222,50,0],
  ["147.png",11,"Fern","","",45,222,50,0.4],
  ["148.png",11,"Stark","","",46,222,50,0],
  ["149.png",11,"Himmel","","",47,222,50,0],
  ["150.png",11,"Heiter","","",48,222,50,0],
  ["151.png",11,"Eisen","","",49,222,50,27.8],
  ["152.webp",12,"Mash Burnedead","","",50,262,50,29.7],
  ["153.webp",12,"Finn Ames","","",50,262,50,31.0],
  ["154.webp",12,"Lance Crown","","",50,262,50,29.1],
  ["155.webp",12,"Dot Barrett","","",50,262,50,27.5],
  ["156.webp",12,"Lemon Irvine","","",50,262,50,34.8],
  ["157.webp",12,"Domina Blowelive","","",50,262,50,0],
  ["158.webp",12,"Lévis Rosequartz","","Levis Rosequartz",50,262,50,14.2],
  ["159.png",13,"Monkey D. Luffy","","Chapeau de paille Mugiwara",51,279,50,0.3],
  ["160.png",13,"Roronoa Zoro","","Zorro",52,300,50,0.3],
  ["161.png",13,"Nami","","",53,291,50,0.6],
  ["162.png",13,"Usopp","","Pipo Sniperking",54,283,50,0.4],
  ["163.png",13,"Sanji","","Sandy Jambe Noire",55,302,50,0.3],
  ["164.png",13,"Tony Tony Chopper","","",56,124,57,0],
  ["165.png",13,"Nico Robin","","",57,294,50,0.2],
  ["166.png",13,"Franky","","",58,234,45,7],
  ["167.png",13,"Brook","","",59,246,40,0],
  ["168.png",13,"Jinbe","","Jinbei Jimbei",60,226,40,0],
  ["169.png",13,"Portgas D. Ace","","Ace aux poings ardents",61,260,22,4],
  ["170.png",13,"Trafalgar Law","","Trafalgar D Water Law",62,274,58,0],
  ["171.png",13,"Sabo","","",63,268,37,0.2],
  ["172.png",13,"Nefertari Vivi","","Nefertari D Vivi",64,300,50,0.6],
  ["173.png",13,"Smoker","","",65,301,72,0.1],
  ["174.png",13,"Crocodile","","Mister 0",66,310,50,0.4],
  ["175.png",13,"Rob Lucci","","",67,295,50,0],
  ["176.png",13,"Aokiji","","Kuzan",68,309,50,0.0],
  ["177.png",13,"Don Quichotte Doflamingo","","Donquixote Doflamingo",69,308,40,0.3],
  ["178.jpg",14,"Ken Kaneki","Masque","Kaneki Ken",70,104,46,46],
  ["179.jpg",14,"Tôka Kirishima","Tokyo Ghoul :re","Touka",71,104,50,46],
  ["180.jpg",14,"Ken Kaneki","Saison 1","Kaneki Ken",72,104,50,46],
  ["181.png",14,"Ken Kaneki","Racine A","Kaneki Ken √A Saison 2",70,104,18,46],
  ["182.jpg",14,"Rize Kamishiro","","Lize",72,110,76,34],
  ["183.png",14,"Uta","","",73,207,50,0.9],
  ["184.png",14,"Hinami Fueguchi","","",74,200,50,0],
  ["185.png",14,"Kureo Mado","","",75,218,50,0],
  ["186.png",14,"Haise Sasaki","Tokyo Ghoul :re","Ken Kaneki",76,149,50,0],
  ["187.png",14,"Kuki Urie","Tokyo Ghoul :re","",77,149,50,0],
  ["188.png",14,"Ginshi Shirazu","Tokyo Ghoul :re","",78,149,69,0],
  ["189.png",14,"Toru Mutsuki","Tokyo Ghoul :re","Tooru",79,149,50,0],
  ["190.png",14,"Saiko Yonebayashi","Tokyo Ghoul :re","",80,149,50,0],
  ["191.jpg",14,"Hinami Fueguchi","Tokyo Ghoul :re","",81,104,50,46],
  ["192.jpg",14,"Renji Yomo","Tokyo Ghoul :re","",82,104,50,46],
  ["193.jpg",14,"Ayato Kirishima","Tokyo Ghoul :re","",83,104,50,46],
  ["194.jpg",14,"Shû Tsukiyama","Tokyo Ghoul :re","Shuu",84,104,60,46],
  ["195.jpg",14,"Eto Yoshimura","Tokyo Ghoul :re","",85,104,50,46],
  ["196.jpg",14,"Akira Mado","Tokyo Ghoul :re","",86,104,36,46],
  ["197.jpg",14,"Kishô Arima","Tokyo Ghoul :re","Kishou",87,104,45,46],
  ["198.jpg",14,"Jûzô Suzuya","Tokyo Ghoul :re","Juuzou Juzo",88,104,45,46],
  ["199.png",15,"Taro Sakamoto","","Tarou",89,306,54,17.3],
  ["200.png",15,"Shin Asakura","","",90,288,57,19.1],
  ["201.png",15,"Taro Sakamoto","T-shirt jaune","Tarou",89,318,50,14.5],
  ["202.png",15,"Taro Sakamoto","Costume noir","Tarou",89,314,50,13.9],
  ["203.png",15,"Lu Shaotang","","Lu Shao Tang",91,309,50,22.0],
  ["204.png",15,"Aoi Sakamoto","","",92,302,50,21.3],
  ["205.png",15,"Hana Sakamoto","","",93,322,50,62],
  ["206.png",15,"Heisuke Mashimo","","Pisuke",94,260,49,6.8],
  ["207.png",15,"Yoichi Nagumo","","",95,285,49,9],
  ["208.png",15,"Shishiba","","",96,316,57,12.2],
  ["209.png",15,"Osaragi","","",97,282,50,8.2],
  ["210.png",15,"Hyo","","Hyou",98,305,50,4.9],
  ["211.png",15,"Takamura","","",99,316,50,29.6],
  ["212.png",15,"Kanaguri","","",100,316,50,9.2],
  ["213.png",15,"X","","Slur Kei Uzuki",101,316,50,13.1],
  ["214.png",15,"Gaku","","",102,272,47,14],
  ["215.png",15,"Kashima","","",103,260,50,6.8],
  ["216.png",15,"Rion Akao","","",104,315,45,14],
  ["217.webp",16,"Mikey","Manjiro Sano","Manjiro Sano Manjirou",105,282,50,4.4],
  ["218.webp",16,"Takemichi Hanagaki","","Takemitchy",106,282,50,7.4],
  ["219.webp",16,"Draken","Ken Ryûgûji","Ken Ryuguji Ryuuguuji",107,282,50,0],
  ["220.webp",16,"Hinata Tachibana","","Hina",108,282,50,8.6],
  ["221.webp",16,"Naoto Tachibana","","",109,282,50,0.1],
  ["222.png",16,"Chifuyu Matsuno","","",110,282,50,3.6],
  ["223.webp",16,"Takashi Mitsuya","","",111,282,50,0],
  ["224.webp",16,"Hakkai Shiba","","",112,282,50,0],
  ["225.png",16,"Ryôhei Hayashi","","Peh-yan Peyan Ryouhei",113,282,50,0],
  ["226.webp",16,"Nahoya Kawata","","Smiley",114,282,50,7.1],
  ["227.webp",16,"Sôya Kawata","","Angry Souya",115,282,50,0.9],
  ["228.png",16,"Seishu Inui","","Inupi",116,282,50,1.1],
  ["229.webp",16,"Hajime Kokonoi","","Koko",117,282,50,2.7],
  ["230.png",16,"Shûji Hanma","","Shuuji",118,282,50,0],
  ["231.png",16,"Ran Haitani","","",119,282,50,0],
  ["232.png",16,"Rindô Haitani","","Rindou",120,282,50,1.7],
  ["233.webp",16,"Shinichirô Sano","","Shinichirou",121,282,50,0],
  ["234.webp",16,"Senju Kawaragi","","",122,282,50,9.4],
  ["235.webp",16,"Mikey","Tenue noire","Manjiro Sano Manjirou",105,282,50,4.6],
  ["236.webp",16,"Mikey","Manteau blanc","Manjiro Sano Manjirou",105,282,50,4.2],
  ["237.webp",16,"Takemichi Hanagaki","Cheveux blonds","Takemitchy",106,282,50,7.4]
 ];
 const normaliser=texte=>texte.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
  .replace(/[^a-z0-9]+/g,'').replace(/uchiha/g,'uchiwa');
 // Centres des visages et diamètre, sur les planches ramenées à 129 unités de haut.
 // Un seul cadrage carré par personnage évite de montrer d'autres poses et légendes.
 const visages={
  51:[160,34,59],52:[159,34,58],53:[158,31,56],54:[158,31,55],55:[158,31,56],56:[155,33,54],
  57:[114,45,23],58:[116,46,32],59:[103,48,33],60:[112,44,30],61:[141,60,23],
  62:[109,48,30],63:[132,44,32],64:[122,46,31],65:[137,59,35],66:[114,44,32],
  67:[30,46,27],68:[132,48,38],69:[121,47,32],
  117:[32,41,60],118:[30,39,57],119:[30,40,57],120:[35,41,59],121:[42,66,66],
  130:[79,48,44],131:[77,53,48],132:[81,47,42],133:[82,47,56],134:[74,52,42],135:[82,50,50]
 };
 function cadrer(numero){
  const zone=visages[numero];
  if(!zone)return '';
  const [cx,cy,d]=zone;
  const largeur=numero<=56||numero>=117&&numero<=121?185:numero>=130?142:166;
  return ((cx-d/2)*100/(largeur-d)).toFixed(2)+'% '+((cy-d/2)*100/(129-d)).toFixed(2)+'% / '+(largeur*100/d).toFixed(2)+'% auto';
 }
 // L'horizon suit la série. Les couleurs suivent la tenue ou le pouvoir du personnage.
 const nuances=new Map();
 for(const [couleurs,numeros] of [
  [['#2c1021','#a01437','#ed4151','#ffc39c'],[2,6,9,23,26,31,36,38,39,50,73,84,93,102,109,124,126,141,143,148,155,169,203,229]],
  [['#21163e','#593395','#9961f4','#d6c2ff'],[3,12,16,21,44,48,57,59,66,79,91,98,111,145,147,165,179,182,194,214,231]],
  [['#10243e','#235b88','#6baadd','#c3f4ff'],[4,15,19,25,28,35,40,42,49,52,56,63,68,71,77,78,83,94,100,110,115,120,125,134,139,149,154,166,168,172,176,186,190,200,216,227]],
  [['#381731','#9b225f','#ec79aa','#ffd2e6'],[5,33,41,54,58,67,75,82,88,101,108,114,119,128,136,140,164,177,184,205,220,234]],
  [['#092f36','#00604e','#34bd91','#a9f3ce'],[10,13,18,20,27,30,43,70,74,90,116,121,127,132,133,150,160,195,206,222]],
  [['#342334','#974212','#fba92e','#ffe79c'],[7,8,24,32,46,53,60,65,76,80,85,99,106,107,113,118,131,142,153,156,161,163,174,188,201,218,226,237]]
 ])for(const n of numeros)nuances.set(n,couleurs);
 const liste=fiches.map(([fichier,groupe,nom,edition,alias,lien,taille,x,y])=>{
  const [serie,sigle,...palette]=series[groupe];
  const code='anime-'+fichier.slice(0,3);
  const numero=Number(fichier.slice(0,3));
  const [base,ton,vif,reflet]=nuances.get(numero)||palette;
  const horizon='url("decors/series/'+groupe+'.svg")';
  // Garder le point de cadrage de chaque visage, même pour les fiches panoramiques.
  const medaille=cadrer(numero);
  const planLarge=fichier.endsWith('.jpg')||numero===181;
  const hauteur=planLarge?112:Math.max(108,Math.round(taille*.76));
  const vertical=planLarge?y:Math.min(90,Math.round(y*(taille-100)*hauteur/(taille*(hauteur-100))));
  const affiche=medaille||({77:76,83:32,196:76}[numero]??x)+'% '+vertical+'% / auto '+hauteur+'%';
  return {code,fichier,groupe,serie,nom,edition,source:pages[lien],
   horizon,affiche,medaille,planLarge,soleil:(numero*37%53+23)+'%',voile:planLarge?'linear-gradient(90deg,transparent,#000 17% 84%,transparent)':'none',
   titre:nom+(edition?' · '+edition:''),
   mots:normaliser([nom,edition,alias,serie,sigle].join(' ')),
   base,ton,vif,reflet,position:x+'% '+y+'% / '+(taille<0?-taille+'% auto':'auto '+taille+'%')};
 });
 const index=new Map(liste.map(p=>[p.code,p]));
 const choisir=code=>index.get(code);
 function habiller(el,p){
  el.classList.toggle('medaille31',!!p?.medaille);
  el.classList.toggle('cinema31',!!p?.planLarge&&!p.medaille);
  const props={base27:p?.base,ton27:p?.ton,vif27:p?.vif,reflet27:p?.reflet,
   paysage31:p?.horizon,affiche31:p?.affiche,soleil31:p?.soleil,voile31:p?.voile,
   photo27:p?'url("decors/anime/'+p.fichier+'")':null,cadre27:p?.position};
  for(const [nom,valeur] of Object.entries(props)){
   if(valeur)el.style.setProperty('--'+nom,valeur);
   else el.style.removeProperty('--'+nom);
  }
 }
 // La première page mélange les séries. Les autres suivent le classement du catalogue.
 const accueil=['159','178','199','217','001','002','037','051','160','179','200','218']
  .map(id=>choisir('anime-'+id));
 const decouverte=accueil.concat(liste.filter(p=>!accueil.includes(p)));
 function chercher(texte,groupe){
  const mots=texte.trim().split(/\s+/).map(normaliser);
  return decouverte.filter(p=>(!groupe||String(p.groupe)===groupe)&&mots.every(mot=>p.mots.includes(mot)));
 }
 return {choisir,habiller,chercher,series:series.map(s=>s[0]),nombre:liste.length};
})();

// Décor atmosphérique indépendant des portraits et des vidéos.
const meteo34=(()=>{
 const choix={
  feuilles:['Feuilles au vent','Windblown leaves'],
  etoiles:['Étoiles filantes','Shooting stars'],
  petales:['Pluie de pétales','Falling petals'],
  pluie:['Pluie de nuit','Night rain'],
  lueurs:['Lucioles','Fireflies'],
  mer:['Brise marine','Sea breeze']
 };
 const saison=['feuilles','etoiles','lueurs','petales','pluie','etoiles','etoiles','lueurs',
  'feuilles','etoiles','petales','lueurs','etoiles','mer','pluie','feuilles','pluie'];
 function effet(p){
  try{
   const nom=stockage.getItem('paysage.'+p.code);
   if(Object.hasOwn(choix,nom))return nom;
  }catch{}
  return saison[p.groupe];
 }
 function poser(el,p){
  if(!el)return;
  if(!p){delete el.dataset.meteo;return}
  changer(el,effet(p));
 }
 function changer(el,nom){
  el.dataset.meteo=nom;
  for(const couche of el.querySelectorAll('.air34'))couche.dataset.meteo=nom;
 }
 function sauver(p,nom){
  if(!Object.hasOwn(choix,nom))return;
  try{stockage.setItem('paysage.'+p.code,nom)}catch{}
 }
 const cibles='#fond26,.portail .tete-parcours,#accueil:not(.portail) .hero,.bandeau,section.intro,#prefs .pref-titre,#portraits27 .bande27,#apercu31 .affiche31';
 function installer(){
  if(!document.documentElement.classList.contains('portrait27'))return;
  for(const support of document.querySelectorAll(cibles)){
   if(support.querySelector(':scope > .air34'))continue;
   const air=document.createElement('span');
   air.dataset.meteo=support.closest('[data-meteo]')?.dataset.meteo||'lueurs';
   air.className='air34';air.setAttribute('aria-hidden','true');
   for(let i=0;i<18;i++){
    const goutte=document.createElement('span');
    goutte.style.cssText='--x:'+((i*37+4)%100)+'%;--y:'+((i*23+8)%95)+'%;--attente:-'+(i*1.67+.4).toFixed(2)+'s;--v:'+(.72+(i*29%53)/100).toFixed(2)+';--e:'+(.68+i%5*.17).toFixed(2);
    air.append(goutte);
   }
   support.append(air);
  }
 }
 document.addEventListener('DOMContentLoaded',()=>{
  installer();
  const app=document.getElementById('app');
  if(app)new MutationObserver(installer).observe(app,{childList:true});
 });
 return {choix,poser,effet,sauver,installer,changer};
})();
