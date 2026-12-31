import * as THREE from 'three';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {Bake,box,cyl,sph,rng,ss,cl,lerp,C,canvasTex} from './util.js';
import {RAMPS,TONGUE,FIN,DECK,LANES,BUOYS,MID,HW,LAP,track} from './race.js';
export const LC=['#ffc21f','#ff5a4e','#17b3d6','#3ecf5e'];
const PI=Math.PI;
export const bed=(x,z)=>{const w=Math.sin(x*.035)*1.2+Math.sin(x*.011+1)*1.5;const q=z-w;return q>0?-q*.11-.02*q*ss(0,30,q):Math.min(-q*.085,2.6)+(q<-34?(-q-34)*.03:0);};
export const SAIL=['#ff5a4e','#ffc83d','#1fb6d5','#ffffff','#ff8fb1','#3ecf8e','#7a5cff'];
function stripes(a,b,n=8){const A=C(a),B=C(b);return(x,y,z)=>Math.floor((Math.atan2(z,x)/PI+1)*n/2)%2?A:B;}
function sign(txt,w,h,bg,fg,sub){return canvasTex(1024,Math.round(1024*h/w),(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.fillStyle=fg;g.font=`italic 900 ${H*.86}px Saira Extra Condensed`;g.textAlign='center';g.textBaseline='middle';const m=g.measureText(txt).width;const k=Math.min(1,W*.93/m);g.save();g.translate(W/2,H*.55);g.scale(k,1);g.fillText(txt,0,0);g.restore();});}
function hillMat(T){const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:1});m.onBeforeCompile=s=>{s.uniforms.nT={value:T.noise};s.vertexShader='varying vec3 wP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwP=position;');
 s.fragmentShader='varying vec3 wP;uniform sampler2D nT;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 hp=wP.xz*.012+wP.y*vec2(.009,.011);float fb=texture2D(nT,hp*.35).r,fg=texture2D(nT,hp*1.5).g,fh=texture2D(nT,hp*4.7).g;float tr=smoothstep(.30,.68,fg*.6+fh*.4);if(wP.y>6.)diffuseColor.rgb*=mix(.58,1.25,tr)*(.80+.4*fb);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.3,1.15,.6),smoothstep(.45,.75,fb)*.5);`);};return m;}
