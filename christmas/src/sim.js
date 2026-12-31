// Race simulation: riding model, tricks, turbo, contact and the rival riders. No rendering.
import {cl,lerp,ss,waveH,track,PATH,LAP,FIN,DECK,LANES,HW,RAMPS,rampY,deckY,POSTS,BUOYS,CANS,RINGS} from './race.js';
export const RESET=2.3,HOLD=1.85;// a reset: fade for RESET-HOLD s, then wait on the course for HOLD s
export const LAPS=3,TOTAL=(LAPS-1)*LAP,VMAX=23.5,G=9.8;
export const TRICK={B:{n:'BACKFLIP',d:.92,p:100},F:{n:'FRONT FLIP',d:.92,p:110},L:{n:'BARREL ROLL',d:.78,p:80},R:{n:'BARREL ROLL',d:.78,p:80},S:{n:'SUPERMAN',d:.95,p:130}};
export const LEVEL=[{n:'Easy',v:.80,trick:.3,rub:.10},{n:'Medium',v:.885,trick:.6,rub:.08},{n:'Hard',v:.945,trick:.9,rub:.05}];
const wrap=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a;};
export function rnd(seed){let s=seed|0;return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
export class Race{
 constructor({player=0,level=1,seed=1,order=null,auto=false}={}){this.t=-4;this.level=LEVEL[level];this.r=rnd(seed);this.player=player;this.auto=auto;this.ev=[];this.done=0;
  const lane=order||[1,2,0,3];// rider k starts in LANES[lane[k]]
  this.R=lane.map((l,k)=>({k,ai:auto||k!==player,x:-4,z:LANES[l],lane:LANES[l],y:DECK,vx:0,vy:0,vz:0,yaw:0,yr:0,pitch:0,roll:0,lean:0,air:0,jump:null,trick:null,turbo:.25,boost:0,wo:0,score:0,P:-FIN-4,lap:0,pos:k+1,fin:0,lapT:[],best:0,off:0,wrong:0,wayT:0,offT:0,stuckT:0,goodP:-FIN+20,hiP:-FIN,rst:0,ghost:0,resets:0,wet:0,contact:1,land:9,landV:0,
   in:{t:0,b:0,st:0,tb:0,trick:null},want:LANES[l]-17.25,skill:.99+.018*this.r(),nextT:0,plan:[],draft:0,tricks:{},wipes:0,cans:0,rings:0,speed:0,trickRot:0}));
  this.buoys=BUOYS.map(b=>({x:b[0],z:b[1],ox:0,oz:0,vx:0,vz:0,hit:9,kind:b[2]}));this.cans=CANS.map(c=>({x:c[0],z:c[1],t:0}));this.rings=RINGS.map(c=>({x:c[0],z:c[1],a:c[2],t:0}));}
 emit(type,r,o={}){this.ev.push({type,k:r.k,...o});}
 ground(r,x,z){const w=waveH(x,z,this.t);let q=rampY(x,z);if(q>r.y+.45&&r.splashed)q=-9;/* beside or under a ramp, not on it */return{y:Math.max(w,q,deckY(x)),solid:q>w||deckY(x)>w};}
 step(dt){this.t+=dt;for(const r of this.R){if(r.ai||r.fin)this.think(r,dt);this.ride(r,dt);}this.contacts(dt);if(this.t>0)for(const r of this.R)if(!(r.rst>0))this.ramps(r,dt);
  const o=[...this.R].sort((a,b)=>(a.fin||1e9)-(b.fin||1e9)||b.P-a.P);o.forEach((r,i)=>{if(r.pos!==i+1&&this.t>2){if(i+1<r.pos)this.emit('pass',r,{pos:i+1});}r.pos=i+1;});}
 ride(r,dt){const I=r.in,go=this.t>=0;r.land+=dt;
  if(!go){r.vx=r.vz=0;r.y=DECK;r.speed=0;return;}
  if(r.ghost>0)r.ghost-=dt;if(r.rst>0&&this.resetting(r,dt))return;
  const out=r.rst>0,wo=r.wo>0||out;if(r.wo>0)r.wo-=dt;const thr=wo?0:I.t,brk=wo?0:I.b,st=wo?0:I.st;
  let c=Math.cos(r.yaw),s=Math.sin(r.yaw),u=r.vx*c+r.vz*s,w=-r.vx*s+r.vz*c;
  const fin=r.fin>0,wantTb=I.tb&&!wo&&!fin&&(r.boost>0?r.turbo>0:r.turbo>.08);
  if(wantTb&&!r.jump){if(!r.boost)this.emit('turbo',r);r.boost=Math.min(1,r.boost+dt*4);r.turbo=Math.max(0,r.turbo-dt*.27);}else r.boost=Math.max(0,r.boost-dt*2.2);
  if(r.kick>0)r.kick-=dt;
  let vm=VMAX*(1+.33*(r.kick>0?1:r.boost))*(r.mul||1)*(1+.05*r.draft);
  if(r.off>0)vm*=lerp(1,.6,cl(r.off/3));
  if(!r.air||r.gap<.5){
   const a=fin?6:14;if(thr>0){u+=u<vm*thr?a*thr*(1.08-(u/vm/thr)**2)*dt*(r.boost>.3||r.kick>0?1.7:1):-(u-vm*thr)*1.1*dt;}else u-=u*.45*dt;
   if(u>vm)u-=(u-vm)*.9*dt;
   if(brk){u-=(u>1?13:5)*brk*dt;if(u<-5)u=-5;}
   const f=u>=-1&&u<3.5&&thr>0?.44:u/(Math.abs(u)+4.5),sharp=1+.45*brk;r.yr+=(st*1.62*f*sharp-r.yr)*Math.min(1,7*dt);u-=Math.abs(r.yr)*Math.max(u,0)*.10*dt;
   if(r.x<12.5&&r.P<-300){r.yr=0;r.yaw=0;w=0;}
   r.yaw=wrap(r.yaw+r.yr*dt);
  }else{r.yr*=Math.exp(-3*dt);r.yaw=wrap(r.yaw+st*.35*dt);w+=st*4.5*dt;}
  // body slides: velocity stays in world space while the hull turns, then grip pulls it round
  if(!r.air||r.gap<.5){const c2=Math.cos(r.yaw),s2=Math.sin(r.yaw);const vx=u*c-w*s,vz=u*s+w*c;let u2=vx*c2+vz*s2,w2=-vx*s2+vz*c2;const dw=Math.abs(w2)*(1-Math.exp(-(brk?2.2:3.4)*dt));u2+=dw*.45*Math.sign(u2||1);w2-=Math.sign(w2)*dw;r.vx=u2*c2-w2*s2;r.vz=u2*s2+w2*c2;}
  else{r.vx=u*c-w*s;r.vz=u*s+w*c;}
  // keep to the course
  if(out){const q=Math.exp(-4*dt);r.vx*=q;r.vz*=q;}
  const T=track(r.P),lat=-(r.x-T.x)*T.tz+(r.z-T.z)*T.tx;r.lat=lat;r.off=Math.max(0,Math.abs(lat)-HW-.6);
  if(r.off>0&&r.x>14){const f=-Math.sign(lat)*Math.min(r.off*5,9)*dt;/* a nudge, not a spring: far out, lost() resets the rider */r.vx+=-T.tz*f;r.vz+=T.tx*f;if(r.off>5){const q=(-T.tz*r.vx+T.tx*r.vz)*Math.sign(lat);if(q>0){r.vx+=T.tz*q*Math.sign(lat);r.vz-=T.tx*q*Math.sign(lat);}}}
  // move, with ramp sides
  const g0=this.ground(r,r.x,r.z);r.x+=r.vx*dt;r.z+=r.vz*dt;if(r.maxP>-FIN+22&&r.x<14){r.x=14;if(r.vx<0)r.vx=0;}
  const g=this.ground(r,r.x,r.z);r.gap=r.y-g.y;
  // vertical
  const pv=r.vy;
  if(!r.air){const vg=(g.y-r.y)/dt;const grav=g.solid||g0.solid?G:19;
   if(g0.solid&&!g.solid&&r.x>13&&r.y-g.y>.3){// off the lip
     const R=RAMPS.reduce((a,b)=>Math.abs(b.x1-r.x)<Math.abs(a.x1-r.x)?b:a),L=Math.abs(R.x1-R.x0);if(Math.abs(R.x1-r.x)<1.5&&Math.sign(R.x1-R.x0)*r.vx>0){const v=Math.abs(r.vx);r.vy=cl(R.h*1.6/L*v*.86,1.5,12.8);r.y=R.h;r.air=1;r.onRamp=0;const Tt=(r.vy+Math.sqrt(r.vy**2+2*G*R.h))/G;r.jump={t:0,T:Tt,n:0,pts:0,list:[],vy:r.vy};this.emit('lip',r,{T:Tt});if(r.ai)this.planTricks(r,Tt);}
     else{r.air=1;r.vy=0;}}
   else if(vg<r.vy-grav*dt-.001&&r.y-g.y>.06){r.air=1;r.vy=Math.min(r.vy,4.5);}
   else{r.vy=cl(vg,-12,14);r.y=g.y;}}
  if(r.air){r.vy-=(r.jump?G:16)*dt;r.y+=r.vy*dt;if(r.jump)r.jump.t+=dt;
   if(r.y<=g.y){r.y=g.y;const v=-r.vy;r.air=0;r.landV=v;if(r.jump)this.touchdown(r,v);else{if(v>2.6){r.land=0;this.emit('hop',r,{v});}}r.vy=0;r.jump=null;}}
  r.contact=!r.air||r.gap<.12?1:0;r.wet=r.contact&&!g.solid&&r.x>11?1:0;
  if(r.lap===0&&!r.splashed&&r.x>11.4){r.splashed=1;r.land=0;r.landV=6;this.emit('splash',r,{v:6});}
  // tricks
  if(r.jump){const J=r.jump;if(I.trick&&!r.trick&&J.t>.05){r.trick={id:I.trick,t:0};this.emit('trick',r,{id:I.trick});}
   if(r.trick){r.trick.t+=dt;const D=TRICK[r.trick.id];if(r.trick.t>=D.d){const rep=J.list.filter(q=>q===r.trick.id).length;const p=Math.round(D.p*(1+.35*J.list.length)*(rep?.6:1));J.list.push(r.trick.id);J.pts+=p;this.emit('trickDone',r,{id:r.trick.id,p,n:J.list.length});r.trick=null;}}}
  I.trick=null;
  // attitude
  const u1=r.vx*Math.cos(r.yaw)+r.vz*Math.sin(r.yaw);r.speed=Math.hypot(r.vx,r.vz);let tp;
  if(r.air&&r.jump)tp=lerp(Math.atan2(r.vy,Math.max(u1,5))*.85,.06,ss(.55,1,r.jump.t/r.jump.T));
  else if(g.solid)tp=Math.atan2(r.vy,Math.max(u1,4))*.95;
  else tp=cl(r.vy*.045,-.22,.22)+.075*cl(u1/20)+.07*r.boost-.10*brk*cl(u1/12);
  if(r.land<.6&&!r.air)tp+=-.16*Math.sin(r.land*10)*Math.exp(-r.land*4)*cl(r.landV/8);
  r.pitch+=(tp-r.pitch)*Math.min(1,(g.solid||r.jump?16:9)*dt);
  r.lean+=((r.air?st*.18:cl(r.yr*.42*cl(u1/12),-.62,.62))-r.lean)*Math.min(1,7*dt);
  if(r.wo>0){r.spin=(r.spin||0)+dt;}
  this.progress(r,dt);
  // drafting
  r.draft=0;for(const o of this.R)if(o!==r&&!r.air){const dx=o.x-r.x,dz=o.z-r.z,f=dx*Math.cos(r.yaw)+dz*Math.sin(r.yaw),l=Math.abs(-dx*Math.sin(r.yaw)+dz*Math.cos(r.yaw));if(f>3&&f<14&&l<1.8&&o.speed>12){r.draft=1;r.turbo=Math.min(1,r.turbo+dt*.05);}}}
 touchdown(r,v){const J=r.jump;let bad=false;if(r.trick){const D=TRICK[r.trick.id];if(r.trick.t/D.d<.80)bad=true;else{const p=Math.round(D.p*(1+.35*J.list.length)*.8);J.list.push(r.trick.id);J.pts+=p;this.emit('trickDone',r,{id:r.trick.id,p,n:J.list.length,close:1});}}
  r.trick=null;r.land=0;
  if(bad){r.wo=1.35;r.spin=0;r.vx*=.30;r.vz*=.30;r.wipes++;this.emit('wipe',r,{v:v+4});return;}
  if(J.pts){r.score+=J.pts;r.turbo=Math.min(1,r.turbo+J.pts/330);for(const i of J.list)r.tricks[i]=(r.tricks[i]||0)+1;r.kick=.55;this.emit('bank',r,{p:J.pts,n:J.list.length,v});}
  this.emit('land',r,{v});}
 progress(r,dt){let P=r.P;
  if(P<-FIN+110){P=r.x-FIN;r.dir=Math.cos(r.yaw);if(P>=-FIN+110)P=-FIN+110;}
  else{let b=1e9,bp=P;for(let q=-7;q<=7;q+=.5){const t=track(P+q);const d=(t.x-r.x)**2+(t.z-r.z)**2;if(d<b){b=d;bp=P+q;}}const t=track(bp);bp+=cl((r.x-t.x)*t.tx+(r.z-t.z)*t.tz,-.5,.5);P=Math.max(bp,-FIN+111);r.dir=Math.cos(r.yaw)*t.tx+Math.sin(r.yaw)*t.tz;}
  const v=r.vx*Math.cos(r.yaw)+r.vz*Math.sin(r.yaw);this.lost(r,dt);
  const l0=r.maxP??-1e9;r.P=P;if(P>l0){r.maxP=P;
   const lp=Math.floor(P/LAP)+1;if(lp>r.lap&&P>=0&&!r.fin){// crossed the line
     const last=r.lapT.length?r.lapT.reduce((a,b)=>a+b,0):0;r.lapT.push(this.t-last);r.lap=lp;
     if(lp>=LAPS){r.fin=this.t;this.done++;this.emit('finish',r,{place:this.done});}else this.emit('lap',r,{lap:lp+1,time:this.t-last});}}}
 contacts(dt){const R=this.R;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=R[i],b=R[j],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||.01;if(d<1.75&&Math.abs(a.y-b.y)<1.1&&!(a.rst>0||b.rst>0||a.ghost>0||b.ghost>0)&&a.x>13&&b.x>13){const nx=dx/d,nz=dz/d,p=(1.75-d)/2;a.x-=nx*p;a.z-=nz*p;b.x+=nx*p;b.z+=nz*p;const v=(b.vx-a.vx)*nx+(b.vz-a.vz)*nz;if(v<0){const q=v*.8;a.vx+=nx*q;a.vz+=nz*q;b.vx-=nx*q;b.vz-=nz*q;if(v<-1.5)this.emit('knock',a,{o:b.k,v:-v});}}}
  for(const r of R)for(const q of POSTS){const dx=r.x-q[0],dz=r.z-q[1],d=Math.hypot(dx,dz)||.01;if(d<q[2]&&r.y<8){const nx=dx/d,nz=dz/d;r.x+=nx*(q[2]-d);r.z+=nz*(q[2]-d);const v=r.vx*nx+r.vz*nz;if(v<0){r.vx-=nx*v*1.4;r.vz-=nz*v*1.4;if(v<-3)this.emit('bump',r,{v:-v});}}}
  for(const b of this.buoys){b.hit+=dt;for(const r of R){if(r.y>1.4)continue;const dx=b.x+b.ox-r.x,dz=b.z+b.oz-r.z,d=Math.hypot(dx,dz);if(d<1.25){const k=Math.max(r.speed,3);b.vx=r.vx*.5+dx/(d||1)*k*.35;b.vz=r.vz*.5+dz/(d||1)*k*.35;if(b.hit>.6&&r.speed>4){r.vx*=.93;r.vz*=.93;this.emit('buoy',r,{});}b.hit=0;}}
   if(b.hit<6){b.vx+=(-b.ox*5-b.vx*1.7)*dt;b.vz+=(-b.oz*5-b.vz*1.7)*dt;b.ox+=b.vx*dt;b.oz+=b.vz*dt;}}
  for(const c of this.rings){if(c.t>0){c.t-=dt;continue;}for(const r of R)if(!(r.rst>0)&&r.y<2.4&&(r.x-c.x)**2+(r.z-c.z)**2<4.8){c.t=5;r.turbo=1;r.rings++;this.emit('ring',r,{x:c.x,z:c.z});break;}}
  for(const c of this.cans){if(c.t>0){c.t-=dt;continue;}for(const r of R)if(!(r.rst>0)&&r.y<1.7&&(r.x-c.x)**2+(r.z-c.z)**2<3.2){c.t=7;r.turbo=Math.min(1,r.turbo+.13);r.cans++;this.emit('can',r,{x:c.x,z:c.z});break;}}}
 // ---- ramps are solid: hold a rider between the rails, guide a near miss to one side of the mouth, and block the flanks and the back
 ramps(r,dt){for(const R of RAMPS){const D=R.D,a=(r.x-R.x0)*D,e=r.z-R.cz,ae=Math.abs(e),M=a<1.6?.85:.55*Math.abs(Math.cos(r.yaw))+1.5*Math.abs(Math.sin(r.yaw))+.08;/* half the hull, as it is turned */if(a<-11||a>R.L+1.5||ae>R.H+M)continue;
   const h=a>R.L?R.h:a>0?R.h*Math.pow(a/R.L,1.6):0,va=r.vx*D,side=e<0?-1:1;let c=R.zs[0];for(const q of R.zs)if(Math.abs(r.z-q)<Math.abs(r.z-c))c=q;
   const inner=c+cl(r.z-c,-R.w+.75,R.w-.75);
   const push=(z,v)=>{const d=z-r.z;if(!d)return;r.z+=cl(d,-v*dt,v*dt);const s=Math.sign(d);if(r.vz*s<0)r.vz*=Math.exp(-14*dt);
     const ax=Math.cos(r.yaw)*D>0?(D>0?0:Math.PI):(D>0?Math.PI:0);if(Math.sin(r.yaw)*s<0&&!r.air){r.yaw=wrap(r.yaw+wrap(ax-r.yaw)*Math.min(1,7*dt));r.yr*=Math.exp(-9*dt);}};
   if(a<1.6){if(va>2&&r.y<1.3&&Math.abs(r.vz)<Math.abs(r.vx)*.8)push(ae>R.H?R.cz+side*(R.H+M):inner,7*ss(-11,-3,a));}
   else if(a<=R.L&&r.y>=h-.45&&ae<=R.H){if(!r.air||r.y<h+.3)push(inner,16);}
   else if(r.y<h-(ae>R.H?-.1:.45)){
     if(a>R.L-1&&va<.5){// ran into the tall back
       r.x+=D*Math.min(R.L+1.5-a,14*dt);if(va<-1){if(va<-3)this.bump(r,-va);r.vx*=-.25;}}
     else if(a<=R.L){if(r.vz*side<-3)this.bump(r,Math.abs(r.vz));push(R.cz+side*(R.H+M),20);if(r.vz*side<0)r.vz=0;}}}}
 bump(r,v){if(!r.bumpT||this.t-r.bumpT>.5){this.emit('bump',r,{v});r.bumpT=this.t;}}
 // ---- lost: heading the wrong way, off the course, pushed far back or stuck. Put the rider back on the course at the cost of a few seconds
 lost(r,dt){if(r.fin||this.t<1||!r.splashed||r.rst>0)return;if(r.off<1&&r.dir>.3)r.goodP=r.P;r.hiP=Math.max(r.hiP,r.P);if(r.jump)return;const dn=(k,v,on)=>r[k]=on?r[k]+dt*v:Math.max(0,r[k]-dt*2);
  dn('wayT',1,r.dir<-.25&&(r.speed>1.5||r.in.t>0));dn('offT',1,r.off>2.2);dn('stuckT',1,r.in.t>0&&r.speed<2&&!(r.wo>0));
  if(r.wayT>1||r.offT>1||r.off>5||r.stuckT>1.6||r.hiP-r.P>20)this.reset(r);}
 reset(r){if(r.rst>0||r.fin)return;r.rst=RESET;r.resets++;r.wayT=r.offT=r.stuckT=0;this.emit('reset',r);}
 resetting(r,dt){const was=r.rst;r.rst-=dt;if(r.rst>HOLD)return false;if(was>HOLD)this.place(r);
  const t=track(r.P);r.y=waveH(r.x,r.z,this.t);r.pitch+=(cl(.04*Math.sin(this.t*3),-.1,.1)-r.pitch)*Math.min(1,8*dt);r.lean*=Math.exp(-6*dt);r.gap=0;r.wet=r.contact=1;r.in.trick=null;
  if(r.rst<=0){r.rst=0;r.ghost=1.5;r.vx=t.tx*7;r.vz=t.tz*7;}return true;}
 place(r){let P=Math.max(r.goodP,-FIN+20),t=track(P);const hit=()=>RAMPS.some(R=>{const a=(t.x-R.x0)*R.D;return a>-22&&a<R.L+3&&Math.abs(t.z-R.cz)<R.H+8;});for(let i=0;i<60&&hit();i++)t=track(--P);
  Object.assign(r,{P,goodP:P,hiP:P,x:t.x,z:t.z,yaw:Math.atan2(t.tz,t.tx),vx:0,vz:0,vy:0,yr:0,speed:0,air:0,jump:null,trick:null,wo:0,spin:0,boost:0,kick:0,draft:0,off:0,lat:0,lean:0,roll:0,pitch:0,dir:1});r.y=waveH(r.x,r.z,this.t);this.emit('placed',r);}
 planTricks(r,T){const L=this.level;r.plan=[];let left=T-.22;const ids=['B','L','R','S','F'];const n=r.k===0?['S','B','F']:r.k===1?['L','B','B']:ids;while(true){const id=n[(this.r()*n.length)|0];if(left<TRICK[id].d+.04){if(this.r()<.035&&left>.5&&r.ai&&!r.fin)r.plan.push(id);break;}if(this.r()>L.trick)break;r.plan.push(id);left-=TRICK[id].d+.05;}}
 think(r,dt){const I=r.in,L=this.level;if(this.t<0){I.t=0;return;}
  I.t=1;I.b=0;I.tb=0;
  if(r.fin){I.t=.42;r.mul=1;}else if(r.ai){const pl=this.R[this.player],gap=this.auto?0:pl.P-r.P;r.mul=L.v*r.skill*(1+cl(gap*.0022,-L.rub,L.rub));}
  if(r.jump){I.st=0;if(!r.trick&&r.plan.length&&r.jump.t>.12)I.trick=r.plan.shift();return;}
  const u=Math.max(r.speed,4),P=r.P;
  // choose a line
  r.nextT-=dt;if(r.nextT<=0){r.nextT=1.2+this.r()*2;const t=track(P+40);r.want=cl(-Math.sign(t.k)*-Math.min(1,Math.abs(t.k)*30)*5+(this.r()-.5)*7+(r.k-1.5)*1.2,-7,7);}
  let off=r.want;const Pm=((P%LAP)+LAP)%LAP,bx=P<0?P+FIN:Pm>LAP-FIN?Pm-LAP+FIN:-1;
  for(const R of RAMPS){const back=R.x1<R.x0;const d=back?(bx<0&&Pm>60?r.x-R.x0:-1):(bx>=0?R.x0-bx:-1);if(d>-14&&d<62&&Math.abs(r.x-R.x0)<75){let c=R.zs[(r.k+(r.lap||0))%R.zs.length];if(R.zs.length===1)c+=(r.k-1.5)*1.3;const t=track(P+Math.max(d,0));off=back?-(c-72):c-17.25;break;}}
  for(const o of this.R)if(o!==r&&!r.air){const f=o.P-P;if(f>0&&f<9&&Math.abs(o.lat-r.lat)<2&&o.speed<r.speed+1)off+=(o.lat>0?-1:1)*3;}
  const la=7+u*.5,t=track(P+la);const X=t.x-t.tz*off,Z=t.z+t.tx*off;const e=wrap(Math.atan2(Z-r.z,X-r.x)-r.yaw);I.st=cl(e*2.6,-1,1);
  if(Math.abs(e)>.62&&u>16)I.b=.5;if(Math.abs(track(P+la*1.4).k)<.014&&Math.abs(e)<.14&&(r.turbo>.45||r.boost>0)&&!r.fin)I.tb=1;}
}
