// Cabine vue sur les photos : boîte à fusibles et son étiquette, compteur, planche de bord, levier. Places relevées à l'œil, sans cote.
// Formes communes aux onglets Intérieur, Électricité, Chauffage, Lave-glace et Radio.
{
// La boîte à fusibles est dans la boîte à gants (dit par le propriétaire) ; sa hauteur exacte reste approchée.
// numéro, lettre, ampères, couleur, symbole imprimé, explication
const FU=[
[1,'A',10,'red','Recul, clignotants, voyant de frein','Trois symboles sur la même case. D’après une table du Ducato 230 : l’horloge aussi.'],
[2,'B','7,5','brow','Voiture qui glisse, entre deux arcs','D’après une table du Ducato 230 : témoin ABS, chronotachygraphe et lave-phares. À confirmer chez toi.'],
[3,'C',15,'fbl','Essuie-glace et lave-glace','Un seul fusible pour les balais et la pompe.'],
[4,'D',10,'red','ABS','L’étiquette prévoit l’ABS. Elle ne prouve pas que ton fourgon en a un : regarde si un voyant ABS s’allume au contact.'],
[5,'E','7,5','brow','Veilleuses avant gauche et arrière droite','Côtés donnés par une table du Ducato 230, avec l’éclairage du chauffage. Sur ta photo, son plastique est ouvert au milieu : retire-le et regarde s’il a chauffé.'],
[6,'F','7,5','brow','Veilleuses avant droite et arrière gauche','Côtés donnés par une table du Ducato 230, avec le compteur et la plaque.'],
[7,'G',10,'red','Croisement gauche','D’après une table du Ducato 230. Vérifie en le retirant, phares allumés.'],
[8,'H',10,'red','Croisement droit','Un fusible par phare : tu ne perds pas les deux d’un coup.'],
[9,'I',10,'red','Route gauche','D’après une table du Ducato 230. À vérifier.'],
[10,'L',10,'red','Route droit','Même principe que le croisement.'],
[11,'M',15,'fbl','Allume-cigare et plafonnier','D’après une table du Ducato 230, il protège aussi la radio, la lampe de chargement et l’horloge. S’il est grillé, tout s’éteint ensemble.'],
[12,'N',15,'fbl','Klaxon','Le klaxon est contrôlé au contrôle technique.'],
[13,'O',25,'fcl','Ventilateur de cabine','Plus rien ne souffle : commence ici.'],
[14,'P','7,5','brow','Brouillard arrière et lave-phares','Je lis mal son calibre : la couleur brune correspond à 7,5 A.'],
[15,'R',20,'fja','Lunette arrière chauffante','La case existe même si tes portes arrière n’ont pas de vitre chauffante.'],
[16,'S',5,'fbe','Préchauffage','Seulement 5 A : sans doute la commande, pas les bougies. Leur gros fusible reste à trouver.'],
[17,'T',20,'fja','Stop et feux de détresse','Plus de feux stop : commence ici.'],
[18,'U',30,'ok','« DIM DIP » et « I.E. »','D’après une table du Ducato 230 : le chauffage du filtre à gazole. À confirmer chez toi.']];
const O=[-52,105,72],TX=-1.25;
const pos=n=>n<=13?[(7-n)*1.85,2.2]:[(16-n)*4.7,-3];// n° 1 à gauche pour qui regarde la boîte
window.CAB={FU,O,TX,
at(n,h=1.5){const[x,z]=pos(n),v=new THREE.Vector3(x,h,z).applyAxisAngle(new THREE.Vector3(1,0,0),TX);return[v.x+O[0],v.y+O[1],v.z+O[2]]},
// 13 fusibles debout en haut, 5 couchés en bas ; hi = numéros à faire ressortir
fus(add,B,p,hi=[]){const q=(m,h)=>add(p,'',m,h.rotateX(TX).translate(...O));q('plast',B.box(27,2.6,12.4,0,-1.4,0,.8));q('dark',B.box(25,.4,10.4,0,-.1,0,.1));q('plast',B.box(25,1,.5,0,.3,-.6,.1));
 for(const f of FU){const[x,z]=pos(f[0]),u=hi.includes(f[0])?1.3:0,b=f[0]<=13;q(f[3],b?B.box(.72,1.7,3.3,x,.9+u,z,.18):B.box(3.3,1.7,.72,x,.9+u,z,.18));if(f[0]==5)q('bak',B.box(.4,.3,1.2,x,1.8+u,z,.1));for(const s of[1,-1])q('brass',b?B.box(.4,.5,.6,x,.2,z+s*2.1,.05):B.box(.6,.5,.4,x+s*2.1,.2,z,.05))}},
// boîte à gants ouverte autour des fusibles : volet rabattu et bac
gant(add,B,p){const A=(m,g)=>add(p,'',m,g);A('plast',B.box(39,1.6,15,-52,96.4,56.4,.7));A('dark',B.box(5,.7,2.2,-42,97.4,51.4,.3));for(const s of[1,-1])A('plast',B.box(1.2,25,11,-52+s*19.6,109,70.5,.4));A('plast',B.box(40.4,1.2,11,-52,121.6,70.5,.4));A('plast',B.box(40.4,1.2,12,-52,96.6,70,.4))},
// étiquette orange redessinée : numéros, lettres et mots courts
etiq(raw,T,p){const c=document.createElement('canvas');c.width=1280;c.height=330;const g=c.getContext('2d');g.fillStyle='#e8861c';g.fillRect(0,0,1280,330);g.strokeStyle=g.fillStyle='#17120c';g.lineWidth=4;g.strokeRect(14,14,1252,302);g.textAlign='center';
 const W=['RECUL|CLIGN.','GLISSE','ESSUIE|GLACE','ABS','VEIL.','VEIL.','CROIS.','CROIS.','ROUTE','ROUTE','ALLUME|CIGARE','KLAXON','VENTIL.','BROUILL. AR.','LUNETTE AR.','PRÉCHAUF.','STOP','DIM DIP'];
 FU.forEach((f,i)=>{const b=i<13,x=b?64+i*96:140+(i-13)*250,y=b?54:300;g.font='800 34px Archivo,Arial';g.fillText(b?f[0]:f[0]+'  '+f[1],x,y);if(b)g.fillText(f[1],x,190);g.font=(b?'700 19px':'700 27px')+' Archivo,Arial';W[i].split('|').forEach((w,j,a)=>g.fillText(w,x,(b?112:250)+j*24-(a.length-1)*8))});g.beginPath();g.moveTo(14,205);g.lineTo(1266,205);g.stroke();
 const t=new T.CanvasTexture(c);t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(25,6.4),new T.MeshBasicMaterial({map:t,toneMapped:false}));m.rotation.y=Math.PI;m.position.set(O[0],O[1]+11,O[2]-1.4);raw(p,'',m)},
couv(add,B,p){add(p,'','plast',B.box(28,8.6,.8,O[0],O[1]+11,O[2]-.8,.3))},
// compteur : jauge de gazole, vitesse, température ; aiguilles n4, n1, n3
compteur(add,raw,B,T,p,z=63.2){add(p,'','dark',B.box(37,14.6,3,42,123.6,z+2,1.4));const c=document.createElement('canvas');c.width=1024;c.height=420;const g=c.getContext('2d');g.fillStyle='#15171a';g.fillRect(0,0,1024,420);g.strokeStyle=g.fillStyle='#ecebe4';g.textAlign='center';g.textBaseline='middle';
 const arc=(x,y,r,a,b,n,big,lab,fs)=>{g.lineWidth=3;g.strokeStyle='#555a60';g.beginPath();g.arc(x,y,r+12,0,7);g.stroke();g.strokeStyle='#ecebe4';for(let i=0;i<=n;i++){const t=a+(b-a)*i/n,L=i%big?14:26;g.lineWidth=i%big?3:6;g.beginPath();g.moveTo(x+r*Math.sin(t),y-r*Math.cos(t));g.lineTo(x+(r-L)*Math.sin(t),y-(r-L)*Math.cos(t));g.stroke()}g.font='700 '+fs+'px Archivo,Arial';lab.forEach((s,i)=>{const t=a+(b-a)*i/(lab.length-1),q=r-fs*1.35;g.fillText(s,x+q*Math.sin(t),y-q*Math.cos(t))})};
 arc(200,215,118,-.85,.85,8,4,['0','1/2','1'],30);arc(512,205,176,-1.85,1.85,36,4,['0','20','40','60','80','100','120','140','160','180'],25);arc(824,215,118,-.85,.85,8,4,['50','90','130'],30);
 g.font='600 24px Archivo,Arial';g.fillText('gazole',200,290);g.fillText('°C eau',824,290);g.fillText('km/h',512,330);g.fillStyle='#050505';g.fillRect(440,232,144,34);g.fillRect(462,280,100,28);g.fillStyle='#fff';g.font='700 27px "Courier New",monospace';g.fillText('275879',512,250);g.fillText('100,2',512,295);
 const t=new T.CanvasTexture(c);t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(34,13.9),new T.MeshBasicMaterial({map:t,toneMapped:false}));m.rotation.y=Math.PI;m.position.set(42,123.8,z+.42);raw(p,'',m);
 for(const[k,px,py,r]of[['n4',200,215,3.3],['n1',512,205,4.8],['n3',824,215,3.3]]){const x=59-px/1024*34,y=130.75-py/420*13.9;add(p,k,'cer',B.box(.28,r,.2,x,y+r/2-.4,z+.1,.06),[x,y,z]);add(p,'','dark',B.cyl(.75,.7,'z',x,y,z))}},
