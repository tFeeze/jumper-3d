// Rendu réaliste : studio, matières, pièces de détail. Longueurs en cm. x = axe du vilebrequin, y = haut, z = avant.
// O : L = demi-étendue des ombres, c = centre, d = direction de la lumière, ry = orientation du studio, nf = échelle du grain, lin = couleurs déjà linéaires, sol = hauteur du sol
window.REEL=function(T,ren,sc,O={}){
REEL.boot(T);
const PI=Math.PI,v3=(x,y,z)=>new T.Vector3(x,y,z),cl=x=>Math.min(1,Math.max(0,x));
// --- studio : panneaux lumineux qui se reflètent dans le métal
function studio(){const s=new T.Scene(),bx=(w,h,d,c,x,y,z,k=1)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 s.add(new T.Mesh(new T.BoxGeometry(40,24,40),new T.MeshBasicMaterial({color:new T.Color(.055,.045,.04),side:T.BackSide})));
 bx(14,7,.1,0xfff3e4,-3,11,6,6.5);bx(3,14,.1,0xdfeaff,-17,3,5,5.5);bx(3,14,.1,0xffc48c,14,4,-13,5);bx(12,4,.1,0xfff0e2,8,1,18,1.7);bx(2,12,.1,0xffffff,3,5,17,2.6);bx(9,6,.1,0xd9e4ff,-10,7,-16,2.6);bx(30,30,.1,0x4a3526,0,-11,0,.5);
 s.rotation.y=O.ry||0;const p=new T.PMREMGenerator(ren.real||ren),t=p.fromScene(s,.02).texture;p.dispose();return t}
ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.14;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
{const E=REEL.env=REEL.env||{},k=O.ry||0;sc.environment=E[k]=E[k]||studio()}
const dir=v3(...(O.d||[-38,80,62])).normalize(),sun=new T.DirectionalLight(0xfff2e2,O.d?1.45:1.9);sun.castShadow=true;{const n=matchMedia('(pointer:coarse)').matches?1024:2048;sun.shadow.mapSize.set(n,n)}sun.shadow.bias=-.0006;sun.shadow.radius=3;
// cadre l'ombre sur la zone regardée
function focus(c,L){const k=L/62,s=sun.shadow.camera;sun.position.set(...c).addScaledVector(dir,108*k);sun.target.position.set(...c);s.left=s.bottom=-L;s.right=s.top=L;s.near=5*k;s.far=260*k;s.updateProjectionMatrix();sun.shadow.normalBias=.12*Math.min(4,k)}
focus(O.c||[0,12,0],O.L||62);sc.add(sun,sun.target);
{const r=new T.DirectionalLight(0xffb27a,.9);r.position.set(...(O.d?[-O.d[0],O.d[1]*.5,-O.d[2]]:[70,40,-60]));sc.add(r);sc.add(new T.HemisphereLight(0xdfe6f2,0x4a382c,O.d?.42:.28))}
let ground=null;if(O.sol!=null){ground=new T.Mesh(new T.PlaneGeometry(2000,2000).rotateX(-PI/2),new T.ShadowMaterial({opacity:.42}));ground.position.y=O.sol;ground.receiveShadow=true;ground.material.depthWrite=false;sc.add(ground)}
// --- matières : [couleur linéaire, métal, rugosité, variation, rouille, grain, finesse du grain, saleté]
const K={iron:[[.115,.118,.122],.35,.56,.22,.05,.75,3.2,.5],alu:[[.50,.50,.49],.88,.43,.10,0,.55,4,.4],alup:[[.64,.64,.63],1,.27,.06,0,.08,5,.22],
steel:[[.50,.49,.47],1,.27,.08,.03,.05,5,.3],forge:[[.40,.395,.385],1,.34,.10,.02,.18,4,.35],hot:[[.36,.24,.15],1,.36,.22,.05,.1,4,.4],bolt:[[.56,.50,.36],1,.32,.08,.05,.05,5,.35],
cover:[[.018,.018,.02],.1,.34,.1,0,.22,5,0],sump:[[.021,.021,.022],.1,.42,.15,.08,.3,4,.1],plast:[[.026,.026,.029],0,.5,.08,0,.3,6,.1],rub:[[.020,.019,.018],0,.72,.1,0,.2,5,.1],
exh:[[.13,.085,.06],.45,.68,.3,.55,.9,3,.5],filt:[[.50,.48,.43],0,.32,.03,0,.04,4,.3],bak:[[.034,.02,.015],0,.27,.1,0,.03,4,.1],cer:[[.80,.78,.72],0,.18,.03,0,0,4,.2],brass:[[.60,.42,.17],1,.32,.08,0,.05,5,.35],gask:[[.045,.043,.042],.2,.7,.2,0,.3,4,.1],gris:[[.17,.165,.16],0,.6,.05,0,.1,5,.1],
tyre:[[.022,.021,.020],0,.78,.12,0,.25,5,.2],silv:[[.40,.40,.39],.55,.38,.06,0,.06,5,.45],chr:[[.62,.62,.61],1,.13,.03,0,0,5,.12],rotor:[[.44,.43,.415],1,.33,.06,.02,.06,5,.25],lin:[[.075,.058,.048],0,.86,.25,0,.5,4,.1],
pnt:[[.050,.050,.053],.15,.42,.14,.10,.2,4,.3],chas:[[.072,.066,.060],.1,.62,.18,.14,.35,3.5,.45],line:[[.34,.35,.27],.9,.36,.08,.03,.05,5,.3],
car:[[.56,.56,.55],0,.34,.012,0,0,4,.03],pch:[[.062,.067,.074],0,.62,.05,0,.3,7,.08],joi:[[.012,.012,.013],0,.55,.05,0,.15,7,.05],clig:[[.36,.37,.38],.55,.2,.02,0,0,4,.03],verre:[[.60,.66,.70],.1,.07,0,0,0,4,0],opt:[[.27,.29,.31],.75,.13,.02,0,0,4,.03],tin:[[.60,.60,.58],0,.5,.08,0,.05,4,.25],road:[[.060,.055,.050],0,.85,.15,0,.6,4,.2],under:[[.115,.100,.088],.05,.66,.16,.06,.3,3.5,.45],cloth:[[.13,.145,.17],0,.93,.09,0,.5,7,.15],fab:[[.045,.05,.06],0,.95,.14,0,.6,7,.1],glass:[[.055,.075,.075],0,.05,0,0,0,4,0],lamp:[[.72,.74,.75],.35,.14,0,0,0,4,0],red:[[.42,.022,.012],0,.16,.03,0,0,4,0],amb:[[.62,.20,.02],0,.18,.03,0,0,4,0],fbl:[[.04,.20,.42],0,.22,.05,0,0,4,.2],fcl:[[.62,.66,.68],0,.2,.05,0,0,4,.2],fja:[[.62,.45,.05],0,.24,.05,0,0,4,.2],fbe:[[.55,.33,.18],0,.24,.05,0,0,4,.2],jau:[[.36,.17,.05],0,.3,.1,0,.12,4,.25],pot:[[.56,.58,.36],0,.26,.05,0,0,4,.2],fre:[[.62,.40,.12],0,.22,.05,0,0,4,.2],brow:[[.23,.11,.045],0,.6,.08,0,.2,5,.1],vinyl:[[.02,.02,.021],0,.66,.05,0,.28,9,.12],leat:[[.022,.021,.020],0,.52,.08,0,.3,7,.12],plaid:[[.10,.095,.09],0,.95,.2,0,.6,7,.1],carp:[[.05,.042,.036],0,.98,.3,0,1,6,.25],dark:[[.018,.018,.019],0,.62,.07,0,.35,7,.12],ebl:[[.05,.16,.30],.1,.4,.05,0,.05,4,.1],foam:[[.45,.37,.20],0,.95,.15,0,.5,6,.2],ok:[[.12,.45,.14],0,.4,0,0,0,4,0],sky:[[.56,.54,.49],0,.8,.05,0,.2,7,.15],bleu:[[.05,.28,.66],0,.22,.02,0,0,4,.05]};
for(const k in REEL.tint)if(K[k])K[k][0]=REEL.tint[k];
const NF=(O.nf||1).toFixed(3);
const g2=!!REEL.noise,hook=s=>'uniform vec4 uP;uniform vec3 uQ;varying vec3 vOP;'+(g2?'precision highp sampler3D;uniform sampler3D uN;':'')+
'float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}'+
'float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}'+
(g2?'float nt(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture(uN,(i+f+.5)/64.).r;}float fb(vec3 p){return nt(p)*.5+nt(p*2.1+3.1)*.3+nt(p*4.3+9.7)*.2;}\n':'float fb(vec3 p){return ns(p)*.5+ns(p*2.1+3.1)*.3+ns(p*4.3+9.7)*.2;}\n')+s;
function dress(m,k,p){const a=K[k];m.userData.k=k;m.userData.p=p;m.userData.rep={c:O.lin?m.color.clone():m.color.clone().convertSRGBToLinear(),m:m.metalness,r:m.roughness};
 if(!a){m.color.copy(m.userData.rep.c);return m}
 const u=m.userData.u={uP:{value:new T.Vector4(a[3],a[4],a[5]*.05,a[6])},uQ:{value:new T.Vector3(1,a[7],0)}};
 m.onBeforeCompile=sh=>{sh.uniforms.uP=u.uP;sh.uniforms.uQ=u.uQ;if(g2)sh.uniforms.uN={value:REEL.noise};
  sh.vertexShader='varying vec3 vOP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position*'+NF+';');
  sh.fragmentShader=hook(sh.fragmentShader)
  .replace('#include <color_fragment>','#include <color_fragment>\nfloat n1=fb(vOP*.33+uQ.z),n2=fb(vOP*1.05+17.+uQ.z);float ru=uP.y>0.?uQ.x*smoothstep(.80-uP.y*.55,.90-uP.y*.42,n2):0.;diffuseColor.rgb*=1.+uQ.x*uP.x*(n1-.5)*2.;diffuseColor.rgb*=1.-uQ.x*uQ.y*.5*smoothstep(.40,.85,fb(vOP*.62+41.))*(.55+.9*n2);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.06,.022,.010),vec3(.20,.075,.028),n1),ru);')
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+uQ.x*((n2-.5)*.24+uQ.y*.16*smoothstep(.40,.85,n1)),.06,1.);roughnessFactor=mix(roughnessFactor,.9,ru);')
  .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=1.-ru*.9;')
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{float fw=length(fwidth(vOP))*uP.w,ff=uQ.x*(1.-smoothstep(.35,1.1,fw));if(uP.z>0.&&ff>0.){float hh=(ns(vOP*uP.w)+.5*ns(vOP*uP.w*2.1))*uP.z*ff;vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),kA=cross(sy,normal),kB=cross(normal,sx);float dt=dot(sx,kA);vec3 gr=sign(dt)*(dFdx(hh)*kA+dFdy(hh)*kB);normal=normalize(abs(dt)*normal-gr);}}')};
 return m}
