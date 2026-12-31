// The beach crowd, animated entirely on the GPU: poses are baked once into a texture and every person picks a row.
import * as THREE from 'three';
import * as H from './human.js';
import {Bake,sph,box,cyl,cl,lerp,C,rng} from './util.js';
import {bed,SAIL} from './world.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),NA=7,NF=96,PER=4;// acts, frames per act, seconds per loop
const W=2*Math.PI/PER;
// every rhythm is a whole number of beats per loop so the loop has no seam
const ACT=[t=>{const j=Math.max(0,Math.sin(t*W*4));return{hl:[.42,1.88+.08*j,.05],hr:[-.42,1.88+.08*j,.05],j:j*.24};},
 t=>({hl:[.42+.16*Math.sin(t*W*6),1.85,.08],hr:[-.34,.95,.12],j:Math.max(0,Math.sin(t*W*3))*.06}),
 t=>{const c=.03+.12*Math.abs(Math.sin(t*W*5));return{hl:[c,1.30,.32],hr:[-c,1.30,.32],j:0};},
 t=>({hl:[.33,.92,.12],hr:[-.32,1.70+.18*Math.sin(t*W*5),.12],j:Math.max(0,Math.sin(t*W*5))*.10}),
 t=>{const j=Math.abs(Math.sin(t*W*3));return{hl:[.22,1.86+.06*j,.12],hr:[-.22,1.86+.06*j,.12],j:j*.12};},
 t=>({hl:[.24,.92,.04],hr:[-.38+.1*Math.sin(t*W*5),1.82,.08],j:0}),
 t=>({hl:[.36+.18*Math.sin(t*W*4),1.84,.08],hr:[-.30,.98,.14],j:Math.max(0,Math.sin(t*W*4))*.12})];
function bakePoses(){const D=new Float32Array(42*NA*NF*4),I=new THREE.Matrix4();let o=0;
 for(let a=0;a<NA;a++)for(let f=0;f<NF;f++){const t=f/NF*PER,A=ACT[a](t),sway=.05*Math.sin(t*W*2),lift=A.j*.35;
  const B=H.solve({pelvis:V(sway*.5,.815-(A.j<.01?.03*Math.abs(Math.sin(t*W*2)):0)+A.j,0),pr:[.02,0,sway],cr:[-.04,0,-sway],hr:[-.06,.25*Math.sin(t*W),sway*1.5],hl:V(A.hl[0],A.hl[1]+A.j,A.hl[2]),hrh:V(A.hr[0],A.hr[1]+A.j,A.hr[2]),fl:V(.11,.08-lift*.3+A.j,-lift),fr:V(-.11,.08-lift*.1+A.j,-lift*.6),el:V(.8,-.35,-.55),er:V(-.8,-.35,-.55),kl:V(.1,0,1),kr:V(-.1,0,1),fp:lift*2,fy:.25},I);
  for(const b of B){const e=b.elements;for(let r=0;r<3;r++){D[o++]=e[r];D[o++]=e[4+r];D[o++]=e[8+r];D[o++]=e[12+r];}}}
 const t=new THREE.DataTexture(D,42,NA*NF,THREE.RGBAFormat,THREE.FloatType);t.needsUpdate=true;return t;}