aiguilles(api,v,e,c){api.i('n1').forEach(o=>o.rotation.z=-1.85+3.7*v/180);api.i('n4').forEach(o=>o.rotation.z=-.85+1.7*e);api.i('n3').forEach(o=>o.rotation.z=-.85+1.7*(c-50)/80)},
// façade : tout ce qui se voit depuis les sièges
facade(add,B,p,sauf={}){const A=(m,g)=>add(p,'',m,g);
 const vent=(x,y,w,h=7)=>{A('dark',B.box(w,h,2,x,y,64.6,.8));for(let i=0;i<6;i++)A('plast',B.box(w-1.4,.45,1,x,y-h/2+1+(h-2)*i/5,63.4,.15))},roue=(x,y)=>{A('plast',B.box(1.8,7,2,x,y,64.4,.3));A('dark',B.cyl(1.5,.9,'x',x,y-.6,63.6))};
 vent(-1,119,9.6);roue(-7,119);vent(-13,119,9);roue(-19,119);vent(-25,119,9.6);vent(75,119,10,6);roue(82,119);vent(-78,118.5,11,7);roue(-85,118.5);
 // gauche : deux rangées de trois touches, puis les deux boutons ronds
 for(let i=0;i<6;i++)A('dark',B.box(3.5,3.1,1.2,75.6-(i%3)*3.8,113-Math.floor(i/3)*3.5,63.6,.4));A('cer',B.box(1.6,.9,.2,75.6,109.5,62.9,.1));
 for(const x of[77,66.6]){A('dark',B.box(10,6,1.2,x,104.6,64,.4));A('plast',B.cyl(2.2,1.8,'z',x+1.4,104.6,62.8,2));A('cer',B.box(.35,1.8,.3,x+1.4,105.5,61.8,.1));for(let i=0;i<3;i++)A('cer',B.box(.8,.5,.2,x-2.8,106.2-i*1.6,63.3,.1))}
 // grilles basses des deux côtés
 if(!sauf.gri)for(const x of[73,-73]){A('dark',B.box(15,10,1,x,96,65.2,.5));for(let i=0;i<11;i++)A('plast',B.box(14.4,.45,.8,x,91.7+i*.86,64.5,.1))}A('plast',B.box(8,10,1,59,96,65.2,.8));
 // milieu : trois cases, chauffage, trou vide, tiroir, allume-cigare
 A('plast',B.box(33,41,12,-10,98,70.6,2));A('dark',B.box(29,6.4,1.4,-13,111,64.2,.6));for(let i=0;i<3;i++)A('bak',B.box(8,4.4,.6,-3.6-i*9.4,111,63.5,.4));A('plast',B.box(4.4,2.2,.4,-3.6,111,63.1,.2));
 A('cer',B.box(8.6,1.9,.3,-1,106.4,64.2,.1));if(!sauf.cde){A('dark',B.box(24,9.6,1,-14,102,64.4,.5));[-6,-14,-22].forEach((x,i)=>{A('plast',B.cyl(2.7,2.2,'z',x,103,63,2.4));A('cer',B.box(.4,1.8,.4,x,104.2,61.8,.1));for(const a of[-1.9,-.95,0,.95,1.9])A('cer',B.box(.7,.7,.2,x+3.7*Math.sin(a),103+3.7*Math.cos(a),63.8,.1))});A('red',B.box(.8,.8,.2,-16.8,100.4,63.7,.1));A('bak',B.box(7,.8,.3,-8,98.4,63.8,.1));A('plast',B.box(1,1.2,.6,-10,98.4,63.5,.1))}
 A('bak',B.box(18.6,5.6,.8,-14,93.4,64.3,.3));A('dark',B.box(14,5,1.2,-10.6,87,64.4,.4));if(!sauf.cig){A('dark',B.cyl(1.5,1,'z',-22,87,64.2));A('chr',B.ring(1.5,.22,'z',-22,87,63.6))}
 // droite : boîte à gants et son bouton (absents quand elle est dessinée ouverte)
 if(!sauf.gant){A('plast',B.box(38,14,2.2,-52,114,64.4,2));A('dark',B.box(5,2.2,.8,-42,118.4,63.2,.3));A('chr',B.cyl(.7,.6,'z',-42,118.4,62.7))}A('plast',B.box(60,1.2,1.2,-56,104.6,64.8,.4))},
