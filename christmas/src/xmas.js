// Everything that turns the beach final into the Christmas race: snow, fairy lights, trees, hats, presents, the sleigh.
import * as THREE from 'three';
import {Bake,box,cyl,sph,C,cl,rng} from './util.js';
const PI=Math.PI,V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const HAZE='vec3(.80,.62,.70)';
// ---- settled snow: anything facing up turns white
export function snowy(m,lo=.42,hi=.72){m.onBeforeCompile=s=>{
 s.vertexShader='varying float vUp;varying vec3 sP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n{vec4 q=vec4(position,1.);vec3 n=normal;\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;n=mat3(instanceMatrix)*n;\n#endif\nq=modelMatrix*q;sP=q.xyz;vUp=normalize(mat3(modelMatrix)*n).y;}');
 s.fragmentShader='varying float vUp;varying vec3 sP;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 float sn=smoothstep(${lo.toFixed(2)},${hi.toFixed(2)},vUp+.10*sin(sP.x*3.1+sin(sP.z*2.3)*1.7)*sin(sP.z*2.7+sP.y*1.9));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.95,1.),sn);`);};
 m.customProgramCacheKey=()=>'sn'+lo+hi;return m;}
// ---- fairy lights: one draw call of glowing points
export const BULB=['#ff3a2a','#ffc23a','#39e36b','#3aa0ff','#ff5ab4'].map(C),WARM=C('#ffb45a');
export class Lights{constructor(){this.p=[];this.c=[];this.n=0;}
 dot(x,y,z,c=WARM,s=1){this.p.push(x,y,z);this.c.push(c.r,c.g,c.b,s);this.n++;}
 // a sagging string between two points
 string(a,b,n,sag,warm,s=1){for(let i=0;i<n;i++){const t=(i+.5)/n;this.dot(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-sag*4*t*(1-t),a[2]+(b[2]-a[2])*t,warm?WARM:BULB[(this.n+i)%5],s);}}
 build(scene){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('col',new THREE.Float32BufferAttribute(this.c,4));
  const U={t:{value:0},h:{value:800}},M=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
   vertexShader:'attribute vec4 col;uniform float t,h;varying vec3 c;varying float w;void main(){vec4 q=modelViewMatrix*vec4(position,1.);float id=dot(position,vec3(7.3,3.1,5.7));float k=.85+.45*sin(t*2.6+id*9.);float d=max(-q.z,.1);gl_Position=projectionMatrix*q;float s=.80*col.a*h*projectionMatrix[1][1]*.5/d,m=2.6;w=min(1.,.25+s/m)*smoothstep(.6,2.5,d);gl_PointSize=min(max(s,m),h*.12);c=col.rgb*k*mix(1.,.8,smoothstep(80.,260.,d));}',
   fragmentShader:'varying vec3 c;varying float w;void main(){float d=length(gl_PointCoord-.5)*2.;float core=1.-smoothstep(.14,.30,d),halo=pow(max(0.,1.-d),2.6);gl_FragColor=vec4((c*4.+1.6)*core*w+c*halo*1.25*w,1.);}'}));
  M.frustumCulled=false;M.renderOrder=4;M.onBeforeRender=r=>{const q=r.getRenderTarget();U.h.value=q?q.height:800;M.material.uniformsNeedUpdate=true;};scene.add(M);this.U=U;return M;}}
