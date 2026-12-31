import * as THREE from 'three';
import {WV} from './race.js';
const f=x=>x.toFixed(6);
export const WG=`float sd(float z){return .12+.88*smoothstep(-1.,16.,z)+.55*smoothstep(40.,72.,z);}
vec3 wv(vec2 p,float s){float h=0.;vec2 g=vec2(0.);float a;
${WV.map(w=>`a=${f(w[0])}*p.x+${f(w[1])}*p.y-${f(w[3])}*s;h+=${f(w[2])}*sin(a);g+=${f(w[2])}*cos(a)*vec2(${f(w[0])},${f(w[1])});`).join('\n')}
return vec3(h,g)*sd(p.y);}
float shoreW(float x){return sin(x*.035)*1.2+sin(x*.011+1.)*1.5;}`;
export const SUN=new THREE.Vector3(-.50,.40,.66).normalize();
export const SKY=`uniform sampler2D skyT;vec3 skyC(vec3 d){float v=clamp(d.y,0.,1.);return textureLod(skyT,vec2(atan(d.z,d.x)/6.2831853+.5,sqrt(v)),0.).rgb;}`;
export function makeSky(renderer,noise){ // bake sky and clouds to (azimuth, sqrt(elev))
 const rt=new THREE.WebGLRenderTarget(2048,512,{type:THREE.HalfFloatType,wrapS:THREE.RepeatWrapping,depthBuffer:false});
 const m=new THREE.ShaderMaterial({uniforms:{n:{value:noise},sun:{value:SUN}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 u;uniform sampler2D n;uniform vec3 sun;
 float N(vec2 p){return texture2D(n,p).r;}
 float dens(vec2 a,float b){ // a azimuth coords, b elevation 0..1
  float base=N(vec2(a.x*2.,b*1.4+.1))*.62+texture2D(n,vec2(a.x*7.,b*5.)).g*.30+texture2D(n,vec2(a.x*21.,b*15.)).r*.14;
  float cover=N(vec2(a.x+.37,.2))*.55+.28;float band=smoothstep(.015,.07,b)*(1.-smoothstep(.16,.42,b));
  return smoothstep(.74,.90,base*(.55+cover)+band*.17);}
 void main(){float az=(u.x-.5)*6.2831853,e=u.y*u.y;float c=sqrt(max(0.,1.-e*e));vec3 d=vec3(cos(az)*c,e,sin(az)*c);
 vec3 col=mix(vec3(.36,.24,.50),vec3(.016,.034,.15),pow(e,.46));col=mix(col,vec3(.92,.42,.36),exp(-e*11.)*.80);
 float s=max(dot(d,sun),0.);col+=vec3(1.,.55,.30)*(pow(s,6.)*.26+pow(s,60.)*.5);vec2 sq=vec2(u.x*420.,e*170.);vec2 sf=fract(sq)-.5;float sh=fract(sin(dot(floor(sq),vec2(12.9898,78.233)))*43758.5);col+=vec3(.9,.95,1.)*step(.972,sh)*(1.-smoothstep(.05,.30,length(sf)))*smoothstep(.10,.45,e)*(.5+sh*40.*(sh-.972));
 float k=dens(vec2(u.x,0.),e);float k2=dens(vec2(u.x+.003,0.),e+.022);float lit=clamp(1.-k2*.62+.15*(1.-k),0.,1.);
 vec3 cc=mix(vec3(.15,.12,.29),vec3(.74,.36,.40),lit);cc=mix(cc,vec3(.86,.42,.38),exp(-e*22.)*.6);
 col=mix(col,cc,k*.75);
 col+=vec3(14.,9.,5.)*smoothstep(.9993,.9998,s);
 gl_FragColor=vec4(col,1.);}`,depthTest:false});
 const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),sc=new THREE.Scene();sc.add(q);q.frustumCulled=false;renderer.setRenderTarget(rt);renderer.render(sc,new THREE.Camera());renderer.setRenderTarget(null);
 const dome=new THREE.Mesh(new THREE.SphereGeometry(3000,48,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{skyT:{value:rt.texture}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:SKY+'varying vec3 d;void main(){gl_FragColor=vec4(skyC(normalize(d)),1.);}'}));dome.frustumCulled=false;dome.renderOrder=-10;
 return{tex:rt.texture,dome};}
export function makeWater(T,sky,foam,refl,N=300){
 const N_=N,g=new THREE.BufferGeometry(),P=[],I=[];const w=i=>{const u=i/N*2-1;return Math.sign(u)*(Math.abs(u)*38+Math.pow(Math.abs(u),7)*2600);};
 for(let j=0;j<=N;j++)for(let i=0;i<=N;i++)P.push(w(i),0,w(j));for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i;I.push(a,a+N+1,a+1,a+1,a+N+1,a+N+2);}
 g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);
 const U={s:{value:0},c:{value:new THREE.Vector3()},nT:{value:T.noise},nM:{value:T.normal},skyT:{value:sky},foamT:{value:foam.texture},fo:{value:new THREE.Vector4()},reT:{value:refl.texture},res:{value:new THREE.Vector2()},sun:{value:SUN},useR:{value:1},sh:{value:[0,1,2,3].map(()=>new THREE.Vector4())}};
 const m=new THREE.ShaderMaterial({uniforms:U,transparent:true,vertexShader:WG+`uniform float s;uniform vec3 c;varying vec3 wp;uniform sampler2D foamT;uniform vec4 fo;
 void main(){vec3 p=position;p.xz+=c.xz;vec3 w=wv(p.xz,s);float far=1.-smoothstep(120.,500.,length(position.xz));p.y=w.x*far;vec2 fu=(p.xz-fo.xy)/fo.zw;if(fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.)p.y+=(texture2D(foamT,fu).g)*.55;wp=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:WG+SKY+`uniform float s;varying vec3 wp;uniform sampler2D nT,nM,foamT,reT;uniform vec4 fo;uniform vec2 res;uniform vec3 sun;uniform vec4 sh[4];uniform float useR;
 void main(){vec3 V=cameraPosition-wp;float D=length(V);V/=D;vec2 p=wp.xz;
  vec3 w=wv(p,s);vec2 g=w.yz*(1.-smoothstep(150.,600.,D));
  float f1=1.-smoothstep(15.,70.,D),f2=1.-smoothstep(80.,420.,D),da=min(sd(p.y),1.);
  vec2 a=(texture2D(nM,p*.031+s*vec2(.010,-.016)).xy+texture2D(nM,p*.047-s*vec2(.013,.011)).xy-1.)*.42*mix(.35,1.,f2);
  a+=(texture2D(nM,p*.13+s*vec2(-.03,-.028)).xy+texture2D(nM,p*.17+s*vec2(.035,-.02)).xy-1.)*.36*f2;
  a+=(texture2D(nM,p*.53+s*vec2(.07,-.05)).xy-.5)*.30*f1;
  g+=a*mix(.45,1.,da);
  vec2 fu=(p-fo.xy)/fo.zw;float fm=0.;if(fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.){vec2 e=vec2(1./1024.);vec3 t=texture2D(foamT,fu).rgb;fm=t.r;
   g+=vec2(texture2D(foamT,fu+vec2(e.x*2.,0.)).g-texture2D(foamT,fu-vec2(e.x*2.,0.)).g,texture2D(foamT,fu+vec2(0.,e.y*2.)).g-texture2D(foamT,fu-vec2(0.,e.y*2.)).g)*.9;}
  vec3 N=normalize(vec3(-g.x,1.,-g.y));float nv=max(dot(N,V),.03);
  float F=.02+.98*pow(1.-nv,5.);F=min(F,.72);
  vec3 R=reflect(-V,N);R.y=abs(R.y)+.02;vec3 sk=min(skyC(normalize(R)),vec3(1.4));
  vec2 su=gl_FragCoord.xy/res;su.y=1.-su.y;su.y=gl_FragCoord.y/res.y;vec4 re=texture2D(reT,clamp(su+vec2(N.x,-abs(N.z)*.4)*.09,.001,.999));
  vec3 rf=mix(sk,re.rgb,re.a*.92*useR);
  float q=p.y-shoreW(p.x);float dep=max(q*.11+w.x*.4,0.);
  vec3 body=mix(vec3(.16,.80,.74),vec3(.015,.50,.60),smoothstep(.2,2.2,dep));body=mix(body,vec3(.006,.25,.44),smoothstep(2.,9.,dep));body=mix(body,vec3(.004,.13,.32),smoothstep(9.,40.,dep));body*=vec3(.42,.36,.52);
  float ca=texture2D(nT,p*.11+s*vec2(.02,.015)+N.xz*.05).b*texture2D(nT,p*.13-s*vec2(.018,.02)).b;body+=vec3(.5,.8,.6)*ca*.55*(1.-smoothstep(.3,3.,dep))*f2;
  float cr=clamp(w.x*2.2+.35,0.,1.);body*=.78+.42*cr;body+=vec3(.0,.16,.13)*pow(clamp(1.-N.y,0.,1.)*3.,1.)*max(dot(V,-sun)+.6,0.);
  float shd=1.;for(int i=0;i<4;i++){vec2 d=(p-sh[i].xy)/sh[i].z;shd*=1.-sh[i].w*exp(-dot(d,d)*1.6);}body*=shd;
  vec3 col=mix(body*.92,rf,F);
  vec3 H=normalize(V+sun);float nh=max(dot(N,H),0.);col+=vec3(1.,.70,.45)*(pow(nh,420.)*9.+pow(nh,60.)*.22)*shd*(1.-smoothstep(300.,1400.,D)*.6);
  // foam
  float n1=texture2D(nT,p*.21+N.xz*.02).r,n2=texture2D(nT,p*.55+s*.02).b,n3=texture2D(nT,p*.9).g;
  float fo1=smoothstep(.0,.55,fm*1.55-(1.-n2)*.55-(1.-n1)*.45*(1.-fm));fo1=max(fo1,smoothstep(.72,1.,fm)*(.75+.25*n3));
  float lap=sin(p.x*.13+s*.9)*.35+sin(s*.8+p.x*.031)*.55;float sf=q-lap;
  float edge=(1.-smoothstep(.0,.55+n1*.9,abs(sf-.25)))*smoothstep(.25,.6,n2*.5+n1*.6);
  float br=0.;for(int i=0;i<2;i++){float o=4.5+float(i)*4.6-mod(s*.75,4.6);float ln=sin(p.x*.06+float(i)*2.+floor(s*.75/4.6))*1.1;br+=(1.-smoothstep(0.,.9,abs(q-o-ln)))*smoothstep(.52,.74,n1*.55+n2*.45)*smoothstep(9.,3.,q);}
  float wc=smoothstep(.30,.42,w.x+n1*.13-.02)*smoothstep(.45,.8,n2)*.55*smoothstep(14.,26.,p.y);
  float fa=clamp(max(max(fo1,edge),max(br*.8,wc)),0.,1.);
  col=mix(col,vec3(.86,.76,.86)*(.62+.38*max(dot(N,sun),0.))*mix(.75,1.,shd),fa);
  float fog=1.-exp(-D*.00065);col=mix(col,vec3(.56,.32,.42),fog*.85);
  float al=max(smoothstep(-.35,2.6,sf)*.72+.28*smoothstep(-.3,.2,sf),fa*step(-.6,sf));
  gl_FragColor=vec4(col,al);}`});
 const M=new THREE.Mesh(g,m);M.frustumCulled=false;M.renderOrder=2;return{M,U};}