corps(add,B,T,p){const mix=(a,b,t)=>a+(b-a)*t,cu=new T.CatmullRomCurve3([[128,102],[129.4,88],[128,74],[124,66.5],[116,64.7],[104,65.4],[95,66.4],[88,69],[84,76],[83,86]].map(q=>new T.Vector3(0,...q)));add(p,'','plast',B.grid((u,v)=>{const x=mix(-89,89,v),q=cu.getPoint(u),k=(Math.abs(x)/89)**8;return[x,q.y-k*1.5,q.z+k*5]},46,60));for(const s of[1,-1])add(p,'','plast',B.grid((u,v)=>{const q=cu.getPoint(u);return[s*89,mix(q.y-1.5,108,v),mix(q.z+5,88,v)]},46,4));
 for(const o of[0,.9])add(p,'','plast',B.grid((u,v)=>{const a=mix(-1,1,v);return[42+a*(21-o),116+(16.4-o)*(1-a**6)**(1/6)-u*u*5,55+36*u]},14,40));add(p,'','plast',B.grid((u,v)=>{const a=mix(-1,1,v);return[42+a*21,116+(16.4-.9*u)*(1-a**6)**(1/6),55]},1,40))},
LP:[12,95,72],
levier(add,B,T){const lp=this.LP;for(let i=0;i<7;i++){const w=12-i*1.35;add('lev','','rub',B.box(w,w*.92,1.5,0,0,0,.6).rotateX(-.55).translate(12,95.4+i*1.25,64.6-i*1.7))}add('lev','','plast',B.box(16,22,7,12,94,69,2));add('lev','le','steel',B.tube([lp,[12,103,56],[12,109,50]],.9,16),lp);add('lev','le','rub',B.tube([[12,104,54],[12,109,49.6]],1.9,10),lp);add('lev','le','leat',new T.SphereGeometry(3.4,28,18).scale(1,1.1,1.15).translate(12,112,48),lp);add('lev','le','cer',B.box(2.6,.1,1.8,12,115.8,48.2,.02),lp)},
// arbre de direction jusqu'au plancher, soufflet et plaque
arbre(add,B,p){add(p,'','dark',B.tube([[42.4,104,60],[45.4,58.6,88.2]],1.4,10));add(p,'','rub',B.lat([[1.5,3],[2.2,2.4],[4.6,.6],[5,0],[1.5,0]],'y',0,0,0).rotateX(-.75).translate(45,66.6,83.8));add(p,'','rub',B.box(21,.9,15,0,0,0,.4).rotateX(-.68).translate(45,65.4,83))}};
}
