// Lave-glace : pompe, joint, dépose par le phare et fusibles d'après des sources ; bocal et gicleurs placés d'après les photos (à confirmer), tracé des tuyaux illustré.
{
let DY=0;const RS=[80,78,154],PO=[80,58,154],T0=[20,117.5,130],GX=window.BAIE.GIC;
const P={
eng:['Moteur','Montré en simplifié.','Il sert de repère.',1,''],
res:['Bocal','La réserve d’eau savonneuse.','Sur les anciens Ducato 230, tes jumeaux, il est fixé en hauteur sur le côté de l’aile. Sur tes photos : un grand bac gris-blanc à bouchon noir, dans l’angle gauche. C’est très probablement lui : ouvre le bouchon et regarde s’il y a du liquide. Contenance non trouvée.',1,'ph lpo'],
eau:['Liquide','De l’eau, un peu de savon et de l’alcool contre le gel.','De l’eau seule gèle, et peut fendre le bocal ou la pompe.',1,''],
bou:['Bouchon à filtre','Il ferme le bocal. Un petit tamis retient les saletés.','Sur tes photos : un bouchon noir. Vendu pour Jumper 2.5 de 1994 à 2001 avec son filtre. Sans tamis, les gicleurs se bouchent.',2,'lbo'],
joi:['Joint de pompe','Une bague en caoutchouc. Elle tient la pompe et empêche la fuite.','Sec ou fendu, il laisse le bocal se vider en une nuit.',2,'lpo'],
pom:['Pompe de lave-glace','Un petit moteur électrique qui pousse l’eau.','Une entrée, une sortie, pour le pare-brise seulement. Elle est enfoncée par le bas dans le bocal.',2,'lpo lp1 lp2'],
pri:['Prise à deux fils','Un fil amène le courant, l’autre le ramène.','L’eau savonneuse la fait verdir. Une brosse et un peu de graisse suffisent souvent.',2,'lp2'],
mas:['Masse','Le point où le courant retourne à la tôle.','Vis rouillée : pompe muette. Place illustrée.',1,''],
tuy:['Tuyaux','Du caoutchouc souple, de la pompe aux gicleurs.','Tracé illustré. Cherche un tuyau pincé, fendu ou déboîté sous le capot.',1,''],
cla:['Clapet anti-retour','Il laisse passer l’eau dans un seul sens. L’eau sort alors tout de suite.','Présence non confirmée sur le Jumper. Bouché, il ressemble à une pompe morte.',1,''],
tee:['Raccord en T','Il partage l’eau entre les deux côtés.','Un seul côté marche : le problème est après lui.',1,''],
gic:['Gicleurs','Deux petites buses qui envoient l’eau sur le verre.','Très probablement les deux bosses à fente de la grille noire, sous le pare-brise. Fais tirer le levier : l’eau doit sortir là.',1,'ph'],
com:['Commodo d’essuie-glace','Le levier à droite du volant.','Un symbole d’essuie-glace est imprimé dessus. Tire vers toi : la pompe tourne tant que tu tiens. Le geste exact est à vérifier.',4,'ph2'],
sw:['Volant','Il sert de repère.','',1,''],
bg:['Fusible n° 3, 15 A','Il protège l’essuie-glace et le lave-glace.','Bleu, troisième en haut à gauche, d’après l’étiquette de ta boîte. La boîte est dans la boîte à gants.',4,'ph2 toi'],
bm:['Gros fusible sous le capot, à vérifier','Un relevé de Boxer cite un second fusible de 30 A.','Ta boîte de cabine est numérotée autrement que ce relevé : il ne vaut peut-être pas pour toi.',1,'fu1 fu2'],
fil:['Fils','Du fusible au levier, puis à la pompe.','Tracé et couleurs non trouvés : ce dessin n’est pas un schéma.',1,''],
pha:['Phare','Il cache la pompe.','Un propriétaire de Ducato 230 conseille de le déposer pour passer la main.',2,'lpo'],
pb:['Pare-brise','La surface à laver.','',1,''],
ess:['Essuie-glaces','Ils étalent l’eau et la chassent.','Sur tes photos : les deux axes sont vers la gauche, les bras couchés vers la droite. Des balais secs rayent le verre.',4,'ph']};
const EL=[
{n:'1. Le fusible',t:'Numéro 3, bleu, 15 A',x:'Il nourrit les balais et la pompe. Si les essuie-glaces marchent, ce fusible est bon : cherche ailleurs. Le n° 14 sert aux lave-phares, si tu en as.',src:'ph2',p:['bg'],cam:[[-52,111,66],[.1,.3,-1],54]},
{n:'2. Le levier',t:'Le contact s’use',x:'Tire le levier dans tous les sens. S’il marche par moments, ses contacts sont sales ou usés.',src:'',p:['com'],cam:[[34,108,58],[-.35,.35,-1],95]},
{n:'3. La prise de la pompe',t:'12 volts quand on tire',x:'Quelqu’un tire le levier. Multimètre sur 20 V continu entre les deux broches : environ 12 V, la pompe est morte. Rien : le courant n’arrive pas.',src:'',p:['pri','pom'],cam:[[80,54,155],[0.35,.1,1],62]},
{n:'4. La masse',t:'Le retour du courant',x:'Mesure entre le fil d’arrivée et la tôle nue. 12 V ici mais rien entre les deux broches : la masse est coupée.',src:'',p:['mas','fil'],cam:[[87,56,152],[0.75,.3,.8],70]}];
const PAN=[
{n:'La pompe tourne, rien ne sort',t:'Bouché ou vide',x:'Débranche le tuyau sur la pompe et tire le levier. L’eau jaillit : c’est bouché plus loin. Rien ne sort : pompe usée ou sortie du bocal encrassée. Un propriétaire de Ducato 2000 décrit ce cas.',src:'lmo',p:['pom','tuy']},
{n:'Aucun bruit',t:'Pas de courant, ou pompe bloquée',x:'Suis l’ordre de la vue « Le courant » : fusible, levier, prise, masse.',src:'ph2',p:['bg','pri','mas']},
{n:'Un seul côté arrose',t:'Gicleur bouché',x:'Débouche avec une aiguille fine, de l’extérieur. Souffle ensuite dans le tuyau, à l’envers.',src:'',p:['gic','tee'],w:'N’enfonce pas l’aiguille de force : la bille du gicleur se casse.'},
{n:'Le jet passe par-dessus le toit',t:'Gicleur mal orienté',x:'Oriente la bille avec une aiguille. Vise un peu au-dessus du milieu du verre.',src:'',p:['gic']},
{n:'Le bocal se vide tout seul',t:'Joint de pompe ou fissure',x:'Remplis, gare-toi sur un carton sec, regarde le lendemain où ça goutte.',src:'lpo',p:['joi','res']},
{n:'L’eau arrive avec du retard',t:'Tuyau percé ou clapet',x:'L’air entre et l’eau redescend. Regarde le tuyau pendant que quelqu’un tire.',src:'',p:['cla','tuy']},
{n:'Plus rien après une nuit de gel',t:'De la glace dans la pompe',x:'Laisse dégeler avant de réessayer, puis passe au liquide d’hiver.',src:'',p:['pom','eau'],w:'Ne verse pas d’eau bouillante sur le pare-brise : il peut se fendre.'}];
const W={
tout:{n:'Vue d’ensemble',p:null,g:1,see:{eng:.14,res:.5,pb:.16,sw:.3,pha:.25},l:['res','pom','tuy','gic','com','bg'],s:'res',t:'Une réserve, une pompe, deux jets',x:'Tu tires un levier. Une petite pompe envoie l’eau du bocal sur le pare-brise. Le bocal est placé à gauche d’après tes photos, à confirmer en ouvrant son bouchon.',src:'ph lpo',cam:[[6,102,120],[0.75,.6,1],430]},
jet:{n:'Quand tu tires',p:null,not:['eng','bm'],see:{res:.45,pb:.3,sw:.3,pha:.16},l:['com','pom','tuy','tee','gic'],s:'tuy',c:'Levier',v:s=>s.amt<.15?'relâché':'tiré',per:8,t:'Du courant, puis de l’eau',x:'Jaune : le courant va du levier à la pompe. Bleu : l’eau monte et se partage en deux. Les balais passent juste après.',src:'',cam:[[10,112,116],[0.6,.62,1],355]},
pomp:{n:'La pompe de près',p:['res','eau','bou','joi','pom','pri','tuy'],see:{res:.35,eau:.55,tuy:.9},l:['pom','joi','pri','bou'],s:'pom',c:'Pompe',v:s=>s.amt<.1?'en place':'tirée vers le bas',per:7,t:'Elle tient par un simple joint',x:'Pas de vis : la pompe est enfoncée dans une bague en caoutchouc, sous le bocal. Tu la tires, tu enfonces la neuve.',src:'lpo lp2',cam:[[77,77,154],[0.75,.12,1],150]},
niv:{n:'Remplir',p:['res','eau','bou','joi','pom','pri','pha'],see:{res:.35,eau:.6,pha:.2},l:['bou','eau','res'],s:'bou',c:'Niveau',v:s=>Math.round(s.amt*100)+' %',per:7,t:'Un geste de deux minutes',x:'Contenance non trouvée pour ton modèle. Verse 3 litres, écoute, puis complète. Prends un produit d’hiver dès les premiers froids. Attention à ne pas confondre avec le vase de refroidissement ou le liquide de frein.',src:'lbo',cam:[[80,84,154],[0.55,.5,1],145]},
cou:{n:'Le courant',nh:1,p:['bg','bm','com','sw','fil','pri','pom','mas','res','joi'],see:{res:.18,sw:.2},g:1,l:[],s:'bg',list:EL,lt:'Dans cet ordre',cam:[[0,90,110],[0.5,.6,1],330]},
pan:{n:'Pannes',p:null,not:['eng'],see:{res:.5,pb:.16,sw:.2,pha:.16},l:[],list:PAN,lt:'Que remarques-tu ?',s:'pom',cam:[[24,94,130],[0.7,.55,1],330]},
dem:{n:'Démonter',p:null,not:['sw','com'],see:{eng:.12,pb:.12,res:.6},g:1,l:['pom'],s:'pom',t:'',x:'',cam:[[40,86,150],[0.6,.45,1],230]}};
const S=[
['Le circuit est complet',[],'Il te faut une bassine, un tournevis plat et des chiffons. Fais l’essai du tuyau débranché avant d’acheter une pompe.','Clé retirée du contact.',''],
['Bouchon et liquide',['bou','eau'],'Vide le bocal avec un petit tuyau, ou attends-toi à tout recevoir quand la pompe sort.','Le produit contient de l’alcool : ne l’aspire pas à la bouche, garde-le loin d’une flamme.',''],
['Phare',['pha'],'Dépose-le pour faire de la place. Les vis exactes ne sont pas documentées.','Moteur froid, et ne touche pas le verre de l’ampoule.','lpo',[[79,80,164],[0.5,.3,1],170]],
['Prise électrique',['pri'],'Appuie sur le verrou, puis tire la prise, jamais les fils.','Contact coupé : l’eau et le courant sont voisins ici.','',[[80,56,154],[0.6,.12,1],100]],
['Pompe',['pom'],'Repère le tuyau, retire-le, puis fais levier doucement et tire la pompe vers le bas.','Garde le visage de côté : le fond du bocal se vide d’un coup.','lpo',[[80,58,154],[0.6,.12,1],120]],
['Joint',['joi'],'Change-le avec la pompe. Mouille-le, il glissera mieux.','Pas de graisse minérale : elle gonfle le caoutchouc.','lpo',[[80,58,154],[0.6,.12,1],110]],
['Bocal',['res'],'Seulement s’il est fendu. Ses fixations ne sont pas documentées pour ton modèle.','Bords de tôle coupants dans l’aile : mets des gants.','',[[80,76,154],[0.6,.35,1],170]],
['Tuyaux, clapet et gicleurs',['tuy','cla','tee','gic'],'Trempe les embouts dans l’eau chaude pour les décoller. Photographie le tracé.','Capot bien calé avant de te pencher dessous.','',[[10,112,138],[0.3,.7,1],210]]];
const F={bou:[0,26,0],eau:[0,0,0],pha:[14,0,44],pri:[4,-16,14],pom:[0,-24,0],joi:[0,-12,14],res:[34,16,20],tuy:[0,30,10],cla:[6,34,10],tee:[0,40,10],gic:[0,46,10]};
const COL={eng:0x8fa6ad,res:0xf4efe8,eau:0x43a6ff,bou:0x2f6fd0,joi:0xd99ae0,pom:0xffc21a,pri:0xff9b6b,mas:0x8fa6ad,tuy:0x5fd0ff,cla:0xff6a45,tee:0x8fe08a,gic:0xffb02e,com:0xe08be6,sw:0x7a8f96,bg:0x6fc3ff,bm:0x43a6ff,fil:0xe3703f,pha:0xffe9a8,pb:0x9fd0e6,ess:0x8fd6c4};
VUE({id:'l',P,W,S,U:SRC,COL,F,AN:{bg:[-52,94,54],pom:()=>[77,55-DY,157],pri:()=>[81,47-DY*1.15,157],joi:[83,64.5,157],bou:[75,107,154],eng:[-16,98,138],fil:[44,106,96],tuy:[66,104,132],pb:[0,166,108],sw:[42,122,50],eau:[80,76,162],gic:[52,122,130],ess:[10,132,130]},
see:(s,p,k)=>p!='eau'||!(s.view=='dem'&&s.dk>1),
build({T,v3,add,raw,B,RL,flow,lamp,engine,PI,F:f}){engine('eng');const[x,y,z]=RS;
 const dY=y-76;// la pompe suit le bocal
 // bocal, goulot, bouchon à tamis
 add('res','','cer',B.box(18,28,16,x,y,z,3.4));add('res','','cer',B.tube([[x-2,y+13,z],[x-4,y+21,z],[x-5,y+26,z]],2.6,16));add('res','','cer',B.box(3,5,.8,x+7,y+15,z-4,.3));add('res','','bolt',B.bolt(x+7,y+16,z-3.4,'z',.6,1));for(let i=0;i<5;i++)add('res','','dark',B.box(3,.35,.2,x+4,y-8+i*4.4,z+8.05,.05));
 add('eau','ni','bleu',B.box(15.6,24,13.6,x,y-.6,z,2.6),[x,y-12.6,z]);
 add('bou','','plast',B.cyl(3.6,2.4,'y',x-5,y+27.6,z));add('bou','','plast',B.box(7.4,.8,1.4,x-5,y+29,z,.3));for(let i=0;i<8;i++){const a=i*PI/4;add('bou','','cer',B.cyl(.16,7,'y',x-5+1.8*Math.cos(a),y+22.8,z+1.8*Math.sin(a)))}for(let i=0;i<4;i++)add('bou','','cer',B.ring(1.8,.16,'y',x-5,y+20+i*2,z));
 // joint, pompe, prise : axe vertical, sous le bocal
 add('joi','','rub',B.lat([[1.15,61],[2.5,61],[2.5,61.8],[1.9,62],[1.9,62.8],[2.6,63],[2.4,64],[1.15,64]],'y',x,dY,z));
 add('pom','pu','plast',B.lat([[0,49.6],[2.2,49.6],[2.4,50],[2.4,56.6],[2.7,56.8],[2.7,59.4],[2.3,59.8],[1.1,60.2],[1.1,65],[.6,65],[.6,60],[0,60]],'y',x,dY,z),PO);add('pom','pu','steel',B.cyl(2.45,3,'y',x,53.4+dY,z),PO);add('pom','pu','plast',B.cyl(.7,4,'x',x-4.4,58.2+dY,z),PO);add('pom','pu','plast',B.lat([[.7,0],[1,.3],[.7,1]],'x',x-5.2,58.2+dY,z),PO);for(let i=0;i<6;i++){const a=i*PI/3;add('pom','pu','plast',B.box(.4,5,.5,x+2.5*Math.cos(a),53.4+dY,z+2.5*Math.sin(a),.1),PO)}
 for(const s of[1,-1])add('pom','pu','brass',B.box(.25,1.8,.7,x+s*.7,48.8+dY,z,.05),PO);add('pri','pq','dark',B.box(3.6,2.4,2.6,x,47.4+dY,z,.5),PO);add('pri','pq','dark',B.box(1.2,1.6,.5,x,48+dY,z+1.5,.15),PO);for(const s of[1,-1])add('pri','pq',s>0?'red':'dark',B.tube([[x+s*.7,46.4+dY,z],[x+s*.8,44.6+dY,z-.4],[x+s*1.2,43.6+dY,z-3]],.32,14),PO);
 // masse
 const ms=[91,60,160];add('mas','','brass',B.cyl(1.3,.4,'x',...ms));add('mas','','bolt',B.bolt(ms[0]+.3,ms[1],ms[2],'x',.6,1));add('mas','','dark',B.tube([[x+1.2,43.6+dY,z-3],[86,48,158],[90,53,160],ms],.36,30));
 // tuyaux, clapet, T, gicleurs
 const h0=[[x-6,58.2+dY,z],[70,62,z],[68,76,142],[67,96,133],[62,109,130]],h1=[[62,109,130],[55,114,129.6],[40,117,129.6],T0];add('tuy','','rub',B.tube(h0,.62,60));add('tuy','','ebl',B.tube(h1,.5,60));
 const cd=v3(-6,8,-1).normalize(),cg=RL.lat([[0,-2.6],[.55,-2.6],[.6,-1.2],[1.2,-1],[1.2,1],[.6,1.2],[.55,2.6],[0,2.6]],30);RL.mv(cg,62,109,130,[cd.x,cd.y,cd.z]);add('cla','','cer',cg);
 add('tee','','plast',B.cyl(.75,4.4,'x',...T0));add('tee','','plast',B.cyl(.75,2.4,'z',T0[0],T0[1],T0[2]+1));
 const hd=GX.map(g=>[T0,[20+(g-20)*.4,118,130.6],[20+(g-20)*.85,118,130.6],[g,119.6,130]]);hd.forEach(q=>add('tuy','','ebl',B.tube(q,.45,30)));
 GX.forEach((g,i)=>{const yy=f.hood(130)+1.4;add('gic','','plast',B.box(3,1.3,3.6,g,yy+.4,130,.5));add('gic','','plast',B.cyl(.6,3.4,'y',g,yy-1.6,130));for(const s of[1,-1])add('gic','','brass',new T.SphereGeometry(.42,16,12).translate(g+s*.7,yy+.8,128.6));
  [-12,6].forEach((d,j)=>{const X=g+d,Y=154+j*8,Z=126-(Y-122)/74*64+9;flow('j'+i+j,[[g+(j?.7:-.7),yy+.9,128.4],[g+d*.5,(yy+Y)/2+7,121],[X,Y,Z]],.42,0x9fdcff,0xd8f2ff,3.4)})});
 // levier, volant, boîtes à fusibles
 const c2=[42,110,56],ax=v3(8,40,-30).normalize(),wh=g=>{RL.mv(g,...c2,[ax.x,ax.y,ax.z]);return g};add('sw','','leat',wh(B.ring(20.5,1.5,'y')));add('sw','','plast',wh(B.lat([[0,1.4],[6,1],[7,-1],[5,-3],[0,-3]])));for(const t of[0,2.3,-2.3])add('sw','','plast',wh(B.box(3.4,1.4,15,0,0,13.4,.5).rotateY(t)));add('sw','','plast',B.tube([[40.4,103,62],[41.4,107,58.5]],4.4,8));
 const cp=[38,106,59.4];add('com','lv','plast',B.tube([cp,[27,108,59],[19,110.4,57.2]],.95,20),cp);add('com','lv','plast',B.cyl(1.5,3.4,'x',19.6,110.2,57.3),cp);add('com','lv','cer',B.box(4,.3,.5,24,109.8,57.4,.1),cp);
 const Fz=(p,o,nx,ny,tl,hi)=>{const q=(m,h)=>add(p,'',m,h.rotateX(tl).translate(...o));q('plast',B.box(nx*2.6+3,2.4,ny*3.4+3,0,-1.4,0,.8));for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const h=i==hi&&j==0;q(h?'amb':['cer','ok','bleu','cer'][(i*3+j)%4],B.box(1.5,h?3.4:1.7,2.5,(i-(nx-1)/2)*2.6,h?1.4:.5,(j-(ny-1)/2)*3.4,.2))}};window.CAB.fus(add,B,'bg',[3]);window.CAB.gant(add,B,'bg');window.CAB.couv(add,B,'bg');window.CAB.etiq(raw,T,'bg');Fz('bm',window.BAIE.FUS,7,3,0,2);
 // fils
 const e1=[[-52,99,77],[-16,100,88],[26,105,78],cp],e2=[cp,[40,102,70],[36,106,90],[40,108,106],[60,104,122],[69,88,136],[70,56,148],[x-1.2,43.6+dY,z-3]];add('fil','','dark',B.tube(e1,.4,40));add('fil','','red',B.tube(e2,.4,90));
 flow('e1',e1,.75,0xffc21a,0xffc21a,6);flow('e2',e2,.75,0xffc21a,0xffb27a,7);flow('m',[[x+1.2,43.6+dY,z-3],[86,48,158],[90,53,160],ms],.7,0x9fd0e6,0x9fd0e6,4);flow('w0',h0,1,0x43a6ff,0x43a6ff,6);flow('w1',h1,.9,0x43a6ff,0x7fc8ff,6);hd.forEach((q,i)=>flow('d'+i,q,.8,0x7fc8ff,0x9fdcff,5));
 lamp('p',[x,53+dY,z+3],0xffc21a,16);lamp('f',CAB.at(3,2.6),0xffa020,12);lamp('g',[-65,106,124],0xffa020,12);lamp('m',ms,0x9fd0e6,14);lamp('q',[x,48+dY,z+3],0xffc21a,12);lamp('c',[20,110,56],0xffc21a,14);
 // phare gauche, pare-brise, essuie-glaces : formes de la carrosserie
 const g=(m,a,b)=>add('pha','',m,B.grid((u,v)=>f.nose((a+(b-a)*v),72.6+17.8*u,.4),8,16));g('lamp',21.5,47);g('amb',47.8,60.4);add('pha','','chr',B.lat([[1,0],[4,1.4],[6.6,4],[7.4,7]],'z',52,81,186));
 for(const a of f.peau(B))if(a[0]=='pb')add('pb','',a[2],a[3]);
 for(const[X,k]of[[window.BAIE.PIV[0],'e1'],[window.BAIE.PIV[1],'e2']]){const pv=[X,125,137];add('ess',k,'dark',B.tube([[X,125,137],[X-18,130,132.5],[X-42,137.5,125.5]],.55,18),pv);add('ess',k,'rub',B.tube([[X-16,131.6,131],[X-34,136.6,126.6],[X-54,143,120.6]],.42,18),pv)}
},
pose(st,api,dt){const v=st.view,a=st.amt;DY=v=='pomp'?REEL.ez(a)*13:0;const on=v=='jet'&&a>.15,t=st.t;
 api.i('lv').forEach(o=>o.rotation.y=on?-.12:0);const n=v=='niv'?.05+a*.95:v=='pan'&&/vide tout seul/.test(PAN[st.li].n)?.12:.7;api.i('ni').forEach(o=>o.scale.y=n);
 for(const k of['pu','pq'])api.i(k).forEach(o=>{o.position.y=PO[1]-(v=='pomp'?REEL.ez(a)*(k=='pu'?13:15):0)});
 const w=on?(st.calm?.5:.5-.5*Math.cos(Math.max(0,t)*2.6)):0;for(const k of['e1','e2'])api.i(k).forEach(o=>o.quaternion.setFromAxisAngle(this.n||(this.n=new THREE.Vector3(0,.65,.76).normalize()),-w*1.25));
 if(on){for(const k of['e1','e2','m'])api.flow(k,1.2);for(const k of['w0','w1','d0','d1'])api.flow(k,1.6);for(const i of[0,1])for(const j of[0,1])api.flow('j'+i+j,2.6);api.lamp('p',.7)}
 if(v=='tout'){api.flow('w0',.5);api.flow('w1',.5);api.flow('d0',.5);api.flow('d1',.5)}
 if(v=='cou'){const i=st.li;if(i==0){api.lamp('f',.9);api.lamp('g',.9)}if(i>=0)api.flow('e1',1);if(i>=1)api.flow('e2',1);if(i==1)api.lamp('c',.8);if(i==2)api.lamp('q',.9);if(i==3){api.flow('m',1);api.lamp('m',.9)}}}})}
