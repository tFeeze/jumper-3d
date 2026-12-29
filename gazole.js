// Gazole : trajet général d'un diesel à pompe rotative ; pièces confirmées par les forums et catalogues, places approchées.
{
const bo=()=>VAN.pompe=='bosch';
const P={
eng:['Moteur','Montré en simplifié.','Le détail est dans l’onglet Moteur.',1,''],
tan:['Réservoir','Il garde le gazole, sous le plancher.','Volume non confirmé : 80 litres revient souvent, sans document que j’aie pu vérifier. Place approchée.',1,''],
neck:['Trappe et goulotte','L’entrée du plein, puis le tuyau vers le réservoir.','La trappe est sur l’aile avant gauche d’après ta photo, fermée : ouvre-la pour confirmer. Le trajet du tuyau est illustré.',4,'ph2'],
pic:['Puisage et jauge','Le tuyau qui boit au fond et le flotteur qui mesure le niveau.','Niveau bloqué : souvent le flotteur.',1,''],
lig:['Tuyau d’arrivée','Il monte le gazole vers le moteur.','Une fissure n’y laisse pas toujours une flaque : elle laisse entrer de l’air.',1,''],
ret:['Tuyau de retour','Le gazole en trop repart au réservoir.','Il refroidit et graisse la pompe au passage.',1,''],
fil:['Filtre à gazole','Il retient saletés et eau.','Une vis en bas permet de vider l’eau. À changer si l’historique est inconnu.',2,'gaz dem'],
pri:['Pompe d’amorçage','Un gros bouton sur le filtre. On le pompe à la main pour chasser l’air.','Sa membrane fendue laisse entrer l’air : démarrage long le matin.',2,'gaz dem'],
pmp:[()=>'Pompe d’injection '+VAN.OPT.pompe[1][VAN.pompe],'Le cœur du circuit. Elle aspire, met sous pression et distribue.',()=>bo()?'Bosch ou Lucas : lis l’étiquette rivetée dessus avant de commander.':'Une Lucas et une Bosch ne partagent ni pièces ni pige de calage.',2,'pig vet'],
ev:['Électrovanne d’arrêt','Une petite vanne électrique. Contact coupé, elle ferme le gazole et le moteur s’arrête.','Morte : il ne démarre plus du tout. Un fil 12 V doit y arriver contact mis.',2,'vet'],
lin:['Tuyaux haute pression','Un par cylindre.','Ne les tords pas et ne les échange pas.',2,'gaz'],
inj:['Injecteurs','Ils pulvérisent le gazole dans la préchambre.','Raccord desserré d’un quart de tour : c’est ainsi qu’on finit de chasser l’air.',2,'gaz']};
const PAN=[
{n:'Long à démarrer le matin',t:'L’air entre la nuit',x:'Le gazole redescend vers le réservoir pendant la nuit. Pistes : membrane de la pompe d’amorçage, joint du filtre, durite fendue. Pompe à la main avant de démarrer : s’il part tout de suite, c’est ça.',src:'dem gaz',p:['pri','fil','lig']},
{n:'Le démarreur tourne, rien ne part',t:'Pas de gazole',x:'Écoute l’électrovanne : un petit « clac » au contact. Pas de clac : fusible, fil ou vanne. Ensuite : amorçage.',src:'vet',p:['ev','fil']},
{n:'Il broute et manque de force',t:'Filtre plein',x:'Filtre bouché ou plein d’eau. C’est la première chose à changer, et la moins chère.',src:'gaz',p:['fil']},
{n:'Ça sent le gazole',t:'Une fuite',x:'Cherche une zone humide et brillante autour de la pompe et du filtre. Le gazole abîme aussi les durites d’eau et les silentblocs.',src:'',p:['pmp','lin'],w:'Moteur tournant, ne cherche jamais une fuite avec la main.'},
{n:'Il ne s’arrête plus quand je coupe',t:'Le moteur continue',x:'L’électrovanne reste ouverte. Cale-le en 5e, frein serré, et fais-la changer.',src:'vet',p:['ev']},
{n:'J’ai mis de l’essence',t:'Mauvais carburant',x:'Ne tourne même pas la clé. Fais vidanger le réservoir.',src:'',p:['tan'],w:'L’essence ne graisse pas la pompe : elle se détruit.'}];
const W={
traj:{n:'Trajet du gazole',p:null,g:1,see:{eng:.35},l:['tan','fil','pmp','inj','ret'],s:'tan',re:1,t:'Du réservoir aux injecteurs',x:'Orange : le gazole monte. Jaune : le trop-plein redescend. Pas de pompe électrique trouvée pour ce moteur : la pompe d’injection aspire toute seule.',src:'gaz',cam:()=>[[20,60,60],[.95,.6,.55],520]},
avt:{n:'Sous le capot',p:null,not:['tan','neck','pic'],see:{eng:.2},l:['fil','pri','pmp','ev','lin','inj'],s:'pmp',t:'Filtre, pompe, injecteurs',x:'Le gazole propre entre dans la pompe. Elle l’envoie à un seul injecteur à la fois, dans l’ordre des cylindres.',src:'gaz pig',cam:[[-6,82,140],[.15,.6,1],200]},
amo:{n:'Amorcer à la main',p:['tan','fil','pri','pmp','lig','ev','lin','inj'],l:['pri','fil','pmp'],see:{fil:.45},s:'pri',c:'Air chassé',per:9,t:'Chasser l’air',x:'Après un filtre neuf ou une panne sèche : ouvre la vis de purge, pompe jusqu’à ne plus voir de bulles, referme. Puis desserre les raccords des injecteurs et fais tourner le démarreur. Méthode trouvée dans une rubrique C35, à confirmer pour ton Jumper.',src:'gaz',cam:[[8,94,124],[.5,.35,1],120]},
arr:{n:'Couper le moteur',p:['pmp','ev','lin','inj','eng'],see:{eng:.12},l:['ev','pmp'],s:'ev',c:'Clé',v:s=>s.amt<.5?'contact mis':'contact coupé',per:7,t:'Un diesel s’arrête par le gazole',x:'Il n’a pas d’étincelle à couper. La clé ferme l’électrovanne, le gazole n’arrive plus, le moteur s’éteint.',src:'vet',cam:[[-24,74,150],[.25,.5,1],120]},
pan:{n:'Pannes',p:null,not:['tan','neck','pic'],see:{eng:.25},l:[],list:PAN,lt:'Que remarques-tu ?',s:'fil',cam:[[-2,84,136],[.35,.55,1],240]},
dem:{n:'Démonter',p:null,g:1,see:{eng:.5},l:['fil','tan'],s:'fil',t:'',x:'',re:1,cam:()=>[[10,70,90],[.8,.55,.8],430]}};
const S=[
['Le circuit est complet',[],'But : filtre d’abord, puis injecteurs, pompe et réservoir. Ordre général.','Pas de cigarette, pas de flamme, un extincteur à portée. Gants : le gazole irrite.',''],
['Filtre',['fil','pri'],'Vide l’eau par la vis du bas, puis change la cartouche et son joint.','Place un bac : le gazole attaque les durites et le bitume.','gaz',[[18,98,112],[.6,.4,1],150]],
['Tuyaux haute pression',['lin'],'Repère-les. Deux clés : une tient, l’autre tourne.','Moteur arrêté depuis longtemps. Un jet haute pression traverse la peau.','gaz',[[-10,84,146],[.2,.55,1],170]],
['Injecteurs',['inj'],'Fais-les contrôler par un spécialiste avant de les remplacer.','Une rondelle d’étanchéité neuve sous chacun.','',[[-14,92,142],[.2,.6,1],160]],
['Électrovanne',['ev'],'Un fil, puis elle se dévisse.','Propreté : un grain de sable tue la pompe.','vet',[[-24,76,152],[.3,.5,1],120]],
['Pompe d’injection',['pmp'],'Sa position règle l’avance : marque-la d’un trait avant de dévisser.','Courroie de distribution à déposer d’abord. Travail de pro si tu n’as pas les piges.','dis pig',[[-28,72,152],[.3,.45,1],150]],
['Réservoir',['tan','neck','pic','lig','ret'],'Vide-le, débranche la goulotte, descends-le sur un cric avec une planche.','Plein, il pèse très lourd. Chandelles obligatoires, dehors ou porte ouverte.','',[[30,40,-10],[.9,.15,.6],330]]];
const F={fil:[12,28,14],pri:[12,40,14],lin:[0,34,20],inj:[0,30,14],ev:[0,14,26],pmp:[0,-4,44],tan:[0,-34,0],neck:[44,10,0],pic:[0,-34,0],lig:[0,-24,0],ret:[0,-24,0]};
const COL={eng:0x8fa6ad,tan:0xffb02e,neck:0xd99a2e,pic:0x6fc3ff,lig:0xff8a3a,ret:0xffd76a,fil:0x8fe08a,pri:0xffc21a,pmp:0x5fb878,ev:0xff5a45,lin:0xffb02e,inj:0x43a6ff};
VUE({id:'f',opts:['pompe'],P,W,S,U:SRC,COL,F,AN:{eng:[-16,98,138],lig:[30,40,44],ret:[34,46,70],lin:[-14,88,152],pmp:[-30,72,152]},
build({T,v3,add,B,RL,flow,e,engine,PI}){engine('eng');
 add('tan','','plast',B.box(44,24,84,16,34,-12,6));for(const z of[-34,10])add('tan','','steel',B.box(47,25.5,3,16,34,z,2));add('tan','','plast',B.cyl(8,2,'y',16,47,6));
 add('neck','','rub',B.tube([[33,42,22],[48,46,36],[64,54,54],[76,70,72],[82,88,92],[86,93,112],[91,93.5,119]],2.7,70));add('neck','','plast',B.cyl(4.4,3,'x',92,93.6,120));add('neck','','car',B.box(.8,21,22,97.6,93,121,1.6));add('pic','','plast',B.cyl(1,20,'y',16,37,6));add('pic','','steel',B.tube([[16,30,6],[24,32,14],[30,38,20]],.25,16));add('pic','','rub',B.cyl(2.2,4,'x',31,39,21));
 const fi=[18,92,110],zt=e(-22,14,14),pz=[-32,66,152];
 add('fil','','alu',B.cyl(5.4,3,'y',fi[0],fi[1]+7,fi[2]));add('fil','','filt',B.cyl(5,12,'y',...fi));add('fil','','plast',B.cyl(1.4,2.4,'y',fi[0],fi[1]-7,fi[2]));add('fil','','steel',B.box(12,8,1,fi[0],fi[1]+8,fi[2]-6.4,.3));add('pri','','rub',B.lat([[0,0],[3,0],[3.2,.6],[3.2,2.6],[2.6,3.4],[0,3.6]],'y',fi[0],fi[1]+8.4,fi[2]),undefined);add('pri','bt','plast',B.cyl(2.6,1.6,'y',fi[0],fi[1]+12.6,fi[2]));add('pri','','steel',B.bolt(fi[0]+4,fi[1]+8.4,fi[2]+1,'y',.6));
 const[x,y,z]=[-30,66,152];add('pmp','@bosch','alu',B.box(11,10,8.4,x,y,z,1.6));add('pmp','@bosch','steel',B.cyl(3.6,3.6,'x',x+7.2,y,z));add('pmp','@lucas','alup',B.cyl(4.9,11,'x',x,y,z));add('pmp','@lucas','steel',B.cyl(3.4,3,'x',x+7,y,z));add('pmp','@lucas','alu',B.box(6,4,6,x,y+5,z,1));add('pmp','','alu',B.cyl(5,2,'x',x-7,y,z));add('pmp','','steel',B.cyl(7,2.6,'x',x-10,y,z));add('ev','','brass',B.cyl(1.3,2,'y',x+5,y+5.6,z));add('ev','','steel',B.cyl(1.5,3.6,'y',x+5,y+8.2,z));add('ev','','rub',B.tube([[x+5,y+10,z],[x+4,y+16,z-1],[x-2,y+20,z-5],[x-4,y+20,z-12]],.3,24));add('ev','','dark',B.box(2.6,1.8,2.6,x-4,y+20,z-11.4,.3));
 const l0=[[20,46,6],[34,48,26],[36,48,60],[34,52,90],[28,74,102],[23,96,110]],l1=[[13,99,110],[4,102,120],[-6,92,146],[-20,76,156],[x+2,y+5,z]],r0=[[x-2,y+5,z],[-24,84,158],[-2,104,140],[8,104,112],[30,74,98],[40,50,88],[40,46,50],[38,46.6,20],[26,48.6,6],[18,48.4,2]];
 add('lig','w:tan+fil','line',B.tube(l0,.55,90));add('lig','w:fil+pmp','rub',B.tube(l1,.8,60));add('ret','w:pmp+tan','line',B.tube(r0,.4,120));flow('a',l0,1,0xff8a3a,0xff8a3a,7);flow('b',l1,1.1,0xff8a3a,0xff8a3a,6);flow('r',r0,.8,0xffe27a,0xffe27a,7);
 [-15.3,-5.1,5.1,15.3].forEach((d,i)=>{const a=i*PI/2+.6,o=[x+9,y+2.1*Math.sin(a),z+2.1*Math.cos(a)],q=e(d,34.8,11.6),p=[o,[o[0]+3+i,o[1]+1,o[2]+1],[(o[0]+q[0])/2,q[1]-7+i,155-i*.4],[q[0],q[1]+2.4,q[2]+3],q];add('lin','','line',B.tube(p,.36,60));for(const k of[o,q])add('lin','','steel',B.cyl(.8,1.5,'y',...k));flow('g'+i,p,.75,0xffb02e,0xff5a22,4);
  const j=e(d,30.5,8.6);add('inj','','steel',B.lat([[0,-5],[.6,-5],[.9,-1],[1.2,-.8],[1.2,3],[.9,3.2],[.9,5],[0,5]]).rotateX(.62).translate(...j));add('inj','','brass',B.cyl(1.5,1.1,'y').rotateX(.62).translate(...j))});
 // bulles d'air
 for(let i=0;i<14;i++)add('pri','bu'+i,'glass',new T.SphereGeometry(.45+.35*(i%3)/2,14,10).translate(fi[0]+3.2*Math.cos(i*2.4),fi[1]-4+i%6,fi[2]+3.2*Math.sin(i*2.4)),[fi[0]+3.2*Math.cos(i*2.4),fi[1]-4+i%6,fi[2]+3.2*Math.sin(i*2.4)]);
},
see:(s,p,k)=>!k.startsWith('bu')||s.view=='amo'&&+k.slice(2)<14*(1-s.amt),
pose(st,api){const v=st.view,on=v=='arr'?st.amt<.5:/traj|avt/.test(v);if(on){api.flow('a',1);api.flow('b',1);api.flow('r',.7);api.flow('g'+[0,2,3,1][Math.floor(st.t*1.6)%4],2.4)}
 if(v=='amo'){api.flow('a',.8);if(st.amt>.3)api.flow('b',.8);const n=Math.floor((1-st.amt)*14);if(this.n!=n){this.n=n;api.vis()}}const q=v=='amo'?Math.max(0,Math.sin(st.t*5)):0;api.i('bt').forEach(g=>g.position.y=-1.4*q);for(let i=0;i<14;i++)api.i('bu'+i).forEach(g=>g.position.y=92-5+((i*.9+st.t*2.2)%9))}})}
