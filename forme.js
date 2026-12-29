// Le fourgon : choix de version (longueur, toit, boîte, pompe, catalyseur) et formes de caisse communes à tous les onglets.
// 1 unité = 1 cm ; x+ = gauche du véhicule, y+ = haut, z+ = avant ; sol à y = 0 ; essieu avant à z = 120.
// Longueur, empattement, largeur et hauteur : fiches constructeur recopiées par Autogidas. Le reste est redessiné à l'œil d'après les photos du fourgon et d'autres Jumper de la même génération.
window.VAN={lon:'court',toit:'bas',boite:'me',pompe:'bosch',cata:'sans',
OPT:{lon:['Longueur',{court:'Court, 4,66 m',moyen:'Moyen, 5,01 m',long:'Long, 5,51 m'}],toit:['Toit',{bas:'Bas, 2,13 m',haut:'Haut, 2,47 m'}],boite:['Boîte',{me:'ME5TU',mg:'MG5TU'}],pompe:['Pompe',{bosch:'Bosch',lucas:'Lucas'}],cata:['Catalyseur',{sans:'Sans',avec:'Avec'}]},
is(v){return this[{me:'boite',mg:'boite',bosch:'pompe',lucas:'pompe',sans:'cata',avec:'cata'}[v]]==v},n:0,
set(k,v){if(this[k]==v)return;this[k]=v;if(k=='lon'||k=='toit')this.n++;try{localStorage.jumperVersion=JSON.stringify({v:2,lon:this.lon,toit:this.toit,boite:this.boite,pompe:this.pompe,cata:this.cata})}catch(e){}dispatchEvent(new Event('van'))}};
try{const q=JSON.parse(localStorage.jumperVersion||'{}');if(q.v!=2){delete q.lon;delete q.toit}// avant les photos, longueur et toit étaient inconnus
for(const k in VAN.OPT)if(VAN.OPT[k][1][q[k]])VAN[k]=q[k]}catch(e){}
window.FORME=()=>{
const emp={court:285,moyen:320,long:370}[VAN.lon],L={court:465.5,moyen:500.5,long:550.5}[VAN.lon],H=VAN.toit=='haut'?247:213;
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=t=>{t=cl(t);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t,abs=Math.abs,sg=Math.sign,hyp=Math.hypot;
const ZF=120,ZR=ZF-emp,ZN=206,ZT=ZN-L,WR=32.7,WX=85,RA=38,SILL=39,YG=193,NE=3.2,RC=9;
const DZ=[8,112],SL=[7,-122];// porte avant, à l'aplomb de la roue ; porte coulissante
// profil du nez au milieu : z de la tôle à chaque hauteur (calandre, capot, bas de pare-brise)
const PY=[20,60,66,72,80,88,95,101.5,108,114.5,119.5,123.5],PZ=[200,203.4,203.6,203.2,202,199.6,195,186,172,155,140,126],PT=PY.map((y,i)=>i==0||i==PY.length-1?(i?(PZ[i]-PZ[i-1])/(y-PY[i-1]):(PZ[1]-PZ[0])/(PY[1]-y)):(PZ[i+1]-PZ[i-1])/(PY[i+1]-PY[i-1]));
const ZC=y=>{y=cl(y,PY[0],123.5);let i=0;while(i<PY.length-2&&y>PY[i+1])i++;const h=PY[i+1]-PY[i],t=(y-PY[i])/h,a=t*t*t,b=t*t;return(2*a-3*b+1)*PZ[i]+(a-2*b+t)*h*PT[i]+(3*b-2*a)*PZ[i+1]+(a-b)*h*PT[i+1]};
const Z0=y=>mix(150,104,sm((y-86)/38)),DN=y=>ZC(y)-Z0(y),se=t=>Math.pow(Math.max(0,1-Math.pow(Math.max(0,t),NE)),1/NE);
const ZB=y=>ZT+Math.pow(Math.max(0,y-110),1.5)*.0035;// arrière, à peine penché
// demi-largeur de la caisse à la hauteur y et à la position z
const base=y=>99.6-(y<62?(62-y)**2*.0062:0)-(y>108?Math.pow((y-108)/85,1.7)*6.2:0);
const X=(y,z)=>{let q=base(y);if(y<123.6&&z>Z0(y))q*=se((z-Z0(y))/DN(y));const r=ZB(y)+RC-z;if(r>0)q-=RC-Math.sqrt(Math.max(0,RC*RC-r*r));return q};
const dA=(y,z,c)=>y<WR?abs(z-c):hyp(z-c,y-WR),dAr=(y,z)=>Math.min(dA(y,z,ZF),dA(y,z,ZR));
const arch=z=>{for(const c of[ZF,ZR]){const d=abs(z-c);if(d<RA)return Math.max(SILL,WR+Math.sqrt(RA*RA-d*d))}return SILL};
const hood=z=>{let a=88,b=123.5;for(let i=0;i<22;i++){const m=(a+b)/2;ZC(m)>z?a=m:b=m}return a},ZH=126;
const zP=y=>110-(y-123)/1.37,pil=z=>123+(110-z)*1.37;// montant de pare-brise
const roof=z=>199+(H-199)*Math.sin(cl((63-z)/(H>230?95:62))*PI/2)-(z<ZT+20?((ZT+20-z)/20)**2.6*7:0);
const nose=(a,y,o=0)=>{const t=a*PI/180,s=Math.sin(t),b=base(y)+o,d=DN(y)+o;return[b*sg(s)*abs(s)**(2/NE),y,Z0(y)+d*abs(Math.cos(t))**(2/NE)]};
// côté : grille entre deux lignes, r = creux d'emboutissage
const side=(B,s,z0,z1,lo,hi,n=30,m=14,off=0,r)=>B.grid((u,v)=>{const z=mix(z0,z1,u),y=mix(typeof lo=='function'?lo(z):lo,typeof hi=='function'?hi(z):hi,v);return[s*(X(y,z)-off-(r?r(y,z):0)),y,z]},n,m);
const sec=(z,t)=>{const h=roof(z)-YG,g=X(YG,Math.max(z,ZT+RC+6)),c=Math.cos(t*PI),q=Math.sin(t*PI);return[g*sg(c)*abs(c)**.5,YG+h*abs(q)**.5,z]};
// --- découpe : une surface lisse, une fonction qui dit où est la tôle (négatif = dedans), un bord replié
const Mx=Math.max,Mn=Math.min,smax=(a,b,k)=>{const h=Mx(k-abs(a-b),0)/k;return Mx(a,b)+h*h*k*.25},rr=(z,y,cz,cy,hz,hy,r)=>{const a=abs(z-cz)-hz+r,b=abs(y-cy)-hy+r;return hyp(Mx(a,0),Mx(b,0))+Mn(Mx(a,b),0)-r};
// S(u,v) → point ; f(point) → distance signée ; o = décalage vers l'extérieur ; ep = retour du bord ; dir = vers l'extérieur
function tole(S,[u0,u1,nu],[v0,v1,nv],f,{o=0,ep=1.3,dir=p=>[p[0],0,0]}={}){
 const eu=(u1-u0)/nu*.02,ev=(v1-v0)/nv*.02,P=[],N=[],F=[],m=nv+1,V=[],W=[];
 for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const u=u0+(u1-u0)*i/nu,v=v0+(v1-v0)*j/nv,p=S(u,v),a=S(Mx(u0,u-eu),v),b=S(Mn(u1,u+eu),v),c=S(u,Mx(v0,v-ev)),d=S(u,Mn(v1,v+ev)),x=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],y=[d[0]-c[0],d[1]-c[1],d[2]-c[2]];let n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const q=dir(p),l=(hyp(...n)||1)*(n[0]*q[0]+n[1]*q[1]+n[2]*q[2]<0?-1:1);n=n.map(k=>k/l);F.push(f?f(p,u,v):-1);const w=typeof o=='function'?o(p):o;P.push([p[0]+n[0]*w,p[1]+n[1]*w,p[2]+n[2]*w]);N.push(n)}
 const tri=(a,b,c)=>{const p=a[0],q=b[0],r=c[0],n=a[1],x=(q[1]-p[1])*(r[2]-p[2])-(q[2]-p[2])*(r[1]-p[1]),y=(q[2]-p[2])*(r[0]-p[0])-(q[0]-p[0])*(r[2]-p[2]),z=(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);const k=x*n[0]+y*n[1]+z*n[2]<0?[a,c,b]:[a,b,c];for(const t of k){V.push(...t[0]);W.push(...t[1])}};
 const cut=(i,j)=>{const t=F[i]/(F[i]-F[j]),l=(A,B)=>A.map((k,h)=>k+(B[h]-k)*t),n=l(N[i],N[j]),h=hyp(...n)||1;return[l(P[i],P[j]),n.map(k=>k/h)]};
 const clip=T=>{const I=T.map(i=>F[i]<=0),k=I.filter(Boolean).length,g=i=>[P[i],N[i]];if(!k)return;if(k==3){tri(g(T[0]),g(T[1]),g(T[2]));return}let e;if(k==1){const i=I.indexOf(true),a=T[i],b=T[(i+1)%3],c=T[(i+2)%3],q=cut(a,b),r=cut(a,c);tri(g(a),q,r);e=[q,r]}else{const i=I.indexOf(false),a=T[i],b=T[(i+1)%3],c=T[(i+2)%3],q=cut(a,b),r=cut(a,c);tri(q,g(b),g(c));tri(q,g(c),r);e=[q,r]}
  if(ep){const[q,r]=e,dn=t=>t[0].map((k,h)=>k-t[1][h]*ep),a=q[0],b=r[0],c=dn(r),d=dn(q),x=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],y=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],n=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]],l=hyp(...n)||1,w=n.map(k=>k/l);tri([a,w],[b,w],[c,w]);tri([a,w],[c,w],[d,w])}};
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*m+j,b=a+m;clip([a,b,b+1]);clip([a,b+1,a+1])}
 const T=window.THREE,g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('normal',new T.Float32BufferAttribute(W,3));g.userData.ok=1;return g}