function re(m,k){const a=K[k];m.userData.k=k;m.userData.u.uP.value.set(a[3],a[4],a[5]*.05,a[6]);m.userData.u.uQ.value.y=a[7]}
function look(mats,real){for(const k in mats){const m=mats[k],u=m.userData,a=K[u.k];if(!a)continue;const pl=u.det?.55:1;if(m.isMeshPhysicalMaterial){m.clearcoat=real?1:0;m.needsUpdate=true}if(real){m.color.setRGB(...(REEL.tint[u.k]||a[0]));m.metalness=a[1];m.roughness=a[2]}else{m.color.copy(u.rep.c).multiplyScalar(u.det?.8:1);m.metalness=.2;m.roughness=.5}u.u.uQ.value.x=real?1:0}}
// --- normales : arêtes vives gardées, surfaces courbes lissées
function crease(g,ang=36){const type=g.type;if(g.index)g=g.toNonIndexed();const P=g.attributes.position.array,n=P.length/3,F=new Float32Array(P.length),L=new Float32Array(n),N=new Float32Array(P.length),M=new Map(),c=Math.cos(ang*PI/180);
 for(let i=0;i<n;i+=3){const a=i*3,ux=P[a+3]-P[a],uy=P[a+4]-P[a+1],uz=P[a+5]-P[a+2],wx=P[a+6]-P[a],wy=P[a+7]-P[a+1],wz=P[a+8]-P[a+2],x=uy*wz-uz*wy,y=uz*wx-ux*wz,z=ux*wy-uy*wx,l=Math.hypot(x,y,z);for(let j=0;j<3;j++){const b=a+j*3;F[b]=x;F[b+1]=y;F[b+2]=z;L[i+j]=l;if(l<1e-9)continue;const k=((Math.round(P[b]*100)+32768)*65536+Math.round(P[b+1]*100)+32768)*65536+Math.round(P[b+2]*100)+32768;const q=M.get(k);q?q.push(i+j):M.set(k,[i+j])}}
 for(const q of M.values())for(const i of q){let x=0,y=0,z=0;for(const j of q){const d=(F[i*3]*F[j*3]+F[i*3+1]*F[j*3+1]+F[i*3+2]*F[j*3+2])/(L[i]*L[j]);if(d>c){x+=F[j*3];y+=F[j*3+1];z+=F[j*3+2]}}const l=Math.hypot(x,y,z)||1;N[i*3]=x/l;N[i*3+1]=y/l;N[i*3+2]=z/l}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.BufferAttribute(P,3));o.setAttribute('normal',new T.BufferAttribute(N,3));o.userData.ok=1;return o}
