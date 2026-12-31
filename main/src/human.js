import * as THREE from 'three';
import {smin,ell,cone,mesh} from './sdf.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
export const J={pelvis:V(0,.84,0),belly:V(0,.95,0),chest:V(0,1.05,0),head:V(0,1.31,0),sh:V(.165,1.235,0),el:V(.405,1.235,0),wr:V(.625,1.235,0),hip:V(.085,.80,0),kn:V(.09,.43,0),an:V(.09,.08,0)};
// bones: 0 pelvis 1 belly 2 chest 3 head 4 UAL 5 FAL 6 UAR 7 FAR 8 THL 9 SHL 10 FTL 11 THR 12 SHR 13 FTR
export const NB=14;
function bodySDF(fem,fist){return (x,y,z)=>{const ax=Math.abs(x);
 let d=ell(x,y,z,0,.84,-.005,fem?.152:.142,.115,.108);
 d=smin(d,ell(x,y,z,0,.985,0,fem?.108:.13,.15,fem?.085:.1),.07);
 d=smin(d,ell(x,y,z,0,1.135,0,fem?.132:.168,.125,fem?.095:.112),.07);
 if(fem)d=smin(d,ell(ax,y,z,.056,1.125,.062,.054,.054,.05),.03);
 d=smin(d,cone(ax,y,z,[0,1.225,0],[.15,1.232,0],.052,fem?.047:.058),.05);
 d=smin(d,cone(x,y,z,[0,1.2,0],[0,1.36,.01],.052,.05),.03);
 d=smin(d,cone(ax,y,z,[.15,1.235,0],[.405,1.235,0],fem?.046:.06,fem?.037:.046),.04);
 d=smin(d,cone(ax,y,z,[.405,1.235,0],[.625,1.235,0],fem?.037:.047,.029),.02);
 if(fist)d=smin(d,ell(ax,y,z,.69,1.232,.005,.058,.045,.052),.02);
 else{d=smin(d,ell(ax,y,z,.675,1.235,0,.05,.024,.042),.015);
  for(let i=0;i<4;i++)d=smin(d,cone(ax,y,z,[.70,1.235,-.03+i*.02],[.765-(i%3?0:.012),1.235,-.036+i*.024],.0135,.012),.006);
  d=smin(d,cone(ax,y,z,[.66,1.235,.035],[.71,1.24,.068],.015,.012),.012);}
 let l=cone(ax,y,z,[.085,.80,0],[.09,.43,0],fem?.084:.08,.054);
 l=smin(l,cone(ax,y,z,[.09,.43,0],[.09,.3,-.012],.052,.052),.03);
 l=smin(l,cone(ax,y,z,[.09,.3,-.012],[.09,.08,0],.05,.034),.03);
 l=smin(l,ell(ax,y,z,.093,.038,.05,.046,.036,.105),.03);
 d=smin(d,l,.03);
 // big cartoon head
 let h=ell(x,y,z,0,1.525,.0,.178,.195,.175);
 h=smin(h,ell(x,y,z,0,1.435,.03,.145,.105,.13),.08);
 h=smin(h,ell(x,y,z,0,1.475,.188,.026,.024,.032),.018);
 h=smin(h,ell(ax,y,z,.182,1.49,-.005,.022,.046,.034),.012);
 return smin(d,h,.02);};}