// ---- a snow laden fir, 1 unit = 1 m tall before scaling by h
export function firGeo(){const B=new Bake();B.add(cyl(.035,.045,.16,7),'#5a3a26',[0,.07,0]);const N=6;
 for(let i=0;i<N;i++){const y=.13+i*.135,r=.34*(1-i/N)**.85+.035,h=.25-.012*i,S=11,P=[];for(let k=0;k<S*2;k++){const a0=k/(S*2)*2*PI+i,a1=(k+1)/(S*2)*2*PI+i,r0=k%2?r:r*.74,r1=k%2?r*.74:r,y0=k%2?-.03:.015,y1=k%2?.015:-.03;const a=[Math.cos(a0)*r0,y+y0,Math.sin(a0)*r0],b=[Math.cos(a1)*r1,y+y1,Math.sin(a1)*r1];P.push(0,y+h,0,...b,...a);P.push(0,y+.05,0,...a,...b);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();B.add(g,i%2?'#1f6b45':'#195a3b');}
 return B.geo();}
export function treeLights(L,x,y,z,h,n,s){for(let i=0;i<n;i++){const u=(i+.5)/n,yy=.15+u*.78,r=.33*(1-u)**.9+.02,a=u*h**.35*18;L.dot(x+Math.cos(a)*r*h,y+yy*h,z+Math.sin(a)*r*h,BULB[i%5],s);}}
// ---- Santa hat, sitting on a head whose crown is at y 1.72; the tail flops back
export function santaHat(B,red='#e0201c',S=16,R=9,k=1){const pts=[[0,1.690],[.004,1.775],[.03,1.86],[.095,1.925],[.185,1.925],[.262,1.86],[.292,1.755]],cw=.80,sw=-.60,cv=new THREE.CatmullRomCurve3(pts.map(p=>V(p[0],p[1],0))),P=[],ring=i=>{const u=i/R,c=cv.getPoint(u),t=cv.getTangent(u),r=k*(.176*(1-u)**.72+.022),o=[];for(let j=0;j<=S;j++){const a=j/S*2*PI,x=Math.cos(a)*r,q=Math.sin(a)*r;const X=c.x-t.y*q,Y=c.y+t.x*q;o.push([X*cw-x*sw,Y,X*sw+x*cw]);}return o;};
 let a=ring(0);for(let i=1;i<=R;i++){const b=ring(i);for(let j=0;j<S;j++)P.push(...a[j],...b[j],...b[j+1],...a[j],...b[j+1],...a[j+1]);a=b;}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();
 {const p=g.attributes.position,n=g.attributes.normal,m=new Map(),K=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(q=>Math.round(q*2e3)).join();for(let i=0;i<p.count;i++){const q=K(i),v=m.get(q)||m.set(q,V(0,0,0)).get(q);v.x+=n.getX(i);v.y+=n.getY(i);v.z+=n.getZ(i);}for(let i=0;i<p.count;i++){const v=m.get(K(i)).clone().normalize();n.setXYZ(i,v.x,v.y,v.z);}}
 B.add(g,red);const t=new THREE.TorusGeometry(.168*k,.044,Math.max(5,S/2|0),S);t.rotateX(PI/2);B.add(t,'#ffffff',[0,1.700,-.004],[-.16,0,0],[1,1.12,1.02]);B.add(sph(.062,S,S*.6|0),'#ffffff',[.295*cw,1.74,.295*sw]);}
// ---- presents in place of the cola cans
export function presentGeo(){const a=new Bake(),b=new Bake();a.add(box(.86,.72,.86),'#fff');a.add(box(.94,.2,.94),'#fff',[0,.36,0]);b.add(box(.2,.96,.965),'#fff',[0,.0,0]);b.add(box(.965,.96,.2),'#fff',[0,.0,0]);for(const q of[-1,1]){const t=new THREE.TorusGeometry(.17,.06,8,18);b.add(t,'#fff',[q*.17,.60,0],[0,0,q*.5],[1.15,.8,1.3]);}b.add(sph(.09,10,8),'#fff',[0,.52,0]);return[a.geo(),b.geo()];}
export function wreath(B){const r=rng(5);const to=new THREE.TorusGeometry(1.55,.2,9,60);B.add(to,'#1f8f4a',[0,0,0],[0,0,0],[1,1,1],()=>C('#1b7f42').lerp(C('#49c96a'),r()));for(let i=0;i<90;i++){const a=r()*7,t=r()*7,R=1.55+Math.cos(t)*.17;const c=new THREE.ConeGeometry(.09,.36,4);B.add(c,i%2?'#2aa455':'#176d39',[Math.cos(a)*R,Math.sin(a)*R,Math.sin(t)*.17],[t,a,r()*7]);}
 for(let i=0;i<22;i++){const a=i/22*2*PI,q=i%2?1:-1;B.add(sph(.085,9,7),i%3?'#ff2f24':'#ffd23a',[Math.cos(a)*1.55,Math.sin(a)*1.55,q*.21]);}
 for(const s of[-1,1])for(const q of[-1,1]){const t=new THREE.TorusGeometry(.2,.085,8,16);B.add(t,'#ff2a20',[q*.27,-1.5,s*.2],[0,0,q*.45],[1.35,.85,1]);B.add(box(.15,.55,.05),'#e01d15',[q*.16,-1.86,s*.2],[0,0,q*.3]);}for(const s of[-1,1])B.add(sph(.13,10,8),'#ff5a4e',[0,-1.5,s*.24]);}
export function snowman(B,x,y,z,ry,k){const c=Math.cos(ry),s=Math.sin(ry),A=(g,col,p,r=[0,0,0],sc=[1,1,1])=>B.add(g,col,[x+(p[0]*c+p[2]*s)*k,y+p[1]*k,z+(-p[0]*s+p[2]*c)*k],[r[0],r[1]+ry,r[2]],sc.map(q=>q*k)),W='#f3f7ff';
 A(sph(.62,20,14),W,[0,.5,0]);A(sph(.45,20,14),W,[0,1.3,0]);A(sph(.32,20,14),W,[0,1.92,0]);for(const q of[-1,1]){A(sph(.045,8,6),'#15171c',[q*.12,1.99,.285]);A(cyl(.025,.035,.75,6),'#6b4630',[q*.68,1.5,0],[0,0,-q*1.05]);}
 for(let i=0;i<3;i++)A(sph(.045,8,6),'#15171c',[0,1.12+i*.17,.44-.02*Math.abs(i-1)]);const n=new THREE.ConeGeometry(.06,.36,8);n.rotateX(PI/2);A(n,'#ff7a1a',[0,1.9,.44]);const t=new THREE.TorusGeometry(.29,.08,8,20);t.rotateX(PI/2);A(t,'#d8231d',[0,1.64,0]);A(box(.16,.5,.07),'#d8231d',[.16,1.38,.38],[-.2,0,.1]);
 A(cyl(.42,.42,.05,18),'#1a1c24',[0,2.18,0]);A(cyl(.26,.28,.42,18),'#1a1c24',[0,2.4,0]);A(cyl(.285,.29,.09,18),'#d8231d',[0,2.25,0]);}
// ---- falling snow: a box of flakes that follows the camera
export function makeSnow(scene,n){const r=rng(11),g=new THREE.InstancedBufferGeometry(),pl=new THREE.PlaneGeometry(1,1);g.index=pl.index;g.setAttribute('position',pl.attributes.position);const a=new Float32Array(n*4).map(()=>r());g.setAttribute('a',new THREE.InstancedBufferAttribute(a,4));g.instanceCount=n;
 const U={t:{value:0},c:{value:V(0,0,0)},cv:{value:V(0,0,0)}},M=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:U,
 vertexShader:`attribute vec4 a;uniform float t;uniform vec3 c,cv;varying vec2 u;varying float al;void main(){u=position.xy*2.;vec3 L=vec3(56.,22.,56.),v=vec3(.9+.5*a.w,-1.7-1.1*a.w,.5);vec3 b=a.xyz*L+v*t;b.x+=sin(t*1.1+a.w*40.)*.35;b.z+=cos(t*.9+a.w*70.)*.35;
  vec3 o=c-vec3(L.x*.5,0.,L.z*.5);o.y=max(c.y-7.,0.);vec3 p=o+mod(b-o,L);vec4 q=viewMatrix*vec4(p,1.);float d=-q.z;vec3 w=mat3(viewMatrix)*(v-cv)*.013;vec2 s=w.xy;float l=length(s);vec2 e=l>.0005?s/l:vec2(0.,1.),nn=vec2(-e.y,e.x);float sz=.05+.055*fract(a.w*17.);
  sz=max(sz,d*.0019);q.xy+=e*position.y*(sz+l)+nn*position.x*sz;gl_Position=projectionMatrix*q;al=smoothstep(1.3,3.2,d)*(1.-smoothstep(22.,30.,length(p-c)))*mix(1.,.5,min(1.,l*2.));}`,
 fragmentShader:'varying vec2 u;varying float al;void main(){float d=length(u);gl_FragColor=vec4(vec3(1.05,1.02,1.06),(1.-smoothstep(.45,1.,d))*al*.92);}'}));M.frustumCulled=false;M.renderOrder=6;scene.add(M);const lc=V(0,0,0),dv=V(0,0,0);let lt=0;
 return{M,frame(t,cp,cut){const dt=t-lt;lt=t;if(cut||dt<=0||dt>.2)U.cv.value.set(0,0,0);else{dv.copy(cp).sub(lc).divideScalar(dt);if(dv.length()>45)dv.set(0,0,0);U.cv.value.lerp(dv,.5);}lc.copy(cp);U.t.value=t;U.c.value.copy(cp);}};}