// --- lignes de caisse
const zd=y=>zP(y)-6.6,G=.32;// bord avant du cadre de porte ; demi-jeu entre deux tôles
const fDo=(y,z)=>smax(smax(smax(Mx(DZ[0]-z,43-y),y-187.4,7),(z-zd(y))*.81,9),Mx(z-DZ[1],RA+.5-dA(y,z,ZF)),1);
const fSl=(y,z)=>smax(Mx(z-SL[0],SL[1]-z),Mx(43-y,y-187.4),3);
const bas=z=>124-9*sm((z-60)/16),fMi=(y,z)=>rr(z,y,91,119,10.5,16,5);
const fOu=(y,z)=>smax(smax(smax(15.6-z,y-181,7),(z-zd(y)+7)*.81,5),bas(z)-y,5);// ouverture des vitres
const fVi=(y,z)=>Mn(fOu(y,z),fMi(y,z));
const xIn=y=>42+(y-73)*.3,fPh=(x,y,z)=>smax(smax(xIn(y)-abs(x),166-z,2),abs(y-82)-9.2,3);// bloc optique avant
const xCa=y=>mix(66,83,sm((y-91)/33)),fCa=(x,y,z)=>smax(Mx(abs(x)-xCa(y),72.9-y),-fPh(x,y,z)-.2,1);
const fTr=(y,z)=>rr(z,y,137.5,93,11.6,9.6,4);
// relief du flanc : pli bas, creux des grands panneaux, bord des passages de roues
const bay=(y,z,z0,z1,y0=118,y1=182)=>.75*sm(-rr(z,y,(z0+z1)/2,(y0+y1)/2,(z1-z0)/2,(y1-y0)/2,7)/2.6+.5);
const zl=[DZ[0]-9,-108,ZT+17],BY=[];{const n=VAN.lon=='long'?3:2,w=(zl[0]-zl[2])/n;for(let i=0;i<n;i++)BY.push([zl[2]+w*i+(i?3.5:0),zl[2]+w*(i+1)-(i<n-1?3.5:0)])}
const rel=(s,y,z)=>{let q=1.05*sm((79-y)/4)*sm((94-z)/22)*sm((z-ZT-12)/10);const a=dAr(y,z)-RA;if(a<5.5&&a>-2)q+=.75*sm((5.5-a)/4);if(z<DZ[0]){if(s>0)for(const b of BY)q-=bay(y,z,...b);else q-=bay(y,z,SL[1]+7,SL[0]-7)+(SL[1]-9-ZT-17>12?bay(y,z,ZT+17,SL[1]-9):0)}return q};
const Ss=s=>(z,y)=>[s*(X(y,z)+rel(s,y,z)),y,z];
// nez : u = -1 (droite) à 1 (gauche), y = hauteur
const Sf=(u,y)=>{const k=abs(u);let x,z;if(k>.62){x=1;z=100+(Z0(y)-100)*(1-k)/.38}else{const p=k/.62*PI/2,c=Math.cos(p),q=Math.sin(p),r=Math.pow(c**NE+q**NE,-1/NE);x=q*r;z=Z0(y)+DN(y)*c*r}let b=base(y)*x;const a=dA(y,z,ZF)-RA;if(a<5.5&&a>-3&&y<90)b+=.75*sm((5.5-a)/4);return[sg(u)*b,y,z]},Yn=v=>v<30?62+v:v<100?92+31.5*Math.pow((v-30)/70,.86):123.5;
const dN=p=>[p[0],Mx(0,p[1]-88)*3,(p[2]-104)*1.2];
// pare-brise : a = -1 à 1, t = bas à haut
const gx=y=>X(Mn(y,YG),50)-9.6,yT=a=>189.6+7.6*Mx(0,1-abs(a)**3)**.6,yB=a=>123.6+1.3*(1-a*a),gZ=(a,y)=>zP(y)+mix(15,9,cl((y-123)/74))*(1-abs(a)**2.5);
const Sg=(a,t)=>{const y=mix(yB(a),yT(a),t);return[a*gx(y),y,gZ(a,y)]};
// optiques avant, communes aux onglets : phare et clignotant blancs, comme sur les photos
function optique(B,s,q=1){const D={dir:dN},A=[],n=q>1?26:260,V=[70,94,q>1?8:18],U=s>0?[.12,.75,n]:[-.75,-.12,n],w=(p,k)=>q>1?0:k*Math.sin((abs(p[0])*.6+(206-p[2])*.8)*3);
 A.push([q>1?'opt':'verre',tole(Sf,U,V,([x,y,z])=>Mx(fPh(x,y,z)+.7,abs(x)-75.4),{...D,o:p=>.35+w(p,.05),ep:1}),'pha']);
 if(q<2){A.push(['opt',tole(Sf,U,V,([x,y,z])=>Mx(fPh(x,y,z)+.8,abs(x)-75),{...D,o:-4.5,ep:-4}),'pha']);const c=[57,81.6],P=v=>{const t=v*PI*2;return t},bz=(x,y)=>{let u=.4,h=.2;for(let i=0;i<24;i++){abs(Sf(u,y)[0])<x?u+=h:u-=h;h/=2}return Sf(u,y)[2]};
  const bowl=(cx,cy,R,m)=>A.push([m,B.grid((u,v)=>{const t=v*2*PI,k=R*u,x=cx+k*Math.cos(t),y=cy+k*Math.sin(t);return[s*x,y,bz(cx,cy)-9.5+6.4*u*u-(x-cx)*.22]},8,48),'pha']);bowl(57,81.8,7.6,'chr');bowl(69.4,81.8,4.6,'chr');A.push(['steel',B.cyl(1.5,3.4,'z',s*57,81.8,bz(57,81.8)-6),'pha'])}
 A.push(['clig',tole(Sf,U,V,([x,y,z])=>Mx(fPh(x,y,z)+.7,76-abs(x)),{...D,o:p=>.35+w(p,.13),ep:1}),'cli']);
 A.push(['dark',tole(Sf,U,V,([x,y,z])=>Mx(fPh(x,y,z)-.1,q>1?-99:-fPh(x,y,z)-1.6),{...D,o:-.5,ep:5}),'pha']);return A}
