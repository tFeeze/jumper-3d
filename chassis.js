// Freins, suspension, direction. Disques, tambours, lames, triangles et crémaillère : confirmés par les catalogues. Formes simplifiées, places approchées.
{
const P={
wheel:['Roues','15 pouces, 5 vis. Les roues avant tirent, freinent et dirigent.','Pneus 195/70 R15 ou 205/70 R15 selon la version. La pression à suivre est celle de l’étiquette du fourgon : voir le tableau plus bas.',3,'pne pn2'],
dis:['Disques avant','Un disque en fonte que les plaquettes pincent pour freiner.','280 mm de diamètre, 24 mm d’épaisseur neufs, 21,9 mm au minimum. Certaines versions ont du 300 mm : mesure avant de commander.',3,'dsq'],
cal:['Étriers','La pince qui serre les plaquettes.','Lucas ou Brembo selon le véhicule. La marque est moulée dessus : elle décide des plaquettes.',2,'dsq'],
pad:['Plaquettes','Une garniture qui s’use à la place du disque.','Moins de 3 mm de garniture : on change. C’est un repère courant, pas une valeur de ce modèle.',1,''],
tam:['Tambours arrière','Une cloche en fonte. Le frein pousse de l’intérieur.','254 mm de diamètre, 57 mm de large.',3,'tam'],
seg:['Segments','Deux mâchoires qui s’écartent contre le tambour.','Un petit cylindre les pousse. S’il fuit, le tambour est gras et le fourgon tire d’un côté.',2,'tam'],
ped:['Pédale de frein','Elle pousse le liquide, avec l’aide du servofrein.','Elle doit être dure. Molle ou qui descend : n’achète pas sans réparation.',1,''],
srv:['Servofrein','Un gros tambour qui multiplie la force de ton pied.','Un diesel n’a pas de dépression naturelle : une pompe à vide la fabrique. Sur tes photos : à gauche, contre la cloison, en partie caché.',4,'ph'],
mc:['Maître-cylindre et bocal','Il transforme l’appui du pied en pression de liquide.','Liquide noir : il a vieilli. On le change tous les deux ans, c’est un conseil général. Sur tes photos : bocal jauni à bouchon bleu, liquide brun-orangé, niveau qui paraît bas.',4,'ph'],
lin:['Tuyaux de frein','Ils portent la pression aux quatre roues.','Points faibles cités : tuyaux rouillés sous le plancher. Une fuite, et la pédale tombe.',2,'tcn'],
hb:['Frein à main et câbles','Un levier tire deux câbles vers les tambours.','Tracé non vérifié.',1,''],
str:['Amortisseurs et ressorts avant','Le ressort porte, l’amortisseur empêche de rebondir.','Traces d’huile dessus : il est mort. On change toujours les deux.',2,'sus'],
tri:['Triangles','Le bras qui relie la roue à la caisse.','Ses bagues en caoutchouc fendent. Bruit sourd sur les bosses.',2,'sus'],
rot:['Rotules','Une boule dans une coupelle : la roue monte, descend et tourne.','Jeu interdit : c’est un refus au contrôle technique.',2,'sus'],
bar:['Barre stabilisatrice','Une barre qui relie les deux côtés et limite le penchement en virage.','Petites biellettes usées : cliquetis sur les pavés.',2,'sus'],
hub:['Moyeux et roulements','Ce sur quoi la roue tourne.','Roulement usé : ronronnement qui monte avec la vitesse et change en virage.',2,'sus'],
lam:['Ressorts à lames','Des lames d’acier empilées, solides, faites pour porter lourd.','Cherche une lame cassée ou décalée, et la rouille là où elles se fixent.',2,'sus'],
jum:['Jumelles','Le petit balancier au bout des lames : elles s’allongent en s’aplatissant.','Souvent rouillées sur les vieux fourgons.',2,'sus'],
axl:['Essieu arrière','Une poutre rigide entre les roues arrière.','Les roues arrière ne tirent pas : pas d’arbre ni de pont.',2,'sus'],
amo:['Amortisseurs arrière','Ils calment les lames.','Appuie fort sur le coin arrière : il doit remonter une fois et s’arrêter.',2,'sus'],
rac:['Crémaillère','Une barre dentée. Le volant la pousse à gauche ou à droite.','Soufflets fendus ou huileux : elle fuit.',2,'dir'],
bil:['Biellettes de direction','Elles poussent les roues.','La rotule du bout s’use. Après remplacement : réglage du parallélisme.',2,'dir'],
col:['Colonne','La tige entre le volant et la crémaillère.','Tracé non vérifié.',1,''],
sw:['Volant','Il fait tourner la colonne.','Il doit être droit quand tu roules droit.',4,'ph2'],
pum:['Pompe de direction assistée','Entraînée par le moteur, elle pousse l’huile qui aide tes bras.','Elle gémit en braquant : niveau bas ou courroie.',2,'dir'],
bod:['Bocal d’huile de direction','La réserve d’huile de la direction assistée.','Pot rond à gros couvercle noir « OIL FOR POWER STEERING », devant le moteur, sur une patte noire rouillée. Le niveau se lit à travers le plastique.',4,'ph']};
const FR=['dis','cal','pad','tam','seg','ped','srv','mc','lin'];
const PAN=[
{n:'La pédale est molle ou descend',t:'Air ou fuite',x:'Regarde le bocal, puis les tuyaux rouillés et les quatre roues.',src:'tcn',p:['lin','mc'],w:'Ne roule pas. Remorquage.'},
{n:'Ça grince ou ça racle au freinage',t:'Plaquettes finies',x:'Le métal frotte sur le disque. Change les plaquettes tout de suite, les disques s’ils sont sous 21,9 mm.',src:'dsq',p:['pad','dis']},
{n:'Le volant tremble au freinage',t:'Disques voilés',x:'Les disques ne sont plus plats. Ils se changent par paire.',src:'dsq',p:['dis']},
{n:'Il tire d’un côté',t:'Un côté freine moins',x:'Étrier grippé, tambour gras, ou simplement un pneu sous-gonflé. Commence par les pressions.',src:'',p:['cal','seg']},
{n:'Clac sur les bosses',t:'Rotule ou bagues',x:'Sur chandelles, secoue la roue en haut et en bas : aucun jeu permis.',src:'sus',p:['rot','tri','bar']},
{n:'Ronronnement qui monte avec la vitesse',t:'Roulement',x:'Il change quand tu braques légèrement : le côté chargé est le coupable.',src:'sus',p:['hub']},
{n:'Le volant est dur ou gémit',t:'Direction assistée',x:'Niveau d’huile, courroie, puis pompe.',src:'dir',p:['bod','pum','rac']},
{n:'L’arrière est bas ou penché',t:'Lames fatiguées',x:'Mesure la hauteur des deux côtés sur sol plat. Écart net : lame cassée ou jumelle rouillée.',src:'sus',p:['lam','jum']}];
const R=()=>VAN.F.ZR,mid=()=>(120+R())/2;
const W={
tout:{n:'Vue d’ensemble',p:null,g:1,re:1,l:['dis','tam','str','lam','rac','srv'],s:'lam',t:'Porter, freiner, diriger',x:'Devant : disques, triangles et ressorts. Derrière : tambours, essieu rigide et lames. C’est simple et solide, mais le dessous rouille.',src:'sus dsq tam',cam:()=>[[0,50,mid()],[.95,.5,.75],VAN.F.L*1.55]},
fre:{n:'Freiner',p:[...FR,'wheel'],see:{wheel:.13},re:1,l:['ped','srv','mc','dis','tam'],s:'ped',c:'Pédale',v:s=>s.amt<.1?'relâchée':Math.round(s.amt*100)+' %',per:6,t:'Un pied, du liquide, quatre roues',x:'Un liquide ne se comprime pas : ce que tu pousses ici ressort là-bas. L’avant fait le plus gros du travail.',src:'dsq tam',cam:()=>[[10,50,mid()],[1,.6,.6],VAN.F.L*1.35]},
dsk:{n:'Frein à disque',p:['dis','cal','pad','hub'],see:{cal:.45},l:['dis','cal','pad','hub'],s:'dis',c:'Pédale',v:s=>s.amt<.1?'relâchée':'appuyée',per:5,t:'Pincer un disque',x:'Deux plaquettes serrent le disque, comme un frein de vélo. Le frottement change la vitesse en chaleur.',src:'dsq',cam:[[80,33,120],[1,.35,.75],85]},
drm:{n:'Frein à tambour',p:['tam','seg','axl'],see:{tam:.14,axl:.4},re:1,l:['tam','seg'],s:'seg',c:'Pédale',v:s=>s.amt<.1?'relâchée':'appuyée',per:5,t:'Pousser de l’intérieur',x:'Le petit cylindre écarte les deux segments contre la cloche. Le frein à main tire sur les mêmes segments, par câble.',src:'tam',cam:()=>[[80,33,R()],[1,.3,.6],80]},
sav:{n:'Suspension avant',p:['str','tri','rot','bar','hub','dis','cal','wheel'],see:{wheel:.13},l:['str','tri','rot','bar'],s:'str',c:'Bosse',v:s=>s.amt<.5?'route plate':'roue montée',per:4,t:'La roue monte, pas la caisse',x:'Le ressort s’écrase et rend l’énergie. L’amortisseur la freine, sinon tu rebondirais.',src:'sus',cam:[[20,50,118],[.35,.35,1],290]},
sar:{n:'Suspension arrière',p:['lam','jum','axl','amo','tam','wheel'],see:{wheel:.13},re:1,l:['lam','jum','axl','amo'],s:'lam',c:'Charge',v:s=>s.amt<.5?'vide':'chargé',per:5,t:'Des lames pour porter lourd',x:'Chargées, les lames s’aplatissent et s’allongent. La jumelle bascule pour leur laisser de la place.',src:'sus',cam:()=>[[10,40,R()],[1,.35,.75],330]},
dre:{n:'Direction',p:['rac','bil','col','sw','pum','bod','hub','dis','wheel','rot'],see:{wheel:.2},l:['sw','col','rac','bil','pum','bod'],s:'rac',c:'Volant',v:s=>s.amt<.4?'à droite':s.amt>.6?'à gauche':'tout droit',per:8,t:'Tourner le volant pousse une barre',x:'La colonne fait tourner un petit pignon. Il pousse la crémaillère, qui pousse les roues. La pompe envoie de l’huile pour t’aider.',src:'dir',cam:[[10,62,96],[.55,.7,1],330]},
pan:{n:'Pannes',p:null,not:['wheel'],re:1,l:[],list:PAN,lt:'Que remarques-tu ?',s:'dis',cam:()=>[[0,46,mid()],[.95,.6,.7],VAN.F.L*1.4]},
dem:{n:'Démonter',p:null,g:1,re:1,l:['wheel','dis'],s:'dis',t:'',x:'',cam:()=>[[0,50,mid()],[.95,.5,.75],VAN.F.L*1.55]}};
const S=[
['Tout est en place',[],'On fait l’avant, puis l’arrière. Freins : travaille un côté à la fois, l’autre te sert de modèle.','Les freins, c’est ta vie. Fais vérifier ton premier montage par un pro.',''],
['Roues',['wheel'],'Desserre les 5 vis roue au sol, puis lève.','Chandelles sous la caisse, cale aux roues. Serrage : un propriétaire donne 160 Nm, non confirmé.','rou'],
['Étriers et plaquettes',['cal','pad'],'Suspends l’étrier avec un fil de fer.','Ne le laisse jamais pendre à son tuyau.','dsq',[[78,34,120],[1,.35,.8],170]],
['Disques',['dis'],'Une vis de maintien, puis quelques coups de maillet.','Dégraisse les disques neufs avant montage : ils sont huilés.','dsq',[[84,34,120],[1,.35,.8],170]],
['Biellettes et rotules',['bil','rot'],'Un arrache-rotule, pas un marteau.','Compte les tours en dévissant : tu garderas à peu près le réglage. Puis parallélisme en garage.','sus dir',[[40,40,110],[.6,.4,1],250]],
['Amortisseurs et ressorts',['str'],'L’ensemble sort d’un bloc.','Un ressort comprimé peut tuer. Fais séparer le ressort par un garage équipé.','sus',[[30,62,118],[.5,.35,1],290]],
['Triangles et barre',['tri','bar','hub'],'Change bagues et rotules pendant que c’est ouvert.','Serrage final roues au sol. Couples non trouvés : RTA 583.1.','rta',[[20,34,118],[.4,.45,1],290]],
['Tambours et segments',['tam','seg'],'Desserre le frein à main d’abord. Photo de chaque ressort.','Poussière dangereuse : masque, chiffon humide, jamais d’air soufflé.','tam',()=>[[82,34,R()],[1,.35,.5],190]],
['Amortisseurs arrière et lames',['amo','lam','jum','axl'],'Soutiens l’essieu avec un cric avant de dévisser.','Essieu et lames pèsent très lourd. À deux, avec des chandelles.','sus',()=>[[10,40,R()],[1,.4,.7],400]]];
const F={wheel:[0,0,0],cal:[0,26,0],pad:[0,14,0],dis:[0,0,0],bil:[0,-16,-18],rot:[0,-22,0],str:[0,54,0],tri:[0,-26,0],bar:[0,-14,-34],hub:[0,0,0],tam:[0,0,0],seg:[0,0,0],amo:[0,30,0],lam:[0,-14,0],jum:[0,-14,0],axl:[0,-30,0]};
const COL={wheel:0x59666c,dis:0xc7d0d3,cal:0xff5a45,pad:0xffc21a,tam:0x9fb0b6,seg:0xffc21a,ped:0xf4efe8,srv:0x46606a,mc:0xffd98a,lin:0xff8a3a,hb:0xd99ae0,str:0x43a6ff,tri:0x5fb878,rot:0xff6a45,bar:0x8fd6c4,hub:0x8fa6ad,lam:0x43a6ff,jum:0xffb27a,axl:0x7a8f96,amo:0x6fc3ff,rac:0xb7e08a,bil:0x8fe08a,col:0xe3cfa8,sw:0x46606a,pum:0xe08be6,bod:0xb7e08a};
VUE({id:'c',P,W,S,U:SRC,COL,F,AN:{wheel:[85,70,120],lin:()=>[30,50,mid()],hb:()=>[4,46,mid()],dis:[82,50,120],cal:[80,46,108],pad:[86,42,110],hub:[70,34,120],rot:[74,26,122],tam:()=>[80,48,R()],seg:()=>[78,42,R()],str:[62,82,117],tri:[52,30,118],bil:[58,42,102],lam:()=>[54,46,R()+20],jum:()=>[54,54,R()-62],amo:()=>[42,58,R()-14]},
build({T,v3,add,B,RL,flow,mix,PI,F:f}){const Z=f.ZR,wy=f.WR,hl=(x,y0,y1,z,r,n,t=.85)=>{const p=[];for(let i=0;i<=n*14;i++){const a=i/14*2*PI;p.push([x+r*Math.cos(a),mix(y0,y1,i/(n*14)),z+r*Math.sin(a)])}return B.tube(p,t,n*26)};
 const leaf=(x,z0,z1,y,h,w,t)=>{const s=[];for(let i=0;i<=24;i++){const u=i/12-1,z=mix(z0,z1,i/24),yy=y+h*u*u;s.push([[x-w,yy-t,z],[x+w,yy-t,z],[x+w,yy+t,z],[x-w,yy+t,z]])}return RL.loft(s)};
 for(const s of[1,-1]){const k=s>0?'g':'d',a=[s*85,wy,120],b=[s*85,wy,Z],lx=(pf,x,A)=>{const g=B.lat(pf,'x');if(s<0)g.rotateY(PI);return g.translate(A[0]+s*x,A[1],A[2])};
  for(const[A,q]of[[a,'r'+k],[b,'t'+k]]){const w=RL.wheel(19.5,4.6,s);for(const[n,m]of[['tyre','tyre'],['rim','silv'],['nut','bolt'],['cap','plast'],['valve','rub']])add('wheel',q,m,w[n].translate(...A),A)}
  // disque ventilé, moyeu, étrier
  add('dis','r'+k,'rotor',lx([[8,-6.2],[14,-6.2],[14,-7.1],[8,-7.1],[8,-6.2]],0,a),a);add('dis','r'+k,'rotor',lx([[8,-4.7],[14,-4.7],[14,-5.6],[8,-5.6],[8,-4.7]],0,a),a);for(let i=0;i<36;i++)add('dis','r'+k,'iron',B.box(.7,5.6,.4,0,11,0,.1).rotateX(i*PI/18).translate(a[0]-s*5.9,a[1],a[2]),a);add('dis','r'+k,'iron',lx([[3.4,-.4],[7.6,-.4],[8.4,-1],[8.4,-6],[7.6,-6],[7.4,-1.2],[3.4,-1.2],[3.4,-.4]],0,a),a);
  add('hub','r'+k,'forge',lx([[0,1.6],[3.2,1.4],[3.3,-.4],[6.8,-.6],[6.8,-1.4],[4,-1.6],[3.8,-8],[0,-8]],0,a),a);for(let i=0;i<5;i++){const t=i*2*PI/5;add('hub','r'+k,'bolt',B.cyl(.7,2.6,'x',a[0]+s*.8,a[1]+5.4*Math.cos(t),a[2]+5.4*Math.sin(t)),a)}
  add('hub','h'+k,'forge',lx([[2.4,-8],[6.2,-8],[6.2,-13],[2.4,-13],[2.4,-8]],0,a),a);add('hub','h'+k,'forge',B.tube([[s*74,26,121],[s*75,wy,120],[s*73.5,46,118]],2.6,20),a);add('hub','h'+k,'forge',B.tube([[s*75,wy+2,118],[s*74,39,110],[s*72,40,103]],1.6,16),a);
  add('cal','h'+k,'iron',B.box(9,7,16,a[0]-s*5.6,wy+13.5,110.5,2.2),a);add('cal','h'+k,'iron',B.cyl(3.4,6,'x',a[0]-s*11,wy+9.6,109),a);add('cal','h'+k,'iron',B.box(2.6,11,12,a[0]-s*1.6,wy+9,109.6,1),a);add('cal','h'+k,'bolt',B.bolt(a[0]-s*12,wy+14,116,'x',.7,1),a);add('lin','h'+k,'rub',B.tube([[a[0]-s*13,wy+13,108],[a[0]-s*20,wy+22,108],[s*58,62,104]],.6,20),a);
  add('pad','qi'+k,'lin',B.box(1.1,6,9.4,a[0]-s*7.9,wy+9.6,111,.4),a);add('pad','qi'+k,'steel',B.box(.5,6.6,10.6,a[0]-s*8.7,wy+9.6,111,.2),a);add('pad','qo'+k,'lin',B.box(1.1,6,9.4,a[0]-s*3.9,wy+9.6,111,.4),a);add('pad','qo'+k,'steel',B.box(.5,6.6,10.6,a[0]-s*3.1,wy+9.6,111,.2),a);
  // jambe avant
  const tp=[s*64,92,115];add('str','h'+k,'pnt',B.tube([[s*73,44,118],[s*68,70,116.6]],2.7,10),a);add('str','','chr',B.tube([[s*68.4,68,116.8],tp],1.1,8));const ps=[s*66,90,116];add('str','sp'+k,'pnt',hl(s*66.4,63,89,116,6.6,5.5),ps);add('str','h'+k,'steel',B.lat([[2.7,0],[7.8,0],[8.2,1],[7.6,.7],[2.7,.7]],'y',s*68.6,60.6,116.8),a);add('str','','rub',B.cyl(6,2.6,'y',s*65,92.4,115.6));add('str','','steel',B.cyl(8,1,'y',s*65,90.4,115.6));
  // triangle, rotule, barre
  const ti=[s*36,28,118],to=[s*73,24.4,120];add('tri','v'+k,'pnt',B.tube([[s*36,28,132],[s*54,25.6,127],to],2,24),ti);add('tri','v'+k,'pnt',B.tube([[s*36,28,102],[s*52,25.6,109],to],2,24),ti);add('tri','v'+k,'pnt',B.box(24,1,14,s*57,25,118.4,.4),ti);for(const z of[102,132])add('tri','','rub',B.cyl(3,6,'z',s*36,28,z));add('rot','v'+k,'steel',new T.SphereGeometry(2.6,24,16).translate(s*74,26,120.6),ti);add('rot','v'+k,'rub',B.cyl(3.2,2.4,'y',s*74,24,120.6,2.4),ti);
  add('bar','v'+k,'steel',B.tube([[s*62,27,112],[s*61,36,106],[s*60,40,100]],.8,14),ti);
  // direction
  add('bil','ra','steel',B.tube([[s*38,41,99],[s*56,40.6,101],[s*71.6,40,103]],1,12));add('bil','ra','rub',B.cyl(2.2,3.4,'y',s*71.6,40.4,103));add('rac','ra','rub',B.bellows([[s*27,41.4,98],[s*39,41,99]],2.7,.5,6));
  // tambour et segments
  add('tam','t'+k,'iron',lx([[4,-2.2],[11.6,-2.2],[13.6,-3.2],[13.9,-4],[13.9,-10],[12.7,-10],[12.7,-3.8],[4,-3.4],[4,-2.2]],0,b),b);for(let i=0;i<5;i++){const t=i*2*PI/5;add('tam','t'+k,'bolt',B.cyl(.7,2.6,'x',b[0]-s*1.2,b[1]+5.4*Math.cos(t),b[2]+5.4*Math.sin(t)),b)}add('tam','t'+k,'forge',lx([[0,.6],[3.4,.4],[3.8,-2.2],[3.8,-3.4],[0,-3.4]],0,b),b);
  for(const q of[1,-1]){const g=B.grid((u,v)=>{const t=mix(-1.05,1.05,u);return[b[0]-s*(4.4+5.2*v),wy+12.4*Math.sin(t),Z+q*12.4*Math.cos(t)]},24,3),h=B.grid((u,v)=>{const t=mix(-1.2,1.2,u),r=mix(9.2,12.3,v);return[b[0]-s*6.6,wy+r*Math.sin(t),Z+q*r*Math.cos(t)]},24,3),c=[b[0],wy-9,Z+q*3];add('seg','g'+(q>0?'p':'m')+k,'lin',g,c);add('seg','g'+(q>0?'p':'m')+k,'steel',h,c)}
  add('axl','','pnt',lx([[4,-9.6],[13,-9.6],[13,-10.1],[4,-10.1],[4,-9.6]],0,b));add('seg','','alu',B.cyl(1.5,7,'z',b[0]-s*7,wy+9.6,Z));add('seg','','steel',B.box(2,2.6,4,b[0]-s*7,wy-9.4,Z,.5));add('seg','','bolt',B.tube([[b[0]-s*6,wy+6,Z-9],[b[0]-s*6,wy+6,Z+9]],.35,8));
  // arrière : lames, jumelles, amortisseurs
  const e0=[s*54,52,Z+66],e1=[s*54,48,Z-62],lp=[s*54,50,Z];for(let i=0;i<4;i++){const h=62-i*14,y=38.6-i*1.5+0;add('lam','lf'+k,'steel',leaf(s*54,Z-h,Z+h+(i?0:3),y,12*(h/62)**2,3.4,.6),[s*54,51,Z])}for(const z of[-3.4,3.4])add('lam','ax','bolt',B.tube([[s*50,44,Z+z],[s*50,31,Z+z],[s*58,31,Z+z],[s*58,44,Z+z]].map((q,i)=>q),.6,40));add('lam','ax','steel',B.box(12,1.2,11,s*54,42.6,Z,.3));for(const z of[-3.4,3.4])for(const x of[50,58])add('lam','ax','bolt',B.cyl(1,1.4,'y',s*x,43.9,Z+z));
  add('lam','','forge',B.cyl(2.6,8,'x',s*54,51.4,Z+66));add('lam','','pnt',B.box(9,8,9,s*54,56,Z+67,1));add('jum','ju'+k,'forge',B.box(1.2,12,4,s*49.6,54.6,Z-62,.8),[s*54,59,Z-62]);add('jum','ju'+k,'forge',B.box(1.2,12,4,s*58.4,54.6,Z-62,.8),[s*54,59,Z-62]);add('jum','ju'+k,'bolt',B.cyl(1.2,12,'x',s*54,50.4,Z-62),[s*54,59,Z-62]);add('jum','','bolt',B.cyl(1.2,12,'x',s*54,59,Z-62));add('jum','','pnt',B.box(8,5,8,s*54,62,Z-62,1));
  const at=[s*40,68,Z-22];add('amo','','pnt',B.tube([[s*40.6,50,Z-15],at],2.9,8));add('amo','ax','chr',B.tube([[s*42,34,Z-5],[s*40.4,54,Z-16.6]],1.2,8));add('amo','ax','rub',B.cyl(2.1,4,'x',s*42,34,Z-5));add('amo','ax','forge',B.box(4.6,4.4,4,s*42,33,Z-3,.6));add('amo','','rub',B.cyl(2.2,4,'x',...at));
  add('axl','ax','pnt',B.box(9,6,9,s*54,wy+1,Z,1));add('axl','ax','forge',B.cyl(3,14,'x',s*70,wy,Z));
 }
 add('axl','ax','pnt',B.cyl(3.6,134,'x',0,wy,Z));
 add('bar','','steel',B.tube([[60,40,100],[54,36,88],[36,34,84],[0,34,83],[-36,34,84],[-54,36,88],[-60,40,100]],1.2,70));for(const s of[1,-1])add('bar','','rub',B.box(4,4,4,s*30,34,84,.8));
 add('rac','','alu',B.cyl(2.7,54,'x',0,41.4,98));add('rac','','alu',B.cyl(3.4,8,'y',18,43,96.6));add('rac','ra','steel',B.cyl(1.3,72,'x',0,41.4,98));add('rac','','line',B.tube([[14.6,43.4,95.2],[-4,46.4,95.4],[-22,42.6,96.4]],.5,20));
 const c0=[18,47,96.6],c1=[45,62,86],c2=[42,110,56];add('col','cb','steel',B.tube([c0,c1],1.2,8),c0);add('col','ct','steel',B.tube([c1,c2],1.3,8),c1);for(const p of[c0,c1])add('col','','forge',new T.SphereGeometry(2.3,20,14).translate(...p));add('col','','plast',B.tube([[38.6,94,68],[41,106,59]],3,8));
 // volant : jante, trois branches ; axe = direction de la colonne
 const ax=v3(...c2).sub(v3(...c1)).normalize(),wh=g=>{RL.mv(g,...c2,[ax.x,ax.y,ax.z]);return g};this.ax=ax;add('sw','sw','leat',wh(B.ring(20.5,1.5,'y')),c2);add('sw','sw','plast',wh(B.lat([[0,1.4],[6,1],[7,-1],[5,-3],[0,-3]])),c2);for(const t of[0,2.3,-2.3])add('sw','sw','plast',wh(B.box(3.4,1.4,15,0,0,13.4,.5).rotateY(t)),c2);
 // servofrein, maître-cylindre, bocal, pédale
 add('srv','','pnt',B.lat([[0,-6],[10,-5.4],[12,-3],[12.4,0],[12,3],[8,5.4],[3,6],[0,6]],'z',44,92,110));add('srv','','steel',B.ring(12.4,.5,'z',44,92,110));add('mc','','alu',B.cyl(2.4,16,'z',44,92,124));window.BAIE.bocalFrein(add,B,'mc');
 const pp=[44,94,90];add('ped','pd','steel',B.tube([[44,95,90],[44,82,86],[44,68,80]],1,20),pp);add('ped','pd','rub',B.box(7,5,1.6,44,66.4,79,.6),pp);add('ped','','steel',B.tube([[44,92,88],[44,92,104]],.8,6));add('ped','','bolt',B.cyl(1,14,'x',...pp));
 // tuyaux de frein
 const m=[44,90,130],L=[['f1',[[44,90,130],[56,80,122],[58,62,104]]],['f2',[[44,90,132],[20,76,120],[-30,64,100],[-58,62,104]]],['f3',[[44,90,128],[34,70,100],[30,48,70],[30,47,Z+70],[24,48,Z+20],[30,37,Z+4],[60,36,Z+4],[74,38,Z+2]]],['f4',[[24,48,Z+20],[0,42,Z+8],[-30,37,Z+4],[-60,36,Z+4],[-74,38,Z+2]]]];for(const[k,p]of L){add('lin','','line',B.tube(p,.45,90));flow(k,p,1.1,0xffb02e,0xff5a22,8)}
 // frein à main
 const hp=[14,62,4];add('hb','','pnt',B.box(5,9,12,14,56.6,3,.8));add('hb','','bolt',B.cyl(1,6.4,'x',14,59.6,4));add('hb','hl','steel',B.tube([hp,[14,68,14],[14,76,34]],1.1,14),hp);add('hb','hl','rub',B.tube([[14,73,27],[14,77,37]],1.8,8),hp);for(const s of[1,-1])add('hb','','rub',B.tube([[14,58,4],[10,48,-14],[s*6,45,mix(0,Z,.6)],[s*40,40,Z+30],[s*76,34,Z+8]],.6,80));
 add('pum','','alu',B.cyl(5,8,'x',-32,60,122));add('pum','','steel',B.cyl(6.6,2.4,'x',-39,60,122));window.BAIE.direc(add,B,'bod',[[[-33,68,150],[-33,70,132],[-31,64.4,122]],[[-14,54,150],[4,50,124],[15.4,45.4,99]]]);const hp0=[[-28,60,122],[-22,50,112],[-6,47,103],[14.6,42.6,98]];add('pum','','rub',B.tube(hp0,.8,40));for(const q of[hp0[0],hp0[3],[15.4,45.4,99],[-31,64.4,122]])add('pum','','brass',new T.SphereGeometry(1.4,16,12).translate(...q));flow('h',hp0,1.1,0xe08be6,0xe08be6,6);
},
pose(st,api,dt){const v=st.view,q=this,a=REEL.ez(st.amt),b=/fre|dsk|drm/.test(v)?a:0,sp=v=='dsk'||v=='drm'?1:v=='fre'?.7:0;q.s=(q.s||0)+dt*5*sp*Math.max(0,1-b*1.15);const t=v=='dre'?(st.amt-.5)*1.05:0,d=v=='sav'?a*8-1:0,e=v=='sar'?a*7:0;
 for(const k of['g','d']){for(const n of['r','h'])api.i(n+k).forEach(o=>{o.rotation.order='YXZ';o.rotation.y=t;if(n=='r')o.rotation.x=q.s;o.position.y=32.7+d});for(const n of['qi','qo'])api.i(n+k).forEach(o=>{o.rotation.y=t;o.position.x=(k=='g'?1:-1)*(85+(n=='qi'?.22:-.22)*b*1.6);o.position.y=32.7+d});api.i('v'+k).forEach(o=>o.rotation.z=(k=='g'?1:-1)*d/38);api.i('t'+k).forEach(o=>{o.rotation.x=q.s;o.position.y=32.7+e})}
 for(const k of['g','d']){api.i('sp'+k).forEach(o=>o.scale.y=(27-d)/27);api.i('ax').forEach(o=>o.position.y=e);api.i('lf'+k).forEach(o=>o.scale.y=(12.4-e)/12.4);api.i('ju'+k).forEach(o=>o.rotation.x=.05*e);api.i('gp'+k).forEach(o=>o.rotation.x=.05*b);api.i('gm'+k).forEach(o=>o.rotation.x=-.05*b)}api.i('ax').forEach(o=>o.position.y=e);
 api.i('ra').forEach(o=>o.position.x=-t*14);if(q.ax)api.i('sw').forEach(o=>{o.quaternion.setFromAxisAngle(q.ax,t*5)});
 api.i('pd').forEach(o=>o.rotation.x=.2*(v=='fre'?a:0));api.i('hl').forEach(o=>o.rotation.x=0);
 if(v=='fre'&&b>.05)['f1','f2','f3','f4'].forEach(k=>api.flow(k,b));if(v=='dre')api.flow('h',.8)}})}