// ---- Santa, his sleigh and four pairs of reindeer, circling the bay
export function makeSleigh(scene){const B=new Bake(),G=new THREE.Group(),br='#7a4a2b',dk='#4d2d1a';
 const deer=(x,z,red)=>{B.add(sph(1,14,10),br,[x,0,z],[0,0,0],[.75,.38,.32]);B.add(cyl(.13,.2,.8,8),br,[x+.72,.42,z],[0,0,-.6]);B.add(sph(1,12,8),br,[x+1.1,.82,z],[0,0,-.25],[.34,.19,.17]);B.add(sph(red?.1:.06,8,6),red?'#ff2a1c':'#201512',[x+1.42,.76,z]);B.add(cyl(.03,.05,.22,6),'#fff',[x-.76,.14,z],[0,0,.7]);
  for(const q of[-1,1]){B.add(cyl(.05,.045,.85,6),dk,[x+.75,-.45,z+q*.15],[0,0,.9]);B.add(cyl(.05,.045,.85,6),dk,[x-.8,-.42,z+q*.15],[0,0,-.95]);for(const[a,b,l]of[[.95,1.2,.6],[.82,1.42,.34],[1.08,1.4,.34]])B.add(cyl(.02,.03,l,5),'#d9c09a',[x+a,b,z+q*(.12+(b-1)*.35)],[q*.55,0,a<.9?.5:a>1?-.5:0]);}};
 for(let i=0;i<4;i++)for(const q of[-1,1])if(i<3||1)deer(3.6+i*2.5,q*.62,i==3&&q==1);
 B.add(box(2.3,.75,1.3),'#c81e1a',[0,.1,0]);B.add(box(.35,1.3,1.35),'#c81e1a',[-1.15,.55,0],[0,0,.22]);B.add(box(2.4,.1,1.4),'#ffd23a',[0,.5,0]);B.add(sph(1,14,10),'#c81e1a',[1.2,.25,0],[0,0,0],[.5,.6,.62]);for(const q of[-1,1]){B.add(box(3.3,.09,.09),'#ffd23a',[.1,-.62,q*.6]);B.add(cyl(.05,.05,.5,6),'#ffd23a',[-.7,-.4,q*.6]);B.add(cyl(.05,.05,.5,6),'#ffd23a',[.7,-.4,q*.6]);B.add(cyl(.018,.018,9.5,5),'#3a2418',[6.2,.3,q*.62],[0,0,PI/2]);const t=new THREE.TorusGeometry(.4,.05,6,14,PI*1.1);B.add(t,'#ffd23a',[1.75,-.24,q*.6],[0,0,-1.6]);}
 B.add(sph(1,18,12),'#d8231d',[.1,1.0,0],[0,0,0],[.55,.68,.6]);B.add(sph(.32,16,12),'#f0b48a',[.18,1.78,0]);B.add(sph(1,14,10),'#fff',[.36,1.6,0],[0,0,0],[.26,.36,.3]);{const h=new Bake();santaHat(h,'#d8231d',12,7);const g=h.geo();B.add(g,'#fff',[.16,-1.35,0],[0,PI/2,0],[1.95,1.95,1.95],(x,y,z,c,i)=>new THREE.Color().fromBufferAttribute(g.attributes.color,i));}
 B.add(sph(1,14,10),'#8a5a34',[-.85,1.15,0],[0,0,0],[.6,.85,.6]);B.add(box(.5,.5,.5),'#2fbf5a',[-.6,1.95,.1],[.2,.4,.2]);B.add(box(.4,.4,.4),'#ffd23a',[-1.05,1.95,-.2],[.4,.1,.5]);
 const m=B.mesh({roughness:.6,emissive:'#ffffff',emissiveIntensity:.0});m.castShadow=false;m.frustumCulled=false;G.add(m);const L=new Lights();for(let i=0;i<70;i++){const u=i/70;L.dot(-1.6-u*17,-.3-u*1.6+Math.sin(i*2.1)*.55*u,Math.cos(i*3.7)*.9*u,WARM,1.5*(1-u)+.2);}for(const q of[-1,1])for(let i=0;i<8;i++)L.dot(-1.1+i*.33,.58,q*.72,BULB[i%5],.8);L.dot(3.6+7.5+1.45,.76,.62,BULB[0],2.4);L.build(G);scene.add(G);
 return{G,off:0,frame(t){const a=t*.115+2.15+this.off,x=245+175*Math.cos(a),z=40+95*Math.sin(a);G.position.set(x,27+3*Math.sin(t*.5),z);G.scale.setScalar(1.7);G.rotation.set(0,-Math.atan2(95*Math.cos(a),-175*Math.sin(a)),.06*Math.sin(t*1.4),'YXZ');L.U.t.value=t;}};}
