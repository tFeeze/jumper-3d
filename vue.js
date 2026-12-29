// Fabrique de vues : chaque onglet est décrit par ses données (pièces, vues, pannes, démontage) et sa construction 3D.
// 1 unité = 1 cm ; x+ = gauche du véhicule, y+ = haut, z+ = avant ; sol à y = 0, essieu avant à z = 120.
window.VUE=function(D){
const X=D.id+'-',$=i=>document.getElementById(X+i),PI=Math.PI,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,{P,W,S,U}=D,V0=x=>typeof x=='function'?x(st):x;
const PT=['','Place ou forme non vérifiée','Décrite par la source, forme simplifiée','Valeur donnée par la source, forme simplifiée','Vu sur tes photos, forme simplifiée'],PC=['','#ff8f6b','#ffd166','#8fe08a','#6fc3ff'];
const lk=s=>s?s.split(' ').map(i=>U[i][0]?`<a href="${U[i][0]}">${U[i][1]}</a>`:U[i][1]).join(', '):'Principe général ou conseil de ma part : pas de document trouvé sur ce modèle';
const st={view:Object.keys(W)[0],amt:0,ph:0,li:0,dk:0,t:0,sp:1,run:!calm,calm};st.sel=W[st.view].s;
const SO={};S.forEach((s,i)=>i&&s[1].forEach(p=>SO[p]=i));const pr=S.map(()=>0);let api=null;
const L=()=>W[st.view].list;
const inf=k=>{const p=P[k];return `<h3>${V0(p[0])}</h3><p>${V0(p[1])}</p><p class="f">${V0(p[2])}</p><p class="pv"><i style="background:${PC[p[3]]}"></i><span>${PT[p[3]]}. ${lk(V0(p[4]))}</span></p>`};let bake=null,seen=0,Y=null,sysB,sysV,sysL=()=>{};
function tint(){$('tint').innerHTML=D.tint?`<span>Couleur : <b>${REEL.PAINT[REEL.sel.paint][0]}</b></span><div class="sw">${Object.entries(REEL.PAINT).map(([k,p])=>`<button data-pt="${k}" aria-pressed="${k==REEL.sel.paint}" aria-label="${p[0]}" title="${p[0]}"><i style="background:#${p[3].toString(16)}"></i></button>`).join('')}</div>`:''}
function info(){$('info').innerHTML=inf(st.sel)}
function lesson(){const d=st.view=='dem',s=S[st.dk],w=W[st.view],l=L(),q=l&&l[st.li];
 $('les').innerHTML=d?`<h3>${st.dk?st.dk+'. ':''}${V0(s[0])}</h3><p>${V0(s[2])}</p>${s[6]?`<dl class="fo">${Object.entries(s[6]).map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`:''}<p class="w1"><b>Attention.</b> ${V0(s[3])}</p><p>${lk(s[4])}</p>`:q?`<h3>${V0(q.t)}</h3><p>${V0(q.x)}</p>${q.w?`<p class="w1"><b>Attention.</b> ${q.w}</p>`:''}<p>${lk(V0(q.src))}</p>`:`<h3>${V0(w.t)}</h3><p>${V0(w.x)}</p>${w.src?`<p>${lk(V0(w.src))}</p>`:''}`;
 $('dm').hidden=!d;$('slb').hidden=!d&&!l;$('ctl').hidden=!w.c;$('lab').textContent=w.c||'';$('vit').hidden=!w.rot;$('tint').hidden=!w.tint;$('sys').hidden=!w.sys;if(w.sys)sysL();$('dn').textContent=st.dk?`Étape ${st.dk} sur ${S.length-1}`:'';$('pv').disabled=!st.dk;$('nx').disabled=st.dk==S.length-1;
 $('slt').textContent=l?w.lt:'Toutes les étapes';
 $('sl').innerHTML=l?l.map((q,i)=>`<li><button data-l="${i}"${i==st.li?' aria-current="true"':''}>${V0(q.n)}</button></li>`).join(''):S.map((s,i)=>`<li><button data-s="${i}"${i==st.dk?' aria-current="step"':''}>${i?i+'. ':''}${V0(s[0])}</button></li>`).join('')}
function press(){$('views').innerHTML=Object.keys(W).map(k=>`<button data-w="${k}" aria-pressed="${k==st.view}">${W[k].n}</button>`).join('')}
const pl=()=>$('play').textContent=st.run?'Pause':'Lecture',val=()=>{const w=W[st.view];$('amv').textContent=w.v?w.v(st):Math.round(st.amt*100)+' %'};
// boutons de version utiles à cet onglet
function opts(){const o=$('opt');o.hidden=!(D.opts||[]).length;o.innerHTML=(D.opts||[]).map(k=>`<div class="syb"><span>${VAN.OPT[k][0]}</span>${Object.entries(VAN.OPT[k][1]).map(([v,n])=>`<button data-ok="${k}" data-ov="${v}" aria-pressed="${VAN[k]==v}">${n}</button>`).join('')}</div>`).join('')}
opts();press();pl();lesson();info();
function init(){lesson();info();
const T=window.THREE,box0=$('stage'),ren0=()=>REEL.view(T,box0);let ren,cv;
try{ren=ren0();cv=ren.domElement}catch(e){$('wait').textContent='La vue 3D ne peut pas s’afficher sur cet appareil.';return}
box0.prepend(cv);$('wait').remove();
const v3=(x,y,z)=>new T.Vector3(x,y,z),sc=new T.Scene(),cam=new T.PerspectiveCamera(30,1,4,4200);
const RL=REEL(T,ren,sc,{L:330,c:[0,80,-40],d:D.sun||[.4,.86,.45],ry:.76,nf:.8,lin:1,sol:0});let rl=true;
const oc=new T.OrbitControls(cam,cv);oc.minDistance=18;oc.maxDistance=2200;oc.screenSpacePanning=true;oc.enableZoom=matchMedia('(pointer:coarse)').matches;
VUE.cam[D.id]=[oc,cam];const fly=REEL.fly(T,cam,oc),G=new T.Group();sc.add(G);const mats={},H={},parts=[],Q={},FL={},LP={},RAW=[];
function mat(p,k){const id=p+':'+k;if(mats[id])return mats[id];const m=mats[id]=new T[k=='car'?'MeshPhysicalMaterial':'MeshStandardMaterial']({color:new T.Color(D.COL[p]||0xb9aea4).convertSRGBToLinear(),metalness:.15,roughness:.5,side:T.DoubleSide});if(k=='car')m.clearcoatRoughness=.07;RL.dress(m,k,p);return m}
function hold(p,k='',a=[0,0,0]){const id=p+'/'+k;if(H[id])return H[id].userData.i;const g=new T.Group(),i=new T.Group();i.position.set(...a);g.add(i);const q=k.split('@');g.userData={p,k:q[0],v:q[1],i,a};G.add(g);H[id]=g;return i}
// p = pièce, k = repère mobile (« @me », « @lucas »… : une seule version du véhicule), m = matière, a = pivot
// les formes sont données en coordonnées du véhicule : on les ramène au pivot
function add(p,k,m,g,a){if(a)g.translate(-a[0],-a[1],-a[2]);const id=[p,k,m].join('|');(Q[id]=Q[id]||{p,k,m,a,g:[]}).g.push(RL.smooth(g))}
// objet libre (nuage de gaz, trait) accroché à une pièce
function raw(p,k,o,a){hold(p,k,a).add(o);o.userData.p=p;RAW.push(o);return o}
function flush(){for(const id in Q){const q=Q[id],i=hold(q.p,q.k,q.a),o=new T.Mesh(RL.merge(q.g),mat(q.p,q.m));o.userData.p=q.p;i.add(o);parts.push(o);delete Q[id]}}
// formes
const AX={x:g=>g.rotateZ(-PI/2),y:g=>g,z:g=>g.rotateX(PI/2)};
const curve=pts=>new T.CatmullRomCurve3(pts.map(a=>v3(...a)),false,'centripetal');
const B={lat:(pf,ax='y',x=0,y=0,z=0,n=56)=>AX[ax](RL.lat(pf,n)).translate(x,y,z),cyl:(r,h,ax='y',x=0,y=0,z=0,r2=r,n=44)=>AX[ax](RL.cyl(r,h,r2,n)).translate(x,y,z),box:(a,b,c,x=0,y=0,z=0,r)=>RL.rb(a,b,c,r).translate(x,y,z),
 tube:(pts,r,n=50)=>{const g=new T.TubeGeometry(curve(pts),n,r,16);g.userData.ok=1;const e=[g];[0,pts.length-1].forEach(i=>e.push(new T.SphereGeometry(r*.999,16,10).translate(...pts[i])));return RL.merge(e)},
 ring:(r,t,ax='y',x=0,y=0,z=0)=>{const g=new T.TorusGeometry(r,t,12,48);if(ax=='y')g.rotateX(PI/2);if(ax=='x')g.rotateY(PI/2);return g.translate(x,y,z)},
 bolt:(x,y,z,ax='y',r=.7,s=1)=>AX[ax](RL.lat([[0,0],[r*1.6,0],[r*1.6,.2*s],[r,.2*s],[r,s],[r*.85,s*1.15],[0,s*1.15]].map(q=>q),s<0?6:12)).translate(x,y,z),
 grid:(f,n,m)=>{const p=[],ix=[];for(let i=0;i<=n;i++)for(let j=0;j<=m;j++)p.push(...f(i/n,j/m));for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i*(m+1)+j,b=a+m+1;ix.push(a,b,a+1,b,b+1,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();g.userData.ok=1;return g},
 // tuyau ondulé
 bellows:(pts,r,d,n)=>{const c=curve(pts),g=new T.TubeGeometry(c,n*8,r,18),q=g.attributes.position,m=19;for(let i=0;i<=n*8;i++){const o=c.getPointAt(i/(n*8)),k=1+d*Math.cos(i/8*2*PI)/r;for(let j=0;j<m;j++){const a=i*m+j;q.setXYZ(a,o.x+(q.getX(a)-o.x)*k,o.y+(q.getY(a)-o.y)*k,o.z+(q.getZ(a)-o.z)*k)}}g.computeVertexNormals();g.userData.ok=1;return g}};
// courant, eau, air ou gaz : traits qui avancent le long d'un tracé, couleur a puis b
function flow(id,pts,r,a,b=a,step=5,o=1){const c=curve(pts),len=c.getLength(),g=new T.TubeGeometry(c,Math.max(24,Math.round(len/2)),r,10),m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},n:{value:len/step},a:{value:new T.Color(a)},b:{value:new T.Color(b)},o:{value:o}},vertexShader:'varying float u;void main(){u=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float t,n,o;uniform vec3 a,b;varying float u;void main(){float f=fract(u*n-t),k=smoothstep(0.,.12,f)*smoothstep(.62,.5,f);if(k<.02)discard;gl_FragColor=vec4(mix(a,b,u),k*o);}'});
 const e=new T.Mesh(g,m);e.renderOrder=6;e.visible=false;G.add(e);FL[id]={e,m,v:1}}
