// Wakes (drawn into a foam map that the water samples) and spray (particles that fly on the GPU).
import * as THREE from 'three';
import {cl,C} from './util.js';import {SAIL} from './world.js';
export const FW=120;
export function makeFoam(rn,size){
 const RT=new THREE.WebGLRenderTarget(size,size,{type:THREE.HalfFloatType,depthBuffer:false,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
 const N=14000,g=new THREE.BufferGeometry(),p=new Float32Array(N*2),a=new Float32Array(N*4);g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));g.setAttribute('q',new THREE.BufferAttribute(p,2).setUsage(THREE.DynamicDrawUsage));g.setAttribute('a',new THREE.BufferAttribute(a,4).setUsage(THREE.DynamicDrawUsage));
 const o=new THREE.Vector4(0,0,FW,FW),sc=new THREE.Scene(),cam=new THREE.Camera();
 const M=new THREE.Mesh(g,new THREE.ShaderMaterial({side:THREE.DoubleSide,depthTest:false,transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,uniforms:{o:{value:o}},vertexShader:'attribute vec4 a;attribute vec2 q;varying vec4 v;uniform vec4 o;void main(){v=a;gl_Position=vec4((q-o.xy)/o.zw*2.-1.,0.,1.);}',
  fragmentShader:'varying vec4 v;void main(){float g;if(v.w>.5){float d=length(v.xy);g=exp(-pow((d-.8)*6.,2.))+.55*(1.-smoothstep(.05,.7,d));g*=1.-smoothstep(.95,1.,d);gl_FragColor=vec4(g*v.z,g*v.z*.3,0.,1.);}else{g=exp(-v.x*v.x*3.);gl_FragColor=vec4(g*v.y,g*v.z,0.,1.);}}'}));M.frustumCulled=false;sc.add(M);
 const H=[[],[],[],[]],rings=[];let last=-9;
 const smp=(r,t)=>{const L=Math.max(r.speed,.1);return{t,x:r.x,z:r.z,fx:r.speed>1?r.vx/L:Math.cos(r.yaw),fz:r.speed>1?r.vz/L:Math.sin(r.yaw),sp:cl(r.speed/14),ok:r.wet&&r.speed>.6,w:cl(Math.abs(r.yr))};};
 return{tex:RT,o,reset(){for(const h of H)h.length=0;rings.length=0;last=-9;},ring(x,z,m,t){rings.push({x,z,m,t});if(rings.length>14)rings.shift();},
  rec(R,t){if(t-last>.055||t<last){last=t;R.forEach((r,k)=>{H[k].unshift(smp(r,t));while(H[k].length>108)H[k].pop();});}},
  draw(R,t,cx,cz){const cell=FW/size;cx=Math.round(cx/cell)*cell;cz=Math.round(cz/cell)*cell;o.x=cx-FW/2;o.y=cz-FW/2;
   let n=0;const vt=(x,z,A,B,Cc,D)=>{p[n*2]=x;p[n*2+1]=z;a[n*4]=A;a[n*4+1]=B;a[n*4+2]=Cc;a[n*4+3]=D;n++;};
   R.forEach((r,k)=>{if((r.x-cx)**2+(r.z-cz)**2>160**2)return;const h=[smp(r,t),...H[k]];
    const strip=(off,wd,amp,hgt,life)=>{let q=null;for(const s of h){const A=t-s.t;if(A>life)break;const nx=-s.fz,nz=s.fx,e=off(A),w=wd(A),c={ok:s.ok,x:s.x-1.3*s.fx+nx*e,z:s.z-1.3*s.fz+nz*e,nx:nx*w,nz:nz*w,f:amp(A)*s.sp*(1+.35*s.w),h:hgt(A)*s.sp};
      if(q&&q.ok&&c.ok&&n<N-60&&Math.abs(q.x-c.x)+Math.abs(q.z-c.z)<9){vt(q.x-q.nx,q.z-q.nz,-1.6,q.f,q.h,0);vt(q.x+q.nx,q.z+q.nz,1.6,q.f,q.h,0);vt(c.x+c.nx,c.z+c.nz,1.6,c.f,c.h,0);vt(q.x-q.nx,q.z-q.nz,-1.6,q.f,q.h,0);vt(c.x+c.nx,c.z+c.nz,1.6,c.f,c.h,0);vt(c.x-c.nx,c.z-c.nz,-1.6,c.f,c.h,0);}q=c;}};
    strip(()=>0,A=>.75+A*.42,A=>.92*Math.exp(-A*.5)*cl((5.8-A)*2),A=>-.10*Math.exp(-A*1.5),5.8);
    for(const q of[-1,1])strip(A=>q*(.55+A*2.1),A=>.42+A*.28,A=>.62*Math.exp(-A*1.2)*cl((3.2-A)*3),A=>.42*Math.exp(-A*.75)*cl((3.2-A)*3),3.2);});
   for(const s of rings){const A=t-s.t;if(A<0||A>4||n>N-7)continue;const Q=(1.6+5.2*(1-Math.exp(-A*1.3)))*s.m,f=1.5*Math.exp(-A*.75)*cl(4-A);for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])vt(s.x+i*Q,s.z+j*Q,i,j,f,1);}
   g.setDrawRange(0,n);for(const k of['q','a']){const b=g.attributes[k];b.clearUpdateRanges();b.addUpdateRange(0,n*b.itemSize);b.needsUpdate=true;}
   rn.setRenderTarget(RT);rn.setClearColor(0,0);rn.clear();rn.render(sc,cam);}};}