const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x);};
function skin(G){const P=G.attributes.position,n=P.count,I=new Float32Array(n*4),W=new Float32Array(n*4);
 for(let i=0;i<n;i++){const x=P.getX(i),y=P.getY(i),L=x>=0,ax=Math.abs(x),w={};const add=(b,v)=>{if(v>.001)w[b]=(w[b]||0)+v;};
  let arm=y>1.0?ss(.125,.19,ax):0; if(y>1.31)arm=0;
  const leg=(1-ss(.76,.86,y))*(1-arm);const tor=1-arm-leg;
  const f=ss(.37,.44,ax);add(L?4:6,arm*(1-f));add(L?5:7,arm*f);
  const k=1-ss(.38,.48,y),a=1-ss(.06,.11,y);add(L?8:11,leg*(1-k));add(L?9:12,leg*k*(1-a));add(L?10:13,leg*k*a);
  const b1=ss(.88,.98,y),b2=ss(.98,1.10,y),b3=ss(1.28,1.34,y);add(0,tor*(1-b1));add(1,tor*b1*(1-b2));add(2,tor*b2*(1-b3));add(3,tor*b3);
  const e=Object.entries(w).sort((p,q)=>q[1]-p[1]).slice(0,4);let s=0;e.forEach(q=>s+=q[1]);e.forEach((q,j)=>{I[i*4+j]=+q[0];W[i*4+j]=q[1]/s;});}
 G.setAttribute('bI',new THREE.BufferAttribute(I,4));G.setAttribute('bW',new THREE.BufferAttribute(W,4));return G;}
export function bodyGeo(fem,res,fist){return skin(mesh(bodySDF(fem,fist),[-.8,-.02,-.23],[.8,1.75,.25],res));}
export function vestGeo(fem,res){const f=bodySDF(fem,true);return skin(mesh((x,y,z)=>{const ax=Math.abs(x);
 let d=f(x,y,z)-.034; d=Math.max(d,y-1.262,.90-y,ax-(.165+.02*ss(1.1,1.2,y)));
 d=Math.max(d,.082-Math.hypot(x,(y-1.27)*1.0,z*.8-.03)); return d;},[-.27,.86,-.23],[.27,1.3,.25],res));}
export function shortsGeo(res){return skin(mesh((x,y,z)=>{const ax=Math.abs(x);
 let d=ell(x,y,z,0,.86,-.005,.165,.125,.13);d=smin(d,cone(ax,y,z,[.085,.8,0],[.1,.50,0],.1,.092),.05);return Math.max(d,y-.95,.50-y);},[-.27,.46,-.2],[.27,1,.2],res));}
// ---- hair & accessories, in rest coordinates (attached to head bone)
export function hairGeo(style,res){
 const n=(x,y,z,f)=>Math.sin(x*f)*Math.sin(y*f*1.1+1)*Math.sin(z*f*.9+2);
 const head=(x,y,z,o)=>ell(x,y,z,0,1.525,0,.178+o,.195+o,.175+o);
 const F={
 short:(x,y,z)=>Math.max(head(x,y,z,.018)+n(x,y,z,60)*.006,-(y-1.555-Math.max(0,-z)*2.+ (z>0?0:0)) -(z<.02?.12:0)),
 spiky:(x,y,z)=>{let d=Math.max(head(x,y,z,.016),1.57-y-(z<.04?.13:0));
   for(let i=0;i<16;i++){const a=i*2.4,r=.035+.0095*i,bx=Math.cos(a)*r,bz=Math.sin(a)*r*.95-.01,by=1.525+.19*Math.sqrt(Math.max(0,1-(bx*bx+bz*bz)/.032));d=smin(d,cone(x,y,z,[bx,by-.02,bz],[bx*1.35+.01,by+.075,bz*1.25-.05],.043,.007),.025);}return d;},
 long:(x,y,z)=>{let d=Math.max(head(x,y,z,.022),1.585-y-(z<.03?.15:0)-(Math.abs(x)>.13?.07:0));
   d=smin(d,Math.max(ell(x,y,z,0,1.40,-.09,.19,.27,.095),z-.035),.04);return d+Math.sin(x*70)*.004;},
 pony:(x,y,z)=>{let d=Math.max(head(x,y,z,.019),1.60-y-(z<.05?.14:0)-(z<.0?.08:0));d=smin(d,ell(x,y,z,0,1.63,-.185,.045,.045,.045),.015);
   return d+Math.sin(x*60)*.003;},
 bun:(x,y,z)=>{let d=Math.max(head(x,y,z,.018),1.60-y-(z<.05?.14:0)-(z<0?.08:0));return smin(d,ell(x,y,z,0,1.75,-.05,.075,.07,.075),.02);},
 afro:(x,y,z)=>Math.max(ell(x,y,z,0,1.60,-.03,.27,.25,.25)+n(x,y,z,75)*.009,-(ell(x,y,z,0,1.47,.17,.165,.15,.2))),
 };
 return mesh(F[style],[-.32,1.1,-.32],[.32,1.9,.3],res);}
