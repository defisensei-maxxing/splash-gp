import {sess} from './lib.mjs';const s=await sess(960,540,'q=0');const p=s.p;const T=process.argv[2]||'m';let bad=0;const ok=(n,v,x='')=>{console.log(v?'PASS':'FAIL',n,x);if(!v)bad++;};
const R=()=>p.evaluate(()=>{const r=GAME.G.R[GAME.G.player],G=GAME.G;return{t:G.t,x:+r.x.toFixed(1),z:+r.z.toFixed(1),yaw:+r.yaw.toFixed(2),P:r.P,v:r.speed,rst:r.rst,n:r.resets,off:r.off,dir:r.dir,fade:document.getElementById('fade').style.opacity,msg:document.getElementById('msg').textContent};});
await p.click('#go');await s.until('G.t>-.2');await p.keyboard.down('ArrowUp');await s.until('r.x>95');
// 1. turn round with real keys and ride the wrong way
await p.keyboard.down('ArrowLeft');await s.until('r.dir<-.7||r.rst>0');await p.keyboard.up('ArrowLeft');let a=await R();const t0=a.t;ok('turned round',a.dir<0||a.rst>0,JSON.stringify(a));
await s.until('r.rst>0',200);a=await R();ok('wrong way starts a reset by itself',a.rst>0&&a.fade==='1',(a.t-t0).toFixed(2)+'s after turning');const t1=a.t;await s.snap(T+'r1.jpg');
await s.until('r.rst<1.8');await s.run(9);await s.snap(T+'r2.jpg');a=await R();ok('back on course, facing forward',a.off===0&&a.dir>.99&&a.fade==='0'&&/BACK ON TRACK/.test(a.msg),JSON.stringify(a));
await s.until('r.rst<=0');a=await R();ok('costs about 2.3 s standing',Math.abs(a.t-t1-2.3)<.1,(a.t-t1).toFixed(2));await s.until('false',45);a=await R();ok('racing again',a.v>14&&a.rst===0,a.v.toFixed(1));
// 2. leave the course sideways
await p.evaluate(()=>{const r=GAME.G.R[GAME.G.player];Object.assign(r,{x:200,z:33,yaw:1.2,vx:5,vz:14,P:-172,maxP:-172,goodP:-172,hiP:-172,y:0,air:0,jump:null});});for(let i=0;i<60;i++){a=await R();if(a.rst>0)break;const k=a.yaw<1.3?'ArrowRight':a.yaw>1.7?'ArrowLeft':null;if(k)await p.keyboard.down(k);await s.until('false',3);if(k)await p.keyboard.up(k);}ok('off the course resets',a.n===2,a.n);await s.until('r.rst<=0');a=await R();ok('back inside the buoys',a.off===0,a.x+','+a.z);
// 3. R key
await s.until('false',30);await p.keyboard.press('r');a=await R();ok('R resets with the same cost',a.rst>2.2);await s.until('r.rst<=0');
// 4. pictures at the ramps
const put=o=>p.evaluate(o=>{const G=GAME.G,r=G.R[G.player];G.R.forEach((q,i)=>{if(q!==r){q.ai=false;q.in.t=0;q.x=30;q.z=40+i*4;}});Object.assign(r,{yaw:0,vz:0,vx:20,air:0,jump:null,trick:null,y:0,rst:0,ghost:0,wo:0,wayT:0,offT:0,stuckT:0},o);r.maxP=r.goodP=r.hiP=r.P;},o);
const cases=[['gap between the twin ramps',{x:125,z:17.25,P:-247}],['edge of the ramp',{x:125,z:12.6,P:-247}],['side of the ramp',{x:138,z:8,yaw:.6,vx:16,vz:10,P:-234}]];
let i=0;for(const[n,o]of cases){await put(o);await s.until('r.x>146||r.rst>0',90);await s.run(3);await s.snap(T+'c'+(++i)+'.jpg');a=await p.evaluate(()=>{const r=GAME.G.R[GAME.G.player];return[r.x,r.y,r.z,r.speed,!!r.jump].map(v=>typeof v=='number'?+v.toFixed(1):v).join();});console.log('CASE',n,a);await s.until('r.x>190',150);}
console.log('failures',bad);await s.close();