// --- formes
const Y=v3(0,1,0),mv=(g,x,y,z,d)=>{const m=new T.Matrix4();if(d)m.makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(Y,v3(...d).normalize()));m.setPosition(x,y,z);return g.applyMatrix4(m)};
const lat=(p,n=56)=>new T.LatheGeometry(p.map(a=>new T.Vector2(Math.max(0,a[0]),a[1])),n);
function rb(w,h,d,b){b=b==null?Math.min(.28,Math.min(w,h,d)*.22):b;const W=w/2-b,H=h/2-b,r=Math.min(b,W,H),s=new T.Shape();s.moveTo(-W+r,-H);s.lineTo(W-r,-H);s.quadraticCurveTo(W,-H,W,-H+r);s.lineTo(W,H-r);s.quadraticCurveTo(W,H,W-r,H);s.lineTo(-W+r,H);s.quadraticCurveTo(-W,H,-W,H-r);s.lineTo(-W,-H+r);s.quadraticCurveTo(-W,-H,-W+r,-H);const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:3});g.translate(0,0,-d/2+b);return g}
function loft(S){const n=S[0].length,p=[],ix=[];S.forEach(s=>s.forEach(a=>p.push(...a)));for(let j=0;j<S.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n;ix.push(a,b,b+n,a,b+n,a+n)}[0,S.length-1].forEach(j=>{for(let i=1;i<n-1;i++)ix.push(j*n,j*n+i,j*n+i+1)});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);return g}
function rr(y,hx,z0,z1,r,n=8){const p=[];[[hx-r,z1-r,0],[-hx+r,z1-r,90],[-hx+r,z0+r,180],[hx-r,z0+r,270]].forEach(([cx,cz,s])=>{for(let i=0;i<=n;i++){const t=(s+90*i/n)*PI/180;p.push([cx+r*Math.cos(t),y,cz+r*Math.sin(t)])}});return p}
const cy=(r,h,n=40)=>{const b=Math.min(.09,h*.2,r*.3);return lat([[0,-h/2],[r-b,-h/2],[r,-h/2+b],[r,h/2-b],[r-b,h/2],[0,h/2]],n)};
const wire=(pts,r,n=44)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>v3(...q)),false,'centripetal'),n,r,12);
// cylindre à arêtes adoucies, r en bas, r2 en haut
const cyl=(r,h,r2=r,n=48)=>{const b=Math.min(.12,h*.18,Math.min(r,r2)*.25);return lat([[0,-h/2],[r-b,-h/2],[r,-h/2+b],[r2,h/2-b],[r2-b,h/2],[0,h/2]],n)};
const smooth=g=>g.userData.ok||!g.attributes.position||/^(Tube|Sphere|Torus)/.test(g.type)?g:crease(g);
const merge=L=>{let n=0;L=L.map(g=>smooth(g)).map(g=>g.index?g.toNonIndexed():g);L.forEach(q=>n+=q.attributes.position.array.length);const P=new Float32Array(n),N=new Float32Array(n);n=0;L.forEach(q=>{P.set(q.attributes.position.array,n);N.set(q.attributes.normal.array,n);n+=q.attributes.position.array.length});const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(P,3));q.setAttribute('normal',new T.BufferAttribute(N,3));q.userData.ok=1;return q};
// roue en tôle 15 pouces, face visible vers +x ; w = demi-largeur du pneu, f = recul du voile. Diamètre calculé pour 195/70 R 15.
function wheel(w,f,sg,Ro=32.7){const X=[sg,0,0],Ri=19.05,h=Ro-Ri,R=(p,n=80)=>mv(lat(p,n),0,0,0,[1,0,0]),bl=[];for(let i=0;i<66;i++)[-1,1].forEach(k=>{for(const[q,l]of[[.72,.4],[.24,.34]]){const g=new T.BoxGeometry(w*l,.55,2.1);g.rotateY(k*.22);g.translate(k*w*q,Ro+.1,0);g.rotateX((i+(k>0?.5:0)+(q<.5?.3:0))*PI/33);bl.push(g)}});
 const pr=[[-.02,.70],[.05,.88],[.14,.95],[.3,1],[.5,1.01],[.72,.98],[.88,.92],[.97,.82],[1,.68]].map(a=>[Ri-.4+h*a[0]+.4*a[0],a[1]*w]),tyre=merge([R([...pr.map(a=>[a[0],-a[1]]),...pr.slice().reverse()]),...bl]);
 const s=new T.Shape(),ho=(d,r,t)=>{const q=new T.Path();q.absarc(d*Math.cos(t),d*Math.sin(t),r,0,2*PI);s.holes.push(q)};s.absarc(0,0,16.6,0,2*PI);ho(0,3.4,0);for(let i=0;i<10;i++)ho(13.4,1.7,i*PI/5);
 const d=new T.ExtrudeGeometry(s,{depth:.4,bevelEnabled:true,bevelSize:.25,bevelThickness:.25,bevelOffset:-.25,bevelSegments:3,curveSegments:44});d.translate(0,0,-.2);d.rotateY(PI/2);d.translate(f*sg,0,0);
 const rim=merge([R([[18.4,-w*.72],[19.6,-w*.82],[20.1,-w*.84],[20.1,-w*.79],[19,-w*.74],[18,-w*.6],[16.7,-w*.3],[16.6,w*.3],[17.6,w*.6],[19,w*.74],[20.1,w*.79],[20.1,w*.84],[19.6,w*.82],[18.4,w*.72]]),d,mv(lat([[8.2,0],[8.8,.9],[9.8,1.1],[10.8,.9],[11.4,0]],72),(f+.3)*sg,0,0,X)]);
 const nut=[];for(let i=0;i<5;i++){const t=.4+i*PI*.4,y=5.9*Math.sin(t),z=5.9*Math.cos(t);nut.push(mv(lat([[0,0],[1.3,0],[1.3,.4],[1,.7],[0,.7]],28),(f+.35)*sg,y,z,X),mv(lat([[0,0],[1,0],[1,1],[.8,1.2],[0,1.2]],6),(f+1)*sg,y,z,X))}
 return{tyre,rim,nut:merge(nut),cap:merge([mv(lat([[3.35,-.4],[3.35,.9],[3,1.4],[1.8,1.7],[0,1.75]],48),(f+.3)*sg,0,0,X)]),valve:merge([mv(cyl(.32,2.4),(f+1.2)*sg,-17,0,X)])}}
