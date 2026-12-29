// Allume-cigare : place d'après les photos, fusible 11 d'après l'étiquette et une table du Ducato 230 ; intérieur dessiné d'après le principe général.
{
const C=[-22,87,64],BG=[-52,99,74.6],LP0=[0,0,33];
const P={
dou:['Douille','Le tube en métal. C’est le côté « moins ».','Sur ta photo, elle est à droite sous le trou de la radio, et vide. Le diamètre courant est de 21 mm : mesure la tienne avant d’acheter.',4,'ph2'],
cen:['Contact du fond','La petite pastille au centre. C’est le côté « plus ».','Souvent sale, brûlée ou enfoncée. Ne la touche jamais avec un outil tant que le fusible est en place.',1,'vro'],
pin:['Pinces du fond','Deux lames de métal qui retiennent le bouton le temps qu’il chauffe.','Un brevet décrit une lame qui se déforme à la chaleur et lâche le bouton. Forme simplifiée.',2,'bre'],
iso:['Isolant','Il sépare le plus du moins.','Fendu, il met le plus à la masse : le fusible saute.',1,''],
bou:['Bouton chauffant','Tu l’enfonces, il chauffe, il ressort.','Il n’est pas dans la prise sur ta photo. Inutile pour brancher un chargeur.',1,'vro'],
res:['Résistance','Un ruban en spirale qui rougit.','Elle chauffe parce que le courant a du mal à la traverser.',2,'vro bre'],
fip:['Fil du plus','Il apporte le courant depuis le fusible 11.','Couleur non trouvée. Trajet illustré.',1,''],
fim:['Fil de masse','Il ramène le courant à la tôle.','Desserré ou rouillé, plus rien ne marche alors que le fusible est bon.',1,''],
mas:['Point de masse','Une cosse vissée sur la tôle nue.','Place illustrée : suis le fil pour trouver la tienne.',1,''],
bg:['Fusible n° 11, 15 A','Bleu, dans la boîte à gants. Le premier suspect.','Ton étiquette lui donne l’allume-cigare et le plafonnier. Une table du Ducato 230 y ajoute la radio, la lampe de chargement et l’horloge.',4,'ph2 toi fd2'],
ali:['Arrivée de courant','De la batterie à la boîte à fusibles.','Elle passe par un gros fusible sous le capot, pas encore repéré chez toi. Trajet illustré.',1,''],
bat:['Batterie','La réserve de courant, 12 V.','80 Ah et 740 A sur ton étiquette. À droite, derrière le phare.',4,'ph'],
plf:['Plafonnier','La lampe de la cabine. Ton meilleur indice.','Il est sur le même fusible. S’il s’allume, le fusible 11 est très probablement bon. La même table cite aussi le n° 17 pour l’éclairage : un doute reste.',2,'ph2 fd2'],
rad:['Trou de la radio','Vide chez toi.','Une table du Ducato 230 place la radio sur le même fusible.',4,'ph2 fd2'],
das:['Planche de bord','Le grand meuble en plastique.','Redessinée d’après tes photos, sans mesure.',4,'ph2'],
mul:['Multimètre','L’appareil qui mesure le courant.','Réglage : 20 V continu, noté V avec un trait droit. Pointe noire sur la masse, pointe rouge sur le plus.',1,'vro'],
cha:['Chargeur USB','Il transforme les 12 V en 5 V pour un téléphone.','Un petit ressort au bout doit toucher le fond. Ses deux lames de côté touchent la douille.',1,'']};
const FC=[[-52,111,66],[.1,.3,-1],54],PC=[[-22,87.5,63],[-.42,.32,-1],24],XC=[[-22,87,65.6],[-1,.3,-.42],18];
const T=[
{n:'1. Allume le plafonnier',t:'Le test gratuit',x:'<b>Il s’allume :</b> le fusible 11 est très probablement bon. Un coup d’œil au test 2, puis va au 3. <b>Il reste éteint :</b> fusible 11 grillé probable, ou ampoule morte.',src:'ph2 fd2',p:['plf'],cam:()=>[[0,VAN.F.roof(38)-26,40],[-.5,-.05,-1],230]},
{n:'2. Regarde le fusible 11',t:'Boîte à gants, bleu, 15 A',x:'Clé retirée, sors-le tout droit. Le petit fil au milieu doit être entier. Coupé ou noirci : remets un 15 A neuf, bleu aussi.',src:'ph2 toi vro',p:['bg'],cam:FC,w:'Jamais plus de 15 A. S’il regrille aussitôt, il y a un court-circuit : passe au test 3.'},
{n:'3. Regarde au fond de la prise',t:'Pièce, cendre, rouille',x:'Fusible 11 retiré, éclaire le fond. Une pièce de monnaie ou un bout de métal fait sauter le fusible. Gratte la rouille avec du papier de verre fin, puis souffle.',src:'vro',p:['cen','dou'],cam:PC,w:'Retire le fusible 11 avant de mettre quoi que ce soit dans la prise. Un tournevis entre le fond et le bord fait un court-circuit.'},
{n:'4. Mesure dans la prise',t:'Rouge au fond, noir sur le bord',x:'Fusible remis, clé tournée. <b>Environ 12 V :</b> la prise marche, c’est ton chargeur ou son contact. <b>0 V :</b> passe au test 5.',src:'vro',p:['mul','cen','dou'],cam:PC,w:'Les deux pointes ne doivent pas se toucher.'},
{n:'5. Mesure avec une autre masse',t:'Noir sur de la tôle nue',x:'Laisse le rouge au fond. Pose le noir sur une vis ou de la tôle nue. <b>12 V cette fois :</b> le plus arrive, c’est la masse de la prise qui est coupée. <b>Toujours 0 V :</b> passe au test 6.',src:'',p:['mul','fim','mas'],cam:[[-14,82,70],[-.45,.28,-1],62]},
{n:'6. Mesure derrière la prise',t:'Sur le fil du plus',x:'Sors la prise et mesure sur son fil. <b>12 V :</b> la prise est morte, remplace-la. <b>0 V :</b> le fil est coupé entre le fusible et la prise.',src:'vro',p:['fip'],cam:[[-24,88,74],[.7,.45,1],52]},
{n:'7. Cherche la coupure',t:'Entre le fusible et la prise',x:'Regarde d’abord derrière le trou de la radio : quelqu’un y a déjà touché aux fils. Un fil arraché ou une vieille dérivation est un bon suspect.',src:'ph2',p:['fip','rad'],cam:[[-34,93,80],[.15,.5,1],110],w:'Débranche le moins de la batterie avant de réparer un fil.'}];
const SH=[
{n:'Allume-cigare',t:'En panne chez toi',x:'Sur ton étiquette, sa case est la n° 11.',src:'ph2',p:['dou'],cam:[[-28,96,68],[-.3,.3,-1],150]},
{n:'Plafonnier',t:'Même case sur ton étiquette',x:'Un symbole de lampe est dessiné à côté de l’allume-cigare. S’il est éteint aussi, commence par le fusible.',src:'ph2 fd2',p:['plf'],cam:()=>[[-14,140,50],[-.45,.18,-1],340]},
{n:'Radio',t:'D’après le Ducato 230',x:'Tu n’as pas de poste. Tant que ce fusible ou son fil est coupé, une radio neuve pourrait rester éteinte.',src:'fd2',p:['rad'],cam:[[-28,96,68],[-.3,.3,-1],150]},
{n:'Lampe de chargement et horloge',t:'D’après le Ducato 230',x:'Essaie la lampe de l’arrière, si tu en as une. Elle donne le même indice que le plafonnier. Je ne vois pas d’horloge sur tes photos.',src:'fd2',p:['bg'],cam:FC}];
const PAN=[
{n:'Plus rien ne marche dessus',t:'Suis les sept tests',x:'Ouvre la vue « Trouver la panne ». L’ordre va du gratuit au plus long.',src:'vro',p:['bg','cen']},
{n:'Le fusible regrille aussitôt',t:'Court-circuit',x:'Accessoire débranché, il saute encore : un objet dans la prise, un isolant fendu ou un fil du plus qui touche la tôle.',src:'',p:['iso','fip'],w:'Ne mets pas un fusible plus gros : c’est le fil qui brûlerait.'},
{n:'Le fusible saute avec un accessoire',t:'Il demande trop',x:'15 A sous 12 V, cela fait environ 180 W pour tout le circuit. Un gonfleur ou une glacière peut s’en approcher. Lis les watts sur l’étiquette.',src:'ph2',p:['cha','bg']},
{n:'Ça marche par à-coups',t:'Mauvais contact',x:'La fiche bouge, la pastille est enfoncée ou la douille est élargie. Le fond et les côtés doivent toucher en même temps.',src:'',p:['cen','dou']},
{n:'La prise devient très chaude',t:'Contact desserré',x:'Débranche tout de suite. Un contact qui touche mal chauffe et fait fondre le plastique.',src:'',p:['dou','fip'],w:'N’utilise plus la prise avant de l’avoir changée.'},
{n:'Le bouton ne ressort pas',t:'Pinces fatiguées',x:'Tire-le à la main par son plastique et ne t’en sers plus. Il continuerait à chauffer.',src:'bre',p:['bou','pin'],w:'Le bout est brûlant. Ne le laisse jamais enfoncé.'}];
const RE=[
{n:'Même prise, neuve',t:'Le plus simple',x:'Une prise 12 V à encastrer, au même diamètre. Deux fils : fond et bord. Elle remplace aussi un allume-cigare dont le bouton est perdu.',src:'',p:['dou'],cam:[[-22,88,63],[-.5,.3,-1],44]},
{n:'Prise USB à encastrer',t:'Pour les téléphones',x:'Elle se branche sur les deux mêmes fils. Certaines consomment un peu tout le temps : vérifie si ta prise se coupe avec la clé.',src:'',p:['cha'],cam:[[-22,88,62],[-.5,.3,-1],44]},
{n:'Seconde prise, son propre fil',t:'Pour glacière ou gonfleur',x:'Un fil neuf depuis la batterie, avec son fusible tout près de la batterie. Ne charge pas davantage le n° 11.',src:'',p:['ali','bat'],w:'Section du fil et fusible se choisissent ensemble. Demande au magasin avec les watts et la longueur.'}];
const NO=['bou','res','mul','cha'];
const W={
tout:{n:'Vue d’ensemble',p:null,not:[...NO,'pin','iso'],g:1,see:{das:.28},l:['dou','bg','bat','plf','mas','rad'],s:'dou',t:'De la batterie à la prise, et retour',x:'Le courant part de la batterie, traverse le fusible 11 dans la boîte à gants, arrive au fond de la prise et revient par la tôle. Une seule coupure sur ce trajet et rien ne marche.',src:'ph2 toi fd2',cam:()=>[[-26,122,74],[-.6,.42,-1],400]},
fon:{n:'Comment ça chauffe',nh:1,p:['dou','cen','pin','iso','bou','res'],see:{dou:.25},l:['bou','res','cen','pin'],s:'res',c:'Bouton',v:s=>s.amt<.12?'sorti':s.amt<.3?'enfoncé':s.amt<.82?'il chauffe':'il ressort',per:9,t:'Enfoncé, il rougit. Chaud, il ressort',x:'En l’enfonçant, tu poses la résistance entre le plus et le moins. Elle rougit. Les pinces du fond se déforment à la chaleur et lâchent le bouton.',src:'bre vro',cam:XC},
exa:{n:'Dans la prise',p:['dou','cen','pin','iso','cha'],l:['dou','cen','iso','cha'],s:'cen',c:'Chargeur',v:s=>s.amt<.15?'dehors':s.amt<.85?'il entre':'branché',per:8,t:'Deux contacts, pas un de plus',x:'Le bout du chargeur touche le fond : le plus. Ses côtés touchent la douille : le moins. Si l’un des deux est sale, le chargeur reste éteint.',src:'',see:{dou:.25},cam:XC},
chr:{n:'Trouver la panne',nh:1,p:['dou','cen','pin','iso','fip','fim','mas','bg','plf','rad','das','mul'],see:{das:.24},g:1,l:[],s:'bg',list:T,lt:'Dans cet ordre',cam:[[-28,96,68],[-.3,.3,-1],150]},
sha:{n:'Sur le même fusible',nh:1,p:null,not:[...NO,'bat','ali'],see:{das:.24},g:1,l:[],s:'bg',list:SH,lt:'Que protège le n° 11 ?',cam:[[-28,100,68],[-.3,.3,-1],220]},
rem:{n:'Remplacer',p:null,not:['bou','res','mul'],see:{das:.24},g:1,l:[],s:'dou',list:RE,lt:'Quelle solution ?',cam:[[-28,96,68],[-.35,.3,-1],160]},
pan:{n:'Pannes',p:null,not:['mul','cha','bou','res'],see:{das:.24},g:1,l:[],s:'bg',list:PAN,lt:'Que remarques-tu ?',cam:[[-30,97,68],[-.35,.35,-1],170]},
dem:{n:'Démonter',p:['dou','cen','pin','iso','fip','fim','mas','bg','rad','das'],see:{das:.4},g:1,l:['dou'],s:'dou',t:'',x:'',cam:[[-26,92,66],[-.4,.3,-1],110]}};
const S=[
['Tout est en place',[],'Il te faut une lampe, un petit tournevis plat, un multimètre et du ruban isolant. Prends une photo de la prise.','Clé retirée. Débranche le moins de la batterie : une prise d’allume-cigare peut rester sous tension.','vro'],
['Fusible 11',['bg'],'Ouvre la boîte à gants et sors le fusible 11, bleu, 15 A.','Même batterie débranchée, retire-le : tu ne le remettras qu’à la fin.','ph2 toi',FC],
['Accès par l’arrière',['rad'],'Passe la main par le trou vide de la radio, juste au-dessus. Je n’ai pas trouvé la méthode écrite pour ton modèle.','Des bords de tôle et des fils peuvent dépasser : gants fins et lampe.','ph2',[[-18,91,64],[-.35,.3,-1],90]],
['Fils',['fip','fim'],'Repère le fil du fond et celui du bord, puis tire sur les cosses, pas sur les fils.','Marque le plus avec du ruban. Inversés, ils mettraient le plus sur le bord de la prise.','',[[-24,88,72],[.7,.45,1],56]],
['Douille',['dou','iso','cen','pin'],'Selon les modèles, elle est vissée sur une bague ou tenue par des ergots. Regarde avant de tourner. Sors-la vers la cabine.','Si elle résiste, il reste une fixation : ne fais pas levier sur la planche, elle casse.','',[[-22,87,58],[-.7,.35,-1],52]]];
const F={bg:[0,0,-22],rad:[0,6,-24],fip:[-9,3,8],fim:[9,-3,8],dou:[0,0,-15],iso:[0,0,-6],cen:[0,0,-3],pin:[0,0,-4.5]};
const COL={dou:0xa9b4ba,cen:0xffc21a,pin:0xd99ae0,iso:0x46606a,bou:0x7a8f96,res:0xff6a45,fip:0xff5a45,fim:0x8fa6ad,mas:0x8fe08a,bg:0x43a6ff,ali:0xffb02e,bat:0xffc21a,plf:0xffe9a8,rad:0x5fd0ff,das:0x46606a,mul:0xffb27a,cha:0x8fe08a};
VUE({id:'j',P,W,S,U:SRC,COL,F,AN:{das:[0,128,84],rad:[-14,97,64],dou:s=>s.view=='exa'?[-22,84.6,65.2]:[-22,84.6,63.4],cen:s=>s.view=='fon'||s.view=='exa'?[-22,89.2,69]:[-22,87.4,68.6],bg:[-52,94,54],ali:[-60,108,104],res:s=>s.view=='fon'?[-22,89.4,66.6]:[-22,88,62],bou:[-22,85.2,62],pin:[-22,85.1,67.6],cha:s=>[-22,89.6,62-(s.amt<.5?3:0)],iso:[-22,85.2,68.6],plf:()=>[0,VAN.F.roof(38)-9,33],fip:[-30,93,78],fim:[-12,82,80]},
build({T:H,add,raw,B,RL,flow,lamp,PI,F:f}){const[x,y,z]=C,A=(p,k,m,g,o)=>add(p,k,m,g,o);
 // douille : tube de métal, collerette, contact du fond
 A('dou','','steel',B.lat([[1.05,-.2],[1.2,-.2],[1.2,4.4],[1.05,4.4],[1.05,-.2]],'z',x,y,z));A('dou','','chr',B.lat([[1.05,-.55],[1.35,-.7],[1.75,-.5],[1.8,-.15],[1.2,-.1],[1.05,-.55]],'z',x,y,z));A('dou','','bak',B.lat([[1.9,-.45],[2.4,-.3],[2.5,.1],[1.8,.1],[1.9,-.45]],'z',x,y,z));
 A('iso','','bak',B.lat([[.45,4.4],[1.16,4.4],[1.16,4.75],[.45,4.75],[.45,4.4]],'z',x,y,z));A('cen','','brass',B.cyl(.42,.9,'z',x,y,z+4.5));A('cen','','brass',B.box(.6,.16,1.3,x,y,z+5.4,.04));A('dou','','steel',B.box(.6,.16,1.2,x+1.15,y-.3,z+4.8,.04));
 for(const s of[1,-1])A('pin','pi'+(s>0?'g':'d'),'brass',B.tube([[x+s*.35,y,z+4.35],[x+s*.8,y,z+4],[x+s*.82,y,z+3.3],[x+s*.68,y,z+2.9]],.09,14),[x+s*.35,y,z+4.35]);
 // bouton : tête, manchon, ressort, résistance ; tout glisse ensemble
 A('bou','bo','plast',B.lat([[0,-1.9],[1,-1.8],[1.25,-1.4],[1.2,-.7],[0,-.7]],'z',x,y,z),C);A('bou','bo','chr',B.lat([[.86,-.7],[.95,-.7],[.95,1.9],[.86,1.9],[.86,-.7]],'z',x,y,z),C);A('bou','bo','steel',B.cyl(.18,3.2,'z',x,y,z+1),C);
 const sp=[];for(let i=0;i<=90;i++){const a=i/90*PI*12;sp.push([x+.5*Math.cos(a),y+.5*Math.sin(a),z-.4+i/90*2])}A('bou','bo','silv',B.tube(sp,.05,180),C);
 A('res','bo','steel',B.lat([[0,2.35],[.72,2.35],[.78,2.6],[.78,3],[.7,3],[.7,2.7],[0,2.7]],'z',x,y,z),C);const rs=[];for(let i=0;i<=110;i++){const a=i/110*PI*8,r=.08+i/110*.56;rs.push([x+r*Math.cos(a),y+r*Math.sin(a),z+2.86])}A('res','bo','brow',B.tube(rs,.055,220),C);
 lamp('r1',[x,y,z+2.9],0xff4a18,3.4);lamp('r2',[x,y,z+2.9],0xffa040,1.5);
 // chargeur : corps, lames de côté, bout à ressort
 A('cha','ch','plast',B.lat([[0,-3.4],[1.3,-3.4],[1.5,-3],[1.5,-.8],[.95,-.5],[.95,2.6],[.5,3.2],[0,3.2]],'z',x,y,z),C);A('cha','ch','brass',B.cyl(.26,.9,'z',x,y,z+3.5),C);for(const s of[1,-1])A('cha','ch','silv',B.tube([[x+s*.9,y,z+.2],[x+s*1.06,y,z+1],[x+s*.9,y,z+1.9]],.1,14),C);A('cha','ch','cer',B.box(1.3,.5,.1,x,y,z-3.42,.05),C);A('cha','ch','bleu',B.box(1,.2,.12,x,y,z-3.46,.03),C);
 // fils et masse
 const fp=[BG,[-46,92,84],[-34,90,82],[-25,88.5,76],[x,y+.1,z+6]],fm=[[x+1.15,y-.3,z+5.4],[-18,85,76],[-8,81,86],[4,80,89]],al=[window.BAIE.PB,[-62,102,132],[-64,108,120],[-62,109,104],[-56,104,90],BG];
 A('fip','','red',B.tube(fp,.24,60));A('fip','','cer',B.box(.9,.5,1.3,x,y,z+5.9,.12));A('fim','','dark',B.tube(fm,.24,50));A('fim','','cer',B.box(.5,.9,1.3,x+1.15,y-.3,z+5.4,.12));A('mas','','brass',B.cyl(1.1,.35,'z',4,80,89));A('mas','','bolt',B.cyl(.6,.9,'z',4,80,88.6));A('mas','','pnt',B.box(9,7,.5,5,80,89.8,.2));A('ali','','red',B.tube(al,.5,60));
 window.BAIE.batterie(add,B,'bat');
 // boîte à fusibles, 11 dépassant ; boîte à gants ouverte
 CAB.fus(add,B,'bg',[11]);CAB.gant(add,B,'bg');CAB.couv(add,B,'bg');CAB.etiq(raw,H,'bg');lamp('f1',CAB.at(11,3),0xffa020,8);
 CAB.corps(add,B,H,'das');CAB.facade(add,B,'das',{gant:1,cig:1});
 A('rad','','bak',B.box(18.6,5.6,.6,-14,93.4,63.8,.3));A('rad','','steel',B.box(19.2,.3,1,-14,96.4,63.6,.08));A('rad','','steel',B.box(19.2,.3,1,-14,90.4,63.6,.08));
 // plafonnier et son fil
 const yr=f.roof(38);A('plf','','plast',B.box(15,2.2,7,0,yr-5.4,33,.8));A('plf','','lamp',B.box(11,1,5,0,yr-6.8,33,.4));lamp('pl',[0,yr-8,33],0xfff0c0,40);const pw=[BG,[-72,108,86],[-86,128,88],[-88,150,82],[-82,Math.min(yr-10,176),66],[-60,yr-5,50],[0,yr-4,36]];A('plf','','dark',B.tube(pw,.26,90));
 // multimètre : posé à côté, pointes amenées dans la prise
 const M=[-6,80.6,54];A('mul','','amb',B.box(9,15,3,0,0,0,1).rotateX(.35).translate(...M));A('mul','','bak',B.box(6.6,4,.4,0,4,-1.6,.2).rotateX(.35).translate(...M));A('mul','','plast',B.cyl(1.9,.9,'z',0,-1.4,-1.7).rotateX(.35).translate(...M));
 const c=document.createElement('canvas');c.width=256;c.height=140;const g=c.getContext('2d');g.fillStyle='#b9c7ae';g.fillRect(0,0,256,140);g.fillStyle='#16201a';g.font='800 84px "Courier New",monospace';g.textAlign='center';g.textBaseline='middle';g.fillText('12.4',118,76);g.font='800 34px Archivo,Arial';g.fillText('V',232,104);const t=new H.CanvasTexture(c),sc=new H.Mesh(new H.PlaneGeometry(6,3.3),new H.MeshBasicMaterial({map:t,toneMapped:false}));sc.geometry.rotateY(PI).translate(0,4,-1.86).rotateX(.35).translate(...M);raw('mul','',sc);
 const sonde=(k,m,a,b)=>{const o=a,d=b;A('mul',k,'steel',B.tube([o,[(o[0]*3+d[0])/4,(o[1]*3+d[1])/4,(o[2]*3+d[2])/4]],.09,4));A('mul',k,m,B.tube([[(o[0]*3+d[0])/4,(o[1]*3+d[1])/4,(o[2]*3+d[2])/4],d],.42,6))};
 sonde('mr','red',[x-.1,y+.1,z+4.1],[x-3,y+4,z-13]);A('mul','mr','red',B.tube([[x-3,y+4,z-13],[-22,86,48],[-14,76,48],[-7,75,51.6]],.16,40));
 sonde('mn','dark',[x+1.5,y-.9,z-.7],[x+5,y-3,z-11]);A('mul','mn','dark',B.tube([[x+5,y-3,z-11],[-13,78,48],[-5,75,51.6]],.16,40));
 sonde('mm','dark',[4,79.8,88],[6,82,78]);A('mul','mm','dark',B.tube([[6,82,78],[4,76,66],[-5,75,51.6]],.16,40));
 flow('al',al,1,0xffc21a,0xffc21a,6);flow('fp',fp,.7,0xffc21a,0xff6a45,6);flow('fm',fm,.7,0x9fd0e6,0x9fd0e6,6);flow('pw',pw,.8,0xffe9a8,0xffe9a8,7);
},
pose(st,api){const v=st.view,a=st.amt,i=st.li,E=REEL.ez;
 // bouton : sorti, enfoncé, puis relâché
 let d=0,h=0,o=0;if(v=='fon'){d=a<.12?0:a<.25?E((a-.12)/.13):a<.82?1:1-E((a-.82)/.1);if(d<0)d=0;h=a<.25?0:a<.82?Math.min(1,(a-.25)/.4):Math.max(.25,1-(a-.82)*3);o=a>.76?Math.min(1,(a-.76)/.06):0}
 api.i('bo').forEach(m=>m.position.z=C[2]-(1-d)*1.15+0);api.i('pig').forEach(m=>m.rotation.y=o*.16);api.i('pid').forEach(m=>m.rotation.y=-o*.16);if(h){api.lamp('r1',h*.9);api.lamp('r2',h*.8)}
 api.i('ch').forEach(m=>m.position.z=C[2]-(v=='exa'?(1-E(a))*7:0)+.1);
 api.i('mr').forEach(m=>m.visible=v=='chr'&&(i==3||i==4));api.i('mn').forEach(m=>m.visible=v=='chr'&&i==3);api.i('mm').forEach(m=>m.visible=v=='chr'&&i==4);
 if(v=='tout'){api.flow('al',.8);api.flow('fp',.9);api.flow('fm',.8);api.lamp('f1',.5)}
 if(v=='chr'){if(i==0){api.lamp('pl',.7);api.flow('pw',1)}if(i==1)api.lamp('f1',st.calm?.8:.5+.4*Math.sin(st.t*4));if(i==3||i==5)api.flow('fp',1);if(i==3)api.flow('fm',1);if(i==4)api.flow('fp',1)}
 if(v=='sha'){if(i==0){api.flow('fp',1);api.flow('fm',1)}if(i==1){api.flow('pw',1);api.lamp('pl',.7)}if(i>1)api.lamp('f1',.8)}
 if(v=='pan'&&i<3)api.lamp('f1',.8);if(v=='rem'&&i==2)api.flow('al',1)}})}