export function tailGeo(res){ // ponytail, root at origin hanging to -z
 return mesh((x,y,z)=>smin(cone(x,y,z,[0,0,0],[0,-.02,-.16],.035,.058),cone(x,y,z,[0,-.02,-.16],[0,-.07,-.38],.058,.008),.03)+Math.sin(x*110)*.003,[-.09,-.16,-.42],[.09,.08,.06],res);}
// ---- pose solver ------------------------------------------------------
const m=()=>new THREE.Matrix4(),_x=V(),_y=V(),_z=V();
function basis(d,p,out){_y.copy(d).normalize();_x.crossVectors(p,_y);if(_x.lengthSq()<1e-8)_x.crossVectors(_z.set(.31,.2,.9),_y);_x.normalize();_z.crossVectors(_x,_y);return out.makeBasis(_x,_y,_z);}
const RB={};{const t=(k,d,p)=>RB[k]=basis(d,p,m()).clone().transpose();
 t('armL',V(1,0,0),V(0,0,-1));t('armR',V(-1,0,0),V(0,0,-1));t('leg',V(0,-1,0),V(0,0,1));}
const neg=k=>V(-J[k].x,J[k].y,J[k].z);
const JR={sh:neg('sh'),el:neg('el'),wr:neg('wr'),hip:neg('hip'),kn:neg('kn'),an:neg('an')};
const T1=m(),T2=m(),e1=new THREE.Euler();
function place(out,rot,restJ,pos){out.copy(rot).setPosition(0,0,0);T1.makeTranslation(-restJ.x,-restJ.y,-restJ.z);out.multiply(T1);T1.makeTranslation(pos.x,pos.y,pos.z);out.premultiply(T1);return out;}
function ik(root,target,l1,l2,pole){const d=target.clone().sub(root);let L=d.length();const mx=(l1+l2)*.998;if(L>mx){L=mx;}L=Math.max(L,Math.abs(l1-l2)+.02);d.normalize();
 const a=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-a*a));const p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();
 return{mid:root.clone().addScaledVector(d,a).addScaledVector(p,h),end:root.clone().addScaledVector(d,L)};}
