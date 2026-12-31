// Everything on screen: scene, riders, water, light, post. Takes a Race and a camera, draws a frame.
import * as THREE from 'three';
import {cl,lerp,ss,C,noiseTex,Bake,sph} from './util.js';
import {waveH,FIN,MID,DECK,track} from './race.js';
import {TRICK} from './sim.js';
import * as H from './human.js';
import {makeSki} from './ski.js';
import {buildWorld} from './world.js';
import {makeSky,makeWater,SUN} from './water.js';
import {buildCrowd} from './crowd.js';
import {makeFoam,makeSpray} from './fx.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const KIT=[
 {name:'MARA',num:'07',tag:'The challenger',main:'#ff4b3e',acc:'#ffc21f',white:'#fdf7ee',dark:'#2a1420',fem:1,skin:'#b8743f',suit:'#7a1230',hair:'#5a2412',style:'pony',eye:0},
 {name:'KAI',num:'11',tag:'The favourite',main:'#12a9d6',acc:'#b8f34a',white:'#f4fbff',dark:'#0e1f3a',fem:0,skin:'#eeab7c',suit:'#0e2a52',hair:'#f0c95a',style:'spiky',eye:1},
 {name:'ZURI',num:'23',tag:'The stunt queen',main:'#ffb81f',acc:'#8b4dff',white:'#fffaf0',dark:'#2b1850',fem:1,skin:'#6e3f24',suit:'#3b1f73',hair:'#1a1012',style:'bun',eye:0},
 {name:'FINN',num:'88',tag:'The local kid',main:'#2fc45a',acc:'#ff8a2a',white:'#f8fff6',dark:'#0f3322',fem:0,skin:'#f3b98c',suit:'#0f4a32',hair:'#c2521f',style:'short',eye:1}];
export const TIERS=[{px:.75e6,msaa:0,refl:0,crowdRefl:0,shadow:1024,ex:30,dens:.32,blur:0,spray:.45,foam:768},{px:1.35e6,msaa:2,refl:.34,crowdRefl:0,shadow:1536,ex:34,dens:.62,blur:7,spray:.8,foam:1024},{px:2.3e6,msaa:4,refl:.5,crowdRefl:0,shadow:2048,ex:38,dens:1,blur:9,spray:1.15,foam:1024}];
const PO=(()=>{const g={hl:[.33,1.17,.16],hrh:[-.33,1.17,.16],hr:[0,0,0]};const f=(o)=>({...g,fp:0,fy:.1,...o});return{
 ride:f({p:[0,1.0,-.40],pr:[.42,0,0],cr:[.12,0,0],fl:[.40,.47,-.16],fr:[-.40,.47,-.16],el:[.8,.35,-.5],er:[-.8,.35,-.5],kl:[.55,.5,1],kr:[-.55,.5,1]}),
 stand:f({p:[0,1.12,-.42],pr:[.62,0,0],cr:[.05,0,0],hr:[-.05,0,0],fl:[.40,.47,-.2],fr:[-.40,.47,-.2],el:[.9,.4,-.4],er:[-.9,.4,-.4],kl:[.5,.3,1],kr:[-.5,.3,1]}),
 tuck:f({p:[0,.98,-.36],pr:[.62,0,0],cr:[.22,0,0],hr:[.15,0,0],fl:[.38,.47,-.12],fr:[-.38,.47,-.12],el:[.9,.1,-.4],er:[-.9,.1,-.4],kl:[.5,.4,1],kr:[-.5,.4,1]}),
 superman:f({p:[0,1.52,-.62],pr:[1.35,0,0],cr:[0,0,0],hr:[.05,0,0],fl:[.26,1.66,-1.38],fr:[-.26,1.60,-1.38],el:[.9,-.1,-.1],er:[-.9,-.1,-.1],kl:[0,-1,.2],kr:[0,-1,.2],fp:1.3}),
 win:f({p:[0,1.24,-.38],pr:[-.04,0,0],cr:[-.12,0,0],hr:[-.10,0,0],hl:[.52,2.12,-.25],hrh:[-.52,2.12,-.25],fl:[.33,.47,-.32],fr:[-.33,.47,-.32],el:[1,.1,-.2],er:[-1,.1,-.2],kl:[.3,0,1],kr:[-.3,0,1],fy:.2}),
 idle:f({p:[0,.985,-.42],pr:[.12,0,0],cr:[.05,0,0],fl:[.40,.47,-.16],fr:[-.40,.47,-.16],el:[.8,-.2,-.5],er:[-.8,-.2,-.5],kl:[.6,.5,1],kr:[-.6,.5,1]}),
 wipe:f({p:[0,1.02,-.62],pr:[-.35,0,0],cr:[-.1,0,0],hr:[.2,0,0],hl:[.62,1.75,.05],hrh:[-.60,1.5,.25],fl:[.42,.62,.10],fr:[-.40,.47,-.16],el:[1,0,.1],er:[-1,0,.1],kl:[.6,.5,1],kr:[-.6,.5,1]}),
 sad:f({p:[0,.96,-.45],pr:[.1,0,0],cr:[.18,0,0],hr:[.18,0,0],hl:[.30,1.86,-.18],hrh:[-.30,1.86,-.18],fl:[.40,.47,-.16],fr:[-.40,.47,-.16],el:[1,0,.1],er:[-1,0,.1],kl:[.6,.5,1],kr:[-.6,.5,1]})};})();