const TW=12;
const VH=rigid=>`${rigid?'uniform float bone;uniform float colI;varying vec3 vCol;':'attribute vec4 bI,bW;'}attribute float aId;uniform highp sampler2D bT,pT;uniform float uT;varying vec3 vRest;flat varying vec4 q0,q1,q2,q3,q4,q5;int pRow;
mat4 bM(float b){int x=int(b)*3;vec4 a=texelFetch(bT,ivec2(x,pRow),0),c=texelFetch(bT,ivec2(x+1,pRow),0),d=texelFetch(bT,ivec2(x+2,pRow),0);
return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 sk;void rig(){int y=int(aId);vec4 P=texelFetch(pT,ivec2(6,y),0),M=texelFetch(pT,ivec2(7,y),0);pRow=int(M.y)*${NF}+int(mod((uT*M.w+M.z)*${(NF/PER).toFixed(1)},${NF}.));
${rigid?'sk=bM(bone);':'sk=bM(bI.x)*bW.x;if(bW.y>0.)sk+=bM(bI.y)*bW.y;if(bW.z>0.)sk+=bM(bI.z)*bW.z;if(bW.w>0.)sk+=bM(bI.w)*bW.w;'}
float c=cos(P.w)*M.x,s=sin(P.w)*M.x;sk=mat4(c,0.,-s,0., 0.,M.x,0.,0., s,0.,c,0., P.x,P.y,P.z,1.)*sk;}`;
export function buildCrowd(scene,T,world,tier){
 const poses=bakePoses(),r=rng(99),P=[],pick=a=>a[(r()*a.length)|0];
 const SK=['#f0ae80','#dd9560','#c98a5b','#a9683c','#7d4a2a','#5b341f','#f3b98c'],HC=['#1c1210','#2a1a12','#4a2a17','#7a4a22','#d9a94e','#b5522a','#111'],FC=['#ff5a4e','#ffc83d','#17b3d6','#ffffff','#ff7fb0','#2fbf87','#6a55e0','#ff8a2a','#103a5c','#e9f56a'];
 const mk=(x,y,z)=>{const fem=r()<.5?1:0,sk=C(pick(SK)),top=fem?(r()<.55?3:r()<.5?4:r()<.5?1:2):(r()<.42?0:r()<.35?1:r()<.5?2:5),bot=fem?(top==4?1:r()<.6?1:0):0;let t=C(pick(FC)),b=C(pick(FC)),a=C(pick(FC));if(fem&&top==3&&r()<.7)b=t.clone();if(a.equals(t))a=C('#fff');
  let h=fem?pick([2,2,3,3,4,5]):pick([0,0,0,1,5]);const q=r(),hat=q<.14?1:q<.28?2:0;if(hat&&(h==5||h==1||h==4))h=fem?2:0;
  P.push({x,y,z,fem,sk,top,bot,t,b,a,h,hat,hc:C(sk.r<.35?pick(['#120c0a','#1c1210']):pick(HC)),gl:r()<.3,act:pick([0,0,0,1,1,2,2,3,3,4,5,6]),ph:r()*PER,sp:.85+r()*.35,sc:(fem?.95:1.02)*(.95+r()*.1),pat:r(),eye:r()<.3?1:0,mo:.35+r()*.6,hcol:C(pick(FC)),off:[r(),r()],rank:r(),ry:cl(Math.atan2((r()-.5)*30,17-z),-1,1)+(r()-.5)*.5});};
 for(const s of world.seats)mk(s[0],s[1],s[2]);
 const near=x=>Math.exp(-(((x-190)/34)**2))+Math.exp(-(((x-355)/36)**2))+.75*Math.exp(-(((x-5)/30)**2))+.35;
 {const u=[];let n=0;while(u.length<1250&&n++<40000){const x=-50+r()*460,z=-3-Math.pow(r(),1.25)*(r()<.8?10:22);if(r()>near(x)||(((x>170&&x<216)||(x>336&&x<394))&&z<-13)||[62,262].some(q=>Math.abs(x-q)<2.4&&Math.abs(z+11)<2.4))continue;if(u.some(q=>(q[0]-x)**2+(q[1]-z)**2<.62))continue;u.push([x,z]);mk(x,bed(x,z),z);}
  for(let i=0;i<60;i++){const x=-30+r()*420,z=1+r()*2.4;mk(x,bed(x,z),z);}for(let i=0;i<16;i++)mk(-11.5+r()*8,2.71,(i%2?8.3:26.1)+r()*.4);}
 const N=P.length,D=new Float32Array(TW*N*4);P.forEach((o,i)=>{D.set([o.sk.r,o.sk.g,o.sk.b,o.top,o.t.r,o.t.g,o.t.b,o.bot,o.b.r,o.b.g,o.b.b,o.mo,o.a.r,o.a.g,o.a.b,0,o.off[0],o.off[1],o.pat,0,0,0,o.eye,.15,o.x,o.y,o.z,o.ry,o.sc,o.act,o.ph,o.sp,o.hc.r,o.hc.g,o.hc.b,1,o.hcol.r,o.hcol.g,o.hcol.b,1,1,1,1,1,.95,.87,.68,1],i*TW*4);});
 const pT=new THREE.DataTexture(D,TW,N,THREE.RGBAFormat,THREE.FloatType);pT.needsUpdate=true;
 const U={bT:{value:poses},pT:{value:pT},uT:{value:0},nT:{value:T.noise}},all=[];
 const mat=(depth,rigid)=>{const M=depth?new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}):new THREE.MeshStandardMaterial({roughness:.6});if(depth)M.side=THREE.DoubleSide;
  M.onBeforeCompile=s=>{Object.assign(s.uniforms,U);if(rigid){s.uniforms.bone={value:rigid.bone};s.uniforms.colI={value:rigid.col};}
   s.vertexShader=VH(!!rigid)+'\n'+(rigid&&!depth?'attribute vec3 vc;\n':'')+s.vertexShader.replace('#include <beginnormal_vertex>','rig();vec3 objectNormal=mat3(sk)*normal;')
    .replace('#include <begin_vertex>',(depth?'rig();':'')+'vec3 transformed=(sk*vec4(position,1.)).xyz;vRest=position;'+(rigid?(depth?'':'vCol=vc*texelFetch(pT,ivec2(int(colI),int(aId)),0).rgb;'):'{int y=int(aId);q0=texelFetch(pT,ivec2(0,y),0);q1=texelFetch(pT,ivec2(1,y),0);q2=texelFetch(pT,ivec2(2,y),0);q3=texelFetch(pT,ivec2(3,y),0);q4=texelFetch(pT,ivec2(4,y),0);q5=texelFetch(pT,ivec2(5,y),0);}'));
   if(!depth)s.fragmentShader=(rigid?'varying vec3 vCol;':'uniform sampler2D nT;varying vec3 vRest;flat varying vec4 q0,q1,q2,q3,q4,q5;'+H.PAINT)+'\n'+s.fragmentShader.replace('#include <color_fragment>',rigid?'diffuseColor.rgb=vCol;':'float ro;diffuseColor.rgb=paint(vRest,ro);');};
  M.customProgramCacheKey=()=>'cr'+!!depth+!!rigid;return M;};
 const add=(geo,max,shadow,rigid)=>{const g=new THREE.InstancedBufferGeometry();g.index=geo.index;for(const k in geo.attributes)g.setAttribute(k=='color'?'vc':k,geo.attributes[k]);if(rigid&&!g.attributes.vc)g.setAttribute('vc',new THREE.BufferAttribute(new Float32Array(geo.attributes.position.count*3).fill(1),3));
  const id=new THREE.InstancedBufferAttribute(new Float32Array(max),1);id.setUsage(THREE.DynamicDrawUsage);g.setAttribute('aId',id);g.instanceCount=0;const M=new THREE.Mesh(g,mat(0,rigid));if(shadow){M.castShadow=true;M.customDepthMaterial=mat(1,rigid);}M.receiveShadow=true;M.frustumCulled=false;M.ids=id;M.max=max;scene.add(M);all.push(M);return M;};
 return{P,U,all,add,tick(t){U.uT.value=t;},
  // geometry is added in steps so the loading bar can move
  build:[()=>{this_.b0=[0,1].map(f=>add(H.bodyGeo(!!f,.0235,false),90,true));},()=>{this_.b1=[0,1].map(f=>add(H.bodyGeo(!!f,.04,false),420,true));this_.b2=[0,1].map(f=>add(H.bodyGeo(!!f,.055,false),700,false));this_.b3=[0,1].map(f=>add(H.bodyGeo(!!f,.082,false),900,false));this_.b4=[0,1].map(f=>add(H.bodyGeo(!!f,.115,false),1400,false));},
   ()=>{const HS=['short','spiky','long','pony','bun','afro'],hr=(x,col=8)=>({bone:3,col:x??col});this_.h0=HS.map(h=>add(H.hairGeo(h,.029),300,true,hr()));this_.h1=HS.map(h=>add(H.hairGeo(h,.06),900,false,hr()));
    const tg=H.tailGeo(.022);tg.rotateX(-.95);tg.translate(0,1.63,-.2);this_.tail=add(tg,300,false,hr());
    const B=f=>{const b=new Bake();f(b);return b.geo();};
    this_.gl=add(B(B=>{for(const q of[-1,1]){B.add(sph(1,12,8),'#101014',[q*.068,1.522,.150],[0,q*.28,0],[.057,.046,.03]);B.add(box(.012,.014,.17),'#fff',[q*.178,1.53,.06],[0,q*.05,0]);}B.add(box(.05,.012,.012),'#fff',[0,1.53,.178]);}),400,false,{bone:3,col:10});
    this_.sh=add(B(B=>{B.add(cyl(.15,.195,.17,18),'#fff',[0,1.70,-.015],[-.1,0,0]);B.add(cyl(.33,.345,.018,20),'#fff',[0,1.625,-.02],[-.1,0,0]);B.add(cyl(.199,.202,.045,18),'#444',[0,1.648,-.02],[-.1,0,0]);}),500,true,{bone:3,col:11});
    this_.cap=add(B(B=>{B.add(new THREE.SphereGeometry(1,16,8,0,7,0,Math.PI/2),'#fff',[0,1.575,-.005],[-.08,0,0],[.196,.165,.196]);B.add(cyl(.13,.13,.016,16),'#fff',[0,1.585,.19],[.12,0,0],[1,1,1.05]);}),500,true,{bone:3,col:9});
    // hand flags run along the forearm, so they wave with it
    const fl=q=>{const g=B(B=>{B.add(cyl(.01,.01,.8,6),'#fff',[q*1.0,1.235,.03],[0,0,Math.PI/2]);for(const s of[-1,1]){const p=new THREE.PlaneGeometry(.34,.5,1,6),a=p.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,Math.sin(a.getY(i)*11)*.035);p.computeVertexNormals();B.add(p,'#fff',[q*1.23,1.235-.26,.03],[0,s>0?0:Math.PI,0]);}});return g;};
    this_.fr=add(fl(-1),320,false,{bone:7,col:9});this_.fl=add(fl(1),320,false,{bone:5,col:9});}],
  /** choose who is drawn, and at what detail, for this camera */
  cull(fr,cp,dens){const S=this_,sp=new THREE.Sphere(),far=dens<.5?2:dens<.8?1.35:1;if(!S.fr)return;for(const m of all)m.geometry.instanceCount=0;const put=(m,i)=>{const g=m.geometry;if(g.instanceCount<m.max)m.ids.array[g.instanceCount++]=i;};
   for(let i=0;i<N;i++){const o=P[i],dx=o.x-cp.x,dz=o.z-cp.z,d=Math.sqrt(dx*dx+dz*dz);if(d>290||d<1||o.rank>dens)continue;sp.center.set(o.x,o.y+1,o.z);sp.radius=6;if(!fr.intersectsSphere(sp))continue;
    const e=d*far,L=e<10?0:e<27?1:e<50?2:e<92?3:4;put([S.b0,S.b1,S.b2,S.b3,S.b4][L][o.fem],i);if(o.hat==2)put(S.cap,i);else if(o.hat==1)put(S.sh,i);put((e>24?S.h1:S.h0)[o.h],i);if(o.h==3&&d<90)put(S.tail,i);if(o.gl&&d<70)put(S.gl,i);if(o.act==5)put(S.fr,i);if(o.act==6)put(S.fl,i);}
   for(const m of all)m.ids.needsUpdate=true;}};
}
const this_={};