// feux arrière : bloc d'angle rouge, blanc, rouge
const Sc=s=>(t,y)=>{const e=t<0?-t:0,g=t>1?t-1:0,a=cl(t)*PI/2;return[s*(base(y)-RC+RC*Math.cos(a)-g*RC),y,ZB(y)+RC-RC*Math.sin(a)+e*RC]};
const dC=p=>[p[0],0,(p[2]-ZT-RC-4)*8];
function feux(B,s){const A=[];for(const[y0,y1,m]of[[77.6,93.6,'red'],[94.2,105.4,'clig'],[106,121.4,'red']])A.push([m,tole(Sc(s),[-.6,1.35,40],[y0-1,y1+1,14],(p,t,y)=>Mx(abs(y-(y0+y1)/2)-(y1-y0)/2,abs(t-.36)-.9),{dir:dC,o:p=>.9+.05*Math.sin(p[1]*5),ep:1.2})]);
 A.push(['dark',tole(Sc(s),[-.7,1.45,24],[75,124,20],(p,t,y)=>Mx(abs(y-99.5)-22.6,abs(t-.36)-.96),{dir:dC,o:.35,ep:.6})]);return A}
// essuie-glaces, communs à tous les onglets : pied, bras, balai posé sur la vitre
const balais=()=>[70,25].map(x=>{const q=(d,y,h)=>[x-d,y,gZ((x-d)/88,y)+h],p=q(0,124.6,3.2);return{p,g:B=>[['dark',B.cyl(1.5,3.4,'y',p[0],p[1]-.6,p[2],1.1)],['dark',B.tube([p,q(9,128.4,2.6),q(22,132.6,1.6)],.6,18)],['joi',B.tube([q(-2,130.2,.9),q(22,132.6,.9),q(46,135,.9)],.5,18)],['steel',B.cyl(.8,1.4,'z',...q(22,132.6,1.3))]]}});
// panneaux extérieurs : [pièce, repère, matière, forme, pivot] ; q = finesse (1 = vue Carrosserie, 3 = silhouette)
function peau(B,q=1){const o=[],A=(...a)=>o.push(a),n=(l,p=2)=>Math.max(3,Math.round(l/(p*q))),fin=q<2,DF={dir:dN};
 // capot, ailes, face avant, pare-chocs
 const U=[-.8,.8,fin?210:56],Vf=[0,100,fin?120:32],Fr=(u,v)=>Sf(u,Yn(v));
 A('cap','cap','car',tole(Fr,U,Vf,([x,y,z])=>fCa(x,y,z)+G,DF),[0,122,122]);
 A('cap','cap','tin',tole((u,v)=>{const p=Fr(u*.94,v);return[p[0],p[1]-2.6,p[2]-1.6]},[-.7,.7,30],[16,98,24],([x,y,z])=>fCa(x,y+2.6,z+1.6)+4,{...DF,ep:0}),[0,122,122]);
 for(const s of[1,-1]){const Us=s>0?[.1,1,fin?130:34]:[-1,-.1,fin?130:34];
  A('ail','','car',tole(Fr,Us,Vf,([x,y,z])=>Mx(-fCa(x,y,z)+G,DZ[1]+G-z,62.4-y,Mn(66+G-abs(x),73.2-y),-fPh(x,y,z)-.2,RA-dA(y,z,ZF),s>0?.26-fTr(y,z):-99),DF));
  if(s>0){A('tpa','','car',tole(Fr,[.5,1,n(50,.8)],[10,62,n(40,.8)],([x,y,z])=>fTr(y,z)+.26,DF));A('tpa','','dark',tole(Fr,[.5,1,60],[10,62,40],([x,y,z])=>abs(fTr(y,z))-1,{...DF,o:-.9,ep:0}))}}
 A('fac','','car',tole(Sf,U,[61,74,n(13,.7)],([x,y,z])=>Mx(abs(x)-66,62.4-y,y-72.9+G,3.2-rr(abs(x),y,14.5,67.5,10,2.7,1.4)-3.2),DF));
 A('fac','','dark',tole(Sf,[-.45,.45,40],[61,75,8],([x,y])=>Mx(abs(x)-66,61-y,y-74),{...DF,o:-2.6,ep:0}));for(const y of[66,67.5,69])A('fac','','plast',tole(Sf,[-.3,.3,30],[y-.35,y+.35,1],([x])=>abs(x)-24.6,{...DF,o:-1,ep:.8}));
 for(const s of[1,-1])A('ail','','dark',tole(Fr,s>0?[.2,1,40]:[-1,-.2,40],[0,100,40],([x,y,z])=>Mx(Mn(abs(fCa(x,y,z)),abs(abs(x)-66)+(y>72.4?9:0))-1.6,60-y),{...DF,o:-1.5,ep:0}));// fond des joints
 A('fac','','dark',tole(Sf,[-.75,.75,50],[58,64,3],null,{...DF,o:-1.8,ep:0}));
 for(const d of[0,3.6])A('fac','','chr',B.tube([[-2.7,63.4+d,ZC(64)+.45],[0,67.9+d,ZC(68)+1.1],[2.7,63.4+d,ZC(64)+.45]],.62,14));
 const Lb=s=>optique(B,s,q);for(const s of[1,-1])for(const[m,g]of Lb(s))A('pha','',m,g);
 // pare-chocs : grand bloc gris jusqu'aux roues, deux rangées de fentes, plaque sans numéro
 const hb=y=>{const t=cl((y-25)/37.6);return 3.2*Math.pow(Math.sin(PI*Mn(1,Mx(0,t*.94+.03))),.32)+.5*sm((56-y)/3)},fe=(x,y)=>Mn(rr(abs(x),y,21,56.6,13,1.9,1.3),rr(x,y,0,46.2,37,4.4,2));
 const Sb=(u,y)=>{const p=Sf(u,y),d=hb(y),k=cl((p[2]-112)/40);return[p[0]+sg(p[0])*d*(1-.4*k)*sm(abs(p[0])/60),y,p[2]+d*k]};
 A('pca','','pch',tole(Sb,[-.9,.9,fin?190:50],[24,63,n(39,1)],([x,y,z])=>Mx(y-62.2,smax(26-y,RA+2.6-dA(y,z,ZF),2),-fe(x,y)),{...DF,ep:5}));
 A('pca','','dark',tole(Sb,[-.5,.5,50],[24,63,16],([x,y])=>fe(x,y)-2,{...DF,o:-3,ep:0}));for(const y of[44.4,46.4,48.4])A('pca','','pch',tole(Sb,[-.45,.45,40],[y-.4,y+.4,1],([x])=>abs(x)-37.4,{...DF,o:-1.4,ep:1.2}));for(const x of[-18,18])A('pca','','pch',B.box(1.2,8.6,2,x,46.2,ZC(46)+1.2,.3));
 A('pca','','cer',B.box(52,11,.7,0,33.4,ZC(33)+4.3,.25));A('pca','','dark',B.box(54,13,.6,0,33.4,ZC(33)+3.9,.4));
 for(const s of[1,-1]){const k=s>0?'g':'d',S=Ss(s),kp='p'+k,P='po'+k,pv=[s*96,100,DZ[1]-1.5],su=(z0,z1,y0,y1,p=1.6)=>[[z0,z1,n(z1-z0,p)],[y0,y1,n(y1-y0,p)]],T=(z0,z1,y0,y1,f,opt,p)=>tole(S,...su(z0,z1,y0,y1,p),([,y,z])=>f(y,z),opt);
  // entourage de porte, seuil, montant, joint noir au fond des jeux
  const Mo=(y,z)=>Mx(-fDo(y,z)+G,SILL-y,RA-dA(y,z,ZF),z>66?Mn(y-42.6,98-y):-99);
  A('mon','','car',T(DZ[0]-.2,DZ[1]+1,SILL-2,124,(y,z)=>Mx(Mo(y,z),z-DZ[1]+G,y-123.4),{},1));
  A('mon','','car',T(DZ[0]-.2,DZ[1],122,YG,(y,z)=>Mx(Mo(y,z),z-zd(y)-1.4,123.4-y),{ep:0,o:-.1},1));
  const jo=(y,z)=>abs(fDo(y,z))-2.4;A('mon','','dark',T(DZ[0]-3,DZ[1]+3,40,190.4,(y,z)=>Mx(jo(y,z),RA-dA(y,z,ZF)),{o:-1.4,ep:0},2.4));
  A('mon','','car',tole((t,w)=>{const y=mix(122.6,YG,w),yg=mix(121,189.6,w),a=[X(y,zd(y)+G),y,zd(y)+G],b=[gx(yg)+.4,yg,gZ(1,yg)+.2],c=[a[0]-.2,(a[1]+b[1])/2+.4,mix(a[2],b[2],.86)+1.1],h=1-t;return[0,1,2].map(i=>(i?1:s)*(h*h*a[i]+2*h*t*c[i]+t*t*b[i]))},[0,1,fin?12:4],[0,1,n(80,2.5)],null,{dir:p=>[p[0],0,60]}));
  // porte avant : tôle, joint de vitre, vitre, montant de triangle, socle et tête de rétroviseur
  A(P,kp,'car',T(DZ[0]-1,DZ[1]+1,42,188.6,(y,z)=>Mx(fDo(y,z)+G,-fVi(y,z)),{},1.4),pv);
  A(P,kp,'joi',T(12,106,112,184,(y,z)=>Mx(fOu(y,z)-.5,-fOu(y,z)-2.8),{o:.35,ep:1.4},1.1),pv);A(P,kp,'joi',T(60,70,112,184,(y,z)=>Mx(abs(z-64.4)-1.5,fOu(y,z)+1),{o:.3,ep:1.4},1),pv);
  A('vit',kp,'glass',T(12,106,112,184,(y,z)=>fOu(y,z)+2.4,{o:-.7,ep:0},3),pv);
  A(P,kp,'dark',T(78,104,100,138,(y,z)=>fMi(y,z)+.1,{o:.7,ep:2},1),pv);
  A(P,kp,'tin',T(DZ[0],DZ[1],42,187,(y,z)=>Mx(fDo(y,z)+2.4,-fVi(y,z)+.4),{o:-5.5,ep:0},1.5),pv);
  A('ret',kp,'dark',B.box(9,31,22,0,0,0,3.6).rotateY(s*(PI/2-.16)).translate(s*116,125,92),pv);A('ret',kp,'chr',B.box(17.5,26,.4,0,0,0,.15).rotateY(-s*.16).translate(s*115.4,125,87.3),pv);for(const y of[117,130])A('ret',kp,'joi',B.bellows([[s*97,y,93],[s*102,y,93],[s*107,y,92.6]],2.3,.3,8),pv);
  const po=(p,kk,z,pvv)=>{A(p,kk,'joi',T(z-6,z+6,98,115,(y,zz)=>rr(zz,y,z,106.4,4.3,6.8,1.3),{o:.6,ep:1.4},.7),pvv);A(p,kk,'dark',T(z-5,z+5,99,114,(y,zz)=>rr(zz,y,z,106,2.9,5,.9),{o:.68,ep:0},.7),pvv);A(p,kk,'dark',B.box(1.2,8.6,2.6,s*(X(106,z)+1.1),106.6,z+(p=='cou'?-1.2:1.2),.5),pvv);A(p,kk,'joi',B.cyl(1.05,.8,'x',s*(X(93,z)+.4),93,z+1),pvv)};po(P,kp,DZ[0]+6.6,pv);
  // sigle « 2.5 D » en relief, dans le sens de lecture de chaque côté
  {const at=(h,y)=>{const z=s>0?88-h*1.05:73.6+h*1.05;return[s*(X(y,z)+.45),y,z]},L=[[[0,95],[.6,96],[2,96],[2.6,95],[2.2,93.8],[0,92],[2.8,92]],[[3.8,92.1],[4.1,92.1]],[[7.6,96],[5.4,96],[5.2,94.2],[7,94.3],[7.8,93.2],[7,92],[5.1,92.1]],[[10.6,92],[10.6,96],[12.4,96],[13.6,95],[13.6,93],[12.4,92],[10.6,92]]];for(const l of L)A(P,kp,'steel',B.tube(l.map(q=>at(...q)),.36,fin?24:8),pv)}
  A('rep','','amb',tole(Fr2(s),[.72,1,40],[98,109,14],([x,y,z])=>rr(z,y,117.6,103.6,2,2.2,.6),{...DF,o:1,ep:1.4}));A('rep','','dark',tole(Fr2(s),[.72,1,40],[98,109,14],([x,y,z])=>rr(z,y,117.6,103.6,2.4,2.6,.7),{...DF,o:.3,ep:.6}));
  // flancs, coulissante et son rail
  const F='fl'+k,bo=(y,z)=>Mx(y-YG,SILL-y,RA-dA(y,z,ZR));
  if(s>0){const zc=SL[1]+12;A(F,'','car',T(zc,DZ[0]-G,SILL-1,YG,(y,z)=>Mx(bo(y,z),z-DZ[0]+G,zc+.2-z),{},1.8));A(F,'','car',T(ZT+RC,zc,SILL-1,YG,(y,z)=>Mx(bo(y,z),z-zc+.2),{},1.8))}
  else{A(F,'','car',T(ZT+RC,DZ[0]-G,SILL-1,YG,(y,z)=>Mx(bo(y,z),z-DZ[0]+G,-fSl(y,z)+G),{},1.8));A(F,'','dark',T(SL[1]-3,SL[0]+1,40,190.4,(y,z)=>abs(fSl(y,z))-2.4,{o:-1.4,ep:0},2.4));
   A('cou','co','car',T(SL[1]-1,SL[0]+1,42,188.6,(y,z)=>Mx(fSl(y,z)+G,RA+1-dA(y,z,ZR)),{},1.25));A('cou','co','tin',T(SL[1],SL[0],42,187,(y,z)=>fSl(y,z)+2.6,{o:-5,ep:-3.6},4));po('cou','co',SL[0]-6.4);
   const r0=ZT+13,r1=SL[1]-1.6;A('rai','','pch',T(r0-1,r1+1,108,120,(y,z)=>rr(z,y,(r0+r1)/2,113.6,(r1-r0)/2,3.1,.6),{o:.7,ep:1.6},1));for(const y of[111.6,115.6])A('rai','','alu',T(r0,r1,y-1,y+1,(y2,z)=>Mx(abs(y2-y)-.55,abs(z-(r0+r1)/2)-(r1-r0)/2+.6),{o:1.1,ep:.6},.8))}
  if(s>0)A(F,'','dark',T(SL[1]+8,SL[1]+16,40,192,(y,z)=>Mx(abs(z-SL[1]-12)-1.4,SILL+1-y,RA+1-dA(y,z,ZR)),{o:-1,ep:0},2));
  // montant arrière et feu d'angle
  const Q='ar'+k,XR=83,Sr=(t,y)=>Sc(s)(t,y);A('fla','','car',tole(Sr,[0,1+(RC+6)/RC,fin?40:10],[SILL-1,YG+5,n(155,2.5)],([x,y])=>Mx(XR+G-abs(x),SILL-y,y-YG-3.4,y-196),{dir:dC}));
  for(const[m,g]of feux(B,s))A('feu','',m,g);
  // portes du coffre : tôlées, cadre de vitre embouti, bande basse grise
  const pr=[s*(XR+1),100,ZT+1.5],fAr=(x,y)=>smax(Mx(G-x,x-XR),Mx(41-y,y-195.6),4),bv=(x,y)=>rr(x,y,42,152,31,30,9),Sp=(x,y)=>{const e=-1.0*sm(-bv(x,y)/1.8+.5)-.7*sm(-rr(x,y,41,83,36,24,5)/1.8+.5);return[s*x,y,ZB(y)-e*.9]},di={dir:()=>[0,0,-1]},R=(x0,x1,y0,y1,f,op={},p=1.6)=>tole(Sp,[x0,x1,n(x1-x0,p)],[y0,y1,n(y1-y0,p)],([x,y])=>f(abs(x),y),{...di,...op});
  A(Q,'a'+k,'car',R(0,XR+1,40,197,(x,y)=>fAr(x,y)+(x>5?G:0),{},1.15),pr);A(Q,'a'+k,'tin',R(0,XR,42,195,(x,y)=>fAr(x,y)+2.4,{o:-4.6,ep:-3.2},5),pr);A(Q,'a'+k,'pch',R(0,XR,40,54,(x,y)=>Mx(fAr(x,y)+.5,y-52.4),{o:1.4,ep:2.2},1.2),pr);
  A('fla','','dark',R(4,XR+4,39,199,(x,y)=>Mx(abs(Mx(x-XR,41-y,y-195.6))-2.2,4.4-x),{o:-1.6,ep:0},3));if(s>0)A(Q,'a'+k,'dark',tole((x,y)=>[x,y,ZB(y)+1.5],[-2,2,2],[42,195,30],null,{dir:()=>[0,0,-1],ep:0}),pr);A('fla','','car',R(0,XR+5,194,201,(x,y)=>Mx(195.6+G-y,y-200.6),{},1.5));A('fla','','dark',R(0,XR+4,36,42,(x,y)=>Mx(y-41+G,37-y),{},2));
  for(const y of[62,155]){A(Q,'a'+k,'car',B.box(9,5.4,1.4,s*(XR-5.4),y,ZB(y)-.6,.5),pr);if(y>80)A('fla','','steel',B.cyl(1.15,6.6,'y',s*(XR+.6),y,ZB(y)-1.6));if(y>80)A('fla','','car',B.box(5,5.4,1.4,s*(XR+4),y,ZB(y)-.5,.5))}
  if(s<0){A(Q,'a'+k,'joi',R(2,14,98,116,(x,y)=>rr(x,y,8,106.4,4.4,7,1.3),{o:.8,ep:1.6},.7),pr);A(Q,'a'+k,'dark',B.box(2.4,9,1.4,s*9.2,106.6,ZT-1.2,.5),pr);A(Q,'a'+k,'joi',B.cyl(1.05,.9,'z',s*8,93,ZT-.4),pr)}
  else{A(Q,'a'+k,'joi',B.box(58,4.4,4.6,s*41,104.4,ZT-1.4,1.6),pr);A(Q,'a'+k,'dark',B.box(54,13,.7,s*41,93.6,ZT-.2,.4),pr);A(Q,'a'+k,'cer',B.box(52,11,.6,s*41,93.6,ZT-.7,.2),pr)}
  // angle de pare-chocs arrière
  A('pcr','','pch',tole(Sr,[-2.2,1+(RC+7)/RC,fin?46:14],[28,77,n(49,2)],(p,t,y)=>smax(Mx(29.6-y,y-75.4),Mx(-t-1.9,RA+3-dA(y,p[2],ZR)),3),{dir:dC,o:p=>2.2-.9*sm((p[1]-66)/9),ep:3}));
  // gouttière noire du toit
  A('pav','','joi',B.tube([.02,.25,.5,.75,1].map(t=>{const z=mix(zd(YG)-4,ZT+12,t);return[s*(X(YG,z)+.1),YG+.3,z]}),.55,fin?40:10))}
 // pare-chocs arrière
 A('pcr','','pch',B.box(166,9.4,9,0,34.6,ZT-1.6,2));A('pcr','','dark',B.box(120,.7,6,0,39.5,ZT-2,.2));
 // pavillon : bandeau au-dessus du pare-brise, toit nervuré, retombée arrière
 const zh=zd(YG)+.6;A('pav','','car',tole((h,v)=>{const a=1-2*v,g=Sg(a,1),b=sec(zh,v);b[0]=mix(b[0],b[0],1);const r=sec(zh-6,v),t=[0,1,2].map(i=>(b[i]-r[i])/6),c=[0,1,2].map(i=>b[i]+t[i]*(g[2]-b[2])*.62),k=1-h;return[0,1,2].map(i=>k*k*g[i]+2*k*h*c[i]+h*h*b[i])},[0,1,fin?10:4],[0,1,fin?90:30],null,{dir:p=>[p[0]*.4,60,30]}));
 A('pav','','car',tole((z,v)=>{const p=sec(z,v),a=p[0]/X(YG,0);if(z<22&&z>ZT+16&&abs(a)<.86&&H<230)p[1]+=.7*sm((22-z)/5)*sm((z-ZT-16)/5)*sm((Math.cos(a*31)-.35)*2.4);return p},[ZT+8,zh,fin?56:20],[0,1,fin?230:46],null,{dir:p=>[p[0]*.2,60,0]}));
 A('pav','','car',tole((h,v)=>{const b=sec(ZT+8,v),e=mix(b[0],b[0]*.945,h),y=mix(b[1],Mx(YG+2,Mn(199,b[1]-3)),h*h),z=ZT+8-(ZT+8-ZB(199)+.1)*Math.sin(h*PI/2);return[e,y,z]},[0,1,fin?14:4],[0,1,fin?90:30],null,{dir:p=>[p[0]*.2,20,-60]}));
 // pare-brise : vitre galbée, joint noir, auvent, balais
 const dg={dir:()=>[0,.5,1]},eg=(p,a,t)=>{const y=p[1];return smax((abs(a)-1)*gx(y),Mx(yB(a)-y,y-yT(a)),6)};
 A('pb','','glass',tole(Sg,[-1,1,fin?40:16],[0,1,fin?24:10],(p,a,t)=>eg(p,a,t)+2,{...dg,o:-.2,ep:0}));A('pb','','joi',tole(Sg,[-1.01,1.01,fin?150:40],[-.01,1.01,fin?74:20],(p,a,t)=>Mx(eg(p,a,t)-.6,-eg(p,a,t)-3.2),{...dg,o:.3,ep:1}));
 A('pb','','joi',tole((a,h)=>{const g=Sg(a,0),u=a*.5,e=Sf(a*.8,123.3);return[mix(g[0],e[0],h),mix(g[1]-.2,e[1]-.5,h)-1.5*Math.sin(h*PI),mix(g[2]+.4,e[2],h)]},[-1,1,40],[0,1,8],null,{dir:()=>[0,1,.2]}));
 for(const b of balais())for(const[m,g]of b.g(B))A('ess','',m,g);
 return o}
const Fr2=s=>(u,y)=>Sf(s*u,y);
return{emp,L,H,ZF,ZR,ZN,ZT,WR,WX,RA,SILL,YG,DZ,SL,X,base,roof,hood,pil,nose,DN,sec,arch,side,peau,optique,feux,balais,sm,cl,mix}};
