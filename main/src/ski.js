import * as THREE from 'three';
import {pchip,Bake,box,cyl,sph,canvasTex,cl,lerp} from './util.js';
function loft(st,n,zs){ // st(z)-> array of [x,y] half section bottom->top ; mirrored
 const P=[],I=[];const m=st(zs[0]).length;const push=(a,b,c)=>P.push(...a,...b,...c);
 const S=zs.map(z=>{const h=st(z);return[h.map(p=>[p[0],p[1],z]),h.map(p=>[-p[0],p[1],z])];});
 for(let i=0;i<zs.length-1;i++)for(let j=0;j<m-1;j++){let a=S[i][0][j],b=S[i][0][j+1],c=S[i+1][0][j+1],d=S[i+1][0][j];push(a,b,c);push(a,c,d);a=S[i][1][j];b=S[i][1][j+1];c=S[i+1][1][j+1];d=S[i+1][1][j];push(a,c,b);push(a,d,c);}
 for(const[e,f]of[[0,1],[zs.length-1,0]])for(let j=0;j<m-1;j++){const a=S[e][0][j],b=S[e][0][j+1],c=S[e][1][j+1],d=S[e][1][j];f?(push(a,c,b),push(a,d,c)):(push(a,b,c),push(a,c,d));}
 return P;}
function smoothN(P,crease=.72){ // crease-aware normals
 const n=P.length/9,F=[],map=new Map();const key=(i)=>P.slice(i,i+3).map(q=>Math.round(q*2e3)).join();
 for(let i=0;i<n;i++){const o=i*9,a=new THREE.Vector3(P[o+3]-P[o],P[o+4]-P[o+1],P[o+5]-P[o+2]),b=new THREE.Vector3(P[o+6]-P[o],P[o+7]-P[o+1],P[o+8]-P[o+2]);F.push(a.cross(b));for(let k=0;k<3;k++){const q=key(o+k*3);(map.get(q)||map.set(q,[]).get(q)).push(i);}}
 const U=F.map(f=>f.clone().normalize()),N=[];for(let i=0;i<n;i++)for(let k=0;k<3;k++){const v=new THREE.Vector3();for(const j of map.get(key(i*9+k*3)))if(U[j].dot(U[i])>crease)v.add(F[j]);if(v.lengthSq()<1e-14)v.copy(U[i]);v.normalize();N.push(v.x,v.y,v.z);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));return g;}
