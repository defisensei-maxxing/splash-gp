// Splash GP: menus, input, camera, HUD. The race itself lives in sim.js, the picture in engine.js.
import * as THREE from 'three';
import {createEngine,KIT,TIERS} from './engine.js';
import {Race,LAPS,TOTAL,TRICK,LEVEL,HOLD} from './sim.js';
import {RINGS,LAP,PATH,FIN,MID,DECK,track,waveH,rampTop,cl,lerp,ss} from './race.js';
import {makeAudio} from './audio.js';
const $=i=>document.getElementById(i),V=(x,y,z)=>new THREE.Vector3(x,y,z),KMH=5.4,HL=['var(--lime)'];
const qs=new URLSearchParams(location.search),STILL=qs.has('still');
const show=(id,v)=>$(id).classList.toggle('hide',!v);
let save={name:'',rider:0,level:1,sound:1,gfx:'auto',best:{},races:0};try{Object.assign(save,JSON.parse(localStorage.getItem('splashgpxmas')||'{}'));}catch{}
const store=()=>{try{localStorage.setItem('splashgpxmas',JSON.stringify(save));}catch{}};
const touch=matchMedia('(pointer:coarse)').matches||qs.has('touch');document.body.classList.toggle('touch',touch);
const fmt=t=>{const m=t/60|0,s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(2);};
// the player's own name; the rivals keep theirs
const clean=s=>String(s||'').replace(/\s+/g,' ').trim().slice(0,12);save.name=clean(save.name);
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),nm=k=>k===G.player&&save.name?save.name.toUpperCase():KIT[k].name,BOLT='<svg class="bolt" viewBox="0 0 20 32" aria-hidden="true"><path d="M13 0 1 18h7L5 32 19 12h-7L17 0z"/></svg>';
const ORD=['','1<sup>ST</sup>','2<sup>ND</sup>','3<sup>RD</sup>','4<sup>TH</sup>'];
const RH=`<span class="rh">${BOLT}Ride through a ring to refill turbo</span>`,KEYS=touch?'<span>Throttle is automatic</span><span><kbd>◀ ▶</kbd>Steer</span><span><kbd>TURBO</kbd>Burn the bar</span><span>In the air: <kbd>◀ ▶</kbd>Roll <kbd>FLIP</kbd> <kbd>SUPERMAN</kbd></span>'+RH:
 '<span><kbd>↑</kbd>Go</span><span><kbd>← →</kbd>Steer</span><span><kbd>↓</kbd>Brake</span><span><kbd>Space</kbd>Turbo</span><span>In the air: <kbd>↓</kbd>Backflip <kbd>← →</kbd>Barrel roll <kbd>Space</kbd>Superman</span><span><kbd>R</kbd>Reset</span><span><kbd>P</kbd>Pause</span>'+RH;
