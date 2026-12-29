// Radio : brochage de la prise d'après la norme ISO 10487-1 ; place et forme ovale des haut-parleurs d'après des propriétaires ; tracé des câbles illustré.
{
const RD=[-14,93.4,72],HP=[[73,96,67.4],[-73,96,67.4]],TL=-.5,DIR=[0,Math.sin(TL),-Math.cos(TL)];
const P={
rad:['Autoradio, absent chez toi','Il reçoit la station et pousse le son vers les haut-parleurs.','Tes photos montrent un trou vide sous le chauffage. Le poste dessiné est au format courant « 1 DIN », 18 × 5 cm. Mesure le trou avant d’acheter.',1,'ph2 rkey'],
cag:['Cadre de l’autoradio','La cage en tôle qui retient le poste.','Des languettes pliées la tiennent dans la planche.',2,'rkey'],
cle:['Clés d’extraction','Deux outils plats à glisser dans les trous de la façade.','Quelques euros. Sans elles, on casse la façade.',2,'rkey'],
isa:['Prise A : le courant','Huit places : permanent, contact, éclairage, masse.','La norme donne le rôle de chaque place. Je n’ai pas la preuve que la tienne n’a pas été modifiée.',2,'iso'],
isb:['Prise B : les haut-parleurs','Huit places : quatre haut-parleurs, deux fils chacun.','Les fils « moins » ne doivent jamais être reliés ensemble.',2,'iso'],
bg:['Boîte à fusibles de la cabine','Elle est dans la boîte à gants. Le fusible utile est le n° 11, 15 A.','Une table du Ducato 230 met la radio, l’allume-cigare et le plafonnier sur ce fusible. Ton étiquette ne cite pas la radio : à vérifier.',4,'ph2 toi fd2'],
hpg:['Haut-parleur gauche','Un carton qui bouge et pousse l’air.','Ovale, derrière la grille du bas, d’après des propriétaires. Tu m’as dit que tes haut-parleurs sont là. Leur taille et leur état restent à vérifier.',2,'toi ph2 rov rmo rb6'],
hpd:['Haut-parleur droit','Le jumeau du gauche.','Pas plus de deux haut-parleurs d’origine dans les récits trouvés. Le tien a pu être modifié.',2,'toi rov rb6'],
gri:['Grilles','Elles protègent l’emplacement des haut-parleurs.','Une de chaque côté, en bas de la planche. Présentes sur tes photos.',4,'ph2 rb6'],
das:['Planche de bord','Le grand meuble en plastique.','Redessinée d’après tes photos, sans mesure.',4,'ph2'],
fhp:['Fils des haut-parleurs','Deux fils par haut-parleur.','Couleurs d’origine non trouvées. Repère-les avant de couper.',1,''],
fal:['Fils d’alimentation','Un fil toujours alimenté, un fil avec la clé, une masse.','Tracé illustré.',1,''],
ant:['Antenne','La tige qui capte les ondes.','Sur le toit chez deux propriétaires. Elle se dévisse et se remplace seule.',2,'ran rab'],
emb:['Pied d’antenne','Il tient la tige et la relie au câble.','Il casse à l’intérieur sans que ça se voie. Il doit toucher la tôle nue pour bien capter.',2,'ran rab'],
cab:['Câble d’antenne','Un câble rond et blindé, du toit au poste. Chez toi, il traîne près des pédales.','Tu l’as reconnu sur ta photo. Attache-le tout de suite : il peut se prendre dans une pédale. Son trajet derrière la garniture est illustré. Un câble d’origine de 2,90 m est vendu pour Boxer.',4,'ph2 toi rca'],
ped:['Pédales','Embrayage, frein, accélérateur.','Rappel de leur place : le câble d’antenne traîne juste à côté.',4,'ph2'],
rac:['Trajet à refaire','Du bas des pédales jusqu’au trou de la radio.','Passe derrière la planche, loin des pédales, de la colonne de direction et du chauffage. Longueur à mesurer.',1,''],
pla:['Plafonnier et platine','La lampe de cabine et la plaque qui la porte.','Le pied d’antenne est juste derrière. La plaque gêne l’accès, sur un Jumper de 1999.',2,'rab'],
son:['Son','L’air qui vibre.','Dessin.',1,''],
twe:['Petits haut-parleurs d’aigus','Un ajout : ils rendent les voix claires.','Collés sur les montants du pare-brise, à hauteur d’oreille.',2,'rmo'],
por:['Haut-parleurs de porte','Un ajout, en 16 cm.','Ta garniture est percée de petits trous en bas, à l’arrière. Un emplacement existe peut-être déjà derrière : démonte avant de découper.',1,'ph2 rmo'],
cai:['Caisson de graves','Un ajout derrière ou sous le siège.','Il lui faut son propre câble avec un fusible près de la batterie.',2,'rmo']};
const PI0=[
['A4','Le + avec la clé','Il dit au poste de s’allumer quand tu mets le contact.',['A',4]],['A7','Le + permanent','Il garde l’heure et les stations quand la clé est retirée.',['A',7]],['A8','La masse','Le retour du courant.',['A',8]],['A6','L’éclairage','Il baisse la lumière du poste quand les feux sont allumés.',['A',6]],['A5','L’antenne électrique','Le poste envoie 12 V quand il s’allume. Vide si ton antenne est une simple tige.',['A',5]],
['B3 et B4','Haut-parleur avant droit','3 est le plus, 4 le moins.',['B',3,4]],['B5 et B6','Haut-parleur avant gauche','5 est le plus, 6 le moins.',['B',5,6]],['B1 et B2','Arrière droit','1 est le plus, 2 le moins. Vide si tu n’as que deux haut-parleurs.',['B',1,2]],['B7 et B8','Arrière gauche','7 est le plus, 8 le moins.',['B',7,8]]];
const AJ=[
{n:'Garder les emplacements',t:'Un ovale neuf à la place',x:'Le plus simple. Mesures relevées : 14 × 9 cm sur un Ducato 2001, 10 × 15 cm sur un Jumper 2001, 4 × 6 pouces dans une boutique. Démonte et mesure avant d’acheter.',src:'rov rjv rjb',p:['hpg','hpd']},
{n:'Ajouter les aigus',t:'Les voix redeviennent claires',x:'Deux petits haut-parleurs en hauteur, sur les montants. C’est l’ajout le plus conseillé par les propriétaires.',src:'rmo',p:['twe']},
{n:'Percer les portes',t:'Du 16 cm, dans la zone percée',x:'Meilleur son. Regarde d’abord derrière les petits trous de ta garniture. S’il n’y a pas de logement, il faut découper et protéger de l’eau qui coule dans la porte.',src:'rmo',p:['por'],w:'Vitre baissée, vérifie qu’elle ne touche pas l’aimant avant de percer.'},
{n:'Un caisson',t:'Des graves sous le siège',x:'Il soulage les petits haut-parleurs.',src:'rmo',p:['cai'],w:'Fusible à moins de 30 cm de la batterie, sinon un câble abîmé peut mettre le feu.'}];
const PO=[
{n:'1. Attacher l’antenne',t:'D’abord, dégager les pédales',x:'Le câble qui traîne est celui de l’antenne. Fixe-le avec deux colliers en plastique, à l’écart des pédales et de la colonne.',src:'toi ph2',p:['cab'],cam:[[48,74,76],[-.45,.4,-1],115],w:'Un câble sous une pédale peut l’empêcher de descendre ou de remonter. Fais-le avant de reprendre la route.'},
{n:'2. Le courant',t:'Fusible 11, boîte à gants',x:'Une table du Ducato 230 met la radio sur le même fusible que l’allume-cigare. Répare donc l’allume-cigare d’abord : tu sauras que le courant arrive.',src:'fd2 toi',p:['bg'],cam:[[-52,111,66],[.1,.3,-1],70]},
{n:'3. Regarder au fond du trou',t:'Y a-t-il une prise ?',x:'Éclaire le fond. Deux prises carrées : la connexion est toute prête. Des fils nus : isole-les un par un, puis repère-les au multimètre.',src:'ph2 iso',p:['isa','isb'],cam:[[-10,92,80],[.35,.4,1],90],w:'Débranche le moins de la batterie avant de toucher des fils nus.'},
{n:'4. Repérer trois fils',t:'Permanent, clé, masse',x:'Multimètre sur 20 V continu, fil noir sur la tôle nue. 12 V clé retirée : permanent, place A7. 12 V clé tournée seulement : place A4. La masse va en A8.',src:'iso',p:['fal'],cam:[[-24,90,82],[.2,.4,1],130]},
{n:'5. Les deux haut-parleurs',t:'Derrière les grilles du bas',x:'Démonte une grille. S’il reste un vieux haut-parleur, mesure-le : longueur, largeur, profondeur, écart entre les vis. Choisis du 4 ohms, la valeur courante, si la notice du poste l’accepte.',src:'rov rb6',p:['hpg','hpd'],cam:[[0,102,62],[-.25,.05,-1],290]},
{n:'6. Tirer les fils',t:'Deux fils par côté',x:'Gauche sur B5 et B6, droite sur B3 et B4. Le fil repéré va sur le plus, des deux côtés, sinon les graves s’annulent.',src:'iso',p:['fhp'],cam:[[0,96,78],[-.2,.5,1],250],w:'Ne relie jamais un fil de haut-parleur à la tôle : tu peux détruire le poste.'},
{n:'7. Remonter l’antenne',t:'Jusqu’au trou de la radio',x:'Si le bout est coupé, il faut une fiche neuve ou un câble complet. Vert : le trajet à refaire, dessiné pour l’exemple.',src:'rca',p:['rac','cab'],cam:[[22,84,78],[-.25,.4,-1],210]},
{n:'8. Essayer avant de fermer',t:'Gauche, droite, stations',x:'Branche tout, écoute chaque côté, coupe la clé, remets-la : l’heure doit rester. Ensuite seulement, glisse le poste dans son cadre.',src:'',p:['rad'],cam:[[-14,94,62],[-.35,.25,-1],120]}];
const PAN=[
{n:'Le poste ne s’allume pas',t:'Deux fusibles à voir',x:'Le n° 11 (15 A) dans la boîte de cabine, puis le petit fusible au dos du poste. Une table du Ducato 230 met aussi l’allume-cigare et le plafonnier dessus : regarde s’ils marchent.',src:'fd2 iso',p:['bg','rad']},
{n:'Il oublie l’heure et les stations',t:'Pas de + permanent',x:'Un propriétaire de Boxer 2000 décrit exactement cela : tout est coupé avec la clé. Mesure A7 clé retirée : tu dois lire 12 V.',src:'rbo iso',p:['isa','fal']},
{n:'Il vide la batterie',t:'Il reste allumé',x:'A4 et A7 sont peut-être inversés, ou les deux branchés en permanent. Retire le poste une nuit pour vérifier.',src:'iso',p:['isa','rad']},
{n:'Un seul côté joue',t:'Fil, prise ou haut-parleur',x:'Inverse gauche et droite sur la prise B. Le silence change de côté : le poste ou le réglage. Il reste : le haut-parleur ou son fil.',src:'',p:['hpg','hpd','fhp']},
{n:'Ça grésille',t:'Le carton est fendu',x:'Appuie doucement au centre avec deux doigts : ça ne doit pas gratter.',src:'',p:['hpg','hpd']},
{n:'Peu de stations, du souffle',t:'Antenne ou son pied',x:'Tire doucement sur la tige : si elle vient avec un bout du pied, il est cassé dedans. C’est arrivé sur un Ducato 1994.',src:'ran',p:['ant','emb']},
{n:'De l’eau goutte du plafonnier',t:'Joint du pied d’antenne',x:'Le trou est juste au-dessus. Refais le joint et cherche la rouille autour.',src:'rab',p:['emb','pla']},
{n:'Un sifflement suit le moteur',t:'Mauvaise masse',x:'Refais la masse du poste sur de la tôle propre, loin des autres fils.',src:'',p:['fal','isa']}];
const AD=['ped','son','twe','por','cai','cle'];
const W={
tout:{n:'Vue d’ensemble',p:null,not:AD,g:1,see:{das:.3},l:['rad','hpg','hpd','ant','cab','rac','bg'],s:'rad',t:'Ce qu’il te faudrait pour écouter la radio',x:'Le trou sous le chauffage est vide et le câble d’antenne traîne près des pédales. Voici l’installation complète, avec les deux haut-parleurs et le poste à sa place probable.',src:'ph2 toi rov ran',cam:()=>[[0,136,56],[-.55,.38,-1],440]},
sig:{n:'Le trajet du son',p:null,not:['ped','twe','por','cai','cle','gri','pla'],see:{das:.14,son:.5},l:['ant','rad','hpg','hpd'],s:'rad',c:'Volume',v:s=>s.amt<.05?'coupé':Math.round(s.amt*30)+' sur 30',per:9,t:'De l’onde à ton oreille',x:'Violet : l’onde descend de l’antenne. Orange : le poste l’envoie, amplifiée, aux haut-parleurs. Leur carton vibre et pousse l’air. Mouvement grossi pour le voir.',src:'',cam:()=>[[8,150,58],[-.4,.3,-1],415]},
prise:{n:'La prise, fil par fil',nh:1,p:['rad'],l:[],s:'isa',list:PI0.map(q=>({n:q[0]+' : '+q[1],t:q[1],x:q[2]+' Vu de l’arrière du poste. Mesure avant de brancher : en 29 ans, le câblage a pu changer.',p:[q[3][0]=='A'?'isa':'isb'],src:'iso'})),lt:'Quelle place ?',cam:[[-9.4,93.7,80],[.05,.12,1],21]},
hp:{n:'Dans un haut-parleur',p:['hpg'],l:['hpg'],s:'hpg',c:'Pièces',v:s=>s.amt<.08?'assemblées':'écartées',per:8,t:'Un aimant, une bobine, un carton',x:'Le courant passe dans la bobine de cuivre. L’aimant la pousse et la tire. Le carton collé dessus fait bouger l’air. Intérieur dessiné d’après le principe général.',src:'',cam:[[73,95.5,69],[-1,.12,-.55],44]},
toit:{n:'L’antenne',p:['ant','emb','cab','rac','pla','rad','das'],see:{das:.16},g:1,l:['ant','emb','pla','cab'],s:'emb',t:'Une tige, un pied, un câble',x:'Le pied traverse le toit derrière le plafonnier. Le tien arrive près des pédales : il reste à le remonter jusqu’au poste. Regarde s’il est coupé ou s’il a encore sa fiche.',src:'toi ph2 rab rca',cam:()=>[[-20,VAN.F.roof(38)-26,46],[-.7,.12,-1],330]},
pos:{n:'Poser la radio',nh:1,p:null,not:['son','twe','por','cai','cle'],see:{das:.22},g:1,l:[],s:'rad',list:PO,lt:'Dans cet ordre',cam:[[0,100,60],[-.35,.35,-1],330]},
ajo:{n:'Améliorer',p:null,not:['ped','son','cle','pla','ant','emb','cab','rac'],see:{das:.22},g:1,l:[],s:'twe',list:AJ,lt:'Quelle option ?',cam:[[0,104,40],[-.5,.4,-1],400]},
pan:{n:'Pannes',p:null,not:AD,see:{das:.22},g:1,l:[],list:PAN,lt:'Que remarques-tu ?',s:'rad',cam:()=>[[0,130,56],[-.45,.38,-1],400]},
dem:{n:'Démonter',p:null,not:['ped','son','twe','por','cai'],see:{das:.45},g:1,l:['rad'],s:'rad',t:'',x:'',cam:()=>[[0,120,58],[-.35,.35,-1],320]}};
const S=[
['Tout est en place',[],'Prépare les clés d’extraction, un multimètre et du ruban. Note la station et le code du poste s’il en a un.','Débranche le moins de la batterie. Certains postes demandent un code ensuite : cherche-le avant.',''],
['Autoradio',['rad','cle'],'Glisse les deux clés dans les trous, jusqu’au clic. Tire droit, sans secouer.','Ne tire pas d’un coup : les fils sont courts derrière.','rkey',[[-14,93,60],[-.35,.25,-1],120]],
['Prises',['isa','isb'],'Appuie sur le verrou de chaque prise. Débranche aussi le câble rond de l’antenne.','Photo avant de débrancher. Ne coupe aucun fil : un adaptateur coûte quelques euros.','iso',[[-14,93,66],[-.45,.35,-1],120]],
['Cadre',['cag'],'Redresse les languettes, puis sors le cadre. Inutile pour un simple changement de poste.','La tôle coupe : gants.','rkey',[[-14,93,62],[-.35,.25,-1],110]],
['Bas de la planche et grilles',['gri'],'Un bloc de plastique sous le volant cache le haut-parleur gauche. Il a des vis cachées.','S’il résiste, il reste une vis : ne force pas.','rb6 rov',[[0,102,62],[-.25,.05,-1],270]],
['Haut-parleurs',['hpg','hpd'],'Débranche les deux fils et note lequel est le plus. Mesure l’ovale pour en racheter un.','Tiens-le par le métal : le carton se perce avec un doigt.','rov',[[0,102,62],[-.25,.05,-1],280]],
['Plafonnier et platine',['pla'],'Déclipse la lampe, puis dévisse la plaque. Elle peut être très large.','Travaille à deux : la plaque tombe sur la tête. Rien n’est documenté pour le toit haut.','rab',()=>[[0,VAN.F.roof(38)-14,40],[-.5,-.12,-1],200]],
['Antenne, pied et câble',['ant','emb','cab','rac'],'Dévisse la tige, puis l’écrou sous le toit. Attache une ficelle au câble avant de le tirer.','Fourgon à l’arrêt, escabeau stable. Refais le joint, sinon l’eau entrera.','ran rca',()=>[[0,VAN.F.roof(38)-4,36],[-.6,.25,-1],230]]];
const F={rad:[0,4,-34],cle:[0,4,-46],isa:[4,-14,-22],isb:[8,-6,-24],cag:[0,10,-26],gri:[0,-6,-26],hpg:[8,-10,-34],hpd:[-8,-10,-34],pla:[0,-20,-6],ant:[0,34,0],emb:[0,20,0],cab:[24,0,-14],rac:[0,-8,-20]};
const COL={rad:0xffc21a,cag:0x8fa6ad,cle:0xf4efe8,isa:0xff6a45,isb:0x8fe08a,bg:0x43a6ff,hpg:0xff9b3d,hpd:0xffb27a,gri:0x7a8f96,das:0x46606a,ped:0x8fa6ad,fhp:0x8fe08a,fal:0xff6a45,ant:0xd99ae0,emb:0xb06fe0,cab:0xc79bf0,rac:0x8fe08a,pla:0xffe9a8,son:0xffb27a,twe:0x5fd0ff,por:0x6fc3ff,cai:0x3a7bff};
// place d'un contact : 1 3 5 7 en haut, 2 4 6 8 en bas, pas de 6 mm ; C en haut, B au milieu, A en bas
const CT=(b,n)=>[RD[0]+5.65+(Math.ceil(n/2)-2.5)*.6,RD[1]+{C:1.35,B:0,A:-1.35}[b]+(n%2?.25:-.25),RD[2]+8.1];
VUE({id:'a',P,W,S,U:SRC,COL,F,AN:{bg:[-52,94,54],das:[0,128,84],cab:s=>s.view=='pos'&&s.li==0?[62,66,72]:[86,150,80],rac:[30,80,82],son:[0,90,40],fhp:[30,95,76],fal:[36,99,72],isa:[-8,91,82],isb:[-6,96,82],gri:[-73,102,64],ant:()=>[0,VAN.F.roof(38)+22,20],emb:()=>[0,VAN.F.roof(38)+2,38],pla:()=>[14,VAN.F.roof(38)-9,34]},
see:(s,p,k)=>k!='so'||s.view=='prise',
build({T,v3,add,raw,B,RL,flow,lamp,PI,mix,F:f}){const[x,y,z]=RD;
 // poste : façade côté cabine (z petit), prises à l'arrière
 add('rad','','steel',B.box(17.8,5,15.4,x,y,z,.3));add('rad','','dark',B.box(18.6,5.7,1.6,x,y,z-8.4,.6));add('rad','','plast',B.cyl(1.25,1.6,'z',x+7,y-.4,z-9.8));add('rad','','cer',B.box(.2,.7,.2,x+7,y+.3,z-10.7,.05));add('rad','','bleu',B.box(9,1.7,.3,x-.6,y+1.2,z-9.3,.1));for(let i=0;i<6;i++)add('rad','','plast',B.box(1.3,.8,.6,x-4.9+i*1.7,y-1.2,z-9.4,.2));add('rad','','bak',B.box(12,.35,.4,x-.6,y+2.35,z-9.2,.05));for(const s of[1,-1])for(const q of[1.5,-1.5])add('rad','','bak',B.cyl(.22,.4,'z',x+s*8.9,y+q,z-9.2));for(let i=0;i<9;i++)add('rad','','steel',B.box(.25,3.6,.5,x-4.6+i*.62,y+.2,z+7.9,.05));
 add('rad','','brass',B.cyl(.85,1.2,'z',x-7.9,y-1.4,z+8.1));add('rad','','dark',B.cyl(.4,1.3,'z',x-7.9,y-1.4,z+8.15));
 // embase selon la norme : trois parties, contacts de 2,8 × 0,5 mm au pas de 6 mm
 const X=x+5.65;for(const[b,o]of[['C',1.35],['B',0],['A',-1.35]]){const w=b=='C'?3.5:2.9,cx=X+(b=='C'?.3:0);add('rad','so','dark',B.box(w,1.15,.7,cx,y+o,z+7.9,.08));for(const s of[1,-1]){add('rad','so','plast',B.box(w+.24,.12,1.2,cx,y+o+s*.62,z+8.15,.03));add('rad','so','plast',B.box(.12,1.3,1.2,cx+s*(w/2+.06),y+o,z+8.15,.03))}for(let n=1;n<=(b=='C'?10:8);n++){const c=CT(b,n);add('rad','so',b=='C'?'steel':'brass',B.box(.06,.28,.9,c[0],c[1],z+8.2,.02))}}
 // repères : lettres et numéros
 const tx=(s,px,py,h,c)=>{const k=document.createElement('canvas');k.width=k.height=96;const g=k.getContext('2d');g.fillStyle=c;g.font='800 76px Archivo,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s,48,52);const m=new T.Mesh(new T.PlaneGeometry(h,h),new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,depthWrite:false}));m.position.set(px,py,z+8.86);m.renderOrder=5;raw('rad','so',m)};
 for(const b of'ABC')tx(b,X-(b=='C'?1.85:1.85),CT(b,1)[1]-.25,.75,'#ffc21a');for(const b of'AB')for(let n=1;n<=8;n++){const c=CT(b,n);tx(n+'',c[0]+.17,c[1],.26,'#ffffff')}
 // cadre et clés
 for(const s of[1,-1]){add('cag','','steel',B.box(18.5,.12,14,x,y+s*2.72,z-.6,.03));add('cag','','steel',B.box(.12,5.5,14,x+s*9.2,y,z-.6,.03));add('cag','','steel',B.box(19.6,.5,.2,x,y+s*2.9,z-7.6,.05));add('cle','','steel',B.box(.16,3.4,9,x+s*8.9,y,z-13,.04));add('cle','','steel',B.ring(1.7,.22,'x',x+s*8.9,y,z-18.6))}
 // fiches et fils
 for(const[p,o,m]of[['isa',-1.35,'dark'],['isb',0,'cer']]){add(p,'',m,B.box(2.8,1.05,2.2,X,y+o,z+9.5,.15));for(let n=1;n<=8;n++){if(p=='isa'&&n<4)continue;const q=[X+(Math.ceil(n/2)-2.5)*.6,y+o+(n%2?.25:-.25),z+10.4];add(p,'',p=='isa'?({4:'red',5:'bleu',6:'amb',7:'amb',8:'dark'})[n]:['cer','bleu','ok','amb'][Math.ceil(n/2)-1],B.tube([q,[q[0],q[1]-.2,q[2]+1.6],[X-1+n*.12,y+o-2.4,z+12.6]],.12,12))}}
 const A0=[X-.5,y-3.8,z+12.6],B0=[X-.5,y-2.4,z+12.6],BG=[-52,99,74.6],fa=[BG,[-44,92,86],[-24,86,90],A0];add('fal','','red',B.tube(fa,.4,50));add('fal','','dark',B.tube([A0,[0,84,86],[6,80,90]],.35,20));add('fal','','brass',B.cyl(1.1,.4,'z',6,80,90));
 const fg=[B0,[10,92,84],[44,96,80],[71,96,74]],fd=[B0,[-26,90,85],[-48,94,80],[-71,96,74]];for(const q of[fg,fd]){add('fhp','','ok',B.tube(q,.32,50));add('fhp','','dark',B.tube(q.map(a=>[a[0],a[1]-.7,a[2]]),.32,50))}
 // pédales, pour situer le câble
 [[54,96],[36,96],[26.4,95]].forEach(([x,y],i)=>{add('ped','','steel',B.tube([[x,y,90],[x,y-12,88],[x,67,80]],.9,16));add('ped','','rub',i==2?B.box(5,13,1.4,x,65,79,.6):B.box(8,6,1.6,x,66,78.6,.6))});add('ped','','bolt',B.cyl(1,34,'x',42,95,90));add('ped','','pnt',B.box(38,10,3,42,97,94,1));
 // fusibles : aucune case radio sur l'étiquette, le 11 est le suspect
 CAB.fus(add,B,'bg',[11]);CAB.gant(add,B,'bg');CAB.couv(add,B,'bg');CAB.etiq(raw,T,'bg');
 // haut-parleurs ovales : 14 × 9 cm, face vers -z puis basculés vers les pieds
 const ov=(g,o)=>g.scale(1,.643,1).rotateX(TL).translate(...o),pt=(g,o)=>g.rotateX(TL).translate(...o),L=(pf,o)=>ov(B.lat(pf,'z'),o);
 HP.forEach((o,i)=>{const p=i?'hpd':'hpg',k=i?'d':'g';
  add(p,'sa'+k,'steel',L([[7,-.3],[7,.1],[6.1,.2],[5.6,1.2],[3.6,3.2],[2.4,3.4],[2.4,3.1],[3.4,2.9],[5.4,1],[5.9,-.1],[7,-.3]],o),o);for(const[a,b]of[[5.4,3.1],[-5.4,3.1],[5.4,-3.1],[-5.4,-3.1]])add(p,'sa'+k,'bolt',pt(B.cyl(.35,.5,'z',a,b,-.3),o),o);
  add(p,'ma'+k,'iron',pt(B.lat([[0,5.6],[3.1,5.6],[3.2,5.4],[3.2,3.7],[3,3.5],[1.3,3.5],[1.3,4.6],[1.05,4.6],[1.05,3.5],[0,3.5]],'z'),o),o);add(p,'ma'+k,'steel',pt(B.cyl(3.25,.35,'z',0,0,3.6),o),o);
  add(p,'co'+k,'dark',L([[6,-.1],[5.7,-.45],[5.3,-.1],[5,.1],[2,2.2],[1.4,2.5],[1.4,2.65],[2.1,2.35],[5.1,.25],[5.4,.05],[5.7,-.3],[6,.05]],o),o);add(p,'co'+k,'plast',pt(B.lat([[0,1.5],[.8,1.7],[1.4,2.3],[1.4,2.45],[.7,1.9],[0,1.7]],'z'),o),o);
  add(p,'bo'+k,'brass',pt(B.lat([[1.12,2.6],[1.24,2.6],[1.24,4.3],[1.12,4.3],[1.12,2.6]],'z'),o),o);for(let j=0;j<8;j++)add(p,'bo'+k,'brass',pt(B.ring(1.25,.07,'z',0,0,3.1+j*.15),o),o);
  add('gri','','dark',B.box(15.6,.8,1,o[0],101.4,64.8,.2));add('gri','','dark',B.box(15.6,.8,1,o[0],90.6,64.8,.2));for(const e of[1,-1])add('gri','','dark',B.box(.8,11,1,o[0]+e*7.6,96,64.8,.2));for(let j=0;j<11;j++)add('gri','','plast',B.box(14.4,.45,.8,o[0],91.7+j*.86,64.5,.1));
  for(let j=0;j<3;j++)add('son','n'+j+k,'cer',ov(B.ring(5,.16,'z'),o),o);
  lamp('h'+k,[o[0],o[1]+DIR[1]*2,o[2]+DIR[2]*2],0xffb27a,20)});
 // planche de bord : même dessin que l'onglet Intérieur
 CAB.corps(add,B,T,'das');CAB.facade(add,B,'das',{gri:1,gant:1});
 // antenne, plafonnier, câble
 const yr=f.roof(38);add('emb','','rub',B.lat([[0,0],[2.9,0],[2.7,1],[1.6,2.6],[.9,3.4],[0,3.4]],'y',0,yr,38));add('emb','','steel',B.cyl(.7,4,'y',0,yr-2,38));add('emb','','bolt',B.cyl(1.7,.8,'y',0,yr-1.4,38));add('emb','','steel',B.cyl(2.4,.3,'y',0,yr-.8,38));add('ant','','steel',B.tube([[0,yr+3,38],[0,yr+22,24],[0,yr+44,8]],.28,24));add('ant','','rub',B.tube([[0,yr+3,38],[0,yr+8,34.3]],.6,8));add('ant','','dark',new T.SphereGeometry(.5,14,10).translate(0,yr+44,8));
 add('pla','','plast',B.box(74,1.4,20,0,yr-6.4,34,.6));add('pla','','plast',B.box(15,2.4,7,0,yr-7.6,33,.8));add('pla','','lamp',B.box(11,1,5,0,yr-8.8,33,.4));for(const a of[-30,0,30])add('pla','','bolt',B.cyl(.5,.5,'y',a,yr-7.3,41));
 const yp=Math.min(yr-5,188),cb=[[0,yr-4,38],[30,yr-5,44],[66,yp,52],[82,176,66],[88,150,82],[86,128,88],[80,106,88],[74,86,84],[66,70,78],[59,62,70],[52,60.5,62]],rr=[[66,70,78],[56,78,87],[36,84,90],[12,90,90],[x-7.9,y-1.2,z+13],[x-7.9,y-1.4,z+8.6]];add('cab','','dark',B.tube(cb,.36,140));add('cab','','brass',B.cyl(.6,1.8,'x',51,60.5,61.6));add('rac','','ok',B.tube(rr,.3,80));add('rac','','brass',B.cyl(.6,1.6,'z',x-7.9,y-1.4,z+9.4));
 flow('an',cb.slice(0,-2).concat(rr.slice(1)),.8,0xd99ae0,0xd99ae0,8);flow('hg',fg,.8,0xffb02e,0xff9b3d,6);flow('hd',fd,.8,0xffb02e,0xff9b3d,6);flow('al',fa,.8,0xffc21a,0xffc21a,6);lamp('tp',[0,yr+44,8],0xd99ae0,16);lamp('f1',CAB.at(11,3),0xffa020,10);
 for(const b of'AB')for(let n=1;n<=8;n++){const c=CT(b,n);lamp(b+n,[c[0],c[1],z+8.9],b=='A'?0xff6a45:0x8fe08a,1.15)}
 // ajouts possibles
 for(const s of[1,-1]){const yy=134,zz=113,xx=s*(f.X(yy,zz)-11);add('twe','','dark',B.lat([[0,0],[1.9,0],[2,1],[1.6,2.2],[0,2.4]],'z',xx,yy,zz-3));add('twe','','silv',new T.SphereGeometry(1,20,14).translate(xx,yy,zz-3));const px=f.X(66,48)-9;add('por','','dark',B.lat([[0,1.6],[2,1.8],[6.6,.2],[7.4,-.2],[8.2,0],[8.2,1.2],[0,3]],'x',s*px,66,48).scale(1,1,1));add('por','','steel',B.ring(8.1,.35,'x',s*px,66,48));add('por','','iron',B.cyl(4,3.4,'x',s*(px+3.4),66,48))}
 add('cai','','carp',B.box(34,26,16,46,68,-27,1));add('cai','','dark',B.lat([[0,1.4],[3,1.6],[9.4,.2],[10.4,-.4],[11,0],[11,.6]],'z',46,69,-18.6));add('cai','','silv',B.ring(10.8,.3,'z',46,69,-18.6));
},
pose(st,api){const v=st.view,a=st.amt,vol=v=='sig'?a:0,e=v=='hp'?REEL.ez(a):0,t=st.t,b=st.calm?.6:Math.sin(t*26)*(.55+.45*Math.sin(t*3.1));
 ['g','d'].forEach((k,i)=>{const o0=HP[i],mv=(key,d)=>api.i(key+k).forEach(o=>o.position.set(o0[0]+DIR[0]*d,o0[1]+DIR[1]*d,o0[2]+DIR[2]*d));mv('sa',e*1);mv('ma',-e*8);mv('bo',e*4.2+vol*b*.5);mv('co',e*10+vol*b*.7);
  for(let j=0;j<3;j++)api.i('n'+j+k).forEach(o=>{const q=st.calm?(j+1)/3.4:(t*.8+j/3)%1;o.position.set(o0[0],o0[1]+DIR[1]*(3+q*30),o0[2]+DIR[2]*(3+q*30));const s=(1+q*1.7)*(vol>.05?1:0)+.0001;o.scale.set(s,s,s)});if(vol>.05)api.lamp('h'+k,.15+vol*.35)});
 if(v=='sig'){api.flow('an',1.4);api.lamp('tp',.7);if(vol>.05){api.flow('hg',.6+vol*2);api.flow('hd',.6+vol*2)}}if(v=='tout'){api.flow('an',.6);api.flow('hg',.6);api.flow('hd',.6)}if(v=='pos'){const i=st.li;if(i==1)api.lamp('f1',.9);if(i==1||i==3)api.flow('al',1);if(i==5||i==7){api.flow('hg',1);api.flow('hd',1)}if(i>5)api.flow('an',1)}if(v=='toit'){api.flow('an',1);api.lamp('tp',.6)}
 if(v=='prise'){const q=PI0[st.li][3];for(const n of q.slice(1))api.lamp(q[0]+n,1)}if(v=='pan'&&st.li==0)api.lamp('f1',.9);if(v=='pan'&&st.li==1)api.flow('al',1)}})}