export function makeSpray(scene,T,cap){
 const g=new THREE.InstancedBufferGeometry(),pl=new THREE.PlaneGeometry(1,1);g.index=pl.index;g.setAttribute('position',pl.attributes.position);
 const A=['a','b','c'].map(n=>{const b=new THREE.InstancedBufferAttribute(new Float32Array(cap*4),4).setUsage(THREE.DynamicDrawUsage);g.setAttribute('i'+n,b);return b;});A[0].array.fill(-99);g.instanceCount=cap;
 const U={nT:{value:T.noise},t:{value:0},pal:{value:SAIL.map(q=>C(q))}};
 const M=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,side:THREE.DoubleSide,depthWrite:false,uniforms:U,
  // ia: position, birth · ib: velocity, life · ic: size, kind (0 mist, 1 drop, 2 confetti), seed, alpha
  vertexShader:`attribute vec4 ia,ib,ic;uniform float t;uniform vec3 pal[7];varying vec2 u;varying vec4 c;varying float sd,kd;void main(){u=position.xy;float b=t-ia.w,k=b/ib.w;kd=ic.y;sd=ic.z;gl_Position=vec4(2.,2.,2.,1.);if(b<0.||k>=1.)return;
   float dr=kd<.5?1.6:kd<1.5?.5:1.1,m=exp(-dr*b),e=(1.-m)/dr,G=kd<.5?4.:kd<1.5?9.8:0.;vec3 p=ia.xyz+ib.xyz*e;p.y-=kd<1.5?.5*G*b*b:1.5*b*b/(1.+b*.8);vec3 v=ib.xyz*m;v.y-=G*b;if(p.y<-.12)return;
   float sz=ic.x;if(kd<.5)sz+=b*1.35;float al=ic.w*(1.-k*k)*min(1.,b*30.);c=vec4(0.,.55+.4*fract(sd*7.),1.,al);
   vec4 q=viewMatrix*vec4(p,1.);vec3 w=mat3(viewMatrix)*v;vec2 a=w.xy;float L=length(a);a=L>.01?a/L:vec2(0.,1.);vec2 n=vec2(-a.y,a.x);
   if(kd<1.5)q.xy+=a*position.y*(sz+(kd>.5?L*.014:0.))+n*position.x*sz;else{float r=(sd+b*.6)*6.283;p.x+=sin(b*3.+sd*40.)*.2;q=viewMatrix*vec4(p,1.);q.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*sz*vec2(1.,abs(sin(b*7.+sd*90.))+.15);c=vec4(pal[int(mod(sd*70.,7.))],1.);}gl_Position=projectionMatrix*q;}`,
  fragmentShader:`varying vec2 u;varying vec4 c;varying float sd,kd;uniform sampler2D nT;void main(){if(kd>1.5){gl_FragColor=vec4(c.rgb,1.);return;}float d=length(u)*2.,a=1.-smoothstep(.35,1.,d);if(kd<.5){float n=texture2D(nT,u*.35+sd*7.).g;a*=smoothstep(.25,.75,n+.35-d*.4);}gl_FragColor=vec4(mix(vec3(.78,.88,.94),vec3(1.12,1.12,1.10),clamp(c.g+u.y*.6,0.,1.))*vec3(.84,.76,.86),a*c.a);}`}));
 M.frustumCulled=false;M.renderOrder=5;scene.add(M);
 let hd=0,cnt=0,st=0;const R=Math.random;
 const put=(x,y,z,t,vx,vy,vz,life,sz,kd,al)=>{const i=hd*4;A[0].array.set([x,y,z,t],i);A[1].array.set([vx,vy,vz,life],i);A[2].array.set([sz,kd,R(),al],i);hd=(hd+1)%cap;cnt++;};
 const flush=()=>{if(!cnt)return;const all=cnt>=cap;for(const b of A){if(all)b.clearUpdateRanges();else{if(st+cnt<=cap)b.addUpdateRange(st*4,cnt*4);else{b.addUpdateRange(st*4,(cap-st)*4);b.addUpdateRange(0,(st+cnt-cap)*4);}}b.needsUpdate=true;}st=hd;cnt=0;};
 return{M,clear(){A[0].array.fill(-99);A[0].clearUpdateRanges();A[0].needsUpdate=true;cnt=0;st=hd;},
  frame(rs,t,dt,q,cp){U.t.value=t;for(const r of rs){if(r.speed<3.5||r.x<11.5)continue;const d=Math.hypot(r.x-cp.x,r.z-cp.z);if(d>95)continue;const k=q*(d<25?1:d<50?.6:.3),fx=r.vx/r.speed,fz=r.vz/r.speed,sp=cl(r.speed/20);
    const em=(rate,f)=>{let n=rate*k*dt;n=(n|0)+(R()<n%1?1:0);while(n--)f(R()*dt);};const at=(lx,ly,lz,b)=>[r.x+fx*lz+fz*lx-r.vx*b,r.y+ly,r.z+fz*lz-fx*lx-r.vz*b];
    if(r.wet){em(900,b=>{const s=R()<.5?-1:1,bi=1+s*-Math.sin(r.lean)*1.6,P=at(s*.5,.12,.7-R()*1.3,b),f=.62+.2*R(),l=s*(1.8+3.6*R())*sp*Math.max(.3,bi);put(...P,t-b,fx*r.speed*f+fz*l,(1.1+2.9*R())*sp*Math.max(.4,bi),fz*r.speed*f-fx*l,.85,.03+.05*R()**2,1,.8);});
     em(800*(1+r.boost*.8),b=>{const P=at((R()-.5)*.3,.2,-1.6,b),f=.3+.28*R(),l=(R()-.5)*2.2;put(...P,t-b,fx*r.speed*f+fz*l,(2.2+4.4*R())*sp*(1+.35*r.boost),fz*r.speed*f-fx*l,1.15,.03+.06*R()**2,1,.8);});
     em(85,b=>{const P=at((R()-.5)*1.3,.15,-1.4+R()*1.4,b),f=.45+.2*R(),l=(R()-.5)*3.4;put(...P,t-b,fx*r.speed*f+fz*l,(.8+2.4*R())*sp,fz*r.speed*f-fx*l,1,.32+.6*R(),0,.28);});}
    else if(r.jump&&r.jump.t<1.2)em(220,b=>{const P=at((R()-.5),.2,-1.5+R()*2.6,b),f=.82+.1*R(),l=(R()-.5)*1.2;put(...P,t-b,fx*r.speed*f+fz*l,r.vy*.6+R()*1.5,fz*r.speed*f-fx*l,1,.025+.035*R(),1,.85);});}
   flush();},
  burst(x,z,vx,vz,m,t,q){const n=700*m*q|0;for(let i=0;i<n;i++){const pf=i%9==0,an=R()*6.283,h1=R(),rad=(1.6+4.6*h1)*Math.sqrt(m),up=(2+7.2*R()*(1-.4*h1))*Math.sqrt(m);put(x+Math.cos(an)*.6,.1,z+Math.sin(an)*.6,t+R()*.12,Math.cos(an)*rad+vx*.42,up,Math.sin(an)*rad+vz*.42,2.1,pf?.45+.7*R():.03+.085*R()**2,pf?0:1,pf?.34:.85);}},
  confetti(x,y,z,n,t,up){for(let i=0;i<n;i++)put(x+(R()-.5)*3,y,z+(R()-.5)*(up?3:16),t+R()*1.2,(R()-.5)*9,up?9+5*R():2.5*R(),(R()-.5)*9,7,.10+.05*R(),2,1);}};}
