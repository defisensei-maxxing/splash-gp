import {open} from './drive.mjs';
export async function sess(w,h,q,ctx){const o=await open(w,h,'still&'+q,ctx);const {p}=o;
 o.run=(n,dt=1/30)=>p.evaluate(([n,dt])=>{const E=GAME.E,f=E.frame;E.frame=(g,c,d)=>{E.cam.position.copy(c.p);E.advance(g,d);};for(let i=0;i<n-2;i++)GAME.tick(dt);E.frame=f;GAME.tick(1/60);GAME.tick(1/60);const r=GAME.G.R[GAME.G.player];return[GAME.G.t.toFixed(2),'P',r.P.toFixed(0),'lap',r.lap,'pos',r.pos,'v',r.speed.toFixed(1),'y',r.y.toFixed(1),r.trick?.id,E.rn.info.render.triangles,E.rn.info.render.calls].join(' ');},[n,dt]);
 o.until=(cond,max=3000)=>p.evaluate(([c,max])=>{const E=GAME.E,f=E.frame;E.frame=(g,c,d)=>{E.cam.position.copy(c.p);E.advance(g,d);};const ok=new Function('r','G','return '+c);let i=0;while(i++<max&&!ok(GAME.G.R[GAME.G.player],GAME.G))GAME.tick(1/30);E.frame=f;return i;},[cond,max]);
 o.snap=f=>p.screenshot({path:'shots/'+f,type:'jpeg',quality:85});o.auto=()=>p.evaluate(()=>{GAME.start();GAME.G.R[GAME.G.player].ai=true;});return o;}

import{mkdirSync}from'fs';mkdirSync('shots',{recursive:true});
