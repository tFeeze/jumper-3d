// Le fourgon : choix de version (longueur, toit, boîte, pompe, catalyseur) et formes de caisse communes à tous les onglets.
// 1 unité = 1 cm ; x+ = gauche du véhicule, y+ = haut, z+ = avant ; sol à y = 0 ; essieu avant à z = 120.
// Longueur, empattement, largeur et hauteur : fiches constructeur recopiées par Autogidas. Le reste du dessin est approché à l'œil.
window.VAN={lon:'court',toit:'bas',boite:'me',pompe:'bosch',cata:'sans',
OPT:{lon:['Longueur',{court:'Court, 4,66 m',moyen:'Moyen, 5,01 m',long:'Long, 5,51 m'}],toit:['Toit',{bas:'Bas, 2,13 m',haut:'Haut, 2,47 m'}],boite:['Boîte',{me:'ME5TU',mg:'MG5TU'}],pompe:['Pompe',{bosch:'Bosch',lucas:'Lucas'}],cata:['Catalyseur',{sans:'Sans',avec:'Avec'}]},
is(v){return this[{me:'boite',mg:'boite',bosch:'pompe',lucas:'pompe',sans:'cata',avec:'cata'}[v]]==v},n:0,
set(k,v){if(this[k]==v)return;this[k]=v;if(k=='lon'||k=='toit')this.n++;try{localStorage.jumperVersion=JSON.stringify({v:2,lon:this.lon,toit:this.toit,boite:this.boite,pompe:this.pompe,cata:this.cata})}catch(e){}dispatchEvent(new Event('van'))}};
try{const q=JSON.parse(localStorage.jumperVersion||'{}');if(q.v!=2){delete q.lon;delete q.toit}// avant les photos, longueur et toit étaient inconnus
for(const k in VAN.OPT)if(VAN.OPT[k][1][q[k]])VAN[k]=q[k]}catch(e){}
window.FORME=()=>{
const emp={court:285,moyen:320,long:370}[VAN.lon],L={court:465.5,moyen:500.5,long:550.5}[VAN.lon],H=VAN.toit=='haut'?247:213;
const PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=t=>{t=cl(t);return t*t*(3-2*t)},mix=(a,b,t)=>a+(b-a)*t;
const ZF=120,ZR=ZF-emp,ZN=206,ZT=ZN-L,WR=32.7,WX=85,RA=38,SILL=39,YG=193;
const DN=y=>56-Math.max(0,y-64)*.2,se=t=>Math.pow(Math.max(0,1-t**4),1/4);
// demi-largeur de la caisse à la hauteur y et à la position z
const base=y=>99.9-(y<62?(62-y)**2*.0075:0)-(y>108?Math.pow((y-108)/85,1.7)*6.2:0);
const X=(y,z)=>{let q=base(y);if(z>150)q*=se(cl((z-150)/DN(y)));const r=ZT+12-z;if(r>0)q-=5*(r/12)**2.2;return q};
const arch=z=>{for(const c of[ZF,ZR]){const d=Math.abs(z-c);if(d<RA)return Math.max(SILL,WR+Math.sqrt(RA*RA-d*d))}return SILL};
const hood=z=>94+Math.pow(cl((202-z)/76),.82)*28,ZH=126,pil=z=>122+(ZH-z)/64*74;// ligne du capot, montant de pare-brise
const roof=z=>199+(H-199)*Math.sin(cl((63-z)/(H>230?95:62))*PI/2)-(z<ZT+16?((ZT+16-z)/16)**2.4*4:0);
const nose=(a,y,o=0)=>{const t=a*PI/180,s=Math.sin(t),b=base(y)+o,d=DN(y)+o;return[b*Math.sign(s)*Math.abs(s)**.5,y,150+d*Math.abs(Math.cos(t))**.5]};
// côté : grille entre deux lignes, r = creux d'emboutissage
const side=(B,s,z0,z1,lo,hi,n=30,m=14,off=0,r)=>B.grid((u,v)=>{const z=mix(z0,z1,u),y=mix(typeof lo=='function'?lo(z):lo,typeof hi=='function'?hi(z):hi,v);return[s*(X(y,z)-off-(r?r(y,z):0)),y,z]},n,m);
const bay=(y,z,a,b,y0=112,y1=186)=>{const k=(d,w=3)=>sm(d/w);return 1.1*k(z-a)*k(b-z)*k(y-y0)*k(y1-y)};
const DZ=[-17,95],SL=[-24,-129];// porte avant ; porte coulissante
const sec=(z,t)=>{const h=roof(z)-YG,g=X(YG,z),c=Math.cos(t*PI),q=Math.sin(t*PI);return[g*Math.sign(c)*Math.abs(c)**.5,YG+h*Math.abs(q)**.5,z]};
// panneaux extérieurs : [pièce, repère, matière, forme, pivot]
function peau(B){const o=[],A=(...a)=>o.push(a);
 // capot, bandeau de face avant, ailes
 A('cap','cap','car',B.grid((u,v)=>{const a=v*2-1,z0=mix(150+DN(94)*se(.935),ZH,u),z1=mix(150+DN(94)-1,ZH+7,u),z=z0+(z1-z0)*(1-Math.abs(a)**3.6),w=X(hood(z0),z0)-.5;return[a*w,hood(z)+1.6*(1-a*a)-(1-u)**8*1.5,z]},26,44),[0,122,128]);
 A('fac','','car',B.grid((u,v)=>nose(mix(-61,61,v),mix(64,71.5,u)),4,60));A('fac','','car',B.grid((u,v)=>nose(mix(-61,61,v),mix(91,93.6,u)),2,60));
 for(const s of[1,-1]){const k=s>0?'g':'d';
  A('ail','','car',side(B,s,DZ[1]+.7,150+DN(90)*se(.935),z=>z>157?64:arch(z),z=>Math.min(hood(z)-.5,121),110,16));
  // montant de pare-brise et petit triangle vitré
  A('mon','','car',B.grid((u,v)=>{const y=mix(121,195,u),z=ZH-(y-122)/74*64,x=X(y,z);return[s*mix(x,x-8.5,v),y+v*1.5,z+v*3.4]},24,5));
  A('mon','','car',side(B,s,DZ[1]+.7,ZH,z=>Math.min(121,hood(z)),z=>pil(z),30,8));
  A('mon','','car',side(B,s,63,DZ[1]+.8,z=>Math.min(pil(z)-7.5,186.4),z=>Math.min(195,pil(z)),12,4));
  A('mon','','car',side(B,s,DZ[0]-6.4,63,187,YG+.2,30,3));A('mon','','car',side(B,s,DZ[0]-6.4,DZ[0]-.6,SILL,187,2,20));
  // porte avant : bas, cadre, vitre
  const pv=[s*97,100,DZ[1]-1],kp='p'+k,P='po'+k,top=z=>Math.min(186,pil(z)-8.5),low=z=>Math.max(SILL+4,arch(z)+1.4);
  A(P,kp,'car',side(B,s,DZ[0],DZ[1],low,117,44,18),pv);A(P,kp,'dark',side(B,s,DZ[0],DZ[0]+7,117,186,3,12),pv);A(P,kp,'dark',side(B,s,DZ[1]-7,DZ[1],117,top,3,10),pv);A(P,kp,'dark',side(B,s,DZ[0]+7,DZ[1]-7,z=>top(z)-6,top,24,3),pv);A(P,kp,'dark',side(B,s,63,68,117,z=>top(z)-5,2,10,-.25),pv);
  A('vit',kp,'glass',side(B,s,DZ[0]+7,DZ[1]-7,117,z=>top(z)-6,16,10,1.2),pv);
  A(P,kp,'tin',side(B,s,DZ[0]+1,DZ[1]-1,z=>low(z)+2,116,30,8,7),pv);A(P,kp,'dark',B.box(1.4,3,15,s*(X(108,0)+.6),108,DZ[0]+13,.6),pv);
  A('ret',kp,'dark',B.box(12,22,7,s*113,133,81,2.4),pv);A('ret',kp,'chr',B.box(10,19,.5,s*113,133,77.2,.2),pv);for(const y of[126,137])A('ret',kp,'rub',B.tube([[s*95,y,80],[s*102,y,80],[s*108,y,80.6]],2.1,12),pv);A('ret',kp,'dark',side(B,s,71,90,119,z=>Math.min(143,top(z)-6),8,8,-.5),pv);
  // sigle « 2.5 D » en relief, dans le sens de lecture de chaque côté
  {const at=(h,y)=>{const z=s>0?84-h:70+h;return[s*(X(y,z)+.35),y,z]},L=[[[0,95],[.6,96],[2,96],[2.6,95],[2.2,93.8],[0,92],[2.8,92]],[[3.8,92.1],[4.1,92.1]],[[7.6,96],[5.4,96],[5.2,94.2],[7,94.3],[7.8,93.2],[7,92],[5.1,92.1]],[[10.6,92],[10.6,96],[12.4,96],[13.6,95],[13.6,93],[12.4,92],[10.6,92]]];for(const l of L)A(P,kp,'steel',B.tube(l.map(q=>at(...q)),.3,24),pv)}
  A('rep','','amb',side(B,s,98.8,102.6,106.5,110.5,3,3,-.7));
  if(s>0){const n=60,q=[];for(let i=0;i<=n;i++){const a=i/n*2*PI,c=Math.cos(a),d=Math.sin(a),z=121+11.5*Math.sign(c)*Math.abs(c)**.45,y=93+11*Math.sign(d)*Math.abs(d)**.45;q.push([X(y,z)+.05,y,z])}A('tpa','','dark',B.tube(q,.28,160))}
  // seuil de porte, baguettes
  A('bas','','car',side(B,s,DZ[0]-6,81.5,SILL-3,SILL+3.6,20,3,.8));
  // flancs
  const zb=ZT+3,a0=DZ[0]-6.4,R=(y,z)=>{const n=VAN.lon=='long'?3:2,e=(a0-8-(zb+16))/n;let q=0;for(let i=0;i<n;i++)q+=bay(y,z,zb+16+e*i+3,zb+16+e*(i+1)-3);return q},F='fl'+k;
  if(s>0)A(F,'','car',side(B,s,a0,zb,arch,YG+.2,170,44,0,R));
  else{A(F,'','car',side(B,s,SL[1]-.7,zb,arch,YG+.2,120,44,0,(y,z)=>bay(y,z,zb+14,SL[1]-10)));A(F,'','car',side(B,s,a0,SL[1]-.8,187.6,YG+.2,20,3));A(F,'','car',side(B,s,a0,SL[1]-.8,SILL-3,SILL+3.6,20,3,.8));
   A('cou','co','car',side(B,s,SL[0],SL[1],low,187,46,40,0,(y,z)=>bay(y,z,SL[1]+9,SL[0]-9)));A('cou','co','tin',side(B,s,SL[0]-3,SL[1]+3,z=>low(z)+2,184,30,20,5.5));A('cou','co','dark',B.box(1.6,3.2,16,s*(X(104,-35)+.6),104,SL[0]-12,.6));
   A('rai','','steel',B.box(1.4,2.6,Math.max(60,SL[1]-ZT-34),s*(X(98,-160)+.4),98,(SL[1]-6+ZT+22)/2,.5))}
  for(const[z0,z1,kk]of s>0?[[DZ[0],DZ[1],kp],[a0,ZR+RA+3,''],[ZR-RA-3,zb+7,'']]:[[DZ[0],DZ[1],kp],[SL[0],SL[1],'co'],[ZR-RA-3,zb+7,'']])A('bag',kk,'car',B.grid((u,v)=>{const z=mix(z0,z1,u),y=mix(66,78,v);return[s*(X(y,z)+1.3*Math.sin(v*PI)**.4),y,z]},14,6),kk==kp?pv:undefined);
  // phares et clignotants
  const g=(a,b,y0,y1,o)=>B.grid((u,v)=>nose(s*mix(a,b,v),mix(y0,y1,u),o),8,16);A('pha','','lamp',g(21.5,47,72.6,90.4,.4));A('pha','','amb',g(47.8,60.4,72.6,90.4,.4));A('pha','','dark',g(20.6,61,71.5,91,-.8));A('pha','','chr',B.cyl(7,2,'z',s*74,81.5,nose(34,81)[2]-4));
  A('pha','','dark',B.cyl(5.6,1.4,'z',s*68,46,nose(32,46,3)[2]+.2));A('pha','','lamp',B.cyl(4.8,.7,'z',s*68,46,nose(32,46,3)[2]+1));
  // feux arrière
  A('feu','','red',B.grid((u,v)=>{const y=mix(78,112,u),t=v*PI/2;return[s*(X(y,ZT+9)-5+5.3*Math.cos(t)),y,ZT+6-5.4*Math.sin(t)]},10,8));A('feu','','amb',B.grid((u,v)=>{const y=mix(112.6,121,u),t=v*PI/2;return[s*(X(y,ZT+9)-5+5.3*Math.cos(t)),y,ZT+6-5.4*Math.sin(t)]},4,8));
  // portes arrière
  const pr=[s*88,100,ZT+2],Q='ar'+k,yt=roof(ZT+8)-13,w=y=>Math.min(87.5,base(y)-9.5-(y>YG?(y-YG)*.55:0));
  A(Q,'a'+k,'car',B.grid((u,v)=>{const y=mix(52,yt,u),x=mix(.4,w(y),v),q=1-.0*u;return[s*x,y,ZT+.8+Math.pow(x/90,3)*2+(y>150?(y-150)**2*.0006:0)+(x>10&&x<78?.9*sm((x-10)/3)*sm((78-x)/3)*sm((y-60)/3)*sm((104-y)/3)+.9*sm((x-10)/3)*sm((78-x)/3)*sm((y-112)/3)*sm((yt-10-y)/3):0)]},60,34),pr);
  A(Q,'a'+k,'tin',B.grid((u,v)=>{const y=mix(54,yt-2,u);return[s*mix(3,w(y)-2,v),y,ZT+6]},4,4),pr);if(s<0)A(Q,'a'+k,'dark',B.box(12,4,1.6,s*8,106,ZT-.2,.6),pr);
  for(const y of[66,110,yt-14])A(Q,'a'+k,'steel',B.cyl(1.2,7,'y',s*89.5,y,ZT+1.6),pr);
  A('fla','','car',B.grid((u,v)=>{const y=mix(50,yt+.8,u);return[s*mix(w(Math.min(y,yt))+.8,X(y,ZT+3),v),y,ZT+2+v*1]},30,4))}
 // pavillon, avec sa fermeture arrière
 A('pav','','car',B.grid((u,v)=>{const z=mix(63,ZT+3,u<.35?u/.35*.22:.22+(u-.35)/.65*.78),p=sec(z,v),a=p[0]/X(YG,z);const rib=z<30&&z>ZT+18&&Math.abs(a)<.82&&H<230?.5*Math.max(0,Math.sin(a*14)):0;return[p[0],p[1]+rib,z-(1-u)**6*4*a*a]},70,72));
 A('pav','','car',B.grid((u,v)=>{const p=sec(ZT+3,v),yt=roof(ZT+8)-12.2;return[mix(p[0],p[0]*.93,u),mix(p[1],Math.min(p[1],yt),u),ZT+3-u*1.4]},3,72));
 A('pav','','dark',B.grid((u,v)=>[mix(-16,16,v),yhigh(u),ZT+.7-.4*Math.sin(u*PI)],2,8));
 // pare-brise
 A('pb','','glass',B.grid((u,v)=>{const a=v*2-1,y0=123.4+1.4*(1-a*a),y1=YG+(roof(63)-YG)*(1-a**4)**.25+.2,y=mix(y0,y1,u),zc=ZH-(y-122)/74*64,xw=X(Math.min(y,195),Math.max(62,zc))-8.4;return[a*xw,y,zc+3.4+7*(1-Math.abs(a)**2.4)]},22,36));
 A('pb','','dark',B.grid((u,v)=>{const a=v*2-1;return[a*91,hood(ZH+7)+1-u*1+1.5*(1-a*a),ZH+3+u*5+7*(1-Math.abs(a)**2.4)-u*2]},2,30));
 for(const[x,a]of[[70,.18],[25,.14]]){A('ess','','dark',B.tube([[x,125,ZH+11],[x-18,130,ZH+6.5],[x-42,137.5,ZH-.5]],.55,18))}
 // calandre et pare-chocs
 A('fac','','dark',B.grid((u,v)=>nose(mix(-20.6,20.6,v),mix(71.5,91,u),-1.6),4,40));for(let i=0;i<4;i++)A('fac','','plast',B.grid((u,v)=>{const p=nose(mix(-20.4,20.4,v),74.5+i*4.6+u*2.2,.2);return p},2,40));
 for(const y of[78.4,84])A('fac','','chr',B.tube([[-9,y-2.6,nose(0,y)[2]+.4],[0,y+2.8,nose(0,y)[2]+1.2],[9,y-2.6,nose(0,y)[2]+.4]],1,20));
 A('pca','','plast',B.grid((u,v)=>{const t=u*PI;return nose(mix(-86,86,v),mix(27,65,u),3*Math.sin(t)**.45-(u<.2?(.2-u)*18:0))},14,80));A('pca','','dark',B.grid((u,v)=>nose(mix(-15,15,v),mix(33,42,u),2.9),2,24));A('pca','','cer',B.box(52,11,.6,0,54,nose(0,54,3.4)[2]+.3,.2));
 A('pcr','','plast',B.box(170,9,9,0,45,ZT-1.5,2.4));for(const s of[1,-1])A('pcr','','plast',B.box(16,16,12,s*88,47,ZT+3,3));A('pcr','','cer',B.box(52,11,.6,-40,62,ZT-.3,.2),undefined);
 function yhigh(u){return roof(ZT+8)-11+u*4}
 return o}
return{emp,L,H,ZF,ZR,ZN,ZT,WR,WX,RA,SILL,YG,DZ,SL,X,base,roof,hood,pil,nose,DN,sec,arch,side,peau,sm,cl,mix}};