$('keys').innerHTML=$('keys2').innerHTML=KEYS;
// ---------- input
const K={},I={st:0,tq:null,l:0,r:0,a:0,z:0};
const MAP={ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',Space:'t',ShiftLeft:'t',ShiftRight:'t'};
let E,G,mode='load',paused=false,slow=1,real=0,sel=save.rider,msgT=0,finT=0,shot=null;const A=makeAudio();A.set(!!save.sound);
const me=()=>G.R[G.player];
const airTrick=k=>{const r=G&&me();if(!r||!r.jump||mode!='race')return false;I.tq={d:'B',u:'F',l:'L',r:'R',t:'S'}[k];I.tw=!!r.trick;return true;};
const NI=$('nm');NI.value=save.name;NI.addEventListener('input',()=>{save.name=clean(NI.value);store();marks();});
NI.addEventListener('keydown',e=>{e.stopPropagation();if(e.isComposing)return;if(e.code==='Enter'){e.preventDefault();startRace();}else if(e.code==='Escape')NI.blur();else if(!NI.value&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){e.preventDefault();pick((sel+(e.code==='ArrowLeft'?3:1))%4);}});
addEventListener('keydown',e=>{const k=MAP[e.code];if(k){if(mode==='race'||mode==='menu'&&k!='t')e.preventDefault();if(!e.repeat&&!K[k]){K[k]=1;airTrick(k);if(mode==='menu'&&!e.repeat){if(k=='l')pick((sel+3)%4);if(k=='r')pick((sel+1)%4);}}return;}
 if(e.repeat)return;if(e.code==='Enter'&&document.activeElement===document.body){if(mode==='menu')startRace();else if(mode==='res')startRace();}
 if((e.code==='KeyP'||e.code==='Escape')&&mode==='race')setPause(!paused);if(e.code==='KeyR'&&mode==='race'&&!me().fin&&G.t>1)G.reset(me());if(e.code==='KeyF')$('fps').classList.toggle('hide');if(e.code==='KeyM')$('snd').click();});
addEventListener('keyup',e=>{const k=MAP[e.code];if(k)K[k]=0;});addEventListener('blur',()=>{for(const k in K)K[k]=0;I.l=I.r=I.a=I.z=0;});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='race')setPause(true);A.pause(document.hidden);});
{const bind=(id,k,air)=>{const el=$(id);const off=()=>{I[k]=0;el.classList.remove('on');};el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId);}catch{}el.classList.add('on');if(!airTrick(air)||k==='l'||k==='r')I[k]=1;});for(const t of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(t,off);};bind('tl','l','l');bind('tr','r','r');bind('ta','a','d');bind('tz','z','t');}
// a free host may add its badge in the bottom right corner: keep the controls clear of it
{const f=()=>{const b=$('nl-badge-frame');document.body.classList.toggle('badge',!!b&&b.getBoundingClientRect().height>10);};new MutationObserver(f).observe(document.body,{childList:true,subtree:false,attributes:false});setInterval(f,1500);}
addEventListener('contextmenu',e=>e.preventDefault());
function control(dt){const r=me(),q=r.in,t=(K.r||I.r?1:0)-(K.l||I.l?1:0);I.st+=cl(t-I.st,-dt*(t?7:10),dt*(t?7:10));if(r.fin)return;q.st=I.st;q.t=touch?(I.z?0:1):(K.u?1:0);q.b=K.d||I.z?1:0;q.tb=K.t||I.a?1:0;if(I.tq){if(r.jump&&!r.trick&&r.jump.t>.05){if(!I.tw||r.jump.T-r.jump.t>TRICK[I.tq].d*.85)q.trick=I.tq;I.tq=null;}else if(!r.jump)I.tq=null;}
 // rocket start: hit the throttle as the lights change
 if(G.t<0){const thr=q.t&&!I.pt;if(thr)I.thrT=G.t;I.pt=q.t;}else if(!I.rk&&G.t<.25){const early=I.thrT??(q.t?G.t:null);if(early!=null){I.rk=1;if(early>-.32){r.kick=1.5;message('ROCKET START!',1.2);A.play('whoosh',.6,1.2,.9);}}}}
