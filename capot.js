// Sous le capot : ce que montrent les photos du vrai fourgon, vu du même endroit (debout devant, capot ouvert).
{
const P={
eng:['Moteur','Montré en simplifié, posé en travers.','La courroie de distribution est côté droit du fourgon, la boîte côté gauche. Détail dans l’onglet Moteur.',4,'ph'],
hui:['Bouchon d’huile moteur','C’est par là qu’on ajoute de l’huile.','Bouchon noir avec un dessin de burette, à droite du couvercle noir. La jauge n’est pas repérée sur les photos.',4,'ph'],
cai:['Couvercle d’admission','Il répartit l’air entre les quatre cylindres.','Écrit dessus à la main : KIT DIST 249927, le 12/01/2022.',4,'ph'],
inj:['Injecteurs et tuyaux','Quatre tuyaux d’acier amènent le gazole sous très haute pression.','Autour, tes photos montrent un dépôt noir et gras. À nettoyer, puis à surveiller.',4,'ph'],
pmp:['Pompe d’injection','Elle met le gazole sous pression.','En bas, à l’avant du moteur. Sa marque, Bosch ou Lucas, n’est pas lisible sur les photos.',4,'ph'],
bat:['Batterie','La réserve de courant.','12 V, 80 Ah, 740 A d’après son étiquette. À droite du fourgon, derrière le phare. Un câble gris part de la borne avant.',4,'ph2 ph'],
exp:['Vase d’expansion','La réserve d’eau de refroidissement.','Long bac jauni contre la cloison. MIN et MAX sont gravés devant.',4,'ph'],
cap:['Bouchon du vase','Il garde l’eau sous pression.','Noir, marqué « NON APRIRE » : ne pas ouvrir. Une durite rouge en part vers la droite. Je ne vois pas où elle finit : sa descente sous le fourgon est supposée. Suis-la à la main.',4,'ph'],
bod:['Bocal d’huile de direction','La réserve d’huile de la direction assistée.','Pot rond, gros couvercle noir « OIL FOR POWER STEERING », sur une patte noire qui rouille.',4,'ph'],
mc:['Bocal de frein','La réserve de liquide de frein.','Bouchon bleu, contre la cloison, à gauche. Liquide brun-orangé, niveau qui paraît bas.',4,'ph'],
srv:['Servofrein','Il multiplie la force de ton pied.','Gros disque derrière le bocal de frein, en partie caché.',4,'ph'],
gai:['Gaines d’air','Elles amènent l’air du dehors jusqu’au moteur.','Gros tuyaux annelés, à gauche. Plie-les : une fente entre deux anneaux laisse entrer la poussière.',4,'ph'],
faa:['Filtre à air','Il retient la poussière.','Cylindre noir à attaches métalliques, entre le moteur et l’aile gauche.',4,'ph'],
res:['Bocal de lave-glace, probable','L’eau savonneuse du pare-brise.','Grand bac gris-blanc à bouchon noir, dans l’angle gauche. À confirmer : ouvre le bouchon.',1,'ph lpo'],
gri:['Grille d’auvent','L’air de la cabine entre par là. L’eau de pluie aussi, puis elle s’évacue.','Plastique noir sous le pare-brise. Les feuilles mortes bouchent les évacuations : l’eau finit dans la cabine.',4,'ph'],
gic:['Gicleurs, probables','Ils arrosent le pare-brise.','Deux bosses à fente sur la grille. À confirmer en tirant le levier.',1,'ph'],
ess:['Moteur d’essuie-glace','Il fait aller et venir les deux bras.','Cylindre noir accroché sous la grille.',4,'ph'],
clo:['Cloison et ailes','La tôle qui sépare le moteur de la cabine, et les côtés.','Montrées en simplifié. Regarde la rouille aux angles.',4,'ph'],
tra:['Traverse avant','Elle porte la serrure du capot et la patte du bocal de direction.','La plaque du constructeur y est fixée : compare son numéro avec la carte grise.',4,'ph'],
bou:['Bouchon bricolé','Un bouchon façon liège, entouré d’aluminium, devant le moteur.','Rôle inconnu. Trouve ce qu’il ferme : suis le tuyau à la main, moteur froid.',4,'ph'],
sta:['Démarreur','Un moteur électrique qui lance le moteur diesel.','On ne le voit pas sur tes photos. Le gros câble rouge de la batterie y va : son trajet est supposé.',1,''],
pha:['Phares','Ils servent de repère.','Le verre du phare gauche est jauni.',4,'ph']};
const NIV=[
{n:'Liquide de refroidissement',t:'Entre MIN et MAX, moteur froid',x:'Éclaire le bac par derrière avec ton téléphone : le niveau se voit mieux. Sur ta photo prise du dessus, le liquide verdâtre semble s’arrêter sous MIN. À confirmer à froid.',src:'ph2 ph',p:['exp','cap'],w:'N’ouvre jamais ce bouchon à chaud. Attends plusieurs heures.',cam:[[-12,108,134],[.1,.6,1],125]},
{n:'Liquide de frein',t:'Brun : il a vieilli',x:'Un liquide neuf est presque transparent, jaune pâle. Le tien est foncé : fais-le remplacer. Un niveau bas veut dire plaquettes usées ou fuite.',src:'ph',p:['mc','srv'],w:'Ne te contente pas de compléter : cherche d’abord pourquoi il a baissé.',cam:[[44,102,126],[.35,.7,1],105]},
{n:'Huile de direction',t:'Se lit à travers le pot',x:'Compare avec les repères du pot. Quelqu’un tourne le volant, moteur en marche : pas de grognement, pas de mousse.',src:'ph',p:['bod'],w:'Garde manches et cheveux loin des courroies quand le moteur tourne.',cam:[[-20,90,168],[-.2,.7,1],105]},
{n:'Huile moteur',t:'La jauge, à froid',x:'Fourgon à plat, moteur arrêté depuis dix minutes. Tire la jauge, essuie, remets, retire. Je ne la vois pas sur tes photos : montre-la-moi et je la place.',src:'',p:['hui','eng'],w:'Sous le bouchon, une pâte beige peut annoncer de l’eau dans l’huile.',cam:[[-26,98,142],[-.2,.8,1],120]},
{n:'Lave-glace',t:'Le grand bac de gauche',x:'Ouvre le bouchon noir : une odeur de savon ou d’alcool confirme. Sinon, dis-le-moi, je corrigerai le schéma.',src:'ph lpo',p:['res'],w:'Ne verse rien avant d’être sûr du bon réservoir.',cam:[[78,92,154],[-.4,.6,1],130]}];
const SUR=[
{n:'1. Distribution : 249 927 km',t:'Une bonne nouvelle, à prouver',x:'La marque dit : kit changé le 12/01/2022, à 249 927 km. Le compteur affiche 275 879 km : il a donc 25 952 km. Mais une source fixe la limite à 120 000 km ou 5 ans : les 5 ans tombent le 12 janvier 2027. Demande la facture, et si la pompe à eau a été changée avec.',src:'ph ph2 int',p:['cai'],w:'Une inscription n’est pas une facture. Si cette courroie casse, le moteur peut être détruit.',a:[-24,103,160],cam:[[-8,100,150],[.05,.7,1],110]},
{n:'2. Dépôt noir et gras aux injecteurs',t:'Ça suinte, ou ça a suinté',x:'Gazole ou huile : la photo ne le dit pas. Fais nettoyer, roule 50 km, regarde. Encore mouillé : fuite active.',src:'ph',p:['inj'],w:'Ne passe pas la main près d’un tuyau de gazole moteur tournant : le jet traverse la peau.',a:[-10,84,156],cam:[[-14,82,152],[-.1,.5,1],100]},
{n:'3. Bouchon entouré d’aluminium',t:'Un bricolage à expliquer',x:'Il ferme un trou ou un tuyau devant le moteur. Je ne peux pas dire lequel. Suis-le à la main, moteur froid, ou montre-le à un garage.',src:'ph',p:['bou'],a:[2,79,159],cam:[[2,80,156],[.15,.5,1],85]},
{n:'4. Liquide de frein foncé et bas',t:'À faire vérifier avant de rouler',x:'Demande la date du dernier remplacement. Regarde les roues et le sol : une trace grasse signale une fuite.',src:'ph',p:['mc'],w:'Pédale molle ou qui descend : n’essaie pas le fourgon.',a:[44,99,135],cam:[[44,102,126],[.35,.7,1],105]},
{n:'5. Niveau d’eau sous MIN',t:'Il en manque, d’après ta photo',x:'Le liquide verdâtre semble arriver sous le trait MIN. Vérifie à froid, à plat. Demande où l’eau est partie : durite, pompe, radiateur ou joint de culasse. Le plastique jauni devient aussi cassant.',src:'ph2 ph',p:['exp','cap'],w:'Ne pars pas en essai avant d’avoir remis le niveau. N’ouvre qu’à froid.',a:[-24,106,142],cam:[[-12,108,134],[.1,.6,1],125]},
{n:'6. Durite humide sous la direction',t:'Peut-être une fuite d’huile',x:'Une durite brille sous le bocal de direction. Essuie-la, fais tourner le volant de butée à butée, regarde à nouveau.',src:'ph',p:['bod'],w:'Moteur arrêté pour toucher la durite.',a:[-28,72,164],cam:[[-24,86,160],[-.9,.6,1],115]},
{n:'7. Fils réparés à la main',t:'Risque de panne ou de faux contact',x:'Des fils bleu, jaune et blanc sont à l’air derrière le phare droit. Près de la batterie et du vase, deux gaines finissent en fils nus. Demande ce qui a été branché.',src:'ph2 ph',p:['bat','exp'],w:'Débranche la batterie avant de toucher à un fil dénudé.',a:[-44,88,172],cam:[[-52,94,158],[-.1,.7,1],130]},
{n:'8. Rouille près de la batterie',t:'Le point faible connu, juste là',x:'Le support de batterie et la patte du bocal rouillent. Les sources disent que l’eau acide descend ensuite vers la traverse et les longerons : regarde dessous avec une lampe.',src:'ph tra lon',p:['bat','bod','tra'],a:[-56,75,162],cam:[[-60,82,154],[.4,.5,1],140]},
{n:'9. Tuyau rallongé avec des colliers',t:'Provisoire qui dure',x:'Au-dessus de la pompe, un tuyau est prolongé par un bout de durite. Il doit être sec et ne pas bouger.',src:'ph',p:['pmp','inj'],w:'Si c’est du gazole, une prise d’air suffit à empêcher le démarrage.',a:[-14,74,162],cam:[[-12,80,156],[.25,1.1,1],105]},
{n:'10. Feuilles mortes dans la grille',t:'L’eau ne s’évacue plus',x:'Enlève-les à la main, puis verse un verre d’eau : elle doit ressortir sous le fourgon, pas dans la cabine. Touche aussi le tapis.',src:'ph',p:['gri'],a:[-54,122,126],cam:[[0,118,128],[-.1,.8,1],210]}];
const W={
ens:{n:'Comme sur ta photo',p:null,s:'exp',l:['bat','exp','bod','cai','hui','mc','faa','gai','res','gri','inj'],t:'Tu es debout devant, capot ouvert',x:'À ta gauche, c’est le côté droit du fourgon : la batterie. À ta droite, le côté conducteur : l’air, les freins, le lave-glace. Touche une pièce pour savoir ce que c’est.',src:'ph',cam:[[0,98,150],[0,.62,1],222]},
niv:{n:'Les liquides',p:null,nh:1,l:[],s:'exp',list:NIV,lt:'Les cinq niveaux',cam:[[0,98,150],[0,.62,1],222]},
air:{n:'Trajet de l’air',p:['gai','faa','cai','eng','tra','pha'],see:{eng:.35,gai:.55,faa:.5,cai:.55,pha:.4},l:['gai','faa','cai'],s:'gai',c:'Moteur',v:s=>s.amt<.15?'arrêté':s.amt<.6?'ralenti':'accéléré',per:9,t:'De la calandre aux cylindres',x:'L’air entre à l’avant, suit la grosse gaine, traverse le filtre, puis passe sous le couvercle noir. Filtre bouché : fumée noire et moteur mou.',src:'ph em1',cam:[[24,94,160],[.25,.85,1],175]},
sur:{n:'À surveiller',p:null,nh:1,l:[],s:'cai',list:SUR,lt:'Dix points vus sur tes photos',cam:[[0,98,150],[0,.62,1],222]},
dem:{n:'Faire de la place',p:null,s:'bat',l:['bat','gai','faa','cai','exp'],t:'',x:'',cam:[[2,94,152],[-.1,.85,1],265]}};
const S=[
['Tout est en place',[],'L’ordre que je suivrais pour atteindre le moteur. Les vis exactes ne sont pas documentées : photographie tout avant.','Moteur froid, frein à main serré, clé retirée.',''],
['Batterie',['bat'],'Borne moins d’abord, puis plus. Cherche les signes + et − gravés : la photo ne permet pas de les lire.','Ne pose jamais une clé en travers des deux bornes.','',[[-60,108,154],[-.1,.7,1],195]],
['Gaines d’air',['gai'],'Desserre les colliers, tourne un peu, tire.','Bouche l’entrée du moteur avec un chiffon propre.','',[[36,96,164],[.3,.7,1],180]],
['Filtre à air',['faa'],'Défais les attaches métalliques. Change la cartouche si elle est noire.','Les attaches font ressort : garde les doigts sur le côté.','',[[52,92,148],[.3,.7,1],160]],
['Couvercle d’admission',['cai'],'Quatre vis visibles sur le dessus et les bords. Garde les joints.','Rien ne doit tomber dans les trous : un écrou détruit le moteur.','',[[-8,100,150],[0,.8,1],160]],
['Vase d’expansion',['cap','exp'],'Vidange d’abord, puis débranche le capteur et les durites.','Liquide toxique, et brûlant si le moteur est chaud.','pur',[[-12,124,136],[0,.7,1],215]]];
const F={bat:[-30,40,6],gai:[34,36,26],faa:[36,30,10],cai:[0,40,22],cap:[0,46,0],exp:[0,38,0]};
const COL={eng:0x8fa6ad,hui:0xf0b429,cai:0xffc21a,inj:0xffb02e,pmp:0x5fb878,bat:0xff5a45,exp:0x43a6ff,cap:0x9fd0ff,bod:0xb7e08a,mc:0xff8a3a,srv:0x7a8f96,gai:0x8fd6c4,faa:0x4fc47f,res:0x5fd0ff,gri:0x59666c,gic:0xffb02e,ess:0xd99ae0,tra:0xdccfb6,clo:0x9aa7ab,bou:0xff2f6f,pha:0xffe9a8,sta:0xd98a5a};
VUE({id:'k',P,W,S,U:SRC,COL,F,AN:{bat:[-66,96,152],sta:[16,42,154],exp:[-22,113,134],bod:[-21,97,167],cai:[8,106,152],hui:[-31,100,144],mc:[44,108,130],faa:[54,102,142],gai:[52,100,178],res:[86,96,154],gri:[-20,126,120],inj:[-12,86,156]},
build({T,v3,add,raw,B,RL,flow,lamp,engine,mix,PI,F:f}){const BA=window.BAIE;engine('eng');
 add('hui','','plast',B.cyl(4,2.6,'y',-32,97.4,146));add('hui','','plast',B.box(6,1.4,1.2,-32,99.2,146,.3));add('hui','','plast',B.cyl(2.6,5,'y',-32,94,146));
 BA.batterie(add,B);{const n=BA.NB,p=BA.PB;add('bat','','gris',B.tube([n,[-62,92,176],[-72,76,175],[-81,66,166]],.7,40));add('bat','','brass',B.cyl(1.5,.5,'y',-81,66,166));add('bat','','red',B.tube([p,[-50,94,141],[-44,72,158],[-24,50,170],[0,46,164],[9,50,155]],.9,60));const sd=[16,42,154];add('sta','','iron',B.cyl(4.4,17,'x',sd[0]-4,...sd.slice(1)));add('sta','','alu',B.cyl(4.8,5,'x',sd[0]+6.6,...sd.slice(1),3.6));add('sta','','steel',B.cyl(2.6,10,'x',sd[0]-1,sd[1]+7,sd[2]+1));add('sta','','bolt',B.cyl(.7,2,'x',sd[0]-7,sd[1]+8,sd[2]+1));add('sta','','steel',B.cyl(2,2.4,'x',sd[0]+10,...sd.slice(1)));}BA.vase(add,B,'exp','cap','exp');add('cap','','red',B.tube(BA.VT,1.1,40));BA.filtre(add,B,'faa');BA.gaine(add,B,'gai');BA.cache(add,B,'cai');BA.direc(add,B,'bod');BA.moteurEssuie(add,B,'ess');
 // inscription à la main sur le couvercle
 const c=document.createElement('canvas');c.width=512;c.height=150;const g=c.getContext('2d');g.fillStyle='#f3f1ea';g.font='600 45px "Comic Sans MS","Bradley Hand",cursive';g.textAlign='center';g.fillText('KIT DIST : 249927',256,60);g.fillText('le : 12/01/2022',256,126);const tx=new T.CanvasTexture(c);tx.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(22,6.4),new T.MeshBasicMaterial({map:tx,transparent:true,polygonOffset:true,polygonOffsetFactor:-4}));m.rotation.x=-.42;m.position.set(-8.5,101.2,158.7);raw('cai','',m);
 // durites du vase vers le moteur
 for(const d of[0,3.4])add('exp','','rub',B.tube([[-38+d,109,140],[-38.6+d,106,144],[-38+d,92,147+d*.4],[-37+d,80,149],[-33+d,74,145]],1.2,40));
 // freins
 add('srv','','pnt',B.lat([[0,-6],[10,-5.4],[12,-3],[12.4,0],[12,3],[8,5.4],[3,6],[0,6]],'z',44,92,110));add('srv','','steel',B.ring(12.4,.5,'z',44,92,110));add('mc','','alu',B.cyl(2.4,16,'z',44,92,124));BA.bocalFrein(add,B,'mc');
 // bocal de lave-glace probable
 add('res','','cer',B.box(18,28,16,80,78,154,3.4));add('res','','cer',B.tube([[78,91,154],[76,98,154],[75,103,154]],2.8,16));add('res','','plast',B.cyl(3.8,2.6,'y',75,105,154));add('res','','plast',B.box(7,.8,1.4,75,106.6,154,.3));
 // pompe d'injection, quatre tuyaux, porte-injecteurs
 const[x,y,z]=[-28,66,154];add('pmp','','alu',B.box(13,11,9,x,y,z,1.6));add('pmp','','brow',B.box(6,8,8,x+9,y-2,z,1.2));add('pmp','','alu',B.cyl(5,2,'x',x-7.4,y,z));for(let i=0;i<4;i++)add('pmp','','steel',B.cyl(.8,1.6,'z',x+1+i*2,y+3,z+5));
 [-31.3,-21.1,-10.9,-.7].forEach((X,i)=>{add('inj','','steel',B.cyl(1.3,6,'z',X,82,149));add('inj','','brass',B.cyl(1,2,'z',X,82,153));add('inj','','line',B.tube([[x+1+i*2,y+3,z+6],[x+2+i*3,y+8,z+8],[X-1,78,z+4],[X,82,154]],.42,40))});
 add('inj','','rub',B.tube([[-31,71,156],[-28,75,161],[-18,74.4,161.6],[-4,73.4,161]],.7,30));add('inj','','rub',B.tube([[-22,71,157],[-16,73.8,161],[-5,73.8,161],[1.4,73.6,157.4]],1.1,30));for(const X of[-15,-5])add('inj','','steel',B.ring(1.25,.25,'x',X,73.8,161));
 add('bou','','fab',B.cyl(1.7,3.4,'y',2,80,157));add('bou','','silv',B.cyl(1.9,3,'y',2,77,157));add('bou','','steel',B.cyl(1.2,6,'y',2,73,156));
 // grille d'auvent, gicleurs, axes d'essuie-glace
 const Z=[116,133];const fz=t=>mix(Z[0],Z[1],t),fy=(t,u)=>123.6-5*t-2.6*Math.pow(Math.abs(u),3);add('gri','','plast',B.grid((u,v)=>[mix(-78,78,u),fy(v,u*2-1),fz(v)],40,8));add('gri','','plast',B.grid((u,v)=>[mix(-78,78,u),fy(1,u*2-1)-2.4*v,Z[1]],40,3));
 for(let i=0;i<8;i++)add('gri','','dark',B.tube([-1,-.5,0,.5,1].map(u=>[u*70,fy(.14+i*.1,u*.9)+.25,fz(.14+i*.1)]),.32,40));for(const X of[-44,-24])add('gri','','dark',B.box(15,.5,7,X,121.9,122,.2));
 for(const X of BA.GIC){add('gic','','plast',B.lat([[0,0],[2.6,0],[2,2.4],[1,4],[0,4.2]],'y',X,119.8,127));add('gic','','brass',B.box(1.2,.3,.5,X,123.8,126.4,.1))}f.balais().forEach((b,i)=>{b.g(B).forEach(([m,g])=>add('ess','',m,g));add('ess','','steel',B.tube([[26,116,120],[(26+b.p[0])/2+2,118,119],[b.p[0],120.5,b.p[2]-1],b.p],.7,20))});
 // feuilles mortes
 let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<26;i++){const X=-72+rnd()*36,t=.1+rnd()*.7,h=B.box(3.4,.12,2.2,0,0,0,.05);h.rotateX(rnd()-.5);h.rotateY(rnd()*6);h.rotateZ(rnd()-.5);add('gri','','brow',h.translate(X,fy(t,X/78)+.8,fz(t)))}
 add('clo','','car',B.box(172,56,1.6,0,92,102,.4));
 // traverse avant, plaque, serrure, phares
 add('tra','','car',B.box(116,5,7,0,85,191,1.6));add('tra','','car',B.box(112,9,2,0,80,194,.6));add('tra','','silv',B.box(11,.3,5,14,87.7,191,.1));add('tra','','steel',B.box(6,3,5,3,88.6,192,.6));add('tra','','red',B.box(5,.8,4,3,87,197,.3));
 for(const s of[1,-1]){for(const[m,g]of f.optique(B,s))add('pha','',m,g);add('pha','','dark',B.box(32,16,8,s*57,81.8,181,2.4).rotateY(0));add('clo','','car',B.box(1.4,34,66,s*93,92,148,.5));add('clo','','car',B.box(12,1.6,66,s*88,108,148,.6))}
 flow('air',BA.AIR,1.5,0x9fdcff,0x43a6ff,9);
 SUR.forEach((q,i)=>lamp('s'+i,q.a,0xff3b2a,20))
},
pose(st,api){const v=st.view;if(v=='air'&&st.amt>=.15)api.flow('air',st.amt<.6?.6:1.8);if(v=='sur')api.lamp('s'+st.li,st.calm?.9:.65+.35*Math.sin((st.t||0)*3))},
})}
