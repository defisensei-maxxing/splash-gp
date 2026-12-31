import {cl,lerp} from './race.js';
const FILES=['engine2','idle','crowd','roar','splash','whoosh','pop','music','vo-ready','vo-off','vo-flip','vo-roll','vo-super','vo-combo','vo-wipe','vo-lead','vo-lost','vo-final','vo-win','vo-lose'];
export function makeAudio(){let ac=null,master,mus,fx,vo,on=true;const B={},raw={};let voEnd=0,ready=false,eng=null;const last={};
 for(const f of FILES)raw[f]=fetch('au/'+f+'.mp3').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
 // overlap the tail onto the head so a loop has no gap
 const loopBuf=(b,s,e,x)=>{const sr=b.sampleRate,n=(e-s-x)*sr|0,k=x*sr|0,o=ac.createBuffer(b.numberOfChannels,n,sr);for(let c=0;c<b.numberOfChannels;c++){const a=b.getChannelData(c),d=o.getChannelData(c),i0=s*sr|0;for(let i=0;i<n;i++)d[i]=a[i0+i];for(let i=0;i<k;i++){const w=i/k;d[i]=d[i]*Math.sqrt(w)+a[i0+n+i]*Math.sqrt(1-w);}}return o;};
 const loop=(b,g,out,rate=1)=>{const s=ac.createBufferSource(),G=ac.createGain();s.buffer=b;s.loop=true;s.playbackRate.value=rate;G.gain.value=g;s.connect(G).connect(out);s.start();return{s,G};};
 const A={get on(){return on;},
  async start(){if(ac){ac.resume();return;}const X=window.AudioContext||window.webkitAudioContext;if(!X)return;try{ac=new X();}catch{return;}ac.resume();const cmp=ac.createDynamicsCompressor();cmp.threshold.value=-14;cmp.ratio.value=5;master=ac.createGain();master.gain.value=on?.9:0;master.connect(cmp).connect(ac.destination);mus=ac.createGain();fx=ac.createGain();vo=ac.createGain();mus.gain.value=.30;fx.gain.value=.8;vo.gain.value=1.1;for(const g of[mus,fx,vo])g.connect(master);
   await Promise.all(FILES.map(async f=>{const a=await raw[f];if(a)try{B[f]=await ac.decodeAudioData(a);}catch{}}));
   if(B.music)A.m=loop(loopBuf(B.music,.05,B.music.duration-.1,.6),1,mus);if(B.crowd)A.c=loop(loopBuf(B.crowd,.5,B.crowd.duration-.5,1),0,fx);
   if(B.engine2){const e=loopBuf(B.engine2,.4,B.engine2.duration-.5,.4);const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2500;lp.connect(fx);eng={lp,me:loop(e,0,lp,.6),ot:loop(e,0,fx,.8)};}
   if(B.idle)A.i=loop(loopBuf(B.idle,.4,B.idle.duration-.5,.4),0,fx);
   const nb=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=700;bp.Q.value=.5;bp.connect(fx);A.w=loop(nb,0,bp);ready=true;},
  toggle(){on=!on;if(master)master.gain.setTargetAtTime(on?.9:0,ac.currentTime,.05);return on;},set(v){on=v;if(master)master.gain.value=on?.9:0;},
  play(n,g=1,rate=1,off=0){if(!ready||!B[n])return;const s=ac.createBufferSource(),G=ac.createGain();s.buffer=B[n];s.playbackRate.value=rate;G.gain.value=g;s.connect(G).connect(fx);s.start(0,off);},
  beep(f,l){if(!ac)return;const o=ac.createOscillator(),G=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.value=f;G.gain.setValueAtTime(.35,t);G.gain.exponentialRampToValueAtTime(.001,t+l);o.connect(G).connect(fx);o.start(t);o.stop(t+l);},
  /** commentary: never talks over itself; force cuts in for the big moments */
  say(n,force,cool=9){if(!ready||!B['vo-'+n])return;const t=ac.currentTime;if(!force&&(t<voEnd+.8||t-(last[n]??-99)<cool))return;if(A.v&&t<voEnd)try{A.v.stop();}catch{}last[n]=t;const s=ac.createBufferSource();s.buffer=B['vo-'+n];s.connect(vo);s.start();A.v=s;voEnd=t+s.buffer.duration;mus.gain.setTargetAtTime(.15,t,.08);mus.gain.setTargetAtTime(.30,voEnd,.25);},
  frame(p,near,mode){if(!ready)return;const t=ac.currentTime,set=(q,v,k=.08)=>q.setTargetAtTime(v,t,k);const race=mode==='race'&&p.t>=-3.5;const u=cl(p.speed/31);
   if(eng){set(eng.me.G.gain,race&&p.t>0?lerp(.16,.34,u):0);set(eng.me.s.playbackRate,(p.air?1.32:lerp(.55,1.12,u))+.16*p.boost,.1);set(eng.lp.frequency,p.air?1500:lerp(1400,6500,u));set(eng.ot.G.gain,race?near*.16:0);set(eng.ot.s.playbackRate,lerp(.7,1.05,u)*.93);}
   if(A.i)set(A.i.G.gain,race&&p.t<.5?.35:0,.2);if(A.w)set(A.w.G.gain,race?u*u*.10+(p.air?.05:0):0);
   if(A.c)set(A.c.G.gain,mode==='race'?.10+.42*Math.exp(-Math.max(0,p.z-8)/26)*(.5+.5*Math.exp(-(((p.x-190)/60)**2))+.6*Math.exp(-(((p.x-360)/60)**2))):.28,.3);},
  pause(v){if(ac)v?ac.suspend():ac.resume();}};
 return A;}