// ---------- camera
let cam=null;
function chase(dt){const r=me(),v=r.speed,dirY=v>3?Math.atan2(r.vz,r.vx):r.yaw;let a=r.yaw+wrap(dirY-r.yaw)*.45;if(!cam)cam={a:r.yaw,y:r.y,h:0,d:6.4,f:62,ro:0,k:0};const w=wrap(a-cam.a);cam.a+=w*Math.min(1,(r.jump?1.6:4.6)*dt);
 const J=r.jump?1:0;cam.h+=(J-cam.h)*Math.min(1,3*dt);cam.y+=((r.y<.9?.15:r.y)-cam.y)*Math.min(1,(r.x<13?9:5)*dt);const tb=Math.max(r.boost,r.kick>0?1:0);cam.k+=(tb-cam.k)*Math.min(1,4*dt);
 cam.d+=((6.3+2.6*cam.h+.9*cam.k)-cam.d)*Math.min(1,4*dt);cam.f+=((60+cl(v/24)*12+13*cam.k)-cam.f)*Math.min(1,4*dt);cam.ro+=(-r.lean*.13-cam.ro)*Math.min(1,5*dt);
 const c=Math.cos(cam.a),s=Math.sin(cam.a),sh=(.012+.03*cl(v/24)**2+.03*cam.k)*(r.air?.3:1)+(r.land<.4&&r.landV>4?.14*Math.exp(-r.land*9):0),n=q=>(Math.sin(real*q*6.1+q)*.6+Math.sin(real*q*13.7+q*3)*.4)*sh;
 const px=r.x-c*cam.d,pz=r.z-s*cam.d,top=rampTop(px,pz,1.2)+1.1;cam.g=top>0?Math.max(top,(cam.g||0)-9*dt):Math.max(0,(cam.g||0)-9*dt);const floor=Math.max(waveH(px,pz,G.t)+.7,Math.min(cam.g,top>0?9:cam.g)),py=Math.max(floor,cam.y+2.35+.25*cam.h);
 const deck=r.x<13?Math.max(py,DECK+1.6*ss(16,4,px)+.6):py;
 return{p:V(px+n(1.1),deck+n(1.3),pz+n(.9)),l:V(r.x+c*7,lerp(cam.y+.95,r.y+.7,.55*cam.h),r.z+s*7),f:cam.f,ro:cam.ro,rush:cl(v/22-.35)*.75+cam.k*.6,streak:cam.k,who:r.k};}
const wrap=a=>{while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a;};
let mc=null;
function menuCam(dt){const r=G.R[sel],pt=innerWidth<innerHeight,T={z:r.z};if(!mc)mc={z:r.z};mc.z+=(T.z-mc.z)*Math.min(1,5*dt);const z=mc.z,b=Math.sin(real*.3)*.18;return{p:V(r.x+3.5,r.y+1.5+.05*Math.sin(real*.5),z+1.0+b),l:V(r.x-.4,r.y+(pt?1.0:1.12),z+(pt?-.05:.78)),f:pt?44:40,who:sel,shEx:12,shF:V(r.x,0,z),menu:sel};}
function blend(a,b,t){return{...b,p:a.p.clone().lerp(b.p,t),l:a.l.clone().lerp(b.l,t),f:lerp(a.f,b.f,t),ro:(b.ro||0)*t};}
function camera(dt){if(mode==='menu')return menuCam(dt);const r=me();
 if(G.t<.7){const u=cl((G.t+4)/4),g={p:V(-10.6+1.2*u,5.6,MID),l:V(10,4.9-.4*u,MID),f:54,who:r.k};if(G.t<-.5)return g;return blend(g,chase(dt),ss(-.5,.7,G.t));}
 if(r.fin){const q=G.t-r.fin;if(!shot)shot={a:r.yaw};const an=shot.a+lerp(-.5,.7,cl(q/9)),R=lerp(6.5,4.5,ss(0,2.5,q)),w=ss(.35,.36,q);if(!w)return chase(dt);if(!shot.c){shot.c=1;E.cut();}return{p:V(r.x+Math.cos(an)*R,Math.max(1.75,r.y+1.4),r.z+Math.sin(an)*R),l:V(r.x,r.y+1.35,r.z).add(V(Math.sin(an),0,-Math.cos(an)).multiplyScalar(-1.5*(innerWidth>innerHeight?1:0)*ss(1.5,3,q))),f:44,who:r.k,flash:0};}
 return chase(dt);}