const B=Array.from({length:NB},m);
/* pose p: pelvis:V, pr:[rx,ry,rz], cr:[..] chest extra, hr:[..] head (absolute local), hl/hr2 hand targets, fl/fr ankle targets, el/er elbow poles, kl/kr knee poles, foot pitch */
export function solve(p,M){
 const Rp=m().makeRotationFromEuler(e1.set(...p.pr,'YXZ')),Rc=m().makeRotationFromEuler(e1.set(p.pr[0]+p.cr[0],p.pr[1]+p.cr[1],p.pr[2]+p.cr[2],'YXZ')),Rb=m().makeRotationFromEuler(e1.set(p.pr[0]+p.cr[0]*.5,p.pr[1]+p.cr[1]*.5,p.pr[2]+p.cr[2]*.5,'YXZ')),Rh=m().makeRotationFromEuler(e1.set(...p.hr,'YXZ'));
 place(B[0],Rp,J.pelvis,p.pelvis);
 const jb=J.belly.clone().applyMatrix4(B[0]);place(B[1],Rb,J.belly,jb);
 const jc=J.chest.clone().applyMatrix4(B[1]);place(B[2],Rc,J.chest,jc);
 const jh=J.head.clone().applyMatrix4(B[2]);place(B[3],Rh,J.head,jh);
 const limb=(side,iu)=>{const L=side==='L',S=L?J:JR;const sh=S.sh.clone().applyMatrix4(B[2]);const tg=L?p.hl:p.hrh,po=L?p.el:p.er;
  const r=ik(sh,tg,.24,.22,po),d1=r.mid.clone().sub(sh),d2=r.end.clone().sub(r.mid);const R=RB['arm'+side];
  place(B[iu],basis(d1,po,T2).clone().multiply(R),S.sh,sh);
  place(B[iu+1],basis(d2,po,T2).clone().multiply(R),S.el,r.mid);};
 limb('L',4);limb('R',6);
 const lg=(L,iu)=>{const S=L?J:JR;const hp=S.hip.clone().applyMatrix4(B[0]);const tg=L?p.fl:p.fr,po=L?p.kl:p.kr;const r=ik(hp,tg,.37,.35,po);
  const d1=r.mid.clone().sub(hp),d2=r.end.clone().sub(r.mid);
  place(B[iu],basis(d1,po,T2).clone().multiply(RB.leg),S.hip,hp);place(B[iu+1],basis(d2,po,T2).clone().multiply(RB.leg),S.kn,r.mid);
  place(B[iu+2],m().makeRotationFromEuler(e1.set(p.fp||0,(L?1:-1)*(p.fy??.15),0,'YXZ')),S.an,r.end);};
 lg(true,8);lg(false,11);
 for(const b of B)b.premultiply(M);
 return B;}