// --- pièces de détail, fusionnées par pièce et matière
function kit(){const B={};const put=(p,k,g,o={})=>{const id=[p,k,o.o||'',o.c==null?'':o.c,o.par?o.par.uuid:''].join('|');(B[id]=B[id]||{p,k,o,g:[]}).g.push(crease(g))};
 const bolt=(p,x,y,z,d,r=.6,o)=>{const D=v3(...d).normalize(),f=(h)=>[x+D.x*h,y+D.y*h,z+D.z*h];put(p,'steel',mv(cy(r*1.45,.16,24),...f(.08),d),o);put(p,'bolt',mv(lat([[0,-.35],[r*1.12,-.35],[r*1.12,.24],[r*.95,.35],[0,.35]],6),...f(.5),d),o)};
 const flush=(add,mats,G)=>{for(const id in B){const{p,k,o,g}=B[id];let n=0;g.forEach(q=>n+=q.attributes.position.array.length);const P=new Float32Array(n),N=new Float32Array(n);n=0;g.forEach(q=>{P.set(q.attributes.position.array,n);N.set(q.attributes.normal.array,n);n+=q.attributes.position.array.length});const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(P,3));q.setAttribute('normal',new T.BufferAttribute(N,3));q.userData.ok=1;
  const key=p+':'+k;if(!mats[key]){const c=mats[p]?mats[p].color:new T.Color(0x999999);mats[key]=new T.MeshStandardMaterial({color:c,side:T.DoubleSide});mats[key].userData.det=k}const m=add(p,q,0,0,0,o.par||G,mats[key]);m.userData.o=o.o||null;m.userData.c=o.c==null?null:o.c}};return{put,bolt,flush}}
