// Pièces du compartiment moteur placées d'après les photos du vrai fourgon, partagées par tous les onglets.
// Repère : x+ = gauche du fourgon (conducteur). Photos prises de l'avant : la gauche de l'image est la droite du fourgon.
window.BAIE={
BAT:[-66,83,152],NB:[-61.6,94,165.5],PB:[-61.6,94,138.5],// batterie en long, bornes côté moteur
FUS:[-65,103,120],
batterie(add,B,p='bat'){const[x,y,z]=this.BAT;add(p,'','plast',B.box(17,17,35,x,y-1.5,z,1));add(p,'','dark',B.box(17.4,3,35.4,x,y+8,z,.8));for(let i=0;i<6;i++)add(p,'','plast',B.cyl(1.2,.8,'y',x-3,y+9.8,z-13+i*5.2));
 for(const q of[this.NB,this.PB]){add(p,'','bolt',B.cyl(.9,2.6,'y',q[0],q[1]-.6,q[2]));add(p,'','brass',B.box(3.6,1.8,4,q[0],q[1]-.4,q[2],.5))}add(p,'','red',B.box(4.6,1.4,5,this.PB[0],this.PB[1]+1.2,this.PB[2],.5));
 add(p,'','pnt',B.box(20,1.4,38,x,y-10.8,z,.4));add(p,'','cer',B.box(.3,8,16,x+8.7,y-1,z,.1))},
// vase d'expansion : long, contre la cloison, au-dessus du moteur
vase(add,B,p='exp',c='cap',n='exp'){add(p,'','jau',B.box(54,7.4,14,-15,108,133,2.6));add(p,'','jau',B.box(55,1,15,-15,104,133,.4));add(p,'','jau',B.box(53,5,13.4,-15,101.4,133,2));for(const x of[-30,2])add(p,'','jau',B.box(1.2,5,.6,x,108,140,.2));
 for(const y of[109.6,106.4])add(p,'','dark',B.box(5,.35,.3,-8,y,140.1,.05));add(p,'','jau',B.cyl(3.4,2,'y',-2,112,134));
 add(c,'','plast',B.cyl(3.7,3,'y',-2,114.2,134));for(let i=0;i<10;i++){const a=i*Math.PI/5;add(c,'','plast',B.box(.8,2.8,.8,-2+3.7*Math.cos(a),114.2,134+3.7*Math.sin(a),.2))}
 add(n,'','plast',B.cyl(1.9,1.8,'y',-24,112.4,134));add(n,'','dark',B.box(2.4,3,3.4,-43,106,134,.4));add(n,'','dark',B.tube([[-24,113.4,134],[-32,115,134],[-41,113,134],[-43,107.5,134]],.4,24))},
VT:[[-3,115.6,134],[-16,117,136],[-32,115,139],[-44,109,140],[-51,101,136],[-53,84,131],[-55,62,130],[-60,42,134],[-64,24,138]],
// filtre à air, prise d'air avant et gaines annelées
filtre(add,B,p,a=p){add(p,'','plast',B.cyl(8.6,18,'x',53,91,146));add(p,'','dark',B.ring(8.9,.6,'x',49,91,146));add(p,'','dark',B.ring(8.9,.6,'x',58,91,146));for(let i=0;i<3;i++){const t=.6+i*2.1;add(a,'','steel',B.box(4,.5,1.6,58,91+9.4*Math.cos(t),146+9.4*Math.sin(t),.2));add(a,'','steel',B.box(.6,1.4,1.6,60.2,91+9.1*Math.cos(t),146+9.1*Math.sin(t),.2))}add(p,'','plast',B.cyl(4.4,5,'x',42,91,146))},
gaine(add,B,p,c=p,e=p,l=p,m=1){add(e,'','plast',B.box(15,4,9,40,94,194,1.6));add(e,'','plast',B.tube([[40,95,192],[42,98,187],[43,101,182]],4.2,16));add(e,'','plast',B.box(4,.8,5,31.4,92.4,194,.3));add(e,'','bolt',B.bolt(31.2,92.8,194,'y',.8));add(p,'','rub',B.bellows([[43,101,182],[45,104.5,175],[52,104.5,168],[62,102,161],[68,98,154]],4.6,.4,17));add(l,'','plast',B.tube([[68,98,154],[69,94,149],[66,91,146],[61,91,146]],4.5,20));add(l,'','plast',B.cyl(8.9,1.6,'x',62,91,146));
 for(const q of[[43,101,182],[68,98,154]]){const d=q[2]>160?[.2,.86,-.5]:[.75,-.45,-.5],R=window.THREE,m=new R.Quaternion().setFromUnitVectors(new R.Vector3(0,1,0),new R.Vector3(...d).normalize()),k=g=>g.applyMatrix4(new R.Matrix4().makeRotationFromQuaternion(m)).translate(...q);add(c,'','steel',k(B.lat([[4.9,-.7],[5.25,-.7],[5.25,.7],[4.9,.7]])));add(c,'','steel',k(B.box(2.2,1.5,1.3,0,0,5.7,.2)));add(c,'','bolt',k(B.cyl(.55,1,'x',1.6,0,5.8)))}if(m)add(p,'','rub',B.bellows([[41,91,146],[33,92,146],[24,96,147],[14,100,149]],3.7,.4,14));if(m){add(p,'','steel',B.ring(4,.35,'x',40,91,146));add(p,'','steel',B.ring(4,.35,'x',15,100,149))}},
AIR:[[40,95,206],[40,95,193],[43,101,182],[52,104.5,168],[68,98,154],[66,91,146],[44,91,146],[30,93,146],[14,100,149],[0,102,150],[-24,102,150]],
// couvercle noir d'admission, à deux bosses
cache(add,B,p){add(p,'','plast',B.box(40,5.4,15,-8,100.4,150,2.2));for(const x of[-17,0])add(p,'','plast',B.lat([[0,-6],[7,-6],[8.6,-2],[7.6,2],[4,3.8],[0,4.2]],'y',x,101.4,149.6));add(p,'','plast',B.cyl(4,5,'x',12.6,100,149));for(let i=0;i<3;i++)add(p,'','plast',B.box(24,.5,.5,-10,98.6+i*1.1,157.6,.2));for(const q of[[-26,146],[-26,154],[-8.5,143.6],[9,154]])add(p,'','bolt',B.bolt(q[0],103,q[1],'y',.7))},
// bocal d'huile de direction, sur sa patte
direc(add,B,p,fin){const D1=fin?fin[0]:[[-34,64,158],[-38,60,146]],D2=fin?fin[1]:[[-20,56,160],[-24,50,148]];const[x,y,z]=[-21,88,167];add(p,'','pot',B.lat([[0,-7],[5,-7],[6.6,-5],[7,0],[7,5.6],[0,5.6]],'y',x,y,z));add(p,'','plast',B.cyl(7.6,3,'y',x,y+7,z));add(p,'','plast',B.lat([[0,1],[3,.8],[7,0]],'y',x,y+8.5,z));for(let i=0;i<16;i++){const a=i*Math.PI/8;add(p,'','plast',B.box(.7,2.6,.7,x+7.6*Math.cos(a),y+7,z+7.6*Math.sin(a),.15))}
 add(p,'','plast',B.box(4.6,.8,24,-10,87,181,.3).translate(10,-87,-181).rotateY(-.55).rotateX(.12).translate(-10,87,181));add(p,'','steel',B.ring(7.2,.5,'y',x,y+2,z));add(p,'','bolt',B.bolt(-3,87,191,'y',.8));
 add(p,'','rub',B.tube([[x-3,y-7,z-1],[-26,72,163],...D1],1.3,40));add(p,'','rub',B.tube([[x+2,y-7,z],[-18,68,166],...D2],1,40))},
bocalFrein(add,B,p){add(p,'','fre',B.box(9,6,17,44,99,125,2));add(p,'','fre',B.box(8,4,8,44,102.6,130,1.6));add(p,'','bleu',B.cyl(3.6,2.6,'y',44,105.6,130));for(let i=0;i<12;i++){const a=i*Math.PI/6;add(p,'','bleu',B.box(.6,2.4,.6,44+3.6*Math.cos(a),105.6,130+3.6*Math.sin(a),.1))}},
// bocal de lave-glace : forme vue sur les photos (grande face plate, gros bouchon noir en haut) ; le dessous est supposé
BPX:[[64,78],[67,74],[91,74],[94,78],[94,95],[86.5,107],[78,109.6],[74,108],[64,93]],
bocal(add,B,p,c=p){const T=window.THREE,X=(P,a,b,k)=>{const s=new T.Shape(),n=P.length,m=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];P.forEach((q,i)=>{const o=P[(i+n-1)%n],e=P[(i+1)%n],A=m(q,o,.3),Z=m(q,e,.3);i?s.lineTo(...A):s.moveTo(...A);s.quadraticCurveTo(...q,...Z)});const g=new T.ExtrudeGeometry(s,{depth:b-a-2*k,bevelEnabled:true,bevelSize:k,bevelThickness:k,bevelOffset:-k,bevelSegments:4,curveSegments:8});return g.translate(0,0,a+k)};
 add(p,'','cer',X(this.BPX,125,143,1.8));add(p,'','cer',B.box(16,17,20,81,74.5,151,2.6));add(p,'','cer',new T.SphereGeometry(3.6,24,16).scale(1,1,.55).translate(80,98,142.6));for(let i=0;i<5;i++)add(p,'','cer',B.box(3.4,.3,.3,72,80+i*3.4,143.1,.1));
 const d=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(.75,.62,.22).normalize()),k=g=>g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(d)).translate(90.2,101.4,136);add(p,'','cer',k(B.cyl(4,3,'y',0,.2,0)));
 add(c,'','plast',k(B.lat([[0,1.6],[4.7,1.6],[5,2],[5,4],[4.6,4.5],[0,4.5]])));add(c,'','dark',k(B.ring(4,.35,'y',0,4.5,0)));add(c,'','plast',k(B.box(6.6,.9,1.2,0,4.9,0,.3)))},
GIC:[52,-13],PIV:[70,25],
moteurEssuie(add,B,p){add(p,'','steel',B.cyl(3.4,8,'z',26,112,121));add(p,'','plast',B.lat([[0,1],[2,1],[3.5,-.5],[3.5,-1.6]],'z',26,112,125.4));add(p,'','alu',B.box(8,7,4.6,26,113,115.6,1))}
};