const gt=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
function lamp(id,pos,c,s){const e=new T.Sprite(new T.SpriteMaterial({map:gt,color:c,blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}));e.position.set(...pos);e.scale.set(s,s,1);e.visible=false;e.renderOrder=7;G.add(e);LP[id]=e}
// carrosserie en transparence : contours seulement
const GH=new T.Group();sc.add(GH);const ghm=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{c:{value:new T.Color(0xdfeef2)}},vertexShader:'varying vec3 n,p;void main(){n=normalMatrix*normal;vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*q;}',fragmentShader:'uniform vec3 c;varying vec3 n,p;void main(){float f=1.-abs(dot(normalize(n),normalize(p)));gl_FragColor=vec4(c,.022+.30*pow(f,2.6));}'});
function ghost(F){const L=F.peau(B,3).filter(a=>!/tin|dark|joi|pch/.test(a[2])||/ret|pc[ar]/.test(a[0])).map(a=>a[3]);for(const s of[1,-1])for(const z of[F.ZF,F.ZR])L.push(RL.wheel(9.8,4.6,s).tyre.translate(s*F.WX,F.WR,z));const e=new T.Mesh(RL.merge(L),ghm);e.renderOrder=3;GH.add(e)}
// moteur et boîte simplifiés, en place : E = axe du vilebrequin au milieu du bloc
const E=[-16,52,138],e=(x,y,z)=>[E[0]+x,E[1]+y,E[2]+z];
function engine(p='eng'){const b=(m,a,b2,c,x,y,z,r)=>add(p,'',m,B.box(a,b2,c,...e(x,y,z),r));b('iron',43,30,17,0,9.6,0,1.2);for(const x of[-20,-10,0,10,20])b('iron',1.2,16,1.4,x,14,8.8,.3);b('sump',40,11,22,0,-11,1,2);b('alu',43.4,12.5,18,0,31,0,1);b('cover',40,6.5,12,0,40.4,0,2);for(const z of[-3,0,3])b('cover',34,1,.8,0,43.9,z,.3);add(p,'','plast',B.cyl(3,1.8,'y',...e(-12,45,0)));b('plast',2.4,40,17,-23,20,1,.8);
 for(const[x0,r]of[[21.6,18],[27.6,16.6]])add(p,'','alu',B.cyl(r,6.4,'x',...e(x0+3,-1,-1),r*.96));add(p,'','alu',B.cyl(10.4,24,'x',...e(43,-3,-1),9));add(p,'','alu',B.cyl(11,15,'x',...e(38,-11,-18)));b('alu',22,14,12,36,-6,-9,2);add(p,'','alu',B.cyl(8.4,4,'x',...e(57,-3,-1)));for(let i=0;i<7;i++){const t=i*PI*2/7+.3;add(p,'','bolt',B.bolt(...e(55.5,-3+8.8*Math.sin(t),-1+8.8*Math.cos(t)),'x',.55))}}
