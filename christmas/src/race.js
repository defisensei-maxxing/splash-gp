// Course, waves and shared constants. Pure maths, no rendering, so it can be tested in node.
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
export const WV=[[.35,-.94,22,.15],[-.42,-.91,13,.10],[.8,-.6,8,.055],[-.75,-.66,5,.035],[.95,.3,3.1,.02]].map(([x,z,l,a])=>{const k=2*Math.PI/l,n=Math.hypot(x,z);return[x/n*k,z/n*k,a,Math.sqrt(9.8*k)];});
// calm by the beach, choppy on the far leg
export const shoreDamp=z=>.12+.88*ss(-1,16,z)+.55*ss(40,72,z);
export function waveH(x,z,s){let h=0;for(const w of WV)h+=w[2]*Math.sin(w[0]*x+w[1]*z-w[3]*s);return h*shoreDamp(z);}
export const FIN=372,DECK=2.7,MID=17.25,LANES=[10.5,15,19.5,24],HW=10.5;
// ramps: from x0 (water) to x1 (lip); zs = lane centres, w = half width
// ramp 2 sits far enough back that a full-turbo jump comes down before the finish arch (it used to fly through the banner)
// the twin ramps touch in the middle: a gap there is narrower than a ski, and riders fell into it
export const RAMPS=[{x0:141,x1:150,h:3,zs:[15,19.5],w:2.25},{x0:268,x1:279,h:4,zs:[15,19.5],w:2.25},{x0:247,x1:235,h:4.2,zs:[72],w:3.4}];
for(const R of RAMPS){R.D=Math.sign(R.x1-R.x0);R.L=Math.abs(R.x1-R.x0);R.cz=R.zs.reduce((a,b)=>a+b)/R.zs.length;R.H=(Math.max(...R.zs)-Math.min(...R.zs))/2+R.w;}
// ---- centre line: closed loop, s=0 on the finish line
const CP=[[372,17.25],[400,17.25],[424,24],[434,43],[424,62],[402,70],[370,72],[335,79],[298,69],[268,72],[236,72],[196,72],[158,63],[120,78],[86,74],[59,66],[47,45],[57,25],[82,17.25],[110,17.25],[150,17.25],[200,17.25],[250,17.25],[300,17.25],[340,17.25]];
export const PATH=(()=>{const n=CP.length,raw=[];
 for(let i=0;i<n;i++){const p=[-1,0,1,2].map(k=>CP[(i+k+n)%n]);const t=[0];for(let k=0;k<3;k++)t.push(t[k]+Math.sqrt(Math.hypot(p[k+1][0]-p[k][0],p[k+1][1]-p[k][1])));
  for(let j=0;j<60;j++){const u=lerp(t[1],t[2],j/60);const L=(a,b,ta,tb)=>[0,1].map(q=>a[q]*(tb-u)/(tb-ta)+b[q]*(u-ta)/(tb-ta));const a1=L(p[0],p[1],t[0],t[1]),a2=L(p[1],p[2],t[1],t[2]),a3=L(p[2],p[3],t[2],t[3]);const b1=L(a1,a2,t[0],t[2]),b2=L(a2,a3,t[1],t[3]);raw.push(L(b1,b2,t[1],t[2]));}}
 let len=0;const c=[0];for(let i=0;i<raw.length;i++){const a=raw[i],b=raw[(i+1)%raw.length];len+=Math.hypot(b[0]-a[0],b[1]-a[1]);c.push(len);}
 const N=Math.round(len),x=new Float32Array(N),z=new Float32Array(N),tx=new Float32Array(N),tz=new Float32Array(N),k=new Float32Array(N);let j=0;
 for(let i=0;i<N;i++){const s=i*len/N;while(c[j+1]<s)j++;const f=(s-c[j])/(c[j+1]-c[j]),a=raw[j],b=raw[(j+1)%raw.length];x[i]=lerp(a[0],b[0],f);z[i]=lerp(a[1],b[1],f);}
 for(let i=0;i<N;i++){const a=(i+N-1)%N,b=(i+1)%N,h=Math.hypot(x[b]-x[a],z[b]-z[a]);tx[i]=(x[b]-x[a])/h;tz[i]=(z[b]-z[a])/h;}
 for(let i=0;i<N;i++){const a=(i+N-4)%N,b=(i+4)%N;k[i]=(tx[a]*tz[b]-tz[a]*tx[b])/8;}
 return{N,len,step:len/N,x,z,tx,tz,k};})();