return{re,focus,ground,cyl,smooth,merge,wheel,kit,K,dress,look,crease,rb,lat,loft,rr,mv}};

// Teintes choisies par l'utilisateur, partagées par tous les onglets (couleurs linéaires, approchées à l'œil : ce ne sont pas des références de peinture)
REEL.PAINT={blanc:['Blanc, comme le tien',[.56,.56,.55],[.46,.46,.45],0xf4f4f1],creme:['Blanc cassé',[.70,.64,.50],[.56,.51,.40],0xeee6d2],gris:['Gris clair',[.36,.37,.38],[.28,.29,.30],0xa8abae],bleu:['Bleu',[.018,.085,.26],[.016,.07,.2],0x2a5590],rouge:['Rouge',[.36,.022,.016],[.26,.02,.014],0xa52c26],vert:['Vert foncé',[.014,.085,.045],[.012,.065,.035],0x245c42],noir:['Noir',[.018,.018,.02],[.022,.022,.024],0x2a2a2d]};
REEL.sel=(()=>{const d={paint:'blanc'};try{const q=JSON.parse(localStorage.jumperTeinte||'{}');if(REEL.PAINT[q.paint])d.paint=q.paint}catch(e){}return d})();
REEL.tint={};REEL.apply=()=>{const p=REEL.PAINT[REEL.sel.paint];REEL.tint.car=p[1];REEL.tint.tin=p[2];try{localStorage.jumperTeinte=JSON.stringify(REEL.sel)}catch(e){}};REEL.apply();
// départ et arrivée doux ; les pièces d'une même étape partent l'une après l'autre
REEL.ez=t=>t<=0?0:t>=1?1:t<.5?4*t*t*t:1-(2-2*t)**3/2;
REEL.st=(t,list,p)=>{const n=list?list.length:1,i=Math.max(0,list?list.indexOf(p):0),d=n>1?.45*i/(n-1):0;return REEL.ez((t-d)/(1-(n>1?.45:0)))};
// zoom : il part de la destination si la caméra est encore en route, et reste entre deux bornes
REEL.zoom=(t,p,k,a,b)=>{const T=t.clone(),d=p.clone().sub(T);d.setLength(Math.min(b,Math.max(a,d.length()*k)));return[T,d.add(T)]};
// la caméra tourne autour du véhicule au lieu de la traverser
REEL.fly=(T,cam,oc)=>{let t0,p0,a,s0,s1,t=1,k0=0;return(cT,cP,dt)=>{const nw=performance.now();dt=Math.min(.5,(nw-k0)/1000);k0=nw;if(cT!==t0||cP!==p0){t0=cT;p0=cP;t=0;a=oc.target.clone();s0=new T.Spherical().setFromVector3(cam.position.clone().sub(a));s1=new T.Spherical().setFromVector3(cP.clone().sub(cT));let d=s1.theta-s0.theta;d-=Math.round(d/(2*Math.PI))*2*Math.PI;s1.theta=s0.theta+d;dt=.016}
 t=Math.min(1,t+dt/1.15);const e=REEL.ez(t),m=(x,y)=>x+(y-x)*e,lift=Math.sin(e*Math.PI)*Math.min(.12,Math.abs(s1.theta-s0.theta)*.06);oc.target.lerpVectors(a,cT,e);cam.position.setFromSpherical(new T.Spherical(Math.exp(m(Math.log(s0.radius),Math.log(s1.radius)))*(1+lift),m(s0.phi,s1.phi),m(s0.theta,s1.theta))).add(oc.target);return t<1}};