const cx={T,v3,add,raw,B,RL,flow,lamp,e,E,engine,mix,sm,cl,PI,hold,pt};let HI={};
function pt(p,m,x,y,z,r=4.2){add(p,'',m,new T.SphereGeometry(r,24,16).translate(x,y,z))}
function wipe(){for(const g of[G,GH]){g.traverse(o=>{if(o.isMesh||o.isPoints)o.geometry.dispose()});g.clear()}for(const o of[H,mats,FL,LP,AN,Q])for(const k in o)delete o[k];parts.length=0;RAW.length=0;FLs.clear()}
let vn=-1;function make(){if(vn>=0)wipe();vn=VAN.n;cx.F=VAN.F=FORME();ghost(cx.F);D.build(cx);flush();HI={};for(const id in H)(HI[H[id].userData.k]=HI[H[id].userData.k]||[]).push(H[id].userData.i);for(const k in FL)FLs.add(FL[k].e)}
const AN={},FLs=new Set();
// ancre d'étiquette : haut du volume de la pièce
const bb=new T.Box3();function anchor(p){const k=p+VAN.boite+VAN.pompe+VAN.cata;if(AN[k])return AN[k];if(D.AN&&D.AN[p])return v3(...V0(D.AN[p]));bb.makeEmpty();G.updateMatrixWorld(true);const f=new T.Box3();for(const id in H){const u=H[id].userData;if(u.p!=p||u.v&&!VAN.is(u.v))continue;const o=H[id].position.clone();f.setFromObject(H[id]);f.translate(o.negate());bb.union(f)}const c=v3(0,0,0);bb.getCenter(c);c.y=mix(c.y,bb.max.y,.7);return AN[k]=c}
const off=p=>{const i=SO[p],f=(D.F||{})[p]||[0,25,0],b=D.on&&D.on[p];if(W[st.view].ecl){const o=v3(...f).multiplyScalar(REEL.st(st.amt,D.EO,p));return b?o.add(off(b)):o}if(st.view!='dem'||!i)return v3(0,0,0);const o=v3(...f).multiplyScalar(REEL.st(pr[i],S[i][1],p));return b?o.add(off(b)):o};
const gone=p=>st.view=='dem'&&SO[p]&&SO[p]<st.dk&&pr[SO[p]]>=1;
// un fil (« w:bat+bm ») ne se montre que si les pièces à ses deux bouts sont là
const fil=(k,w)=>!k.startsWith('w:')||k.slice(2).split('+').every(e=>(!w.p||w.p.includes(e))&&!(w.not||[]).includes(e)&&!gone(e));
function vis0(){const w=W[st.view];for(const id in H){const{p,k,v}=H[id].userData;H[id].visible=fil(k,w)&&(!w.p||w.p.includes(p))&&!(w.not||[]).includes(p)&&(!v||VAN.is(v))&&!gone(p)&&(!D.see||D.see(st,p,k))}}
function hi(){if(Y)for(const k in Y.mats){const u=Y.mats[k].userData;Y.mats[k].emissive.setHex(Y.pc&&u.p==Y.pc.p&&u.y==Y.pc.y?0x3a1c04:0)}const l=L(),q=l&&l[st.li],on=q&&!W[st.view].nh&&q.p||[];for(const k in mats){const p=mats[k].userData.p;mats[k].emissive.setHex(p=='clu'?0:on.includes(p)?0x4a1a04:p==st.sel&&st.view!='tout'&&!(st.view=='dem'&&!st.dk)?0x030507:0)}}
const sees=(w,m)=>{const s=V0(w.see||{}),q=s[m.userData.p]??s['*'];return m.userData.k=='glass'?Math.min(q??1,.45):m.userData.k=='verre'?Math.min(q??1,.2):q};
function show(){const w=W[st.view];vis0();RL.look(mats,rl);for(const k in mats){const m=mats[k],s=sees(w,m);m.transparent=s!=null;m.opacity=s==null?1:s;m.depthWrite=s==null;if(s!=null){m.metalness=Math.min(m.metalness,.2)}m.needsUpdate=true}
 GH.visible=!!w.g||!!w.sys;if(Y){const o=!!w.sys;Y.G.visible=o;if(o&&!Y.ok){Y.ok=1;Y.load()}if(o){RL.look(Y.mats,false);for(const k in Y.mats){const m=Y.mats[k],q=m.userData.o;m.transparent=q!=null;m.opacity=q??1;m.depthWrite=q==null}}}const wc=V0(w.cam),f=w.f||[wc[0],wc[2]*.42];RL.focus(...f);G.traverse(o=>{if(o.isMesh&&!FLs.has(o)){o.castShadow=!o.material.transparent;o.receiveShadow=!o.material.transparent}});hi()}
