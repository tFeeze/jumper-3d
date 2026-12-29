// Cabine : planche, compteur, pédales et portes d'après les photos du fourgon. Dessin approché, aucune cote trouvée.
{
const P={
flo:['Plancher et tapis','La tôle, et le tapis en caoutchouc qui la cache.','Le tapis est troué sous les pieds du conducteur, avec des feuilles et de la terre dans le trou. Soulève-le : l’humidité ronge la tôle dessous.',4,'ph2 mat'],
sie:['Siège conducteur','Il avance, recule et s’incline.','Vérifie qu’il se verrouille. Un siège qui bouge est un refus au contrôle technique.',1,''],
ban:['Banquette deux places','Deux passagers côte à côte.','Tissu à carreaux clairs, côtés en simili noir. Le nombre de places est écrit sur la carte grise.',4,'ph2'],
cei:['Ceintures','Elles s’enroulent et se bloquent d’un coup sec.','Tire dessus vivement : elle doit se bloquer. Une ceinture effilochée est refusée.',1,''],
das:['Planche de bord','Le grand meuble en plastique.','Redessinée d’après tes photos : bouches d’air, touches, chauffage, tiroir. Trou vide sous le chauffage, allume-cigare sans prise.',4,'ph2'],
cbn:['Compteur','Gazole à gauche, vitesse au milieu, température à droite.','275 879 km sur ta photo. Il n’y a pas de compte-tours : tu changes de vitesse à l’oreille. Compare avec les contrôles techniques.',4,'ph2'],
arb:['Arbre de direction','Il descend du volant et traverse le plancher, entre l’embrayage et le frein.','Un soufflet en caoutchouc ferme le trou. Fendu, il laisse entrer l’eau et le bruit.',4,'ph2'],
sw:['Volant','Il commande la crémaillère.','Il doit être droit quand tu roules droit.',1,''],
com:['Commodos','Les deux leviers derrière le volant.','À gauche, les feux. À droite, les essuie-glaces. Essaie toutes les positions.',4,'ph2'],
ped:['Pédales','Embrayage à gauche, frein au milieu, accélérateur à droite.','Les patins d’embrayage et de frein sont lisses sur ta photo : ton pied peut glisser. Remplace-les avant de rouler souvent.',4,'ph2'],
lev:['Levier de vitesses','Il sort de la planche de bord, à droite du volant.','Le R de la marche arrière est gravé en bas à droite de la grille, d’après ta photo. Vérifie à l’arrêt avant de partir.',4,'ph2'],
fre:['Frein à main','Il tire sur les tambours arrière.','Place non vérifiée. Il doit tenir le fourgon en côte.',1,''],
gar:['Garnitures de porte','Le panneau intérieur, la poignée et la manivelle de vitre.','Vitres à manivelle. Côté passager, la rouille se voit sous le panneau.',4,'ph2'],
cai:['Cloison et espace de chargement','La séparation, puis la zone de charge.','Peut être absente. Enlever la cloison ou aménager le fourgon peut changer son homologation.',1,'']};
const VO=[
['Huile','ro','Rouge, comme une burette','Coupe le moteur immédiatement. Sur ce moteur, la chaîne de pompe à huile peut casser.','fai'],
['Batterie','ro','Rouge, comme une batterie','L’alternateur ne charge plus. Tu as peu de temps avant la panne.',''],
['Température','ro','Aiguille ou voyant rouge','Arrête-toi, laisse refroidir, n’ouvre rien.','fai'],
['Frein','ro','Rouge, point d’exclamation','Frein à main serré, ou liquide trop bas. Vérifie avant de repartir.',''],
['Préchauffage','am','Orange, un ressort','Normal quelques secondes à froid. Attends qu’il s’éteigne pour démarrer.','dem'],
['Réserve de gazole','am','Orange, une pompe','Une panne sèche oblige à purger l’air du circuit : ne tente pas.','gaz'],
['Feux de route','bl','Bleu','Tu éblouis ceux d’en face.','']];
const PAN=[
{n:'Tapis mouillé côté passager',t:'Eau de pluie ou de chauffage',x:'Gras et sucré à l’odeur : radiateur de chauffage. Sans odeur : pluie, par le pare-brise ou la porte.',src:'rad mat',p:['flo']},
{n:'Le compteur ne bouge plus',t:'Câble ou capteur',x:'Le kilométrage affiché n’a alors plus de sens. Demande depuis quand.',src:'em1',p:['cbn']},
{n:'Aucun voyant au contact',t:'Fusible ou combiné',x:'Commence par le fusible 1, 10 A : il nourrit au moins le voyant de frein. Si un seul voyant manque, l’ampoule a pu être retirée pour cacher une panne.',src:'ph2',p:['cbn']},
{n:'La pédale d’embrayage est très dure',t:'Embrayage usé ou câble grippé',x:'Essaie un autre fourgon pour comparer.',src:'luk',p:['ped']},
{n:'Le levier de vitesses est flou',t:'Tringlerie usée',x:'Souvent des petites bagues à quelques euros.',src:'em1',p:['lev']},
{n:'Le siège bouge',t:'Glissière ou plancher',x:'Regarde dessous : boulons, puis rouille autour des fixations.',src:'mat',p:['sie','flo']}];
const PD=[['Embrayage','Elle sépare le moteur de la boîte.','Pédale au plancher, passe une vitesse, relâche doucement. Le point où le fourgon avance te dit l’usure : tout en haut, il est fatigué.','pe'],['Frein','Elle pousse le liquide vers les quatre roues.','Moteur arrêté, pompe trois fois, garde appuyé et démarre : la pédale doit descendre un peu. C’est le servofrein qui se réveille.','pf'],['Accélérateur','Elle demande plus de gazole à la pompe.','Sur un diesel, elle ne règle pas l’air mais le gazole.','pa']];
const W={
tout:{n:'Vue d’ensemble',p:null,g:1,see:{cai:.35},l:['das','sw','sie','ban','lev','gar'],s:'das',t:'Le poste de conduite',x:'Refait d’après tes photos : levier sur la planche, sièges passagers à carreaux, vitres à manivelle. Les distances sont faites à l’œil.',src:'ph2',cam:[[0,100,20],[.75,.75,-.95],440]},
pos:{n:'À ta place',p:null,not:['sie','cei','cai'],see:{gar:.5},l:['cbn','sw','com','ped','lev'],s:'cbn',t:'Ce que tu as devant toi',x:'Trois cadrans derrière le volant. À gauche, le bouton des feux et le réglage de hauteur des phares. À droite, le levier de vitesses, puis le chauffage.',src:'ph2',cam:[[24,110,62],[.12,.32,-1],175]},
voy:{n:'Les voyants',nh:1,p:['cbn','das'],l:[],s:'cbn',list:VO.map(q=>({n:q[0],t:q[2],x:q[3]+' Contact coupé, les voyants ne se voient pas sur ta photo : leur place est illustrée.',src:q[4],p:['cbn']})),lt:'Quel voyant ?',cam:[[42,123.5,64],[-.08,.12,-1],72]},
pdl:{n:'Les pédales',nh:1,p:['ped','flo','sw','arb'],see:{sw:.12},l:[],s:'ped',list:PD.map(q=>({n:q[0],t:q[1],x:q[2],src:'',p:['ped']})),lt:'Quelle pédale ?',cam:[[42,74,84],[-.35,.45,-1],110]},
sol:{n:'Sous le tapis',p:['flo','lev','ped','das','arb'],see:{das:.4},g:1,l:['flo'],s:'flo',c:'Tapis',v:s=>s.amt<.5?'posé':'soulevé',per:7,t:'Le contrôle que personne ne fait',x:'Commence par le trou, côté conducteur : des feuilles mortes y retiennent l’eau. Soulève le tapis des deux côtés. Tôle peinte et sèche : bien. Mousse mouillée, croûte brune : gratte et traite avant que ça perce. Les taches brunes sont des exemples, pas des endroits certains.',src:'ph2 mat',cam:[[0,60,46],[.4,.8,-1],280]},
pan:{n:'Pannes',p:null,not:['cai'],see:{gar:.4},l:[],list:PAN,lt:'Que remarques-tu ?',s:'flo',cam:[[10,92,40],[.45,.75,-1],330]},
dem:{n:'Démonter',p:null,g:1,see:{cai:.3},l:['sie','ban'],s:'sie',t:'',x:'',cam:[[0,96,26],[.7,.75,-.95],430]}};
const S=[
['La cabine est complète',[],'Utile pour traiter le plancher ou refaire le chauffage. Ordre général.','Batterie débranchée dix minutes avant.',''],
['Siège conducteur',['sie'],'Quatre fixations au plancher, le plus souvent sur ses glissières.','S’il a un airbag ou un prétendeur, ne touche pas à la prise : appelle un pro.',''],
['Banquette',['ban'],'À deux. Elle passe par la porte.','Remonte les mêmes vis : elles retiennent les passagers.',''],
['Ceintures',['cei'],'Une grosse vis par point.','Ne graisse jamais, ne recouds jamais une ceinture.',''],
['Garnitures de porte',['gar'],'Manivelle, poignée, puis clips autour du panneau.','Outil en plastique : les clips cassent au froid.',''],
['Volant et commodos',['sw','com','arb'],'Un gros écrou au centre. Marque sa position avant.','Garde l’écrou de deux tours pendant que tu tires : sinon le volant te saute au visage. Airbag présent : stop, travail de pro.','',[[40,112,54],[-.2,.45,-1],170]],
['Combiné et planche de bord',['cbn','das'],'5 vis pour la partie basse d’après un propriétaire. Le reste n’est pas documenté.','Étiquette chaque prise. Photo à chaque étape.','rad',[[0,110,70],[.1,.5,-1],330]],
['Levier, frein à main, pédales',['lev','fre','ped'],'À ne démonter que si nécessaire.','Cale les roues : tu n’as plus de frein à main.','',[[26,72,50],[.2,.6,-1],240]],
['Tapis',['flo'],'Il sort en dernier. Gratte, traite, peins, laisse sécher.','Masque et gants. Pas de soudure près du réservoir ou des câbles.','mat',[[0,60,40],[.4,.8,-1],330]]];
const F={sie:[60,60,0],ban:[-60,60,0],cei:[0,40,0],gar:[0,0,0],sw:[0,18,-34],com:[0,14,-24],arb:[0,10,-30],cbn:[0,34,-20],das:[0,46,0],lev:[0,36,0],fre:[0,30,0],ped:[0,0,-34],flo:[0,26,0],cai:[0,0,-40]};
const COL={flo:0x7a8f96,sie:0x43a6ff,ban:0x6fc3ff,cei:0xff5a45,das:0x46606a,cbn:0xffc21a,sw:0xf4efe8,com:0xd99ae0,arb:0x8fe08a,ped:0x5fb878,lev:0xff8f6b,fre:0xffb27a,gar:0x8fd6c4,cai:0x9fb0b6};
VUE({id:'i',P,W,S,U:SRC,COL,F,sun:[.35,.86,-.5],AN:{gar:[90,96,30],cei:[84,140,-20],cai:[0,150,-40],com:[62,114,56],flo:[20,54,40]},
see:(s,p,k)=>k!='ro'||s.view=='sol',
build({T,v3,add,raw,B,RL,lamp,mix,PI,sm,cl,F:f}){
 const X=f.X,yf=52;
 // plancher : tôle nervurée puis tapis qui se soulève
 add('flo','','pnt',B.grid((u,v)=>{const z=mix(96,-30,u),x=mix(-88,88,v),q=z>70?sm((z-70)/26)*26:0;return[x,yf-1.2+q+.5*Math.sin(x*.5)*(z<70?1:0),z]},30,120));
 for(let i=0;i<8;i++){const x=[-70,-52,-34,-60,20,60,72,-20][i],z=[60,30,64,-6,50,20,66,-10][i];add('flo','','bolt',B.cyl(1.6,.4,'y',x,yf-.5,z))}
 add('flo','','carp',B.grid((u,v)=>{const z=mix(95,66,u),x=mix(-87,87,v),q=z>70?sm((z-70)/26)*26:0;return[x,yf+1.2+q,z]},16,30));add('flo','ta','carp',B.grid((u,v)=>[mix(-87,87,v),yf+1.2,mix(66,-28,u)],20,30),[0,yf,66]);
 // trou du tapis sous les pieds du conducteur, rempli de feuilles
 {const pv=[0,yf,66],hole=(r,m,h)=>add('flo','ta',m,B.grid((u,v)=>{const t=v*2*PI,q=r*u*(1+.16*Math.sin(t*3+1)+.09*Math.sin(t*5));return[55+q*1.25*Math.cos(t),yf+h,56+q*.72*Math.sin(t)]},6,50),pv);hole(8.6,'dark',1.45);hole(7.2,'bak',1.6);for(let i=0;i<9;i++)add('flo','ta','exh',B.box(2.2,.15,1.2,0,0,0,.05).rotateX(.3*Math.sin(i*5)).rotateY(i*1.7).translate(55+5*Math.sin(i*2.3),yf+1.9,56+2.8*Math.cos(i*3.1)),pv)}
 // taches de rouille d'exemple, visibles tapis levé
 for(const[x,z,r]of[[-74,52,8],[76,40,6],[-62,-16,7],[70,-20,5]])add('flo','ro','exh',B.grid((u,v)=>{const t=v*2*PI,q=r*u*(1+.22*Math.sin(t*3+x)+.13*Math.sin(t*7+z));return[x+q*Math.cos(t),yf-.45,z+q*.7*Math.sin(t)]},6,60));
 // sièges
 const seat=(p,x,w,n)=>{const z=0,y=yf+18;add(p,'','pnt',B.box(w-8,3,40,x,yf+3,z,.6));for(const s of[1,-1])add(p,'','pnt',B.box(3,12,38,x+s*(w/2-7),yf+9,z,.6));add(p,'','plast',B.box(w-4,6,46,x,y,z,2));for(let i=0;i<n;i++){const xx=x+(i-(n-1)/2)*(w/n),q=w/n-1.4;add(p,'','fab',B.box(q,12,50,xx,y+8,z+1,5));add(p,'',p=='ban'?'plaid':'cloth',B.box(q*.7,2,42,xx,y+13.6,z+1,1));const bk=g=>g.rotateX(-.22).translate(xx,y+10,z-20);add(p,'','fab',bk(B.box(q,62,12,0,30,0,5)));add(p,'',p=='ban'?'plaid':'cloth',bk(B.box(q*.7,52,2,0,30,6,1)));add(p,'','fab',bk(B.box(Math.min(26,q-6),16,8,0,70,0,3.6)));for(const s of[1,-1])add(p,'','chr',bk(B.cyl(.6,10,'y',s*6,62,0)))}};
 seat('sie',46,50,1);seat('ban',-38,88,2);add('sie','','plast',B.cyl(3,3,'x',73,yf+22,-14));add('sie','','plast',B.box(5,4,30,20,yf+46,-2,2));
 // ceintures
 const belt=(x0,x1,s)=>{const top=[x0,152,-22],mid=[x1+s*4,yf+30,2],lo=[x0-s*3,yf+16,-18];const strip=(a,b,c)=>{const cu=new T.CatmullRomCurve3([v3(...a),v3(...b),v3(...c)]);return B.grid((u,v)=>{const p=cu.getPoint(u);return[p.x,p.y+(v-.5)*4.4,p.z+(v-.5)*1.2]},30,2)};add('cei','','dark',strip(top,[mix(x0,x1,.5),116,-2],mid));add('cei','','dark',strip(mid,[mix(x0,x1,.5),yf+31,10],lo));add('cei','','red',B.box(3.4,6,2.4,mid[0]-s*1,mid[1]-3,mid[2],.6));add('cei','','plast',B.box(5,7,4,x0,154,-22,1.2))};belt(84,24,-1);belt(-84,-18,1);
 // planche de bord et compteur : relevés sur les photos, formes communes dans cabine.js
 const CB=window.CAB;CB.corps(add,B,T,'das');CB.facade(add,B,'das');CB.compteur(add,raw,B,T,'cbn');CB.arbre(add,B,'arb');
 const zc=63.2,CV={ro:0xff2a18,am:0xffa020,bl:0x3a7bff};VO.forEach((q,i)=>{const x=30+i*4;add('cbn','','bak',B.box(3.2,1.7,.5,x,117.9,zc-.2,.3));lamp('v'+i,[x,117.9,zc-1],CV[q[1]],5);lamp('w'+i,[x,117.9,zc-1],CV[q[1]],2.4)});
 // volant et commodos : même place que dans l'onglet Freins et direction
 const c2=[42,110,56],ax=v3(8,40,-30).normalize(),wh=g=>{RL.mv(g,...c2,[ax.x,ax.y,ax.z]);return g};this.ax=ax;add('sw','sw','leat',wh(B.ring(20.5,1.5,'y')),c2);add('sw','sw','plast',wh(B.lat([[0,1.4],[6,1],[7,-1],[5,-3],[0,-3]])),c2);for(const t of[0,2.3,-2.3])add('sw','sw','plast',wh(B.box(3.4,1.4,15,0,0,13.4,.5).rotateY(t)),c2);
 add('com','','plast',B.tube([[40.4,103,62],[41.4,107,58.5]],4.4,8));for(const s of[1,-1]){add('com','','plast',B.tube([[41+s*3,106,59.4],[41+s*14,108,59],[41+s*20,110,57.4]],.9,16));add('com','','cer',B.box(3,.3,.5,41+s*17,110,57.4,.1))}
 // pédales
 [['pe',54,96],['pf',36,96],['pa',26.4,95]].forEach(([k,x,y],i)=>{const pv=[x,y,90];add('ped',k,'steel',B.tube([[x,y,90],[x,y-12,88],[x,yf+15,80]],.9,16),pv);add('ped',k,'rub',i==2?B.box(5,13,1.4,x,yf+13,79,.6):B.box(8,6,1.6,x,yf+14,78.6,.6),pv);if(i<2)for(let j=0;j<4;j++)add('ped',k,'dark',B.box(7,.5,.5,x,yf+12+j*1.4,77.6,.1),pv)});add('ped','','bolt',B.cyl(1,34,'x',42,95,90));add('ped','','pnt',B.box(38,10,3,42,97,94,1));
 // leviers
 CB.levier(add,B,T);
 const hp=[16,yf+8,2];add('fre','hf','steel',B.tube([hp,[16,yf+15,14],[16,yf+22,32]],1.1,16),hp);add('fre','hf','leat',B.tube([[16,yf+18,22],[16,yf+23,35]],1.9,8),hp);add('fre','hf','chr',B.cyl(.8,1.6,'z',16,yf+23.6,37),hp);add('fre','','plast',B.box(7,8,16,16,yf+5,4,2));
 // garnitures de porte
 for(const s of[1,-1]){const k=s>0?'gg':'gd';add('gar',k,'vinyl',f.side(B,s,-14,72,z=>Math.max(47,z>44?47+(z-44)*1.05:47),z=>z>40?108-(z-40)*.28:108,30,16,9.5));for(const y of[91,80])add('gar',k,'dark',B.tube([-13,8,30,50,68].map(z=>[s*(X(y,z)-9.9),y,z]),.35,40));
  // manivelle, poignée, trous d'aération du bas de porte, barre d'appui
  const q=[s*(X(98,30)-10.4),98,30];add('gar',k,'plast',B.cyl(3,1.8,'x',...q));add('gar',k,'plast',B.tube([[q[0]-s*1.4,98,30],[q[0]-s*2.2,96.4,24],[q[0]-s*2.2,94.6,18]],1.2,14));add('gar',k,'plast',B.cyl(1.7,4,'x',q[0]-s*3.8,94.4,17.4));
  add('gar',k,'dark',B.box(1.2,6,11,s*(X(97,52)-10.2),97,52,.6));add('gar',k,'plast',B.box(1.4,3.6,4.4,s*(X(97,52)-11),97,51,.4));
  for(let i=0;i<13;i++)for(let j=0;j<4;j++)add('gar',k,'bak',B.cyl(.5,.4,'x',s*(X(60,4)-10),56+j*2.1,-7+i*1.75+(j%2)*.8));
  if(s<0)add('gar',k,'dark',B.tube([[s*(X(112,-6)-9),113,-6],[s*(X(112,0)-13),114,0],[s*(X(112,18)-14),113,18],[s*(X(112,36)-13),110,36],[s*(X(112,44)-9),108,44]],2,40));
  else{add('gar',k,'dark',B.box(10,7,46,X(108,14)-13,109,14,2.6));add('gar',k,'bak',B.box(5,.4,7,X(108,30)-13,112.5,28,.2))}
  add('gar',k,'tin',f.side(B,s,-14,72,z=>Math.max(44,z>44?44+(z-44)*1.05:44),116,20,8,8.6));if(s<0)add('gar',k,'exh',f.side(B,s,2,22,45,48.4,12,3,9.7))}
 // cloison et plancher de charge
 add('cai','','tin',B.grid((u,v)=>{const x=mix(-1,1,v),y=mix(yf,f.roof(-34)-6,u);return[x*(Math.min(X(y,-34),92)-6)*(y>185?1-(y-185)/110:1),y,-34+.7*Math.sin(u*40)]},60,20));add('cai','','pnt',B.grid((u,v)=>{const z=mix(-36,f.ZT+8,u),x=mix(-84,84,v);return[x,yf-1+.7*Math.sign(Math.sin(x*.32)),z]},10,160));for(const s of[1,-1])for(let i=0;i<4;i++)add('cai','','steel',B.ring(2,.4,'y',s*72,yf+1,mix(-56,f.ZT+24,i/3)));
},

pose(st,api,dt){const v=st.view,q=this,pn=v=='pdl'?PD[st.li][3]:0,w=st.calm?1:.5-.5*Math.cos(st.t*2.2);for(const k of['pe','pf','pa'])api.i(k).forEach(o=>o.rotation.x=k==pn?.34*w:0);
 api.i('ta').forEach(o=>o.rotation.x=v=='sol'?.95*REEL.ez(st.amt):0);
 q.n=(q.n??0)+((/voy|pos|tout/.test(v)?1:0)-(q.n??0))*(st.calm?1:.04);const hot=v=='voy'&&st.li==2,low=v=='voy'&&st.li==5;q.h=(q.h||0)+((hot?1:0)-(q.h||0))*(st.calm?1:.05);q.l=(q.l||0)+((low?1:0)-(q.l||0))*(st.calm?1:.05);CAB.aiguilles(api,0,q.n*(.55-.5*q.l),50+q.n*(38+34*q.h));
 if(v=='voy'){const b=st.calm||st.t%1<.62;VO.forEach((x,i)=>i==st.li&&b&&(api.lamp('v'+i,1),api.lamp('w'+i,1)))}}})}