// ---------- HUD
const row=[];
{$('riders').innerHTML=KIT.map((k,i)=>`<button class="sk" data-i="${i}" style="--k:${k.main}">${k.name}</button>`).join('');$('riders').onclick=e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i);};
 $('lv').innerHTML=LEVEL.map((l,i)=>`<button data-i="${i}">${l.n}</button>`).join('');$('lv').onclick=e=>{const b=e.target.closest('button');if(b){save.level=+b.dataset.i;store();marks();}};
 $('pos').innerHTML=KIT.map(k=>`<div class="sk" style="--k:${k.main}"><i></i><s></s><b></b><em></em></div>`).join('');row.push(...$('pos').children);
 const X=x=>x,Z=z=>z;let d='';for(let i=0;i<PATH.N;i+=4)d+=(i?'L':'M')+PATH.x[i].toFixed(1)+' '+PATH.z[i].toFixed(1);$('map').setAttribute('viewBox','-12 8 458 80');$('map').innerHTML=`<path d="${d}Z" fill="none" stroke="rgba(10,24,48,.8)" stroke-width="13" stroke-linejoin="round"/><path d="${d}Z" fill="none" stroke="#fff" stroke-width="4"/><path d="M-4 17.25H70" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/><path d="M372 6V29" stroke="#c8ff3d" stroke-width="6"/>`+RINGS.map(q=>`<rect x="${q[0]-5}" y="${q[1]-5}" width="10" height="10" transform="rotate(45 ${q[0]} ${q[1]})" fill="#c8ff3d" stroke="#0a1830" stroke-width="2.5"/>`).join('')+KIT.map(k=>`<circle r="8" fill="${k.main}" stroke="#fff" stroke-width="2.5"/>`).join('');}
