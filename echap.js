// Échappement : silencieux intermédiaire et arrière confirmés par les catalogues ; catalyseur selon le véhicule ; tracé approché.
{
const av=()=>VAN.cata=='avec';
const P={
eng:['Moteur','Montré en simplifié.','Le détail est dans l’onglet Moteur.',1,''],
man:['Collecteur','La pièce en fonte qui réunit les gaz des quatre cylindres.','Fissuré, il claque à froid et noircit autour.',1,''],
flx:['Descente','Le tuyau qui part du collecteur et passe sous le fourgon.','Il encaisse les mouvements du moteur.',2,'ec1'],
cat:[()=>av()?'Catalyseur':'Tuyau à la place du catalyseur',()=>av()?'Un pot rempli d’un nid d’abeille qui nettoie une partie des gaz.':'Sur les versions sans catalyseur, un simple tuyau.','Les catalogues vendent les deux montages pour ce moteur ; une source dit que tous en ont un. Regarde dessous, puis demande au contrôle technique ce que prévoit l’homologation.',2,'ec1 ec2 wes'],
s1:['Silencieux du milieu','Il casse une partie du bruit.','Vendu séparément dans les catalogues.',2,'ec2'],
s2:['Dernier silencieux et sortie','Le dernier pot, puis le bout du tuyau.','Sur ta photo, la sortie est à gauche, juste devant la roue arrière. Le pot lui-même ne se voit pas : sa place est supposée.',4,'ph2 ec2'],
tub:['Tuyaux','Ils relient les pots.','La longueur change avec l’empattement : mesure avant de commander.',1,''],
clp:['Colliers','Ils serrent deux tuyaux emboîtés.','Couple non trouvé. On aligne toute la ligne avant de serrer.',1,''],
lp:['Anneaux en caoutchouc','Ils suspendent la ligne sous le plancher.','Craquelés, ils se changent en quelques minutes.',2,'ec2'],
shd:['Écran de chaleur','Une tôle qui protège le plancher.','Desserré, il vibre à un régime précis.',1,''],
fum:['Fumée','Ce qui sort te parle de l’état du moteur.','Couleurs illustrées.',1,'']};
const PAN=[
{n:'Fumée noire',t:'Noire : trop de gazole ou pas assez d’air',x:'Filtre à air bouché, injecteurs fatigués, pompe mal réglée. Un peu de noir à pleine charge arrive sur un vieux diesel. Un nuage à chaque accélération, non.',src:'op',p:['fum']},
{n:'Fumée bleue',t:'Bleue : de l’huile brûle',x:'Segments ou joints de soupapes usés. À 275 879 km, demande combien d’huile il ajoute entre deux vidanges.',src:'',p:['fum']},
{n:'Fumée blanche qui dure',t:'Blanche : eau ou gazole non brûlé',x:'Quelques secondes à froid, c’est normal. Si elle continue moteur chaud et que l’eau baisse : joint de culasse possible. Si elle pique les yeux : gazole mal brûlé, bougies de préchauffage.',src:'dem',p:['fum']},
{n:'Bruit grave et fort',t:'Un trou',x:'Tuyau percé ou déboîté. Cherche une trace noire de suie.',src:'',p:['s1','s2','tub']},
{n:'Ça cogne dessous',t:'Un anneau cassé',x:'La ligne tape la caisse sur les bosses.',src:'ec2',p:['lp']},
{n:'Odeur de gaz en cabine',t:'Danger',x:'Arrête-toi et ouvre tout. Ne roule plus, et surtout ne dors pas dedans avant réparation.',src:'',p:['man','flx'],w:'Le monoxyde de carbone n’a pas d’odeur et peut tuer.'}];
const W={
tout:{n:'Vue d’ensemble',p:null,not:['fum'],g:1,re:1,see:{eng:.6},l:['man','flx','cat','s1','s2','lp'],s:'cat',t:'La ligne, du moteur à la sortie',x:()=>av()?'Collecteur, descente, catalyseur, deux silencieux.':'Collecteur, descente, tuyau simple, deux silencieux. Beaucoup de Jumper 2.5 D de cette époque n’ont pas de catalyseur dans les catalogues. Chez toi, elle sort à gauche, devant la roue arrière.',src:'ph2 ec1 ec2',cam:()=>[[0,40,(150+VAN.F.ZT)/2],[.95,.42,.3],VAN.F.L*1.4]},
gaz:{n:'Trajet des gaz',p:null,not:['fum','shd'],re:1,see:{eng:.12,man:.5,flx:.45,cat:.45,s1:.42,s2:.42,tub:.45},l:['man','cat','s1','s2'],s:'s1',t:'Ils refroidissent et se calment',x:'Rouge : très chaud. Jaune puis gris : les gaz refroidissent et perdent leur bruit dans les pots. Intérieur des pots non documenté : seul le passage est montré.',src:'',cam:()=>[[-20,40,(150+VAN.F.ZT)/2],[-1,.5,.2],VAN.F.L*1.05]},
fume:{n:'Lire la fumée',p:['man','flx','cat','s1','s2','tub','fum','lp'],g:1,back:1,re:1,l:[],s:'fum',list:PAN.slice(0,3),lt:'Quelle couleur ?',cam:()=>[[120,50,VAN.F.ZR+44],[1,.24,.42],330]},
pan:{n:'Pannes',p:null,not:['fum'],g:1,re:1,see:{eng:.4},l:[],list:PAN.slice(3),lt:'Que remarques-tu ?',s:'s2',cam:()=>[[-20,40,(150+VAN.F.ZT)/2],[-.95,.38,.35],VAN.F.L*1.6]},
dem:{n:'Démonter',p:null,not:['fum'],g:1,re:1,see:{eng:.6},l:['s2','s1'],s:'s2',t:'',x:'',cam:()=>[[-20,40,(150+VAN.F.ZT)/2],[-.95,.35,.3],VAN.F.L*1.6]}};
const S=[
['La ligne est complète',[],'On part de l’arrière et on remonte vers le moteur. Ordre général.','Échappement froid. Fourgon sur chandelles, jamais sur le cric seul.',''],
['Décrocher les anneaux',['lp'],'Eau savonneuse et levier. Soutiens la ligne avec une caisse.','Garde un anneau au bout le temps de défaire les colliers.','ec2'],
['Dernier silencieux et sortie',['s2'],'Desserre son collier, tourne-le pour casser la rouille, tire.','Rouillé dans l’emboîtement, il se coupe. Lunettes et gants.','ec2',()=>[[20,40,VAN.F.ZR+90],[.9,.35,-.5],330]],
['Silencieux du milieu',['s1','clp','tub'],'Même méthode.','Colliers neufs au remontage.','ec2',()=>[[-20,40,VAN.F.ZR+100],[-1,.3,.3],400]],
['Catalyseur ou tuyau',['cat','shd'],'Il se dégage une fois les deux colliers ouverts.','Fragile : un choc casse le nid d’abeille à l’intérieur.','ec1',[[-16,40,40],[-1,.3,.5],300]],
['Descente et collecteur',['flx','man'],'Dégrippant la veille. Joint neuf.','Un goujon cassé dans la culasse est un travail d’atelier.','',[[-14,56,116],[-.8,.25,-.7],260]]];
const F={lp:[0,-14,0],s2:[30,-26,0],s1:[0,-30,0],clp:[0,-30,0],tub:[0,-30,0],cat:[-30,-26,0],shd:[0,18,0],flx:[-10,-34,0],man:[0,14,-34]};
const COL={eng:0x8fa6ad,man:0xc7683a,flx:0xf08a4b,cat:0xffc21a,s1:0xd99ae0,s2:0xff8f6b,tub:0xb58a66,clp:0x8fd6c4,lp:0x5fb878,shd:0xc9c3bd,fum:0x999999};
VUE({id:'x',opts:['cata'],P,W,S,U:SRC,COL,F,AN:{eng:[-16,98,138],lp:()=>[-30,44,VAN.F.ZR+138],man:[-14,82,122],tub:()=>[-20,34,VAN.F.ZR+128],fum:()=>[140,70,VAN.F.ZR+30]},
build({T,v3,add,raw,B,RL,flow,e,engine,PI,F:f}){engine('eng');const{ZR,ZT}=f;
 add('man','','exh',B.tube([e(-15,31,-11),e(-8,29.6,-13),e(0,28,-14),e(8,29.6,-13),e(15,31,-11)],2.4,40));for(const x of[-15,-5,5,15])add('man','','exh',B.tube([e(x,31,-9),e(x,30.6,-12),e(x*.8,29,-13.4)],2,16)),add('man','','gask',B.box(6,6,.6,...e(x,31,-9),.2));add('man','','exh',B.cyl(3.6,3,'y',...e(0,24,-14.4)));
 const y=32,x=-20,z1=64,z2=18,z3=ZR+172,z4=ZR+134,z5=ZR+122,z6=ZR+82,d=[e(0,23,-14.4),e(0,10,-17),[-17,40,108],[x,y+1,92],[x,y,z1]];add('flx','','exh',B.tube(d.slice(0,2),2.7,20));add('flx','','exh',B.bellows([d[1],[-16.4,50,113],[-17,42,109]],3.1,.4,9));add('flx','','exh',B.tube(d.slice(2),2.7,40));
 add('cat','@avec','steel',B.lat([[2.7,0],[3,2],[8,8],[8.4,9],[8.4,z1-z2-9],[8,z1-z2-8],[3,z1-z2-2],[2.7,z1-z2]],'z').scale(1.15,.82,1).translate(x,y,z2));add('cat','@sans','exh',B.tube([[x,y,z1],[x,y,z2]],2.7,8));
 const pot=(p,a,b,X,Y,r,sx)=>{const L=a-b;add(p,'','sump',B.lat([[2.7,-2],[2.8,0],[r-.6,.6],[r,1.4],[r,L-1.4],[r-.6,L-.6],[2.8,L],[2.7,L+2]],'z').scale(sx,.78,1).translate(X,Y,b));for(const z of[b+1.2,a-1.2])add(p,'','steel',B.ring(r,.35,'z').scale(sx,.78,1).translate(X,Y,z))};
 add('tub','','exh',B.tube([[x,y,z2],[x,y,z3]],2.5,30));pot('s1',z3,z4,x,y,9.4,1.25);const t2=[[x,y,z4],[x,y,z5]];add('tub','','exh',B.tube(t2,2.5,20));pot('s2',z5,z6,x,y,10,1.35);const t3=[[x,y,z6],[x+3,y-.5,ZR+72],[x+22,y-2,ZR+64],[40,y-4,ZR+61],[78,y-5,ZR+60],[98,y-5.5,ZR+57]];add('s2','','exh',B.tube(t3,2.5,60));
 for(const z of[z1,z2,z3,z4,z5])add('clp','','steel',B.cyl(3.5,2.2,'z',x,y,z)),add('clp','','bolt',B.box(1.4,3,1.6,x,y-4.4,z,.3));
 for(const z of[74,z3-4,z4+4,z5-4,z6+4])for(const s of[-1,1]){add('lp','','rub',B.ring(2.2,.7,'z',x+s*10,y+9,z));add('lp','','steel',B.tube([[x+s*10,y+11,z],[x+s*10,y+16,z]],.4,6));add('lp','','pnt',B.box(5,.8,4,x+s*10,y+16.2,z,.2))}add('lp','','rub',B.ring(2.2,.7,'x',70,y+3,ZR+60));add('lp','','steel',B.tube([[70,y+5,ZR+60],[70,y+16,ZR+60]],.4,6));add('lp','','pnt',B.box(5,.8,4,70,y+16.2,ZR+60,.2));
 add('shd','','alup',B.grid((u,v)=>{const a=(v-.5)*2.2;return[x+16*Math.sin(a),y+4+11*Math.cos(a),z1+4-(z1-z2+8)*u]},12,20));
 const all=[e(-14,31,-11),e(-4,29,-13.6),...d,[x,y,z2],[x,y,z3],...t2,...t3];flow('g',all,1.9,0xff4a22,0xb8c4c8,9);
 // fumée : nuage de points
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'#ffffffcc');q.addColorStop(.5,'#ffffff55');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(0,0,64,64);const n=130,G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));const m=new T.Points(G,new T.PointsMaterial({size:64,map:new T.CanvasTexture(c),transparent:true,depthWrite:false,opacity:.5,toneMapped:false}));m.frustumCulled=false;raw('fum','fu',m);this.f=m;this.o=[99,y-5,ZR+57];this.s=Array.from({length:n},()=>[Math.random(),Math.random()*6.3,Math.random()]);
},
pose(st,api){const v=st.view;if(v=='gaz')api.flow('g',1.2);if(v=='fume'&&this.f){const p=this.f.geometry.attributes.position,c=[[.05,.05,.055],[.26,.42,.85],[.95,.96,1]][st.li]||[1,1,1];this.f.material.color.setRGB(...c);this.f.material.opacity=[.62,.42,.42][st.li];this.s.forEach((s,i)=>{const t=(s[0]+(st.calm?0:st.t*.22))%1,r=3+t*30*s[2];p.setXYZ(i,this.o[0]+t*74+Math.cos(s[1]+t*3)*r*.5,this.o[1]+t*t*62+Math.sin(s[1])*r*.45,this.o[2]-t*44+Math.sin(s[1]*2+t*2)*r*.5)});p.needsUpdate=true}}})}