const _t=V();
// ---- GPU crowd system -------------------------------------------------
export const TW=50;
export class People{
 constructor(max){this.max=max;this.data=new Float32Array(TW*max*4);this.tex=new THREE.DataTexture(this.data,TW,max,THREE.RGBAFormat,THREE.FloatType);this.tex.needsUpdate=true;}
 set(row,B,P){const d=this.data;let o=row*TW*4;for(const b of B){const e=b.elements;for(let r=0;r<3;r++){d[o++]=e[r];d[o++]=e[4+r];d[o++]=e[8+r];d[o++]=e[12+r];}}
  o=(row*TW+42)*4;d.set(P,o);}
}
const VH=`attribute vec4 bI,bW;attribute float aId;uniform highp sampler2D bT;varying vec3 vRest;
flat varying vec4 q0,q1,q2,q3,q4,q5;
mat4 bM(float b){int x=int(b)*3,y=int(aId);vec4 a=texelFetch(bT,ivec2(x,y),0),c=texelFetch(bT,ivec2(x+1,y),0),d=texelFetch(bT,ivec2(x+2,y),0);
return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 sk;`;
const SK=`sk=bM(bI.x)*bW.x;if(bW.y>0.)sk+=bM(bI.y)*bW.y;if(bW.z>0.)sk+=bM(bI.z)*bW.z;if(bW.w>0.)sk+=bM(bI.w)*bW.w;`;
export const PAINT=`
float n2(vec2 p){return texture2D(nT,p).r;}
vec3 paint(vec3 p,out float ro){
 vec3 skin=q0.rgb,top=q1.rgb,bot=q2.rgb,acc=q3.rgb;float st=q0.a,sb=q1.a,mo=q2.a,blink=q3.a;float kind=q4.w;ro=.62;
 vec3 c=skin;float ax=abs(p.x);
 float neck=step(.075+max(0.,1.24-p.y)*.3,length(p.xz*vec2(1.,.9)));
 if(kind>1.5){ // vest
  ro=.55;c=top;float s=abs(p.y-1.02);if(s<.017||abs(p.y-1.11)<.017){c=vec3(.03);if(ax<.03&&p.z>0.)c=acc;}
  if(ax<.006&&p.z>0.)c=vec3(.02);
  if(ax>.10&&ax<.125)c=vec3(.95);
  if(p.z<0.&&ax<.09&&abs(p.y-1.09)<.09)c=vec3(.95);
  if(p.y<.925||p.y>1.25)c=vec3(.04);
  return c;}
 if(kind>.5){ // rider body + shorts
  if(p.y>.9&&p.y<1.285&&ax<.60&&neck>0.){c=bot;if(ax>.2)c=mix(bot,vec3(.96),step(.5,fract((ax-.2)*5.)) *step(.27,ax)*step(ax,.40));}
  if(p.y<=.97&&p.y>.45){c=acc;if(ax>.13)c=mix(acc,top,step(abs(p.z+(.7-p.y)*.35),.035));if(p.y<.525)c=top;}
  if(ax>.60&&p.y>1.1&&p.y<1.35){c=vec3(.035);if(ax<.63)c=top;}
  if(p.y<.13){c=vec3(.05);if(p.y<.022)c=top;}
 }else{
  float pat=n2(p.xy*1.9+q4.xy);float stripe=step(.5,fract(p.y*13.));
  bool B=false;
  if(sb<.5){if(p.y>.5&&p.y<.925&&ax<.4){c=bot;B=true;if(q4.z>.6)c=mix(bot,acc,smoothstep(.52,.56,pat));else if(ax>.125)c=acc;if(p.y>.90||p.y<.52)c=acc;}}
  else if(sb<1.5){if(p.y<.92&&p.y>.735+.95*ax){c=bot;B=true;if(p.y>.905)c=acc;}}
  else {if(p.y>.62&&p.y<.93&&ax<.4){c=bot;B=true;if(p.y>.905)c=acc;}}
  if(p.y>.9&&p.y<1.3&&neck>0.&&!B){
   if(st<.5){}
   else if(st<1.5){if(ax<.125+max(0.,1.16-p.y)*1.5&&(p.y<1.19||ax>.055)){c=top;if(q4.z<.35)c=mix(top,acc,stripe);}}
   else if(st<2.5){if(ax<.30){c=top;if(q4.z<.3)c=mix(top,acc,stripe);if(ax>.285||p.y<.925)c=acc;if(q4.z>.65&&p.z>0.&&length(p.xy-vec2(0.,1.1))<.06)c=acc;}}
   else if(st<3.5){float d=length(vec2(ax-.056,p.y-1.122));if(ax<.17&&((p.z>0.&&d<.056)||abs(p.y-1.092)<.011||(abs(ax-.07)<.008&&p.y>1.12)))c=top;if(p.z>.03&&d<.056&&d>.047)c=acc;}
   else if(st<4.5){if(p.y<1.165&&ax<.17||(abs(ax-.075)<.014&&p.y>1.1)){c=top;if(q4.z>.5)c=mix(top,acc,smoothstep(.53,.56,pat));}}
   else {if(ax<.32){c=mix(top,acc,smoothstep(.5,.53,pat));c=mix(c,vec3(1.,.95,.8),smoothstep(.62,.64,n2(p.yx*2.7+.3)));if(p.z>0.&&ax<.008)c*=.5;}}
  }
  if(st>3.5&&st<4.5&&B)c=q4.z>.5?mix(top,acc,smoothstep(.53,.56,pat)):top;
  if(p.y<.016)c=acc;
 }
 if(p.y>1.33&&p.z>0.){ // face
  vec2 f=vec2(ax,p.y-1.525);
  c=mix(c,vec3(.95,.32,.25),.28*smoothstep(.05,.0,length((f-vec2(.105,-.065))*vec2(.8,1.))));
  vec2 e=f-vec2(.066,-.006);float sx=sign(p.x);
  float bl=mix(1.,.1,blink);float de=length(e/vec2(.037,.050*bl));
  float w=fwidth(de)*.8;
  float lash=length((e-vec2(.0,.005))/vec2(.0415,.0535*bl));
  c=mix(c,vec3(.03,.015,.015),1.-smoothstep(1.-w,1.+w,lash));
  if(blink<.6){c=mix(c,vec3(.97),1.-smoothstep(1.-w,1.+w,de));
   vec2 g=vec2(p.x-sx*.066,f.y+.006)-vec2(-sx*.006,0.)-q5.xy*vec2(.011,.013);
   float di=length(g);float a=1.-smoothstep(1.-w,1.+w,de);
   c=mix(c,mix(q5.z>.5?vec3(.05,.35,.55):vec3(.22,.10,.04),vec3(.02),smoothstep(.021,.012,di)*.0+step(di,.0135)),a*(1.-smoothstep(.0235,.0255,di)));
   c=mix(c,vec3(1.),a*(1.-smoothstep(.006,.008,length(g-vec2(.008,.010)))));}
  float br=q5.w; // brow angle
  vec2 b=f-vec2(.068,.075+mo*.012);b.y-= (b.x)*br-b.x*b.x*7.;
  c=mix(c,q4.xyz*0.+vec3(.07,.035,.02),(1.-smoothstep(.008,.0105,abs(b.y)))*step(abs(b.x),.038));
  // mouth
  vec2 mm=f-vec2(0.,-.095);float mw=.052+.012*mo;float yy=mm.y-mm.x*mm.x*6.;
  float up=.006,lo=-(.008+.062*mo)*(1.-pow(min(mm.x/mw,1.),2.));
  if(mm.x<mw){if(yy<up&&yy>lo-.006){c=vec3(.30,.05,.05);if(yy<up-.003&&yy>lo){c=vec3(.33,.03,.04);if(yy>-.014)c=vec3(.98);if(yy<lo+.022*mo)c=vec3(.9,.35,.35);}}}
 }
 return c;}`;
