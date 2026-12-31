import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const C=h=>new THREE.Color(h);
export function pchip(K){const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));
 for(let i=0;i<n;i++)m.push(i==0?d[0]:i==n-1?d[n-2]:d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]));
 return x=>{if(x<=K[0][0])return K[0][1]+m[0]*(x-K[0][0]);if(x>=K[n-1][0])return K[n-1][1]+m[n-1]*(x-K[n-1][0]);let i=0;while(x>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],t=(x-K[i][0])/h,t2=t*t,t3=t2*t;
  return (2*t3-3*t2+1)*K[i][1]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*K[i+1][1]+(t3-t2)*h*m[i+1];};}
export class Bake{constructor(){this.g=[];}
 add(geo,col,pos=[0,0,0],rot=[0,0,0],scl=[1,1,1],fn){let g=geo.index?geo.toNonIndexed():geo.clone();for(const k in g.attributes)if(!['position','normal'].includes(k))g.deleteAttribute(k);
  const M=new THREE.Matrix4().compose(new THREE.Vector3(...pos),new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot,'YXZ')),new THREE.Vector3(...(scl.length?scl:[scl,scl,scl])));
  const n=g.attributes.position.count,a=new Float32Array(n*3),c=C(col);const P=g.attributes.position;
  for(let i=0;i<n;i++){let q=c;if(fn)q=fn(P.getX(i),P.getY(i),P.getZ(i),c,i);a[i*3]=q.r;a[i*3+1]=q.g;a[i*3+2]=q.b;}
  g.setAttribute('color',new THREE.BufferAttribute(a,3));g.applyMatrix4(M);this.g.push(g);return this;}
 geo(){return mergeGeometries(this.g);}
 mesh(o={}){const M=new THREE.Mesh(this.geo(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,...o}));M.castShadow=M.receiveShadow=true;return M;}}
export const box=(x,y,z)=>new THREE.BoxGeometry(x,y,z),cyl=(a,b,h,s=12,o=false)=>new THREE.CylinderGeometry(a,b,h,s,1,o),sph=(r,w=16,h=10)=>new THREE.SphereGeometry(r,w,h);
export function canvasTex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// tiling fbm noise
export function noiseTex(N=512){const r=rng(7),per=(f,oct)=>{const o=new Float32Array(N*N);let amp=.5,F=f;for(let k=0;k<oct;k++){const g=new Float32Array(F*F).map(()=>r());
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*F,v=y/N*F,i=u|0,j=v|0,a=u-i,b=v-j,s=a*a*(3-2*a),t=b*b*(3-2*b);const G=(p,q)=>g[(p%F)+F*(q%F)];
   o[y*N+x]+=amp*((G(i,j)*(1-s)+G(i+1,j)*s)*(1-t)+(G(i,j+1)*(1-s)+G(i+1,j+1)*s)*t);}amp*=.5;F*=2;}
  let mn=1e9,mx=-1e9;for(const q of o){mn=Math.min(mn,q);mx=Math.max(mx,q);}return o.map(q=>(q-mn)/(mx-mn));};
 const a=per(4,6),b=per(8,6),h=per(6,6);
 // cellular for foam / caustics
 const F=14,pt=[];for(let i=0;i<F*F;i++)pt.push([r(),r()]);const cel=new Float32Array(N*N);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*F,v=y/N*F,i=u|0,j=v|0;let d1=9,d2=9;for(let p=-1;p<2;p++)for(let q=-1;q<2;q++){const I=(i+p+F)%F,K=(j+q+F)%F,c=pt[I+F*K],dx=i+p+c[0]-u,dy=j+q+c[1]-v,d=Math.sqrt(dx*dx+dy*dy);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}cel[y*N+x]=cl(1-(d2-d1)*2.2);}
 const D=new Uint8Array(N*N*4);for(let i=0;i<N*N;i++){D[i*4]=a[i]*255;D[i*4+1]=b[i]*255;D[i*4+2]=cel[i]*255;D[i*4+3]=h[i]*255;}
 const W=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const g=(p,q)=>h[((q+N)%N)*N+(p+N)%N]*.6+a[((q+N)%N)*N+(p+N)%N]*.4;const i=(y*N+x)*4;W[i]=cl(.5+(g(x+1,y)-g(x-1,y))*9)*255;W[i+1]=cl(.5+(g(x,y+1)-g(x,y-1))*9)*255;W[i+2]=255;W[i+3]=255;}
 const mk=d=>{const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t;};
 return{noise:mk(D),normal:mk(W)};}