const dots=[...$('map').querySelectorAll('circle')],gems=[...$('map').querySelectorAll('rect')];
function names(){row.forEach((e,k)=>{const b=e.querySelector('b'),n=nm(k);b.textContent=n;b.style.fontSize=Math.min(1,7.5/n.length)+'em';});}
function marks(){[...$('riders').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===sel));[...$('lv').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===save.level));const k=KIT[sel];const n=save.name?save.name.toUpperCase():k.name;$('plate').innerHTML=`<b class="sk" style="background:${k.main};font-size:calc(var(--u)*${Math.min(8,60/n.length)})">${esc(n)}<small>#${k.num}</small></b><span class="sk">${save.name?'Riding as '+k.name:k.tag}</span>`;}
function pick(i){sel=save.rider=i;store();marks();A.start();A.play('whoosh',.25,1.6,1);}
function message(t,d=1.4,bg){$('msg').innerHTML=`<span class="sk" style="${bg?'background:'+bg:''}">${t}</span>`;$('msg').style.opacity=1;msgT=d;}
function call(t,p,k){const d=document.createElement('div');d.className='sk';d.style.setProperty('--k',k);d.innerHTML=t+(p?`<small>+${p}</small>`:'');const c=$('call');c.append(d);while(c.children.length>(touch?2:4))c.firstChild.remove();setTimeout(()=>d.style.opacity=0,1700);setTimeout(()=>d.remove(),2100);}
const charge=()=>{const e=$('tb');e.classList.remove('hit');void e.offsetWidth;e.classList.add('hit');};
const last={};const put=(k,el,v)=>{if(last[k]!==v){last[k]=v;el.innerHTML=v;}};
let cd='';
function hud(dt){const r=me(),t=G.t;$('hud').classList.toggle('fin',!!r.fin);
 const L=t<-1.8?'':t<-1.2?'3':t<-.6?'2':t<0?'1':t<.8?'GO!':'';if(L!==cd){cd=L;const e=$('cd');e.textContent=L;e.style.color=L==='GO!'?'var(--lime)':'#fff';e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');if(L)A.beep(L==='GO!'?1480:740,L==='GO!'?.6:.2);if(L==='GO!'){A.say('off',true);A.play('roar',.5);}}
 const ord=[...G.R].sort((a,b)=>a.pos-b.pos),lead=ord[0];ord.forEach((q,i)=>{const e=row[q.k];const top=`calc(var(--u)*${i*4.35})`;if(e._t!==top){e._t=top;e.style.top=top;}put('p'+q.k,e.children[0],i+1);e.classList.toggle('me',q.k===G.player);
  if((frame+q.k*3)%12===0)put('g'+q.k,e.querySelector('em'),i===0||t<1?'':q.fin&&lead.fin?'+'+(q.fin-lead.fin).toFixed(2):'+'+Math.max(0,(lead.P-q.P)/22).toFixed(1));});
 put('lap',$('lap').firstElementChild,`LAP ${Math.min(LAPS,r.lap+1)}/${LAPS}`);put('time',$('lap').lastElementChild,fmt(Math.max(0,r.fin||t)));
 put('spd',$('sp').querySelector('span'),String(Math.round(r.speed*KMH)));$('tb').firstElementChild.style.transform=`scaleX(${r.turbo.toFixed(3)})`;$('tb').classList.toggle('on',r.boost>0);$('tb').classList.toggle('full',r.turbo>.95&&!r.boost);
 put('pl',$('pl'),t>1?ORD[r.pos]:'');G.R.forEach((q,i)=>{dots[i].setAttribute('cx',q.x);dots[i].setAttribute('cy',q.z);dots[i].setAttribute('r',i===G.player?10:7);});G.rings.forEach((q,i)=>{const o=q.t>0?.2:1;if(gems[i]._o!==o)gems[i].style.opacity=gems[i]._o=o;});
 if(msgT>0&&(msgT-=dt)<=0)$('msg').style.opacity=0;
 const J=r.jump;show('air',!!J&&!r.fin);if(J){const left=cl(1-J.t/J.T),a=$('air'),need=r.trick?(TRICK[r.trick.id].d*.8-r.trick.t):0,b=need>J.T-J.t;a.querySelector('i').style.transform=`scaleX(${left})`;a.querySelector('u').style.transform=`scaleX(${r.trick?cl((TRICK[r.trick.id].d-r.trick.t)/J.T):0})`;a.classList.toggle('bad',b);
  put('air',a.querySelector('p'),r.trick?(b?'TOO LATE!':'HOLD ON…'):J.T-J.t>TRICK.L.d?(touch?'◀ ▶ roll · FLIP · SUPERMAN':'<kbd>↓</kbd>flip &nbsp;<kbd>← →</kbd>roll &nbsp;<kbd>Space</kbd>superman'):'LAND IT');}
 if(touch){put('ta',$('ta'),J?'FLIP':'TURBO');put('tz',$('tz'),J?'SUPER<br>MAN':'BRAKE');}}
// ---------- race events
function events(){const p=me();for(const e of G.ev){E.event(e,G);const mine=e.k===G.player,r=G.R[e.k],d=mine?0:Math.hypot(r.x-p.x,r.z-p.z),g=mine?1:Math.max(0,1-d/45);
 if(e.type==='splash'||e.type==='land'||e.type==='wipe')A.play('splash',.55*g*cl(e.v/9,.4,1.2),e.type==='wipe'?.8:.95+Math.random()*.2);
 if(e.type==='hop')A.play('splash',.18*g,1.4);
 if(mine)switch(e.type){
  case'lip':A.play('whoosh',.35,1.1,1);if(p.z<45)A.play('roar',.25,1);break;
  case'trickDone':call(TRICK[e.id].n,e.p,KIT[e.k].main);A.beep(520+130*e.n,.16);if(e.n===1)A.say({B:'flip',F:'flip',L:'roll',R:'roll',S:'super'}[e.id],false,16);break;
  case'bank':if(e.n>1){message(`${e.n}x COMBO +${e.p}`,1.5);A.say('combo',false,20);A.play('roar',.5);}break;
  case'wipe':message('WIPEOUT!',1.4,'var(--red)');A.say('wipe',true);break;
  case'turbo':A.play('whoosh',.5,1.5,1.1);break;
  case'reset':I.tq=null;$('fade').style.opacity=1;A.play('whoosh',.35,.7,.8);break;
  case'placed':E.cut();cam=null;$('fade').style.opacity=0;message('BACK ON TRACK',HOLD);break;case'ring':message(BOLT+'TURBO FULL',1.2);charge();[784,988,1319].forEach((f,i)=>setTimeout(()=>A.beep(f,.18),i*75));A.play('whoosh',.45,1.7,1);break;case'can':charge();A.beep(980,.1);setTimeout(()=>A.beep(1470,.14),70);break;
  case'buoy':case'bump':case'knock':A.beep(130,.12);break;
  case'pass':if(e.pos===1&&G.t>9&&!p.fin)A.say('lead',false,14);break;
  case'lap':message(e.lap===LAPS?'FINAL LAP':'LAP '+e.lap,1.8,e.lap===LAPS?'var(--red)':'');if(e.lap===LAPS)A.say('final',true);A.play('roar',.4);break;
  case'finish':slow=.25;$('call').innerHTML='';finT=0;A.say(e.place===1?'win':'lose',true);A.play('roar',.9);if(e.place===1){A.play('pop',.8);setTimeout(()=>A.play('pop',.7,.85),900);}message(['','WINNER!','2ND PLACE','3RD PLACE','4TH PLACE'][e.place],2.2,e.place===1?'var(--red)':'');break;}
 else{if(e.type==='pass'&&e.pos===1&&p.pos===2&&G.t>9&&!p.fin)A.say('lost',false,14);if(e.type==='trickDone'&&d<40&&!touch)call(KIT[e.k].name+' '+TRICK[e.id].n.toLowerCase(),0,'rgba(10,24,48,.8)');}
 }G.ev.length=0;}
// ---------- flow
function newRace(){const lanes=[[1,2,0,3],[2,1,0,3],[0,3,1,2],[0,3,2,1]];return new Race({player:sel,level:save.level,seed:(Math.random()*1e9)|0});}
function toMenu(){mode='menu';paused=false;$('fade').style.opacity=0;G=newRace();E.reset();cam=null;mc=null;shot=null;slow=1;show('menu',1);show('hud',0);show('res',0);show('pause',0);show('pz',0);show('gfx',1);marks();}
function startRace(){A.start();const k=save.races;save.races++;store();G=newRace();E.reset();cam=null;shot=null;slow=1;cd='';I.rk=0;I.thrT=null;I.pt=0;I.tq=null;finT=0;mode='race';paused=false;names();$('call').innerHTML='';$('msg').style.opacity=$('fade').style.opacity=0;for(const q of['menu','res','pause'])show(q,0);show('hud',1);show('pz',1);show('gfx',0);show('touch',touch);if(document.activeElement)document.activeElement.blur();setTimeout(()=>A.say('ready',true),250);}
function setPause(v){if(mode!=='race'||me().fin)return;paused=v;show('pause',v);A.pause(v);if(!v)lastT=0;}
function results(first){const r=me();if(first){mode='res';show('hud',0);show('res',1);show('pz',0);show('gfx',1);const b=save.best[save.level],nb=!b||r.fin<b;if(nb){save.best[save.level]=r.fin;store();}$('rh').textContent=r.pos===1?nm(r.k)+' WINS':['','','2ND PLACE','3RD PLACE','4TH PLACE'][r.pos];$('rs').textContent=nb?'New best time on '+LEVEL[save.level].n:'Best on '+LEVEL[save.level].n+': '+fmt(save.best[save.level]);
  const tr=Object.values(r.tricks).reduce((a,b)=>a+b,0);$('st').textContent=`Best lap ${fmt(Math.min(...r.lapT.slice(1)))}. ${tr} trick${tr===1?'':'s'} landed for ${r.score} points, ${r.rings} turbo ring${r.rings===1?'':'s'} and ${r.cans} present${r.cans===1?'':'s'} grabbed, ${r.wipes} wipeout${r.wipes===1?'':'s'}.`;}
 const o=[...G.R].sort((a,b)=>a.pos-b.pos);put('tab',$('tab'),o.map((q,i)=>`<div class="sk ${q.k===G.player?'me':''}" style="--k:${KIT[q.k].main}"><i>${i+1}</i>${esc(nm(q.k))}<span>${q.score} pts</span><span>${q.fin?fmt(q.fin):'racing'}</span></div>`).join(''));}
$('go').onclick=$('again').onclick=$('restart').onclick=()=>{A.pause(false);startRace();};$('tomenu').onclick=$('quit').onclick=()=>{A.pause(false);toMenu();};$('resume').onclick=()=>setPause(false);$('pz').onclick=()=>setPause(!paused);
const sndT=()=>$('snd').textContent=A.on?'Sound on':'Sound off';$('snd').onclick=()=>{A.start();save.sound=A.toggle()?1:0;store();sndT();};sndT();
const GX=['auto','low','medium','high'];const auto0=()=>{if(touch)return Math.min(screen.width,screen.height)>700?1:0;return 2;};const gfxT=()=>$('gfx').textContent='Graphics: '+save.gfx[0].toUpperCase()+save.gfx.slice(1);gfxT();
$('gfx').onclick=()=>{save.gfx=GX[(GX.indexOf(save.gfx)+1)%4];store();gfxT();E.setTier(save.gfx==='auto'?auto0():GX.indexOf(save.gfx)-1);E.setScale(1);E.cut();bad=0;};
// ---------- loop
let fa=0,fn=0,lastT=0,frame=0,acc=0,cnt=0,bad=0;
function tick(dt){frame++;real+=dt;if(paused)return;let sd=dt*slow;
 if(mode==='race'||mode==='res'){if(mode==='race')control(sd);const n=Math.max(1,Math.ceil(sd*120));for(let i=0;i<n;i++)G.step(sd/n);events();if(me().fin){finT+=dt;if(finT>.9)slow=Math.min(1,slow+dt*1.5);if(finT>3.6&&mode==='race')results(true);else if(mode==='res'&&frame%20===0)results();}if(mode==='race')hud(dt);}
 else sd=dt;
 const c=camera(sd);if(mode==='menu')c.wt=real;E.frame(G,c,sd,real);const p=me();let nr=0;for(const r of G.R)if(r!==p)nr=Math.max(nr,1-Math.hypot(r.x-p.x,r.z-p.z)/30);A.frame({...p,t:G.t},nr,mode==='res'?'race':mode);}
function perf(ms){if(save.gfx!=='auto'||mode==='load'||document.hidden)return;if(ms>250)return;acc+=ms;if(++cnt<45)return;const a=acc/cnt;acc=cnt=0;if(a>20.5)bad++;else bad=Math.max(0,bad-.5);if(bad>=2){bad=0;if(a>34&&E.tier>0)E.setTier(E.tier-1);else if(E.scale>.66)E.setScale(E.scale*.86);else if(E.tier>0)E.setTier(E.tier-1);else if(E.scale>.5)E.setScale(E.scale*.9);}}
function loop(t){requestAnimationFrame(loop);if(!lastT){lastT=t;return;}const ms=t-lastT;lastT=t;fa+=ms;if(++fn>=30){$('fps').textContent=Math.round(1000*fn/fa)+' fps · '+['low','medium','high'][E.tier]+' · '+E.px.join('x');fa=fn=0;}perf(ms);tick(Math.min(ms/1000,.05));}
const LT=['Chilling the sea…','Snowing on the beach…','Waxing the skis…','Handing out Santa hats…','Letting the crowd in…','Checking the start lights…'];
(async()=>{try{await Promise.all(['900 20px Saira Extra Condensed','700 20px Saira Extra Condensed'].map(f=>document.fonts.load(f)));
 const cv=$('c');const t0=qs.has('q')?+qs.get('q'):save.gfx==='auto'?auto0():GX.indexOf(save.gfx)-1;
 E=await createEngine(cv,p=>{$('bar').firstElementChild.style.width=p*100+'%';$('lt').textContent=LT[Math.min(LT.length-1,p*LT.length|0)];},t0,STILL);
 const rs=()=>E.resize(innerWidth,innerHeight);rs();addEventListener('resize',rs);
 toMenu();await E.steps();E.frame(G,menuCam(.016),.016,0);show('opts',1);if(!save.name&&!touch)NI.focus({preventScroll:true});$('load').style.opacity=0;setTimeout(()=>show('load',0),500);
 window.GAME={get G(){return G;},E,tick,start:startRace,menu:toMenu,K,I,A,set sel(v){pick(v);},get mode(){return mode;},get cam(){return cam;},set slow(v){slow=v;},frame:(c,wt)=>E.frame(G,{...c,p:V(...c.p),l:V(...c.l)},.016,real+=.016),ready:1};
 if(!STILL)requestAnimationFrame(loop);
}catch(e){console.error(e);$('lt').textContent='This browser could not start the 3D view. Try Chrome or Safari with hardware acceleration on. ('+(e&&e.message||e)+')';}})();
