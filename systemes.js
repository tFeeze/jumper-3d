// Vue « Tous les systèmes » de l'onglet Carrosserie : reprend les pièces déjà modélisées dans les autres onglets, à leur place dans le fourgon.
// not : pièces déjà montrées par un autre système, ou qui cachent le reste.
window.SYS={
mot:{n:'Moteur et boîte',h:'moteur',c:0xa9b4ba,from:'r',only:['eng'],at:[-16,104,138],x:'Il brûle le gazole et fait tourner les roues avant. Forme simplifiée ici : le détail est dans les onglets Moteur et Boîte.'},
gaz:{n:'Gazole',h:'gazole',c:0xffb02e,from:'f',not:['eng'],at:[44,60,-30],x:'Du réservoir, sous le plancher, au filtre, à la pompe d’injection, puis aux quatre injecteurs.'},
ref:{n:'Refroidissement',h:'refroidissement',c:0x43a6ff,from:'r',not:['eng','hea'],at:[-10,104,190],x:'L’eau prend la chaleur du moteur et la rend à l’air dans le radiateur, juste derrière la calandre.'},
ech:{n:'Échappement',h:'echappement',c:0xc87843,from:'x',not:['eng'],at:F=>[-28,50,F.ZR+100],x:'Les gaz brûlés passent sous le plancher et sortent à gauche, devant la roue arrière.'},
cha:{n:'Freins, suspension, direction',h:'chassis',c:0x4fc47f,from:'c',not:['sw','ped'],at:F=>[70,64,F.ZR],x:'Ce qui porte, freine et dirige. Les roues sont montrées transparentes pour voir les freins.'},
ele:{n:'Électricité',h:'electricite',c:0xff5a45,from:'e',not:['eng'],at:[-66,106,152],x:'La batterie, l’alternateur, le démarreur, les fusibles, les feux et les principaux câbles.'},
chf:{n:'Chauffage',h:'chauffage',c:0xe08be6,from:'h',not:['eng','rad'],at:[-34,128,92],x:'Un petit radiateur d’eau chaude sous le tableau de bord, et un ventilateur.'},
lav:{n:'Lave-glace',h:'lave-glace',c:0x5fd0ff,from:'l',not:['eng','sw','bg','bm','pha','pb','ess','fil','gai','col','ent','cou','agr','faa','fac','vca','cpl','pfa','reg','vph','vp3','gou','out'],at:[80,106,142],x:'Un bocal, une pompe et deux jets. Placé à gauche d’après tes photos, à confirmer.'},
son:{n:'Radio',h:'radio',c:0xb07bff,from:'a',not:['das','bg','ped','son','rac','twe','por','cai','cle','cag','fal'],at:F=>[-40,F.roof(38)-20,46],x:'L’antenne sur le toit, le câble qui arrive près des pédales, la place du poste et deux haut-parleurs ovales.'},
cig:{n:'Allume-cigare',h:'allume-cigare',c:0xffd84a,from:'j',not:['das','bou','res','cha','mul','plf','rad','bat'],at:[-34,92,62],x:'La prise 12 V, son fusible n° 11 dans la boîte à gants, son fil et sa masse.'},
int:{n:'Intérieur',h:'interieur',c:0xdccfb6,from:'i',not:['flo','gar','cai'],at:[-40,150,14],x:'Sièges, tableau de bord, volant, pédales et leviers. Tapis et garnitures de porte sont retirés : ils cachent le dessous.'}};
SYS.make=({T,RL,sc,done})=>{const G=new T.Group(),mats={},parts=[],S={},ids=Object.keys(SYS).filter(k=>SYS[k].from),snaps={};sc.add(G);let run=0;
 const clear=()=>{G.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});G.clear();for(const k in mats)delete mats[k];parts.length=0;for(const k in S)delete S[k];for(const k in snaps)delete snaps[k]};
 function one(k){const d=SYS[k];let s=snaps[d.from];if(s===undefined){try{s=VUE.snap[d.from]()}catch(e){console.error(e);s=null}snaps[d.from]=s}
  const g=new T.Group();g.visible=on[k];G.add(g);const R=S[k]={g,s,ps:[]};if(!s)return;
  for(const q of s.parts()){if(d.only&&!d.only.includes(q.p)||d.not&&d.not.includes(q.p))continue;let i=R.ps.indexOf(q.p);if(i<0)i=R.ps.push(q.p)-1;
   const c=new T.Color(d.c).convertSRGBToLinear().multiplyScalar([1,.72,1.18,.86,.6][i%5]),m=new T.MeshStandardMaterial({color:c,metalness:.15,roughness:.5,side:T.DoubleSide});RL.dress(m,q.k,q.p);m.userData.y=k;
   if(q.p=='wheel'||q.k=='glass')m.userData.o=q.p=='wheel'?.2:.35;mats[[k,q.p,q.k].join(':')]=m;const o=new T.Mesh(RL.merge(q.g),m);o.userData={p:q.p,y:k};g.add(o);parts.push(o)}
  R.ps=R.ps.filter(p=>s.has(p))}
 const on={};ids.forEach(k=>on[k]=true);
 // un système à la fois, pour que la page reste réactive
 function load(){clear();const me=++run;let i=0;const n=()=>{if(me!=run)return;if(i<ids.length){one(ids[i++]);done(i,ids.length);setTimeout(n,40)}};done(0,ids.length);setTimeout(n,60)}
 const bb=new T.Box3();return{G,mats,parts,S,on,ids,load,top(k,p){bb.makeEmpty();parts.forEach(o=>{if(o.userData.y==k&&o.userData.p==p)bb.expandByObject(o)});const c=new T.Vector3();if(!bb.isEmpty()){bb.getCenter(c);c.y=c.y*.3+bb.max.y*.7}return c}}};