export const LAP=PATH.len;
/** centre line at race progress P (metres; negative = the run from the start deck) */
export function track(P){if(P<-FIN+110)return{x:FIN+P,z:MID,tx:1,tz:0,k:0};const n=PATH.N;let q=P/PATH.step;q=((q%n)+n)%n;const i=q|0,j=(i+1)%n,f=q-i;return{x:lerp(PATH.x[i],PATH.x[j],f),z:lerp(PATH.z[i],PATH.z[j],f),tx:PATH.tx[i],tz:PATH.tz[i],k:PATH.k[i]};}
// each ramp has a tongue that runs down under the water, so a wave trough never leaves a step at the mouth
export const TONGUE=1.8;
export const rampY=(x,z)=>{for(const R of RAMPS){const u=(x-R.x0)/(R.x1-R.x0);if(u<=-TONGUE/R.L||u>1)continue;for(const c of R.zs)if(Math.abs(z-c)<=R.w)return u<0?u*R.L*.4:R.h*Math.pow(u,1.6);}return-9;};
// highest ramp surface within m metres, so the camera never ends up inside one
export const rampTop=(x,z,m)=>{let y=-9;for(const R of RAMPS){const a=(x-R.x0)*R.D;if(a>-m&&a<R.L+m&&Math.abs(z-R.cz)<R.H+m)y=Math.max(y,R.h*Math.pow(cl((a+m)/R.L),1.6));}return y;};
export const deckY=x=>x<0?DECK:x<12?DECK*(1-ss(0,12.5,x))-.02:-9;
// inflatable arch legs, [x,z,radius]
export const POSTS=(()=>{const t=track(214),o=[];for(const q of[-HW,HW]){o.push([FIN,MID+q,1.8],[t.x-t.tz*q,t.z+t.tx*q,1.7]);}return o;})();
// ---- markers. kind 0 = course edge, 1 = slalom
export const BUOYS=(()=>{const o=[];for(let P=-FIN+22;P<LAP-FIN+100;P+=11){const t=track(P);if(P>0&&P>LAP-FIN+88)break;const curve=Math.abs(t.k)>.02;for(const q of[-1,1]){const x=t.x-t.tz*q*HW,z=t.z+t.tx*q*HW;
   if(o.some(b=>Math.hypot(b[0]-x,b[1]-z)<6))continue;if(P<-FIN+80&&q<0&&0)continue;
   let bad=0;for(let i=0;i<PATH.N;i+=3)if(Math.hypot(PATH.x[i]-x,PATH.z[i]-z)<HW-1.2)bad=1;if(bad)continue;o.push([x,z,0]);}}
 // mid-course slalom
 for(const[x,z]of[[60,17.2],[82,15],[104,19.5],[205,17.2],[228,14],[250,20.5],[352,79],[318,71],[176,72],[140,66],[104,79]])o.push([x,z,1]);return o;})();
// ---- floating Coral Cola cans: turbo pick-ups, [x,z]
export const CANS=(()=>{const o=[],row=(P,off,n=3,d=5)=>{for(let i=0;i<n;i++){const t=track(P+i*d);o.push([t.x-t.tz*off,t.z+t.tx*off]);}};
 row(-FIN+118,-5.5);row(-FIN+118,7);row(-FIN+222,5.5);row(-FIN+262,-6);row(-FIN+338,0);row(28,-3);row(72,4);row(112,-4.5);row(152,4.5);row(268,-5);row(312,4);row(352,-4);row(396,4);row(440,3);return o;})();
// ---- turbo rings: ride through one to fill the bar. [x, z, heading of the course there]
export const RINGS=[[-FIN+182,-3.5],[-FIN+326,3.5],[98,-3],[242,3],[506,-3]].map(([P,off])=>{const t=track(P);return[t.x-t.tz*off,t.z+t.tx*off,Math.atan2(t.tz,t.tx)];});