let LB=[];function labels(){const w=W[st.view];if(w.sys){$('lbs').innerHTML=Y.ids.filter(k=>Y.on[k]&&Y.S[k]).map(k=>`<button class="lb${k==Y.sel?' on':''}" data-y="${k}"><span>${SYS[k].n}</span></button>`).join('')+'<div class="lb" data-av><span>Avant du fourgon</span></div>';LB=[...$('lbs').children].map(e=>({e,y:e.dataset.y,w:e.offsetWidth}));return}const l=L(),q=l&&l[st.li];let ids=(st.view=='dem'&&st.dk?S[st.dk][1]:[...new Set([st.sel,...(q&&q.p||[]),...(w.l||[])])]).filter(p=>P[p]&&Object.values(H).some(h=>h.userData.p==p&&h.visible));ids=ids.slice(0,box0.clientWidth<600?5:9);
 $('lbs').innerHTML=ids.map(i=>`<button class="lb${i==st.sel?' on':''}" data-p="${i}"><span>${V0(P[i][0])}</span></button>`).join('')+(w.g?'<div class="lb" data-av><span>Avant du fourgon</span></div>':'');LB=[...$('lbs').children].map(e=>({e,p:e.dataset.p,w:e.offsetWidth}))}
document.fonts&&document.fonts.ready.then(()=>LB.forEach(o=>o.w=o.e.offsetWidth||o.w));
function place(){const w=box0.clientWidth,h=box0.clientHeight,done=[];LB.forEach(o=>{const q=(o.y?v3(...(typeof SYS[o.y].at=='function'?SYS[o.y].at(cx.F):SYS[o.y].at)):o.p?anchor(o.p).clone().add(off(o.p)):v3(0,4,232)).project(cam);let x=cl((q.x+1)/2*w-o.w/2,4,w-o.w-4),y=cl((1-q.y)/2*h-22,4,h-48);const y0=y,hit=()=>done.find(d=>Math.abs(d.y-y)<31&&x<d.x+d.w+4&&d.x<x+o.w+4);let c;for(let k=0;k<16&&(c=hit());k++)y=c.y+31.5;if(y>h-46){y=Math.min(y0,h-46);for(let k=0;k<16&&(c=hit());k++)y=c.y-31.5;y=Math.max(4,y)}done.push({x,y,w:o.w});o.e.style.transform=`translate(${x}px,${y}px)`})}
// --- vue « Tous les systèmes » : pièces des autres onglets, une couleur par système
if(D.sys){Y=SYS.make({T,RL,sc,done:(i,n)=>{if(!W[st.view].sys)return;$('syw').textContent=i<n?`Chargement ${i} sur ${n}…`:'';sysV()}});Y.G.visible=false;Y.sel='mot';
 sysV=()=>{for(const k of Y.ids)if(Y.S[k])Y.S[k].g.visible=Y.on[k];show();sysL();labels()};
 sysB=k=>{if(k=='*'){const a=Y.ids.every(i=>Y.on[i]);Y.ids.forEach(i=>Y.on[i]=!a);Y.seul=null}else{Y.on[k]=!Y.on[k];Y.seul=null;if(Y.on[k])Y.sel=k}sysV()};
 sysL=()=>{const h=c=>'#'+c.toString(16).padStart(6,'0'),d=SYS[Y.sel],q=Y.pc;$('syb').innerHTML=Y.ids.map(k=>`<button data-sy="${k}" aria-pressed="${Y.on[k]}"><i style="background:${h(SYS[k].c)}"></i>${SYS[k].n}</button>`).join('')+`<button data-sy="*">${Y.ids.every(i=>Y.on[i])?'Tout éteindre':'Tout allumer'}</button>`;
  $('info').innerHTML=`<h3><i class="pas" style="background:${h(d.c)}"></i>${d.n}</h3><p>${d.x}</p><div class="row"><button data-seul="${Y.sel}">${Y.seul==Y.sel?'Tout remontrer':'Voir ce système seul'}</button><button class="go" data-va="${d.h}">Ouvrir l’onglet détaillé</button></div>`+(q&&q.y==Y.sel&&Y.S[q.y]?'<div class="pcs">'+Y.S[q.y].s.info(q.p)+'</div>':'')}}