export function buildWorld(scene,T){
 const r=rng(42);const add=(m)=>{scene.add(m);return m;};
 // sand
 {const g=new THREE.PlaneGeometry(1100,130,360,80);g.rotateX(-PI/2);g.translate(180,0,-40);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,bed(x,z)+(z<-3?.05*Math.sin(x*1.3+z)*Math.sin(z*1.7):0));}g.computeVertexNormals();
  const m=new THREE.MeshStandardMaterial({color:'#f3d6a0',roughness:.95});m.onBeforeCompile=s=>{s.uniforms.nT={value:T.noise};s.vertexShader='varying vec3 wP;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwP=position;');
   s.fragmentShader='varying vec3 wP;uniform sampler2D nT;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float n=texture2D(nT,wP.xz*.06).r,n3=texture2D(nT,wP.xz*.55).g;diffuseColor.rgb*=.84+.2*n+.2*(n3-.5);float wet=1.-smoothstep(.02,.32,wP.y+n*.12);diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.60,.52),wet);`);};
  const M=add(new THREE.Mesh(g,m));M.receiveShadow=true;}
 // boardwalk, bars, hotels
 {const B=new Bake();B.add(box(620,.5,7),'#c79a66',[200,2.9,-41]);for(let i=0;i<310;i++)B.add(box(.06,.02,7),'#8d6a45',[-110+i*2,3.16,-41]);
  for(let i=0;i<156;i++){B.add(box(.12,1.0,.12),'#fff',[-110+i*4,3.6,-37.7]);}B.add(box(620,.09,.1),'#fff',[200,4.1,-37.7]);B.add(box(620,.06,.06),'#fff',[200,3.7,-37.7]);
  const cols=['#ff7f6b','#ffd166','#5cc8d8','#ff9ec4','#8fd694','#fff4e0','#b79bff','#ffb26b'];
  // beach huts / bars
  for(let i=0,x=-90;x<480;i++){const w=6+r()*4,c=cols[(r()*8)|0];B.add(box(w,3.4,4.5),c,[x+w/2,4.8,-47.5]);const rf=new THREE.CylinderGeometry(.1,1,1,4,1);rf.rotateY(PI/4);B.add(rf,['#fff','#e8573f','#2a9db0','#f2b632'][i%4],[x+w/2,7.2,-47.5],[0,0,0],[(w+1.6)*.71,1.7,4.6]);
   B.add(box(w*.7,1.4,.1),'#3a2f33',[x+w/2,4.9,-45.2]);const aw=box(1,1,1);const n=8;for(let k=0;k<n;k++)B.add(aw,k%2?'#fff':cols[(i*3+2)%8],[x+w/2-w*.4+w*.8*(k+.5)/n,5.9,-44.5],[.45,0,0],[w*.8/n,.06,1.7]);x+=w+2.5+r()*7;}
  // hotels
  for(let i=0,x=-140;x<560;i++){const w=16+r()*18,h=14+r()*30,c=['#fff6ea','#ffe0c7','#d9f1f2','#ffd9dc','#fbf0c6'][(r()*5)|0],z=-72-r()*24;const fl=Math.floor(h/3.4);
   B.add(box(w,h,14),c,[x+w/2,h/2+2,z]);for(let f=1;f<fl;f++){B.add(box(w+.8,.28,1.6),'#ffffff',[x+w/2,2+f*3.4,z+7.6]);B.add(box(w-.8,1.9,.1),'#3c7f98',[x+w/2,2+f*3.4+1.5,z+7.04]);const n=(w/3.4)|0;for(let k=0;k<=n;k++)B.add(box(.7,3.2,.5),c,[x+w*k/n,2+f*3.4+1.7,z+7.1]);}
   B.add(box(w*.5,2.4,8),'#ffffff',[x+w/2,h+3,z]);x+=w+6+r()*22;}
  add(B.mesh({roughness:.8}));}
 // green hills
 {const g=new THREE.PlaneGeometry(1700,360,150,34);g.rotateX(-PI/2);g.translate(200,0,-300);const p=g.attributes.position,c=new Float32Array(p.count*3);const n=(x,z)=>Math.sin(x*.011+1)*.5+Math.sin(x*.023+z*.013)*.3+Math.sin(x*.047-z*.03)*.14+Math.sin(x*.11+z*.09)*.06;
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);const h=ss(-120,-290,z)*(62+58*n(x,z))*(1+.35*ss(300,700,x));p.setY(i,Math.max(h,1)+(r()-.5)*4*ss(-130,-200,z));const q=C('#4f9a4a').lerp(C('#2f7d55'),cl(.5+n(x*2.3,z*2.1)*.9)).multiplyScalar(.85+r()*.3);c.set([q.r,q.g,q.b],i*3);}
  g.setAttribute('color',new THREE.BufferAttribute(c,3));g.computeVertexNormals();add(new THREE.Mesh(g,hillMat(T)));}
 // palms
 {const B=new Bake();let y=0,x=0;const seg=9;for(let i=0;i<seg;i++){const t=i/seg;B.add(cyl(.17-.075*t,.20-.075*t,1.02,8),i%2?'#a9825b':'#94704c',[1.5*t*t,.5+i*.97,0],[0,0,-.32*t]);}
  const tx=1.4,ty=9.0;for(let k=0;k<13;k++){const a=k/13*PI*2+(k%2)*.2,dr=.25+.5*((k*7)%5)/5,L=3.4+((k*3)%4)*.25,P=[],N=[];const n=11;const pt=t=>{const d=L*t*(1-.12*t);return[d,(1.0-dr)*d*.55-1.05*(d*d)/L*.62*(1+dr)];};
   for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,[d0,h0]=pt(t0),[d1,h1]=pt(t1);const w=(t)=>.78*Math.pow(Math.sin(PI*Math.min(1,.12+t*.88)),.7);for(const q of[-1,1]){const a0=[d0,h0,0],a1=[d1,h1,0],tip=[lerp(d0,d1,.5)+.42,Math.min(h0,h1)-.24*w(t0)-.05,q*w((t0+t1)/2)],t2=[d0+.38,h0-.20*w(t0)-.05,q*w(t0)*.96];const f=(u,v,s)=>q>0?P.push(...u,...s,...v):P.push(...u,...v,...s);f(a0,a1,tip);f(a0,tip,t2);}}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();B.add(g,k%2?'#3fa34d':'#5dbb4e',[tx,ty,0],[0,a,0]);}
  for(let k=0;k<4;k++)B.add(sph(.16,8,6),'#7a5230',[tx+Math.cos(k*1.6)*.25,ty-.2,Math.sin(k*1.6)*.25]);
  const pg=B.geo(),pm=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.75,side:THREE.DoubleSide}),spots=[];for(let q=-110;q<500;q+=7+r()*10)spots.push([q,-35.5-r()*1.5,.85+r()*.45]);for(let q=-90;q<470;q+=22+r()*26)spots.push([q,-24-r()*7,.8+r()*.35]);
  for(let q=0;q<90;q++)spots.push([-200+r()*800,-60-r()*8,1+r()*.5]);
  const I=new THREE.InstancedMesh(pg,pm,spots.length),d=new THREE.Object3D();spots.forEach((s,i)=>{d.position.set(s[0],Math.max(bed(s[0],s[1]),1)-.2,s[1]);d.rotation.set(0,r()*7,0);d.scale.setScalar(s[2]);d.updateMatrix();I.setMatrixAt(i,d.matrix);});I.receiveShadow=true;I.frustumCulled=false;add(I);}
 // umbrellas + towels + loungers
 {const B=new Bake();const U=(x,z,a,b)=>{const y=bed(x,z);B.add(cyl(.035,.035,2.5,6),'#fff',[x,y+1.2,z],[.08,0,.06]);const cg=new THREE.ConeGeometry(1.45,.62,16,1,true);B.add(cg,a,[x+.12,y+2.45,z+.1],[.08,0,.06],[1,1,1],stripes(a,b));};
  for(let i=0;i<170;i++){const x=-60+r()*470,z=-15-r()*16;if((x>172&&x<214&&z<-15)||(x>338&&x<392&&z<-13))continue;const a=SAIL[(r()*7)|0],b=r()<.6?'#ffffff':SAIL[(r()*7)|0];U(x,z,a,b);const y=bed(x+1.3,z+.6);B.add(box(.8,.03,1.8),SAIL[(r()*7)|0],[x+1.3,y+.03,z+.6],[.08,r()*.8-.4,0]);if(r()<.4){B.add(box(.65,.08,1.3),'#fff',[x-1.2,y+.32,z+.7]);B.add(box(.65,.08,.8),'#fff',[x-1.2,y+.58,z-.25],[.75,0,0]);}}
  // rope barrier flags at the waterline
  for(let x=-40;x<400;x+=5){const z=-2.2,y=bed(x,z);B.add(cyl(.04,.04,1.3,6),'#fff',[x,y+.6,z]);for(let k=0;k<5;k++){const t=(k+.5)/5,sy=y+1.15-.28*Math.sin(PI*t);const f=new THREE.BufferGeometry();f.setAttribute('position',new THREE.Float32BufferAttribute([-.3,0,0,.3,0,0,0,-.42,0, .3,0,0,-.3,0,0,0,-.42,0],3));f.computeVertexNormals();B.add(f,SAIL[(k+((x/5)|0)*5)%6],[x+5*t,sy,z],[(r()-.5)*.6,0,0]);}}
  add(B.mesh({side:THREE.DoubleSide,roughness:.8}));}
 // lifeguard towers, stands
 const seats=[];
 {const B=new Bake();for(const x of[62,262]){const z=-11,y=bed(x,z);for(const a of[-1,1])for(const b of[-1,1])B.add(cyl(.09,.09,2.6,6),'#fff',[x+a*1.2,y+1.2,z+b*1.0]);B.add(box(3.2,.16,2.8),'#e9e2d0',[x,y+2.4,z]);B.add(box(2.3,1.7,1.9),'#ff5a4e',[x,y+3.3,z-.3]);B.add(box(1.5,.8,.05),'#24414d',[x,y+3.5,z+.67]);B.add(box(2.9,.15,2.7),'#fff',[x,y+4.25,z-.1],[.08,0,0]);B.add(box(.05,1.2,.8),'#ffc83d',[x,y+4.9,z]);}
  for(const[x0,x1,z0,rows]of[[172,214,-16,9],[338,392,-14,11]]){const w=x1-x0,cx=(x0+x1)/2,y=bed(cx,z0);for(let i=0;i<rows;i++){B.add(box(w,.55+i*.55,.95),i%2?'#e9edf2':'#ffffff',[cx,y+.2+(.55+i*.55)/2,z0-i*.95]);B.add(box(w,.06,.4),i%2?'#1fb6d5':'#ff5a4e',[cx,y+.2+.55+i*.55+.03,z0-i*.95-.25]);for(let q=x0+.6;q<x1-.4;q+=.78+r()*.3)if(r()<.93)seats.push([q,y+.2+.55+i*.55,z0-i*.95+.12]);}
   const top=y+6.5+rows*.55,zb=z0-rows*.95;for(let q=x0;q<=x1+.1;q+=w/6)B.add(cyl(.12,.12,top-y,8),'#d5dbe2',[q,(top+y)/2,zb]);
   for(let k=0;k<14;k++)B.add(box(w/14,.12,rows*1.05),k%2?'#ffffff':'#ff5a4e',[x0+w*(k+.5)/14,top,zb+rows*.42],[-.10,0,0]);}
  add(B.mesh({roughness:.7}));}
 // start platform + slide
 {const B=new Bake();B.add(box(12,.35,19.6),'#f4f6f8',[-6,DECK-.18,17.25]);B.add(box(12.1,.5,19.8),'#1b2a41',[-6,DECK-.62,17.25]);for(let a=0;a<4;a++)for(const z of[8.2,14.2,20.2,26.3])B.add(cyl(.3,.3,8,10),'#c9d2dc',[-11+a*3.6,-1.6,z]);
  for(const [z,c]of LANES.map((z,i)=>[z,LC[i]])){const P=[],n=24;for(let i=0;i<n;i++){const x0=i/n*12.6,x1=(i+1)/n*12.6,y0=DECK*(1-ss(0,12.5,x0))-.03,y1=DECK*(1-ss(0,12.5,x1))-.03;for(const[z0,z1,q]of[[z-1.5,z+1.5,0]])P.push(x0,y0,z0,x1,y1,z1,x1,y1,z0,x0,y0,z0,x0,y0,z1,x1,y1,z1);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();B.add(g,'#ffffff',[0,0,0],[0,0,0],[1,1,1],(x,y,zz)=>C(c));
    for(const q of[-1.55,1.55])for(let i=0;i<n;i++){const x=(i+.5)/n*12.6,y=DECK*(1-ss(0,12.5,x)),sl=Math.atan2(DECK*(ss(0,12.5,x+.3)-ss(0,12.5,x-.3)),.6);B.add(box(.58,.34,.22),i%2?'#fff':c,[x,y+.08,z+q],[0,0,-sl]);}
    B.add(box(11,.03,2.6),c,[-6,DECK+.01,z]);B.add(box(.3,.035,2.6),'#fff',[-1.9,DECK+.015,z]);}
  // gantry
  for(const z of[7.7,26.8])B.add(box(.35,5.4,.35),'#1b2a41',[-.9,DECK+2.7,z]);B.add(box(.5,1.5,19.4),'#1b2a41',[-.9,DECK+5.6,17.25]);
  for(let i=0;i<7;i++){B.add(box(.06,1.05,.06),'#fff',[-11.8+i*1.9,DECK+.5,7.6]);B.add(box(.06,1.05,.06),'#fff',[-11.8+i*1.9,DECK+.5,26.9]);}for(const z of[7.6,26.9])B.add(box(11.6,.07,.07),'#fff',[-6.1,DECK+1.02,z]);
  add(B.mesh({roughness:.5}));
  for(const q of[-1,1]){const p=add(new THREE.Mesh(new THREE.PlaneGeometry(8.6,1.2),new THREE.MeshStandardMaterial({map:sign('SPLASH GP',8.6,1.2,'#1b2a41','#ffffff'),roughness:.5})));p.position.set(-.9+q*.27,DECK+5.6,17.25);p.rotation.y=q*PI/2;}
  // dock back to the beach
  const D=new Bake();D.add(box(3,.2,18),'#c79a66',[-10.5,1.9,-1.4]);for(let i=0;i<6;i++)for(const q of[-1.3,1.3])D.add(cyl(.12,.12,4,6),'#8d6a45',[-10.5+q,0,-8+i*2.6]);add(D.mesh());}
 const lights=[];for(let i=0;i<3;i++)for(const q of[1]){const m=new THREE.MeshStandardMaterial({color:'#200',emissive:'#000',roughness:.3});for(const side of[-1,1]){const M=add(new THREE.Mesh(sph(.34,20,14),m));M.position.set(-.9+side*.28,DECK+4.45,17.25+(i-1)*.95);}lights.push(m);}
 {const B=new Bake();B.add(box(.5,.95,3.1),'#0c1220',[-.9,DECK+4.45,17.25]);add(B.mesh());}
 // jump ramps
 for(const R of RAMPS)for(const[z,c]of R.zs.map((z,i)=>[z,R.zs.length>1?LC[i+1]:'#7a5cff'])){const B=new Bake(),n=18,L=R.x1-R.x0,w=R.w,D=Math.sign(L);const f=u=>R.h*Math.pow(Math.max(u,0),1.6);const A=C(c),W=C('#fff');
  {const g=new THREE.BufferGeometry(),a=R.x0-D*TONGUE,b=-.04-.4*TONGUE;g.setAttribute('position',new THREE.Float32BufferAttribute([a,b,z-w,a,b,z+w,R.x0,-.04,z+w,a,b,z-w,R.x0,-.04,z+w,R.x0,-.04,z-w],3));g.computeVertexNormals();B.add(g,'#fff');}
  for(let i=0;i<n;i++){const u0=i/n,u1=(i+1)/n,x0=R.x0+L*u0,x1=R.x0+L*u1,y0=f(u0)-.04,y1=f(u1)-.04,P=[];const q=(a,b,c,d)=>P.push(...a,...b,...c,...a,...c,...d);
   q([x0,y0,z-w],[x0,y0,z+w],[x1,y1,z+w],[x1,y1,z-w]);q([x0,-1,z+w],[x1,-1,z+w],[x1,y1,z+w],[x0,y0,z+w]);q([x1,-1,z-w],[x0,-1,z-w],[x0,y0,z-w],[x1,y1,z-w]);
   if(i==n-1)q([x1,-1,z+w],[x1,-1,z-w],[x1,y1,z-w],[x1,y1,z+w]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();
   B.add(g,c,[0,0,0],[0,0,0],[1,1,1],()=>i%6<3?A:W);}
  for(const q of[-1,1])for(let i=0;i<n;i++){const u=(i+.5)/n,sl=Math.atan(R.h*1.6*Math.pow(u,.6)/L);B.add(cyl(.17,.17,Math.abs(L)/n*1.15,10),i%2?'#ffc83d':'#fff',[R.x0+L*u,f(u)+.06,z+q*w],[0,0,PI/2+sl]);}
  B.add(cyl(.17,.17,2*w,10),'#ffc83d',[R.x1,R.h-.02,z],[PI/2,0,0]);
  const M=B.mesh({roughness:.4,side:THREE.DoubleSide});add(M);
  for(const q of[-1,1]){const p=add(new THREE.Mesh(new THREE.PlaneGeometry(4.2,.85),new THREE.MeshStandardMaterial({map:sign('SEND IT',4.2,.85,c,'#fff'),roughness:.4})));p.position.set(R.x1-2.3*D,.62,z+q*(w+.02));p.rotation.y=q<0?PI:0;}}
 // finish arch
 {const B=new Bake(),z0=MID-HW,z1=MID+HW,h=8.2,rr=.95;const seg=(a,b,n)=>{for(let i=0;i<n;i++){const t=(i+.5)/n;const p=[0,1,2].map(k=>lerp(a[k],b[k],t)),L=Math.hypot(...[0,1,2].map(k=>b[k]-a[k]))/n;B.add(cyl(rr,rr,L*1.02,20),i%2?'#ffffff':'#ff5a4e',p,a[1]==b[1]?[PI/2,0,0]:[0,0,0]);}};
  seg([FIN,-1,z0],[FIN,h,z0],7);seg([FIN,-1,z1],[FIN,h,z1],7);for(const z of[z0,z1])B.add(sph(rr*1.06,20,14),'#ffc83d',[FIN,h+.3,z]);seg([FIN,h+.3,z0],[FIN,h+.3,z1],11);
  add(B.mesh({roughness:.35}));
  const ch=canvasTex(1024,128,(g,w,H)=>{for(let i=0;i<32;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#111':'#fff';g.fillRect(i*32,j*32,32,32);}});
  for(const q of[-1,1]){let p=add(new THREE.Mesh(new THREE.PlaneGeometry(9.4,1.5),new THREE.MeshStandardMaterial({map:sign('FINISH',9.4,1.5,'#1b2a41','#fff'),roughness:.4})));p.position.set(FIN+q*1.02,h+.35,(z0+z1)/2);p.rotation.y=q*PI/2;
   p=add(new THREE.Mesh(new THREE.PlaneGeometry(19,1.0),new THREE.MeshStandardMaterial({map:ch,roughness:.5})));p.position.set(FIN+q*.3,h-1.15,(z0+z1)/2);p.rotation.y=q*PI/2;}
 }
 {const m=new THREE.MeshStandardMaterial({map:canvasTex(64,512,(g)=>{for(let i=0;i<4;i++)for(let j=0;j<32;j++){g.fillStyle=(i+j)%2?'#15171c':'#fff';g.fillRect(i*16,j*16,16,16);}}),roughness:.5});const p=add(new THREE.Mesh(new THREE.PlaneGeometry(1.6,19,1,28),m));p.rotation.x=-PI/2;p.position.set(FIN,.3,MID);p.renderOrder=3;scene.userData.line=p;}
 // buoys lining the lanes
 {const B=new Bake();B.add(sph(.55,16,12),'#ff7a1a',[0,.2,0],[0,0,0],[1,1.1,1]);B.add(cyl(.56,.56,.2,16),'#fff',[0,.3,0]);const mk=(B,k)=>{const pos=BUOYS.map((b,i)=>[...b,i]).filter(b=>b[2]==k);const I=new THREE.InstancedMesh(B.geo(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.35}),pos.length);I.castShadow=true;I.frustumCulled=false;add(I);return{I,pos};};
  const S=new Bake();S.add(cyl(.34,.62,1.5,14),'#ffd21f',[0,.75,0]);S.add(cyl(.49,.53,.3,14),'#fff',[0,.75,0]);S.add(cyl(.72,.72,.24,16),'#15223a',[0,.08,0]);S.add(sph(.2,10,8),'#ff5a4e',[0,1.62,0]);
  scene.userData.buoys=[mk(B,0),mk(S,1)];}
 // chevron boards round the outside of both hairpins
 {const tx=canvasTex(512,160,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#ff3b30';for(let i=-1;i<5;i++){const x=i*118;g.beginPath();g.moveTo(x,0);g.lineTo(x+60,0);g.lineTo(x+120,h/2);g.lineTo(x+60,h);g.lineTo(x,h);g.lineTo(x+60,h/2);g.fill();}});
  const m=new THREE.MeshStandardMaterial({map:tx,roughness:.5}),B=new Bake(),bk=new Bake();scene.userData.chev=[];
  for(const P of[34,46,58,70,82,94,LAP-398,LAP-386,LAP-374,LAP-362,LAP-350,LAP-338]){const t=track(P),q=-(HW+3.2),x=t.x-t.tz*q,z=t.z+t.tx*q,ry=Math.atan2(-t.tx,-t.tz)+PI/2+PI/2*0;
   const g=new THREE.Group();const p=new THREE.Mesh(new THREE.PlaneGeometry(5.2,1.6),m);p.position.y=1.75;p.castShadow=true;g.add(p);const b=new Bake();b.add(box(5.4,1.8,.12),'#15223a',[0,1.75,-.08]);for(const k of[-1,1])b.add(cyl(.62,.62,1.5,14),'#ffc83d',[k*1.7,.12,-.1],[0,0,PI/2]);for(const k of[-1,1])b.add(cyl(.07,.07,1.2,8),'#15223a',[k*1.7,.6,-.1]);g.add(b.mesh());g.position.set(x,0,z);g.rotation.y=Math.atan2(-t.tz*1,t.tx*1);g.lookAt(t.x-t.tx*9,0,t.z-t.tz*9);g.userData.b=[x,z];add(g);scene.userData.chev.push(g);}}
 // sponsor arch on the far leg
 {const P=214,t=track(P),B=new Bake(),h=7.6,rr=.85,W=HW;const seg=(a,b,n)=>{for(let i=0;i<n;i++){const u=(i+.5)/n,p=[0,1,2].map(k=>lerp(a[k],b[k],u)),L=Math.hypot(...[0,1,2].map(k=>b[k]-a[k]))/n;B.add(cyl(rr,rr,L*1.02,18),i%2?'#ffffff':'#1fb6d5',p,a[1]==b[1]?[PI/2,0,0]:[0,0,0]);}};
  seg([0,-1,-W],[0,h,-W],7);seg([0,-1,W],[0,h,W],7);seg([0,h+.3,-W],[0,h+.3,W],13);for(const q of[-W,W])B.add(sph(rr*1.06,18,12),'#ffc83d',[0,h+.3,q]);const M=add(B.mesh({roughness:.35}));
  for(const q of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(11,1.6),new THREE.MeshStandardMaterial({map:sign('CORAL COLA',11,1.6,'#ff5a4e','#fff'),roughness:.4}));p.position.set(q*.92,h+.35,0);p.rotation.y=q*PI/2;M.add(p);}M.position.set(t.x,0,t.z);M.rotation.y=Math.atan2(-t.tz,t.tx);}
 // the duck
 {const B=new Bake(),Y='#ffd21f';B.add(sph(1,36,24),Y,[0,1.05,0],[0,0,0],[2.5,1.45,1.9]);B.add(sph(1,20,14),Y,[-2.15,1.75,0],[0,0,.75],[1.0,.5,.8]);B.add(sph(1,32,22),Y,[1.35,3.05,0],[0,0,0],[1.25,1.2,1.2]);for(const q of[-1,1]){B.add(sph(1,20,14),'#f5bf0e',[-.25,1.45,q*1.72],[q*.2,0,.12],[1.25,.72,.32]);B.add(sph(.2,14,10),'#101318',[2.25,3.35,q*.62]);B.add(sph(.07,8,6),'#fff',[2.41,3.43,q*.62]);}
  B.add(sph(1,20,12),'#ff7a1a',[2.55,2.85,0],[0,0,-.12],[.75,.2,.62]);B.add(sph(1,20,12),'#f06a10',[2.45,2.66,0],[0,0,.1],[.6,.15,.5]);B.add(cyl(.95,1.0,.12,24),'#ff5a4e',[.95,2.25,0],[0,0,-.25]);
  const M=add(B.mesh({roughness:.28}));M.position.set(205,0,45);M.scale.setScalar(2.1);M.rotation.y=-2.2;scene.userData.duck=M;}
 // boats
 {const B=new Bake();const boat=(x,z,s,ry)=>{const h=new THREE.CylinderGeometry(1,.62,1,4,1);h.rotateY(PI/4);const m=(g,c,p,sc)=>{const v=new THREE.Vector3(...p).multiplyScalar(s).applyAxisAngle(new THREE.Vector3(0,1,0),ry);B.add(g,c,[x+v.x,v.y,z+v.z],[0,ry,0],sc.map(q=>q*s));};m(h,'#fff',[0,.7,0],[7,2,2.6]);m(box(1,1,1),'#1b2a41',[0,1.35,0],[9.6,.2,3.5]);m(box(1,1,1),'#fff',[-.6,2.5,0],[5,1.6,2.6]);m(box(1,1,1),'#24506a',[-.5,2.6,0],[5.1,.7,2.7]);m(box(1,1,1),'#fff',[-1,3.6,0],[3.2,.8,2.2]);};
  boat(120,104,1.1,.2);boat(215,112,1.6,-.3);boat(330,108,1.2,.15);boat(20,100,1.3,.5);boat(452,96,1.5,1.2);boat(262,120,1.2,.1);
  for(let i=0;i<9;i++){const x=-150+i*85+r()*40,z=170+r()*160,s=1.3+r();const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,1,0,0,13,0,6,1.6,0, 0,1,0,-4.5,1.6,0,0,11,0],3));g.computeVertexNormals();B.add(g,SAIL[i%7],[x,0,z],[0,r()-.5,0],[s,s,s]);B.add(box(9,1.2,2),'#fff',[x,.5,z],[0,0,0],[s,s,s]);}
  // headlands
  add(B.mesh({roughness:.45,side:THREE.DoubleSide}));
  const H=new Bake();for(const[x,z,a,b,c]of[[900,-60,260,95,150],[-520,-80,240,80,150],[1050,190,150,45,70],[-760,330,170,50,80]]){let g=new THREE.IcosahedronGeometry(1,14);g.deleteAttribute('uv');g.deleteAttribute('normal');g=mergeVertices(g,1e-4);const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=new THREE.Vector3().fromBufferAttribute(p,i);v.multiplyScalar(1+.12*Math.sin(v.x*9+x)*Math.sin(v.z*8)+.05*Math.sin(v.x*23)*Math.sin(v.y*19+z)*Math.sin(v.z*21));p.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();H.add(g,'#3f8f55',[x,-4,z],[0,0,0],[a,b,c],(X,Y)=>Y*b<7?C('#d9c39a'):C('#3f8f55').lerp(C('#6bb35a'),cl(Math.sin(X*31)*Math.sin(Y*27)*.5+.5)));}{const M=H.mesh();M.material=hillMat(T);M.castShadow=false;add(M);}}
 // banner boards on the beach
 {const t=[['ISLA BRAVA','#ff5a4e','#fff'],['SPLASH GP','#1b2a41','#fff'],['HOLD ON TIGHT','#ffc83d','#1b2a41'],['CORAL COLA','#fff','#ff5a4e'],['SEA YOU THERE','#17b3d6','#fff']];const ms=t.map(a=>new THREE.MeshStandardMaterial({map:sign(a[0],6,.95,a[1],a[2]),roughness:.7,side:THREE.DoubleSide}));
  for(let i=0,x=20;x<395;i++,x+=6.6){const p=add(new THREE.Mesh(new THREE.PlaneGeometry(6,.95),ms[i%5]));p.position.set(x,bed(x,-1.4)+.5,-1.4);p.castShadow=true;}}
 return{lights,seats};}
