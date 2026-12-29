// Carrosserie du Jumper : fourgon entier, structure, rouille, porte, coulissante, démontage.
{
const NS=' Dessin approché à l’œil, sans plan.',P={
cap:['Capot','Il couvre le moteur. Il s’ouvre depuis le pare-brise : charnières en haut, serrure en bas.','Regarde la rouille sur son bord avant, là où tapent les gravillons.',4,'ph2 wik'],
fac:['Face avant et calandre','Les fentes par où l’air entre vers le radiateur.','Juste derrière : le radiateur, puis la traverse que l’acide de batterie peut ronger.',2,'wik tra'],
ail:['Ailes avant','Elles couvrent les roues avant.','Sur tes photos : un répétiteur orange de chaque côté, et une grande trappe carrée à gauche. Le long du passage de roue, l’eau et la boue restent coincées. C’est un point de rouille cité sur ce modèle.',4,'ph2 mat'],
mon:['Montants','Les poteaux qui tiennent le toit autour du pare-brise et des portes.','Ils ne se démontent pas : ils sont soudés. Une bosse ici peut trahir un choc.',1,''],
pb:['Pare-brise','Vitre collée ou posée sur joint, elle ferme l’avant de la cabine.','Un éclat ou une fissure dans le champ de vision peut être refusé au contrôle technique.',1,''],
pav:['Pavillon','Le toit. Le tien est le bas, 2,13 m, d’après tes photos.','Un propriétaire signale de la rouille et de la peinture qui pèle sur le toit. Monte voir, avec un escabeau.',3,'d1 d3 sil'],
pog:['Porte avant gauche','La porte du conducteur.','Passe le doigt sous l’arête du bas : les bas de porte rouillent.',2,'mat'],
pod:['Porte avant droite','La porte des passagers.','De la rouille se voit tout en bas, derrière la garniture. Sa patte d’arrêt est rouillée aussi.',4,'ph2 mat'],
cou:['Porte coulissante','Elle s’écarte de la caisse puis recule. Trois points la guident : en haut, au milieu, en bas.','Un galet usé la fait tomber ou coincer. Sur ta photo, son coin bas arrière commence à rouiller.',4,'ph2 gal gui'],
rai:['Rail du milieu','Le rail extérieur sur lequel roule le galet central.','Le tour du rail est un point de rouille cité. Sale, il use les galets.',2,'mat gal'],
flg:['Flanc gauche','La grande tôle du côté conducteur, sans ouverture.','Une peinture plus brillante ou des plis disent qu’il a été repris.',1,''],
fld:['Flanc droit','La tôle derrière la porte coulissante.','Regarde-la de biais : les ondulations se voient en lumière rasante.',1,''],
fla:['Encadrement arrière','Le cadre des portes du coffre.','Regarde le bas, sous le joint : l’eau y stagne.',1,''],
arg:['Porte arrière gauche','Une des deux portes du coffre.','Je ne sais pas si elles sont vitrées. Je les ai dessinées en tôle.',2,'wik'],
ard:['Porte arrière droite','L’autre porte du coffre.','Ouvre-la à fond et secoue-la : un jeu vient des charnières.',1,''],
pca:['Pare-chocs avant','Une grande pièce en plastique gris foncé.','Pour accéder à la traverse, un propriétaire décrit deux longues vis plus les vis dans les passages de roues.',2,'tra'],
pcr:['Pare-chocs arrière','Il protège le bas des portes et sert de marche.','S’il est tordu, regarde les longerons juste derrière.',1,''],
pha:['Phares','Le grand bloc éclaire. La partie claire et striée, côté aile, clignote.','Un phare opaque peut être refusé au contrôle technique. Ça se polit.',4,'ph2 wik'],
feu:['Feux arrière','Freinage, position, clignotant, recul.','Une ampoule grillée n’est rien. Un feu plein d’eau annonce un joint mort. Ordre des couleurs repris de photos d’autres Jumper : le tien est à vérifier.',2,'wik'],
ret:['Rétroviseurs','Grands et noirs, tenus par deux bras chacun.','Sans réglage électrique visible : tu les règles à la main. Vérifie que la glace ne vibre pas.',4,'ph2'],
rep:['Répétiteurs','Les petits clignotants orange sur les ailes.','Un de chaque côté. Ils doivent clignoter avec les autres.',4,'ph2'],
tpa:['Trappe de l’aile gauche','Très probablement l’accès au plein de gazole.','Je la vois sur ta photo, fermée. C’est la seule trappe visible sur les deux flancs. Ouvre-la pour confirmer.',4,'ph2'],
vit:['Vitres de cabine','Une vitre qui descend, un triangle fixe devant, dans la même porte.','De la mousse verte pousse dans les joints : nettoie-la, puis fais monter et descendre chaque vitre.',4,'ph2'],
ess:['Essuie-glaces','Deux bras et deux balais.','Essaie toutes les vitesses et le lave-glace.',1,''],
bas:['Bas de caisse','Les longues poutres creuses sous les portes. Elles tiennent la caisse.','Elles rouillent de l’intérieur vers l’extérieur, dit un propriétaire. Quand la bulle se voit, le mal est fait derrière.',2,'sil tcn'],
lon:['Longerons','Les deux poutres principales qui courent sous tout le fourgon.','Un propriétaire conseille de les tester au tournevis et à l’aimant : l’aimant ne tient pas sur du mastic.',2,'lon'],
tra:['Traverse sous le radiateur','La poutre en travers, tout devant, qui porte le radiateur.','Rongée par l’eau et l’acide du côté de la batterie. Elle tient par 6 vis M12, 3 de chaque côté, dont le filetage n’est pas standard.',3,'tra'],
trv:['Traverses de plancher','Elles relient les deux longerons et portent le plancher.','Leur nombre et leur place ici sont une illustration.',1,''],
pla:['Plancher','La tôle de charge.','Souvent caché sous du bois. Demande à en soulever un coin.',1,''],
pas:['Passages de roues','Les tôles rondes autour des roues.','Projection de sel et de graviers : un des premiers points de rouille.',2,'mat tcn'],
rou:['Roues','Jantes de 15 pouces en tôle, sans enjoliveur.','Jantes rouillées en surface sur tes photos. Lis l’âge du pneu : quatre chiffres sur le flanc, semaine puis année. Pneus trouvés pour ce modèle : 195/70 R 15 ou 205/70 R 15. La bonne taille est écrite sur le flanc du pneu et sur l’étiquette de porte.',3,'pne'],
ssu:['Ancrages de suspension','Là où les lames arrière s’accrochent à la caisse.','Rouille citée par un spécialiste. C’est de la sécurité : un ancrage percé se fait souder par un pro.',2,'tcn'],
cab:['Cabine','Les sièges et le tableau de bord, en simplifié.','Le détail est dans l’onglet Intérieur.',1,''],
gla:['Vitre','Elle glisse entre deux rails.','Lente ou de travers : rail sec ou lève-vitre fatigué.',1,''],
lev:['Lève-vitre','Un mécanisme qui transforme la rotation en montée.','À manivelle sur ton fourgon : pas de moteur, donc pas de panne électrique. Le mécanisme dessiné reste un principe général.',4,'ph2'],
gli:['Rails de vitre','Ils guident la vitre.','Un peu de silicone en bombe, jamais de graisse.',1,''],
ser:['Serrure','Elle accroche la porte au montant.','Elle doit fermer sans claquer fort.',1,''],
tir:['Tringles','Elles relient les poignées à la serrure.','Une poignée qui tourne dans le vide, c’est souvent une agrafe en plastique cassée.',1,''],
hp:['Haut-parleur, place à vérifier','Le son, dans le bas de la porte.','La garniture est percée de petits trous à cet endroit. Tes haut-parleurs sont là, mais je ne sais pas si l’un d’eux est dans la porte.',1,'ph2 toi'],
eco:['Trous d’écoulement','L’eau de pluie entre toujours dans une porte. Elle doit ressortir en bas.','Bouchés, ils font rouiller la porte de l’intérieur. Débouche-les avec un fil de fer.',1,''],
gah:['Galet du haut','Il roule dans un rail caché sous le toit.','Il empêche la porte de basculer.',2,'gal gui'],
gam:['Galet du milieu','Il roule dans le rail extérieur, sur le flanc.','C’est lui qu’on voit. Contrôle son jeu en soulevant la porte ouverte.',2,'gal gui'],
gab:['Galet du bas','Il porte le poids et suit le rail du seuil.','Il travaille dans la boue du marchepied.',2,'gal gui'],
rab:['Rail du bas','Une gorge dans le marchepied.','Aspire-le : un gravier suffit à bloquer la porte.',1,''],
rah:['Rail du haut','Une gorge sous le bord du toit.','Un peu de graisse sèche.',1,'']};
const RO=[// nom, gravité 1 à 3, position, où regarder, pourquoi, source
['Traverse sous le radiateur',3,F=>[-40,40,186],'Couche-toi devant le fourgon, regarde derrière le pare-chocs, surtout du côté de la batterie.','L’eau coule sur la batterie, prend un peu d’acide et ronge la poutre qui porte le radiateur. Pièce neuve : 147 € en 2007.','tra'],
['Dessous de batterie',2,F=>[-66,71,152],'Soulève ou éclaire sous la batterie : tôle blanche, verte ou feuilletée ?','C’est le point de départ des dégâts de la traverse. L’eau descend ensuite vers le passage de roue avant.','tra lon'],
['Longerons',3,F=>[42,44,-20],'Dessous, sur toute la longueur. Tape, appuie au tournevis, passe un aimant.','Ce sont les poutres principales. L’aimant qui ne colle pas trahit du mastic.','lon'],
['Bas de caisse gauche',3,F=>[95,38,30],'Sous la porte du conducteur, par-dessous et par l’intérieur du marchepied.','Ils rouillent par derrière. Une cloque de peinture dehors veut dire un trou dedans.','sil tcn'],
['Bas de caisse droit',3,F=>[-95,38,-70],'Sous la porte coulissante. Sur ta photo, le coin près de la roue arrière est piqué.','Même mal, aggravé par la boue du rail.','ph2 sil mat'],
['Ancrages des lames arrière',3,F=>[52,46,F.ZR+66],'Suis la lame arrière jusqu’à sa fixation, devant et derrière la roue.','Un spécialiste cite la rouille des supports de suspension. Trou = contrôle technique refusé.','tcn'],
['Passages de roues arrière',2,F=>[88,70,F.ZR],'Passe la main sur le bord intérieur, roue braquée ou non.','Gravillons et sel. Cité par deux sources.','mat tcn'],
['Passages de roues avant',2,F=>[90,72,120],'Derrière la roue, là où la boue s’entasse.','L’eau de la batterie y descend aussi.','mat lon'],
['Points de levage',2,F=>[92,36,-6],'Sous le bas de caisse, près des roues : l’endroit où l’on pose le cric.','Écrasés ou percés, on ne peut plus lever le fourgon sans danger.','mat'],
['Bas des portes',2,F=>[-98,45,20],'Sur ta photo : porte passager, tout en bas, la rouille soulève déjà la peinture. Passe le doigt sous l’arête des deux portes.','Les trous d’écoulement se bouchent, l’eau reste.','ph2 mat'],
['Marchepieds',2,F=>[88,42,20],'Soulève les tapis de cabine.','Cité par un forum. Un tapis mouillé cache souvent un trou.','mat'],
['Rail de la coulissante',2,F=>[-99,113.6,F.ZR+20],'Le tour du rail, sur le flanc droit.','La saleté garde l’eau contre la tôle.','mat'],
['Toit et gouttières',1,F=>[60,F.H-6,20],'Monte sur un escabeau.','Un propriétaire décrit rouille et peinture qui pèle. Une galerie peut avoir percé la peinture.','sil']];
RO.forEach((r,i)=>P['z'+i]=[r[0],r[3],r[4]+' '+['','Gravité faible : surtout esthétique.','Gravité moyenne : à traiter vite.','Gravité forte : touche à la solidité.'][r[1]],2,r[5]]);
const EXT=['cap','fac','ail','mon','pb','pav','pog','pod','cou','rai','flg','fld','fla','arg','ard','pca','pcr','pha','feu','ret','rep','tpa','vit','ess','rou','bas','pla','lon','trv','tra','pas','ssu','cab'],STR=['bas','lon','tra','trv','pla','pas','ssu'],PO=['pog','ret','vit','lev','gli','ser','tir','hp','eco','gla','mon','bas'],CO=['cou','rai','gah','gam','gab','rab','rah','fld','bas','fla','pav','mon'];
const W={
tout:{n:'Fourgon entier',p:EXT,l:['cap','pog','cou','pav','arg'],tint:1,tour:1,re:1,t:'Ton Jumper, de l’extérieur',x:()=>`Fourgon en tôle : 2 portes avant, 1 coulissante à droite, 2 portes de coffre. Longueur ${VAN.OPT.lon[1][VAN.lon].split(', ')[1]}, largeur 2,00 m, hauteur ${VAN.OPT.toit[1][VAN.toit].split(', ')[1]}. Toit bas : visible sur tes photos. Modèle court : très probable, car la roue arrière touche presque la porte coulissante. Mesure 2,85 m entre les centres de roues pour en être sûr.`,src:'ph2 d1 d2 d3 d4',s:'cou',cam:()=>[[0,VAN.F.H*.42,206-VAN.F.L/2],[.78,.3,1],VAN.F.L*1.72]},
sys:{n:'Tous les systèmes',p:[],sys:1,c:'Caisse soulevée',per:14,re:1,s:'cap',t:'Tout ce qui se cache dedans',x:'Une couleur par système. Touche une pièce, éteins un système, ou soulève la caisse avec le curseur.',v:st=>Math.round(st.amt*170)+' cm',cam:()=>[[0,95,206-VAN.F.L/2],[.95,.55,.9],VAN.F.L*1.85]},
struct:{n:'Structure',p:EXT.filter(p=>p!='cab'),see:Object.fromEntries(EXT.filter(p=>!STR.includes(p)).map(p=>[p,.07])),l:STR,t:'Ce qui tient tout',x:'Un fourgon tient par son dessous : deux longerons, des traverses, les bas de caisse. La tôle autour est fine. Soigne d’abord le dessous, ensuite la peinture. Forme et place des poutres approchées.',src:'lon tcn',s:'lon',re:1,cam:()=>[[0,50,206-VAN.F.L/2],[.9,-.32,.75],VAN.F.L*1.75]},
rou:{n:'Rouille',p:[...EXT.filter(p=>p!='cab'),...RO.map((_,i)=>'z'+i)],see:Object.fromEntries(EXT.map(p=>[p,STR.includes(p)?.5:.1])),l:[],lt:'Les 13 points à vérifier',back:1,re:1,list:RO.map((r,i)=>({n:`<span class="dot" style="background:${['','#8fe08a','#ffd166','#ff5a45'][r[1]]}"></span>${r[0]}`,t:r[0],x:'<b>Où :</b> '+r[3]+'<br><b>Pourquoi :</b> '+r[4],src:r[5],p:['z'+i],cam:()=>{const q=r[2](VAN.F);return[q,[q[0]>=0?1:-1,q[1]<50?-.12:.45,q[2]>100?.9:q[2]<VAN.F.ZR+30?-.7:.35],330]}})),s:'z0',cam:()=>[[0,70,206-VAN.F.L/2],[.95,.1,.85],VAN.F.L*1.85]},
ouvre:{n:'Ouvrants',p:EXT,l:['cap','pog','pod','cou','arg'],c:'Ouverture',re:1,t:'Tout s’ouvre',x:'Ouvre tout une fois par an et graisse les charnières. Écoute, regarde les écarts : une porte qui frotte ou un jour plus large d’un côté peut trahir un choc. Trajectoires des portes approchées.',src:'gal gui',s:'cou',cam:()=>[[-10,100,206-VAN.F.L/2],[-.9,.42,.95],VAN.F.L*2.25]},
porte:{n:'Intérieur d’une porte',p:PO,see:{pog:.16,mon:.35,bas:.35,ret:.5,vit:.2},l:['gla','lev','ser','tir','eco'],c:'Vitre',v:s=>Math.round((1-s.amt)*100)+' % levée',t:'Dans la porte du conducteur',x:'Derrière la garniture : une vitre qui glisse dans deux rails, un lève-vitre, une serrure et des tringles. Principe commun à presque toutes les portes. La forme exacte des pièces du Jumper n’a pas été trouvée.',src:'',s:'lev',cam:[[92,104,30],[-1,.12,.22],270]},
coul:{n:'Porte coulissante',p:CO,see:{cou:.35,pav:.15,mon:.3,fla:.3},l:['gah','gam','gab','rai','rab'],c:'Ouverture',re:1,t:'Trois galets, trois rails',x:'La porte s’écarte d’abord vers l’extérieur, puis roule vers l’arrière. Elle tient par trois points : haut, milieu, bas. Porte qui tombe quand on l’ouvre : commence par le galet du milieu.',src:'gal gui',s:'gam',cam:()=>[[-95,105,-95],[-1,.3,.55],430]},
dem:{n:'Démonter',p:EXT,l:['pca','cap','ail'],s:'pca',t:'',x:'',re:1,cam:()=>[[0,95,206-VAN.F.L/2],[.85,.35,1],VAN.F.L*2.15]}};
const S=[
['Le fourgon est complet',[],'L’ordre suit un but précis : atteindre la traverse sous le radiateur, puis dégager l’avant et les ouvrants. L’ordre est le mien, sauf mention.','Frein à main serré, première engagée, cales derrière les roues. Batterie débranchée, borne moins d’abord.',''],
['Pare-chocs avant',['pca'],'Un propriétaire décrit deux longues vis, plus celles dans les passages de roues.','Débranche les phares additionnels avant de tirer. À deux, il est large et souple.','tra',[[0,60,170],[.5,.18,1],420]],
['Phares',['pha'],'Dévisse, puis débranche les prises à l’arrière.','Ne tire pas sur les fils : appuie sur le verrou de la prise.','',[[0,75,170],[.5,.2,1],400]],
['Calandre et face avant',['fac'],'Elle dégage le radiateur.','Tôle fine et coupante : mets des gants.','',[[0,75,170],[.4,.25,1],400]],
['Traverse sous le radiateur',['tra'],'6 vis M12, 3 par côté. Le propriétaire qui l’a fait prévient que leur filetage n’est pas standard : garde les anciennes.','Attache le radiateur avec des sangles AVANT de dévisser : c’est la traverse qui le porte.','tra',[[0,45,175],[.6,.1,1],380]],
['Capot',['cap'],'Marque la place des charnières au feutre, puis dévisse à deux.','Une personne de chaque côté. Un capot qui glisse casse le pare-brise.','',[[0,110,150],[.7,.5,1],480]],
['Ailes avant',['ail','rep','tpa'],'Vissées ou soudées ? Je n’ai pas trouvé la réponse pour ce modèle : cherche les vis le long du capot avant de tirer.','Si l’aile est soudée, arrête : c’est un travail de carrossier.','',[[60,90,130],[1,.3,.9],420]],
['Porte du conducteur',['pog','ret'],'Débranche le faisceau, retire la butée, puis les charnières.','Une porte pèse lourd. Cale-la sur une caisse avec une couverture avant la dernière vis.','',[[90,100,30],[1,.25,.6],480]],
['Porte du passager',['pod'],'Même méthode.','À deux, toujours.','',[[-90,100,30],[-1,.25,.6],480]],
['Porte coulissante',['cou'],'Elle sort par l’arrière de son rail, une fois la butée retirée.','La porte la plus lourde. Trois personnes, et jamais seul en pente.','gal',()=>[[-90,100,-90],[-1,.25,.5],560]],
['Portes du coffre',['arg','ard'],'Débranche les feux ou la plaque, puis les charnières.','Le vent les rabat : attache-les ouvertes.','',()=>[[0,110,VAN.F.ZT],[.6,.25,-1],560]],
['Pare-chocs et feux arrière',['pcr','feu'],'Dernières pièces à dévisser. Ce qui reste est soudé : c’est la caisse.','Profite-en pour regarder le bout des longerons.','',()=>[[0,70,VAN.F.ZT],[.6,.2,-1],480]]];
const F={pca:[0,-6,70],pha:[0,0,60],fac:[0,0,55],tra:[0,-26,40],cap:[0,85,10],ail:[0,34,60],pog:[95,0,20],pod:[-95,0,20],cou:[-90,0,-40],arg:[50,0,-90],ard:[-50,0,-90],pcr:[0,-10,-70],feu:[0,0,-45],ret:[14,0,0],rep:[0,34,60],tpa:[0,34,60]};
const COL={cap:0xf4f4f1,fac:0xe8e8e4,ail:0xcfe3ea,mon:0x9fb4bb,pb:0x8fc3d6,pav:0xf4f4f1,pog:0xffc98a,pod:0xffc98a,cou:0xff9b6b,rai:0x6fc3ff,flg:0xe3e9ea,fld:0xe3e9ea,fla:0x9fb4bb,arg:0xffd98a,ard:0xffd98a,pca:0x5b6f77,pcr:0x5b6f77,pha:0xfff3c4,feu:0xff6a55,ret:0x5b6f77,rep:0xffb02e,tpa:0xffb02e,vit:0x8fc3d6,ess:0x46606a,bas:0xff8f6b,lon:0xffb02e,tra:0xff5a45,trv:0xffd166,pla:0xb7c6ca,pas:0xd99ae0,rou:0x46606a,ssu:0x8fe08a,cab:0x6d8087,gla:0x8fd3ea,lev:0xffd166,gli:0x6fc3ff,ser:0xff8f6b,tir:0xffb27a,hp:0x46606a,eco:0x43a6ff,gah:0xff8f6b,gam:0xffd166,gab:0x8fe08a,rab:0x6fc3ff,rah:0x6fc3ff};
RO.forEach((r,i)=>COL['z'+i]=[0,0x8fe08a,0xffd166,0xff5a45][r[1]]);
VUE({id:'b',sys:1,tint:1,opts:['lon','toit'],P,W,S,U:SRC,COL,F,sun:[.5,.8,.5],
AN:{cou:()=>[-99,130,-75],pav:()=>[0,VAN.F.H,-60],arg:()=>[45,120,VAN.F.ZT],ard:()=>[-45,120,VAN.F.ZT],pog:[99,100,30],pod:[-99,100,30],ail:[96,96,130],tpa:[96,96,121],rep:[97,110,100],ret:[113,146,81],lon:[42,50,40],trv:()=>[0,50,VAN.F.ZR+90],ssu:()=>[52,50,VAN.F.ZR+64],pas:()=>[88,74,VAN.F.ZR],bas:[96,44,20],pha:[74,92,190],rou:()=>[88,60,VAN.F.ZR],vit:[96,150,40]},
see:(s,p,k)=>s.view!='porte'||!/^(ret|vit)$/.test(p)||k=='pg',
build({T,v3,add,B,RL,F:f,PI,mix,sm,pt}){const{ZR,ZT,X,WR,WX,RA}=f;
 for(const[p,k,m,g,a]of f.peau(B)){let q=p;if(p=='bas')q='bas';add(q,k,m,g,a)}
 // roues
 for(const s of[1,-1])for(const z of[f.ZF,ZR]){const w=RL.wheel(9.8,4.6,s);for(const[k,m]of[['tyre','tyre'],['rim','silv'],['nut','steel'],['cap','plast'],['valve','rub']])add('rou','',m,w[k].translate(s*WX,WR,z))}
 // passages de roues : coque intérieure sombre
 for(const s of[1,-1])for(const z of[f.ZF,ZR])add('pas','','dark',B.grid((u,v)=>{const a=mix(0,1,u)*PI,x=mix(66,95.5,v),r=39.4;return[s*x,WR+4+(r-4)*Math.sin(a),z+r*Math.cos(a)]},40,4)),add('pas','','dark',B.grid((u,v)=>{const a=u*PI,r=39.4*v;return[s*66,WR+4+(r-4*v)*Math.sin(a),z+r*Math.cos(a)]},24,3));
 // plancher, longerons, traverses, bas de caisse
 for(const[a,b,x0,x1]of[[76,ZR+RA+2,-88,88],[ZR+RA+2,ZR-RA-2,-65,65],[ZR-RA-2,ZT+6,-88,88]])add('pla','','under',B.box(x1-x0,1.2,a-b,0,52,(a+b)/2,.4));for(let x=-60;x<=60;x+=12)add('pla','','under',B.box(3,1.3,76-ZT-8,x,53.1,(76+ZT+6)/2,.5));
 add('pla','','under',B.grid((u,v)=>[mix(-88,88,v),mix(52,106,sm(u*1.15)),mix(76,92,u)],14,4));
 for(const s of[1,-1]){const L=[[45,50,198],[45,50,150],[43,46,110],[42,44,70],[42,44,ZR+70],[43,52,ZR+30],[43,53,ZR-20],[42,47,ZT+8]].map(q=>[q[0]*s,q[1],q[2]]);add('lon','','chas',RL.loft(L.map(([x,y,z])=>[[x-3.6,y-5,z],[x+3.6,y-5,z],[x+3.6,y+5,z],[x-3.6,y+5,z]])));
  add('bas','','under',B.box(11,12,(76-(ZR+RA+4)),s*89,44,(76+ZR+RA+4)/2,2));
  for(const z of[ZR+66,ZR-62]){add('ssu','','chas',B.box(9,12,12,s*52,46,z,1.6));add('ssu','','steel',B.cyl(1.5,11,'x',s*52,42.5,z))}}
 for(let z=62;z>ZT+20;z-=(62-ZT-20)/7.001)add('trv','','chas',B.box(168-(Math.abs(z-ZR)<RA+4?42:0),6,5,0,48.4,z,1));
 add('tra','','chas',B.box(124,8,7,0,40,188,1.4));for(const s of[1,-1]){add('tra','','chas',B.box(9,13,9,s*57,43,186,1.4));for(const y of[38,43,48])add('tra','','bolt',B.bolt(s*62,y,186,'x',.8,s>0?1:-1))}
 // cabine simplifiée
 for(const[x,w]of[[42,50],[-34,88]]){add('cab','','fab',B.box(w,14,50,x,86,16,5));add('cab','','fab',B.box(w,58,12,x,120,-10,5).translate(0,0,0));add('cab','','dark',B.box(w-8,24,42,x,68,14,2))}for(const x of[42,-14,-56])add('cab','','fab',B.box(26,16,9,x,158,-13,4));
 add('cab','','dark',B.box(172,30,36,0,112,82,8));add('cab','','dark',B.grid((u,v)=>[mix(-86,86,v),mix(125,121,u),mix(70,122,u)],4,4));{const g=new T.TorusGeometry(20,1.5,12,56);g.rotateX(-.95);add('cab','','rub',g.translate(42,122,54))}
 // porte du conducteur
 const pv=[96,100,110.5],x0=89.5,ZD=22,D=(p,m,g,k='pg')=>add(p,k,m,g,k=='pg'?pv:undefined);
 D('gla','glass',B.grid((u,v)=>{const z=mix(14,102,v),y=mix(110,Math.min(183,f.pil(z)-13),u);return[X(y,z)-2.4,y,z]},14,14),'gl');D('gla','chr',B.box(.8,1.4,76,x0+3,110,52,.2),'gl');D('gla','plast',B.box(1.6,3,44,x0+3,108,52,.5),'gl');
 for(const z of[12.4,66])D('gli','steel',B.box(2.4,z>50?92:112,2.2,x0+3,z>50?94:108,z,.6));
 const DZ=(p,m,g,k)=>D(p,m,g.translate(0,0,ZD),k);
 DZ('lev','steel',B.box(1.2,52,3.4,x0,86,30,.4));DZ('lev','bolt',B.cyl(5.4,1.6,'x',x0-1.6,78,30));DZ('lev','plast',B.cyl(3.4,3,'x',x0-3.4,78,30));DZ('lev','rub',B.tube([[x0+.7,106,29],[x0+.2,96,26],[x0-1.4,82,26],[x0-1.4,74,30],[x0-.4,61,31]],.4,30));DZ('lev','rub',B.tube([[x0+.7,106,31],[x0,96,34],[x0-1.4,80.4,33.8]],.4,30));DZ('lev','steel',B.box(1,4,10,x0+1,106,30,.3),'gl');
 DZ('ser','steel',B.box(3.4,15,9,x0+1,102,-11,.8));DZ('ser','bolt',B.cyl(1.8,3.6,'x',x0+3.6,104,-14));DZ('tir','steel',B.tube([[x0,104,-7],[x0-.6,104,8],[x0-.6,106,24]],.3,24));DZ('tir','steel',B.tube([[x0,109,-9],[x0,114,-9.5],[x0,121,-9.5]],.3,16));DZ('tir','plast',B.box(1.6,4,11,x0-1.4,106,28,.6));
 DZ('hp','rub',B.cyl(8,2.4,'x',x0-1.6,60,4,7));DZ('hp','steel',B.cyl(4.4,4,'x',x0+1,60,4,5.6));for(const z of[-8,12,32,48])DZ('eco','ebl',B.cyl(1.1,1.4,'y',91.6,43.6,z));
 // coulissante : galets et rails
 const zS=-8,zE=-124;add('gam','co','steel',B.box(6,3,14,-95,113.6,zE+9,.8));add('gam','co','rub',B.cyl(1.7,1.8,'y',-99,113.6,zE+1));add('gab','co','steel',B.box(14,2.4,12,-84,45,zS-5,.8));add('gab','co','rub',B.cyl(2.2,2,'y',-78,44,zS-5));add('gab','co','rub',B.cyl(1.7,1.4,'z',-78,47,zS-1));add('gah','co','steel',B.box(12,2.4,9,-84,185,zS-5,.8));add('gah','co','rub',B.cyl(1.9,2,'y',-78,186.5,zS-5));
 const rl=(y,p)=>add(p,'','alu',B.tube([[-73,y,zS-1],[-78,y,zS-8],[-86,y,zS-20],[-89,y,zS-34],[-89,y,zE+4]],1.3,60));rl(42.4,'rab');rl(188.6,'rah');
 // points de rouille
 RO.forEach((r,i)=>pt('z'+i,['','ok','amb','red'][r[1]],...r[2](f)))},
pose(st,api){const o=st.view=='ouvre'?st.amt:0,c=st.view=='coul'?st.amt:o,ez=REEL.ez;
 api.i('cap').forEach(g=>g.rotation.x=-1.0*ez(Math.min(1,o*1.6)));api.i('pg').forEach(g=>g.rotation.y=-1.05*ez(o));api.i('pd').forEach(g=>g.rotation.y=1.05*ez(o));
 api.i('ag').forEach(g=>g.rotation.y=-1.75*ez(o));api.i('ad').forEach(g=>g.rotation.y=1.75*ez(o));
 const a=ez(Math.min(1,c/.28)),b=ez(Math.max(0,(c-.16)/.84));api.i('co').forEach(g=>g.position.set(-11*a,0,-100*b));
 api.i('gl').forEach(g=>g.position.y=st.view=='porte'?-56*st.amt:0)}})}