let cT=v3(0,0,0),cP=v3(0,0,1),go=0;
function frame(now){const l=L(),c=V0(st.view=='dem'&&S[st.dk][5]||l&&l[st.li].cam||W[st.view].cam),as=box0.clientWidth/Math.max(1,box0.clientHeight);cT=v3(...c[0]);cP=v3(...c[1]).normalize().multiplyScalar(c[2]*Math.max(1,1.42/as)).add(cT);go=1;if(now||calm){cam.position.copy(cP);oc.target.copy(cT);go=0}}
function size(){const w=box0.clientWidth,h=box0.clientHeight;if(!w||!h)return;if(vn!=VAN.n){make();if(Y)Y.ok=0;show()}ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();if(!seen){seen=1;frame(1)}labels()}
// copie des pièces au repos, pour la vue « Tous les systèmes » de l'onglet Carrosserie
bake=()=>{const s0=Object.assign({},st),M={};Object.assign(st,{view:Object.keys(W)[0],li:0,dk:0,amt:0,ph:0});for(const id in H)H[id].position.set(0,0,0);if(vn!=VAN.n){make();show()}D.pose(st,api,0);G.updateMatrixWorld(true);
 for(const o of parts){const u=o.parent.parent.userData;if(u.v&&!VAN.is(u.v))continue;const k=o.material.userData.k,q=M[u.p+':'+k]=M[u.p+':'+k]||{p:u.p,k,g:[]};q.g.push(o.geometry.clone().applyMatrix4(o.matrixWorld))}Object.assign(st,s0);return Object.values(M)};