const mix3=(a,b,t)=>a.map((q,i)=>lerp(q,b[i],t)),mp=(a,b,t)=>{if(t<=0)return a;const o={};for(const k in a)o[k]=Array.isArray(a[k])?mix3(a[k],b[k],t):lerp(a[k],b[k],t);return o;};
const clone=p=>mp(p,p,1);
export async function createEngine(canvas,progress,tier0,still){
 const rn=new THREE.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:!!still});const gl=rn.getContext();
 rn.shadowMap.enabled=true;rn.shadowMap.type=THREE.PCFShadowMap;rn.shadowMap.autoUpdate=false;rn.toneMapping=THREE.NoToneMapping;rn.outputColorSpace=THREE.LinearSRGBColorSpace;rn.setPixelRatio(1);rn.info.autoReset=false;
 let tier=tier0,Q=TIERS[tier];
 const S={};const steps=[];const step=(w,f)=>steps.push([w,f]);
 let T,sky,world,water,foam,spray,crowd,P;const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,16/9,.2,6000);
 const sun=new THREE.DirectionalLight('#fff0d8',3.6);
 const skis=[],bodies=[],rh=[],gog=[];let rtail;const PR=[true,false];
 step(5,()=>{T=noiseTex(tier0?512:256);});
 step(2,()=>{sky=makeSky(rn,T.noise);const es=new THREE.Scene();es.add(sky.dome.clone());const f=new THREE.Mesh(new THREE.CircleGeometry(2500,32),new THREE.MeshBasicMaterial({color:'#b9d3c8'}));f.rotation.x=-Math.PI/2;f.position.y=-30;es.add(f);const pm=new THREE.PMREMGenerator(rn);scene.environment=pm.fromScene(es,0,.1,5000).texture;pm.dispose();
  scene.environmentIntensity=.62;scene.fog=new THREE.FogExp2('#b4dbf0',.00085);scene.add(sky.dome);sun.castShadow=true;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;scene.add(sun,sun.target);});
 step(4,()=>{world=buildWorld(scene,T);scene.traverse(m=>{if(m.isMesh&&!m.isInstancedMesh){m.updateMatrixWorld(true);}});});
 KIT.forEach((k,i)=>step(2,()=>{const g=makeSki(k);g.matrixAutoUpdate=false;scene.add(g);skis.push(g);}));
 step(1,()=>{P=new H.People(12);});
 const rr=tier0?.0128:.017;
 PR.forEach((f,i)=>{const who=KIT.map((k,q)=>q).filter(q=>!!KIT[q].fem===f);const add=(g,j)=>{const m=H.crowdMesh(P,g,T.noise,2);who.forEach((q,n)=>m.ids.array[n]=q*3+j);m.geometry.instanceCount=2;scene.add(m);bodies.push(m);};
  step(12,()=>add(H.bodyGeo(f,rr,true),0));step(3,()=>{add(H.vestGeo(f,.0128),1);add(H.shortsGeo(.0135),2);});});
 KIT.forEach((k,i)=>step(2,()=>{const m=new THREE.Mesh(H.hairGeo(k.style,.0135),new THREE.MeshStandardMaterial({color:k.hair,roughness:.5}));m.matrixAutoUpdate=false;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m);rh.push(m);
  if(k.style=='pony'){rtail=new THREE.Mesh(H.tailGeo(.011),m.material);rtail.matrixAutoUpdate=false;rtail.castShadow=true;rtail.frustumCulled=false;scene.add(rtail);}
  const B=new Bake(),tor=new THREE.TorusGeometry(.193,.016,8,32);tor.rotateX(Math.PI/2);B.add(tor,k.main,[0,1.625,0],[-.22,0,0],[.97,1.6,.97]);B.add(sph(1,18,10),'#17181d',[0,1.672,.155],[-.5,0,0],[.115,.052,.05]);B.add(sph(1,18,10),k.acc,[0,1.676,.170],[-.5,0,0],[.098,.040,.045]);const g=B.mesh({roughness:.15});g.matrixAutoUpdate=false;g.frustumCulled=false;scene.add(g);gog.push(g);}));
 step(3,()=>{crowd=buildCrowd(scene,T,world);});
 for(let i=0;i<3;i++)step([4,2,2][i],()=>crowd.build[i]());
 const reRT=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType}),main=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:Q.msaa});main.depthTexture=new THREE.DepthTexture(4,4,THREE.UnsignedIntType);
 const hf={type:THREE.HalfFloatType,depthBuffer:false},b1=new THREE.WebGLRenderTarget(4,4,hf),b2=b1.clone(),b3=b1.clone(),b4=b1.clone();
 step(3,()=>{foam=makeFoam(rn,Q.foam);water=makeWater(T,sky.tex,foam.tex,reRT,[140,200,250][tier0]);scene.add(water.M);spray=makeSpray(scene,T,[5000,9000,13000][tier0]);});
 // post
 const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',nc=new THREE.Camera();
 const fs=(f,U)=>{const m=new THREE.ShaderMaterial({uniforms:U,vertexShader:VS,fragmentShader:'varying vec2 u;'+f,depthTest:false,depthWrite:false}),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;const s=new THREE.Scene();s.add(q);return{s,U:m.uniforms};},pass=(f,t)=>{rn.setRenderTarget(t);rn.render(f.s,nc);};
 const br=fs('uniform sampler2D t;void main(){vec3 c=vec3(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)c+=min(texture2D(t,u+vec2(i,j)*vec2(.00068,.0012)*1.5).rgb,vec3(8.));c/=9.;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.05,2.2,l),1.);}',{t:{value:main.texture}});
 const bl=fs('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.204;c+=(texture2D(t,u+d*1.4).rgb+texture2D(t,u-d*1.4).rgb)*.304;c+=(texture2D(t,u+d*3.3).rgb+texture2D(t,u-d*3.3).rgb)*.094;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new THREE.Vector2()}});
 const cp=fs(`uniform sampler2D t,dT,g1,g2;uniform mat4 iVP,pVP;uniform vec4 rp[4];uniform vec3 rd[4];uniform float fl,zb,mv,sc,taps,rs,tm,asp;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float lz(vec2 q){float z=texture2D(dT,q).r;return .4*6000./(6000.2-(z*2.-1.)*5999.8);}
 void main(){vec3 c=texture2D(t,u).rgb;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5;
  if(taps>.5){float z=texture2D(dT,u).r;vec4 w=iVP*vec4(vec3(u,z)*2.-1.,1.);w/=w.w;vec3 p=w.xyz;for(int i=0;i<4;i++)if(length(w.xyz-rp[i].xyz)<rp[i].w)p=w.xyz-rd[i];vec4 k=pVP*vec4(p,1.);vec2 v=(u-(k.xy/k.w*.5+.5))*sc;float l=length(v);if(l>mv)v*=mv/l;vec2 e=u-.5;v+=e*zb*smoothstep(.26,.66,length(e*vec2(1.2,1.)));
   if(length(v)>.0009){float D=lz(u);c=min(c,vec3(12.));float W=1.;for(int i=0;i<9;i++){if(float(i)>=taps)break;vec2 q=u+v*((float(i)+.5+j)/taps-.5);float d=lz(q);float a=smoothstep(.0,.25,(d-D*.82)/(D*.25)+.25);a=max(a,.02);c+=min(texture2D(t,q).rgb,vec3(12.))*a;W+=a;}c/=W;}}
  c+=texture2D(g1,u).rgb*.16+texture2D(g2,u).rgb*.20;c*=.80;c=aces(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.16);c=mix(c,c*c*(3.-2.*c),.22);
  vec2 q=u-.5;if(rs>.01){float a=atan(q.y,q.x*asp)*30.,k=floor(a),h=fract(sin(k*91.7+floor(tm*22.)*13.13)*43758.5),R=length(q*vec2(1.,.92));c+=rs*step(.80,h)*smoothstep(.40+.12*fract(h*77.),.74,R)*(1.-abs(fract(a)-.5)*2.)*.55;}c*=1.-dot(q,q)*.42;c+=fl;c=pow(max(c,0.),vec3(1./2.2));c+=j/255.;gl_FragColor=vec4(c,1.);}`,{t:{value:main.texture},dT:{value:main.depthTexture},g1:{value:b1.texture},g2:{value:b3.texture},iVP:{value:new THREE.Matrix4()},pVP:{value:new THREE.Matrix4()},rp:{value:[0,1,2,3].map(()=>new THREE.Vector4())},rd:{value:[0,1,2,3].map(()=>V(0,0,0))},fl:{value:0},zb:{value:0},mv:{value:.035},sc:{value:1},taps:{value:Q.blur},rs:{value:0},tm:{value:0},asp:{value:1.78}});
 let W=0,Hh=0,scale=1,cw=1,ch=1;
 const size=()=>{const dpr=Math.min(window.devicePixelRatio||1,2),k=Math.min(1,Math.sqrt(Q.px/(cw*ch*dpr*dpr)));W=Math.max(64,Math.round(cw*dpr*k*scale));Hh=Math.max(64,Math.round(ch*dpr*k*scale));rn.setSize(W,Hh,false);main.setSize(W,Hh);const rs=Q.refl||.02;reRT.setSize(Math.max(4,W*rs|0),Math.max(4,Hh*rs|0));for(const b of[b1,b2])b.setSize(W>>2,Hh>>2);for(const b of[b3,b4])b.setSize(W>>3,Hh>>3);cam.aspect=cw/ch;};
 const applyTier=()=>{Q=TIERS[tier];if(main.samples!==Q.msaa){main.dispose();main.samples=Q.msaa;}sun.shadow.mapSize.set(Q.shadow,Q.shadow);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}cp.U.taps.value=Q.blur;if(water)water.U.useR.value=Q.refl?1:0;size();};
 const total=steps.reduce((a,b)=>a+b[0],0)+14;let done=0;
 for(const[w,f]of steps){await new Promise(r=>setTimeout(r,0));f();done+=w;progress(done/total);}
 applyTier();
 // riders
 const qn=new THREE.Quaternion(),eu=new THREE.Euler(),mt=new THREE.Matrix4(),dd=new THREE.Object3D(),vv=a=>V(...a);
 const conv=p=>({pelvis:vv(p.p),pr:p.pr,cr:p.cr,hr:p.hr,hl:vv(p.hl),hrh:vv(p.hrh),fl:vv(p.fl),fr:vv(p.fr),el:vv(p.el),er:vv(p.er),kl:vv(p.kl),kr:vv(p.kr),fp:p.fp,fy:p.fy});
 const VSt=[0,1,2,3].map(()=>({win:0,wipe:0,stand:0,tr:0,trk:null,look:0,sad:0}));
 const RIG=[0,1,2,3].map(()=>new THREE.Matrix4());
 function pose(r,g,dt,menu){const s=VSt[r.k],t=g.t,kt=KIT[r.k];const ap=(k,to,rate)=>s[k]+=(to-s[k])*Math.min(1,rate*dt);
  ap('win',r.fin&&r.pos==1||menu===r.k?1:0,3);ap('sad',r.fin&&r.pos>2?1:0,3);ap('wipe',r.wo>.3?1:0,r.wo>.3?14:6);ap('stand',t>0&&r.speed>4?.5+.5*Math.sin(t*3.1+r.k*2):0,4);ap('go',t>-1.4?1:0,4);
  let p=mp(PO.idle,PO.ride,cl(ss(-1.6,-.3,t)));p=mp(p,PO.stand,s.stand);
  p=clone(p);if(t>0){p.p[1]+=(r.wet?.018*Math.sin(t*17+r.k)*cl(r.speed/12):0)+cl(r.vy*.02,-.05,.05);p.pr[2]=-r.lean*.35-cl(r.yr*.08,-.12,.12);p.hr[2]=-r.lean*.6;p.hr[1]=-cl(r.yr*.22,-.35,.35);p.p[0]=-cl(r.lean*.16,-.1,.1);if(r.boost>.1){p.pr[0]+=.22*r.boost;p.cr[0]+=.1*r.boost;}}
  if(r.jump){const J=r.jump;p=mp(p,PO.tuck,ss(0,.2,J.t)*(1-ss(.85,1,J.t/J.T))*.8);}
  if(r.land<.7&&!r.air){const c=Math.exp(-r.land*5)*cl(r.landV/9);p=clone(p);p.p[1]-=.13*c;p.pr[0]+=.35*c;p.hr[0]+=.25*c;}
  let rx=0,rz=0;if(r.trick){const D=TRICK[r.trick.id],u=cl(r.trick.t/D.d),q=u*u*(3-2*u)*.6+u*.4;if(r.trick.id=='B')rx=2*Math.PI*q;else if(r.trick.id=='F')rx=-2*Math.PI*q;else if(r.trick.id=='R')rz=2*Math.PI*q;else if(r.trick.id=='L')rz=-2*Math.PI*q;else p=mp(p,PO.superman,ss(0,.26,u)*(1-ss(.72,.98,u)));if(r.trick.id!='S')p=mp(p,PO.tuck,ss(0,.15,u)*(1-ss(.85,1,u)));}
  if(s.wipe>.01)p=mp(p,PO.wipe,s.wipe);if(s.sad>.01)p=mp(p,PO.sad,s.sad);
  if(s.win>.01){p=clone(mp(p,PO.win,s.win));const w=(menu===r.k?performance.now()/1000:t),h=Math.max(0,Math.sin(w*8.5))*s.win;p.hl[1]+=.1*h;p.hrh[1]+=.1*h;p.hl[2]-=.05*h;p.p[1]-=.05*(1-h)*s.win;p.pr[2]=.07*Math.sin(w*4.25)*s.win;}
  const spin=r.wo>0?Math.PI*2*ss(0,1.05,r.spin||0):0,dip=r.wo>0?-.32*Math.sin(cl((r.spin||0)/.8)*Math.PI):0,wr=r.wo>0?.6*Math.sin((r.spin||0)*7)*Math.exp(-(r.spin||0)*1.6):0;
  const M=RIG[r.k];qn.setFromEuler(eu.set(-(r.pitch+rx),Math.PI/2-r.yaw-spin,r.lean+rz+wr,'YXZ'));M.makeRotationFromQuaternion(qn);mt.makeTranslation(0,-.6,0);M.multiply(mt);mt.makeTranslation(r.x,r.y+.6+dip,r.z);M.premultiply(mt);
  skis[r.k].matrix.copy(M);skis[r.k].matrixWorldNeedsUpdate=true;
  const B=H.solve(conv(p),M),sk=C(kt.skin),m=C(kt.main),a=C(kt.acc),d=C(kt.suit),up=s.win>.5;
  let mo=r.air?.85:t<0?.12:.28;if(up)mo=.75+.2*Math.sin(t*9+performance.now()/200);if(s.wipe>.5)mo=1;if(s.sad>.5)mo=.2;let brw=r.air?.35:-.35;if(up||s.wipe>.5)brw=.3;if(s.sad>.5)brw=.5;const bk=(performance.now()/1000+r.k*1.3)%2.7<.12?1:0;
  const PP=k=>[sk.r,sk.g,sk.b,2,m.r,m.g,m.b,0,d.r,d.g,d.b,mo,a.r,a.g,a.b,bk,0,0,.5,k,0,0,kt.eye,brw];P.set(r.k*3,B,PP(1));P.set(r.k*3+1,B,PP(2));P.set(r.k*3+2,B,PP(1));
  rh[r.k].matrix.copy(B[3]);gog[r.k].matrix.copy(B[3]);const L=[rh[r.k],gog[r.k]];
  if(kt.style=='pony'){const w=cl(r.speed/14);mt.makeRotationFromEuler(eu.set(lerp(-1.15,.12,w)+.22*Math.sin(t*13)*(.3+w*.7)-r.yr*0,.25*Math.sin(t*9)*w-r.yr*.3,0,'YXZ'));mt.setPosition(0,1.63,-.205);rtail.matrix.copy(B[3]).multiply(mt);L.push(rtail);}for(const h of L)h.matrixWorldNeedsUpdate=true;}
 // mirrored pass for reflections
 const rc=new THREE.PerspectiveCamera();rc.matrixAutoUpdate=false;rc.matrixWorldAutoUpdate=false;const FLIP=new THREE.Matrix4().makeScale(1,-1,1);const ff=gl.frontFace.bind(gl);let inv=false;gl.frontFace=m=>ff(inv?(m==gl.CW?gl.CCW:gl.CW):m);
 const oblique=(pr,plane)=>{const e=pr.elements,q=new THREE.Vector4((Math.sign(plane.x)+e[8])/e[0],(Math.sign(plane.y)+e[9])/e[5],-1,(1+e[10])/e[14]);const k=2/plane.dot(q);e[2]=plane.x*k;e[6]=plane.y*k;e[10]=plane.z*k+1;e[14]=plane.w*k;};
 const fr=new THREE.Frustum(),vp=new THREE.Matrix4(),pvp=new THREE.Matrix4();let first=true,fc=0;const prevP=[0,1,2,3].map(()=>V(0,0,0));
 const LR=new THREE.Vector3().crossVectors(V(0,1,0),SUN).normalize(),LU=new THREE.Vector3().crossVectors(SUN,LR);
 const tmp=V(0,0,0);
 S.reset=()=>{foam.reset();spray.clear();first=true;VSt.forEach(s=>{s.win=s.sad=s.wipe=s.stand=0;});};
 S.cut=()=>{first=true;};
 S.resize=(w,h)=>{cw=w;ch=h;size();};
 S.setTier=t=>{if(t===tier&&W)return;tier=t;scale=1;applyTier();};S.setScale=s=>{scale=s;size();};
 Object.defineProperties(S,{tier:{get:()=>tier},scale:{get:()=>scale},px:{get:()=>[W,Hh]}});
 S.foam=foam;S.spray=spray;S.cam=cam;S.rn=rn;S.RIG=RIG;S.crowd=crowd;
 S.event=(e,g)=>{const r=g.R[e.k];const q=Q.spray;if(e.type=='splash'||e.type=='land'||e.type=='wipe'){const m=e.type=='wipe'?1.7:e.type=='splash'?1.05:cl(e.v/9,.5,1.35);foam.ring(r.x+.6,r.z,m*.72,g.t);if((r.x-cam.position.x)**2+(r.z-cam.position.z)**2<120**2)spray.burst(r.x+.4,r.z,r.vx,r.vz,m,g.t,q);}
  if(e.type=='hop'){foam.ring(r.x,r.z,.45,g.t);spray.burst(r.x,r.z,r.vx,r.vz,.35,g.t,q);}if(e.type=='ring'){foam.ring(e.x,e.z,.8,g.t);spray.confetti(e.x,1,e.z,46,g.t,1);}if(e.type=='can')spray.confetti(e.x,.4,e.z,14,g.t,1);if(e.type=='finish'&&e.place==1){spray.confetti(FIN,8,MID,320*q,g.t,0);}};
 S.advance=(g,dt)=>{foam.rec(g.R,g.t);spray.frame(g.R,g.t,dt,Q.spray,cam.position);};S.scene=scene;
 /** draw one frame. o: {p,l,f,ro} camera, rush 0..1, flash, menu */
 S.frame=(g,o,dt,real)=>{fc++;const t=g.t,wt=o.wt??t;rn.info.reset();
  cam.position.copy(o.p);cam.up.set(0,1,0);let fov=o.f;if(cam.aspect<1.2)fov=2*Math.atan(Math.tan(o.f*Math.PI/360)*Math.min(1.55,1.35/cam.aspect))*180/Math.PI;cam.fov=fov;cam.lookAt(o.l);if(o.ro)cam.rotateZ(o.ro);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
  vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse);fr.setFromProjectionMatrix(vp);
  for(const r of g.R)pose(r,g,dt,o.menu);P.tex.needsUpdate=true;
  crowd.tick(real);crowd.cull(fr,cam.position,Q.dens);
  for(const b of scene.userData.buoys){b.pos.forEach((p,i)=>{const q=g.buoys[p[3]],x=q.x+q.ox,z=q.z+q.oz,hit=Math.exp(-q.hit*1.2);dd.position.set(x,waveH(x,z,wt)-(b===scene.userData.buoys[1]?.25:0),z);dd.rotation.set(.12*Math.sin(wt*2+i)+hit*Math.sin(q.hit*9)*.9,0,.12*Math.cos(wt*1.7+i)+hit*Math.cos(q.hit*8)*.7);dd.scale.setScalar(1);dd.updateMatrix();b.I.setMatrixAt(i,dd.matrix);});b.I.instanceMatrix.needsUpdate=true;}
  g.cans.forEach((c,i)=>{const s=(c.t>0?1-ss(0,.5,c.t):1)*ss(3.2,4.2,Math.hypot(c.x-cam.position.x,c.z-cam.position.z));dd.position.set(c.x,waveH(c.x,c.z,wt)+.72+.08*Math.sin(wt*2.5+i),c.z);dd.rotation.set(.32,wt*2.4+i,.12);dd.scale.setScalar(Math.max(s,.001));dd.updateMatrix();S.cansI.setMatrixAt(i,dd.matrix);dd.position.y-=.62;dd.rotation.set(0,0,0);dd.updateMatrix();S.ringI.setMatrixAt(i,dd.matrix);});S.cansI.instanceMatrix.needsUpdate=S.ringI.instanceMatrix.needsUpdate=true;
  g.rings.forEach((c,i)=>{const far=Math.hypot(c.x-cam.position.x,c.z-cam.position.z),s=Math.max(.001,(c.t>0?1-ss(0,.4,c.t):1)*ss(2.5,4,far)),y=waveH(c.x,c.z,wt);dd.scale.setScalar(s);dd.position.set(c.x,y+1.35+.1*Math.sin(wt*2.2+i),c.z);dd.rotation.set(0,Math.PI/2-c.a,0);dd.updateMatrix();S.hoop.setMatrixAt(i,dd.matrix);
   dd.rotation.set(0,Math.PI/2-c.a+.7*Math.sin(wt*2.4+i),0);dd.updateMatrix();S.bolt.setMatrixAt(i,dd.matrix);dd.position.y=y;dd.rotation.set(0,0,0);dd.scale.set(s,Math.max(s,.001),s);dd.updateMatrix();S.beam.setMatrixAt(i,dd.matrix);});
  for(const m of[S.hoop,S.bolt,S.beam])m.instanceMatrix.needsUpdate=true;S.beam.material.opacity=.5+.12*Math.sin(wt*4);
  {const p=scene.userData.line,a=p.geometry.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,waveH(FIN+a.getX(i),MID-a.getY(i),wt)-.15);a.needsUpdate=true;}
  for(const c of scene.userData.chev){const[x,z]=c.userData.b;c.position.y=waveH(x,z,wt)*.8;}
  {const d=scene.userData.duck;d.position.y=waveH(205,45,wt)*1.2-.2;d.rotation.z=.05*Math.sin(wt*.9);d.rotation.x=.05*Math.sin(wt*.7+1);}
  world.lights.forEach((m,i)=>{const go=t>=0,on=t>-1.8+i*.6;m.emissive.set(go?'#19ff5a':on?'#ff1c10':'#000');m.emissiveIntensity=go||on?4:0;m.color.set(go?'#0a3':'#300');});
  // shadows: snapped to the shadow map's own grid so edges do not crawl
  const ex=o.shEx||Q.ex,foc=tmp.copy(o.shF||g.R[o.who||0]);foc.y=0;const texel=2*ex/Q.shadow;{const a=foc.dot(LR),b=foc.dot(LU);foc.addScaledVector(LR,Math.round(a/texel)*texel-a).addScaledVector(LU,Math.round(b/texel)*texel-b);}
  sun.target.position.copy(foc);sun.position.copy(foc).addScaledVector(SUN,160);const sc=sun.shadow.camera;if(sc.right!==ex){sc.left=sc.bottom=-ex;sc.right=sc.top=ex;sc.near=20;sc.far=330;sc.updateProjectionMatrix();}sun.updateMatrixWorld();sun.target.updateMatrixWorld();
  const dir=S.dir=V(0,0,0).copy(o.l).sub(o.p).setY(0).normalize();
  foam.draw(g.R,t,cam.position.x+dir.x*38,cam.position.z+dir.z*38);S.advance(g,dt);
  water.U.s.value=wt;water.U.c.value.set(Math.round(cam.position.x+dir.x*13),0,Math.round(cam.position.z+dir.z*13));water.U.res.value.set(W,Hh);water.U.fo.value.copy(foam.o);
  g.R.forEach((q,i)=>{const h=Math.max(q.y,0);water.U.sh.value[i].set(q.x-SUN.x/SUN.y*h,q.z-SUN.z/SUN.y*h-.2,1.25+h*.12,q.x<9?0:.62/(1+h*.10));});
  rn.shadowMap.needsUpdate=true;const wet=[water.M,spray.M,sky.dome];
  if(Q.refl){wet.forEach(m=>m.visible=false);if(!Q.crowdRefl)crowd.all.forEach(m=>m.visible=false);
   rc.projectionMatrix.copy(cam.projectionMatrix);rc.matrixWorld.copy(FLIP).multiply(cam.matrixWorld);rc.matrixWorldInverse.copy(rc.matrixWorld).invert();
   const e=rc.matrixWorld.elements,pl=new THREE.Vector4(e[1],e[5],e[9],e[13]+.12);oblique(rc.projectionMatrix,pl);rc.projectionMatrixInverse.copy(rc.projectionMatrix).invert();
   rn.state.reset();inv=true;water.U.reT.value=null;rn.setRenderTarget(reRT);rn.setClearColor(0,0);rn.clear();rn.render(scene,rc);inv=false;rn.state.reset();water.U.reT.value=reRT.texture;wet.forEach(m=>m.visible=true);if(!Q.crowdRefl)crowd.all.forEach(m=>m.visible=true);}
  rn.setRenderTarget(main);rn.setClearColor(0,0);rn.clear();rn.render(scene,cam);
  pass(br,b1);bl.U.t.value=b1.texture;bl.U.d.value.set(4/W,0);pass(bl,b2);bl.U.t.value=b2.texture;bl.U.d.value.set(0,4/Hh);pass(bl,b1);
  bl.U.t.value=b1.texture;bl.U.d.value.set(0,0);pass(bl,b3);for(let i=0;i<2;i++){bl.U.t.value=b3.texture;bl.U.d.value.set((1+i*2)*8/W,0);pass(bl,b4);bl.U.t.value=b4.texture;bl.U.d.value.set(0,(1+i*2)*8/Hh);pass(bl,b3);}
  cp.U.iVP.value.copy(vp).invert();cp.U.pVP.value.copy(first?vp:pvp);cp.U.sc.value=cl(.55/60/Math.max(real_dt(real),.004),.1,1.2);cp.U.zb.value=.075*(o.rush||0);cp.U.fl.value=o.flash||0;cp.U.rs.value=o.streak||0;cp.U.tm.value=real;cp.U.asp.value=cw/ch;
  g.R.forEach((r,k)=>{cp.U.rp.value[k].set(r.x,r.y+.9,r.z,2.2);const q=prevP[k];if(first)cp.U.rd.value[k].set(0,0,0);else cp.U.rd.value[k].set(r.x-q.x,r.y-q.y,r.z-q.z);q.set(r.x,r.y,r.z);});
  pass(cp,null);pvp.copy(vp);first=false;};
 let lastReal=0;const real_dt=r=>{const d=r-lastReal;lastReal=r;return d>0&&d<.1?d:.016;};
 // turbo cans
 {const lab=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.fillStyle='#ff4b3e';x.fillRect(0,0,512,256);x.fillStyle='#fff';x.beginPath();x.moveTo(0,196);x.bezierCurveTo(130,130,200,250,512,160);x.lineTo(512,210);x.bezierCurveTo(220,290,130,180,0,238);x.fill();x.font='italic 900 124px "Saira Extra Condensed"';x.textAlign='center';for(const q of[128,384]){x.fillText('CORAL',q,112);}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
  const n=48,g1=new THREE.CylinderGeometry(.36,.36,1.05,24,1,true),B=new Bake();S.cansI=new THREE.InstancedMesh(g1,new THREE.MeshStandardMaterial({map:lab,roughness:.25,metalness:.1,emissive:'#ff4b3e',emissiveIntensity:.18}),n);
  const cap=new THREE.InstancedMesh((()=>{for(const q of[-1,1]){B.add(new THREE.CylinderGeometry(q>0?.27:.36,q>0?.36:.27,.09,24),'#e6ebf0',[0,q*.57,0]);}return B.geo();})(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.2,metalness:.5}),n);cap.instanceMatrix=S.cansI.instanceMatrix;
  const R=new Bake(),tr=new THREE.TorusGeometry(.62,.17,10,28);tr.rotateX(Math.PI/2);R.add(tr,'#fff',[0,0,0],[0,0,0],[1,1,1],(x,y,z,c)=>Math.floor((Math.atan2(z,x)/Math.PI+1)*4)%2?C('#fff'):C('#ffc83d'));S.ringI=new THREE.InstancedMesh(R.geo(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.4}),n);
  for(const m of[S.cansI,cap,S.ringI]){m.frustumCulled=false;m.castShadow=true;m.count=42;scene.add(m);}S.capI=cap;}
 // turbo rings: a hoop with a lightning bolt and a light beam that shows it from far away
 {const n=5,hp=new Bake(),to=new THREE.TorusGeometry(1.55,.17,12,44);hp.add(to,'#fff',[0,0,0],[0,0,0],[1,1,1],(x,y)=>Math.floor((Math.atan2(y,x)/Math.PI+1)*6)%2?C('#fff'):C('#c8ff3d'));
  const sh=new THREE.Shape();[[.18,1.0],[-.62,-.12],[-.08,-.12],[-.22,-1.0],[.62,.2],[.08,.2],[.42,1.0]].forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));const bg=new THREE.ExtrudeGeometry(sh,{depth:.16,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2});bg.translate(0,0,-.08);
  const cv=document.createElement('canvas');cv.width=4;cv.height=128;const x=cv.getContext('2d'),gr=x.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#000');gr.addColorStop(.6,'#333');gr.addColorStop(1,'#bbb');x.fillStyle=gr;x.fillRect(0,0,4,128);const cy=new THREE.CylinderGeometry(.75,.95,16,20,1,true);cy.translate(0,8,0);
  S.hoop=new THREE.InstancedMesh(hp.geo(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35,emissive:'#c8ff3d',emissiveIntensity:.35}),n);
  S.bolt=new THREE.InstancedMesh(bg,new THREE.MeshStandardMaterial({color:'#c8ff3d',roughness:.3,emissive:'#b6ff1a',emissiveIntensity:1.5}),n);
  S.beam=new THREE.InstancedMesh(cy,new THREE.MeshBasicMaterial({color:'#c8ff3d',map:new THREE.CanvasTexture(cv),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}),n);S.beam.renderOrder=4;
  for(const m of[S.hoop,S.bolt,S.beam]){m.frustumCulled=false;m.castShadow=m!==S.beam;scene.add(m);}}
 S.steps=async()=>{progress(1-7/total);try{await rn.compileAsync(scene,cam);}catch{}progress(1);};
 return S;}
