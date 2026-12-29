// Refroidissement : principe et pièces trouvés dans les catalogues ; forme et tracé des durites approchés.
{
const P={
eng:['Moteur','Montré en simplifié.','Le détail est dans l’onglet Moteur.',1,''],
rad:['Radiateur','L’eau chaude traverse de fins tubes. L’air de la route la refroidit.','Il repose sur la traverse avant, celle qui rouille. Si la traverse lâche, il descend avec.',2,'tra'],
fan:['Ventilateurs','Ils soufflent quand le fourgon n’avance pas assez.','Deux vitesses, avec un fusible chacune : 40 A pour la petite, 40 ou 60 A pour la grande, sur un relevé de Boxer. Boîte non repérée sur ton fourgon.',3,'fu1 fu2'],
snd:['Sonde de radiateur','Un interrupteur qui réagit à la chaleur. Il lance les ventilateurs.','Température de déclenchement non trouvée. Sa place ici est approchée.',1,''],
wp:['Pompe à eau','Elle pousse l’eau dans tout le circuit.','Une trace blanche ou rose sous elle annonce une fuite.',1,''],
the:['Thermostat','Une porte automatique. Fermée à froid, ouverte à chaud.','84 °C le plus souvent au catalogue. On trouve aussi 80, 82 et 85 °C.',3,'the'],
hos:['Grosses durites','Des tuyaux en caoutchouc entre le moteur et le radiateur.','Elles doivent être fermes, sans craquelure ni gonflement.',1,''],
exp:['Vase d’expansion','Le réservoir où l’on regarde le niveau. L’eau chaude gonfle : il lui laisse de la place.','Sur tes photos : un long bac jauni, contre la cloison, au-dessus du moteur. Niveau entre MIN et MAX, gravés devant, moteur froid. Le capteur rond sur le dessus surveille le niveau.',4,'ph pur'],
cap:['Bouchon du vase','Il garde le circuit sous pression.','Noir, marqué « NON APRIRE » : ne pas ouvrir. À chaud, il projette de l’eau bouillante. Une durite rouge en part vers la droite.',4,'ph pur'],
hea:['Radiateur de chauffage','Le petit radiateur qui chauffe la cabine.','Détail dans l’onglet Chauffage.',2,'rad']};
const PAN=[
{n:'L’aiguille monte dans le rouge',t:'Il chauffe',x:'Arrête-toi, coupe, attends une heure. Ensuite seulement : niveau, fuite, ventilateur, thermostat. Rouler en surchauffe déforme la culasse.',src:'fai',p:['the','fan'],w:'N’ouvre jamais le vase à chaud.'},
{n:'Le ventilateur ne part jamais',t:'Ventilateur muet',x:'Regarde les fusibles de ventilateur dans le compartiment moteur, puis la sonde, puis le moteur du ventilateur.',src:'fu1 fu2',p:['fan','snd']},
{n:'Flaque verte ou rose',t:'Une fuite',x:'Moteur froid, cherche une trace sèche et colorée : durites, colliers, pompe, bas du radiateur.',src:'',p:['hos','wp','rad']},
{n:'Le niveau baisse sans flaque',t:'L’eau disparaît',x:'Tapis de cabine mouillé : radiateur de chauffage. Fumée blanche épaisse ou bulles dans le vase : joint de culasse.',src:'rad fai',p:['hea','exp']},
{n:'Il reste toujours froid',t:'Moteur jamais chaud',x:'Thermostat resté ouvert. Le moteur boit plus et s’use. Pièce peu chère.',src:'the',p:['the']},
{n:'Chauffage froid après une vidange',t:'Bulle d’air',x:'De l’air est coincé. Pour un Boxer de 1997, une réponse de forum dit qu’il n’y a pas de vis de purge : remplis le vase et laisse tourner jusqu’au départ du ventilateur.',src:'pur',p:['exp','hea']}];
const TE=s=>Math.round(20+s.amt*80);
const W={
tout:{n:'Vue d’ensemble',p:null,g:1,l:['rad','fan','the','exp','wp','hea'],s:'rad',t:'Garder le moteur à la bonne chaleur',x:'L’eau tourne en boucle : moteur, radiateur, moteur. Elle garde le moteur chaud, mais pas trop. Quantité : 10,2 litres d’après un seul propriétaire, donc à confirmer.',src:'eau pur',cam:[[-6,84,146],[.75,.55,1],400]},
eau:{n:'Froid puis chaud',p:null,see:{eng:.16,rad:.55},l:['the','rad','wp','hea'],c:'Température de l’eau',v:s=>TE(s)+' °C',per:14,s:'the',t:s=>TE(s)<84?'Moteur froid : petite boucle':'Moteur chaud : grande boucle',x:'Froid, le thermostat est fermé : l’eau reste dans le moteur et le chauffage. Vers 84 °C, il s’ouvre et l’eau passe dans le radiateur.',src:'the',cam:[[-10,84,146],[.6,.6,1],270]},
the:{n:'Thermostat',p:['the'],l:['the'],c:'Température de l’eau',v:s=>TE(s)+' °C',per:10,s:'the',t:'Une porte qui s’ouvre toute seule',x:'Au centre, une capsule de cire. La cire fond, gonfle et pousse la soupape. Froide, elle se rétracte et le ressort referme. Schéma de principe.',src:'the',cam:[[9.6,88,146],[.75,.3,1],36]},
ven:{n:'Ventilateurs',p:['rad','fan','snd','hos'],l:['fan','snd','rad'],see:{rad:.5},s:'fan',c:'Vitesse',v:s=>s.amt<.33?'arrêt':s.amt<.7?'petite':'grande',per:10,t:'Deux vitesses',x:'En ville, l’air ne passe plus tout seul. Une sonde lance la petite vitesse, puis la grande si ça chauffe encore. Une fois par an : laisse tourner au ralenti jusqu’à les entendre.',src:'fu1 fu2',cam:[[0,72,180],[-.55,.35,-1],210]},
pan:{n:'Pannes',p:null,see:{eng:.3},l:[],list:PAN,lt:'Que remarques-tu ?',s:'the',cam:[[-6,84,146],[.7,.6,1],310]},
dem:{n:'Démonter',p:null,g:1,l:['rad','fan'],s:'rad',t:'',x:'',see:{eng:.55},cam:[[-6,80,150],[.7,.55,1],350]}};
const S=[
['Le circuit est complet',[],'But : changer le radiateur ou le thermostat. Ordre général, à confirmer dans la RTA 583.1.','Moteur froid depuis plusieurs heures. Sinon l’eau brûle.','rta'],
['Ouvrir le vase et vidanger',['cap'],'Ouvre le bouchon, place un bac, débranche la durite du bas.','Liquide toxique : récupère tout et porte-le en déchetterie.','pur',[[-15,104,138],[.2,.7,1],190]],
['Durites',['hos'],'Desserre les colliers, tourne pour décoller, tire.','Ne force pas au tournevis sur les embouts du radiateur : ils cassent.','',[[0,80,165],[.5,.5,1],270]],
['Ventilateurs et sonde',['fan','snd'],'Débranche les prises, dévisse le cadre.','Contact coupé et batterie débranchée : un ventilateur peut démarrer seul.','',[[0,72,176],[-.6,.55,-.9],260]],
['Radiateur',['rad'],'Il sort par le haut ou par le bas selon le montage : non trouvé.','Si tu enlèves la traverse, attache d’abord le radiateur.','tra',[[0,76,180],[.5,.5,1],290]],
['Thermostat',['the'],'Deux ou trois vis sur son boîtier, joint neuf.','Note le sens de montage avec une photo.','the',[[9,88,146],[.7,.5,1],140]],
['Pompe à eau et vase',['wp','exp'],'La pompe se change avec la courroie de distribution.','Ne touche pas à la courroie sans avoir posé les piges.','dis',[[-40,86,146],[-.7,.4,1],230]]];
const F={cap:[0,16,0],hos:[0,28,18],fan:[0,42,-6],snd:[-16,0,14],rad:[0,46,24],the:[14,14,8],wp:[-34,0,10],exp:[-6,36,-6]};
const COL={eng:0x8fa6ad,rad:0x43a6ff,fan:0xffc21a,snd:0xff5a45,wp:0x5fb878,the:0xff9b6b,hos:0x46606a,exp:0xf4efe8,cap:0xffc21a,hea:0xe08be6};
VUE({id:'r',P,W,S,U:SRC,COL,F,AN:{eng:[-16,98,138],hos:[24,92,166],hea:[-34,122,88]},
see:(s,p,k)=>p!='the'||(s.view=='the')==(k=='tc'||k=='to'),
build({T,v3,add,B,RL,flow,e,engine,PI}){engine('eng');
 // radiateur
 add('rad','','alu',B.box(70,42,2.2,0,70,185,.3));for(let i=0;i<44;i++)add('rad','','alup',B.box(.35,41,2.8,-33.8+i*1.57,70,185,.1));for(let i=0;i<11;i++)add('rad','','alu',B.box(69,.5,3.2,0,51+i*3.8,185,.1));for(const s of[-1,1])add('rad','','plast',B.box(5.5,45,6,s*37.5,70,185,1.6));add('rad','','plast',B.cyl(2.4,8,'z',38,86,180));add('rad','','plast',B.cyl(2.4,8,'z',-38,54,180));for(const s of[-1,1])add('rad','','rub',B.cyl(1.6,3,'y',s*30,46,185));
 // ventilateurs
 for(const x of[-17,17]){add('fan','','plast',B.ring(15.6,.9,'z',x,70,177));for(let i=0;i<4;i++){const a=i*PI/2+PI/4;add('fan','','plast',B.box(1.6,16,1.2,0,8,0,.3).rotateZ(a).translate(x,70,174.4))}add('fan','','plast',B.cyl(5,6,'z',x,70,172));const c=[x,70,178.4];add('fan','fa'+x,'plast',B.cyl(4,2.4,'z',x,70,178.4),c);for(let i=0;i<7;i++){const g=B.box(4.2,11,.5,0,9.2,0,.2);g.rotateY(.55);g.rotateZ(i*PI*2/7);add('fan','fa'+x,'plast',g.translate(x,70,178.4),c)}}add('fan','','plast',B.box(71,3,2,0,87.5,177,.6));add('fan','','plast',B.box(71,3,2,0,52.5,177,.6));
 add('snd','','brass',B.cyl(1.8,3,'x',-42,62,185));add('snd','','plast',B.cyl(1.5,3,'x',-44.6,62,185));
 // pompe, thermostat (boîtier en place ; coupe dans la vue dédiée)
 add('wp','','alu',B.box(6,9,7,...e(-21,18,8.6),1));add('wp','','alu',B.cyl(3.4,3,'x',...e(-24.6,20,8.4)));add('wp','','alu',B.cyl(2.2,6,'z',...e(-20,16,14)));
 const q=e(25.6,36,8);add('the','','alu',B.cyl(4.2,5,'x',...q));add('the','','alu',B.cyl(2.4,7,'z',q[0]+1,q[1],q[2]+6));for(const a of[0,2.1,4.2])add('the','','bolt',B.bolt(q[0]+2.5,q[1]+3.4*Math.cos(a),q[2]+3.4*Math.sin(a),'x',.5));
 {const[x,y,z]=[9.6,88,146],half=(pf)=>new T.LatheGeometry(pf.map(a=>new T.Vector2(...a)),48,PI*.75,PI*1.5);add('the','tc','alup',half([[3.4,6],[3.4,3],[5.6,1.4],[5.6,-1],[4.6,-1.2],[4.6,-8],[5,-8],[5,-1.6],[6,-1.4],[6,1.8],[3.8,3.4],[3.8,6],[3.4,6]]).translate(x,y,z));add('the','tc','brass',half([[2.7,.4],[5.4,.4],[5.4,0],[2.7,0]]).translate(x,y,z));add('the','tc','steel',B.box(1,.4,9.6,x,y+4.2,z,.15));add('the','tc','steel',B.cyl(.35,4,'y',x,y+2.4,z));add('the','tc','steel',B.box(8,.5,1.2,x,y-6.4,z,.2));
  add('the','to','brass',B.lat([[0,-5],[1.3,-5],[1.5,-4.6],[1.5,-.4],[2.75,-.1],[2.75,.15],[.6,.5],[0,.5]].map(a=>a),'y',x,y,z),[x,y,z]);const h=[];for(let i=0;i<=90;i++){const a=i/90*2*PI*4.5;h.push([2.3*Math.cos(a),-6+i/90*5.6,2.3*Math.sin(a)])}add('the','tc','steel',B.tube(h,.22,170).translate(x,y,z))}
 // vase
 window.BAIE.vase(add,B);add('cap','','red',B.tube(window.BAIE.VT,1.1,40));
 // durites
 const h1=[[q[0]+1,q[1],q[2]+8],[q[0]+4,q[1]+1,q[2]+15],[36,90,166],[38,86,176]],h2=[[-38,54,176],[-42,56,166],[-40,64,156],e(-20,16,17)],h3=[[-38,109,140],[-38.6,105,144],[-38,92,146],[-42,78,150],[-38,66,154]],h4=[[-38,90,185],[-42,94,172],[-41,100,154],[-34,106,145],[-33.4,109,140]],h5=[[q[0]-2,q[1]+1,q[2]-4],[2,98,118],[-14,110,104],[-28,113,92]],h6=[[-40,104,90],[-42,94,106],[-44,80,122],e(-26,18,4)];
 const HK=new Map([[h1,'w:the+rad'],[h2,'w:rad+wp'],[h3,'w:exp+rad'],[h4,'w:exp+rad'],[h5,'w:the+hea'],[h6,'w:hea+wp']]);for(const[p,r]of[[h1,2.5],[h2,2.5],[h3,1.3],[h4,.8],[h5,1.1],[h6,1.1]])add('hos',HK.get(p),'rub',B.tube(p,r,60));for(const p of[h1,h2,h5,h6])for(const i of[0,p.length-1]){const a=v3(...p[i]),b=v3(...p[i?i-1:1]),d=b.clone().sub(a).normalize(),g=RL.cyl((p==h5||p==h6)?1.35:2.8,1.1),m=a.addScaledVector(d,2);RL.mv(g,m.x,m.y,m.z,[d.x,d.y,d.z]);add('hos',HK.get(p),'steel',g)}
 add('hea','','alu',B.box(18,17,4,-34,112,86,.5));for(let i=0;i<11;i++)add('hea','','alup',B.box(.4,16,4.6,-41.5+i*1.5,112,86,.1));for(const x of[-28,-40])add('hea','','brass',B.cyl(1,7,'z',x,x<-30?104:113,91));
 const M=[e(-22,18,8),e(-18,14,4),e(0,14,2),e(18,18,2),e(20,32,2),e(24,36,8)];
 flow('m',M,1.3,0x43a6ff,0xff6a45,9);flow('a',h1,1.5,0xff6a45,0xff6a45,8);flow('b',[[38,86,185],[20,78,185.6],[0,70,185.6],[-20,62,185.6],[-38,54,185]],1.5,0xff6a45,0x43a6ff,9);flow('c',h2,1.5,0x43a6ff,0x43a6ff,8);flow('d',h5,.9,0xff8a5a,0xff8a5a,7);flow('e',h6,.9,0xffb27a,0x7fb8ff,7);flow('w',[[-34,113,88],[-34,111,86],[-38,105,88]],.8,0xff8a5a,0xffb27a,4);for(const x of[-17,17])for(const y of[62,78])flow('v'+x+y,[[x,y,210],[x,y,186],[x*1.1,y,160]],1,0xbfe6ff,0xffb27a,9);
},
pose(st,api){const v=st.view,t=v=='tout'?90:v=='eau'||v=='the'?20+st.amt*80:0,o=Math.min(1,Math.max(0,(t-82)/10)),f=v=='ven'?(st.amt<.33?0:st.amt<.7?3:9):v=='eau'&&t>94||v=='tout'?4:0;
 this.fa=(this.fa||0)+(st.calm?0:.016*f);for(const x of[-17,17])api.i('fa'+x).forEach(g=>g.rotation.z=this.fa*(x>0?1:-1));api.i('to').forEach(g=>g.position.y=88-1.9*(v=='the'?o:0));
 if(v=='tout'||v=='eau'){api.flow('m',1);['d','e','w'].forEach(k=>api.flow(k,.8));if(o>.05)['a','b','c'].forEach(k=>api.flow(k,o))}if(f)for(const x of[-17,17])for(const y of[62,78])api.flow('v'+x+y,f/5)}})}
