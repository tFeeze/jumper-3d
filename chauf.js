// Chauffage : résistance et radiateur confirmés par des sources ; boîtier et volets selon le principe général.
{
const e=(x,y,z)=>[-16+x,52+y,138+z];
const P={
eng:['Moteur','Montré en simplifié. C’est lui qui fournit la chaleur.','Le détail est dans l’onglet Moteur.',1,''],
hea:['Radiateur de chauffage','Un petit radiateur traversé par l’eau chaude du moteur.','S’il fuit : tapis mouillé, odeur sucrée, vitres grasses. Un propriétaire l’a changé en 1 h sans climatisation. Avec climatisation, Citroën comptait 6,7 h et 636 € en 2007.',3,'rad'],
box:['Boîtier de chauffage','La boîte en plastique, sous le tableau de bord, où l’air se réchauffe.','Forme illustrée.',1,''],
blo:['Ventilateur','Il pousse l’air dans la cabine.','Protégé par le fusible 13, transparent, 25 A.',4,'ph2'],
res:['Résistance de ventilation','Elle freine le ventilateur pour donner les petites vitesses.','Elle est sous le tableau de bord, côté passager. Seule la vitesse 4 marche ? C’est elle, presque toujours.',2,'res'],
vol:['Volet de température','Il mélange air froid et air chaud.','Principe général. Commande par câble probable, non vérifiée.',1,''],
dis:['Volet de répartition','Il choisit : pare-brise, visage ou pieds.','Principe général.',1,''],
hos:['Durites','Elles apportent l’eau chaude à travers la cloison.','On les débranche depuis le compartiment moteur.',2,'rad'],
rob:['Robinet de chauffage','Il laisse passer plus ou moins d’eau chaude.','Un spécialiste cite des vannes de chauffage abîmées sur ce modèle. Place non vérifiée.',2,'tcn'],
buy:['Bouches d’air','L’air sort au pare-brise, au centre, sur les côtés et aux pieds.','Dessin illustré.',1,''],
cde:['Commandes','De gauche à droite : vitesse de 0 à 4, température, direction de l’air.','La réglette du dessous choisit l’air du dehors ou celui de la cabine. Air qui sent la fumée devant toi : passe sur la cabine.',4,'ph2']};
const PAN=[
{n:'Ça ne souffle que sur la vitesse 4',t:'La résistance',x:'En vitesse 4, le courant ne passe pas par la résistance. Si les vitesses 1 à 3 sont mortes, elle est grillée. Pièce peu chère, accessible côté passager.',src:'res',p:['res']},
{n:'Plus rien ne souffle',t:'Fusible ou moteur',x:'Fusible 13, transparent, 25 A. Puis le ventilateur.',src:'ph2',p:['blo']},
{n:'Le tapis passager est mouillé',t:'Radiateur de chauffage percé',x:'Touche et sens, sans goûter : le liquide de refroidissement est gras et sucré. L’eau de pluie n’a pas d’odeur.',src:'rad',p:['hea'],w:'Le liquide est toxique. Tiens enfants et animaux loin.'},
{n:'De l’air, mais froid',t:'Pas de chaleur',x:'Moteur chaud ? Touche les deux durites : l’une chaude, l’autre froide, l’eau ne passe pas. Bulle d’air, robinet ou radiateur bouché.',src:'tcn pur',p:['hos','rob']},
{n:'Les vitres s’embuent toujours',t:'Buée grasse',x:'Humidité dans les tapis, ou radiateur qui suinte. Le désembuage compte au contrôle technique.',src:'',p:['dis','hea']}];
const VS=['Arrêt','Vitesse 1','Vitesse 2','Vitesse 3','Vitesse 4'];
const W={
tout:{n:'Vue d’ensemble',p:null,g:1,see:{eng:.5},l:['hea','blo','hos','buy','cde'],s:'hea',t:'De la chaleur gratuite',x:'Le chauffage récupère l’eau chaude du moteur. Rien à brûler en plus. Il ne chauffe donc que quand le moteur est chaud.',src:'rad',cam:[[-14,98,106],[.7,.5,1],380]},
temp:{n:'Chaud ou froid',p:null,not:['eng'],see:{box:.16,buy:.5},l:['hea','vol','blo','rob'],s:'vol',c:'Bouton',v:s=>s.amt<.15?'froid':s.amt>.85?'chaud':'mélange',per:9,t:'Un simple mélange',x:'L’eau du moteur chauffe le petit radiateur. Un volet décide combien d’air passe dedans. Le reste passe à côté.',src:'',cam:[[-20,112,80],[-.3,.4,-1],165]},
vit:{n:'Les 4 vitesses',p:['blo','res','cde','box'],see:{box:.14},l:['blo','res','cde'],s:'res',list:VS.map((n,i)=>({n,p:['res'],t:n,x:i?i<4?`Le courant traverse ${4-i} partie${4-i>1?'s':''} de la résistance avant le ventilateur.`:'Courant direct : la résistance n’est plus utilisée. C’est pour ça qu’elle survit à la panne.':'Pas de courant.',src:'res'})),lt:'Choisis la vitesse',cam:[[-30,104,78],[-.45,.35,-1],130]},
dir:{n:'Où va l’air',p:null,not:['eng','hos','rob'],see:{box:.16},l:['dis','buy'],s:'dis',list:[['Pare-brise','Désembuer','Tout l’air monte au pare-brise. À essayer avant l’hiver.'],['Visage','De face','Bouches centrales et latérales.'],['Pieds','En bas','L’air chaud monte : c’est le réglage le plus confortable l’hiver.']].map(([n,t,x])=>({n,t,x,src:'',p:['dis']})),lt:'Choisis la direction',cam:[[-10,112,84],[-.25,.45,-1],220]},
pan:{n:'Pannes',p:null,not:['eng'],see:{box:.2},l:[],list:PAN,lt:'Que remarques-tu ?',s:'res',cam:[[-20,108,82],[-.35,.4,-1],190]},
dem:{n:'Démonter',p:null,not:['eng'],g:1,l:['cde','hea'],s:'hea',t:'',x:'',cam:[[-18,108,82],[-.4,.35,-1],240]}};
const S=[
['Tout est en place',[],'But : résistance, puis radiateur. Récit d’un propriétaire de Jumper 2.5 TD sans climatisation : 1 heure.','Moteur froid, batterie débranchée.','rad'],
['Résistance',['res'],'Côté passager, sous le tableau de bord. Une prise, deux vis.','Elle chauffe fort : attends si le ventilateur vient de tourner.','res',[[-52,96,78],[-.5,.1,-1],120]],
['Commandes et bas de planche',['cde'],'5 vis tiennent le bas de la planche de bord, d’après ce propriétaire.','Garde les vis par étape, dans des sachets.','rad',[[0,110,74],[-.2,.3,-1],170]],
['Durites',['hos','rob'],'Deux durites, côté moteur. Bouche les trous avec un chiffon.','Liquide chaud et toxique : circuit froid et ouvert avant.','rad',[[-34,110,100],[-.5,.5,1],190]],
['Radiateur de chauffage',['hea'],'Deux petites vis, puis il glisse sur le côté.','Mets une bassine et de vieux draps : il reste de l’eau dedans.','rad',[[-34,112,86],[-.5,.3,-1],170]],
['Ventilateur et volets',['blo','vol','dis'],'Il se dévisse sous le boîtier.','Remplis ensuite le circuit, chauffage à fond, et purge.','rad',[[-40,108,80],[-.5,.2,-1],180]],
['Boîtier et bouches',['box','buy'],'Il ne sort qu’avec la planche de bord entière.','Avec climatisation : circuit de gaz à faire vider par un pro d’abord.','rad',[[-14,112,82],[-.3,.35,-1],240]]];
const F={res:[-26,-10,-14],cde:[0,0,-30],hos:[0,20,24],rob:[0,20,24],hea:[-44,0,-6],blo:[-20,-30,-8],vol:[0,16,-22],dis:[0,20,-22],box:[0,-6,-44],buy:[0,26,-20]};
const COL={eng:0x8fa6ad,hea:0xff6a45,box:0x46606a,blo:0x43a6ff,res:0xffc21a,vol:0x5fb878,dis:0xd99ae0,hos:0xff9b6b,rob:0x8fe08a,buy:0x9fd0e6,cde:0xf4efe8};
const H=[-34,112,86];
VUE({id:'h',P,W,S,U:SRC,COL,F,sun:[-.3,.85,-.6],AN:{eng:[-16,98,138],hos:[-6,108,112],box:[-14,128,82]},
build({T,v3,add,B,RL,flow,lamp,engine,PI}){engine('eng');
 add('box','','plast',B.box(30,30,22,-36,110,82,4));add('box','','plast',B.box(28,24,20,-10,114,82,4));add('box','','plast',B.cyl(13,16,'y',-58,104,82));add('box','','plast',B.box(20,12,16,-10,99,80,3));for(const x of[-46,-26,-4])add('box','','plast',B.box(1.4,31,23,x,x>-10?114:110,82,.4));
 add('hea','','alu',B.box(18,17,4.4,...H,.5));for(let i=0;i<22;i++)add('hea','','alup',B.box(.25,16,5,H[0]-8+i*.76,H[1],H[2],.1));for(const s of[-1,1])add('hea','','plast',B.box(2.6,18.4,6,H[0]+s*10,H[1],H[2],.8));add('hea','','brass',B.cyl(1,10,'z',-30,116,93));add('hea','','brass',B.cyl(1,10,'z',-38,106,93));
 const bp=[-58,104,82];add('blo','','plast',B.cyl(6,8,'y',-58,92,82));add('blo','bl','plast',B.cyl(9.6,.8,'y',-58,97.6,82),bp);for(let i=0;i<26;i++)add('blo','bl','plast',B.box(.3,9.6,2,9.2,0,0,.1).rotateY(.5).translate(0,0,0).rotateY(i/26*2*PI).translate(-58,102.6,82),bp);add('blo','bl','plast',B.ring(9.4,.45,'y',-58,107.4,82),bp);
 add('res','','bak',B.box(7,1.6,6,-51,95.6,74,.4));for(let j=0;j<3;j++){const p=[];for(let i=0;i<=40;i++){const a=i/40*2*PI*5;p.push([-53.4+j*2.4+.8*Math.cos(a),96.6+i/40*5,74+.8*Math.sin(a)])}add('res','','bolt',B.tube(p,.16,90))}add('res','','plast',B.box(5,3,3.4,-51,93.2,74,.5));
 add('vol','vo','plast',B.box(.8,18,17,-23,112,82,.3),[-23,103,82]);add('vol','vo','steel',B.cyl(.6,20,'z',-23,103,82),[-23,103,82]);add('dis','di','plast',B.box(16,.8,15,-10,113,82,.3),[-10,113,82]);add('dis','di','steel',B.cyl(.6,19,'x',-10,113,82),[-10,113,82]);
 const h1=[e(24,36,4),[2,98,118],[-14,114,106],[-30,116,98]],h2=[[-38,106,98],[-42,98,108],[-44,82,122],e(-26,18,4)];for(const h of[h1,h2])add('hos','','rub',B.tube(h,1.3,60));add('rob','','brass',B.cyl(2.2,4,'x',-9,110.6,110));add('rob','','plast',B.box(2,4,2,-9,114,110,.5));
 // bouches
 const vent=(x,y,z,w,h,n=5)=>{add('buy','','plast',B.box(w,h,3,x,y,z,.8));for(let i=0;i<n;i++)add('buy','','dark',B.box(w-1.6,.5,1.2,x,y-h/2+1+(h-2)*i/(n-1),z-1.4,.15))};vent(-10,121,65,22,8);vent(-78,121,65,12,8);vent(66,121,65,12,8);for(const x of[-40,28]){add('buy','','plast',B.box(46,2,5,x,127.4,96,.6));for(let i=0;i<14;i++)add('buy','','dark',B.box(1.6,.5,3.4,x-20+i*3.1,128.4,96,.1))}
 const tb=(p,r)=>add('buy','','dark',B.tube(p,r,40));tb([[-10,124,82],[-10,124.6,90],[-24,126,94],[-40,126.4,96]],3);tb([[-10,124,82],[2,124.6,90],[16,126,94],[28,126.4,96]],3);tb([[0,118,80],[26,118,76],[50,120,72],[66,121,67]],3);tb([[-22,120,76],[-44,121,72],[-64,121,70],[-78,121,67]],3);tb([[-10,95,80],[-10,86,74],[-24,80,68]],3.4);tb([[-8,95,80],[4,86,76],[24,80,68]],3.4);
 add('cde','','dark',B.box(26,12,2.4,-10,105.4,64,1));add('cde','','bak',B.box(8,.8,.4,-3,100.8,62.7,.1));add('cde','','plast',B.box(1,1.4,.8,-5,100.8,62.4,.1));add('cde','','red',B.box(.9,.9,.3,-12.6,103.4,62.7,.1));for(let i=0;i<3;i++){for(const a of[-1.9,-.95,0,.95,1.9])add('cde','','cer',B.box(.7,.7,.2,-18+i*8+3.7*Math.sin(a),107+3.7*Math.cos(a),62.7,.1));const c=[-18+i*8,107,62];add('cde','kn'+i,'plast',B.cyl(2.9,2.4,'z',...c,2.6),c);add('cde','kn'+i,'cer',B.box(.4,2.2,.4,c[0],c[1]+1.4,c[2]-1.4,.1),c)}
 flow('e1',h1,1,0xff5a2a,0xff6a45,7);flow('e2',h2,1,0xffb27a,0x7fb8ff,7);
 const A=[[-58,128,92],[-58,114,84],[-58,104,82]];flow('a0',A,2,0x9fd0ff,0x9fd0ff,8);flow('ac',[[-52,104,82],[-46,108,83],[-34,112,86],[-26,114,84],[-14,113,82]],2,0x9fd0ff,0xff7a45,8);flow('af',[[-52,102,80],[-44,99,78],[-32,99.6,76],[-24,102,78],[-14,110,82]],2,0x9fd0ff,0x9fd0ff,8);
 [['d0',[[-10,114,82],[-10,124.6,90],[-24,126,94],[-40,127,96],[-42,146,92]]],['d0b',[[-10,114,82],[2,124.6,90],[16,126,94],[28,127,96],[30,146,92]]],['d1',[[-10,114,80],[-10,120,70],[-10,122,40]]],['d1b',[[-10,115,80],[26,118,76],[50,120,72],[66,121,67],[64,122,42]]],['d1c',[[-10,115,80],[-44,121,72],[-64,121,70],[-78,121,67],[-74,122,42]]],['d2',[[-10,112,82],[-10,95,80],[-10,86,74],[-26,78,66],[-30,66,54]]],['d2b',[[-8,112,82],[-8,95,80],[4,86,76],[24,80,68],[30,66,54]]]].forEach(([k,p])=>flow(k,p,1.8,0xff9a6a,0xffd0a0,8));
 for(let j=0;j<3;j++)lamp('r'+j,[-53.4+j*2.4,99,73],0xff5a20,7);
},
pose(st,api){const v=st.view,t=v=='temp'?st.amt:1,n=v=='vit'?st.li:3;this.r=(this.r||0)+(st.calm?0:.016*(v=='dem'||v=='pan'?0:n*3.2));api.i('bl').forEach(g=>g.rotation.y=this.r);api.i('vo').forEach(g=>g.rotation.z=.75-1.5*t+(t>.5?0:0));const d=v=='dir'?st.li:1;api.i('di').forEach(g=>g.rotation.x=[-.9,0,.9][d]||0);api.i('kn2').forEach(g=>g.rotation.z=1.4-n*.7);api.i('kn1').forEach(g=>g.rotation.z=1.4-2.8*t);api.i('kn0').forEach(g=>g.rotation.z=1-d);
 if(v=='tout'||v=='temp'){api.flow('e1',.9);api.flow('e2',.9)}if(/temp|dir|tout/.test(v)){api.flow('a0',1);if(t>.1)api.flow('ac',t);if(t<.9)api.flow('af',1-t)}if(v=='temp'||v=='tout')api.flow('d1',1);
 if(v=='dir')[['d0','d0b'],['d1','d1b','d1c'],['d2','d2b']][st.li].forEach(k=>api.flow(k,1.1));if(v=='vit'){if(n)api.flow('a0',n*.45);for(let j=0;j<3;j++)if(n&&n<4&&j<4-n)api.lamp('r'+j,.8)}}})}