// Un seul contexte graphique pour toute la page. Il ne dessine que si la scène ou la caméra a bougé,
// baisse un peu la finesse quand l'image ralentit, et redessine net à l'arrêt.
REEL.boot=T=>{if(REEL.gl)return REEL.gl;const g=REEL.gl=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});g.outputEncoding=T.sRGBEncoding;g.toneMapping=T.ACESFilmicToneMapping;g.toneMappingExposure=1.14;g.shadowMap.enabled=true;g.shadowMap.type=T.PCFSoftShadowMap;g.shadowMap.autoUpdate=false;g.localClippingEnabled=true;
 if(g.capabilities.isWebGL2){const d=new Uint8Array(262144);let x=7;for(let i=0;i<d.length;i++){x=x*1103515245+12345&0x7fffffff;d[i]=x>>16&255}const n=REEL.noise=new T.DataTexture3D(d,64,64,64);n.format=T.RedFormat;n.type=T.UnsignedByteType;n.minFilter=n.magFilter=T.LinearFilter;n.wrapS=n.wrapT=n.wrapR=T.RepeatWrapping;n.unpackAlignment=1;n.needsUpdate=true}return g};
REEL.stats={drawn:0,asked:0,shadows:0};
REEL.view=(T,host)=>{const g=REEL.boot(T),el=document.createElement('div'),full=Math.min(devicePixelRatio||1,2);el.className='cv';let w=0,h=0,q=Math.min(full,1.5),pr=0,hs=0,hm=0,hc=0,last=0,ema=0,cool=0,idle=0,force=1,odd=0;
 let H=0,Q=0;const f=x=>{H=Math.imul(H,31)+(x*2e3|0)|0},k=x=>{Q=Math.imul(Q,31)+(x*1e3|0)|0};
 const mat=m=>{k(m.id);k(m.version);k(m.opacity);if(m.color)k(m.color.getHex());if(m.emissive)k(m.emissive.getHex());const u=m.uniforms;if(u&&u.t)k(u.t.value*40);if(m.clippingPlanes&&m.clippingPlanes[0])k(m.clippingPlanes[0].constant)};
 const walk=o=>{if(!o.visible)return;const p=o.position,r=o.quaternion,s=o.scale;f(o.id);f(p.x);f(p.y);f(p.z);f(r.x);f(r.y);f(r.z);f(s.x);f(s.y);f(s.z);if(o.geometry){f(o.geometry.id);const a=o.geometry.attributes.position;if(a)f(a.version);if(o.instanceMatrix)f(o.instanceMatrix.version)}if(o.material)Array.isArray(o.material)?o.material.forEach(mat):mat(o.material);if(o.isLight){k(o.intensity);if(o.shadow&&o.shadow.camera.right)f(o.shadow.camera.right)}for(const c of o.children)walk(c)};
 const px=x=>{if(pr!=x||REEL.px!=x+'/'+w+'/'+h){pr=x;REEL.px=x+'/'+w+'/'+h;g.setPixelRatio(x);g.setSize(w,h);return true}};
 return{real:g,domElement:el,shadowMap:g.shadowMap,setPixelRatio(){},setSize(a,b){w=a;h=b;force=1},render(sc,cam){if(!w)return;const now=performance.now();REEL.stats.asked++;if(REEL.cur!==el){REEL.cur=el;el.append(g.domElement);force=1}
  H=Q=0;walk(sc);cam.updateMatrixWorld();let C=0;const e=cam.matrixWorld.elements;for(let i=0;i<16;i++)C=Math.imul(C,31)+(e[i]*1e3|0)|0;C=C+(cam.aspect*1e4|0)|0;
  const sh=H!=hs,mv=sh||Q!=hm||C!=hc;hs=H;hm=Q;hc=C;
  if(mv){const d=now-last;if(!idle&&d<200){ema=ema?ema*.92+d*.08:d;if(ema>20&&q>1&&now>cool){q=Math.max(1,q-.25);cool=now+900;ema=0}}last=now;idle=0}
  else if(!force){if(idle||now-last<140||pr==full){idle=1;return}idle=1}
  px(mv&&!force?q:idle||force&&!mv?full:q);if(sh||force){odd=!odd;if(force||q==full||odd)g.shadowMap.needsUpdate=true,REEL.stats.shadows++;}
  force=0;g.render(sc,cam);REEL.stats.drawn++;REEL.stats.q=pr;REEL.stats.ms=ema}}};