api={vis:()=>vis0(),i:k=>HI[k]||[],flow(id,v=1){const f=FL[id];if(f){f.e.visible=true;f.v=v}},lamp(id,k=1){const e=LP[id];if(e&&k>.02){e.visible=true;e.material.opacity=k}},mats};
let lt=0;function loop(t){requestAnimationFrame(loop);if(!box0.clientWidth){lt=0;return}const rd=lt?Math.min(1,(t-lt)/1000):.016,dt=Math.min(.05,rd);lt=t;const w=W[st.view];
 if(st.run&&w.rot){st.amt=(st.amt+dt*st.sp/(w.per||8))%1;$('am').value=Math.round(st.amt*1000)/10}else if(st.run&&w.c){st.ph=(st.ph+dt/(w.per||7))%1;const p=st.ph;st.amt=p<.1?0:p<.46?REEL.ez((p-.1)/.36):p<.74?1:1-REEL.ez((p-.74)/.26);$('am').value=Math.round(st.amt*100)}if(w.c)val();
 if(!calm)st.t+=dt;for(const k in FL)FL[k].e.visible=false;for(const k in LP)LP[k].visible=false;
 if(st.view=='dem'){let ch=false;pr.forEach((x,i)=>{const q=i&&i<=st.dk?1:0;if(x!=q){pr[i]=calm?q:x<q?Math.min(q,x+rd/1.5):Math.max(q,x-rd);ch=true}});if(ch)vis0()}
 for(const id in H)H[id].position.copy(off(H[id].userData.p));
 D.pose(st,api,calm?0:dt);GH.position.y=w.sys?st.amt*170:0;for(const k in FL)if(FL[k].e.visible)FL[k].m.uniforms.t.value+=calm?0:dt*FL[k].v*2.2;
 if(w.tour&&st.run&&!go&&!calm){const a=dt*.16,d=cam.position.clone().sub(oc.target);d.applyAxisAngle(v3(0,1,0),a);cam.position.copy(oc.target).add(d)}if(go&&!fly(cT,cP,rd))go=0;oc.update();if(RL.ground)RL.ground.visible=cam.position.y>1;ren.render(sc,cam);place()}