const zz=(a,b,n)=>Array.from({length:n+1},(_,i)=>lerp(a,b,i/n));
export function makeSki(o){ // forward +z
 const grp=new THREE.Group();
 const Z=[-1.55,-1.0,-.3,.4,.9,1.25,1.5,1.68],c=a=>pchip(Z.map((z,i)=>[z,a[i]]));
 const hw=c([.52,.57,.59,.57,.48,.35,.19,.03]),ky=c([.0,.0,0,.02,.08,.19,.34,.50]),cy=c([.10,.10,.10,.13,.21,.32,.44,.53]),gy=c([.36,.36,.37,.41,.48,.545,.59,.60]);
 const hull=smoothN(loft(z=>{const w=hw(z),k=ky(z),ch=cy(z),g=gy(z);return[[0,k],[w*.4,lerp(k,ch,.5)-.004],[w*.80,ch],[w*.9,lerp(ch,g,.45)],[w,g-.05]];},5,zz(-1.55,1.68,40)));
 const rail=smoothN(loft(z=>{const w=hw(z),g=gy(z);return[[w*.96,g-.075],[w+.022,g-.06],[w+.03,g-.02],[w+.015,g+.02],[w*.93,g+.03]];},5,zz(-1.57,1.70,40)));
 const deck=smoothN(loft(z=>{const w=hw(z),g=gy(z);const f=z<.55?1:0;return[[w*.95,g+.025],[w*.86,g+.03],[w*.80,g+.025-.05*cl((.75-z)*4)],[0,g+.02-.05*cl((.75-z)*4)]];},4,zz(-1.55,1.66,40)));
 const Zb=[-1.42,-1.2,-.6,0,.32,.55,.8,1.1,1.4,1.6],b=a=>pchip(Zb.map((z,i)=>[z,a[i]]));
 const bw=b([.20,.23,.22,.24,.31,.37,.40,.33,.20,.06]),bt=b([.60,.66,.70,.72,.84,.98,.95,.82,.70,.62]);
 const sup=(w,y0,y1,e,n=9)=>Array.from({length:n+1},(_,i)=>{const a=i/n*Math.PI/2;return[w*Math.pow(Math.cos(a),e),lerp(y0,y1,Math.pow(Math.sin(a),e))];}).map((p,i)=>i==n?[0,y1]:p);
 const body=smoothN(loft(z=>sup(bw(z),gy(cl(z,-1.55,1.6))-.03,bt(z),.62),10,zz(-1.42,1.6,44)),.6);
 const st=pchip([[-1.32,.70],[-1.0,.80],[-.72,.86],[-.45,.80],[-.1,.80],[.22,.86],[.30,.80]]),sw=pchip([[-1.32,.13],[-1,.20],[-.5,.19],[0,.17],[.30,.13]]);
 const seat=smoothN(loft(z=>sup(sw(z),.62,st(z),.55),10,zz(-1.32,.30,30)),.5);
 // livery : side projection
 const tex=canvasTex(2048,768,(g,w,h)=>{const X=z=>(z+1.75)/3.5*w,Y=y=>h-(y/1.1)*h;
  g.fillStyle=o.white;g.fillRect(0,0,w,h);
  g.fillStyle=o.main;g.beginPath();g.moveTo(X(-1.75),Y(.30));g.lineTo(X(-.5),Y(.24));g.lineTo(X(.5),Y(.62));g.lineTo(X(1.75),Y(.72));g.lineTo(X(1.75),Y(1.1));g.lineTo(X(-1.75),Y(1.1));g.fill();
  g.fillStyle=o.acc;g.beginPath();g.moveTo(X(-1.75),Y(.27));g.lineTo(X(-.45),Y(.205));g.lineTo(X(.55),Y(.575));g.lineTo(X(1.75),Y(.685));g.lineTo(X(1.75),Y(.73));g.lineTo(X(.5),Y(.64));g.lineTo(X(-.5),Y(.265));g.lineTo(X(-1.75),Y(.32));g.fill();
  g.fillStyle=o.dark;g.fillRect(0,Y(.115),w,h);
  g.fillStyle=o.white;for(let i=0;i<3;i++){g.beginPath();g.moveTo(X(.62+i*.11),Y(.98));g.lineTo(X(.68+i*.11),Y(.98));g.lineTo(X(.95+i*.11),Y(.72));g.lineTo(X(.89+i*.11),Y(.72));g.fill();}
 });
 const pj=g=>{const p=g.attributes.position,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){u[i*2]=(p.getZ(i)+1.75)/3.5;u[i*2+1]=p.getY(i)/1.1;}g.setAttribute('uv',new THREE.BufferAttribute(u,2));return g;};
 const paint=new THREE.MeshPhysicalMaterial({map:tex,roughness:.32,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1});
 const add=(g,m)=>{const M=new THREE.Mesh(g,m);M.castShadow=M.receiveShadow=true;grp.add(M);return M;};
 add(pj(hull),paint);add(pj(body),paint);
 const B=new Bake();B.add(rail,'#15171c');B.add(deck,'#23262d');B.add(seat,'#1a1b20',[0,0,0],[0,0,0],[1,1,1],(x,y,z,c)=>Math.abs(Math.abs(x)-.085)<.012?new THREE.Color(o.acc):c);
 B.add(cyl(.10,.12,.14,16),'#2b2e35',[0,.17,-1.6],[Math.PI/2,0,0]);B.add(cyl(.075,.075,.16,16),'#050505',[0,.17,-1.62],[Math.PI/2,0,0]);
 B.add(box(.5,.05,.14),'#15171c',[0,.40,-1.62]);
 // steering
 B.add(cyl(.045,.07,.30,12),'#15171c',[0,1.0,.34],[-.45,0,0]);B.add(box(.17,.07,.12),o.main,[0,1.135,.27],[-.3,0,0]);
 for(const q of[-1,1]){B.add(cyl(.017,.017,.26,8),'#c9ced6',[q*.16,1.13,.25],[0,q*.18,q*1.45]);B.add(cyl(.024,.024,.14,10),'#0b0b0d',[q*.335,1.145,.215],[0,q*.18,q*1.5]);
  B.add(sph(.03,10,8),o.acc,[q*.41,1.15,.2]);
  B.add(box(.15,.085,.05),'#15171c',[q*.40,.99,.72],[0,-q*.15,0]);B.add(box(.05,.03,.10),'#15171c',[q*.345,.94,.70]);
  B.add(box(.02,.05,.34),'#0c0d10',[q*.395,.75,.72],[.25,0,0]);
  B.add(box(.16,.012,.9),'#3a3f49',[q*.42,.375,-.45]);}
 // tinted screen
 const scr=smoothN(loft(z=>{const t=(z-.52)/.26,h=.93+.20*Math.sqrt(cl(1-t))+.02;return sup(.25*Math.sqrt(cl(t*1.5+.25)),.86,h,.8,7);},8,zz(.52,.775,10)),.4);
 add(scr,new THREE.MeshPhysicalMaterial({color:'#0a1016',roughness:.08,clearcoat:1,envMapIntensity:1.6}));
 grp.add(B.mesh({roughness:.55}));
 // number plates
 const num=canvasTex(256,256,(g)=>{g.clearRect(0,0,256,256);g.fillStyle='#fff';g.beginPath();g.ellipse(128,128,124,124,0,0,7);g.fill();g.fillStyle='#111';g.font='900 190px Saira Extra Condensed';g.textAlign='center';g.textBaseline='middle';g.fillText(o.num,128,138);});
 const nm=canvasTex(512,128,(g)=>{g.clearRect(0,0,512,128);g.fillStyle=o.nameCol||'#fff';g.font='italic 900 124px Saira Extra Condensed';g.textAlign='center';g.textBaseline='middle';g.fillText(o.name,256,70);});
 const dm=t=>new THREE.MeshStandardMaterial({map:t,transparent:true,alphaTest:.05,roughness:.35,polygonOffset:true,polygonOffsetFactor:-2});
 for(const q of[-1,1]){let p=new THREE.Mesh(new THREE.CircleGeometry(.135,24),dm(num));p.position.set(q*.408,.80,.98);p.rotation.set(0,q*(Math.PI/2-.32),0);p.rotation.order='YXZ';p.rotation.x=-.32;p.position.x=q*.40;grp.add(p);
  p=new THREE.Mesh(new THREE.PlaneGeometry(.62,.155),dm(nm));p.position.set(q*.578,.235,-.55);p.rotation.order='YXZ';p.rotation.set(.2,q*Math.PI/2,0);grp.add(p);}
 return grp;}
