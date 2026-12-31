// drive a rider at every ramp from many offsets and angles; count what goes wrong
const dir=process.argv[2];const {Race}=await import(dir+'/src/sim.js');const {RAMPS,rampY,waveH,track,LAP}=await import(dir+'/src/race.js');
const HWd=.6,HL=1.3;const sum={};const ex=[];
for(const [ri,R] of RAMPS.entries()){if(ri!=process.argv[3])continue;const D=Math.sign(R.x1-R.x0),L=Math.abs(R.x1-R.x0),cz=R.zs.reduce((a,b)=>a+b)/R.zs.length;const S=sum[ri]={n:0,pop:0,clip:0,clipT:0,stuck:0,jump:0,lost:0,wedge:0};
 for(let dz=-7;dz<=7;dz+=.5)for(const an of[-.4,-.15,0,.15,.4])for(const v of[10,23])for(const mode of['run','side','back']){
  const g=new Race({seed:3,player:0});g.t=10+dz;const r=g.R[0];g.R.slice(1).forEach((q,i)=>{Object.assign(q,{x:420,z:20+i*8,P:40});q.ai=false;q.in.t=0;});r.ai=false;
  const a0=mode=='run'?-14:mode=='side'?L*.6:L+12,sz=mode=='side'?cz+Math.sign(dz||1)*(5+Math.abs(dz)*.3):cz+dz;const yaw=(D>0?0:Math.PI)+(mode=='back'?Math.PI:0)+(mode=='side'?-Math.sign(dz||1)*D*(1+an):an);
  const P=ri<2?R.x0+D*a0-372:null;Object.assign(r,{x:R.x0+D*a0,z:sz,yaw,vx:Math.cos(yaw)*v,vz:Math.sin(yaw)*v,y:waveH(R.x0+D*a0,sz,g.t),splashed:1});
  if(ri<2)r.P=r.maxP=P;else{let b=1e9;for(let p=60;p<LAP-372;p++){const t=track(p),d=(t.x-r.x)**2+(t.z-r.z)**2;if(d<b){b=d;r.P=r.maxP=p;}}}
  r.in.t=1;S.n++;let popA='',pop=0,clip=0,slow=0,jump=0,prev=r.y,wedge=0;
  for(let i=0;i<300;i++){if(r.rst>0)break;const y0=r.y,x0=r.x,z0=r.z;r.in.t=1;r.in.st=0;g.step(1/120);g.ev.length=0;
   if(r.y-y0>.35){pop=1;popA='x'+x0.toFixed(1)+'z'+z0.toFixed(1)+'y'+y0.toFixed(1)+'>'+r.y.toFixed(1);}if(r.jump)jump=1;
   const c=Math.cos(r.yaw),s=Math.sin(r.yaw);let in_=0;for(const f of[-1,0,1])for(const q of[-1,1]){const h=rampY(r.x+c*f*HL-s*q*HWd,r.z+s*f*HL+c*q*HWd);const own=r.y+Math.sin(r.pitch)*f*HL;if(h-own>.6)in_=1;}
   if(in_)clip++;const near=Math.abs(r.x-(R.x0+R.x1)/2)<L/2+3&&Math.abs(r.z-cz)<7;if(near&&r.speed<2)slow++;}
  const mk=mode[0]+(jump?'J':'');S.by??={};const B=S.by[mk]??={n:0,clip:0,cT:0,pop:0,stuck:0,worst:0,w:''};B.n++;B.pop+=pop;B.clip+=clip>6;B.cT+=clip;B.stuck+=slow>60;if(clip>B.worst){B.worst=clip;B.w=[dz,an,v].join();}if(pop)B.pw=(B.pw||'')+[dz,an,v,popA].join()+';';if(pop)S.pop++;if(clip>6)S.clip++;S.clipT+=clip;if(slow>60)S.stuck++;if(jump)S.jump++;if(mode=='run'&&(clip>30||pop)&&ex.length<6)ex.push([ri,dz,an,v,mode,clip,pop].join());
 }}
console.log(JSON.stringify(sum,null,0).replace(/},/g,'},\n'));console.log(ex.join(' | '));