function setV(k){if(st.view!=k&&!(L()&&W[k].list==L()))st.li=0;st.view=k;st.sel=V0(W[k].s);if(L()&&L()[st.li].p)st.sel=L()[st.li].p[0];if(k=='dem'){st.dk=0;pr.fill(0)}st.amt=0;st.ph=0;st.run=!calm;$('am').value=0;if(W[k].a0!=null){st.amt=W[k].a0;st.run=!calm&&!W[k].stop;$('am').value=st.amt*100}pl();press();lesson();info();show();size();frame()}
function step(i){st.dk=cl(i,0,S.length-1);st.sel=S[st.dk][1][0]||st.sel;lesson();info();show();labels();frame()}
$('stage').parentElement.parentElement.parentElement.parentElement.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;ev.stopPropagation();const d=b.dataset;if(d.w)setV(d.w);else if(d.ok)VAN.set(d.ok,d.ov);else if(d.pt){REEL.sel.paint=d.pt;REEL.apply();dispatchEvent(new Event('teinte'))}else if(d.sy)sysB(d.sy);else if(d.y){Y.sel=d.y;sysL();hi();labels()}else if(d.seul){Y.seul=Y.seul==d.seul?null:d.seul;for(const k of Y.ids)Y.on[k]=!Y.seul||k==Y.seul;sysV()}else if(d.va){location.hash=d.va}else if(d.p){st.sel=d.p;info();hi();labels()}else if(d.s!=null)step(+d.s);else if(d.l!=null){st.li=+d.l;const q=L()[st.li];if(q.p)st.sel=q.p[0];lesson();info();show();labels();if(q.cam||W[st.view].back)frame()}});
addEventListener('van',()=>{opts();lesson();info();if(vn!=VAN.n){if(!box0.clientWidth)return;make();if(Y)Y.ok=0}show();labels();if(W[st.view].re)frame()});
$('rep').onclick=ev=>{const b=ev.currentTarget,o=b.getAttribute('aria-pressed')!='true';b.setAttribute('aria-pressed',o);rl=!o;show()};
$('nx').onclick=()=>step(st.dk+1);$('pv').onclick=()=>step(st.dk-1);$('play').onclick=()=>{st.run=!st.run;pl()};$('sp').oninput=ev=>{st.sp=+ev.target.value;$('spv').textContent=st.sp<.95?'lente':st.sp<1.6?'normale':'rapide'};addEventListener('teinte',()=>{tint();show()});tint();
$('am').oninput=ev=>{st.run=false;pl();st.amt=ev.target.value/100};
const zm=k=>{[cT,cP]=go?REEL.zoom(cT,cP,k,18,1900):REEL.zoom(oc.target,cam.position,k,18,1900);go=1};$('zi').onclick=()=>zm(.78);$('zo').onclick=()=>zm(1.28);oc.addEventListener('start',()=>go=0);
let dn=null;const rc=new T.Raycaster();cv.addEventListener('pointerdown',ev=>dn=[ev.clientX,ev.clientY]);cv.addEventListener('pointerup',ev=>{if(!dn||Math.hypot(ev.clientX-dn[0],ev.clientY-dn[1])>6)return;const b=cv.getBoundingClientRect(),sy=W[st.view].sys;rc.setFromCamera({x:(ev.clientX-b.left)/b.width*2-1,y:1-(ev.clientY-b.top)/b.height*2},cam);
 const vis=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true},h=rc.intersectObjects(sy?Y.parts:parts).filter(h=>vis(h.object)),s=h.find(h=>!h.object.material.transparent)||h[0];if(s&&sy){const u=s.object.userData;Y.sel=u.y;Y.pc=u;sysL();hi();labels();return}if(s&&P[s.object.userData.p]){st.sel=s.object.userData.p;info();hi();labels()}});
new ResizeObserver(()=>requestAnimationFrame(size)).observe(box0);opts();make();show();size();requestAnimationFrame(loop)}
// la vue 3D ne se construit qu'à la première ouverture de l'onglet
let ok=0;const ro=new ResizeObserver(()=>{if(ok||!$('stage').clientWidth)return;const f=()=>{if(ok)return;if(window.THREE&&THREE.OrbitControls&&window.REEL){ok=1;ro.disconnect();init()}else $('wait').textContent='La vue 3D n’a pas pu se charger. Les textes restent lisibles.'};document.readyState=='complete'?f():addEventListener('load',f)});ro.observe($('stage'));
VUE.snap[D.id]=()=>{if(!ok){ok=1;ro.disconnect();init()}return bake&&{parts:bake,has:p=>!!P[p],name:p=>V0(P[p][0]),info:inf}}};
VUE.snap={};VUE.cam={};