export function peopleMat(P,noise,depth){
 const M=depth?new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}):new THREE.MeshStandardMaterial({roughness:.6});
 M.side=depth?THREE.DoubleSide:THREE.FrontSide;
 M.onBeforeCompile=s=>{s.uniforms.bT={value:P.tex};s.uniforms.nT={value:noise};
  s.vertexShader=VH+"\n"+s.vertexShader.replace('#include <beginnormal_vertex>',SK+'vec3 objectNormal=mat3(sk)*normal;')
   .replace('#include <begin_vertex>',(depth?SK:'')+`vec3 transformed=(sk*vec4(position,1.)).xyz;vRest=position;{int y=int(aId);q0=texelFetch(bT,ivec2(42,y),0);q1=texelFetch(bT,ivec2(43,y),0);q2=texelFetch(bT,ivec2(44,y),0);q3=texelFetch(bT,ivec2(45,y),0);q4=texelFetch(bT,ivec2(46,y),0);q5=texelFetch(bT,ivec2(47,y),0);}`);
  if(!depth)s.fragmentShader=`uniform sampler2D nT;varying vec3 vRest;flat varying vec4 q0,q1,q2,q3,q4,q5;`+PAINT+"\n"+s.fragmentShader
   .replace('#include <color_fragment>','float ro;diffuseColor.rgb=paint(vRest,ro);')
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=ro;')
   .replace('#include <opaque_fragment>',`{float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*rim*.55;}
#include <opaque_fragment>`);};
 M.customProgramCacheKey=()=>'ppl'+!!depth;return M;}
export function crowdMesh(P,geo,noise,max){const g=new THREE.InstancedBufferGeometry();g.index=geo.index;for(const k in geo.attributes)g.setAttribute(k,geo.attributes[k]);
 const ids=new THREE.InstancedBufferAttribute(new Float32Array(max),1);ids.setUsage(THREE.DynamicDrawUsage);g.setAttribute('aId',ids);g.instanceCount=0;
 const M=new THREE.Mesh(g,peopleMat(P,noise));M.customDepthMaterial=peopleMat(P,noise,true);M.frustumCulled=false;M.castShadow=M.receiveShadow=true;M.ids=ids;return M;}
