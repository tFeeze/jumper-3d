// Électricité : fusibles de cabine lus sur l'étiquette du fourgon, gros fusibles d'après deux relevés de Boxer. Places des organes et tracé des câbles approchés.
{
const e=(x,y,z)=>[-16+x,52+y,138+z];
const P={
eng:['Moteur','Montré en simplifié.','Le détail est dans l’onglet Moteur.',1,''],
bat:['Batterie','La réserve de courant : 12 volts.','L’étiquette dit 12 V, 80 Ah, 740 A. Un propriétaire du même modèle a monté 100 Ah : la tienne est un peu plus petite. À droite du fourgon, derrière le phare. Je ne lis toujours pas les signes + et − : cherche-les avant de toucher. L’eau qui stagne autour ronge la tôle.',4,'ph2 ph lon'],
mas:['Masses','Les câbles qui relient la batterie à la caisse et au moteur : le chemin du retour.','Une masse oxydée donne des pannes bizarres partout à la fois. À nettoyer en premier.',1,''],
alt:['Alternateur','Il fabrique le courant quand le moteur tourne, et recharge la batterie.','Bonne charge : entre 13,8 et 14,5 V aux bornes, moteur tournant. Repère général.',1,''],
sta:['Démarreur','Un moteur électrique puissant qui lance le moteur diesel.','Un seul « clac » sans rotation : batterie faible, cosse sale ou démarreur usé.',1,''],
rel:['Boîtier de préchauffage','Il envoie le courant aux bougies pendant quelques secondes.','Fusible 16, 5 A, dans la cabine : sans doute la commande. Les relevés du Boxer ajoutent un gros fusible de 50 A sous le capot.',4,'ph2 fu1 fu2'],
glo:['Bougies de préchauffage','Quatre petites résistances qui rougissent.','Une panne se mesure en deux minutes avec un multimètre.',2,'dem'],
evs:['Électrovanne de pompe','Elle ouvre le gazole quand tu mets le contact.','Pas de 12 V dessus : le moteur ne partira pas.',2,'vet'],
bm:['Fusibles du compartiment moteur','Les gros calibres, à côté de la batterie d’après les sources. Je ne vois pas la boîte sur tes photos : sa place exacte reste à trouver.','Numéros relevés sur le Boxer. Ta boîte de cabine ne suit pas ces relevés : vérifie avant de t’y fier.',1,'fu1 fu2'],
bg:['Boîte à fusibles de la cabine','18 fusibles, avec leur étiquette orange.','Numéros, lettres et couleurs lus sur ta photo. Elle est dans la boîte à gants : c’est toi qui l’as dit. Hauteur approchée.',4,'ph2 toi fd2'],
cle:['Contacteur à clé','Il distribue le courant : contact, préchauffage, démarrage.','La clé doit revenir seule après le démarrage.',1,''],
cbn:['Compteur','Trois cadrans et des voyants.','Contact mis, tous les voyants s’allument. S’il en manque un, quelqu’un a peut-être retiré l’ampoule.',1,''],
pha:['Phares','Croisement et route.','Croisement : fusibles 7 et 8. Route : 9 et 10. Tous de 10 A. Un bouton de 0 à 3 règle leur hauteur depuis la cabine.',4,'ph2'],
cli:['Clignotants avant','Le bloc clair et strié, à côté des phares.','Rythme rapide d’un côté : une ampoule est morte. Fusible 1, 10 A.',4,'ph2'],
fea:['Feux arrière','Position, stop, clignotant, recul, brouillard.','Une masse mauvaise fait clignoter tout le bloc. La place de chaque ampoule dans le bloc est à vérifier sur le tien.',2,'ph2'],
ess:['Moteur d’essuie-glace','Il pousse les balais.','Fusible 3, 15 A, partagé avec le lave-glace.',4,'ph2'],
aut:['Trou de l’autoradio','Vide sur tes photos : aucun poste.','Regarde les fils au fond avec une lampe. Coupés et sans isolant : à protéger tout de suite. Le détail est dans l’onglet Radio.',4,'ph2'],
fai:['Câbles et faisceau','Le réseau de fils.','Tracé illustré, pas un schéma électrique.',1,'']};
const PAN=[
{n:'Rien ne se passe à la clé',t:'Batterie ou cosses',x:'Allume les phares : faibles, la batterie est vide. Forts, regarde cosses, masses et contacteur.',src:'',p:['bat','mas','cle']},
{n:'Un clac, puis rien',t:'Il manque du courant',x:'Nettoie et serre les cosses. Puis essaie avec des câbles. Toujours clac : démarreur.',src:'',p:['sta','bat']},
{n:'Il tourne bien mais ne part pas',t:'Gazole ou préchauffage',x:'12 V à l’électrovanne contact mis ? 12 V aux bougies pendant le voyant ?',src:'vet dem',p:['evs','glo','rel']},
{n:'Voyant de batterie allumé en roulant',t:'Plus de charge',x:'Courroie d’accessoires, puis alternateur. Tu roules sur la réserve.',src:'',p:['alt']},
{n:'Batterie vide après une nuit',t:'Quelque chose consomme',x:'Commence par les ajouts et les fils coupés, il y en a sur tes photos. Débranche-les un par un.',src:'ph2',p:['aut','bat']},
{n:'Les feux arrière font n’importe quoi',t:'Mauvaise masse',x:'Tu freines et le clignotant s’allume faiblement : nettoie la masse du bloc.',src:'',p:['fea','mas']},
{n:'Un fusible regrille aussitôt',t:'Court-circuit',x:'Un fil frotte contre la tôle. Cherche, ne force pas.',src:'',p:['bm','bg'],w:'Jamais un fusible plus gros : le fil brûlerait à sa place.'}];
const FU=window.CAB.FU,GF=[
[1,'60 ou 80','Alimentation de la cabine'],[2,'50','Préchauffage'],[3,'30','Clé et démarrage'],[6,'40','Ventilateur du radiateur, petite vitesse'],[7,'40 ou 60','Ventilateur du radiateur, grande vitesse']];
const FX=[
['Veilleuses',['pha','fea'],'Les petites lumières. Fusibles 5 et 6, 7,5 A. Bouton rond à gauche du volant, position du milieu.'],['Croisement',['pha'],'Fusibles 7 et 8, 10 A. Un par phare : on ne perd jamais les deux d’un coup.'],['Route',['pha'],'Fusibles 9 et 10, 10 A. Un par phare.'],['Clignotant gauche',['cli','fea'],'Fusible 1, 10 A. Il sert aussi au feu de recul : les deux en panne ensemble, c’est lui. Vérifie aussi le petit répétiteur de l’aile.'],['Stop',['fea'],'Fusible 17, 20 A, avec les feux de détresse. Demande à quelqu’un d’appuyer sur la pédale et regarde derrière.'],['Recul',['fea'],'Fusible 1, 10 A. Contact mis, marche arrière.'],['Brouillard arrière',['fea'],'Fusible 14, calibre brun de 7,5 A. Touche marquée d’un feu, à gauche du volant.']];
const M=[['Batterie au repos','12,6 V','Contact coupé depuis une heure. Sous 12,2 V, elle est à moitié vide.',['bat']],['Pendant le démarrage','plus de 9,6 V','Si la tension s’écroule, la batterie est morte.',['bat','sta']],['Moteur tournant','13,8 à 14,5 V','En dessous : l’alternateur ne charge plus. Au-dessus : il surcharge.',['alt','bat']],['Bougies de préchauffage','12 V quand le voyant est allumé','Rien : fusible 16, gros fusible sous le capot, ou boîtier.',['glo','rel']],['Électrovanne','12 V contact mis','Rien : la pompe ne recevra pas de gazole.',['evs']]];
const W={
tout:{n:'Vue d’ensemble',p:null,g:1,re:1,see:{eng:.3},l:['bat','alt','sta','bm','bg','fea','pha'],s:'bat',t:'Une réserve, une usine, des consommateurs',x:'La batterie stocke, l’alternateur fabrique, tout le reste consomme. Chaque départ passe par un fusible.',src:'ph2 ph',cam:()=>[[10,70,40],[.95,.5,.9],VAN.F.L*1.6]},
lan:{n:'Démarrer',p:['bat','bm','bg','sta','cle','rel','glo','evs','mas','eng','fai'],see:{eng:.16},l:['cle','rel','glo','evs','sta','bat'],s:'cle',c:'Clé',v:s=>s.amt<.12?'coupé':s.amt<.6?'préchauffage':'démarreur',per:9,t:'Trois temps dans une seule clé',x:'Contact : l’électrovanne ouvre le gazole et les bougies chauffent. Voyant éteint : tu tournes, le démarreur lance le moteur.',src:'dem vet',cam:[[-8,84,128],[.65,.6,1],255]},
chg:{n:'Recharger',p:['bat','bm','alt','mas','eng','fai'],see:{eng:.2},l:['alt','bat','mas'],s:'alt',c:'Moteur',v:s=>s.amt<.3?'arrêté':'tourne',per:7,t:'Le moteur recharge la batterie',x:'Arrêté : les feux vident la batterie. Tournant : la courroie entraîne l’alternateur et le courant repart vers elle.',src:'',cam:[[-22,76,150],[.3,.55,1],225]},
feu:{n:'Les feux',nh:1,p:['pha','cli','fea','fai','bat','bm','bg'],g:1,re:1,back:1,l:[],s:'pha',list:FX.map((q,i)=>({n:q[0],t:q[0],x:q[2],p:q[1],src:'ph2',cam:()=>/Stop|Recul|Brouillard/.test(q[0])?[[0,90,VAN.F.ZT+40],[.6,.3,-1],430]:[[0,80,140],[.6,.3,1],430]})),lt:'Allumer',cam:[[0,80,140],[.6,.3,1],430]},
fus:{n:'Les fusibles',nh:1,p:['bm','bg'],back:1,l:[],s:'bg',list:[...FU.map(f=>({n:`${f[0]}. ${f[4]}`,t:`Fusible ${f[0]}, ${f[2]} A`,x:`${f[5]} Grillé, le petit fil au centre est coupé. Remplace-le par le même calibre, jamais plus gros.`,p:['bg'],src:'ph2 fd2',cam:[[-52,111,66],[.1,.3,-1],54]})),...GF.map(q=>({n:`Sous le capot : ${q[2]}`,t:`N° ${q[0]}, ${q[1]} A, à vérifier`,x:'Ces gros fusibles viennent d’un relevé de Boxer. Ta boîte de cabine est numérotée autrement que la sienne : ces numéros peuvent être faux chez toi. Je n’ai pas repéré la boîte sur tes photos.',p:['bm'],src:'fu1 fu2',cam:[[-65,103,120],[.2,.9,.5],80]}))],lt:'Quel fusible ?',cam:[[-52,111,66],[.1,.3,-1],54]},
mes:{n:'Mesurer',p:['bat','bm','bg','cle','fai','alt','sta','glo','rel','evs','eng','mas'],see:{eng:.16},back:0,l:[],s:'bat',list:M.map(q=>({n:q[0],t:q[1],x:q[2]+' Règle ton multimètre sur 20 V continu, noir sur la borne moins.',p:q[3],src:''})),lt:'Où mesurer ?',cam:[[-14,80,142],[.4,.6,1],245]},
pan:{n:'Pannes',p:null,re:1,see:{eng:.2},l:[],list:PAN,lt:'Que remarques-tu ?',s:'bat',cam:()=>[[10,70,40],[.95,.55,.9],VAN.F.L*.95]},
dem:{n:'Démonter',p:null,g:1,re:1,see:{eng:.45},l:['bat'],s:'bat',t:'',x:'',cam:[[10,80,130],[.6,.5,1],330]}};
const S=[
['Tout est branché',[],'Ordre général. Il te faut un multimètre à 15 €, une brosse et des photos.','Retire montre et bague : un court-circuit sur une batterie brûle au métal rouge.',''],
['Batterie',['bat','mas'],'Borne moins d’abord, puis plus. Au remontage : plus d’abord, puis moins.','Elle pèse lourd et contient de l’acide. Garde-la droite.','',[[-64,84,152],[.75,.6,1],170]],
['Alternateur',['alt'],'Détends la courroie, repère les fils.','Batterie débranchée, sans exception : son gros fil est toujours sous tension.','',[[-34,50,152],[-.5,.3,1],170]],
['Démarreur',['sta'],'Il se dévisse de la cloche de boîte.','Fourgon sur chandelles si tu passes par-dessous. Il est lourd.','',[[14,44,158],[.4,.2,1],170]],
['Préchauffage',['glo','rel'],'Moteur tiède. Teste avant de dévisser.','Une bougie qui force casse dans la culasse. Dégrippant, patience, et stop si ça bloque.','dem',[[-10,90,146],[.2,.6,1],170]],
['Phares et clignotants',['pha','cli'],'Débranche la prise, change l’ampoule sans toucher le verre.','Fais régler la hauteur : c’est contrôlé au contrôle technique.','ph2',[[0,82,190],[.4,.3,1],330]],
['Feux arrière',['fea'],'Deux vis ou écrous derrière le bloc. Nettoie les contacts verts.','Contact coupé.','',()=>[[0,95,VAN.F.ZT],[.4,.3,-1],360]],
['Compteur, fils de radio et essuie-glace',['cbn','aut','ess'],'Déclipse doucement, photographie chaque prise.','Batterie débranchée. Ne remonte jamais un fil sans isolant.','',[[20,122,80],[-.2,.5,-1],240]]];
const F={bat:[-20,36,0],mas:[-14,24,8],alt:[-24,-8,24],sta:[20,-12,32],glo:[0,28,20],rel:[0,28,0],pha:[0,0,40],cli:[0,0,40],fea:[0,0,-40],cbn:[0,10,-34],aut:[0,-6,-40],ess:[0,34,20]};
const COL={eng:0x8fa6ad,bat:0xffc21a,mas:0x8fa6ad,alt:0x5fb878,sta:0xff6a45,rel:0xffb27a,glo:0xff9b3d,evs:0xd99ae0,bm:0x43a6ff,bg:0x6fc3ff,cle:0xf4efe8,cbn:0x46606a,pha:0xffe9a8,cli:0xffb02e,fea:0xff5a45,ess:0x8fd6c4,aut:0xb7e08a,fai:0xe3703f};
VUE({id:'e',P,W,S,U:SRC,COL,F,AN:{bg:[-52,94,54],eng:[-16,98,138],fai:()=>[62,58,VAN.F.ZR+100],mas:[-48,78,174],pha:[36,90,196],cli:[66,90,186],fea:()=>[88,118,VAN.F.ZT],glo:[-6,94,150]},
build({T,v3,add,raw,B,RL,flow,lamp,engine,mix,PI,F:f}){engine('eng');const Z=f.ZT;
 // batterie : 35 × 17 × 20
 const BA=window.BAIE;BA.batterie(add,B);
 // masses
 const nb=BA.NB,pb=BA.PB,m1=[nb,[-55,92,177],[-46,74,174],[-30,56,167],[-14,56,158],[-10,62,148.5]],m2=[nb,[-62,92,176],[-72,76,175],[-81,66,166]];add('mas','','dark',B.tube(m1,.8,50));add('mas','','dark',B.tube(m2,.7,40));add('mas','','brass',B.cyl(1.5,.5,'y',-81,66,166));add('mas','','brass',B.cyl(1.5,.6,'z',-10,62,147.6));
 // alternateur
 const al=[-34,44,152];add('alt','','alu',B.lat([[2,-7],[6.6,-6.4],[7.2,-5],[7.2,5],[6.6,6.4],[2,7]],'x',...al));add('alt','','iron',B.cyl(7.5,4,'x',...al));for(let i=0;i<12;i++)add('alt','','dark',B.box(1.6,.6,2.2,al[0]+5,al[1]+7*Math.cos(i*PI/6),al[2]+7*Math.sin(i*PI/6),.2).translate(0,0,0));add('alt','ro','steel',B.cyl(3.2,3,'x',al[0]-9,al[1],al[2]),al);add('alt','ro','plast',B.lat([[1,0],[6,0],[6,.5],[1,.5]],'x',al[0]-7.8,al[1],al[2]),al);add('alt','','bolt',B.bolt(al[0]+7,al[1]+3,al[2]+3,'x',.7,1.4));
 // démarreur
 const sd=[16,42,154];add('sta','','iron',B.cyl(4.4,17,'x',sd[0]-4,...sd.slice(1)));add('sta','','alu',B.cyl(4.8,5,'x',sd[0]+6.6,...sd.slice(1),3.6));add('sta','','steel',B.cyl(2.6,10,'x',sd[0]-1,sd[1]+7,sd[2]+1));add('sta','','bolt',B.cyl(.7,2,'x',sd[0]-7,sd[1]+8,sd[2]+1));add('sta','pg','steel',B.cyl(2,2.4,'x',sd[0]+10,...sd.slice(1)),sd);
 // préchauffage
 const rl=[34,98,116];add('rel','','plast',B.box(8,7,4,...rl,.8));add('rel','','bolt',B.bolt(rl[0]-2,rl[1]-4,rl[2],'y',.5,-1));const G=[-15.3,-5.1,5.1,15.3].map(d=>e(d,27,12));for(const g of G){add('glo','','steel',B.cyl(.7,7,'z',...g));add('glo','','brass',B.cyl(1,1.4,'z',g[0],g[1],g[2]+3))}const bus=G.map(g=>[g[0],g[1]+.6,g[2]+5]);add('glo','','brass',B.tube(bus,.35,20));
 const ev=[-25,74.6,152];add('evs','','brass',B.cyl(1.3,2,'y',ev[0],ev[1]-3,ev[2]));add('evs','','steel',B.cyl(1.5,3.6,'y',...ev));
 // boîtes à fusibles
 const Fz=(p,o,nx,ny,tilt)=>{const g=[];const q=(m,h)=>add(p,'',m,h.rotateX(tilt).translate(...o));q('plast',B.box(nx*2.6+3,2.4,ny*3.4+3,0,-1.4,0,.8));const cs=['red','amb','sky','ok','cream','lamp'];for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)q(['red','amb','sky','ok','cer'][(i*3+j*2+nx)%5],B.box(1.5,1.7,2.5,(i-(nx-1)/2)*2.6,.5,(j-(ny-1)/2)*3.4,.2))};
 Fz('bm',BA.FUS,7,3,0);const CB=window.CAB;CB.fus(add,B,'bg');CB.gant(add,B,'bg');CB.couv(add,B,'bg');CB.etiq(raw,T,'bg');
 // clé, combiné, radio, essuie-glace
 const ck=[34,102,56];add('cle','','steel',B.cyl(2,5,'x',ck[0]-1,...ck.slice(1)));add('cle','ke','steel',B.box(3,.4,1.6,ck[0]-5,ck[1],ck[2],.1),ck);add('cle','ke','plast',B.box(4,1,3.4,ck[0]-8,ck[1],ck[2],.5),ck);
 CB.compteur(add,raw,B,T,'cbn');
 add('aut','','dark',B.box(20.6,7.6,1,-14,93.4,64.6,.6));add('aut','','bak',B.box(18.2,5.2,1.2,-14,93.4,64.3,.3));for(const[i,m]of[[0,'red'],[1,'bleu'],[2,'dark']])add('aut','',m,B.tube([[-8-i*4,95,78],[-9-i*4,94,70],[-10-i*3.4,92.4,64]],.3,16));
 BA.moteurEssuie(add,B,'ess');f.balais().forEach(b=>{b.g(B).forEach(([m,g])=>add('ess','',m,g));add('ess','','steel',B.tube([[26,116,120],[(26+b.p[0])/2+2,118,119],[b.p[0],120.5,b.p[2]-1],b.p],.7,20))});
 // feux
 const LT={};for(const s of[1,-1]){for(const[m,g,p]of f.optique(B,s))add(p,'',m,g);const a=[s*57,81.8,185.4],c=[s*80,82,181];add('pha','','cer',B.cyl(1.6,3,'z',a[0],a[1],187.4));add('pha','','dark',B.box(4.4,3.4,2.6,...a,.5));add('cli','','lamp',new T.SphereGeometry(1.5,16,12).translate(c[0],c[1],c[2]+3.4));add('cli','','brass',B.cyl(1.2,3,'z',c[0],c[1],c[2]+1));add('cli','','dark',B.cyl(1.9,2,'z',c[0],c[1],c[2]-1));LT[s]={a:[a[0],a[1],a[2]-1],c:[c[0],c[1],c[2]-1.6]};
  for(const[m,g]of f.feux(B,s))add('fea','',m,g);add('fea','','plast',B.box(3,41,8,s*92.4,99.5,Z+4.6,.8));LT[s].r=[s*91,96,Z+5]}
 // faisceau et courants
 const w=(p,k,r=.45,m='dark')=>{add('fai','w:'+k,m,B.tube(p,r,Math.max(30,p.length*18)));return p};
 const BM=[-65,103,124],BG=[-52,99,74.6],CK=[36,102,58];
 const a1=w([pb,[-61,101,134],[-63,106,130],BM],'bat+bm',.8,'red'),a2=w([pb,[-50,94,141],[-44,72,158],[-24,50,170],[0,46,164],[9,50,155]],'bat+sta',.9,'red'),a3=w([[-26,46,154],[-36,52,166],[-47,70,162],[-51,90,148],pb],'alt+bat',.8,'red'),a4=w([BM,[-62,111,112],[-56,106,92],BG],'bm+bg'),a5=w([BG,[-20,99,86],[20,100,78],CK],'bg+cle'),a6=w([BM,[-48,110,117],[0,107,115],rl],'bm+rel'),a7=w([rl,[24,96,132],[12,88,150],bus[3],bus[0]],'rel+glo'),a8=w([CK,[30,106,80],[10,104,110],[-18,90,140],[-24,82,150],[-25,76.6,152]],'cle+evs'),a9=w([CK,[34,96,90],[36,80,130],[20,58,152],[12,50,155]],'cle+sta');
 const r1=w([BG,[-10,92,88],[60,84,78],[78,60,50],[74,50,0],[72,50,Z+90],[80,62,Z+22],[86,84,Z+9],LT[1].r],'bg+fea',.8),r2=w([[80,62,Z+22],[60,50,Z+14],[-60,50,Z+14],[-80,62,Z+22],[-86,84,Z+9],LT[-1].r],'bg+fea',.6),h2=w([BM,[-78,99,136],[-78,92,164],[-68,88,178],LT[-1].a],'bm+pha'),h1=w([[-68,88,178],[-46,91.6,184],[0,92,186],[40,91,184],LT[1].a],'bm+pha'),c1=w([BG,[0,106,86],[44,116,78],[46,117,69.6]],'bg+cbn'),c2=w([BG,[-30,100,82],[-13,95,79]],'bg+aut');add('aut','','dark',B.box(12,2.4,2.4,-12,95,78.4,.4));for(const s of[1,-1])w([LT[s].a,[s*66,80,180],[s*74,80.6,177.6],LT[s].c],'pha+cli',.35);w([BM,[-40,114,117],[0,115,116],[22,113,116]],'bm+ess');
 const FLW=[['bat',a2,1.7,0xffc21a,0xff6a45],['alt',a3,1.5,0x8fe08a,0x8fe08a],['m',a1,1.4,0xffc21a,0xffc21a],['cab',a4,1.1,0xffc21a,0xffc21a],['key',a5,1,0xffc21a,0xffc21a],['pre',a6,1.1,0xffb27a,0xffb27a],['glo',a7,1,0xffb27a,0xff5a22],['ev',a8,.9,0xd99ae0,0xd99ae0],['so',a9,.9,0xffc21a,0xff6a45],['rg',r1,1.4,0xffc21a,0xffc21a],['rd',r2,1.2,0xffc21a,0xffc21a],['hg',h1,1.1,0xffc21a,0xffc21a],['hd',h2,1.1,0xffc21a,0xffc21a],['ms',m1.slice().reverse(),1.4,0x9fd0e6,0x9fd0e6]];for(const q of FLW)flow(...q,7);
 for(const f of FU)lamp('fu'+f[0],CB.at(f[0],1.9),0xffffff,2.6);
 G.forEach((g,i)=>lamp('g'+i,[g[0],g[1],g[2]-4],0xff5a20,12));lamp('ev',ev,0xd99ae0,14);
 for(const s of[1,-1]){const n=s>0?'g':'d',p=f.nose(s*24,81.8,2),q=f.nose(s*46,82,2),X=f.X(100,Z+9)-1;lamp('p'+n,p,0xfff0c0,60);lamp('v'+n,p,0xfff0c0,26);lamp('c'+n,q,0xffa020,44);lamp('r'+n,[s*X,113.6,Z-1],0xff2a18,30);lamp('s'+n,[s*X,113.6,Z-1],0xff2a18,64);lamp('t'+n,[s*X,99.8,Z-1],0xffa020,40);lamp('w'+n,[s*X,99.8,Z-1],0xffffff,44)}lamp('bk',[f.X(85,Z+9)-1,85.6,Z-1],0xff2a18,60);
},
pose(st,api,dt){const v=st.view,q=this,a=st.amt;if(v=='fus'&&st.li<18)api.lamp('fu'+(st.li+1),st.calm?.9:.6+.4*Math.sin(st.t*4));CAB.aiguilles(api,0,v=='lan'&&a<.12?0:.4,50);q.r=(q.r||0)+dt*(v=='chg'&&a>.3?9:0);api.i('ro').forEach(o=>o.rotation.x=q.r);q.p=(q.p||0)+dt*(v=='lan'&&a>.6?14:0);api.i('pg').forEach(o=>{o.rotation.x=q.p;o.position.x=16+(v=='lan'&&a>.6?2:0)});api.i('ke').forEach(o=>o.rotation.x=v=='lan'?(a<.12?0:a<.6?.7:1.3):0);
 if(v=='tout'){api.flow('m',.5);api.flow('cab',.5);api.flow('alt',.6)}
 if(v=='lan'&&a>=.12){for(const k of['m','cab','key','ev'])api.flow(k,.8);api.lamp('ev',.6);if(a<.6){api.flow('pre',1);api.flow('glo',1);for(let i=0;i<4;i++)api.lamp('g'+i,Math.min(1,(a-.12)*3))}else{api.flow('so',1.2);api.flow('bat',2.4);api.flow('ms',2)}}
 if(v=='chg'){if(a>.3){api.flow('alt',1.6);api.flow('ms',1)}else api.flow('m',.6)}
 if(v=='mes'){const i=st.li;if(i==1)api.flow('bat',2.4);if(i==2)api.flow('alt',1.4);if(i==3){api.flow('pre',1);api.flow('glo',1);for(let j=0;j<4;j++)api.lamp('g'+j,.8)}if(i==4){api.flow('ev',1);api.lamp('ev',.7)}}
 if(v=='feu'){const i=st.li,b=st.calm||st.t%.8<.45,L=(...k)=>k.forEach(x=>api.lamp(x,.95));api.flow('m',.7);if(i<4){api.flow('hg',1);if(i<3)api.flow('hd',1)}if(i!=1&&i!=2){api.flow('cab',.8);api.flow('rg',1);if(i!=3&&i!=6)api.flow('rd',1)}
  if(i==0)L('vg','vd','rg','rd');if(i==1)L('vg','vd'),['pg','pd'].forEach(x=>api.lamp(x,.55));if(i==2)L('pg','pd','vg','vd');if(i==3&&b)L('cg','tg');if(i==4)L('sg','sd');if(i==5)L('wg','wd');if(i==6)L('bk')}}})}
