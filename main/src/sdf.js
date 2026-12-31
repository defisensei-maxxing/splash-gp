import * as THREE from 'three';
export const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25;};
export const ell=(x,y,z,cx,cy,cz,rx,ry,rz)=>{x-=cx;y-=cy;z-=cz;const k0=Math.hypot(x/rx,y/ry,z/rz),k1=Math.hypot(x/rx/rx,y/ry/ry,z/rz/rz);return k1<1e-6?-Math.min(rx,ry,rz):k0*(k0-1)/k1;};
export const cone=(x,y,z,a,b,ra,rb,sz=1)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2];const px=x-a[0],py=y-a[1],pz=z-a[2];
 const h=Math.min(1,Math.max(0,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));return Math.hypot(px-bx*h,py-by*h,(pz-bz*h)*sz)-(ra+(rb-ra)*h);};
// naive surface nets
export function mesh(f,min,max,res){
 const n=[0,1,2].map(i=>Math.ceil((max[i]-min[i])/res)+1),[nx,ny,nz]=n;
 const v=new Float32Array(nx*ny*nz);let q=0;
 for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)v[q++]=f(min[0]+i*res,min[1]+j*res,min[2]+k*res);
 const id=(i,j,k)=>i+nx*(j+ny*k),idx=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[];
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
  let sx=0,sy=0,sz=0,c=0;const g=(a,b,d)=>v[id(i+a,j+b,k+d)];
  const E=(a,b,d,a2,b2,d2)=>{const p=g(a,b,d),r=g(a2,b2,d2);if((p<0)!==(r<0)){const t=p/(p-r);sx+=a+(a2-a)*t;sy+=b+(b2-b)*t;sz+=d+(d2-d)*t;c++;}};
  for(let a=0;a<2;a++)for(let b=0;b<2;b++){E(0,a,b,1,a,b);E(a,0,b,a,1,b);E(a,b,0,a,b,1);}
  if(c){idx[id(i,j,k)]=P.length/3;P.push(min[0]+(i+sx/c)*res,min[1]+(j+sy/c)*res,min[2]+(k+sz/c)*res);}
 }
 const Q=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c);};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=v[id(i,j,k)]<0;
  if(s!==(v[id(i+1,j,k)]<0))Q(idx[id(i,j-1,k-1)],idx[id(i,j,k-1)],idx[id(i,j,k)],idx[id(i,j-1,k)],s);
  if(s!==(v[id(i,j+1,k)]<0))Q(idx[id(i-1,j,k-1)],idx[id(i-1,j,k)],idx[id(i,j,k)],idx[id(i,j,k-1)],s);
  if(s!==(v[id(i,j,k+1)]<0))Q(idx[id(i-1,j-1,k)],idx[id(i,j-1,k)],idx[id(i,j,k)],idx[id(i-1,j,k)],s);}
 const N=new Float32Array(P.length),e=res*.4;
 for(let i=0;i<P.length;i+=3){const[x,y,z]=[P[i],P[i+1],P[i+2]];let a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),c=f(x,y,z+e)-f(x,y,z-e);const l=Math.hypot(a,b,c)||1;N[i]=a/l;N[i+1]=b/l;N[i+2]=c/l;}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setIndex(I);return G;}
