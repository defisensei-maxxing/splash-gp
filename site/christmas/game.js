(()=>{var Sf=0,Th=1,Ef=2;var Js=1,wf=2,Or=3,Fi=0,_n=1,Fe=2,Ks=0,Br=1,js=2,Ah=3,Rh=4,Al=5;var Qs=100,Tf=101,Af=102,Rf=103,Cf=104,If=200,Oa=201,Pf=202,Lf=203,Ch=204,Ih=205,Df=206,Nf=207,Uf=208,Ff=209,Of=210,Bf=211,zf=212,kf=213,Hf=214,Xo=0,qo=1,Yo=2,Ar=3,Zo=4,$o=5,Jo=6,Ko=7,Ph=0,Gf=1,Vf=2,si=0,Lh=1,Dh=2,Nh=3,Uh=4,Fh=5,Oh=6,Bh=7;var zh=300,es=301,As=302,Ba=303,za=304,vs=1e3,Li=1001,jo=1002,$e=1003,Rl=1004;var kh=1005;var xn=1006,Wf=1007;var Ei=1008;var zn=1009,Hh=1010,Gh=1011,zr=1012,Cl=1013,Zn=1014,sn=1015,on=1016,Il=1017,Pl=1018,tr=1020,Vh=35902,Wh=35899,Xh=1021,qh=1022,pn=1023,Di=1026,Oi=1027,Ll=1028,Dl=1029,Rs=1030,Nl=1031;var Ul=1033,ka=33776,Ha=33777,Ga=33778,Va=33779,Fl=35840,Ol=35841,Bl=35842,zl=35843,kl=36196,Hl=37492,Gl=37496,Vl=37488,Wl=37489,Wa=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,$l=37811,Jl=37812,Kl=37813,jl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,ac=36492,oc=36494,lc=36495,cc=36283,hc=36284,Xa=36285,uc=36286;var da=2300,Qo=2301,Vo=2302,ph=2303,mh=2400,gh=2401,xh=2402;var Xf=3200,qa=3201;var fc=0,qf=1,ns="",Ln="srgb",Gs="srgb-linear",pa="linear",Ie="srgb";var Wo=7680;var Yf=519,Zf=512,$f=513,Jf=514,Yh=515,Kf=516,jf=517,Zh=518,$h=519,Qf=35044,is=35048;var Jh="300 es",ei=2e3,Rr=2001;function tm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(em.Float16Array=Float16Array);function nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function td(){let i=ma("canvas");return i.style.display="block",i}var ku={},Cr=null;function Kh(...i){let t="THREE."+i.shift();Cr?Cr("log",t,...i):console.log(t,...i)}function ed(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=ed(i);let t="THREE."+i.shift();if(Cr)Cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Xt(...i){i=ed(i);let t="THREE."+i.shift();if(Cr)Cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ni(...i){let t=i.join(" ");t in ku||(ku[t]=!0,qt(...i))}function nd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var id={[Xo]:Xo,[Yo]:Jo,[Zo]:Zo,[Ar]:$o,[qo]:qo,[Jo]:Yo,[Ko]:Ko,[$o]:Ar},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,tl=180/Math.PI;function kr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function im(i,t){return(i%t+t)%t}function Gc(i,t,e){return(1-e)*i+e*t}function dc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function rm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=jh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let o=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||o!==u||c!==d||h!==p){let m=o*u+c*d+h*p+f*_;m<0&&(u=-u,d=-d,p=-p,_=-_,m=-m);let x=1-l;if(m<.9995){let M=Math.acos(m),y=Math.sin(M);x=Math.sin(x*M)/y,l=Math.sin(l*M)/y,o=o*x+u*l,c=c*x+d*l,h=h*x+p*l,f=f*x+_*l}else{o=o*x+u*l,c=c*x+d*l,h=h*x+p*l,f=f*x+_*l;let M=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=M,c*=M,h*=M,f*=M}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],o=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=l*p+h*f+o*d-c*u,t[e+1]=o*p+h*u+c*f-l*d,t[e+2]=c*p+h*d+l*u-o*f,t[e+3]=h*p-l*f-o*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(n/2),h=l(s/2),f=l(r/2),u=o(n/2),d=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],f=e[10],u=n+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>l&&n>f){let d=2*Math.sqrt(1+n-l-f);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>f){let d=2*Math.sqrt(1+l-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+f-n-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=n*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-n*c,this._z=r*h+a*c+n*o-s*l,this._w=a*h-n*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*n),h=2*(l*e-r*s),f=2*(r*n-a*e);return this.x=e+o*c+a*f-l*h,this.y=n+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-n*o,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vc.copy(this).projectOnVector(t),this.sub(Vc)}reflect(t){return this.sub(Vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new O,Hu=new Fn,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c)}set(t,e,n,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],o=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],_=s[0],m=s[3],x=s[6],M=s[1],y=s[4],v=s[7],E=s[2],b=s[5],g=s[8];return r[0]=a*_+l*M+o*E,r[3]=a*m+l*y+o*b,r[6]=a*x+l*v+o*g,r[1]=c*_+h*M+f*E,r[4]=c*m+h*y+f*b,r[7]=c*x+h*v+f*g,r[2]=u*_+d*M+p*E,r[5]=u*m+d*y+p*b,r[8]=u*x+d*v+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-n*r*h+n*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=h*a-l*c,u=l*o-h*r,d=c*r-a*o,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(l*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*o)*_,t[5]=(s*r-l*e)*_,t[6]=d*_,t[7]=(n*o-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(n*o,n*c,-n*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wc=new te,Gu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function am(){let i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:t,whitePoint:n,transfer:pa,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Gu,fromXYZ:Vu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}var be=am();function ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,el=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{fr===void 0&&(fr=ma("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ji(e[n]/255)*255):e[n]=ji(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},om=0,Ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Xc(s[a].image)):r.push(Xc(s[a]))}else r=Xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?el.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var lm=0,qc=new O,Dn=class i extends Ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Li,s=Li,r=xn,a=Ei,l=pn,o=zn,c=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=kr(),this.name="",this.source=new Ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vs:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vs:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=zh;Dn.DEFAULT_ANISOTROPY=1;var Se=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,o=t.elements,c=o[0],h=o[4],f=o[8],u=o[1],d=o[5],p=o[9],_=o[2],m=o[6],x=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,v=(d+1)/2,E=(x+1)/2,b=(h+u)/4,g=(f+_)/4,S=(p+m)/4;return y>v&&y>E?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=g/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=g/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends Ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends nl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ga=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var re=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,o,c,h,f,u,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,o,c,h,f,u,d,p,_,m)}set(t,e,n,s,r,a,l,o,c,h,f,u,d,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=o,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=d,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),r=1/dr.setFromMatrixColumn(t,1).length(),a=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=l*h,_=l*f;e[0]=o*h,e[4]=-o*f,e[8]=c,e[1]=d+p*c,e[5]=u-_*c,e[9]=-l*o,e[2]=_-u*c,e[6]=p+d*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,d=o*f,p=c*h,_=c*f;e[0]=u+_*l,e[4]=p*l-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=d*l-p,e[6]=_+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,d=o*f,p=c*h,_=c*f;e[0]=u-_*l,e[4]=-a*f,e[8]=p+d*l,e[1]=d+p*l,e[5]=a*h,e[9]=_-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=l*h,_=l*f;e[0]=o*h,e[4]=p*c-d,e[8]=u*c+_,e[1]=o*f,e[5]=_*c+u,e[9]=d*c-p,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,d=a*c,p=l*o,_=l*c;e[0]=o*h,e[4]=_-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-_*f}else if(t.order==="XZY"){let u=a*o,d=a*c,p=l*o,_=l*c;e[0]=o*h,e[4]=-f,e[8]=c*h,e[1]=u*f+_,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=l*h,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,hm)}lookAt(t,e,n){let s=this.elements;return Gn.subVectors(t,e),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ms.crossVectors(n,Gn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ms.crossVectors(n,Gn)),ms.normalize(),fo.crossVectors(Gn,ms),s[0]=ms.x,s[4]=fo.x,s[8]=Gn.x,s[1]=ms.y,s[5]=fo.y,s[9]=Gn.y,s[2]=ms.z,s[6]=fo.z,s[10]=Gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],o=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],_=n[6],m=n[10],x=n[14],M=n[3],y=n[7],v=n[11],E=n[15],b=s[0],g=s[4],S=s[8],I=s[12],T=s[1],C=s[5],D=s[9],w=s[13],N=s[2],U=s[6],z=s[10],B=s[14],$=s[3],X=s[7],tt=s[11],ut=s[15];return r[0]=a*b+l*T+o*N+c*$,r[4]=a*g+l*C+o*U+c*X,r[8]=a*S+l*D+o*z+c*tt,r[12]=a*I+l*w+o*B+c*ut,r[1]=h*b+f*T+u*N+d*$,r[5]=h*g+f*C+u*U+d*X,r[9]=h*S+f*D+u*z+d*tt,r[13]=h*I+f*w+u*B+d*ut,r[2]=p*b+_*T+m*N+x*$,r[6]=p*g+_*C+m*U+x*X,r[10]=p*S+_*D+m*z+x*tt,r[14]=p*I+_*w+m*B+x*ut,r[3]=M*b+y*T+v*N+E*$,r[7]=M*g+y*C+v*U+E*X,r[11]=M*S+y*D+v*z+E*tt,r[15]=M*I+y*w+v*B+E*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],_=t[7],m=t[11],x=t[15],M=o*d-c*u,y=l*d-c*f,v=l*u-o*f,E=a*d-c*h,b=a*u-o*h,g=a*f-l*h;return e*(_*M-m*y+x*v)-n*(p*M-m*E+x*b)+s*(p*y-_*E+x*g)-r*(p*v-_*b+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-n*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],_=t[13],m=t[14],x=t[15],M=e*l-n*a,y=e*o-s*a,v=e*c-r*a,E=n*o-s*l,b=n*c-r*l,g=s*c-r*o,S=h*_-f*p,I=h*m-u*p,T=h*x-d*p,C=f*m-u*_,D=f*x-d*_,w=u*x-d*m,N=M*w-y*D+v*C+E*T-b*I+g*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return t[0]=(l*w-o*D+c*C)*U,t[1]=(s*D-n*w-r*C)*U,t[2]=(_*g-m*b+x*E)*U,t[3]=(u*b-f*g-d*E)*U,t[4]=(o*T-a*w-c*I)*U,t[5]=(e*w-s*T+r*I)*U,t[6]=(m*v-p*g-x*y)*U,t[7]=(h*g-u*v+d*y)*U,t[8]=(a*D-l*T+c*S)*U,t[9]=(n*T-e*D-r*S)*U,t[10]=(p*b-_*v+x*M)*U,t[11]=(f*v-h*b-d*M)*U,t[12]=(l*I-a*C-o*S)*U,t[13]=(e*C-n*I+s*S)*U,t[14]=(_*y-p*E-m*M)*U,t[15]=(h*E-f*y+u*M)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+n,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+n,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,f=l+l,u=r*c,d=r*h,p=r*f,_=a*h,m=a*f,x=l*f,M=o*c,y=o*h,v=o*f,E=n.x,b=n.y,g=n.z;return s[0]=(1-(_+x))*E,s[1]=(d+v)*E,s[2]=(p-y)*E,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(u+x))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(p+y)*g,s[9]=(m-M)*g,s[10]=(1-(u+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=dr.set(s[0],s[1],s[2]).length(),l=dr.set(s[4],s[5],s[6]).length(),o=dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,h=1/l,f=1/o;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=f,fi.elements[9]*=f,fi.elements[10]*=f,e.setFromRotationMatrix(fi),n.x=a,n.y=l,n.z=o,this}makePerspective(t,e,n,s,r,a,l=ei,o=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(o)p=r/(a-r),_=a*r/(a-r);else if(l===ei)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===Rr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=ei,o=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(o)p=1/(a-r),_=a/(a-r);else if(l===ei)p=-2/(a-r),_=-(a+r)/(a-r);else if(l===Rr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},dr=new O,fi=new re,cm=new O(0,0,0),hm=new O(1,1,1),ms=new O,fo=new O,Gn=new O,Wu=new re,Xu=new Fn,Nn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Nn.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},um=0,qu=new O,pr=new Fn,Yi=new re,po=new O,sa=new O,fm=new O,dm=new Fn,Yu=new O(1,0,0),Zu=new O(0,1,0),$u=new O(0,0,1),Ju={type:"added"},pm={type:"removed"},mr={type:"childadded",child:null},Yc={type:"childremoved",child:null},Zc=!0,$c=!0,an=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Nn,n=new Fn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new te}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Zc,this.matrixWorldAutoUpdate=$c,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,e){return pr.setFromAxisAngle(t,e),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis($u,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis($u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?po.copy(t):po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(sa,po,this.up):Yi.lookAt(po,sa,this.up),this.quaternion.setFromRotationMatrix(Yi),s&&(Yi.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(Yi),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),mr.child=t,this.dispatchEvent(mr),mr.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pm),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,fm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);l.length>0&&(n.geometries=l),o.length>0&&(n.materials=o),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$c=t}};an.DEFAULT_UP=new O(0,1,0);var Wn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},mm={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(mm)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Wn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Fs={h:0,s:0,l:0};function Jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=im(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jc(a,r,t+1/3),this.g=Jc(a,r,t),this.b=Jc(a,r,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let n=sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return be.workingToColorSpace(wn.copy(this),t),Math.round(ge(wn.r*255,0,255))*65536+Math.round(ge(wn.g*255,0,255))*256+Math.round(ge(wn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case n:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-n)/f+2;break;case r:o=(n-s)/f+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=Ln){be.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Fs),di.s===0&&(di.h=Fs.h),Fs.s===0&&(Fs.h=di.h);let n=Gc(di.h,Fs.h,e),s=Gc(di.s,Fs.s,e),r=Gc(di.l,Fs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Yt;Yt.NAMES=sd;var _a=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var xi=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},pi=new O,Zi=new O,Kc=new O,$i=new O,gr=new O,xr=new O,Ku=new O,jc=new O,Qc=new O,th=new O,eh=new Se,nh=new Se,ih=new Se,va=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pi.subVectors(t,e),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pi.subVectors(s,e),Zi.subVectors(n,e),Kc.subVectors(t,e);let a=pi.dot(pi),l=pi.dot(Zi),o=pi.dot(Kc),c=Zi.dot(Zi),h=Zi.dot(Kc),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*o-l*h)*u,p=(a*h-l*o)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,s,r,a,l,o){return this.getBarycoord(t,e,n,s,$i)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,$i.x),o.addScaledVector(a,$i.y),o.addScaledVector(l,$i.z),o)}static getInterpolatedAttribute(t,e,n,s,r,a){return eh.setScalar(0),nh.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(t,e),nh.fromBufferAttribute(t,n),ih.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(eh,r.x),a.addScaledVector(nh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(t,e,n,s){return pi.subVectors(n,e),Zi.subVectors(t,e),pi.cross(Zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),pi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;gr.subVectors(s,n),xr.subVectors(r,n),jc.subVectors(t,n);let o=gr.dot(jc),c=xr.dot(jc);if(o<=0&&c<=0)return e.copy(n);Qc.subVectors(t,s);let h=gr.dot(Qc),f=xr.dot(Qc);if(h>=0&&f<=h)return e.copy(s);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(n).addScaledVector(gr,a);th.subVectors(t,r);let d=gr.dot(th),p=xr.dot(th);if(p>=0&&d<=p)return e.copy(r);let _=d*c-o*p;if(_<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(n).addScaledVector(xr,l);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Ku.subVectors(r,s),l=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Ku,l);let x=1/(m+_+u);return a=_*x,l=u*x,e.copy(n).addScaledVector(gr,a).addScaledVector(xr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ui=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(t.matrixWorld),this.expandByPoint(mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,mi),mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ra),go.subVectors(this.max,ra),_r.subVectors(t.a,ra),vr.subVectors(t.b,ra),yr.subVectors(t.c,ra),!sh(gm,_r,vr,yr,go)))return!1;gs.subVectors(vr,_r),xs.subVectors(yr,vr),Os.subVectors(_r,yr);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Os.z,Os.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Os.z,0,-Os.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Os.y,Os.x,0];return sh(e,_r,vr,yr,go)?(xo.crossVectors(gs,xs),e=[xo.x,xo.y,xo.z],sh(e,_r,vr,yr,go)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new O,new O,new O,new O,new O,new O,new O,new O],mi=new O,mo=new Ui,_r=new O,vr=new O,yr=new O,gs=new O,xs=new O,Os=new O,ra=new O,go=new O,xo=new O,Bs=new O,gm=[1,0,0,0,1,0,0,0,1];function sh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Bs.fromArray(i,r);let l=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),o=t.dot(Bs),c=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var nn=new O,_o=new pt,xm=0,Pe=class extends Ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=sn,this.version=0,this._normalizationScale=t!==void 0?jh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):sm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):rm(t,this.array)}};var Vs=class extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ws=class extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}},_m=new Ui,aa=new O,rh=new O,_i=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):_m.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;aa.subVectors(t,this.center);let e=aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(aa.copy(t.center).add(rh)),this.expandByPoint(aa.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vm=0,ti=new re,ah=new an,Mr=new O,Vn=new Ui,oa=new Ui,Ii=new O,vo=new O,yo=new O,ye=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tm(t)?Ws:Vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return ah.lookAt(t),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mr).negate(),this.translate(Mr.x,Mr.y,Mr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(vo.addVectors(this.boundingBox.min,Vn.min),yo.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(vo),this.boundingBox.expandByPoint(yo)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];oa.setFromBufferAttribute(l),this.morphTargetsRelative?(vo.addVectors(Vn.min,oa.min),yo.addVectors(Vn.max,oa.max),Vn.expandByPoint(vo),Vn.expandByPoint(yo)):(Vn.expandByPoint(oa.min),Vn.expandByPoint(oa.max))}Vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ii));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Ii.fromBufferAttribute(l,c),o&&(Mr.fromBufferAttribute(t,c),Ii.add(Mr)),s=Math.max(s,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new O,o[I]=new O;let h=new O,f=new O,u=new O,d=new pt,p=new pt,_=new pt,m=new O,x=new O;function M(I,T,C){c[I]=c[T]=c[C]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,C),f.sub(h),u.sub(h),p.sub(d),_.sub(d);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(D),x.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(D),l[I].add(m),l[T].add(m),l[C].add(m),o[I].add(x),o[T].add(x),o[C].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,T=y.length;I<T;++I){let C=y[I],D=C.start,w=C.count;for(let N=D,U=Math.min(t.count,D+w);N<U;N+=3)M(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let v=new O,E=new O,b=new O,g=new O;function S(I){b.fromBufferAttribute(s,I),g.copy(b);let T=l[I];v.copy(T),v.sub(b.multiplyScalar(b.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(g.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(g,v).normalize()),E.crossVectors(g,T);let D=E.dot(o[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,D)}for(let I=0,T=n.count;I<T;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,l=new O,o=new O,c=new O,h=new O,f=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,p),o.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.add(h),o.add(h),c.add(h),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),d=0,p=0;for(let _=0,m=o.length;_<m;_++){l.isInterleavedBufferAttribute?d=o[_]*l.data.stride+l.offset:d=o[_]*h;for(let x=0;x<h;x++)u[p++]=c[d++]}return new Pe(u,h,f)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oh=new O,ym=new O,Mm=new te,gi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=oh.subVectors(n,e).cross(ym.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mm.getNormalMatrix(t),s=this.coplanarPoint(oh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bm=0,Qi=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=Br,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ih,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new gi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ki=new O,lh=new O,Mo=new O,bo=new O,ya=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lh.copy(t).add(e).multiplyScalar(.5),Mo.copy(e).sub(t).normalize(),bo.copy(this.origin).sub(lh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mo),l=bo.dot(this.direction),o=-bo.dot(Mo),c=bo.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*o-l,u=a*l-o,p=r*h,f>=0)if(u>=-p)if(u<=p){let _=1/h;f*=_,u*=_,d=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u<=-p?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(lh).addScaledVector(Mo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let n=Ki.dot(this.direction),s=Ki.dot(Ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,o=n+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),n>o||l>s)||((l>n||n!==n)&&(n=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,m=e.z-a.z,x=n.x-a.x,M=n.y-a.y,y=n.z-a.z,v=Math.abs(o),E=Math.abs(c),b=Math.abs(h),g,S,I,T,C,D,w,N,U,z,B,$;if(v>=E&&v>=b?(I=o,D=f,U=p,$=x,o>=0?(g=c,S=h,T=u,C=d,w=_,N=m,z=M,B=y):(g=h,S=c,T=d,C=u,w=m,N=_,z=y,B=M)):E>=b?(I=c,D=u,U=_,$=M,c>=0?(g=h,S=o,T=d,C=f,w=m,N=p,z=y,B=x):(g=o,S=h,T=f,C=d,w=p,N=m,z=x,B=y)):(I=h,D=d,U=m,$=y,h>=0?(g=o,S=c,T=f,C=u,w=p,N=_,z=x,B=M):(g=c,S=o,T=u,C=f,w=_,N=p,z=M,B=x)),I===0)return null;let X=g/I,tt=S/I,ut=1/I,ot=T-X*D,Wt=C-tt*D,K=w-X*U,_t=N-tt*U,St=z-X*$,zt=B-tt*$,lt=St*_t-zt*K,Ct=ot*zt-Wt*St,ve=K*Wt-_t*ot;if(s){if(lt<0||Ct<0||ve<0)return null}else if((lt<0||Ct<0||ve<0)&&(lt>0||Ct>0||ve>0))return null;let Ft=lt+Ct+ve;if(Ft===0)return null;let ee=ut*(lt*D+Ct*U+ve*$);return(Ft>0?ee<0:ee>0)?null:this.at(ee/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends Qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=Ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ju=new re,zs=new ya,So=new _i,Qu=new O,Eo=new O,wo=new O,To=new O,tf=new O,ef=new O,nf=new O,Ao=new pt,Ro=new pt,Co=new pt,ch=new Se,Io=new Se,sf=new O,Po=new O,$t=class extends an{constructor(t=new ye,e=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Io.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(ch.fromBufferAttribute(a[c],e),l?Io.addScaledVector(ch,f):Io.addScaledVector(ch.sub(n),f))}n.add(Io)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(So.containsPoint(zs.origin)===!1&&(zs.intersectSphere(So,Qu)===null||zs.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(ju.copy(r).invert(),zs.copy(t.ray).applyMatrix4(ju),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=a[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,E=y;v<E;v+=3){let b=l.getX(v),g=l.getX(v+1),S=l.getX(v+2);s=Lo(this,x,t,n,c,h,f,b,g,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let M=l.getX(m),y=l.getX(m+1),v=l.getX(m+2);s=Lo(this,a,t,n,c,h,f,M,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],x=a[m.materialIndex],M=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=M,E=y;v<E;v+=3){let b=v,g=v+1,S=v+2;s=Lo(this,x,t,n,c,h,f,b,g,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let M=m,y=m+1,v=m+2;s=Lo(this,a,t,n,c,h,f,M,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sm(i,t,e,n,s,r,a,l){let o;if(t.side===_n?o=n.intersectTriangle(a,r,s,!0,l):o=n.intersectTriangle(s,r,a,t.side===Fi,l),o===null)return null;Po.copy(l),Po.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Po);return c<e.near||c>e.far?null:{distance:c,point:Po.clone(),object:i}}function Lo(i,t,e,n,s,r,a,l,o,c){i.getVertexAttribute("position",l,Eo),i.getVertexAttribute("position",o,wo),i.getVertexAttribute("position",c,To);let h=Sm(i,t,e,n,Eo,wo,To,sf);if(h){let f=new O;va.getBarycoord(sf,Eo,wo,To,f),s&&(i.getVertexAttribute("uv",l,Ao),i.getVertexAttribute("uv",o,Ro),i.getVertexAttribute("uv",c,Co),h.uv=new pt().addScaledVector(Ao,f.x).addScaledVector(Ro,f.y).addScaledVector(Co,f.z)),r&&(i.getVertexAttribute("uv1",l,Ao),i.getVertexAttribute("uv1",o,Ro),i.getVertexAttribute("uv1",c,Co),h.uv1=new pt().addScaledVector(Ao,f.x).addScaledVector(Ro,f.y).addScaledVector(Co,f.z)),a&&(i.getVertexAttribute("normal",l,tf),i.getVertexAttribute("normal",o,ef),i.getVertexAttribute("normal",c,nf),h.normal=new O().addScaledVector(tf,f.x).addScaledVector(ef,f.y).addScaledVector(nf,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new O,materialIndex:0};va.getNormal(Eo,wo,To,u.normal),h.face=u,h.barycoord=f}return h}var ii=class extends Dn{constructor(t=null,e=1,n=1,s,r,a,l,o,c=$e,h=$e,f,u){super(null,a,l,o,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var On=class extends Pe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new re,rf=new re,Do=[],af=new Ui,Em=new re,la=new $t,ca=new _i,Bn=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new On(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),af.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(af)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,br),ca.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),rf.multiplyMatrices(n,br),la.matrixWorld=rf,la.raycast(t,Do);for(let a=0,l=Do.length;a<l;a++){let o=Do[a];o.instanceId=r,o.object=this,e.push(o)}Do.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new On(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ii(new Float32Array(s*this.count),s,this.count,Ll,sn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ks=new _i,wm=new pt(.5,.5),No=new O,vi=class{constructor(t=new gi,e=new gi,n=new gi,s=new gi,r=new gi,a=new gi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],_=r[9],m=r[10],x=r[11],M=r[12],y=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,x-p,E-M).normalize(),s[1].setComponents(c+a,d+h,x+p,E+M).normalize(),s[2].setComponents(c+l,d+f,x+_,E+y).normalize(),s[3].setComponents(c-l,d-f,x-_,E-y).normalize(),n)s[4].setComponents(o,u,m,v).normalize(),s[5].setComponents(c-o,d-u,x-m,E-v).normalize();else if(s[4].setComponents(c-o,d-u,x-m,E-v).normalize(),e===ei)s[5].setComponents(c+o,d+u,x+m,E+v).normalize();else if(e===Rr)s[5].setComponents(o,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=wm.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(No.x=s.normal.x>0?t.max.x:t.min.x,No.y=s.normal.y>0?t.max.y:t.min.y,No.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(No)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},of=new re,sl=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];of.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vi),n[s].setFromProjectionMatrix(of,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var rl=class extends Qi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},lf=new re,_h=new ya,Uo=new _i,Fo=new O,Ma=class extends an{constructor(t=new ye,e=new rl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),Uo.radius+=r,t.ray.intersectsSphere(Uo)===!1)return;lf.copy(s).invert(),_h.copy(t.ray).applyMatrix4(lf);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,_=d;p<_;p++){let m=c.getX(p);Fo.fromBufferAttribute(f,m),cf(Fo,m,o,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,_=d;p<_;p++)Fo.fromBufferAttribute(f,p),cf(Fo,p,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function cf(i,t,e,n,s,r,a){let l=_h.distanceSqToPoint(i);if(l<e){let o=new O;_h.closestPointToPoint(i,o),o.applyMatrix4(n);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ba=class extends Dn{constructor(t=[],e=es,n,s,r,a,l,o,c,h){super(t,e,n,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xs=class extends Dn{constructor(t,e,n,s,r,a,l,o,c){super(t,e,n,s,r,a,l,o,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends Dn{constructor(t,e,n=Zn,s,r,a,l=$e,o=$e,c,h=Di,f=1){if(h!==Di&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,l,o,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Sa=class extends yi{constructor(t,e=Zn,n=es,s,r,a=$e,l=$e,o,c=Di){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ea=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ys=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function p(_,m,x,M,y,v,E,b,g,S,I){let T=v/g,C=E/S,D=v/2,w=E/2,N=b/2,U=g+1,z=S+1,B=0,$=0,X=new O;for(let tt=0;tt<z;tt++){let ut=tt*C-w;for(let ot=0;ot<U;ot++){let Wt=ot*T-D;X[_]=Wt*M,X[m]=ut*y,X[x]=N,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[x]=b>0?1:-1,h.push(X.x,X.y,X.z),f.push(ot/g),f.push(1-tt/S),B+=1}}for(let tt=0;tt<S;tt++)for(let ut=0;ut<g;ut++){let ot=u+ut+U*tt,Wt=u+ut+U*(tt+1),K=u+(ut+1)+U*(tt+1),_t=u+(ut+1)+U*tt;o.push(ot,Wt,_t),o.push(Wt,K,_t),$+=6}l.addGroup(d,$,I),d+=$,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qs=class i extends ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],o=[],c=new O,h=new pt;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,o.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mi=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,_=[],m=n/2,x=0;M(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function M(){let v=new O,E=new O,b=0,g=(e-t)/n;for(let S=0;S<=r;S++){let I=[],T=S/r,C=T*(e-t)+t;for(let D=0;D<=s;D++){let w=D/s,N=w*o+l,U=Math.sin(N),z=Math.cos(N);E.x=C*U,E.y=-T*n+m,E.z=C*z,f.push(E.x,E.y,E.z),v.set(U,g,z).normalize(),u.push(v.x,v.y,v.z),d.push(w,1-T),I.push(p++)}_.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let T=_[I][S],C=_[I+1][S],D=_[I+1][S+1],w=_[I][S+1];(t>0||I!==0)&&(h.push(T,C,w),b+=3),(e>0||I!==r-1)&&(h.push(C,D,w),b+=3)}c.addGroup(x,b,0),x+=b}function y(v){let E=p,b=new pt,g=new O,S=0,I=v===!0?t:e,T=v===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*T,0),u.push(0,T,0),d.push(.5,.5),p++;let C=p;for(let D=0;D<=s;D++){let N=D/s*o+l,U=Math.cos(N),z=Math.sin(N);g.x=I*z,g.y=m*T,g.z=I*U,f.push(g.x,g.y,g.z),u.push(0,T,0),b.x=U*.5+.5,b.y=z*.5*T+.5,d.push(b.x,b.y),p++}for(let D=0;D<s;D++){let w=E+D,N=C+D;v===!0?h.push(N,N+1,w):h.push(N+1,N,w),S+=3}c.addGroup(x,S,v===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ms=class i extends Mi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},al=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let y=new O,v=new O,E=new O;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],v),d(e[b+2],E),o(y,v,E,M)}function o(M,y,v,E){let b=E+1,g=[];for(let S=0;S<=b;S++){g[S]=[];let I=M.clone().lerp(v,S/b),T=y.clone().lerp(v,S/b),C=b-S;for(let D=0;D<=C;D++)D===0&&S===b?g[S][D]=I:g[S][D]=I.clone().lerp(T,D/C)}for(let S=0;S<b;S++)for(let I=0;I<2*(b-S)-1;I++){let T=Math.floor(I/2);I%2===0?(u(g[S][T+1]),u(g[S+1][T]),u(g[S][T])):(u(g[S][T+1]),u(g[S+1][T+1]),u(g[S+1][T]))}}function c(M){let y=new O;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(M),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){let M=new O;for(let y=0;y<r.length;y+=3){M.x=r[y+0],M.y=r[y+1],M.z=r[y+2];let v=m(M)/2/Math.PI+.5,E=x(M)/Math.PI+.5;a.push(v,1-E)}p(),f()}function f(){for(let M=0;M<a.length;M+=6){let y=a[M+0],v=a[M+2],E=a[M+4],b=Math.max(y,v,E),g=Math.min(y,v,E);b>.9&&g<.1&&(y<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,y){let v=M*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function p(){let M=new O,y=new O,v=new O,E=new O,b=new pt,g=new pt,S=new pt;for(let I=0,T=0;I<r.length;I+=9,T+=6){M.set(r[I+0],r[I+1],r[I+2]),y.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),b.set(a[T+0],a[T+1]),g.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),E.copy(M).add(y).add(v).divideScalar(3);let C=m(E);_(b,T+0,M,C),_(g,T+2,y,C),_(S,T+4,v,C)}}function _(M,y,v,E){E<0&&M.x===1&&(a[y]=M.x-1),v.x===0&&v.z===0&&(a[y]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=n[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new pt:new O);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],l=new O,o=new re;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Lr=class extends Xn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=o-this.aX,d=c-this.aY;o=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends Lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let i=0,t=0,e=0,n=0;function s(r,a,l,o){i=r,t=l,e=-3*r+3*a-2*l-o,n=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,f){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,d=(l-a)/h-(o-a)/(h+f)+(o-l)/f;u*=h,d*=h,s(a,l,u,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var hf=new O,uf=new O,hh=new Qh,uh=new Qh,fh=new Qh,Dr=class extends Xn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(uf.subVectors(s[0],s[1]).add(s[0]),c=uf);let f=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(hf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=hf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),hh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,_,m),uh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,_,m),fh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),uh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),fh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(hh.calc(o),uh.calc(o),fh.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ff(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,o=i*l;return(2*e-2*n+r+a)*o+(-3*e+3*n-2*r-a)*l+r*i+e}function Tm(i,t){let e=1-i;return e*e*t}function Am(i,t){return 2*(1-i)*i*t}function Rm(i,t){return i*i*t}function ua(i,t,e,n){return Tm(i,t)+Am(i,e)+Rm(i,n)}function Cm(i,t){let e=1-i;return e*e*e*t}function Im(i,t){let e=1-i;return 3*e*e*i*t}function Pm(i,t){return 3*(1-i)*i*i*t}function Lm(i,t){return i*i*i*t}function fa(i,t,e,n,s){return Cm(i,t)+Im(i,e)+Pm(i,n)+Lm(i,s)}var wa=class extends Xn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(fa(t,s.x,r.x,a.x,l.x),fa(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ll=class extends Xn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(fa(t,s.x,r.x,a.x,l.x),fa(t,s.y,r.y,a.y,l.y),fa(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ta=class extends Xn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cl=class extends Xn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Xn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ua(t,s.x,r.x,a.x),ua(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends Xn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ua(t,s.x,r.x,a.x),ua(t,s.y,r.y,a.y),ua(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends Xn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ff(l,o.x,c.x,h.x,f.x),ff(l,o.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},vh=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:Dr,CubicBezierCurve:wa,CubicBezierCurve3:ll,EllipseCurve:Lr,LineCurve:Ta,LineCurve3:cl,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:hl,SplineCurve:Ra}),ul=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new vh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ca=class extends ul{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ta(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Aa(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new wa(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ra(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,l,o),this}absellipse(t,e,n,s,r,a,l,o){let c=new Lr(t,e,n,s,r,a,l,o);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bs=class extends Ca{constructor(t){super(t),this.uuid=kr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ca().fromJSON(s))}return this}};function Dm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=rd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(n&&(r=Bm(i,t,r,e)),i.length>80*e){l=i[0],o=i[1];let h=l,f=o;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<l&&(l=d),p<o&&(o=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-l,f-o),c=c!==0?32767/c:0}return Ia(r,a,e,l,o,c,0),a}function rd(i,t,e,n,s){let r;if(s===$m(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=df(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=df(a/n|0,i[a],i[a+1],r);return r&&Nr(r,r.next)&&(La(r),r=r.next),r}function Ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Nr(e,e.next)||Ze(e.prev,e,e.next)===0)){if(La(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ia(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Vm(i,n,s,r);let l=i;for(;i.prev!==i.next;){let o=i.prev,c=i.next;if(r?Um(i,n,s,r):Nm(i)){t.push(o.i,i.i,c.i),La(i),i=c.next,l=c.next;continue}if(i=c,i===l){a?a===1?(i=Fm(Ys(i),t),Ia(i,t,e,n,s,r,2)):a===2&&Om(i,t,e,n,s,r):Ia(Ys(i),t,e,n,s,r,1);break}}}function Nm(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,o=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(l,o,c),u=Math.max(s,r,a),d=Math.max(l,o,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&ha(s,l,r,o,a,c,p.x,p.y)&&Ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Um(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ze(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(l,o,c),p=Math.min(h,f,u),_=Math.max(l,o,c),m=Math.max(h,f,u),x=yh(d,p,t,e,n),M=yh(_,m,t,e,n),y=i.prevZ,v=i.nextZ;for(;y&&y.z>=x&&v&&v.z<=M;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ha(l,h,o,f,c,u,y.x,y.y)&&Ze(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ha(l,h,o,f,c,u,v.x,v.y)&&Ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=x;){if(y.x>=d&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&ha(l,h,o,f,c,u,y.x,y.y)&&Ze(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&ha(l,h,o,f,c,u,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Fm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Nr(n,s)&&od(n,e,e.next,s)&&Pa(n,s)&&Pa(s,n)&&(t.push(n.i,e.i,s.i),La(e),La(e.next),e=i=s),e=e.next}while(e!==i);return Ys(e)}function Om(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&qm(a,l)){let o=ld(a,l);a=Ys(a,a.next),o=Ys(o,o.next),Ia(a,t,e,n,s,r,0),Ia(o,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Bm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,o=r<a-1?t[r+1]*n:i.length,c=rd(i,l,o,n,!1);c===c.next&&(c.steiner=!0),s.push(Xm(c))}s.sort(zm);for(let r=0;r<s.length;r++)e=km(s[r],e);return e}function zm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function km(i,t){let e=Hm(i,t);if(!e)return t;let n=ld(e,i);return Ys(n,n.next),Ys(e,e.next)}function Hm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Nr(i,e))return e;do{if(Nr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=o&&n!==e.x&&ad(s<c?n:r,s,o,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Pa(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Gm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==l);return a}function Gm(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function Vm(i,t,e,n){let s=i;do s.z===0&&(s.z=yh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wm(s)}function Wm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let c=0;c<e&&(l++,a=a.nextZ,!!a);c++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function yh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ad(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function ha(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&ad(i,t,e,n,s,r,a,l)}function qm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ym(i,t)&&(Pa(i,t)&&Pa(t,i)&&Zm(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||Nr(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Nr(i,t){return i.x===t.x&&i.y===t.y}function od(i,t,e,n){let s=Bo(Ze(i,t,e)),r=Bo(Ze(i,t,n)),a=Bo(Ze(e,n,i)),l=Bo(Ze(e,n,t));return!!(s!==r&&a!==l||s===0&&Oo(i,e,t)||r===0&&Oo(i,n,t)||a===0&&Oo(e,i,n)||l===0&&Oo(e,t,n))}function Oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bo(i){return i>0?1:i<0?-1:0}function Ym(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&od(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Pa(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function Zm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ld(i,t){let e=Mh(i.i,i.x,i.y),n=Mh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function df(i,t,e,n){let s=Mh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function La(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Mh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $m(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var bh=class{static triangulate(t,e,n=2){return Dm(t,e,n)}},Hs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];pf(t),mf(n,t);let a=t.length;e.forEach(pf);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,mf(n,e[o]);let l=bh.triangulate(n,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function pf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function mf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zs=class i extends ye{constructor(t=new bs([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,o=t.length;l<o;l++){let c=t[l];a(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(l){let o=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:Jm,y,v=!1,E,b,g,S;if(x){y=x.getSpacedPoints(h),v=!0,u=!1;let st=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,st),b=new O,g=new O,S=new O}u||(m=0,d=0,p=0,_=0);let I=l.extractPoints(c),T=I.shape,C=I.holes;!Hs.isClockWise(T)&&(T=T.reverse());for(let st=0,mt=C.length;st<mt;st++){let ft=C[st];Hs.isClockWise(ft)&&(C[st]=ft.reverse())}function w(st){let ft=10000000000000001e-36,Rt=st[0];for(let vt=1;vt<=st.length;vt++){let Kt=vt%st.length,Ot=st[Kt],Qt=Ot.x-Rt.x,Dt=Ot.y-Rt.y,ae=Qt*Qt+Dt*Dt,k=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(Rt.x),Math.abs(Rt.y)),Ye=ft*k*k;if(ae<=Ye){st.splice(Kt,1),vt--;continue}Rt=Ot}}w(T),C.forEach(w);let N=C.length,U=T;for(let st=0;st<N;st++){let mt=C[st];T=T.concat(mt)}function z(st,mt,ft){return mt||Xt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(mt,ft)}let B=T.length;function $(st,mt,ft){let Rt,vt,Kt,Ot=st.x-mt.x,Qt=st.y-mt.y,Dt=ft.x-st.x,ae=ft.y-st.y,k=Ot*Ot+Qt*Qt,Ye=Ot*ae-Qt*Dt;if(Math.abs(Ye)>Number.EPSILON){let le=Math.sqrt(k),Le=Math.sqrt(Dt*Dt+ae*ae),ct=mt.x-Qt/le,qe=mt.y+Ot/le,Gt=ft.x-ae/Le,Vt=ft.y+Dt/Le,L=((Gt-ct)*ae-(Vt-qe)*Dt)/(Ot*ae-Qt*Dt);Rt=ct+Ot*L-st.x,vt=qe+Qt*L-st.y;let A=Rt*Rt+vt*vt;if(A<=2)return new pt(Rt,vt);Kt=Math.sqrt(A/2)}else{let le=!1;Ot>Number.EPSILON?Dt>Number.EPSILON&&(le=!0):Ot<-Number.EPSILON?Dt<-Number.EPSILON&&(le=!0):Math.sign(Qt)===Math.sign(ae)&&(le=!0),le?(Rt=-Qt,vt=Ot,Kt=Math.sqrt(k)):(Rt=Ot,vt=Qt,Kt=Math.sqrt(k/2))}return new pt(Rt/Kt,vt/Kt)}let X=[];for(let st=0,mt=U.length,ft=mt-1,Rt=st+1;st<mt;st++,ft++,Rt++)ft===mt&&(ft=0),Rt===mt&&(Rt=0),X[st]=$(U[st],U[ft],U[Rt]);let tt=[],ut,ot=X.concat();for(let st=0,mt=N;st<mt;st++){let ft=C[st];ut=[];for(let Rt=0,vt=ft.length,Kt=vt-1,Ot=Rt+1;Rt<vt;Rt++,Kt++,Ot++)Kt===vt&&(Kt=0),Ot===vt&&(Ot=0),ut[Rt]=$(ft[Rt],ft[Kt],ft[Ot]);tt.push(ut),ot=ot.concat(ut)}let Wt;if(m===0)Wt=Hs.triangulateShape(U,C);else{let st=[],mt=[];for(let ft=0;ft<m;ft++){let Rt=ft/m,vt=d*Math.cos(Rt*Math.PI/2),Kt=p*Math.sin(Rt*Math.PI/2)+_;for(let Ot=0,Qt=U.length;Ot<Qt;Ot++){let Dt=z(U[Ot],X[Ot],Kt);Ct(Dt.x,Dt.y,-vt),Rt===0&&st.push(Dt)}for(let Ot=0,Qt=N;Ot<Qt;Ot++){let Dt=C[Ot];ut=tt[Ot];let ae=[];for(let k=0,Ye=Dt.length;k<Ye;k++){let le=z(Dt[k],ut[k],Kt);Ct(le.x,le.y,-vt),Rt===0&&ae.push(le)}Rt===0&&mt.push(ae)}}Wt=Hs.triangulateShape(st,mt)}let K=Wt.length,_t=p+_;for(let st=0;st<B;st++){let mt=u?z(T[st],ot[st],_t):T[st];v?(g.copy(E.normals[0]).multiplyScalar(mt.x),b.copy(E.binormals[0]).multiplyScalar(mt.y),S.copy(y[0]).add(g).add(b),Ct(S.x,S.y,S.z)):Ct(mt.x,mt.y,0)}for(let st=1;st<=h;st++)for(let mt=0;mt<B;mt++){let ft=u?z(T[mt],ot[mt],_t):T[mt];v?(g.copy(E.normals[st]).multiplyScalar(ft.x),b.copy(E.binormals[st]).multiplyScalar(ft.y),S.copy(y[st]).add(g).add(b),Ct(S.x,S.y,S.z)):Ct(ft.x,ft.y,f/h*st)}for(let st=m-1;st>=0;st--){let mt=st/m,ft=d*Math.cos(mt*Math.PI/2),Rt=p*Math.sin(mt*Math.PI/2)+_;for(let vt=0,Kt=U.length;vt<Kt;vt++){let Ot=z(U[vt],X[vt],Rt);Ct(Ot.x,Ot.y,f+ft)}for(let vt=0,Kt=C.length;vt<Kt;vt++){let Ot=C[vt];ut=tt[vt];for(let Qt=0,Dt=Ot.length;Qt<Dt;Qt++){let ae=z(Ot[Qt],ut[Qt],Rt);v?Ct(ae.x,ae.y+y[h-1].y,y[h-1].x+ft):Ct(ae.x,ae.y,f+ft)}}}St(),zt();function St(){let st=s.length/3;if(u){let mt=0,ft=B*mt;for(let Rt=0;Rt<K;Rt++){let vt=Wt[Rt];ve(vt[2]+ft,vt[1]+ft,vt[0]+ft)}mt=h+m*2,ft=B*mt;for(let Rt=0;Rt<K;Rt++){let vt=Wt[Rt];ve(vt[0]+ft,vt[1]+ft,vt[2]+ft)}}else{for(let mt=0;mt<K;mt++){let ft=Wt[mt];ve(ft[2],ft[1],ft[0])}for(let mt=0;mt<K;mt++){let ft=Wt[mt];ve(ft[0]+B*h,ft[1]+B*h,ft[2]+B*h)}}n.addGroup(st,s.length/3-st,0)}function zt(){let st=s.length/3,mt=0;lt(U,mt),mt+=U.length;for(let ft=0,Rt=C.length;ft<Rt;ft++){let vt=C[ft];lt(vt,mt),mt+=vt.length}n.addGroup(st,s.length/3-st,1)}function lt(st,mt){let ft=st.length;for(;--ft>=0;){let Rt=ft,vt=ft-1;vt<0&&(vt=st.length-1);for(let Kt=0,Ot=h+m*2;Kt<Ot;Kt++){let Qt=B*Kt,Dt=B*(Kt+1),ae=mt+Rt+Qt,k=mt+vt+Qt,Ye=mt+vt+Dt,le=mt+Rt+Dt;Ft(ae,k,Ye,le)}}}function Ct(st,mt,ft){o.push(st),o.push(mt),o.push(ft)}function ve(st,mt,ft){ee(st),ee(mt),ee(ft);let Rt=s.length/3,vt=M.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);ue(vt[0]),ue(vt[1]),ue(vt[2])}function Ft(st,mt,ft,Rt){ee(st),ee(mt),ee(Rt),ee(mt),ee(ft),ee(Rt);let vt=s.length/3,Kt=M.generateSideWallUV(n,s,vt-6,vt-3,vt-2,vt-1);ue(Kt[0]),ue(Kt[1]),ue(Kt[3]),ue(Kt[1]),ue(Kt[2]),ue(Kt[3])}function ee(st){s.push(o[st*3+0]),s.push(o[st*3+1]),s.push(o[st*3+2])}function ue(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Km(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vh[s.type]().fromJSON(s)),new i(n,t.options)}},Jm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],o=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(l,o),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],o=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new pt(a,1-o),new pt(c,1-f),new pt(u,1-p),new pt(_,1-x)]:[new pt(l,1-o),new pt(h,1-f),new pt(d,1-p),new pt(m,1-x)]}};function Km(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Da=class i extends al{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ue=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),o=Math.floor(s),c=l+1,h=o+1,f=t/l,u=e/o,d=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let M=x*u-a;for(let y=0;y<c;y++){let v=y*f-r;p.push(v,-M,0),_.push(0,0,1),m.push(y/l),m.push(1-x/o)}}for(let x=0;x<o;x++)for(let M=0;M<l;M++){let y=M+c*x,v=M+c*(x+1),E=M+1+c*(x+1),b=M+1+c*x;d.push(y,v,b),d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var $s=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new O,u=new O,d=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let M=[],y=x/n,v=a+y*l,E=t*Math.cos(v),b=Math.sqrt(t*t-E*E),g=0;x===0&&a===0?g=.5/e:x===n&&o===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let I=S/e,T=s+I*r;f.x=-b*Math.cos(T),f.y=E,f.z=b*Math.sin(T),p.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),m.push(I+g,1-y),M.push(c++)}h.push(M)}for(let x=0;x<n;x++)for(let M=0;M<e;M++){let y=h[x][M+1],v=h[x][M],E=h[x+1][M],b=h[x+1][M+1];(x!==0||a>0)&&d.push(y,v,b),(x!==n-1||o<Math.PI)&&d.push(v,E,b)}this.setIndex(d),this.setAttribute("position",new Zt(p,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qn=class i extends ye{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let o=[],c=[],h=[],f=[],u=new O,d=new O,p=new O;for(let _=0;_<=n;_++){let m=a+_/n*l;for(let x=0;x<=s;x++){let M=x/s*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(x/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,y=(s+1)*(_-1)+m,v=(s+1)*_+m;o.push(x,M,v),o.push(M,y,v)}this.setIndex(o),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function er(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(gf(s))s.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(gf(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=er(i[e]);for(let s in n)t[s]=n[s]}return t}function gf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var cd={clone:er,merge:An},Qm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qe=class extends Qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qm,this.fragmentShader=t0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=jm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new re().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fl=class extends Qe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},we=class extends Qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ur=class extends we{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ni('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ss=class extends Qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends Qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends Es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mh,endingEnd:mh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case gh:r=t,l=2*e-n;break;case xh:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(o===void 0)switch(this.getSettings_().endingEnd){case gh:a=t,o=2*n-e;break;case xh:a=1,o=n+s[1]-s[0];break;default:a=t-1,o=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,m=_*p,x=-u*m+2*u*_-u*p,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,y=(-1-d)*m+(1.5+d)*_+.5*p,v=d*m-d*_;for(let E=0;E!==l;++E)r[E]=x*a[h+E]+M*a[c+E]+y*a[o+E]+v*a[f+E];return r}},ml=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},gl=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xl=class extends Es{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),_=1-p;for(let m=0;m!==l;++m)r[m]=a[c+m]*_+a[o+m]*p;return r}let u=l*2,d=t-1;for(let p=0;p!==l;++p){let _=a[c+p],m=a[o+p],x=d*u+p*2,M=f[x],y=f[x+1],v=t*u+p*2,E=h[v],b=h[v+1],g=n0(n,e,M,E,s);r[p]=hd(g,_,y,b,m)}return r}};function hd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function e0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function n0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=hd(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let o=e0(r,t,e,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sr(e,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sr(t.times,Array),values:Sr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zo(t.settings)&&(n.settings={inTangents:Sr(t.settings.inTangents,Array),outTangents:Sr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case da:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break;case ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Vo;case this.InterpolantFactoryMethodBezier:return ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zo(this.settings)&&(xf(this.settings.inTangents,t),xf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zo(this.settings)&&(_f(this.settings.inTangents,t),_f(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=n[l];if(typeof o=="number"&&isNaN(o)){Xt("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){Xt("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&nm(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let f=l*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[u+p]||_!==e[d+p]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,o=a*n,c=0;c!==n;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function xf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function _f(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Yn.prototype.ValueTypeName="";Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=Qo;var ws=class extends Yn{constructor(t,e,n){super(t,e,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=da;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="color";var vl=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="number";var yl=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Fn.slerpFlat(r,0,a,c-l,a,c,o);return r}},Na=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Yn{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=da;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Yn{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="vector";var bl=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new bl,Sl=class{constructor(t){this.manager=t!==void 0?t:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var El=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var dh=new re,vf=new O,yf=new O,wl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vf.setFromMatrixPosition(t.matrixWorld),e.position.copy(vf),yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ko=new O,Ho=new Fn,Pi=new O,bi=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,Ho,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ko,Ho,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Ho,Pi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_s=new O,Mf=new pt,bf=new pt,Tn=class extends bi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tl*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_s.x,_s.y).multiplyScalar(-t/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-t/_s.z)}getViewSize(t,e){return this.getViewBounds(t,Mf,bf),e.subVectors(bf,Mf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*n/c,s*=a.width/o,n*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ua=class extends bi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sh=class extends wl{constructor(){super(new Ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends El{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Sh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Si=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Er=-90,wr=1,Fr=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn(Er,wr,t,e);s.layers=this.layers,this.add(s);let r=new Tn(Er,wr,t,e);r.layers=this.layers,this.add(r);let a=new Tn(Er,wr,t,e);a.layers=this.layers,this.add(a);let l=new Tn(Er,wr,t,e);l.layers=this.layers,this.add(l);let o=new Tn(Er,wr,t,e);o.layers=this.layers,this.add(o);let c=new Tn(Er,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Tl=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",i0=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",s0="[^"+eu.replace("\\.","")+"]",r0=/((?:WC+[\/:])*)/.source.replace("WC",nu),a0=/(WCOD+)?/.source.replace("WCOD",s0),o0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),l0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),c0=new RegExp("^"+r0+a0+o0+l0+"$"),h0=["material","materials","bones","map"],Go=["__proto__","constructor","prototype"],Eh=class{constructor(t,e,n){let s=n||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},We=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i0,"")}static parseTrackName(t){let e=c0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);h0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=n(l.children);if(o)return o}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Go.includes(n)||Go.includes(e.objectIndex)||Go.includes(s)||Go.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Eh;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R1=new Float32Array(1);var wh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function iu(i,t,e,n){let s=u0(n);switch(e){case Xh:return i*t;case Ll:return i*t/s.components*s.byteLength;case Dl:return i*t/s.components*s.byteLength;case Rs:return i*t*2/s.components*s.byteLength;case Nl:return i*t*2/s.components*s.byteLength;case qh:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case Ul:return i*t*4/s.components*s.byteLength;case ka:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ol:case zl:return Math.max(i,16)*Math.max(t,8)/4;case Fl:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case kl:case Hl:case Vl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gl:case Wa:case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ac:case oc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Xa:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function u0(i){switch(i){case zn:case Hh:return{byteLength:1,components:1};case zr:case Gh:case on:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case Zn:case Cl:case sn:return{byteLength:4,components:1};case Vh:case Wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Dd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function v0(i){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let _=u[d],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var y0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,b0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,A0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,R0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,C0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,D0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,N0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,G0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,W0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,j0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ug=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,xg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,_g=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Cg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Vg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ex=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,sx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ux=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,dx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,px=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Tx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ax=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Rx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Nx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ux=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ox=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Bx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,kx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Wx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$x=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Jx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Kx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fe={alphahash_fragment:y0,alphahash_pars_fragment:M0,alphamap_fragment:b0,alphamap_pars_fragment:S0,alphatest_fragment:E0,alphatest_pars_fragment:w0,aomap_fragment:T0,aomap_pars_fragment:A0,batching_pars_vertex:R0,batching_vertex:C0,begin_vertex:I0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:N0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:O0,clipping_planes_vertex:B0,color_fragment:z0,color_pars_fragment:k0,color_pars_vertex:H0,color_vertex:G0,common:V0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:q0,emissivemap_fragment:Y0,emissivemap_pars_fragment:Z0,colorspace_fragment:$0,colorspace_pars_fragment:J0,envmap_fragment:K0,envmap_common_pars_fragment:j0,envmap_pars_fragment:Q0,envmap_pars_vertex:tg,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:ag,lightmap_pars_fragment:og,lights_lambert_fragment:lg,lights_lambert_pars_fragment:cg,lights_pars_begin:hg,lights_toon_fragment:fg,lights_toon_pars_fragment:dg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:xg,lights_fragment_begin:_g,lights_fragment_maps:vg,lights_fragment_end:yg,lightprobes_pars_fragment:Mg,logdepthbuf_fragment:bg,logdepthbuf_pars_fragment:Sg,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:wg,map_fragment:Tg,map_pars_fragment:Ag,map_particle_fragment:Rg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Pg,morphinstance_vertex:Lg,morphcolor_vertex:Dg,morphnormal_vertex:Ng,morphtarget_pars_vertex:Ug,morphtarget_vertex:Fg,normal_fragment_begin:Og,normal_fragment_maps:Bg,normal_pars_fragment:zg,normal_pars_vertex:kg,normal_vertex:Hg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Vg,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:qg,opaque_fragment:Yg,packing:Zg,premultiplied_alpha_fragment:$g,project_vertex:Jg,dithering_fragment:Kg,dithering_pars_fragment:jg,roughnessmap_fragment:Qg,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:ex,shadowmap_pars_vertex:nx,shadowmap_vertex:ix,shadowmask_pars_fragment:sx,skinbase_vertex:rx,skinning_pars_vertex:ax,skinning_vertex:ox,skinnormal_vertex:lx,specularmap_fragment:cx,specularmap_pars_fragment:hx,tonemapping_fragment:ux,tonemapping_pars_fragment:fx,transmission_fragment:dx,transmission_pars_fragment:px,uv_pars_fragment:mx,uv_pars_vertex:gx,uv_vertex:xx,worldpos_vertex:_x,background_vert:vx,background_frag:yx,backgroundCube_vert:Mx,backgroundCube_frag:bx,cube_vert:Sx,cube_frag:Ex,depth_vert:wx,depth_frag:Tx,distance_vert:Ax,distance_frag:Rx,equirect_vert:Cx,equirect_frag:Ix,linedashed_vert:Px,linedashed_frag:Lx,meshbasic_vert:Dx,meshbasic_frag:Nx,meshlambert_vert:Ux,meshlambert_frag:Fx,meshmatcap_vert:Ox,meshmatcap_frag:Bx,meshnormal_vert:zx,meshnormal_frag:kx,meshphong_vert:Hx,meshphong_frag:Gx,meshphysical_vert:Vx,meshphysical_frag:Wx,meshtoon_vert:Xx,meshtoon_frag:qx,points_vert:Yx,points_frag:Zx,shadow_vert:$x,shadow_frag:Jx,sprite_vert:Kx,sprite_frag:jx},$a=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ba(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ys(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Ks});r.uniforms.tEquirect.value=e;let a=new $t(s,r),l=e.minFilter;return e.minFilter===Ei&&(e.minFilter=xn),new Fr(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new $t(new ys(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===es||t.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xc(i,t,e){return new $a(i,{minFilter:Ei,generateMipmaps:t,type:on,colorSpace:Gs,depthBuffer:e})}function Vr(i,t,e){return new Qe({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:_n,blending:Ks,depthTest:!1,depthWrite:!1})}function fd(i){return Vr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dd(i){return Vr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Qx=256,pd=256,t_=512,au=class{constructor(t){this._cubeMapGenerator=new gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dc(6/r),16),Qx),l=Math.min(2*a,pd),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xc(a,!1,!1),n.texture.minFilter=xn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=e_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===es||t.mapping===As?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(dc(s),pd),t_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function e_(){return Vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Et={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},zi={basic:{uniforms:An([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:An([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:An([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:An([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:An([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new Yt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:An([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:An([Et.points,Et.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:An([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:An([Et.common,Et.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:An([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:An([Et.sprite,Et.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:An([Et.common,Et.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:An([Et.lights,Et.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};zi.physical={uniforms:An([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var pc={r:0,b:0,g:0},n_=new re,Nd=new te;Nd.set(-1,0,0,0,1,0,0,0,1);function i_(i,t,e,n,s,r){let a=new Yt(0),l=s===!0?0:1,o,c,h=null,f=0,u=null,d=new WeakMap,p=null;function _(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let g=b.mapping;(g===es||g===As||g===Ba||g===za)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,g=d.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(E,g));let S=E.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new au(i)),g.renderTarget=p.fromTexture(b,S,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function x(E){let b=!1,g=_(E);g===null?y(a,l):g&&g.isColor&&(y(g,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(E,b){let g=_(b);g&&g.isCubeTexture?(c===void 0&&(c=new $t(new ys(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:er(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nd),c.material.toneMapped=be.getTransfer(g.colorSpace)!==Ie,(h!==g||f!==g.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new $t(new Ue(2,2),new Qe({name:"BackgroundMaterial",uniforms:er(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=be.getTransfer(g.colorSpace)!==Ie,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=g,f=g.version,u=i.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function y(E,b){E.getRGB(pc,tu(i)),e.buffers.color.setClear(pc.r,pc.g,pc.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),l=b,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,y(a,l)},render:x,addToRenderList:M,dispose:v}}function s_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(C,D,w,N,U){let z=!1,B=f(C,N,w,D);r!==B&&(r=B,c(r.object)),z=d(C,N,w,U),z&&p(C,N,w,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,v(C,D,w,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function o(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,D,w,N){let U=N.wireframe===!0,z=n[D.id];z===void 0&&(z={},n[D.id]=z);let B=C.isInstancedMesh===!0?C.id:0,$=z[B];$===void 0&&($={},z[B]=$);let X=$[w.id];X===void 0&&(X={},$[w.id]=X);let tt=X[U];return tt===void 0&&(tt=u(o()),X[U]=tt),tt}function u(C){let D=[],w=[],N=[];for(let U=0;U<e;U++)D[U]=0,w[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:w,attributeDivisors:N,object:C,attributes:{},index:null}}function d(C,D,w,N){let U=r.attributes,z=D.attributes,B=0,$=w.getAttributes();for(let X in $)if($[X].location>=0){let ut=U[X],ot=z[X];if(ot===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ot=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ot=C.instanceColor)),ut===void 0||ut.attribute!==ot||ot&&ut.data!==ot.data)return!0;B++}return r.attributesNum!==B||r.index!==N}function p(C,D,w,N){let U={},z=D.attributes,B=0,$=w.getAttributes();for(let X in $)if($[X].location>=0){let ut=z[X];ut===void 0&&(X==="instanceMatrix"&&C.instanceMatrix&&(ut=C.instanceMatrix),X==="instanceColor"&&C.instanceColor&&(ut=C.instanceColor));let ot={};ot.attribute=ut,ut&&ut.data&&(ot.data=ut.data),U[X]=ot,B++}r.attributes=U,r.attributesNum=B,r.index=N}function _(){let C=r.newAttributes;for(let D=0,w=C.length;D<w;D++)C[D]=0}function m(C){x(C,0)}function x(C,D){let w=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;w[C]=1,N[C]===0&&(i.enableVertexAttribArray(C),N[C]=1),U[C]!==D&&(i.vertexAttribDivisor(C,D),U[C]=D)}function M(){let C=r.newAttributes,D=r.enabledAttributes;for(let w=0,N=D.length;w<N;w++)D[w]!==C[w]&&(i.disableVertexAttribArray(w),D[w]=0)}function y(C,D,w,N,U,z,B){B===!0?i.vertexAttribIPointer(C,D,w,U,z):i.vertexAttribPointer(C,D,w,N,U,z)}function v(C,D,w,N){_();let U=N.attributes,z=w.getAttributes(),B=D.defaultAttributeValues;for(let $ in z){let X=z[$];if(X.location>=0){let tt=U[$];if(tt===void 0&&($==="instanceMatrix"&&C.instanceMatrix&&(tt=C.instanceMatrix),$==="instanceColor"&&C.instanceColor&&(tt=C.instanceColor)),tt!==void 0){let ut=tt.normalized,ot=tt.itemSize,Wt=t.get(tt);if(Wt===void 0)continue;let K=Wt.buffer,_t=Wt.type,St=Wt.bytesPerElement,zt=_t===i.INT||_t===i.UNSIGNED_INT||tt.gpuType===Cl;if(tt.isInterleavedBufferAttribute){let lt=tt.data,Ct=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,ve=tt.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Ft=0;Ft<X.locationSize;Ft++)x(X.location+Ft,lt.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ft=0;Ft<X.locationSize;Ft++)m(X.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Ft=0;Ft<X.locationSize;Ft++)y(X.location+Ft,ot/X.locationSize,_t,ut,Ct*St,(ve+ot/X.locationSize*Ft)*St,zt)}else{if(tt.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)x(X.location+lt,tt.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let lt=0;lt<X.locationSize;lt++)m(X.location+lt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let lt=0;lt<X.locationSize;lt++)y(X.location+lt,ot/X.locationSize,_t,ut,ot*St,ot/X.locationSize*lt*St,zt)}}else if(B!==void 0){let ut=B[$];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(X.location,ut);break;case 3:i.vertexAttrib3fv(X.location,ut);break;case 4:i.vertexAttrib4fv(X.location,ut);break;default:i.vertexAttrib1fv(X.location,ut)}}}}M()}function E(){I();for(let C in n){let D=n[C];for(let w in D){let N=D[w];for(let U in N){let z=N[U];for(let B in z)h(z[B].object),delete z[B];delete N[U]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let D=n[C.id];for(let w in D){let N=D[w];for(let U in N){let z=N[U];for(let B in z)h(z[B].object),delete z[B];delete N[U]}}delete n[C.id]}function g(C){for(let D in n){let w=n[D];for(let N in w){let U=w[N];if(U[C.id]===void 0)continue;let z=U[C.id];for(let B in z)h(z[B].object),delete z[B];delete U[C.id]}}}function S(C){for(let D in n){let w=n[D],N=C.isInstancedMesh===!0?C.id:0,U=w[N];if(U!==void 0){for(let z in U){let B=U[z];for(let $ in B)h(B[$].object),delete B[$];delete U[z]}delete w[N],Object.keys(w).length===0&&delete n[D]}}}function I(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function r_(i,t,e){let n;function s(o){n=o}function r(o,c){i.drawArrays(n,o,c),e.update(c,n,1)}function a(o,c,h){h!==0&&(i.drawArraysInstanced(n,o,c,h),e.update(c,n,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function a_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==pn&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let S=g===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==zn&&g!==sn&&!S&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:v,maxSamples:E,samples:b}}function o_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new gi,l=new te,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,y=M*4,v=x.clippingState||null;o.value=v,v=h(p,u,y,d);for(let E=0;E!==y;++E)v[E]=e[E];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=o.value,p!==!0||m===null){let x=d+_*4,M=u.matrixWorldInverse;l.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let y=0,v=d;y!==_;++y,v+=4)a.copy(f[y]).applyMatrix4(M,l),a.normal.toArray(m,v),m[v+3]=a.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var md=256,l_=3,c_=20,Ud=256,Fd=16,h_=3,u_=new O,f_=new Yt,Gr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=u_}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,_=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(t.background=o.getClearColor(f_));let m=new Fr(n,s,h);return m.position.copy(l),m.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(md,dc(t))}_fromTexture(t,e){t.mapping===es||t.mapping===As?this._setSize(t.image.length===0?md:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xc(t,!1,!1),n=Math.log2(t)-l_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=d_(),this._integrationMaterial=p_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fd);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-h_)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Ud*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=m_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function d_(){return Vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ud}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function p_(){return Vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function m_(){return Vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function g_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Ba||d===za)if(t.has(u)){let p=t.get(u).texture;return l(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new $a(p.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),l(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===Ba||d===za,_=d===es||d===As;if(p||_){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Gr(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return p&&M&&M.height>0||_&&M&&o(M)?(n===null&&(n=new Gr(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function l(u,d){return d===Ba?u.mapping=es:d===za&&(u.mapping=As),u}function o(u){let d=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function x_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ni("WebGLRenderer: "+n+" extension not supported."),s}}}function __(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,y=m.count>=65535?Ws:Vs,v=new y(Math.ceil(M/3)*6,1),E=v.array;if(_!==null){let g=_.array;x=_.version;for(let S=0,I=0;S<M;S+=3){let T=g[S+0],C=g[S+1],D=g[S+2];E[I++]=T,E[I++]=C,E[I++]=C,E[I++]=D,E[I++]=D,E[I++]=T}}else{x=m.version;for(let g=0,S=0;g<M;g+=3){let I=g+0,T=g+1,C=g+2;E[S++]=I,E[S++]=T,E[S++]=T,E[S++]=C,E[S++]=C,E[S++]=I}}v.version=x;let b=r.get(p);b&&t.remove(b),r.set(p,v)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&o(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function v_(i,t,e){let n;function s(f){n=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let _=0;for(let m=0;m<d;m++)_+=u[m];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function y_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function M_(i,t,e){let n=new WeakMap,s=new Se;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==f){let I=function(){g.dispose(),n.delete(l),l.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),_===!0&&(y=3);let v=l.attributes.position.count*y,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*E*4*f),g=new ga(b,v,E,f);g.type=sn,g.needsUpdate=!0;let S=y*4;for(let T=0;T<f;T++){let C=m[T],D=x[T],w=M[T],N=v*E*4*T;for(let U=0;U<C.count;U++){let z=U*S;d===!0&&(s.fromBufferAttribute(C,U),b[N+z+0]=s.x,b[N+z+1]=s.y,b[N+z+2]=s.z,b[N+z+3]=0),p===!0&&(s.fromBufferAttribute(D,U),b[N+z+4]=s.x,b[N+z+5]=s.y,b[N+z+6]=s.z,b[N+z+7]=0),_===!0&&(s.fromBufferAttribute(w,U),b[N+z+8]=s.x,b[N+z+9]=s.y,b[N+z+10]=s.z,b[N+z+11]=w.itemSize===4?s.w:1)}}u={count:f,texture:g,size:new pt(v,E)},n.set(l,u),l.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",c)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function b_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var S_={[Lh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[Uh]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[Bh]:"NEUTRAL_TONE_MAPPING",[Fh]:"CUSTOM_TONE_MAPPING"};function E_(i,t,e,n,s,r){let a=new tn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new ye;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new $t(h,f),d=new Ua(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,M=null,y=[],v=!1,E=performance.now();this.setSize=function(b,g){a.setSize(b,g),l!==null&&l.setSize(b,g),o!==null&&o.setSize(b,g);for(let S=0;S<y.length;S++){let I=y[S];I.setSize&&I.setSize(b,g)}},this.setEffects=function(b){y=b,v=y.length>0&&y[0].isRenderPass===!0;let g=a.width,S=a.height;y.length>0&&l===null&&(l=new tn(g,S,{type:on,depthBuffer:!1,stencilBuffer:!1}),o=new tn(g,S,{type:on,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&y.some(T=>T.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new yi(g,S),r===!0&&(c.format=Oi,c.type=tr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let T=0;T<y.length;T++){let C=y[T];C.setSize&&C.setSize(g,S),I&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,g){if(m||b.toneMapping===si&&y.length===0)return!1;if(M=g,g!==null){let S=g.width,I=g.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return v===!1&&b.setRenderTarget(a),x=b.toneMapping,b.toneMapping=si,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=x,m=!0;let g=performance.now(),S=(g-E)/1e3;E=g;let I=a,T=l;for(let C=0;C<y.length;C++){let D=y[C];D.enabled!==!1&&(D.render(b,T,I,S),D.needsSwap!==!1&&(I=T,T=T===l?o:l))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,f.defines={},be.getTransfer(p)===Ie&&(f.defines.SRGB_TRANSFER="");let C=S_[_];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(M),b.render(u,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Od=new Dn,Bd=new yi(1,1),zd=new Sa(1),kd=new ga,Hd=new il,Gd=new ba,gd=[],xd=[],_d=new Float32Array(16),vd=new Float32Array(9),yd=new Float32Array(4);function Wr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gd[s];if(r===void 0&&(r=new Float32Array(s),gd[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function vc(i,t){let e=xd[t];e===void 0&&(e=new Int32Array(t),xd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function C_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;yd.set(n),i.uniformMatrix2fv(this.addr,!1,yd),cn(e,n)}}function I_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;vd.set(n),i.uniformMatrix3fv(this.addr,!1,vd),cn(e,n)}}function P_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(ln(e,n))return;_d.set(n),i.uniformMatrix4fv(this.addr,!1,_d),cn(e,n)}}function L_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function F_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function O_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function yc(i){return i.version===0&&(i.compareFunction=$h,i.needsUpdate=!0),i}function k_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yc(Bd):r=Od,e.setTexture2D(t||r,s)}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Hd,s)}function G_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yc(zd):r=Gd,e.setTextureCube(t||r,s)}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kd,s)}function W_(i){switch(i){case 5126:return w_;case 35664:return T_;case 35665:return A_;case 35666:return R_;case 35674:return C_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return B_;case 36296:return z_;case 35678:case 36198:case 36298:case 36306:case 35682:return k_;case 35679:case 36299:case 36307:return H_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return V_}}function X_(i,t){i.uniform1fv(this.addr,t)}function q_(i,t){let e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function Y_(i,t){let e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Z_(i,t){let e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function $_(i,t){let e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function J_(i,t){let e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function K_(i,t){let e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function j_(i,t){i.uniform1iv(this.addr,t)}function Q_(i,t){i.uniform2iv(this.addr,t)}function tv(i,t){i.uniform3iv(this.addr,t)}function ev(i,t){i.uniform4iv(this.addr,t)}function nv(i,t){i.uniform1uiv(this.addr,t)}function iv(i,t){i.uniform2uiv(this.addr,t)}function sv(i,t){i.uniform3uiv(this.addr,t)}function rv(i,t){i.uniform4uiv(this.addr,t)}function av(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=yc(Bd):a=Od;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function ov(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Hd,r[a])}function lv(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=yc(zd):a=Gd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function cv(i,t,e){let n=this.cache,s=t.length,r=vc(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kd,r[a])}function hv(i){switch(i){case 5126:return X_;case 35664:return q_;case 35665:return Y_;case 35666:return Z_;case 35674:return $_;case 35675:return J_;case 35676:return K_;case 5124:case 35670:return j_;case 35667:case 35671:return Q_;case 35668:case 35672:return tv;case 35669:case 35673:return ev;case 5125:return nv;case 36294:return iv;case 36295:return sv;case 36296:return rv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return lv;case 36289:case 36303:case 36311:case 36292:return cv}}var ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=W_(e.type)}},lu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hv(e.type)}},cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},su=/(\w+)(\])?(\[|\.)?/g;function Md(i,t){i.seq.push(t),i.map[t.id]=t}function uv(i,t,e){let n=i.name,s=n.length;for(su.lastIndex=0;;){let r=su.exec(n),a=su.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Md(e,c===void 0?new ou(l,i,t):new lu(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new cu(l),Md(e,f)),e=f}}}var Hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);uv(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=n[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function bd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fv=37297,dv=0;function pv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var Sd=new te;function mv(i){be._getMatrix(Sd,be.workingColorSpace,i);let t=`mat3( ${Sd.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case pa:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+pv(i.getShaderSource(t),l)}else return r}function gv(i,t){let e=mv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xv={[Lh]:"Linear",[Dh]:"Reinhard",[Nh]:"Cineon",[Uh]:"ACESFilmic",[Oh]:"AgX",[Bh]:"Neutral",[Fh]:"Custom"};function _v(i,t){let e=xv[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mc=new O;function vv(){be.getLuminanceCoefficients(mc);let i=mc.x.toFixed(4),t=mc.y.toFixed(4),e=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function Mv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function Za(i){return i!==""}function wd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Td(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(i){return i.replace(Sv,Ev)}function Ev(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hu(e)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(wv,Tv)}function Tv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Av={[Js]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function Rv(i){return Av[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cv={[As]:"ENVMAP_MODE_REFRACTION"};function Iv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pv={[Ph]:"ENVMAP_BLENDING_MULTIPLY",[Gf]:"ENVMAP_BLENDING_MIX",[Vf]:"ENVMAP_BLENDING_ADD"};function Lv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pv[i.combine]||"ENVMAP_BLENDING_NONE"}function Dv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Rv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Iv(e),f=Lv(e),u=yv(e),d=Mv(r),p=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Za).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Za).join(`
`),m.length>0&&(m+=`
`)):(_=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),m=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==si?"#define TONE_MAPPING":"",e.toneMapping!==si?fe.tonemapping_pars_fragment:"",e.toneMapping!==si?_v("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,gv("linearToOutputTexel",e.outputColorSpace),vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),a=hu(a),a=wd(a,e),a=Td(a,e),l=hu(l),l=wd(l,e),l=Td(l,e),a=Ad(a),l=Ad(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+_+a,y=x+m+l,v=bd(s,s.VERTEX_SHADER,M),E=bd(s,s.FRAGMENT_SHADER,y);s.attachShader(p,v),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(v)||"",w=s.getShaderInfoLog(E)||"",N=C.trim(),U=D.trim(),z=w.trim(),B=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,E);else{let X=Ed(s,v,"vertex"),tt=Ed(s,E,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+X+`
`+tt)}else N!==""?qt("WebGLProgram: Program Info Log:",N):(U===""||z==="")&&($=!1);$&&(T.diagnostics={runnable:B,programLog:N,vertexShader:{log:U,prefix:_},fragmentShader:{log:z,prefix:m}})}s.deleteShader(v),s.deleteShader(E),g=new Hr(s,p),S=bv(s,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,fv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=E,this}var Nv=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fu(t),e.set(t,n)),n}},fu=class{constructor(t){this.id=Nv++,this.code=t,this.usedTimes=0}};function Uv(i){return i===Rs||i===Wa||i===Xa}function Fv(i,t,e,n,s,r){let a=new xa,l=new uu,o=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return o.add(g),g===0?"uv":`uv${g}`}function p(g,S,I,T,C,D){let w=T.fog,N=C.geometry,U=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?T.environment:null,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||U,z),$=u[g.type],X=n.precision;g.precision!==null&&(X=n.getMaxPrecision(g.precision),X!==g.precision&&qt("WebGLProgram.getParameters:",g.precision,"not supported, using",X,"instead."));let tt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ut=tt!==void 0?tt.length:0,ot=0;N.morphAttributes.position!==void 0&&(ot=1),N.morphAttributes.normal!==void 0&&(ot=2),N.morphAttributes.color!==void 0&&(ot=3);let Wt,K,_t,St;if($){let dt=zi[$];Wt=dt.vertexShader,K=dt.fragmentShader}else{Wt=g.vertexShader,K=g.fragmentShader;let dt=l.getVertexShaderStage(g),kt=l.getFragmentShaderStage(g);l.update(g,dt,kt),_t=dt.id,St=kt.id}let zt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Ct=C.isInstancedMesh===!0,ve=C.isBatchedMesh===!0,Ft=!!g.map,ee=!!g.matcap,ue=!!B,st=ue&&B.isPMREMTexture===!0,mt=!!g.aoMap,ft=!!g.lightMap,Rt=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,Kt=!!g.displacementMap,Ot=!!g.emissiveMap,Qt=!!g.metalnessMap,Dt=!!g.roughnessMap,ae=g.anisotropy>0,k=g.clearcoat>0,Ye=g.diffuseRoughness>0,le=g.dispersion>0,Le=g.retroreflectivity>0,ct=g.iridescence>0,qe=g.sheen>0,Gt=g.transmission>0,Vt=ae&&!!g.anisotropyMap,L=k&&!!g.clearcoatMap,A=k&&!!g.clearcoatNormalMap,V=k&&!!g.clearcoatRoughnessMap,at=Ye&&!!g.diffuseRoughnessMap,et=ct&&!!g.iridescenceMap,gt=ct&&!!g.iridescenceThicknessMap,yt=qe&&!!g.sheenColorMap,j=qe&&!!g.sheenRoughnessMap,Q=!!g.specularMap,xt=!!g.specularColorMap,It=!!g.specularIntensityMap,F=Gt&&!!g.transmissionMap,P=Gt&&!!g.thicknessMap,G=!!g.gradientMap,Y=!!g.alphaMap,rt=g.alphaTest>0,nt=!!g.alphaHash,ht=!!g.extensions,J=si;g.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(J=i.toneMapping);let Pt=st?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,it={shaderID:$,shaderType:g.type,shaderName:g.name,vertexShader:Wt,fragmentShader:K,defines:g.defines,customVertexShaderID:_t,customFragmentShaderID:St,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:X,batching:ve,batchingColor:ve&&C._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&C.instanceColor!==null,instancingMorph:Ct&&C.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ft,matcap:ee,envMap:ue,envMapMode:ue&&B.mapping,envMapPMREM:st,envMapMaxLod:st?Pt.length-1:null,envMapSize:st?Pt[0].width:null,aoMap:mt,lightMap:ft,bumpMap:Rt,normalMap:vt,displacementMap:Kt,emissiveMap:Ot,normalMapObjectSpace:vt&&g.normalMapType===qf,normalMapTangentSpace:vt&&g.normalMapType===fc,packedNormalMap:vt&&g.normalMapType===fc&&Uv(g.normalMap.format),metalnessMap:Qt,roughnessMap:Dt,anisotropy:ae,anisotropyMap:Vt,clearcoat:k,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:V,diffuseRoughness:Ye,diffuseRoughnessMap:at,dispersion:le,retroreflection:Le,iridescence:ct,iridescenceMap:et,iridescenceThicknessMap:gt,sheen:qe,sheenColorMap:yt,sheenRoughnessMap:j,specularMap:Q,specularColorMap:xt,specularIntensityMap:It,transmission:Gt,transmissionMap:F,thicknessMap:P,gradientMap:G,opaque:g.transparent===!1&&g.blending===Br&&g.alphaToCoverage===!1,alphaMap:Y,alphaTest:rt,alphaHash:nt,combine:g.combine,mapUv:Ft&&d(g.map.channel),aoMapUv:mt&&d(g.aoMap.channel),lightMapUv:ft&&d(g.lightMap.channel),bumpMapUv:Rt&&d(g.bumpMap.channel),normalMapUv:vt&&d(g.normalMap.channel),displacementMapUv:Kt&&d(g.displacementMap.channel),emissiveMapUv:Ot&&d(g.emissiveMap.channel),metalnessMapUv:Qt&&d(g.metalnessMap.channel),roughnessMapUv:Dt&&d(g.roughnessMap.channel),anisotropyMapUv:Vt&&d(g.anisotropyMap.channel),clearcoatMapUv:L&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:et&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:j&&d(g.sheenRoughnessMap.channel),specularMapUv:Q&&d(g.specularMap.channel),specularColorMapUv:xt&&d(g.specularColorMap.channel),specularIntensityMapUv:It&&d(g.specularIntensityMap.channel),transmissionMapUv:F&&d(g.transmissionMap.channel),thicknessMapUv:P&&d(g.thicknessMap.channel),alphaMapUv:Y&&d(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(vt||ae),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(Ft||Y),fog:!!w,useFog:g.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:lt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:ot,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:J,decodeVideoTexture:Ft&&g.map.isVideoTexture===!0&&be.getTransfer(g.map.colorSpace)===Ie,decodeVideoTextureEmissive:Ot&&g.emissiveMap.isVideoTexture===!0&&be.getTransfer(g.emissiveMap.colorSpace)===Ie,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Fe,flipSided:g.side===_n,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ht&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&g.extensions.multiDraw===!0||ve)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return it.vertexUv1s=o.has(1),it.vertexUv2s=o.has(2),it.vertexUv3s=o.has(3),o.clear(),it}function _(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)S.push(I),S.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(S,g),x(S,g)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function M(g){let S=u[g.type],I;if(S){let T=zi[S];I=cd.clone(T.uniforms)}else I=g.uniforms;return I}function y(g,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new Dv(i,S,g,s),c.push(I),h.set(S,I)),I}function v(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){l.remove(g)}function b(){l.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:y,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:b}}function Ov(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,o){i.get(a)[l]=o}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Bv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Cd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Id(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,p,_,m,x){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:x},i[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=p,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=x),t++,M}function o(u,d,p,_,m,x,M){M.reversedDepth===!0&&(m=-m);let y=l(u,d,p,_,m,x);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):e.push(y)}function c(u,d,p,_,m,x){let M=l(u,d,p,_,m,x);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,d){e.length>1&&e.sort(u||Bv),n.length>1&&n.sort(d||Cd),s.length>1&&s.sort(d||Cd)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function zv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Id,i.set(n,[a])):s>=r.length?(a=new Id,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function kv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Yt};break;case"SpotLight":e={position:new O,direction:new O,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gv=0;function Vv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wv(i){let t=new kv,e=Hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new re,a=new re;function l(c){let h=0,f=0,u=0,d=0,p=0,_=0,m=0,x=0,M=0,y=0,v=0,E=0,b=0,g=0,S=0,I=0;c.sort(Vv);for(let C=0,D=c.length;C<D;C++){let w=c[C],N=w.color,U=w.intensity,z=w.distance,B=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===Rs?B=w.shadow.map.texture:B=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=N.r*U,f+=N.g*U,u+=N.b*U;else if(w.isSunLight){let $=t.get(w);if($.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let X=w.shadow,tt=e.get(w);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=B;let ut=X.getViewportCount();for(let ot=0;ot<ut;ot++)n.sunShadowMatrix[_+ot]=X.getMatrix(ot),n.sunShadowCascade[_+ot]=X._cascadeData[ot];_+=ut,p++}n.sun[d]=$,d++}else if(w.isDirectionalLight){let $=t.get(w);if($.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let X=w.shadow,tt=e.get(w);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=w.shadow.matrix,E++}n.directional[m]=$,m++}else if(w.isSpotLight){let $=t.get(w);$.position.setFromMatrixPosition(w.matrixWorld),$.color.copy(N).multiplyScalar(U),$.distance=z,$.coneCos=Math.cos(w.angle),$.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),$.decay=w.decay,n.spot[M]=$;let X=w.shadow;if(w.map&&(n.spotLightMap[S]=w.map,S++,X.updateMatrices(w),w.castShadow&&I++),n.spotLightMatrix[M]=X.matrix,w.castShadow){let tt=e.get(w);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,n.spotShadow[M]=tt,n.spotShadowMap[M]=B,g++}M++}else if(w.isRectAreaLight){let $=t.get(w);$.color.copy(N).multiplyScalar(U),$.halfWidth.set(w.width*.5,0,0),$.halfHeight.set(0,w.height*.5,0),n.rectArea[y]=$,y++}else if(w.isPointLight){let $=t.get(w);if($.color.copy(w.color).multiplyScalar(w.intensity),$.distance=w.distance,$.decay=w.decay,w.castShadow){let X=w.shadow,tt=e.get(w);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,n.pointShadow[x]=tt,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=w.shadow.matrix,b++}n.point[x]=$,x++}else if(w.isHemisphereLight){let $=t.get(w);$.skyColor.copy(w.color).multiplyScalar(U),$.groundColor.copy(w.groundColor).multiplyScalar(U),n.hemi[v]=$,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==x||T.spotLength!==M||T.rectAreaLength!==y||T.hemiLength!==v||T.numSunShadows!==p||T.numDirectionalShadows!==E||T.numPointShadows!==b||T.numSpotShadows!==g||T.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=M,n.rectArea.length=y,n.point.length=x,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,T.sunLength=d,T.directionalLength=m,T.pointLength=x,T.spotLength=M,T.rectAreaLength=y,T.hemiLength=v,T.numSunShadows=p,T.numDirectionalShadows=E,T.numPointShadows=b,T.numSpotShadows=g,T.numSpotMaps=S,n.version=Gv++)}function o(c,h){let f=0,u=0,d=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){let v=c[M];if(v.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),u++}else if(v.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(v.isRectAreaLight){let E=n.rectArea[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),m++}}}return{setup:l,setupView:o,state:n}}function Pd(i){let t=new Wv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function o(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Xv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Pd(i),t.set(s,[l])):r>=a.length?(l=new Pd(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Zv=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],$v=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Ld=new re,Ya=new O,ru=new O;function Jv(i,t,e){let n=new vi,s=new pt,r=new pt,a=new Se,l=new Ss,o=new dl,c={},h=e.maxTextureSize,f={[Fi]:_n,[_n]:Fi,[Fe]:Fe},u=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:qv,fragmentShader:Yv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ye;p.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $t(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Js;let x=this.type;this.render=function(b,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===wf&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Js);let I=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ks),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let w=x!==this.type;w&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=b.length;N<U;N++){let z=b[N],B=z.shadow;if(B===void 0){qt("WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let $=B.getFrameExtents();s.multiply($),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,B.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=X,B.map===null||w===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Or){if(z.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new tn(s.x,s.y,{format:Rs,type:on,minFilter:xn,magFilter:xn,generateMipmaps:!1}),B.map.texture.name=z.name+".shadowMap",B.map.depthTexture=new yi(s.x,s.y,sn),B.map.depthTexture.name=z.name+".shadowMapDepth",B.map.depthTexture.format=Di,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e}else z.isPointLight?(B.map=new $a(s.x),B.map.depthTexture=new Sa(s.x,Zn)):(B.map=new tn(s.x,s.y),B.map.depthTexture=new yi(s.x,s.y,Zn)),B.map.depthTexture.name=z.name+".shadowMap",B.map.depthTexture.format=Di,this.type===Js?(B.map.depthTexture.compareFunction=X?Zh:Yh,B.map.depthTexture.minFilter=xn,B.map.depthTexture.magFilter=xn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=$e,B.map.depthTexture.magFilter=$e);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let tt=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();z.isPointLight!==!0&&B.updateMatrices(z,S);let ut=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let ot=0;ot<tt;ot++){let Wt=B.getCamera(ot);if(z.isPointLight){let K=B.camera,_t=B.matrix,St=z.distance||K.far;St!==K.far&&(K.far=St,K.updateProjectionMatrix()),Ya.setFromMatrixPosition(z.matrixWorld),K.position.copy(Ya),ru.copy(K.position),ru.add(Zv[ot]),K.up.copy($v[ot]),K.lookAt(ru),K.updateMatrixWorld(),_t.makeTranslation(-Ya.x,-Ya.y,-Ya.z),Ld.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ld,K.coordinateSystem,K.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ot),i.clear();else{ot===0&&(i.setRenderTarget(B.map),i.clear());let K=B.getViewport(ot);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}n=B.getFrustum(ot),v(g,S,Wt,z,ut,this.type)}B.isPointLightShadow!==!0&&this.type===Or&&M(B,S),B.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(I,T,C)};function M(b,g){let S=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new tn(s.x,s.y,{format:Rs,type:on}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(g,null,S,u,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(g,null,S,d,_,null)}function y(b,g,S,I){let T=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?o:l,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let D=T.uuid,w=g.uuid,N=c[D];N===void 0&&(N={},c[D]=N);let U=N[w];U===void 0&&(U=T.clone(),N[w]=U,g.addEventListener("dispose",E)),T=U}if(T.visible=g.visible,T.wireframe=g.wireframe,I===Or?T.side=g.shadowSide!==null?g.shadowSide:g.side:T.side=g.shadowSide!==null?g.shadowSide:f[g.side],T.alphaMap=g.alphaMap,T.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,T.map=g.map,T.clipShadows=g.clipShadows,T.clippingPlanes=g.clippingPlanes,T.clipIntersection=g.clipIntersection,T.displacementMap=g.displacementMap,T.displacementScale=g.displacementScale,T.displacementBias=g.displacementBias,T.wireframeLinewidth=g.wireframeLinewidth,T.linewidth=g.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=i.properties.get(T);D.light=S}return T}function v(b,g,S,I,T,C){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Or)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let N=t.update(b),U=b.material;if(Array.isArray(U)){let z=N.groups;for(let B=0,$=z.length;B<$;B++){let X=z[B],tt=U[X.materialIndex];if(tt&&tt.visible){let ut=y(b,tt,I,C);b.onBeforeShadow(i,b,g,S,N,ut,X),i.renderBufferDirect(S,null,N,ut,b,X),b.onAfterShadow(i,b,g,S,N,ut,X)}}}else if(U.visible){let z=y(b,U,I,C);b.onBeforeShadow(i,b,g,S,N,z,null),i.renderBufferDirect(S,null,N,z,b,null),b.onAfterShadow(i,b,g,S,N,z,null)}}let w=b.children;for(let N=0,U=w.length;N<U;N++)v(w[N],g,S,I,T,C)}function E(b){b.target.removeEventListener("dispose",E);for(let S in c){let I=c[S],T=b.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function Kv(i,t){function e(){let F=!1,P=new Se,G=null,Y=new Se(0,0,0,0);return{setMask:function(rt){G!==rt&&!F&&(i.colorMask(rt,rt,rt,rt),G=rt)},setLocked:function(rt){F=rt},setClear:function(rt,nt,ht,J,Pt){Pt===!0&&(rt*=J,nt*=J,ht*=J),P.set(rt,nt,ht,J),Y.equals(P)===!1&&(i.clearColor(rt,nt,ht,J),Y.copy(P))},reset:function(){F=!1,G=null,Y.set(-1,0,0,0)}}}function n(){let F=!1,P=!1,G=null,Y=null,rt=null;return{setReversed:function(nt){if(P!==nt){let ht=t.get("EXT_clip_control");nt?ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.ZERO_TO_ONE_EXT):ht.clipControlEXT(ht.LOWER_LEFT_EXT,ht.NEGATIVE_ONE_TO_ONE_EXT),P=nt;let J=rt;rt=null,this.setClear(J)}},getReversed:function(){return P},setTest:function(nt){nt?lt(i.DEPTH_TEST):Ct(i.DEPTH_TEST)},setMask:function(nt){G!==nt&&!F&&(i.depthMask(nt),G=nt)},setFunc:function(nt){if(P&&(nt=id[nt]),Y!==nt){switch(nt){case Xo:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Yo:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Zo:i.depthFunc(i.EQUAL);break;case $o:i.depthFunc(i.GEQUAL);break;case Jo:i.depthFunc(i.GREATER);break;case Ko:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=nt}},setLocked:function(nt){F=nt},setClear:function(nt){rt!==nt&&(rt=nt,P&&(nt=1-nt),i.clearDepth(nt))},reset:function(){F=!1,G=null,Y=null,rt=null,P=!1}}}function s(){let F=!1,P=null,G=null,Y=null,rt=null,nt=null,ht=null,J=null,Pt=null;return{setTest:function(it){F||(it?lt(i.STENCIL_TEST):Ct(i.STENCIL_TEST))},setMask:function(it){P!==it&&!F&&(i.stencilMask(it),P=it)},setFunc:function(it,dt,kt){(G!==it||Y!==dt||rt!==kt)&&(i.stencilFunc(it,dt,kt),G=it,Y=dt,rt=kt)},setOp:function(it,dt,kt){(nt!==it||ht!==dt||J!==kt)&&(i.stencilOp(it,dt,kt),nt=it,ht=dt,J=kt)},setLocked:function(it){F=it},setClear:function(it){Pt!==it&&(i.clearStencil(it),Pt=it)},reset:function(){F=!1,P=null,G=null,Y=null,rt=null,nt=null,ht=null,J=null,Pt=null}}}let r=new e,a=new n,l=new s,o={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],_=null,m=!1,x=null,M=null,y=null,v=null,E=null,b=null,g=null,S=new Yt(0,0,0),I=0,T=!1,C=null,D=null,w=null,N=null,U=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(X)[1]),B=$>=1):X.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),B=$>=2);let tt=null,ut={},ot=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),K=new Se().fromArray(ot),_t=new Se().fromArray(Wt);function St(F,P,G,Y){let rt=new Uint8Array(4),nt=i.createTexture();i.bindTexture(F,nt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ht=0;ht<G;ht++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(P,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,rt):i.texImage2D(P+ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,rt);return nt}let zt={};zt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ar),vt(!1),Kt(Th),lt(i.CULL_FACE),ft(Ks);function lt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ct(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function ve(F,P){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===P&&u[i.READ_FRAMEBUFFER]===P?!1:(i.bindFramebuffer(i.FRAMEBUFFER,P),u[i.DRAW_FRAMEBUFFER]=P,u[i.READ_FRAMEBUFFER]=P,!0):u[F]===P?!1:(i.bindFramebuffer(F,P),u[F]=P,!0)}function Ft(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function ee(F,P){let G=p,Y=!1;if(F){G=d.get(P),G===void 0&&(G=[],d.set(P,G));let rt=F.textures;if(G.length!==rt.length||G[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,ht=rt.length;nt<ht;nt++)G[nt]=i.COLOR_ATTACHMENT0+nt;G.length=rt.length,Y=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,Y=!0);Y&&i.drawBuffers(G)}function ue(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let st={[Qs]:i.FUNC_ADD,[Tf]:i.FUNC_SUBTRACT,[Af]:i.FUNC_REVERSE_SUBTRACT};st[Rf]=i.MIN,st[Cf]=i.MAX;let mt={[If]:i.ZERO,[Oa]:i.ONE,[Pf]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[Of]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Df]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[Ih]:i.ONE_MINUS_SRC_ALPHA,[Ff]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[Hf]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(F,P,G,Y,rt,nt,ht,J,Pt,it){if(F===Ks){m===!0&&(Ct(i.BLEND),m=!1);return}if(m===!1&&(lt(i.BLEND),m=!0),F!==Al){if(F!==x||it!==T){if((M!==Qs||E!==Qs)&&(i.blendEquation(i.FUNC_ADD),M=Qs,E=Qs),it)switch(F){case Br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xt("WebGLState: Invalid blending: ",F);break}else switch(F){case Br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case js:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",F);break}y=null,v=null,b=null,g=null,S.set(0,0,0),I=0,x=F,T=it}return}rt=rt||P,nt=nt||G,ht=ht||Y,(P!==M||rt!==E)&&(i.blendEquationSeparate(st[P],st[rt]),M=P,E=rt),(G!==y||Y!==v||nt!==b||ht!==g)&&(i.blendFuncSeparate(mt[G],mt[Y],mt[nt],mt[ht]),y=G,v=Y,b=nt,g=ht),(J.equals(S)===!1||Pt!==I)&&(i.blendColor(J.r,J.g,J.b,Pt),S.copy(J),I=Pt),x=F,T=!1}function Rt(F,P){F.side===Fe?Ct(i.CULL_FACE):lt(i.CULL_FACE);let G=F.side===_n;P&&(G=!G),vt(G),F.blending===Br&&F.transparent===!1?ft(Ks):ft(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Y=F.stencilWrite;l.setTest(Y),Y&&(l.setMask(F.stencilWriteMask),l.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),l.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Qt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ct(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(F){C!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),C=F)}function Kt(F){F!==Sf?(lt(i.CULL_FACE),F!==D&&(F===Th?i.cullFace(i.BACK):F===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ct(i.CULL_FACE),D=F}function Ot(F){F!==w&&(B&&i.lineWidth(F),w=F)}function Qt(F,P,G){F?(lt(i.POLYGON_OFFSET_FILL),(N!==P||U!==G)&&(N=P,U=G,a.getReversed()&&(P=-P,G=-G),i.polygonOffset(P,G))):Ct(i.POLYGON_OFFSET_FILL)}function Dt(F){F?lt(i.SCISSOR_TEST):Ct(i.SCISSOR_TEST)}function ae(F){F===void 0&&(F=i.TEXTURE0+z-1),tt!==F&&(i.activeTexture(F),tt=F)}function k(F,P,G){G===void 0&&(tt===null?G=i.TEXTURE0+z-1:G=tt);let Y=ut[G];Y===void 0&&(Y={type:void 0,texture:void 0},ut[G]=Y),(Y.type!==F||Y.texture!==P)&&(tt!==G&&(i.activeTexture(G),tt=G),i.bindTexture(F,P||zt[F]),Y.type=F,Y.texture=P)}function Ye(){let F=ut[tt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function le(){try{i.compressedTexImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function ct(){try{i.texSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function qe(){try{i.texSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function Vt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function L(){try{i.texStorage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function A(){try{i.texStorage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function V(){try{i.texImage2D(...arguments)}catch(F){Xt("WebGLState:",F)}}function at(){try{i.texImage3D(...arguments)}catch(F){Xt("WebGLState:",F)}}function et(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function gt(F,P){f[F]!==P&&(i.pixelStorei(F,P),f[F]=P)}function yt(F){K.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function j(F){_t.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),_t.copy(F))}function Q(F,P){let G=c.get(P);G===void 0&&(G=new WeakMap,c.set(P,G));let Y=G.get(F);Y===void 0&&(Y=i.getUniformBlockIndex(P,F.name),i.uniformBlockBinding(P,Y,Y),G.set(F,Y))}function xt(F,P,G){let rt=c.get(P).get(F);o[rt]!==G&&(i.bindBufferBase(i.UNIFORM_BUFFER,rt,G),o[rt]=G)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},tt=null,ut={},u={},o={},d=new WeakMap,p=[],_=null,m=!1,x=null,M=null,y=null,v=null,E=null,b=null,g=null,S=new Yt(0,0,0),I=0,T=!1,C=null,D=null,w=null,N=null,U=null,K.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:lt,disable:Ct,bindFramebuffer:ve,getBoundFramebuffer:Ft,drawBuffers:ee,useProgram:ue,setBlending:ft,setMaterial:Rt,setFlipSided:vt,setCullFace:Kt,setLineWidth:Ot,setPolygonOffset:Qt,setScissorTest:Dt,activeTexture:ae,bindTexture:k,unbindTexture:Ye,compressedTexImage2D:le,compressedTexImage3D:Le,texImage2D:V,texImage3D:at,pixelStorei:gt,getParameter:et,updateUBOMapping:Q,uniformBlockBinding:xt,texStorage2D:L,texStorage3D:A,texSubImage2D:ct,texSubImage3D:qe,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Vt,scissor:yt,viewport:j,reset:It}}function jv(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,_=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,A){return m?new OffscreenCanvas(L,A):ma("canvas")}function M(L,A,V){let at=1,et=Vt(L);if((et.width>V||et.height>V)&&(at=V/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let gt=Math.floor(at*et.width),yt=Math.floor(at*et.height);u===void 0&&(u=x(gt,yt));let j=A?x(gt,yt):u;return j.width=gt,j.height=yt,j.getContext("2d").drawImage(L,0,0,gt,yt),qt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+gt+"x"+yt+")."),j}else return"data"in L&&qt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),L;return L}function y(L){return L.type===sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function v(L){i.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,A,V,at,et,gt=!1){if(L!==null){if(i[L]!==void 0)return i[L];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let yt;at&&(yt=t.get("EXT_texture_norm16"),yt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=A;if(A===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&yt&&(j=yt.R16_EXT),V===i.SHORT&&yt&&(j=yt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),A===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&yt&&(j=yt.RG16_EXT),V===i.SHORT&&yt&&(j=yt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),A===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),A===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),A===i.RGB&&(V===i.UNSIGNED_SHORT&&yt&&(j=yt.RGB16_EXT),V===i.SHORT&&yt&&(j=yt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),A===i.RGBA){let Q=gt?pa:be.getTransfer(et);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=Q===Ie?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&yt&&(j=yt.RGBA16_EXT),V===i.SHORT&&yt&&(j=yt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function g(L,A){let V;return L?A===null||A===Zn||A===tr?V=i.DEPTH24_STENCIL8:A===sn?V=i.DEPTH32F_STENCIL8:A===zr&&(V=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zn||A===tr?V=i.DEPTH_COMPONENT24:A===sn?V=i.DEPTH_COMPONENT32F:A===zr&&(V=i.DEPTH_COMPONENT16),V}function S(L,A){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==$e&&L.minFilter!==xn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function I(L){let A=new WeakRef(L);n.get(L).__ref=A,p.add(A),_.register(L,A,A)}function T(L){let A=n.get(L).__ref;A!==void 0&&(p.delete(A),_.unregister(A))}function C(L){w(L.target)}function D(L){N(L.target)}function w(L){L.removeEventListener("dispose",C),T(L),z(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function N(L){L.removeEventListener("dispose",D),T(L),$(L)}function U(){for(let L of p){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):w(A))}p.clear(),f.clear()}function z(L){let A=n.get(L);if(A.__webglInit===void 0)return;let V=L.source,at=d.get(V);if(at){let et=at[A.__cacheKey];et.usedTimes--,et.usedTimes===0&&B(L),Object.keys(at).length===0&&d.delete(V)}n.remove(L)}function B(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let V=L.source,at=d.get(V);delete at[A.__cacheKey],a.memory.textures--}function $(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&w(V),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(A.__webglFramebuffer[et]))for(let gt=0;gt<A.__webglFramebuffer[et].length;gt++)i.deleteFramebuffer(A.__webglFramebuffer[et][gt]);else i.deleteFramebuffer(A.__webglFramebuffer[et]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[et])}else{if(Array.isArray(A.__webglFramebuffer))for(let et=0;et<A.__webglFramebuffer.length;et++)i.deleteFramebuffer(A.__webglFramebuffer[et]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let et=0;et<A.__webglColorRenderbuffer.length;et++)A.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[et]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let at=L.textures;for(let et=0,gt=at.length;et<gt;et++){let yt=n.get(at[et]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(at[et])}n.remove(L)}let X=0;function tt(){X=0}function ut(){return X}function ot(L){X=L}function Wt(){let L=X;return L>=s.maxTextures&&qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,L}function K(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function _t(L,A){let V=n.get(L);if(L.isVideoTexture&&qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let at=L.image;if(at===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(V,L,A);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+A)}function St(L,A){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ft(V,L,A);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+A)}function zt(L,A){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ft(V,L,A);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+A)}function lt(L,A){let V=n.get(L);if(L.version>0&&V.__version!==L.version){Rt(V,L,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+A)}let Ct={[vs]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[jo]:i.MIRRORED_REPEAT},ve={[$e]:i.NEAREST,[Rl]:i.NEAREST_MIPMAP_NEAREST,[kh]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Wf]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Ft={[Zf]:i.NEVER,[$h]:i.ALWAYS,[$f]:i.LESS,[Yh]:i.LEQUAL,[Jf]:i.EQUAL,[Zh]:i.GEQUAL,[Kf]:i.GREATER,[jf]:i.NOTEQUAL};function ee(L,A){let V=A.magFilter,at=A.minFilter;if(A.type===sn&&A.format!==Di&&A.format!==Oi&&t.has("OES_texture_float_linear")===!1&&((V!==$e||at!==$e&&at!==Rl)&&ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=$e,at=at!==$e&&at!==xn&&A.mipmaps.length>0?Rl:$e),i.texParameteri(L,i.TEXTURE_WRAP_S,Ct[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ct[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ct[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ve[V]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ve[at]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Ft[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$e||A.minFilter!==kh&&A.minFilter!==Ei||A.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ue(L,A){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",C),I(A));let at=A.source,et=d.get(at);et===void 0&&(et={},d.set(at,et));let gt=K(A);if(gt!==L.__cacheKey){et[gt]===void 0&&(et[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),et[gt].usedTimes++;let yt=et[L.__cacheKey];yt!==void 0&&(et[L.__cacheKey].usedTimes--,yt.usedTimes===0&&B(A)),L.__cacheKey=gt,L.__webglTexture=et[gt].texture}return V}function st(L,A,V){return Math.floor(Math.floor(L/V)/A)}function mt(L,A,V,at){let gt=L.updateRanges;if(gt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,V,at,A.data);else{gt.sort((It,F)=>It.start-F.start);let yt=0;for(let It=1;It<gt.length;It++){let F=gt[yt],P=gt[It],G=F.start+F.count,Y=st(P.start,A.width,4),rt=st(F.start,A.width,4);P.start<=G+1&&Y===rt&&st(P.start+P.count-1,A.width,4)===Y?F.count=Math.max(F.count,P.start+P.count-F.start):(++yt,gt[yt]=P)}gt.length=yt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let It=0,F=gt.length;It<F;It++){let P=gt[It],G=Math.floor(P.start/4),Y=Math.ceil(P.count/4),rt=G%A.width,nt=Math.floor(G/A.width),ht=Y,J=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(i.TEXTURE_2D,0,rt,nt,ht,J,V,at,A.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function ft(L,A,V){let at=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(at=i.TEXTURE_3D);let et=ue(L,A),gt=A.source;e.bindTexture(at,L.__webglTexture,i.TEXTURE0+V);let yt=n.get(gt);if(gt.version!==yt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let J=be.getPrimaries(be.workingColorSpace),Pt=A.colorSpace===ns?null:be.getPrimaries(A.colorSpace),it=A.colorSpace===ns||J===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let Q=M(A.image,!1,s.maxTextureSize);Q=Gt(A,Q);let xt=r.convert(A.format,A.colorSpace),It=r.convert(A.type),F=b(A.internalFormat,xt,It,A.normalized,A.colorSpace,A.isVideoTexture);ee(at,A);let P,G=A.mipmaps,Y=A.isVideoTexture!==!0,rt=yt.__version===void 0||et===!0,nt=gt.dataReady,ht=S(A,Q);if(A.isDepthTexture)F=g(A.format===Oi,A.type),rt&&(Y?e.texStorage2D(i.TEXTURE_2D,1,F,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,F,Q.width,Q.height,0,xt,It,null));else if(A.isDataTexture)if(G.length>0){Y&&rt&&e.texStorage2D(i.TEXTURE_2D,ht,F,G[0].width,G[0].height);for(let J=0,Pt=G.length;J<Pt;J++)P=G[J],Y?nt&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,P.width,P.height,xt,It,P.data):e.texImage2D(i.TEXTURE_2D,J,F,P.width,P.height,0,xt,It,P.data);A.generateMipmaps=!1}else Y?(rt&&e.texStorage2D(i.TEXTURE_2D,ht,F,Q.width,Q.height),nt&&mt(A,Q,xt,It)):e.texImage2D(i.TEXTURE_2D,0,F,Q.width,Q.height,0,xt,It,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Y&&rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,F,G[0].width,G[0].height,Q.depth);for(let J=0,Pt=G.length;J<Pt;J++)if(P=G[J],A.format!==pn)if(xt!==null)if(Y){if(nt)if(A.layerUpdates.size>0){let it=iu(P.width,P.height,A.format,A.type);for(let dt of A.layerUpdates){let kt=P.data.subarray(dt*it/P.data.BYTES_PER_ELEMENT,(dt+1)*it/P.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,dt,P.width,P.height,1,xt,kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,P.width,P.height,Q.depth,xt,P.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,F,P.width,P.height,Q.depth,0,P.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,P.width,P.height,Q.depth,xt,It,P.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,F,P.width,P.height,Q.depth,0,xt,It,P.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Y&&rt&&e.texStorage2D(i.TEXTURE_2D,ht,F,G[0].width,G[0].height);for(let J=0,Pt=G.length;J<Pt;J++)P=G[J],A.format!==pn?xt!==null?Y?nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,P.width,P.height,xt,P.data):e.compressedTexImage2D(i.TEXTURE_2D,J,F,P.width,P.height,0,P.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?nt&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,P.width,P.height,xt,It,P.data):e.texImage2D(i.TEXTURE_2D,J,F,P.width,P.height,0,xt,It,P.data)}else if(A.isDataArrayTexture)if(Y){if(rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,F,Q.width,Q.height,Q.depth),nt)if(A.layerUpdates.size>0){let J=iu(Q.width,Q.height,A.format,A.type);for(let Pt of A.layerUpdates){let it=Q.data.subarray(Pt*J/Q.data.BYTES_PER_ELEMENT,(Pt+1)*J/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,Q.width,Q.height,1,xt,It,it)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,xt,It,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,Q.width,Q.height,Q.depth,0,xt,It,Q.data);else if(A.isData3DTexture)Y?(rt&&e.texStorage3D(i.TEXTURE_3D,ht,F,Q.width,Q.height,Q.depth),nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,xt,It,Q.data)):e.texImage3D(i.TEXTURE_3D,0,F,Q.width,Q.height,Q.depth,0,xt,It,Q.data);else if(A.isFramebufferTexture){if(rt)if(Y)e.texStorage2D(i.TEXTURE_2D,ht,F,Q.width,Q.height);else{let J=Q.width,Pt=Q.height;for(let it=0;it<ht;it++)e.texImage2D(i.TEXTURE_2D,it,F,J,Pt,0,xt,It,null),J>>=1,Pt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let J=i.canvas;if(J.getAttribute("content")!=="drawable"&&J.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==J){J.appendChild(Q),f.add(A),J.onpaint=kt=>{let Oe=kt.changedElements;for(let Mn of f)Oe.includes(Mn.image)&&(Mn.needsUpdate=!0)},J.requestPaint();return}let Pt;try{Pt=J.getElementImageDefaultSize(Q)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;J.requestPaint();return}let it=Math.ceil(Pt.width),dt=Math.ceil(Pt.height);if(it===0||dt===0)return;(rt||L.__width!==it||L.__height!==dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,it,dt,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=it,L.__height=dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:it,height:dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(G.length>0){if(Y&&rt){let J=Vt(G[0]);e.texStorage2D(i.TEXTURE_2D,ht,F,J.width,J.height)}for(let J=0,Pt=G.length;J<Pt;J++)P=G[J],Y?nt&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,xt,It,P):e.texImage2D(i.TEXTURE_2D,J,F,xt,It,P);A.generateMipmaps=!1}else if(Y){if(rt){let J=Vt(Q);e.texStorage2D(i.TEXTURE_2D,ht,F,J.width,J.height)}nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,It,Q)}else e.texImage2D(i.TEXTURE_2D,0,F,xt,It,Q);y(A)&&A.mipmapsAutoUpdate===!0&&v(at),yt.__version=gt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Rt(L,A,V){if(A.image.length!==6)return;let at=ue(L,A),et=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);let gt=n.get(et);if(et.version!==gt.__version||at===!0){e.activeTexture(i.TEXTURE0+V);let yt=be.getPrimaries(be.workingColorSpace),j=A.colorSpace===ns?null:be.getPrimaries(A.colorSpace),Q=A.colorSpace===ns||yt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let xt=A.isCompressedTexture||A.image[0].isCompressedTexture,It=A.image[0]&&A.image[0].isDataTexture,F=[];for(let dt=0;dt<6;dt++)!xt&&!It?F[dt]=M(A.image[dt],!0,s.maxCubemapSize):F[dt]=It?A.image[dt].image:A.image[dt],F[dt]=Gt(A,F[dt]);let P=F[0],G=r.convert(A.format,A.colorSpace),Y=r.convert(A.type),rt=b(A.internalFormat,G,Y,A.normalized,A.colorSpace),nt=A.isVideoTexture!==!0,ht=gt.__version===void 0||at===!0,J=et.dataReady,Pt=S(A,P);ee(i.TEXTURE_CUBE_MAP,A);let it;if(A.isDepthTexture){if(rt=g(A.format===Oi,A.type),ht)if(nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,rt,P.width,P.height);else for(let dt=0;dt<6;dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,P.width,P.height,0,G,Y,null)}else if(xt){nt&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,rt,P.width,P.height);for(let dt=0;dt<6;dt++){it=F[dt].mipmaps;for(let kt=0;kt<it.length;kt++){let Oe=it[kt];A.format!==pn?G!==null?nt?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,0,0,Oe.width,Oe.height,G,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,rt,Oe.width,Oe.height,0,Oe.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,0,0,Oe.width,Oe.height,G,Y,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt,rt,Oe.width,Oe.height,0,G,Y,Oe.data)}}}else{if(it=A.mipmaps,nt&&ht){it.length>0&&Pt++;let dt=Vt(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,rt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(It){nt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,F[dt].width,F[dt].height,G,Y,F[dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,F[dt].width,F[dt].height,0,G,Y,F[dt].data);for(let kt=0;kt<it.length;kt++){let Mn=it[kt].image[dt].image;nt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,0,0,Mn.width,Mn.height,G,Y,Mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,rt,Mn.width,Mn.height,0,G,Y,Mn.data)}}else{nt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,G,Y,F[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,rt,G,Y,F[dt]);for(let kt=0;kt<it.length;kt++){let Oe=it[kt];nt?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,0,0,G,Y,Oe.image[dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,kt+1,rt,G,Y,Oe.image[dt])}}}y(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),gt.__version=et.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function vt(L,A,V,at,et,gt){let yt=r.convert(V.format,V.colorSpace),j=r.convert(V.type),Q=b(V.internalFormat,yt,j,V.normalized,V.colorSpace),xt=n.get(A),It=n.get(V);if(It.__renderTarget=A,!xt.__hasExternalTextures){let F=Math.max(1,A.width>>gt),P=Math.max(1,A.height>>gt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,gt,Q,F,P,A.depth,0,yt,j,null):e.texImage2D(et,gt,Q,F,P,0,yt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ct(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,et,It.__webglTexture,0,Le(A)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,et,It.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(L,A,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let at=A.depthTexture,et=at&&at.isDepthTexture?at.type:null,gt=g(A.stencilBuffer,et),yt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ct(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(A),gt,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(A),gt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,gt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,L)}else{let at=A.textures;for(let et=0;et<at.length;et++){let gt=at[et],yt=r.convert(gt.format,gt.colorSpace),j=r.convert(gt.type),Q=b(gt.internalFormat,yt,j,gt.normalized,gt.colorSpace);ct(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(A),Q,A.width,A.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(A),Q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Q,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(L,A,V){let at=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(A.depthTexture);et.__renderTarget=A;let gt=at?A.depthTexture.image[0]:A.depthTexture.image;(!et.__webglTexture||gt.width!==A.width||gt.height!==A.height)&&(gt.width=A.width,gt.height=A.height,A.depthTexture.needsUpdate=!0),at?lt(A.depthTexture,0):_t(A.depthTexture,0);let yt=et.__webglTexture,j=Le(A),Q=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,xt=A.depthTexture.format===Oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Di)ct(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,Q,yt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xt,Q,yt,0);else if(A.depthTexture.format===Oi)ct(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,Q,yt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xt,Q,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(L){let A=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let at=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),at){let et=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),A.__depthDisposeCallback=et}A.__boundDepthTexture=at}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(V)for(let at=0;at<6;at++)Ot(A.__webglFramebuffer[at],L,at);else L.texture.mipmaps.length>0?Ot(A.__webglFramebuffer[0],L,0):Ot(A.__webglFramebuffer,L,0);else if(V){A.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[at]),A.__webglDepthbuffer[at]===void 0)A.__webglDepthbuffer[at]=i.createRenderbuffer(),Kt(A.__webglDepthbuffer[at],L,!1);else{let et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,gt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Kt(A.__webglDepthbuffer,L,!1);else{let et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(L,A,V){let at=n.get(L);A!==void 0&&vt(at.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Qt(L)}function ae(L){let A=L.texture,V=n.get(L),at=n.get(A);L.addEventListener("dispose",D),I(L);let et=L.textures,gt=L.isWebGLCubeRenderTarget===!0,yt=et.length>1;if(yt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=A.version,a.memory.textures++),gt){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let Q=0;Q<A.mipmaps.length;Q++)V.__webglFramebuffer[j][Q]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(A.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(yt)for(let j=0,Q=et.length;j<Q;j++){let xt=n.get(et[j]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&ct(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let Q=et[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let xt=r.convert(Q.format,Q.colorSpace),It=r.convert(Q.type),F=b(Q.internalFormat,xt,It,Q.normalized,Q.colorSpace,L.isXRRenderTarget===!0),P=Le(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,P,F,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),ee(i.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)vt(V.__webglFramebuffer[j][Q],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else vt(V.__webglFramebuffer[j],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);y(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let j=0,Q=et.length;j<Q;j++){let xt=et[j],It=n.get(xt),F=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,It.__webglTexture),ee(F,xt),vt(V.__webglFramebuffer,L,xt,i.COLOR_ATTACHMENT0+j,F,0),y(xt)&&v(F)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(j=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,at.__webglTexture),ee(j,A),A.mipmaps.length>0)for(let Q=0;Q<A.mipmaps.length;Q++)vt(V.__webglFramebuffer[Q],L,A,i.COLOR_ATTACHMENT0,j,Q);else vt(V.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,j,0);y(A)?v(j):A.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Qt(L)}function k(L){let A=L.textures;for(let V=0,at=A.length;V<at;V++){let et=A[V];if(y(et)&&et.mipmapsAutoUpdate===!0){let gt=E(L),yt=n.get(et).__webglTexture;e.bindTexture(gt,yt),v(gt),e.unbindTexture()}}}let Ye=[];function le(L){if(L.samples>0){if(ct(L)===!1){let A=L.textures,V=L.width,at=L.height,et=i.COLOR_BUFFER_BIT,gt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(L),j=A.length>1;if(j)for(let xt=0;xt<A.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<A.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let It=n.get(A[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,V,at,0,0,V,at,et,i.NEAREST),o===!0&&(Ye.length=0,Ye.push(i.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ye.push(gt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ye))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let xt=0;xt<A.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let It=n.get(A[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&o){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Le(L){return Math.min(s.maxSamples,L.samples)}function ct(L){let A=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qe(L){let A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function Gt(L,A){let V=L.colorSpace,at=L.format,et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Gs&&V!==ns&&(be.getTransfer(V)===Ie?(at!==pn||et!==zn)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",V)),A}function Vt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=tt,this.getTextureUnits=ut,this.setTextureUnits=ot,this.setTexture2D=_t,this.setTexture2DArray=St,this.setTexture3D=zt,this.setTextureCube=lt,this.rebindTextures=Dt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ct,this.dispose=U}function Qv(i,t){function e(n,s=ns){let r,a=be.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===Xh)return i.ALPHA;if(n===qh)return i.RGB;if(n===pn)return i.RGBA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Oi)return i.DEPTH_STENCIL;if(n===Ll)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===Rs)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===ka||n===Ha||n===Ga||n===Va)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Ol||n===Bl||n===zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Wa||n===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Hl)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Wa)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ac||n===oc||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ac)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===hc||n===Xa||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,du=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ea(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qe({vertexShader:t1,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends Ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new du,x={},M=e.getContextAttributes(),y=null,v=null,E=[],b=[],g=new pt,S=null,I=null,T=new Tn;T.viewport=new Se;let C=new Tn;C.viewport=new Se;let D=[T,C],w=new Tl,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let _t=E[K];return _t===void 0&&(_t=new Pr,E[K]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(K){let _t=E[K];return _t===void 0&&(_t=new Pr,E[K]=_t),_t.getGripSpace()},this.getHand=function(K){let _t=E[K];return _t===void 0&&(_t=new Pr,E[K]=_t),_t.getHandSpace()};function z(K){let _t=b.indexOf(K.inputSource);if(_t===-1)return;let St=E[_t];St!==void 0&&(St.update(K.inputSource,K.frame,c||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let K=0;K<E.length;K++){let _t=b[K];_t!==null&&(b[K]=null,E[K].disconnect(_t))}N=null,U=null,m.reset();for(let K in x)delete x[K];if(t.setRenderTarget(y),d=null,u=null,f=null,s=null,v=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,zt=null,lt=null;M.depth&&(lt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=M.stencil?Oi:Di,zt=M.stencil?tr:Zn);let Ct={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ct),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new tn(u.textureWidth,u.textureHeight,{format:pn,type:zn,depthTexture:new yi(u.textureWidth,u.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new tn(d.framebufferWidth,d.framebufferHeight,{format:pn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(K){for(let _t=0;_t<K.removed.length;_t++){let St=K.removed[_t],zt=b.indexOf(St);zt>=0&&(b[zt]=null,E[zt].disconnect(St))}for(let _t=0;_t<K.added.length;_t++){let St=K.added[_t],zt=b.indexOf(St);if(zt===-1){for(let Ct=0;Ct<E.length;Ct++)if(Ct>=b.length){b.push(St),zt=Ct;break}else if(b[Ct]===null){b[Ct]=St,zt=Ct;break}if(zt===-1)break}let lt=E[zt];lt&&lt.connect(St)}}function X(K,_t){_t===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(_t.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let _t=K.near,St=K.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(St=m.depthFar)),w.near=C.near=T.near=_t,w.far=C.far=T.far=St,(N!==w.near||U!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,U=w.far),w.layers.mask=K.layers.mask|6,T.layers.mask=w.layers.mask&-5,C.layers.mask=w.layers.mask&-3;let zt=K.parent,lt=w.cameras;X(w,zt);for(let Ct=0;Ct<lt.length;Ct++)X(lt[Ct],zt);w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),tt(K,w,zt)};function tt(K,_t,St){St===null?K.matrix.copy(_t.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(_t.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(_t.projectionMatrix),K.projectionMatrixInverse.copy(_t.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=tl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(K){o=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(w)},this.getCameraTexture=function(K){return x[K]};let ut=null;function ot(K,_t){if(h=_t.getViewerPose(c||a),p=_t,h!==null){let St=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let zt=!1;St.length!==w.cameras.length&&(w.cameras.length=0,zt=!0);for(let Ft=0;Ft<St.length;Ft++){let ee=St[Ft],ue=null;if(d!==null)ue=d.getViewport(ee);else{let mt=f.getViewSubImage(u,ee);ue=mt.viewport,Ft===0&&(t.setRenderTargetTextures(v,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(v))}let st=D[Ft];st===void 0&&(st=new Tn,st.layers.enable(Ft),st.viewport=new Se,D[Ft]=st),st.matrix.fromArray(ee.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ee.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ue.x,ue.y,ue.width,ue.height),Ft===0&&(w.matrix.copy(st.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),zt===!0&&w.cameras.push(st)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Ft=f.getDepthInformation(St[0]);Ft&&Ft.isValid&&Ft.texture&&m.init(Ft,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Ft=0;Ft<St.length;Ft++){let ee=St[Ft].camera;if(ee){let ue=x[ee];ue||(ue=new Ea,x[ee]=ue);let st=f.getCameraImage(ee);ue.sourceTexture=st}}}}for(let St=0;St<E.length;St++){let zt=b[St],lt=E[St];zt!==null&&lt!==void 0&&lt.update(zt,_t,c||a)}ut&&ut(K,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let Wt=new Dd;Wt.setAnimationLoop(ot),this.setAnimationLoop=function(K){ut=K},this.dispose=function(){}}},n1=new re,Vd=new te;Vd.set(-1,0,0,0,1,0,0,0,1);function i1(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,tu(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,y,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&d(m,x,v)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(a(m,x),x.isLineDashedMaterial&&l(m,x)):x.isPointsMaterial?o(m,x,M,y):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===_n&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===_n&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),y=M.envMap,v=M.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(n1.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function a(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function l(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function o(m,x,M,y){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=y*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===_n&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s1(i,t,e,n){let s={},r={};function a(M,y){let v=y.program;n.uniformBlockBinding(M,v,s[M.id])}function l(M,y){let v=s[M.id];v===void 0&&(p(M),v=o(M),s[M.id]=v,M.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(M,E);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function o(M){let y=i.createBuffer(),v=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(M){let y=s[M.id],v=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,g=v.length;b<g;b++){let S=v[b];if(Array.isArray(S))for(let I=0,T=S.length;I<T;I++)h(S[I],b,I,E);else h(S,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,y,v,E){if(u(M,y,v,E)===!0){let b=M.__offset,g=M.value;if(Array.isArray(g)){let S=0;for(let I=0;I<g.length;I++){let T=g[I],C=_(T,!0);f(T,M.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function f(M,y,v){typeof M=="number"||typeof M=="boolean"?y[v]=M:M.isMatrix3?(y[v]=M.elements[0],y[v+1]=M.elements[1],y[v+2]=M.elements[2],y[v+3]=0,y[v+4]=M.elements[3],y[v+5]=M.elements[4],y[v+6]=M.elements[5],y[v+7]=0,y[v+8]=M.elements[6],y[v+9]=M.elements[7],y[v+10]=M.elements[8],y[v+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-v),v):M.toArray(y,v)}function u(M,y,v,E){let b=M.value,g=y+"_"+v;if(Array.isArray(b)){E[g]===void 0&&(E[g]=[]);let S=E[g],I=!1;for(let T=0;T<b.length;T++)d(b[T],S,T)===!0&&(I=!0);return I}return d(b,E,g)}function d(M,y,v){if(y[v]===void 0)return typeof M=="number"||typeof M=="boolean"?y[v]=M:ArrayBuffer.isView(M)?y[v]=M.slice():y[v]=M.clone(),!0;{let E=y[v];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return y[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function p(M){let y=M.uniforms,v=0,E=16;for(let g=0,S=y.length;g<S;g++){let I=Array.isArray(y[g])?y[g]:[y[g]];for(let T=0,C=I.length;T<C;T++){let D=I[T],w=Array.isArray(D.value)?D.value:[D.value],N=Array.isArray(y[g])||Array.isArray(D.value),U=v;for(let B=0,$=w.length;B<$;B++){let X=w[B],tt=_(X,N),ut=v%E,ot=ut%tt.boundary,Wt=ut+ot;v+=ot,Wt!==0&&E-Wt<tt.storage&&(v+=E-Wt),B===0&&(U=v),v+=tt.storage}let z=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new z((v-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}let b=v%E;return b>0&&(v+=E-b),M.__size=v,M.__cache={},this}function _(M,y){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(M){let y=M.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function x(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:x}}var r1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bi=null;function a1(){return Bi===null&&(Bi=new ii(r1,16,16,Rs,on),Bi.name="DFG_LUT",Bi.minFilter=xn,Bi.magFilter=xn,Bi.wrapS=Li,Bi.wrapT=Li,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}var _c=class{constructor(t={}){let{canvas:e=td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=zn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,m=new Set([Ul,Nl,Dl]),x=new Set([zn,Zn,zr,tr,Il,Pl]),M=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,g=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,D=null,w=null,N=null,U=null;this._outputColorSpace=Ln;let z=0,B=0,$=null,X=-1,tt=null,ut=new Se,ot=new Se,Wt=null,K=new Yt(0),_t=0,St=e.width,zt=e.height,lt=1,Ct=null,ve=null,Ft=new Se(0,0,St,zt),ee=new Se(0,0,St,zt),ue=!1,st=new vi,mt=new sl,ft=!1,Rt=!1,vt=new re,Kt=new O,Ot=new Se,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function ae(){return $===null?lt:1}let k=n;function Ye(R,H){return e.getContext(R,H)}let le,Le,ct,qe,Gt,Vt,L,A,V,at,et,gt,yt,j,Q,xt,It,F,P,G,Y,rt,nt;try{let R={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",it,!1),e.addEventListener("webglcontextcreationerror",dt,!1),k===null){let H="webgl2";if(k=Ye(H,R),k===null)throw Ye(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(R){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Xt("WebGLRenderer: "+R.message),R}function ht(){le=new x_(k),le.init(),Y=new Qv(k,le),Le=new a_(k,le,t,Y),ct=new Kv(k,le),Le.reversedDepthBuffer&&u&&ct.buffers.depth.setReversed(!0),w=k.createFramebuffer(),N=k.createFramebuffer(),U=k.createFramebuffer(),qe=new y_(k),Gt=new Ov,Vt=new jv(k,le,ct,Gt,Le,Y,qe),L=new g_(T),A=new v0(k),rt=new s_(k,A),V=new __(k,A,qe,rt),at=new b_(k,V,A,rt,qe),F=new M_(k,Le,Vt),Q=new o_(Gt),et=new Fv(T,L,le,Le,rt,Q),gt=new i1(T,Gt),yt=new zv,j=new Xv(le),It=new i_(T,L,ct,at,p,o),xt=new Jv(T,at,Le),nt=new s1(k,qe,Le,ct),P=new r_(k,le,qe),G=new v_(k,le,qe),qe.programs=et.programs,T.capabilities=Le,T.extensions=le,T.properties=Gt,T.renderLists=yt,T.shadowMap=xt,T.state=ct,T.info=qe}_!==zn&&(I=new E_(_,e.width,e.height,l,s,r));let J=new pu(T,k);this.xr=J,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=le.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=le.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(R){R===void 0||R===lt||(lt=R,this.setSize(St,zt,!1))},this.getSize=function(R){return R.set(St,zt)},this.setSize=function(R,H,Z=!0){if(J.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=R,zt=H,e.width=Math.floor(R*lt),e.height=Math.floor(H*lt),Z===!0&&(e.style.width=R+"px",e.style.height=H+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(St*lt,zt*lt).floor()},this.setDrawingBufferSize=function(R,H,Z){St=R,zt=H,lt=Z,e.width=Math.floor(R*Z),e.height=Math.floor(H*Z),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(_===zn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ut)},this.getViewport=function(R){return R.copy(Ft)},this.setViewport=function(R,H,Z,W){R.isVector4?Ft.set(R.x,R.y,R.z,R.w):Ft.set(R,H,Z,W),ct.viewport(ut.copy(Ft).multiplyScalar(ae()).round())},this.getScissor=function(R){return R.copy(ee)},this.setScissor=function(R,H,Z,W){R.isVector4?ee.set(R.x,R.y,R.z,R.w):ee.set(R,H,Z,W),ct.scissor(ot.copy(ee).multiplyScalar(ae()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(R){ct.setScissorTest(ue=R)},this.setOpaqueSort=function(R){Ct=R},this.setTransparentSort=function(R){ve=R},this.getClearColor=function(R){return R.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,Z=!0){let W=0;if(R){let q=!1;if($!==null){let Mt=$.texture.format;q=m.has(Mt)}if(q){let Mt=$.texture.type,Nt=x.has(Mt),bt=It.getClearColor(),Tt=It.getClearAlpha(),Ht=bt.r,Jt=bt.g,Me=bt.b;Nt?(M[0]=Ht,M[1]=Jt,M[2]=Me,M[3]=Tt,k.clearBufferuiv(k.COLOR,0,M)):(y[0]=Ht,y[1]=Jt,y[2]=Me,y[3]=Tt,k.clearBufferiv(k.COLOR,0,y))}else W|=k.COLOR_BUFFER_BIT}H&&(W|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",it,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),I!==null&&I.dispose(),It.dispose(),yt.dispose(),j.dispose(),Vt.dispose(),Gt.dispose(),L.dispose(),at.dispose(),V.dispose(),rt.dispose(),nt.dispose(),et.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ke),J.removeEventListener("sessionend",Qn),Un.stop()};function Pt(R){R.preventDefault(),Kh("WebGLRenderer: Context Lost."),C=!0}function it(){Kh("WebGLRenderer: Context Restored."),C=!1;let R=qe.autoReset,H=xt.enabled,Z=xt.autoUpdate,W=xt.needsUpdate,q=xt.type;ht(),qe.autoReset=R,xt.enabled=H,xt.autoUpdate=Z,xt.needsUpdate=W,xt.type=q}function dt(R){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function kt(R){let H=R.target;H.removeEventListener("dispose",kt),Oe(H)}function Oe(R){Mn(R),Gt.remove(R)}function Mn(R){let H=Gt.get(R).programs;H!==void 0&&(H.forEach(function(Z){et.releaseProgram(Z)}),(R.isShaderMaterial||R.isNodeMaterial)&&et.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,Z,W,q,Mt){H===null&&(H=Qt);let Nt=q.isMesh&&q.matrixWorld.determinantAffine()<0,bt=Kp(R,H,Z,W,q);ct.setMaterial(W,Nt);let Tt=Z.index,Ht=1;if(W.wireframe===!0){if(Tt=V.getWireframeAttribute(Z),Tt===void 0)return;Ht=2}let Jt=Z.drawRange,Me=Z.attributes.position,Bt=Jt.start*Ht,xe=(Jt.start+Jt.count)*Ht;Mt!==null&&(Bt=Math.max(Bt,Mt.start*Ht),xe=Math.min(xe,(Mt.start+Mt.count)*Ht)),Tt!==null?(Bt=Math.max(Bt,0),xe=Math.min(xe,Tt.count)):Me!=null&&(Bt=Math.max(Bt,0),xe=Math.min(xe,Me.count));let je=xe-Bt;if(je<0||je===1/0)return;rt.setup(q,W,bt,Z,Tt);let ze,Be=P;if(Tt!==null&&(ze=A.get(Tt),Be=G,Be.setIndex(ze)),q.isMesh)W.wireframe===!0?(ct.setLineWidth(W.wireframeLinewidth*ae()),Be.setMode(k.LINES)):Be.setMode(k.TRIANGLES);else if(q.isLine){let bn=W.linewidth;bn===void 0&&(bn=1),ct.setLineWidth(bn*ae()),q.isLineSegments?Be.setMode(k.LINES):q.isLineLoop?Be.setMode(k.LINE_LOOP):Be.setMode(k.LINE_STRIP)}else q.isPoints?Be.setMode(k.POINTS):q.isSprite&&Be.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Be.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let bn=q._multiDrawStarts,Ut=q._multiDrawCounts,Pn=q._multiDrawCount,Re=Tt?A.get(Tt).bytesPerElement:1,Ns=Gt.get(W).currentProgram.getUniforms();for(let Sn=0;Sn<Pn;Sn++)Ns.setValue(k,"_gl_DrawID",Sn),Be.render(bn[Sn]/Re,Ut[Sn])}else if(q.isInstancedMesh)Be.renderInstances(Bt,je,q.count);else if(Z.isInstancedBufferGeometry){let bn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ut=Math.min(Z.instanceCount,bn);Be.renderInstances(Bt,je,Ut)}else Be.render(Bt,je)};function wt(R,H,Z,W){D!==null&&R.isNodeMaterial&&D.setObject(W,R),ft===!0&&Q.setState(R,Z,!1),R.transparent===!0&&R.side===Fe&&R.forceSinglePass===!1?(R.side=_n,R.needsUpdate=!0,ds(R,H,W),R.side=Fi,R.needsUpdate=!0,ds(R,H,W),R.side=Fe):ds(R,H,W)}this.compile=function(R,H,Z=null){Z===null&&(Z=R),D!==null&&D.renderStart(R,H,Z),b=j.get(Z),b.init(H),S.push(b),Z.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),R!==Z&&R.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),D!==null&&D.updateLights(b.state.lightsArray),Rt=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Rt),ft===!0&&Q.setGlobalState(this.clippingPlanes,H),D!==null&&xt.render(b.state.shadowsArray,Z,H);let W=new Set;return R.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Mt=q.material;if(Mt)if(Array.isArray(Mt))for(let Nt=0;Nt<Mt.length;Nt++){let bt=Mt[Nt];wt(bt,Z,H,q),W.add(bt)}else wt(Mt,Z,H,q),W.add(Mt)}),b=S.pop(),D!==null&&D.renderEnd(),W},this.compileAsync=function(R,H,Z=null){let W=this.compile(R,H,Z);return new Promise(q=>{function Mt(){if(W.forEach(function(Nt){let Tt=Gt.get(Nt).currentProgram;(Tt===void 0||Tt.isReady())&&W.delete(Nt)}),W.size===0){q(R);return}setTimeout(Mt,10)}le.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let ne=null;function jt(R){ne&&ne(R)}function Ke(){Un.stop()}function Qn(){Un.start()}let Un=new Dd;Un.setAnimationLoop(jt),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(R){ne=R,J.setAnimationLoop(R),R===null?Un.stop():Un.start()},J.addEventListener("sessionstart",Ke),J.addEventListener("sessionend",Qn),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(R,H);let Z=J.enabled===!0&&J.isPresenting===!0,W=I!==null&&($===null||Z)&&I.begin(T,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(H),H=J.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,H,$),b=j.get(R,S.length),b.init(H),b.state.textureUnits=Vt.getTextureUnits(),S.push(b),vt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?mt.setFromArrayCamera(H):st.setFromProjectionMatrix(vt,ei,H.reversedDepth),Rt=this.localClippingEnabled,ft=Q.init(this.clippingPlanes,Rt),E=yt.get(R,g.length),E.init(),g.push(E),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){let Nt=T.xr.getDepthSensingMesh();Nt!==null&&Ri(Nt,H,-1/0,T.sortObjects)}Ri(R,H,0,T.sortObjects),E.finish(),D!==null&&D.updateLights(b.state.lightsArray),T.sortObjects===!0&&E.sort(Ct,ve),Dt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Dt&&It.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),ft===!0&&Q.beginShadows();let q=b.state.shadowsArray;if(xt.render(q,R,H),ft===!0&&Q.endShadows(),(W&&I.hasRenderPass())===!1){let Nt=E.opaque,bt=E.transmissive;if(b.setupLights(),H.isArrayCamera){let Tt=H.cameras;if(bt.length>0)for(let Ht=0,Jt=Tt.length;Ht<Jt;Ht++){let Me=Tt[Ht];Ds(Nt,bt,R,Me)}Dt&&It.render(R);for(let Ht=0,Jt=Tt.length;Ht<Jt;Ht++){let Me=Tt[Ht];ia(E,R,Me,Me.viewport)}}else bt.length>0&&Ds(Nt,bt,R,H),Dt&&It.render(R),ia(E,R,H)}$!==null&&B===0&&(Vt.updateMultisampleRenderTarget($),Vt.updateRenderTargetMipmap($)),W&&I.end(T),R.isScene===!0&&R.onAfterRender(T,R,H),rt.resetDefaultState(),X=-1,tt=null,S.pop(),S.length>0?(b=S[S.length-1],Vt.setTextureUnits(b.state.textureUnits),ft===!0&&Q.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,D!==null&&D.renderEnd()};function Ri(R,H,Z,W){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Nt=H.isArrayCamera?mt:st;if(!R.frustumCulled||R.intersectsFrustum(Nt)){W&&Ot.setFromMatrixPosition(R.matrixWorld).applyMatrix4(vt);let bt=at.update(R),Tt=R.material;Tt.visible&&E.push(R,bt,Tt,Z,Ot.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){let Nt=H.isArrayCamera?mt:st;if(!R.frustumCulled||R.intersectsFrustum(Nt)){let bt=at.update(R),Tt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ot.copy(R.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Ot.copy(bt.boundingSphere.center)),Ot.applyMatrix4(R.matrixWorld).applyMatrix4(vt)),Array.isArray(Tt)){let Ht=bt.groups;for(let Jt=0,Me=Ht.length;Jt<Me;Jt++){let Bt=Ht[Jt],xe=Tt[Bt.materialIndex];xe&&xe.visible&&E.push(R,bt,xe,Z,Ot.z,Bt,H)}}else Tt.visible&&E.push(R,bt,Tt,Z,Ot.z,null,H)}}}let Mt=R.children;for(let Nt=0,bt=Mt.length;Nt<bt;Nt++)Ri(Mt[Nt],H,Z,W)}function ia(R,H,Z,W){let{opaque:q,transmissive:Mt,transparent:Nt}=R;b.setupLightsView(Z),ft===!0&&Q.setGlobalState(T.clippingPlanes,Z),W&&ct.viewport(ut.copy(W)),q.length>0&&fs(q,H,Z),Mt.length>0&&fs(Mt,H,Z),Nt.length>0&&fs(Nt,H,Z),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Ds(R,H,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Bt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new tn(1,1,{generateMipmaps:!0,type:Bt?on:zn,minFilter:Ei,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Mt=b.state.transmissionRenderTarget[W.id],Nt=W.viewport||ut;Mt.setSize(Nt.z*T.transmissionResolutionScale,Nt.w*T.transmissionResolutionScale);let bt=T.getRenderTarget(),Tt=T.getActiveCubeFace(),Ht=T.getActiveMipmapLevel();T.setRenderTarget(Mt),T.getClearColor(K),_t=T.getClearAlpha(),_t<1&&T.setClearColor(16777215,.5),T.clear(),Dt&&It.render(Z);let Jt=T.toneMapping;T.toneMapping=si;let Me=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),ft===!0&&Q.setGlobalState(T.clippingPlanes,W),fs(R,Z,W),Vt.updateMultisampleRenderTarget(Mt),Vt.updateRenderTargetMipmap(Mt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let xe=0,je=H.length;xe<je;xe++){let ze=H[xe],{object:Be,geometry:bn,material:Ut,group:Pn}=ze;if(Ut.side===Fe&&Be.layers.test(W.layers)){let Re=Ut.side;Ut.side=_n,Ut.needsUpdate=!0,ho(Be,Z,W,bn,Ut,Pn),Ut.side=Re,Ut.needsUpdate=!0,Bt=!0}}Bt===!0&&(Vt.updateMultisampleRenderTarget(Mt),Vt.updateRenderTargetMipmap(Mt))}T.setRenderTarget(bt,Tt,Ht),T.setClearColor(K,_t),Me!==void 0&&(W.viewport=Me),T.toneMapping=Jt}function fs(R,H,Z){let W=H.isScene===!0?H.overrideMaterial:null;for(let q=0,Mt=R.length;q<Mt;q++){let Nt=R[q],{object:bt,geometry:Tt,group:Ht}=Nt,Jt=Nt.material;Jt.allowOverride===!0&&W!==null&&(Jt=W),bt.layers.test(Z.layers)&&ho(bt,H,Z,Tt,Jt,Ht)}}function ho(R,H,Z,W,q,Mt){D!==null&&q.isNodeMaterial&&D.setObject(R,q),R.onBeforeRender(T,H,Z,W,q,Mt),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.onBeforeRender(T,H,Z,W,R,Mt),q.transparent===!0&&q.side===Fe&&q.forceSinglePass===!1?(q.side=_n,q.needsUpdate=!0,T.renderBufferDirect(Z,H,W,q,R,Mt),q.side=Fi,q.needsUpdate=!0,T.renderBufferDirect(Z,H,W,q,R,Mt),q.side=Fe):T.renderBufferDirect(Z,H,W,q,R,Mt),R.onAfterRender(T,H,Z,W,q,Mt)}function ur(R){let H=0;for(let Z of R)Z.texture!==null&&H++;return H}function ds(R,H,Z){H.isScene!==!0&&(H=Qt);let W=Gt.get(R),q=b.state.lights,Mt=b.state.shadowsArray,Nt=q.state.version,bt=et.getParameters(R,q.state,Mt,H,Z,b.state.lightProbeGridArray),Tt=et.getProgramCacheKey(bt),Ht=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,W.fog=H.fog;let Jt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=L.get(R.envMap||W.environment,Jt),W.envMapRotation=W.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Ht===void 0&&(R.addEventListener("dispose",kt),Ht=new Map,W.programs=Ht,W.programVariants=new Map);let Me=Ht.get(Tt);if(Me!==void 0){if(W.currentProgram===Me&&W.lightsStateVersion===Nt)return qi(R,bt),Me}else bt.uniforms=et.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,Z,bt),R.onBeforeCompile(bt,T),Me=et.acquireProgram(bt,Tt),Ht.set(Tt,Me),W.uniforms=bt.uniforms;let Bt=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=Q.uniform),qi(R,bt),W.needsLights=Qp(R),W.lightsStateVersion=Nt,W.needsLights&&(Bt.ambientLightColor.value=q.state.ambient,Bt.sunLights.value=q.state.sun,Bt.sunLightShadows.value=q.state.sunShadow,Bt.directionalLights.value=q.state.directional,Bt.directionalLightShadows.value=q.state.directionalShadow,Bt.spotLights.value=q.state.spot,Bt.spotLightShadows.value=q.state.spotShadow,Bt.rectAreaLights.value=q.state.rectArea,Bt.ltc_1.value=q.state.rectAreaLTC1,Bt.ltc_2.value=q.state.rectAreaLTC2,Bt.pointLights.value=q.state.point,Bt.pointLightShadows.value=q.state.pointShadow,Bt.hemisphereLights.value=q.state.hemi,Bt.sunShadowMatrix.value=q.state.sunShadowMatrix,Bt.sunShadowCascade.value=q.state.sunShadowCascade,Bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Bt.spotLightMatrix.value=q.state.spotLightMatrix,Bt.spotLightMap.value=q.state.spotLightMap,Bt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=ur(b.state.lightProbeGridArray),W.currentProgram=Me,W.uniformsList=null,Me}function Ge(R,H,Z,W,q){let Mt=Gt.get(R),Nt=Mt.currentProgram.id+","+W+","+q,bt=Mt.programVariants.get(Nt);return bt===void 0?(bt=ds(R,H,Z),Mt.programVariants.set(Nt,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=W,Mt.toneMapping=q),bt}function fn(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Hr.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function qi(R,H){let Z=Gt.get(R);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Kp(R,H,Z,W,q){H.isScene!==!0&&(H=Qt),Vt.resetTextureUnits();let Mt=H.fog,Nt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?H.environment:null,bt=$===null?T.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:be.workingColorSpace,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ht=L.get(W.envMap||Nt,Tt),Jt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Me=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Bt=!!Z.morphAttributes.position,xe=!!Z.morphAttributes.normal,je=!!Z.morphAttributes.color,ze=si;W.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ze=T.toneMapping);let Be=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,bn=Be!==void 0?Be.length:0,Ut=Gt.get(W),Pn=b.state.lights;if(ft===!0&&(Rt===!0||R!==tt)){let Ve=R===tt&&W.id===X;Q.setState(W,R,Ve)}let Re=!1,Ns=!1;W.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==Pn.state.version||q.isBatchedMesh&&Ut.batching===!1||!q.isBatchedMesh&&Ut.batching===!0||q.isBatchedMesh&&Ut.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ut.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ut.instancing===!1||!q.isInstancedMesh&&Ut.instancing===!0||q.isSkinnedMesh&&Ut.skinning===!1||!q.isSkinnedMesh&&Ut.skinning===!0||q.isInstancedMesh&&Ut.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ut.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ut.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ut.instancingMorph===!1&&q.morphTexture!==null||Ut.envMap!==Ht||W.fog===!0&&Ut.fog!==Mt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Q.numPlanes||Ut.numIntersection!==Q.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==Me||Ut.morphTargets!==Bt||Ut.morphNormals!==xe||Ut.morphColors!==je||Ut.morphTargetsCount!==bn||Ut.numLightProbeGrids!==ur(b.state.lightProbeGridArray)?Re=!0:(Ut.outputColorSpace!==bt||Ut.toneMapping!==ze)&&(Ns=!0):(Re=!0,Ut.__version=W.version);let Sn=Ut.currentProgram;(Re===!0||Ns===!0)&&(Sn=Ns===!0?Ge(W,H,q,bt,ze):ds(W,H,q),D&&W.isNodeMaterial&&D.onUpdateProgram(W,Sn,Ut));let uo=!1,ps=!1,Us=!1,Ae=Sn.getUniforms(),dn=Ut.uniforms;if(ct.useProgram(Sn.program)&&(uo=!0,ps=!0,Us=!0),W.id!==X&&(X=W.id,ps=!0),uo||tt!==R){ct.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ae.setValue(k,"projectionMatrix",R.projectionMatrix),Ae.setValue(k,"viewMatrix",R.matrixWorldInverse);let rn=Ae.map.cameraPosition;rn!==void 0&&rn.setValue(k,Kt.setFromMatrixPosition(R.matrixWorld)),Le.logarithmicDepthBuffer&&Ae.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ae.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),tt!==R&&(tt=R,ps=!0,Us=!0)}if(Ut.needsLights&&(Pn.state.sunShadowMap.length>0&&Ae.setValue(k,"sunShadowMap",Pn.state.sunShadowMap,Vt),Pn.state.directionalShadowMap.length>0&&Ae.setValue(k,"directionalShadowMap",Pn.state.directionalShadowMap,Vt),Pn.state.spotShadowMap.length>0&&Ae.setValue(k,"spotShadowMap",Pn.state.spotShadowMap,Vt),Pn.state.pointShadowMap.length>0&&Ae.setValue(k,"pointShadowMap",Pn.state.pointShadowMap,Vt)),q.isSkinnedMesh){Ae.setOptional(k,q,"bindMatrix"),Ae.setOptional(k,q,"bindMatrixInverse");let Ve=q.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),Ae.setValue(k,"boneTexture",Ve.boneTexture,Vt))}q.isBatchedMesh&&(Ae.setOptional(k,q,"batchingTexture"),Ae.setValue(k,"batchingTexture",q._matricesTexture,Vt),Ae.setOptional(k,q,"batchingIdTexture"),Ae.setValue(k,"batchingIdTexture",q._indirectTexture,Vt),Ae.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&Ae.setValue(k,"batchingColorTexture",q._colorsTexture,Vt));let ui=Z.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&F.update(q,Z,Sn),(ps||Ut.receiveShadow!==q.receiveShadow)&&(Ut.receiveShadow=q.receiveShadow,Ae.setValue(k,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&H.environment!==null&&(dn.envMapIntensity.value=H.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=a1()),ps){if(Ae.setValue(k,"toneMappingExposure",T.toneMappingExposure),Ut.needsLights&&jp(dn,Us),Mt&&W.fog===!0&&gt.refreshFogUniforms(dn,Mt),gt.refreshMaterialUniforms(dn,W,lt,zt,b.state.transmissionRenderTarget[R.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let Ve=v,rn=0;for(let Ci of b.state.lightProbeGridArray)Ci.texture!==null&&(Ve.textures[rn]=Ci.texture,Ve.min[rn]=Ci.boundingBox.min,Ve.max[rn]=Ci.boundingBox.max,Ve.resolution[rn]=Ci.resolution,Ve.intensity[rn]=Ci.intensity,rn++);for(let Ci in Ve)Ve[Ci].length=rn;dn.probesSH.value=Ve.textures,dn.probesMin.value=Ve.min,dn.probesMax.value=Ve.max,dn.probesResolution.value=Ve.resolution,dn.probesIntensity.value=Ve.intensity}Hr.upload(k,fn(Ut),dn,Vt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Hr.upload(k,fn(Ut),dn,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ae.setValue(k,"center",q.center),Ae.setValue(k,"modelViewMatrix",q.modelViewMatrix),Ae.setValue(k,"normalMatrix",q.normalMatrix),Ae.setValue(k,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let Ve=W.uniformsGroups;for(let rn=0,Ci=Ve.length;rn<Ci;rn++){let zu=Ve[rn];nt.update(zu,Sn),nt.bind(zu,Sn)}}return Sn}function jp(R,H){R.ambientLightColor.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Qp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,H,Z){let W=Gt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Gt.get(R.texture).__webglTexture=H,Gt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let Z=Gt.get(R);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,Z=0){$=R,z=H,B=Z;let W=null,q=!1,Mt=!1;if(R){let bt=Gt.get(R);if(bt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(k.FRAMEBUFFER,bt.__webglFramebuffer),ut.copy(R.viewport),ot.copy(R.scissor),Wt=R.scissorTest,ct.viewport(ut),ct.scissor(ot),ct.setScissorTest(Wt),X=-1;return}else if(bt.__webglFramebuffer===void 0)Vt.setupRenderTarget(R);else if(bt.__hasExternalTextures)Vt.rebindTextures(R,Gt.get(R.texture).__webglTexture,Gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Jt=R.depthTexture;if(bt.__boundDepthTexture!==Jt){if(Jt!==null&&Gt.has(Jt)&&(R.width!==Jt.image.width||R.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(R)}}let Tt=R.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(Mt=!0);let Ht=Gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[H])?W=Ht[H][Z]:W=Ht[H],q=!0):R.samples>0&&Vt.useMultisampledRTT(R)===!1?W=Gt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[Z]:W=Ht,ut.copy(R.viewport),ot.copy(R.scissor),Wt=R.scissorTest}else ut.copy(Ft).multiplyScalar(lt).round(),ot.copy(ee).multiplyScalar(lt).round(),Wt=ue;if(Z!==0&&(W=w),ct.bindFramebuffer(k.FRAMEBUFFER,W)&&ct.drawBuffers(R,W),ct.viewport(ut),ct.scissor(ot),ct.setScissorTest(Wt),q){let bt=Gt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,bt.__webglTexture,Z)}else if(Mt){let bt=H;for(let Tt=0;Tt<R.textures.length;Tt++){let Ht=Gt.get(R.textures[Tt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Tt,Ht.__webglTexture,Z,bt)}}else if(R!==null&&Z!==0){let bt=Gt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bt.__webglTexture,Z)}X=-1};function Bu(R){let H=Gt.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=Le.textureFormatReadable(R.format),H.__typeReadable=Le.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,Z,W,q,Mt,Nt,bt=0){if(!(R&&R.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ht=ct.getBoundFramebuffer(k.READ_FRAMEBUFFER);ct.bindFramebuffer(k.READ_FRAMEBUFFER,Tt);try{let Jt=R.textures[bt],Me=Jt.format,Bt=Jt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+bt);let xe=Bu(Jt);if(xe.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-W&&Z>=0&&Z<=R.height-q&&k.readPixels(H,Z,W,q,Y.convert(Me),Y.convert(Bt),Mt)}finally{ct.bindFramebuffer(k.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(R,H,Z,W,q,Mt,Nt,bt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(H>=0&&H<=R.width-W&&Z>=0&&Z<=R.height-q){let Ht=ct.getBoundFramebuffer(k.READ_FRAMEBUFFER);ct.bindFramebuffer(k.READ_FRAMEBUFFER,Tt);let Jt=R.textures[bt],Me=Jt.format,Bt=Jt.type;R.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+bt);let xe=Bu(Jt);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,je),k.bufferData(k.PIXEL_PACK_BUFFER,Mt.byteLength,k.STREAM_READ),k.readPixels(H,Z,W,q,Y.convert(Me),Y.convert(Bt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(k.READ_FRAMEBUFFER,Ht);let ze=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await nd(k,ze,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,je),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Mt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(je),k.deleteSync(ze),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,Z=0){let W=Math.pow(2,-Z),q=Math.floor(R.image.width*W),Mt=Math.floor(R.image.height*W),Nt=H!==null?H.x:0,bt=H!==null?H.y:0;Vt.setTexture2D(R,0),ct.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,Nt,bt,q,Mt),ct.unbindTexture()},this.copyTextureToTexture=function(R,H,Z=null,W=null,q=0,Mt=0){let Nt,bt,Tt,Ht,Jt,Me,Bt,xe,je,ze=R.isCompressedTexture?R.mipmaps[Mt]:R.image;if(Z!==null)Nt=Z.max.x-Z.min.x,bt=Z.max.y-Z.min.y,Tt=Z.isBox3?Z.max.z-Z.min.z:1,Ht=Z.min.x,Jt=Z.min.y,Me=Z.isBox3?Z.min.z:0;else{let Ae=Math.pow(2,-q);Nt=Math.floor(R.width*Ae),bt=Math.floor(R.height*Ae),R.isDataArrayTexture?Tt=ze.depth:R.isData3DTexture?Tt=Math.floor(ze.depth*Ae):Tt=1,Ht=0,Jt=0,Me=0}W!==null?(Bt=W.x,xe=W.y,je=W.z):(Bt=0,xe=0,je=0);let Be=Y.convert(H.format),bn=Y.convert(H.type),Ut;H.isData3DTexture?(Vt.setTexture3D(H,0),Ut=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Vt.setTexture2DArray(H,0),Ut=k.TEXTURE_2D_ARRAY):(Vt.setTexture2D(H,0),Ut=k.TEXTURE_2D),ct.activeTexture(k.TEXTURE0),ct.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),ct.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ct.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let Pn=ct.getParameter(k.UNPACK_ROW_LENGTH),Re=ct.getParameter(k.UNPACK_IMAGE_HEIGHT),Ns=ct.getParameter(k.UNPACK_SKIP_PIXELS),Sn=ct.getParameter(k.UNPACK_SKIP_ROWS),uo=ct.getParameter(k.UNPACK_SKIP_IMAGES);ct.pixelStorei(k.UNPACK_ROW_LENGTH,ze.width),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ze.height),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,Ht),ct.pixelStorei(k.UNPACK_SKIP_ROWS,Jt),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,Me);let ps=R.isDataArrayTexture||R.isData3DTexture,Us=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let Ae=Gt.get(R),dn=Gt.get(H),ui=Gt.get(Ae.__renderTarget),Ve=Gt.get(dn.__renderTarget);ct.bindFramebuffer(k.READ_FRAMEBUFFER,ui.__webglFramebuffer),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let rn=0;rn<Tt;rn++)ps&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.get(R).__webglTexture,q,Me+rn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Gt.get(H).__webglTexture,Mt,je+rn)),k.blitFramebuffer(Ht,Jt,Ht+Nt,Jt+bt,Bt,xe,Bt+Nt,xe+bt,k.DEPTH_BUFFER_BIT,k.NEAREST);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||R.isRenderTargetTexture||Gt.has(R)){let Ae=Gt.get(R),dn=Gt.get(H);ct.bindFramebuffer(k.READ_FRAMEBUFFER,N),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let ui=0;ui<Tt;ui++)ps?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ae.__webglTexture,q,Me+ui):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ae.__webglTexture,q),Us?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,dn.__webglTexture,Mt,je+ui):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dn.__webglTexture,Mt),q!==0?k.blitFramebuffer(Ht,Jt,Ht+Nt,Jt+bt,Bt,xe,Bt+Nt,xe+bt,k.COLOR_BUFFER_BIT,k.NEAREST):Us?k.copyTexSubImage3D(Ut,Mt,Bt,xe,je+ui,Ht,Jt,Nt,bt):k.copyTexSubImage2D(Ut,Mt,Bt,xe,Ht,Jt,Nt,bt);ct.bindFramebuffer(k.READ_FRAMEBUFFER,null),ct.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Us?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Ut,Mt,Bt,xe,je,Nt,bt,Tt,Be,bn,ze.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Ut,Mt,Bt,xe,je,ze.width,ze.height,Tt,Be,ze.data):k.texSubImage3D(Ut,Mt,Bt,xe,je,Nt,bt,Tt,Be,bn,ze):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Mt,Bt,xe,Nt,bt,Be,bn,ze.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Mt,Bt,xe,ze.width,ze.height,Be,ze.data):k.texSubImage2D(k.TEXTURE_2D,Mt,Bt,xe,Nt,bt,Be,bn,ze);ct.pixelStorei(k.UNPACK_ROW_LENGTH,Pn),ct.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Re),ct.pixelStorei(k.UNPACK_SKIP_PIXELS,Ns),ct.pixelStorei(k.UNPACK_SKIP_ROWS,Sn),ct.pixelStorei(k.UNPACK_SKIP_IMAGES,uo),Mt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(Ut),ct.unbindTexture()},this.initRenderTarget=function(R){Gt.get(R).__webglFramebuffer===void 0&&Vt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Vt.setTextureCube(R,0):R.isData3DTexture?Vt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Vt.setTexture2DArray(R,0):Vt.setTexture2D(R,0),ct.unbindTexture()},this.resetState=function(){z=0,B=0,$=null,ct.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};function Yd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,o=new ye;o.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}o.setIndex(f)}for(let h in r){let f=Wd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][u]);let p=Wd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function Wd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?sn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new Pe(a,e,n),o=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=o/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let _=h.getComponent(u,p);l.setComponent(u+f,p,_)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var Zd=new Float64Array(1),Xd=new Int32Array(Zd.buffer);function $d(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let b of n)s+=b.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,l=t*.5,o=Math.pow(10,Math.log10(1/t)),c=l*o,h=new Float64Array(r*s),f=0;for(let b of n){let g=b.itemSize;for(let S=0;S<r;S++)for(let I=0;I<g;I++){let T=Math.trunc(b.getComponent(S,I)*o+c)+0;h[S*s+f+I]=T===T?T:.5}f+=g}let u=1;for(;u<r*2;)u<<=1;let d=u-1,p=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),x=new Uint32Array(a),M=0;for(let b=0;b<a;b++){let g=e?e.getX(b):b,S=_[g];if(S===4294967295){let I=g*s,T=-2128831035;for(let D=0;D<s;D++)Zd[0]=h[I+D],T^=Xd[0]^Xd[1],T=Math.imul(T,2654435761),T^=T>>>16;T=Math.imul(T,2246822507),T^=T>>>13,T=Math.imul(T,3266489909),T^=T>>>16;let C=T&d;for(;;){let D=p[C];if(D===4294967295){m[M]=g,S=M++,p[C]=g;break}let w=D*s,N=!0;for(let U=0;U<s;U++)if(h[w+U]!==h[I+U]){N=!1;break}if(N){S=_[D];break}C=C+1&d}_[g]=S}x[b]=S}let y=m.subarray(0,M),v=new Map,E=i.clone();for(let b in i.attributes)E.setAttribute(b,qd(i.attributes[b],y,v));for(let b in i.morphAttributes)E.morphAttributes[b]=i.morphAttributes[b].map(g=>qd(g,y,v));return E.setIndex(M>65535?new Ws(x.buffer,1):new Vs(x,1)),E}function qd(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let o=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)o[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(o,r,s.meshPerAttribute):new i.constructor(o,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let l=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return l.name=i.name,n||(l.gpuType=i.gpuType),l}var Ee=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),$n=(i,t,e)=>i+(t-i)*e,Je=(i,t,e)=>(e=Ee((e-i)/(t-i)),e*e*(3-2*e)),Cs=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},pe=i=>new Yt(i);function Ja(i){let t=i.length,e=[],n=[];for(let s=0;s<t-1;s++)e.push((i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]));for(let s=0;s<t;s++)n.push(s==0?e[0]:s==t-1?e[t-2]:e[s-1]*e[s]<=0?0:2*e[s-1]*e[s]/(e[s-1]+e[s]));return s=>{if(s<=i[0][0])return i[0][1]+n[0]*(s-i[0][0]);if(s>=i[t-1][0])return i[t-1][1]+n[t-1]*(s-i[t-1][0]);let r=0;for(;s>i[r+1][0];)r++;let a=i[r+1][0]-i[r][0],l=(s-i[r][0])/a,o=l*l,c=o*l;return(2*c-3*o+1)*i[r][1]+(c-2*o+l)*a*n[r]+(-2*c+3*o)*i[r+1][1]+(c-o)*a*n[r+1]}}var de=class{constructor(){this.g=[]}add(t,e,n=[0,0,0],s=[0,0,0],r=[1,1,1],a){let l=t.index?t.toNonIndexed():t.clone();for(let d in l.attributes)["position","normal"].includes(d)||l.deleteAttribute(d);let o=new re().compose(new O(...n),new Fn().setFromEuler(new Nn(...s,"YXZ")),new O(...r.length?r:[r,r,r])),c=l.attributes.position.count,h=new Float32Array(c*3),f=pe(e),u=l.attributes.position;for(let d=0;d<c;d++){let p=f;a&&(p=a(u.getX(d),u.getY(d),u.getZ(d),f,d)),h[d*3]=p.r,h[d*3+1]=p.g,h[d*3+2]=p.b}return l.setAttribute("color",new Pe(h,3)),l.applyMatrix4(o),this.g.push(l),this}geo(){return Yd(this.g)}mesh(t={}){let e=new $t(this.geo(),new we({vertexColors:!0,roughness:.7,...t}));return e.castShadow=e.receiveShadow=!0,e}},At=(i,t,e)=>new ys(i,t,e),ie=(i,t,e,n=12,s=!1)=>new Mi(i,t,e,n,1,s),me=(i,t=16,e=10)=>new $s(i,t,e);function ss(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Xs(n);return s.colorSpace=Ln,s.anisotropy=8,s}function Jd(i=512){let t=Cs(7),e=(u,d)=>{let p=new Float32Array(i*i),_=.5,m=u;for(let y=0;y<d;y++){let v=new Float32Array(m*m).map(()=>t());for(let E=0;E<i;E++)for(let b=0;b<i;b++){let g=b/i*m,S=E/i*m,I=g|0,T=S|0,C=g-I,D=S-T,w=C*C*(3-2*C),N=D*D*(3-2*D),U=(z,B)=>v[z%m+m*(B%m)];p[E*i+b]+=_*((U(I,T)*(1-w)+U(I+1,T)*w)*(1-N)+(U(I,T+1)*(1-w)+U(I+1,T+1)*w)*N)}_*=.5,m*=2}let x=1e9,M=-1e9;for(let y of p)x=Math.min(x,y),M=Math.max(M,y);return p.map(y=>(y-x)/(M-x))},n=e(4,6),s=e(8,6),r=e(6,6),a=14,l=[];for(let u=0;u<a*a;u++)l.push([t(),t()]);let o=new Float32Array(i*i);for(let u=0;u<i;u++)for(let d=0;d<i;d++){let p=d/i*a,_=u/i*a,m=p|0,x=_|0,M=9,y=9;for(let v=-1;v<2;v++)for(let E=-1;E<2;E++){let b=(m+v+a)%a,g=(x+E+a)%a,S=l[b+a*g],I=m+v+S[0]-p,T=x+E+S[1]-_,C=Math.sqrt(I*I+T*T);C<M?(y=M,M=C):C<y&&(y=C)}o[u*i+d]=Ee(1-(y-M)*2.2)}let c=new Uint8Array(i*i*4);for(let u=0;u<i*i;u++)c[u*4]=n[u]*255,c[u*4+1]=s[u]*255,c[u*4+2]=o[u]*255,c[u*4+3]=r[u]*255;let h=new Uint8Array(i*i*4);for(let u=0;u<i;u++)for(let d=0;d<i;d++){let p=(m,x)=>r[(x+i)%i*i+(m+i)%i]*.6+n[(x+i)%i*i+(m+i)%i]*.4,_=(u*i+d)*4;h[_]=Ee(.5+(p(d+1,u)-p(d-1,u))*9)*255,h[_+1]=Ee(.5+(p(d,u+1)-p(d,u-1))*9)*255,h[_+2]=255,h[_+3]=255}let f=u=>{let d=new ii(u,i,i,pn);return d.wrapS=d.wrapT=vs,d.minFilter=Ei,d.magFilter=xn,d.generateMipmaps=!0,d.anisotropy=8,d.needsUpdate=!0,d};return{noise:f(c),normal:f(h)}}var Ce=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),mn=(i,t,e)=>i+(t-i)*e,ai=(i,t,e)=>(e=Ce((e-i)/(t-i)),e*e*(3-2*e)),mu=[[.35,-.94,22,.15],[-.42,-.91,13,.1],[.8,-.6,8,.055],[-.75,-.66,5,.035],[.95,.3,3.1,.02]].map(([i,t,e,n])=>{let s=2*Math.PI/e,r=Math.hypot(i,t);return[i/r*s,t/r*s,n,Math.sqrt(9.8*s)]}),o1=i=>.12+.88*ai(-1,16,i)+.55*ai(40,72,i);function Jn(i,t,e){let n=0;for(let s of mu)n+=s[2]*Math.sin(s[0]*i+s[1]*t-s[3]*e);return n*o1(t)}var se=372,De=2.7,oi=17.25,Xr=[10.5,15,19.5,24],ri=10.5,ki=[{x0:141,x1:150,h:3,zs:[15,19.5],w:2.25},{x0:268,x1:279,h:4,zs:[15,19.5],w:2.25},{x0:247,x1:235,h:4.2,zs:[72],w:3.4}];for(let i of ki)i.D=Math.sign(i.x1-i.x0),i.L=Math.abs(i.x1-i.x0),i.cz=i.zs.reduce((t,e)=>t+e)/i.zs.length,i.H=(Math.max(...i.zs)-Math.min(...i.zs))/2+i.w;var Kd=[[372,17.25],[400,17.25],[424,24],[434,43],[424,62],[402,70],[370,72],[335,79],[298,69],[268,72],[236,72],[196,72],[158,63],[120,78],[86,74],[59,66],[47,45],[57,25],[82,17.25],[110,17.25],[150,17.25],[200,17.25],[250,17.25],[300,17.25],[340,17.25]],vn=(()=>{let i=Kd.length,t=[];for(let f=0;f<i;f++){let u=[-1,0,1,2].map(p=>Kd[(f+p+i)%i]),d=[0];for(let p=0;p<3;p++)d.push(d[p]+Math.sqrt(Math.hypot(u[p+1][0]-u[p][0],u[p+1][1]-u[p][1])));for(let p=0;p<60;p++){let _=mn(d[1],d[2],p/60),m=(b,g,S,I)=>[0,1].map(T=>b[T]*(I-_)/(I-S)+g[T]*(_-S)/(I-S)),x=m(u[0],u[1],d[0],d[1]),M=m(u[1],u[2],d[1],d[2]),y=m(u[2],u[3],d[2],d[3]),v=m(x,M,d[0],d[2]),E=m(M,y,d[1],d[3]);t.push(m(v,E,d[1],d[2]))}}let e=0,n=[0];for(let f=0;f<t.length;f++){let u=t[f],d=t[(f+1)%t.length];e+=Math.hypot(d[0]-u[0],d[1]-u[1]),n.push(e)}let s=Math.round(e),r=new Float32Array(s),a=new Float32Array(s),l=new Float32Array(s),o=new Float32Array(s),c=new Float32Array(s),h=0;for(let f=0;f<s;f++){let u=f*e/s;for(;n[h+1]<u;)h++;let d=(u-n[h])/(n[h+1]-n[h]),p=t[h],_=t[(h+1)%t.length];r[f]=mn(p[0],_[0],d),a[f]=mn(p[1],_[1],d)}for(let f=0;f<s;f++){let u=(f+s-1)%s,d=(f+1)%s,p=Math.hypot(r[d]-r[u],a[d]-a[u]);l[f]=(r[d]-r[u])/p,o[f]=(a[d]-a[u])/p}for(let f=0;f<s;f++){let u=(f+s-4)%s,d=(f+4)%s;c[f]=(l[u]*o[d]-o[u]*l[d])/8}return{N:s,len:e,step:e/s,x:r,z:a,tx:l,tz:o,k:c}})(),yn=vn.len;function gn(i){if(i<-se+110)return{x:se+i,z:oi,tx:1,tz:0,k:0};let t=vn.N,e=i/vn.step;e=(e%t+t)%t;let n=e|0,s=(n+1)%t,r=e-n;return{x:mn(vn.x[n],vn.x[s],r),z:mn(vn.z[n],vn.z[s],r),tx:vn.tx[n],tz:vn.tz[n],k:vn.k[n]}}var Mc=1.8,jd=(i,t)=>{for(let e of ki){let n=(i-e.x0)/(e.x1-e.x0);if(!(n<=-Mc/e.L||n>1)){for(let s of e.zs)if(Math.abs(t-s)<=e.w)return n<0?n*e.L*.4:e.h*Math.pow(n,1.6)}}return-9},Qd=(i,t,e)=>{let n=-9;for(let s of ki){let r=(i-s.x0)*s.D;r>-e&&r<s.L+e&&Math.abs(t-s.cz)<s.H+e&&(n=Math.max(n,s.h*Math.pow(Ce((r+e)/s.L),1.6)))}return n},gu=i=>i<0?De:i<12?De*(1-ai(0,12.5,i))-.02:-9,tp=(()=>{let i=gn(214),t=[];for(let e of[-ri,ri])t.push([se,oi+e,1.8],[i.x-i.tz*e,i.z+i.tx*e,1.7]);return t})(),bc=(()=>{let i=[];for(let t=-se+22;t<yn-se+100;t+=11){let e=gn(t);if(t>0&&t>yn-se+88)break;let n=Math.abs(e.k)>.02;for(let s of[-1,1]){let r=e.x-e.tz*s*ri,a=e.z+e.tx*s*ri;if(i.some(o=>Math.hypot(o[0]-r,o[1]-a)<6))continue;t<-se+80&&s<0;let l=0;for(let o=0;o<vn.N;o+=3)Math.hypot(vn.x[o]-r,vn.z[o]-a)<ri-1.2&&(l=1);l||i.push([r,a,0])}}for(let[t,e]of[[60,17.2],[82,15],[104,19.5],[205,17.2],[228,14],[250,20.5],[352,79],[318,71],[176,72],[140,66],[104,79]])i.push([t,e,1]);return i})(),ep=(()=>{let i=[],t=(e,n,s=3,r=5)=>{for(let a=0;a<s;a++){let l=gn(e+a*r);i.push([l.x-l.tz*n,l.z+l.tx*n])}};return t(-se+118,-5.5),t(-se+118,7),t(-se+222,5.5),t(-se+262,-6),t(-se+338,0),t(28,-3),t(72,4),t(112,-4.5),t(152,4.5),t(268,-5),t(312,4),t(352,-4),t(396,4),t(440,3),i})(),Sc=[[-se+182,-3.5],[-se+326,3.5],[98,-3],[242,3],[506,-3]].map(([i,t])=>{let e=gn(i);return[e.x-e.tz*t,e.z+e.tx*t,Math.atan2(e.tz,e.tx)]});var l1=2.3,wc=1.85,Is=3,Fb=(Is-1)*yn,c1=23.5,Ec=9.8,Kn={B:{n:"BACKFLIP",d:.92,p:100},F:{n:"FRONT FLIP",d:.92,p:110},L:{n:"BARREL ROLL",d:.78,p:80},R:{n:"BARREL ROLL",d:.78,p:80},S:{n:"SUPERMAN",d:.95,p:130}},ja=[{n:"Easy",v:.8,trick:.3,rub:.1},{n:"Medium",v:.885,trick:.6,rub:.08},{n:"Hard",v:.945,trick:.9,rub:.05}],Ka=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};function h1(i){let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Tc=class{constructor({player:t=0,level:e=1,seed:n=1,order:s=null,auto:r=!1}={}){this.t=-4,this.level=ja[e],this.r=h1(n),this.player=t,this.auto=r,this.ev=[],this.done=0;let a=s||[1,2,0,3];this.R=a.map((l,o)=>({k:o,ai:r||o!==t,x:-4,z:Xr[l],lane:Xr[l],y:De,vx:0,vy:0,vz:0,yaw:0,yr:0,pitch:0,roll:0,lean:0,air:0,jump:null,trick:null,turbo:.25,boost:0,wo:0,score:0,P:-se-4,lap:0,pos:o+1,fin:0,lapT:[],best:0,off:0,wrong:0,wayT:0,offT:0,stuckT:0,goodP:-se+20,hiP:-se,rst:0,ghost:0,resets:0,wet:0,contact:1,land:9,landV:0,in:{t:0,b:0,st:0,tb:0,trick:null},want:Xr[l]-17.25,skill:.99+.018*this.r(),nextT:0,plan:[],draft:0,tricks:{},wipes:0,cans:0,rings:0,speed:0,trickRot:0})),this.buoys=bc.map(l=>({x:l[0],z:l[1],ox:0,oz:0,vx:0,vz:0,hit:9,kind:l[2]})),this.cans=ep.map(l=>({x:l[0],z:l[1],t:0})),this.rings=Sc.map(l=>({x:l[0],z:l[1],a:l[2],t:0}))}emit(t,e,n={}){this.ev.push({type:t,k:e.k,...n})}ground(t,e,n){let s=Jn(e,n,this.t),r=jd(e,n);return r>t.y+.45&&t.splashed&&(r=-9),{y:Math.max(s,r,gu(e)),solid:r>s||gu(e)>s}}step(t){this.t+=t;for(let n of this.R)(n.ai||n.fin)&&this.think(n,t),this.ride(n,t);if(this.contacts(t),this.t>0)for(let n of this.R)n.rst>0||this.ramps(n,t);[...this.R].sort((n,s)=>(n.fin||1e9)-(s.fin||1e9)||s.P-n.P).forEach((n,s)=>{n.pos!==s+1&&this.t>2&&s+1<n.pos&&this.emit("pass",n,{pos:s+1}),n.pos=s+1})}ride(t,e){let n=t.in,s=this.t>=0;if(t.land+=e,!s){t.vx=t.vz=0,t.y=De,t.speed=0;return}if(t.ghost>0&&(t.ghost-=e),t.rst>0&&this.resetting(t,e))return;let r=t.rst>0,a=t.wo>0||r;t.wo>0&&(t.wo-=e);let l=a?0:n.t,o=a?0:n.b,c=a?0:n.st,h=Math.cos(t.yaw),f=Math.sin(t.yaw),u=t.vx*h+t.vz*f,d=-t.vx*f+t.vz*h,p=t.fin>0;n.tb&&!a&&!p&&(t.boost>0?t.turbo>0:t.turbo>.08)&&!t.jump?(t.boost||this.emit("turbo",t),t.boost=Math.min(1,t.boost+e*4),t.turbo=Math.max(0,t.turbo-e*.27)):t.boost=Math.max(0,t.boost-e*2.2),t.kick>0&&(t.kick-=e);let m=c1*(1+.33*(t.kick>0?1:t.boost))*(t.mul||1)*(1+.05*t.draft);if(t.off>0&&(m*=mn(1,.6,Ce(t.off/3))),!t.air||t.gap<.5){let S=p?6:14;l>0?u+=u<m*l?S*l*(1.08-(u/m/l)**2)*e*(t.boost>.3||t.kick>0?1.7:1):-(u-m*l)*1.1*e:u-=u*.45*e,u>m&&(u-=(u-m)*.9*e),o&&(u-=(u>1?13:5)*o*e,u<-5&&(u=-5));let I=u>=-1&&u<3.5&&l>0?.44:u/(Math.abs(u)+4.5),T=1+.45*o;t.yr+=(c*1.62*I*T-t.yr)*Math.min(1,7*e),u-=Math.abs(t.yr)*Math.max(u,0)*.1*e,t.x<12.5&&t.P<-300&&(t.yr=0,t.yaw=0,d=0),t.yaw=Ka(t.yaw+t.yr*e)}else t.yr*=Math.exp(-3*e),t.yaw=Ka(t.yaw+c*.35*e),d+=c*4.5*e;if(!t.air||t.gap<.5){let S=Math.cos(t.yaw),I=Math.sin(t.yaw),T=u*h-d*f,C=u*f+d*h,D=T*S+C*I,w=-T*I+C*S,N=Math.abs(w)*(1-Math.exp(-(o?2.2:3.4)*e));D+=N*.45*Math.sign(D||1),w-=Math.sign(w)*N,t.vx=D*S-w*I,t.vz=D*I+w*S}else t.vx=u*h-d*f,t.vz=u*f+d*h;if(r){let S=Math.exp(-4*e);t.vx*=S,t.vz*=S}let x=gn(t.P),M=-(t.x-x.x)*x.tz+(t.z-x.z)*x.tx;if(t.lat=M,t.off=Math.max(0,Math.abs(M)-ri-.6),t.off>0&&t.x>14){let S=-Math.sign(M)*Math.min(t.off*5,9)*e;if(t.vx+=-x.tz*S,t.vz+=x.tx*S,t.off>5){let I=(-x.tz*t.vx+x.tx*t.vz)*Math.sign(M);I>0&&(t.vx+=x.tz*I*Math.sign(M),t.vz-=x.tx*I*Math.sign(M))}}let y=this.ground(t,t.x,t.z);t.x+=t.vx*e,t.z+=t.vz*e,t.maxP>-se+22&&t.x<14&&(t.x=14,t.vx<0&&(t.vx=0));let v=this.ground(t,t.x,t.z);t.gap=t.y-v.y;let E=t.vy;if(!t.air){let S=(v.y-t.y)/e,I=v.solid||y.solid?Ec:19;if(y.solid&&!v.solid&&t.x>13&&t.y-v.y>.3){let T=ki.reduce((D,w)=>Math.abs(w.x1-t.x)<Math.abs(D.x1-t.x)?w:D),C=Math.abs(T.x1-T.x0);if(Math.abs(T.x1-t.x)<1.5&&Math.sign(T.x1-T.x0)*t.vx>0){let D=Math.abs(t.vx);t.vy=Ce(T.h*1.6/C*D*.86,1.5,12.8),t.y=T.h,t.air=1,t.onRamp=0;let w=(t.vy+Math.sqrt(t.vy**2+2*Ec*T.h))/Ec;t.jump={t:0,T:w,n:0,pts:0,list:[],vy:t.vy},this.emit("lip",t,{T:w}),t.ai&&this.planTricks(t,w)}else t.air=1,t.vy=0}else S<t.vy-I*e-.001&&t.y-v.y>.06?(t.air=1,t.vy=Math.min(t.vy,4.5)):(t.vy=Ce(S,-12,14),t.y=v.y)}if(t.air&&(t.vy-=(t.jump?Ec:16)*e,t.y+=t.vy*e,t.jump&&(t.jump.t+=e),t.y<=v.y)){t.y=v.y;let S=-t.vy;t.air=0,t.landV=S,t.jump?this.touchdown(t,S):S>2.6&&(t.land=0,this.emit("hop",t,{v:S})),t.vy=0,t.jump=null}if(t.contact=!t.air||t.gap<.12?1:0,t.wet=t.contact&&!v.solid&&t.x>11?1:0,t.lap===0&&!t.splashed&&t.x>11.4&&(t.splashed=1,t.land=0,t.landV=6,this.emit("splash",t,{v:6})),t.jump){let S=t.jump;if(n.trick&&!t.trick&&S.t>.05&&(t.trick={id:n.trick,t:0},this.emit("trick",t,{id:n.trick})),t.trick){t.trick.t+=e;let I=Kn[t.trick.id];if(t.trick.t>=I.d){let T=S.list.filter(D=>D===t.trick.id).length,C=Math.round(I.p*(1+.35*S.list.length)*(T?.6:1));S.list.push(t.trick.id),S.pts+=C,this.emit("trickDone",t,{id:t.trick.id,p:C,n:S.list.length}),t.trick=null}}}n.trick=null;let b=t.vx*Math.cos(t.yaw)+t.vz*Math.sin(t.yaw);t.speed=Math.hypot(t.vx,t.vz);let g;t.air&&t.jump?g=mn(Math.atan2(t.vy,Math.max(b,5))*.85,.06,ai(.55,1,t.jump.t/t.jump.T)):v.solid?g=Math.atan2(t.vy,Math.max(b,4))*.95:g=Ce(t.vy*.045,-.22,.22)+.075*Ce(b/20)+.07*t.boost-.1*o*Ce(b/12),t.land<.6&&!t.air&&(g+=-.16*Math.sin(t.land*10)*Math.exp(-t.land*4)*Ce(t.landV/8)),t.pitch+=(g-t.pitch)*Math.min(1,(v.solid||t.jump?16:9)*e),t.lean+=((t.air?c*.18:Ce(t.yr*.42*Ce(b/12),-.62,.62))-t.lean)*Math.min(1,7*e),t.wo>0&&(t.spin=(t.spin||0)+e),this.progress(t,e),t.draft=0;for(let S of this.R)if(S!==t&&!t.air){let I=S.x-t.x,T=S.z-t.z,C=I*Math.cos(t.yaw)+T*Math.sin(t.yaw),D=Math.abs(-I*Math.sin(t.yaw)+T*Math.cos(t.yaw));C>3&&C<14&&D<1.8&&S.speed>12&&(t.draft=1,t.turbo=Math.min(1,t.turbo+e*.05))}}touchdown(t,e){let n=t.jump,s=!1;if(t.trick){let r=Kn[t.trick.id];if(t.trick.t/r.d<.8)s=!0;else{let a=Math.round(r.p*(1+.35*n.list.length)*.8);n.list.push(t.trick.id),n.pts+=a,this.emit("trickDone",t,{id:t.trick.id,p:a,n:n.list.length,close:1})}}if(t.trick=null,t.land=0,s){t.wo=1.35,t.spin=0,t.vx*=.3,t.vz*=.3,t.wipes++,this.emit("wipe",t,{v:e+4});return}if(n.pts){t.score+=n.pts,t.turbo=Math.min(1,t.turbo+n.pts/330);for(let r of n.list)t.tricks[r]=(t.tricks[r]||0)+1;t.kick=.55,this.emit("bank",t,{p:n.pts,n:n.list.length,v:e})}this.emit("land",t,{v:e})}progress(t,e){let n=t.P;if(n<-se+110)n=t.x-se,t.dir=Math.cos(t.yaw),n>=-se+110&&(n=-se+110);else{let a=1e9,l=n;for(let c=-7;c<=7;c+=.5){let h=gn(n+c),f=(h.x-t.x)**2+(h.z-t.z)**2;f<a&&(a=f,l=n+c)}let o=gn(l);l+=Ce((t.x-o.x)*o.tx+(t.z-o.z)*o.tz,-.5,.5),n=Math.max(l,-se+111),t.dir=Math.cos(t.yaw)*o.tx+Math.sin(t.yaw)*o.tz}let s=t.vx*Math.cos(t.yaw)+t.vz*Math.sin(t.yaw);this.lost(t,e);let r=t.maxP??-1e9;if(t.P=n,n>r){t.maxP=n;let a=Math.floor(n/yn)+1;if(a>t.lap&&n>=0&&!t.fin){let l=t.lapT.length?t.lapT.reduce((o,c)=>o+c,0):0;t.lapT.push(this.t-l),t.lap=a,a>=Is?(t.fin=this.t,this.done++,this.emit("finish",t,{place:this.done})):this.emit("lap",t,{lap:a+1,time:this.t-l})}}}contacts(t){let e=this.R;for(let n=0;n<4;n++)for(let s=n+1;s<4;s++){let r=e[n],a=e[s],l=a.x-r.x,o=a.z-r.z,c=Math.hypot(l,o)||.01;if(c<1.75&&Math.abs(r.y-a.y)<1.1&&!(r.rst>0||a.rst>0||r.ghost>0||a.ghost>0)&&r.x>13&&a.x>13){let h=l/c,f=o/c,u=(1.75-c)/2;r.x-=h*u,r.z-=f*u,a.x+=h*u,a.z+=f*u;let d=(a.vx-r.vx)*h+(a.vz-r.vz)*f;if(d<0){let p=d*.8;r.vx+=h*p,r.vz+=f*p,a.vx-=h*p,a.vz-=f*p,d<-1.5&&this.emit("knock",r,{o:a.k,v:-d})}}}for(let n of e)for(let s of tp){let r=n.x-s[0],a=n.z-s[1],l=Math.hypot(r,a)||.01;if(l<s[2]&&n.y<8){let o=r/l,c=a/l;n.x+=o*(s[2]-l),n.z+=c*(s[2]-l);let h=n.vx*o+n.vz*c;h<0&&(n.vx-=o*h*1.4,n.vz-=c*h*1.4,h<-3&&this.emit("bump",n,{v:-h}))}}for(let n of this.buoys){n.hit+=t;for(let s of e){if(s.y>1.4)continue;let r=n.x+n.ox-s.x,a=n.z+n.oz-s.z,l=Math.hypot(r,a);if(l<1.25){let o=Math.max(s.speed,3);n.vx=s.vx*.5+r/(l||1)*o*.35,n.vz=s.vz*.5+a/(l||1)*o*.35,n.hit>.6&&s.speed>4&&(s.vx*=.93,s.vz*=.93,this.emit("buoy",s,{})),n.hit=0}}n.hit<6&&(n.vx+=(-n.ox*5-n.vx*1.7)*t,n.vz+=(-n.oz*5-n.vz*1.7)*t,n.ox+=n.vx*t,n.oz+=n.vz*t)}for(let n of this.rings){if(n.t>0){n.t-=t;continue}for(let s of e)if(!(s.rst>0)&&s.y<2.4&&(s.x-n.x)**2+(s.z-n.z)**2<4.8){n.t=5,s.turbo=1,s.rings++,this.emit("ring",s,{x:n.x,z:n.z});break}}for(let n of this.cans){if(n.t>0){n.t-=t;continue}for(let s of e)if(!(s.rst>0)&&s.y<1.7&&(s.x-n.x)**2+(s.z-n.z)**2<3.2){n.t=7,s.turbo=Math.min(1,s.turbo+.13),s.cans++,this.emit("can",s,{x:n.x,z:n.z});break}}}ramps(t,e){for(let n of ki){let s=n.D,r=(t.x-n.x0)*s,a=t.z-n.cz,l=Math.abs(a),o=r<1.6?.85:.55*Math.abs(Math.cos(t.yaw))+1.5*Math.abs(Math.sin(t.yaw))+.08;if(r<-11||r>n.L+1.5||l>n.H+o)continue;let c=r>n.L?n.h:r>0?n.h*Math.pow(r/n.L,1.6):0,h=t.vx*s,f=a<0?-1:1,u=n.zs[0];for(let _ of n.zs)Math.abs(t.z-_)<Math.abs(t.z-u)&&(u=_);let d=u+Ce(t.z-u,-n.w+.75,n.w-.75),p=(_,m)=>{let x=_-t.z;if(!x)return;t.z+=Ce(x,-m*e,m*e);let M=Math.sign(x);t.vz*M<0&&(t.vz*=Math.exp(-14*e));let y=Math.cos(t.yaw)*s>0?s>0?0:Math.PI:s>0?Math.PI:0;Math.sin(t.yaw)*M<0&&!t.air&&(t.yaw=Ka(t.yaw+Ka(y-t.yaw)*Math.min(1,7*e)),t.yr*=Math.exp(-9*e))};r<1.6?h>2&&t.y<1.3&&Math.abs(t.vz)<Math.abs(t.vx)*.8&&p(l>n.H?n.cz+f*(n.H+o):d,7*ai(-11,-3,r)):r<=n.L&&t.y>=c-.45&&l<=n.H?(!t.air||t.y<c+.3)&&p(d,16):t.y<c-(l>n.H?-.1:.45)&&(r>n.L-1&&h<.5?(t.x+=s*Math.min(n.L+1.5-r,14*e),h<-1&&(h<-3&&this.bump(t,-h),t.vx*=-.25)):r<=n.L&&(t.vz*f<-3&&this.bump(t,Math.abs(t.vz)),p(n.cz+f*(n.H+o),20),t.vz*f<0&&(t.vz=0)))}}bump(t,e){(!t.bumpT||this.t-t.bumpT>.5)&&(this.emit("bump",t,{v:e}),t.bumpT=this.t)}lost(t,e){if(t.fin||this.t<1||!t.splashed||t.rst>0||(t.off<1&&t.dir>.3&&(t.goodP=t.P),t.hiP=Math.max(t.hiP,t.P),t.jump))return;let n=(s,r,a)=>t[s]=a?t[s]+e*r:Math.max(0,t[s]-e*2);n("wayT",1,t.dir<-.25&&(t.speed>1.5||t.in.t>0)),n("offT",1,t.off>2.2),n("stuckT",1,t.in.t>0&&t.speed<2&&!(t.wo>0)),(t.wayT>1||t.offT>1||t.off>5||t.stuckT>1.6||t.hiP-t.P>20)&&this.reset(t)}reset(t){t.rst>0||t.fin||(t.rst=l1,t.resets++,t.wayT=t.offT=t.stuckT=0,this.emit("reset",t))}resetting(t,e){let n=t.rst;if(t.rst-=e,t.rst>wc)return!1;n>wc&&this.place(t);let s=gn(t.P);return t.y=Jn(t.x,t.z,this.t),t.pitch+=(Ce(.04*Math.sin(this.t*3),-.1,.1)-t.pitch)*Math.min(1,8*e),t.lean*=Math.exp(-6*e),t.gap=0,t.wet=t.contact=1,t.in.trick=null,t.rst<=0&&(t.rst=0,t.ghost=1.5,t.vx=s.tx*7,t.vz=s.tz*7),!0}place(t){let e=Math.max(t.goodP,-se+20),n=gn(e),s=()=>ki.some(r=>{let a=(n.x-r.x0)*r.D;return a>-22&&a<r.L+3&&Math.abs(n.z-r.cz)<r.H+8});for(let r=0;r<60&&s();r++)n=gn(--e);Object.assign(t,{P:e,goodP:e,hiP:e,x:n.x,z:n.z,yaw:Math.atan2(n.tz,n.tx),vx:0,vz:0,vy:0,yr:0,speed:0,air:0,jump:null,trick:null,wo:0,spin:0,boost:0,kick:0,draft:0,off:0,lat:0,lean:0,roll:0,pitch:0,dir:1}),t.y=Jn(t.x,t.z,this.t),this.emit("placed",t)}planTricks(t,e){let n=this.level;t.plan=[];let s=e-.22,r=["B","L","R","S","F"],a=t.k===0?["S","B","F"]:t.k===1?["L","B","B"]:r;for(;;){let l=a[this.r()*a.length|0];if(s<Kn[l].d+.04){this.r()<.035&&s>.5&&t.ai&&!t.fin&&t.plan.push(l);break}if(this.r()>n.trick)break;t.plan.push(l),s-=Kn[l].d+.05}}think(t,e){let n=t.in,s=this.level;if(this.t<0){n.t=0;return}if(n.t=1,n.b=0,n.tb=0,t.fin)n.t=.42,t.mul=1;else if(t.ai){let _=this.R[this.player],m=this.auto?0:_.P-t.P;t.mul=s.v*t.skill*(1+Ce(m*.0022,-s.rub,s.rub))}if(t.jump){n.st=0,!t.trick&&t.plan.length&&t.jump.t>.12&&(n.trick=t.plan.shift());return}let r=Math.max(t.speed,4),a=t.P;if(t.nextT-=e,t.nextT<=0){t.nextT=1.2+this.r()*2;let _=gn(a+40);t.want=Ce(-Math.sign(_.k)*-Math.min(1,Math.abs(_.k)*30)*5+(this.r()-.5)*7+(t.k-1.5)*1.2,-7,7)}let l=t.want,o=(a%yn+yn)%yn,c=a<0?a+se:o>yn-se?o-yn+se:-1;for(let _ of ki){let m=_.x1<_.x0,x=m?c<0&&o>60?t.x-_.x0:-1:c>=0?_.x0-c:-1;if(x>-14&&x<62&&Math.abs(t.x-_.x0)<75){let M=_.zs[(t.k+(t.lap||0))%_.zs.length];_.zs.length===1&&(M+=(t.k-1.5)*1.3);let y=gn(a+Math.max(x,0));l=m?-(M-72):M-17.25;break}}for(let _ of this.R)if(_!==t&&!t.air){let m=_.P-a;m>0&&m<9&&Math.abs(_.lat-t.lat)<2&&_.speed<t.speed+1&&(l+=(_.lat>0?-1:1)*3)}let h=7+r*.5,f=gn(a+h),u=f.x-f.tz*l,d=f.z+f.tx*l,p=Ka(Math.atan2(d-t.z,u-t.x)-t.yaw);n.st=Ce(p*2.6,-1,1),Math.abs(p)>.62&&r>16&&(n.b=.5),Math.abs(gn(a+h*1.4).k)<.014&&Math.abs(p)<.14&&(t.turbo>.45||t.boost>0)&&!t.fin&&(n.tb=1)}};var ke=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},hn=(i,t,e,n,s,r,a,l,o)=>{i-=n,t-=s,e-=r;let c=Math.hypot(i/a,t/l,e/o),h=Math.hypot(i/a/a,t/l/l,e/o/o);return h<1e-6?-Math.min(a,l,o):c*(c-1)/h},kn=(i,t,e,n,s,r,a,l=1)=>{let o=s[0]-n[0],c=s[1]-n[1],h=s[2]-n[2],f=i-n[0],u=t-n[1],d=e-n[2],p=Math.min(1,Math.max(0,(f*o+u*c+d*h)/(o*o+c*c+h*h)));return Math.hypot(f-o*p,u-c*p,(d-h*p)*l)-(r+(a-r)*p)};function qr(i,t,e,n){let s=[0,1,2].map(M=>Math.ceil((e[M]-t[M])/n)+1),[r,a,l]=s,o=new Float32Array(r*a*l),c=0;for(let M=0;M<l;M++)for(let y=0;y<a;y++)for(let v=0;v<r;v++)o[c++]=i(t[0]+v*n,t[1]+y*n,t[2]+M*n);let h=(M,y,v)=>M+r*(y+a*v),f=new Int32Array(r*a*l).fill(-1),u=[],d=[];for(let M=0;M<l-1;M++)for(let y=0;y<a-1;y++)for(let v=0;v<r-1;v++){let E=0,b=0,g=0,S=0,I=(C,D,w)=>o[h(v+C,y+D,M+w)],T=(C,D,w,N,U,z)=>{let B=I(C,D,w),$=I(N,U,z);if(B<0!=$<0){let X=B/(B-$);E+=C+(N-C)*X,b+=D+(U-D)*X,g+=w+(z-w)*X,S++}};for(let C=0;C<2;C++)for(let D=0;D<2;D++)T(0,C,D,1,C,D),T(C,0,D,C,1,D),T(C,D,0,C,D,1);S&&(f[h(v,y,M)]=u.length/3,u.push(t[0]+(v+E/S)*n,t[1]+(y+b/S)*n,t[2]+(M+g/S)*n))}let p=(M,y,v,E,b)=>{M<0||y<0||v<0||E<0||(b?d.push(M,y,v,M,v,E):d.push(M,v,y,M,E,v))};for(let M=1;M<l-1;M++)for(let y=1;y<a-1;y++)for(let v=1;v<r-1;v++){let E=o[h(v,y,M)]<0;E!==o[h(v+1,y,M)]<0&&p(f[h(v,y-1,M-1)],f[h(v,y,M-1)],f[h(v,y,M)],f[h(v,y-1,M)],E),E!==o[h(v,y+1,M)]<0&&p(f[h(v-1,y,M-1)],f[h(v-1,y,M)],f[h(v,y,M)],f[h(v,y,M-1)],E),E!==o[h(v,y,M+1)]<0&&p(f[h(v-1,y-1,M)],f[h(v,y-1,M)],f[h(v,y,M)],f[h(v-1,y,M)],E)}let _=new Float32Array(u.length),m=n*.4;for(let M=0;M<u.length;M+=3){let[y,v,E]=[u[M],u[M+1],u[M+2]],b=i(y+m,v,E)-i(y-m,v,E),g=i(y,v+m,E)-i(y,v-m,E),S=i(y,v,E+m)-i(y,v,E-m),I=Math.hypot(b,g,S)||1;_[M]=b/I,_[M+1]=g/I,_[M+2]=S/I}let x=new ye;return x.setAttribute("position",new Zt(u,3)),x.setAttribute("normal",new Pe(_,3)),x.setIndex(d),x}var en=(i,t,e)=>new O(i,t,e),li={pelvis:en(0,.84,0),belly:en(0,.95,0),chest:en(0,1.05,0),head:en(0,1.31,0),sh:en(.165,1.235,0),el:en(.405,1.235,0),wr:en(.625,1.235,0),hip:en(.085,.8,0),kn:en(.09,.43,0),an:en(.09,.08,0)},u1=14;function ap(i,t){return(e,n,s)=>{let r=Math.abs(e),a=hn(e,n,s,0,.84,-.005,i?.152:.142,.115,.108);if(a=ke(a,hn(e,n,s,0,.985,0,i?.108:.13,.15,i?.085:.1),.07),a=ke(a,hn(e,n,s,0,1.135,0,i?.132:.168,.125,i?.095:.112),.07),i&&(a=ke(a,hn(r,n,s,.056,1.125,.062,.054,.054,.05),.03)),a=ke(a,kn(r,n,s,[0,1.225,0],[.15,1.232,0],.052,i?.047:.058),.05),a=ke(a,kn(e,n,s,[0,1.2,0],[0,1.36,.01],.052,.05),.03),a=ke(a,kn(r,n,s,[.15,1.235,0],[.405,1.235,0],i?.046:.06,i?.037:.046),.04),a=ke(a,kn(r,n,s,[.405,1.235,0],[.625,1.235,0],i?.037:.047,.029),.02),t)a=ke(a,hn(r,n,s,.69,1.232,.005,.058,.045,.052),.02);else{a=ke(a,hn(r,n,s,.675,1.235,0,.05,.024,.042),.015);for(let c=0;c<4;c++)a=ke(a,kn(r,n,s,[.7,1.235,-.03+c*.02],[.765-(c%3?0:.012),1.235,-.036+c*.024],.0135,.012),.006);a=ke(a,kn(r,n,s,[.66,1.235,.035],[.71,1.24,.068],.015,.012),.012)}let l=kn(r,n,s,[.085,.8,0],[.09,.43,0],i?.084:.08,.054);l=ke(l,kn(r,n,s,[.09,.43,0],[.09,.3,-.012],.052,.052),.03),l=ke(l,kn(r,n,s,[.09,.3,-.012],[.09,.08,0],.05,.034),.03),l=ke(l,hn(r,n,s,.093,.038,.05,.046,.036,.105),.03),a=ke(a,l,.03);let o=hn(e,n,s,0,1.525,0,.178,.195,.175);return o=ke(o,hn(e,n,s,0,1.435,.03,.145,.105,.13),.08),o=ke(o,hn(e,n,s,0,1.475,.188,.026,.024,.032),.018),o=ke(o,hn(r,n,s,.182,1.49,-.005,.022,.046,.034),.012),ke(a,o,.02)}}var as=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e));function _u(i){let t=i.attributes.position,e=t.count,n=new Float32Array(e*4),s=new Float32Array(e*4);for(let r=0;r<e;r++){let a=t.getX(r),l=t.getY(r),o=a>=0,c=Math.abs(a),h={},f=(g,S)=>{S>.001&&(h[g]=(h[g]||0)+S)},u=l>1?as(.125,.19,c):0;l>1.31&&(u=0);let d=(1-as(.76,.86,l))*(1-u),p=1-u-d,_=as(.37,.44,c);f(o?4:6,u*(1-_)),f(o?5:7,u*_);let m=1-as(.38,.48,l),x=1-as(.06,.11,l);f(o?8:11,d*(1-m)),f(o?9:12,d*m*(1-x)),f(o?10:13,d*m*x);let M=as(.88,.98,l),y=as(.98,1.1,l),v=as(1.28,1.34,l);f(0,p*(1-M)),f(1,p*M*(1-y)),f(2,p*y*(1-v)),f(3,p*v);let E=Object.entries(h).sort((g,S)=>S[1]-g[1]).slice(0,4),b=0;E.forEach(g=>b+=g[1]),E.forEach((g,S)=>{n[r*4+S]=+g[0],s[r*4+S]=g[1]/b})}return i.setAttribute("bI",new Pe(n,4)),i.setAttribute("bW",new Pe(s,4)),i}function Ps(i,t,e){return _u(qr(ap(i,e),[-.8,-.02,-.23],[.8,1.75,.25],t))}function op(i,t){let e=ap(i,!0);return _u(qr((n,s,r)=>{let a=Math.abs(n),l=e(n,s,r)-.034;return l=Math.max(l,s-1.262,.9-s,a-(.165+.02*as(1.1,1.2,s))),l=Math.max(l,.082-Math.hypot(n,(s-1.27)*1,r*.8-.03)),l},[-.27,.86,-.23],[.27,1.3,.25],t))}function lp(i){return _u(qr((t,e,n)=>{let s=Math.abs(t),r=hn(t,e,n,0,.86,-.005,.165,.125,.13);return r=ke(r,kn(s,e,n,[.085,.8,0],[.1,.5,0],.1,.092),.05),Math.max(r,e-.95,.5-e)},[-.27,.46,-.2],[.27,1,.2],i))}function no(i,t){let e=(r,a,l,o)=>Math.sin(r*o)*Math.sin(a*o*1.1+1)*Math.sin(l*o*.9+2),n=(r,a,l,o)=>hn(r,a,l,0,1.525,0,.178+o,.195+o,.175+o);return qr({short:(r,a,l)=>Math.max(n(r,a,l,.018)+e(r,a,l,60)*.006,-(a-1.555-Math.max(0,-l)*2+(l>0,0))-(l<.02?.12:0)),spiky:(r,a,l)=>{let o=Math.max(n(r,a,l,.016),1.57-a-(l<.04?.13:0));for(let c=0;c<16;c++){let h=c*2.4,f=.035+.0095*c,u=Math.cos(h)*f,d=Math.sin(h)*f*.95-.01,p=1.525+.19*Math.sqrt(Math.max(0,1-(u*u+d*d)/.032));o=ke(o,kn(r,a,l,[u,p-.02,d],[u*1.35+.01,p+.075,d*1.25-.05],.043,.007),.025)}return o},long:(r,a,l)=>{let o=Math.max(n(r,a,l,.022),1.585-a-(l<.03?.15:0)-(Math.abs(r)>.13?.07:0));return o=ke(o,Math.max(hn(r,a,l,0,1.4,-.09,.19,.27,.095),l-.035),.04),o+Math.sin(r*70)*.004},pony:(r,a,l)=>{let o=Math.max(n(r,a,l,.019),1.6-a-(l<.05?.14:0)-(l<0?.08:0));return o=ke(o,hn(r,a,l,0,1.63,-.185,.045,.045,.045),.015),o+Math.sin(r*60)*.003},bun:(r,a,l)=>{let o=Math.max(n(r,a,l,.018),1.6-a-(l<.05?.14:0)-(l<0?.08:0));return ke(o,hn(r,a,l,0,1.75,-.05,.075,.07,.075),.02)},afro:(r,a,l)=>Math.max(hn(r,a,l,0,1.6,-.03,.27,.25,.25)+e(r,a,l,75)*.009,-hn(r,a,l,0,1.47,.17,.165,.15,.2))}[i],[-.32,1.1,-.32],[.32,1.9,.3],t)}function Lc(i){return qr((t,e,n)=>ke(kn(t,e,n,[0,0,0],[0,-.02,-.16],.035,.058),kn(t,e,n,[0,-.02,-.16],[0,-.07,-.38],.058,.008),.03)+Math.sin(t*110)*.003,[-.09,-.16,-.42],[.09,.08,.06],i)}var os=()=>new re,Yr=en(),Qa=en(),xu=en();function eo(i,t,e){return Qa.copy(i).normalize(),Yr.crossVectors(t,Qa),Yr.lengthSq()<1e-8&&Yr.crossVectors(xu.set(.31,.2,.9),Qa),Yr.normalize(),xu.crossVectors(Yr,Qa),e.makeBasis(Yr,Qa,xu)}var Ic={};{let i=(t,e,n)=>Ic[t]=eo(e,n,os()).clone().transpose();i("armL",en(1,0,0),en(0,0,-1)),i("armR",en(-1,0,0),en(0,0,-1)),i("leg",en(0,-1,0),en(0,0,1))}var Zr=i=>en(-li[i].x,li[i].y,li[i].z),np={sh:Zr("sh"),el:Zr("el"),wr:Zr("wr"),hip:Zr("hip"),kn:Zr("kn"),an:Zr("an")},Ac=os(),Rc=os(),to=new Nn;function rs(i,t,e,n){return i.copy(t).setPosition(0,0,0),Ac.makeTranslation(-e.x,-e.y,-e.z),i.multiply(Ac),Ac.makeTranslation(n.x,n.y,n.z),i.premultiply(Ac),i}function ip(i,t,e,n,s){let r=t.clone().sub(i),a=r.length(),l=(e+n)*.998;a>l&&(a=l),a=Math.max(a,Math.abs(e-n)+.02),r.normalize();let o=(e*e-n*n+a*a)/(2*a),c=Math.sqrt(Math.max(0,e*e-o*o)),h=s.clone().addScaledVector(r,-s.dot(r)).normalize();return{mid:i.clone().addScaledVector(r,o).addScaledVector(h,c),end:i.clone().addScaledVector(r,a)}}var Rn=Array.from({length:u1},os);function Dc(i,t){let e=os().makeRotationFromEuler(to.set(...i.pr,"YXZ")),n=os().makeRotationFromEuler(to.set(i.pr[0]+i.cr[0],i.pr[1]+i.cr[1],i.pr[2]+i.cr[2],"YXZ")),s=os().makeRotationFromEuler(to.set(i.pr[0]+i.cr[0]*.5,i.pr[1]+i.cr[1]*.5,i.pr[2]+i.cr[2]*.5,"YXZ")),r=os().makeRotationFromEuler(to.set(...i.hr,"YXZ"));rs(Rn[0],e,li.pelvis,i.pelvis);let a=li.belly.clone().applyMatrix4(Rn[0]);rs(Rn[1],s,li.belly,a);let l=li.chest.clone().applyMatrix4(Rn[1]);rs(Rn[2],n,li.chest,l);let o=li.head.clone().applyMatrix4(Rn[2]);rs(Rn[3],r,li.head,o);let c=(f,u)=>{let d=f==="L",p=d?li:np,_=p.sh.clone().applyMatrix4(Rn[2]),m=d?i.hl:i.hrh,x=d?i.el:i.er,M=ip(_,m,.24,.22,x),y=M.mid.clone().sub(_),v=M.end.clone().sub(M.mid),E=Ic["arm"+f];rs(Rn[u],eo(y,x,Rc).clone().multiply(E),p.sh,_),rs(Rn[u+1],eo(v,x,Rc).clone().multiply(E),p.el,M.mid)};c("L",4),c("R",6);let h=(f,u)=>{let d=f?li:np,p=d.hip.clone().applyMatrix4(Rn[0]),_=f?i.fl:i.fr,m=f?i.kl:i.kr,x=ip(p,_,.37,.35,m),M=x.mid.clone().sub(p),y=x.end.clone().sub(x.mid);rs(Rn[u],eo(M,m,Rc).clone().multiply(Ic.leg),d.hip,p),rs(Rn[u+1],eo(y,m,Rc).clone().multiply(Ic.leg),d.kn,x.mid),rs(Rn[u+2],os().makeRotationFromEuler(to.set(i.fp||0,(f?1:-1)*(i.fy??.15),0,"YXZ")),d.an,x.end)};h(!0,8),h(!1,11);for(let f of Rn)f.premultiply(t);return Rn}var kb=en(),Cc=50,Pc=class{constructor(t){this.max=t,this.data=new Float32Array(Cc*t*4),this.tex=new ii(this.data,Cc,t,pn,sn),this.tex.needsUpdate=!0}set(t,e,n){let s=this.data,r=t*Cc*4;for(let a of e){let l=a.elements;for(let o=0;o<3;o++)s[r++]=l[o],s[r++]=l[4+o],s[r++]=l[8+o],s[r++]=l[12+o]}r=(t*Cc+42)*4,s.set(n,r)}},f1=`attribute vec4 bI,bW;attribute float aId;uniform highp sampler2D bT;varying vec3 vRest;
flat varying vec4 q0,q1,q2,q3,q4,q5;
mat4 bM(float b){int x=int(b)*3,y=int(aId);vec4 a=texelFetch(bT,ivec2(x,y),0),c=texelFetch(bT,ivec2(x+1,y),0),d=texelFetch(bT,ivec2(x+2,y),0);
return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 sk;`,sp="sk=bM(bI.x)*bW.x;if(bW.y>0.)sk+=bM(bI.y)*bW.y;if(bW.z>0.)sk+=bM(bI.z)*bW.z;if(bW.w>0.)sk+=bM(bI.w)*bW.w;",vu=`
float n2(vec2 p){return texture2D(nT,p).r;}
vec3 paint(vec3 p,out float ro){
 vec3 skin=q0.rgb,top=q1.rgb,bot=q2.rgb,acc=q3.rgb;float st=q0.a,sb=q1.a,mo=q2.a,blink=q3.a;float kind=q4.w;ro=.62;
 vec3 c=skin;float ax=abs(p.x);
 float neck=step(.075+max(0.,1.24-p.y)*.3,length(p.xz*vec2(1.,.9)));
 if(kind>1.5){ // vest
  ro=.55;c=top;float s=abs(p.y-1.02);if(s<.017||abs(p.y-1.11)<.017){c=vec3(.03);if(ax<.03&&p.z>0.)c=acc;}
  if(ax<.006&&p.z>0.)c=vec3(.02);
  if(ax>.10&&ax<.125)c=vec3(.95);
  if(p.z<0.&&ax<.09&&abs(p.y-1.09)<.09)c=vec3(.95);
  if(p.y<.925||p.y>1.25)c=vec3(.04);
  return c;}
 if(kind>.5){ // rider body + shorts
  if(p.y>.9&&p.y<1.285&&ax<.60&&neck>0.){c=bot;if(ax>.2)c=mix(bot,vec3(.96),step(.5,fract((ax-.2)*5.)) *step(.27,ax)*step(ax,.40));}
  if(p.y<=.97&&p.y>.45){c=acc;if(ax>.13)c=mix(acc,top,step(abs(p.z+(.7-p.y)*.35),.035));if(p.y<.525)c=top;}
  if(ax>.60&&p.y>1.1&&p.y<1.35){c=vec3(.035);if(ax<.63)c=top;}
  if(p.y<.13){c=vec3(.05);if(p.y<.022)c=top;}
 }else{
  float pat=n2(p.xy*1.9+q4.xy);float stripe=step(.5,fract(p.y*13.));
  bool B=false;
  if(sb<.5){if(p.y>.5&&p.y<.925&&ax<.4){c=bot;B=true;if(q4.z>.6)c=mix(bot,acc,smoothstep(.52,.56,pat));else if(ax>.125)c=acc;if(p.y>.90||p.y<.52)c=acc;}}
  else if(sb<1.5){if(p.y<.92&&p.y>.735+.95*ax){c=bot;B=true;if(p.y>.905)c=acc;}}
  else {if(p.y>.62&&p.y<.93&&ax<.4){c=bot;B=true;if(p.y>.905)c=acc;}}
  if(p.y>.9&&p.y<1.3&&neck>0.&&!B){
   if(st<.5){}
   else if(st<1.5){if(ax<.125+max(0.,1.16-p.y)*1.5&&(p.y<1.19||ax>.055)){c=top;if(q4.z<.35)c=mix(top,acc,stripe);}}
   else if(st<2.5){if(ax<.30){c=top;if(q4.z<.3)c=mix(top,acc,stripe);if(ax>.285||p.y<.925)c=acc;if(q4.z>.65&&p.z>0.&&length(p.xy-vec2(0.,1.1))<.06)c=acc;}}
   else if(st<3.5){float d=length(vec2(ax-.056,p.y-1.122));if(ax<.17&&((p.z>0.&&d<.056)||abs(p.y-1.092)<.011||(abs(ax-.07)<.008&&p.y>1.12)))c=top;if(p.z>.03&&d<.056&&d>.047)c=acc;}
   else if(st<4.5){if(p.y<1.165&&ax<.17||(abs(ax-.075)<.014&&p.y>1.1)){c=top;if(q4.z>.5)c=mix(top,acc,smoothstep(.53,.56,pat));}}
   else {if(ax<.32){c=mix(top,acc,smoothstep(.5,.53,pat));c=mix(c,vec3(1.,.95,.8),smoothstep(.62,.64,n2(p.yx*2.7+.3)));if(p.z>0.&&ax<.008)c*=.5;}}
  }
  if(st>3.5&&st<4.5&&B)c=q4.z>.5?mix(top,acc,smoothstep(.53,.56,pat)):top;
  if(p.y<.016)c=acc;
 }
 if(p.y>1.33&&p.z>0.){ // face
  vec2 f=vec2(ax,p.y-1.525);
  c=mix(c,vec3(.95,.32,.25),.28*smoothstep(.05,.0,length((f-vec2(.105,-.065))*vec2(.8,1.))));
  vec2 e=f-vec2(.066,-.006);float sx=sign(p.x);
  float bl=mix(1.,.1,blink);float de=length(e/vec2(.037,.050*bl));
  float w=fwidth(de)*.8;
  float lash=length((e-vec2(.0,.005))/vec2(.0415,.0535*bl));
  c=mix(c,vec3(.03,.015,.015),1.-smoothstep(1.-w,1.+w,lash));
  if(blink<.6){c=mix(c,vec3(.97),1.-smoothstep(1.-w,1.+w,de));
   vec2 g=vec2(p.x-sx*.066,f.y+.006)-vec2(-sx*.006,0.)-q5.xy*vec2(.011,.013);
   float di=length(g);float a=1.-smoothstep(1.-w,1.+w,de);
   c=mix(c,mix(q5.z>.5?vec3(.05,.35,.55):vec3(.22,.10,.04),vec3(.02),smoothstep(.021,.012,di)*.0+step(di,.0135)),a*(1.-smoothstep(.0235,.0255,di)));
   c=mix(c,vec3(1.),a*(1.-smoothstep(.006,.008,length(g-vec2(.008,.010)))));}
  float br=q5.w; // brow angle
  vec2 b=f-vec2(.068,.075+mo*.012);b.y-= (b.x)*br-b.x*b.x*7.;
  c=mix(c,q4.xyz*0.+vec3(.07,.035,.02),(1.-smoothstep(.008,.0105,abs(b.y)))*step(abs(b.x),.038));
  // mouth
  vec2 mm=f-vec2(0.,-.095);float mw=.052+.012*mo;float yy=mm.y-mm.x*mm.x*6.;
  float up=.006,lo=-(.008+.062*mo)*(1.-pow(min(mm.x/mw,1.),2.));
  if(mm.x<mw){if(yy<up&&yy>lo-.006){c=vec3(.30,.05,.05);if(yy<up-.003&&yy>lo){c=vec3(.33,.03,.04);if(yy>-.014)c=vec3(.98);if(yy<lo+.022*mo)c=vec3(.9,.35,.35);}}}
 }
 return c;}`;function rp(i,t,e){let n=e?new Ss({depthPacking:qa}):new we({roughness:.6});return n.side=e?Fe:Fi,n.onBeforeCompile=s=>{s.uniforms.bT={value:i.tex},s.uniforms.nT={value:t},s.vertexShader=f1+`
`+s.vertexShader.replace("#include <beginnormal_vertex>",sp+"vec3 objectNormal=mat3(sk)*normal;").replace("#include <begin_vertex>",(e?sp:"")+"vec3 transformed=(sk*vec4(position,1.)).xyz;vRest=position;{int y=int(aId);q0=texelFetch(bT,ivec2(42,y),0);q1=texelFetch(bT,ivec2(43,y),0);q2=texelFetch(bT,ivec2(44,y),0);q3=texelFetch(bT,ivec2(45,y),0);q4=texelFetch(bT,ivec2(46,y),0);q5=texelFetch(bT,ivec2(47,y),0);}"),e||(s.fragmentShader="uniform sampler2D nT;varying vec3 vRest;flat varying vec4 q0,q1,q2,q3,q4,q5;"+vu+`
`+s.fragmentShader.replace("#include <color_fragment>","float ro;diffuseColor.rgb=paint(vRest,ro);").replace("#include <roughnessmap_fragment>","float roughnessFactor=ro;").replace("#include <opaque_fragment>",`{float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*rim*.55;}
#include <opaque_fragment>`))},n.customProgramCacheKey=()=>"ppl"+!!e,n}function cp(i,t,e,n){let s=new Si;s.index=t.index;for(let l in t.attributes)s.setAttribute(l,t.attributes[l]);let r=new On(new Float32Array(n),1);r.setUsage(is),s.setAttribute("aId",r),s.instanceCount=0;let a=new $t(s,rp(i,e));return a.customDepthMaterial=rp(i,e,!0),a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,a.ids=r,a}function $r(i,t,e){let n=[],s=[],r=i(e[0]).length,a=(o,c,h)=>n.push(...o,...c,...h),l=e.map(o=>{let c=i(o);return[c.map(h=>[h[0],h[1],o]),c.map(h=>[-h[0],h[1],o])]});for(let o=0;o<e.length-1;o++)for(let c=0;c<r-1;c++){let h=l[o][0][c],f=l[o][0][c+1],u=l[o+1][0][c+1],d=l[o+1][0][c];a(h,f,u),a(h,u,d),h=l[o][1][c],f=l[o][1][c+1],u=l[o+1][1][c+1],d=l[o+1][1][c],a(h,u,f),a(h,d,u)}for(let[o,c]of[[0,1],[e.length-1,0]])for(let h=0;h<r-1;h++){let f=l[o][0][h],u=l[o][0][h+1],d=l[o][1][h+1],p=l[o][1][h];c?(a(f,d,u),a(f,p,d)):(a(f,u,d),a(f,d,p))}return n}function Jr(i,t=.72){let e=i.length/9,n=[],s=new Map,r=c=>i.slice(c,c+3).map(h=>Math.round(h*2e3)).join();for(let c=0;c<e;c++){let h=c*9,f=new O(i[h+3]-i[h],i[h+4]-i[h+1],i[h+5]-i[h+2]),u=new O(i[h+6]-i[h],i[h+7]-i[h+1],i[h+8]-i[h+2]);n.push(f.cross(u));for(let d=0;d<3;d++){let p=r(h+d*3);(s.get(p)||s.set(p,[]).get(p)).push(c)}}let a=n.map(c=>c.clone().normalize()),l=[];for(let c=0;c<e;c++)for(let h=0;h<3;h++){let f=new O;for(let u of s.get(r(c*9+h*3)))a[u].dot(a[c])>t&&f.add(n[u]);f.lengthSq()<1e-14&&f.copy(a[c]),f.normalize(),l.push(f.x,f.y,f.z)}let o=new ye;return o.setAttribute("position",new Zt(i,3)),o.setAttribute("normal",new Zt(l,3)),o}var Kr=(i,t,e)=>Array.from({length:e+1},(n,s)=>$n(i,t,s/e));function up(i){let t=new Wn,e=[-1.55,-1,-.3,.4,.9,1.25,1.5,1.68],n=w=>Ja(e.map((N,U)=>[N,w[U]])),s=n([.52,.57,.59,.57,.48,.35,.19,.03]),r=n([0,0,0,.02,.08,.19,.34,.5]),a=n([.1,.1,.1,.13,.21,.32,.44,.53]),l=n([.36,.36,.37,.41,.48,.545,.59,.6]),o=Jr($r(w=>{let N=s(w),U=r(w),z=a(w),B=l(w);return[[0,U],[N*.4,$n(U,z,.5)-.004],[N*.8,z],[N*.9,$n(z,B,.45)],[N,B-.05]]},5,Kr(-1.55,1.68,40))),c=Jr($r(w=>{let N=s(w),U=l(w);return[[N*.96,U-.075],[N+.022,U-.06],[N+.03,U-.02],[N+.015,U+.02],[N*.93,U+.03]]},5,Kr(-1.57,1.7,40))),h=Jr($r(w=>{let N=s(w),U=l(w),z=w<.55?1:0;return[[N*.95,U+.025],[N*.86,U+.03],[N*.8,U+.025-.05*Ee((.75-w)*4)],[0,U+.02-.05*Ee((.75-w)*4)]]},4,Kr(-1.55,1.66,40))),f=[-1.42,-1.2,-.6,0,.32,.55,.8,1.1,1.4,1.6],u=w=>Ja(f.map((N,U)=>[N,w[U]])),d=u([.2,.23,.22,.24,.31,.37,.4,.33,.2,.06]),p=u([.6,.66,.7,.72,.84,.98,.95,.82,.7,.62]),_=(w,N,U,z,B=9)=>Array.from({length:B+1},($,X)=>{let tt=X/B*Math.PI/2;return[w*Math.pow(Math.cos(tt),z),$n(N,U,Math.pow(Math.sin(tt),z))]}).map(($,X)=>X==B?[0,U]:$),m=Jr($r(w=>_(d(w),l(Ee(w,-1.55,1.6))-.03,p(w),.62),10,Kr(-1.42,1.6,44)),.6),x=Ja([[-1.32,.7],[-1,.8],[-.72,.86],[-.45,.8],[-.1,.8],[.22,.86],[.3,.8]]),M=Ja([[-1.32,.13],[-1,.2],[-.5,.19],[0,.17],[.3,.13]]),y=Jr($r(w=>_(M(w),.62,x(w),.55),10,Kr(-1.32,.3,30)),.5),v=ss(2048,768,(w,N,U)=>{let z=$=>($+1.75)/3.5*N,B=$=>U-$/1.1*U;w.fillStyle=i.white,w.fillRect(0,0,N,U),w.fillStyle=i.main,w.beginPath(),w.moveTo(z(-1.75),B(.3)),w.lineTo(z(-.5),B(.24)),w.lineTo(z(.5),B(.62)),w.lineTo(z(1.75),B(.72)),w.lineTo(z(1.75),B(1.1)),w.lineTo(z(-1.75),B(1.1)),w.fill(),w.fillStyle=i.acc,w.beginPath(),w.moveTo(z(-1.75),B(.27)),w.lineTo(z(-.45),B(.205)),w.lineTo(z(.55),B(.575)),w.lineTo(z(1.75),B(.685)),w.lineTo(z(1.75),B(.73)),w.lineTo(z(.5),B(.64)),w.lineTo(z(-.5),B(.265)),w.lineTo(z(-1.75),B(.32)),w.fill(),w.fillStyle=i.dark,w.fillRect(0,B(.115),N,U),w.fillStyle=i.white;for(let $=0;$<3;$++)w.beginPath(),w.moveTo(z(.62+$*.11),B(.98)),w.lineTo(z(.68+$*.11),B(.98)),w.lineTo(z(.95+$*.11),B(.72)),w.lineTo(z(.89+$*.11),B(.72)),w.fill()}),E=w=>{let N=w.attributes.position,U=new Float32Array(N.count*2);for(let z=0;z<N.count;z++)U[z*2]=(N.getZ(z)+1.75)/3.5,U[z*2+1]=N.getY(z)/1.1;return w.setAttribute("uv",new Pe(U,2)),w},b=new Ur({map:v,roughness:.32,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1}),g=(w,N)=>{let U=new $t(w,N);return U.castShadow=U.receiveShadow=!0,t.add(U),U};g(E(o),b),g(E(m),b);let S=new de;S.add(c,"#15171c"),S.add(h,"#23262d"),S.add(y,"#1a1b20",[0,0,0],[0,0,0],[1,1,1],(w,N,U,z)=>Math.abs(Math.abs(w)-.085)<.012?new Yt(i.acc):z),S.add(ie(.1,.12,.14,16),"#2b2e35",[0,.17,-1.6],[Math.PI/2,0,0]),S.add(ie(.075,.075,.16,16),"#050505",[0,.17,-1.62],[Math.PI/2,0,0]),S.add(At(.5,.05,.14),"#15171c",[0,.4,-1.62]),S.add(ie(.045,.07,.3,12),"#15171c",[0,1,.34],[-.45,0,0]),S.add(At(.17,.07,.12),i.main,[0,1.135,.27],[-.3,0,0]);for(let w of[-1,1])S.add(ie(.017,.017,.26,8),"#c9ced6",[w*.16,1.13,.25],[0,w*.18,w*1.45]),S.add(ie(.024,.024,.14,10),"#0b0b0d",[w*.335,1.145,.215],[0,w*.18,w*1.5]),S.add(me(.03,10,8),i.acc,[w*.41,1.15,.2]),S.add(At(.15,.085,.05),"#15171c",[w*.4,.99,.72],[0,-w*.15,0]),S.add(At(.05,.03,.1),"#15171c",[w*.345,.94,.7]),S.add(At(.02,.05,.34),"#0c0d10",[w*.395,.75,.72],[.25,0,0]),S.add(At(.16,.012,.9),"#3a3f49",[w*.42,.375,-.45]);let I=Jr($r(w=>{let N=(w-.52)/.26,U=.93+.2*Math.sqrt(Ee(1-N))+.02;return _(.25*Math.sqrt(Ee(N*1.5+.25)),.86,U,.8,7)},8,Kr(.52,.775,10)),.4);g(I,new Ur({color:"#0a1016",roughness:.08,clearcoat:1,envMapIntensity:1.6})),t.add(S.mesh({roughness:.55}));let T=ss(256,256,w=>{w.clearRect(0,0,256,256),w.fillStyle="#fff",w.beginPath(),w.ellipse(128,128,124,124,0,0,7),w.fill(),w.fillStyle="#111",w.font="900 190px Saira Extra Condensed",w.textAlign="center",w.textBaseline="middle",w.fillText(i.num,128,138)}),C=ss(512,128,w=>{w.clearRect(0,0,512,128),w.fillStyle=i.nameCol||"#fff",w.font="italic 900 124px Saira Extra Condensed",w.textAlign="center",w.textBaseline="middle",w.fillText(i.name,256,70)}),D=w=>new we({map:w,transparent:!0,alphaTest:.05,roughness:.35,polygonOffset:!0,polygonOffsetFactor:-2});for(let w of[-1,1]){let N=new $t(new qs(.135,24),D(T));N.position.set(w*.408,.8,.98),N.rotation.set(0,w*(Math.PI/2-.32),0),N.rotation.order="YXZ",N.rotation.x=-.32,N.position.x=w*.4,t.add(N),N=new $t(new Ue(.62,.155),D(C)),N.position.set(w*.578,.235,-.55),N.rotation.order="YXZ",N.rotation.set(.2,w*Math.PI/2,0),t.add(N)}return t}var Hi=Math.PI,jr=(i,t,e)=>new O(i,t,e);function Nc(i,t=.42,e=.72){return i.onBeforeCompile=n=>{n.vertexShader=`varying float vUp;varying vec3 sP;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
{vec4 q=vec4(position,1.);vec3 n=normal;
#ifdef USE_INSTANCING
q=instanceMatrix*q;n=mat3(instanceMatrix)*n;
#endif
q=modelMatrix*q;sP=q.xyz;vUp=normalize(mat3(modelMatrix)*n).y;}`),n.fragmentShader=`varying float vUp;varying vec3 sP;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float sn=smoothstep(${t.toFixed(2)},${e.toFixed(2)},vUp+.10*sin(sP.x*3.1+sin(sP.z*2.3)*1.7)*sin(sP.z*2.7+sP.y*1.9));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.95,1.),sn);`)},i.customProgramCacheKey=()=>"sn"+t+e,i}var Ti=["#ff3a2a","#ffc23a","#39e36b","#3aa0ff","#ff5ab4"].map(pe),ls=pe("#ffb45a"),io=class{constructor(){this.p=[],this.c=[],this.n=0}dot(t,e,n,s=ls,r=1){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b,r),this.n++}string(t,e,n,s,r,a=1){for(let l=0;l<n;l++){let o=(l+.5)/n;this.dot(t[0]+(e[0]-t[0])*o,t[1]+(e[1]-t[1])*o-s*4*o*(1-o),t[2]+(e[2]-t[2])*o,r?ls:Ti[(this.n+l)%5],a)}}build(t){let e=new ye;e.setAttribute("position",new Zt(this.p,3)),e.setAttribute("col",new Zt(this.c,4));let n={t:{value:0},h:{value:800}},s=new Ma(e,new Qe({uniforms:n,transparent:!0,depthWrite:!1,blending:js,vertexShader:"attribute vec4 col;uniform float t,h;varying vec3 c;varying float w;void main(){vec4 q=modelViewMatrix*vec4(position,1.);float id=dot(position,vec3(7.3,3.1,5.7));float k=.85+.45*sin(t*2.6+id*9.);float d=max(-q.z,.1);gl_Position=projectionMatrix*q;float s=.80*col.a*h*projectionMatrix[1][1]*.5/d,m=2.6;w=min(1.,.25+s/m)*smoothstep(.6,2.5,d);gl_PointSize=min(max(s,m),h*.12);c=col.rgb*k*mix(1.,.8,smoothstep(80.,260.,d));}",fragmentShader:"varying vec3 c;varying float w;void main(){float d=length(gl_PointCoord-.5)*2.;float core=1.-smoothstep(.14,.30,d),halo=pow(max(0.,1.-d),2.6);gl_FragColor=vec4((c*4.+1.6)*core*w+c*halo*1.25*w,1.);}"}));return s.frustumCulled=!1,s.renderOrder=4,s.onBeforeRender=r=>{let a=r.getRenderTarget();n.h.value=a?a.height:800,s.material.uniformsNeedUpdate=!0},t.add(s),this.U=n,s}};function fp(){let i=new de;i.add(ie(.035,.045,.16,7),"#5a3a26",[0,.07,0]);let t=6;for(let e=0;e<t;e++){let n=.13+e*.135,s=.34*(1-e/t)**.85+.035,r=.25-.012*e,a=11,l=[];for(let c=0;c<a*2;c++){let h=c/(a*2)*2*Hi+e,f=(c+1)/(a*2)*2*Hi+e,u=c%2?s:s*.74,d=c%2?s*.74:s,p=c%2?-.03:.015,_=c%2?.015:-.03,m=[Math.cos(h)*u,n+p,Math.sin(h)*u],x=[Math.cos(f)*d,n+_,Math.sin(f)*d];l.push(0,n+r,0,...x,...m),l.push(0,n+.05,0,...m,...x)}let o=new ye;o.setAttribute("position",new Zt(l,3)),o.computeVertexNormals(),i.add(o,e%2?"#1f6b45":"#195a3b")}return i.geo()}function yu(i,t,e,n,s,r,a){for(let l=0;l<r;l++){let o=(l+.5)/r,c=.15+o*.78,h=.33*(1-o)**.9+.02,f=o*s**.35*18;i.dot(t+Math.cos(f)*h*s,e+c*s,n+Math.sin(f)*h*s,Ti[l%5],a)}}function nr(i,t="#e0201c",e=16,n=9,s=1){let r=[[0,1.69],[.004,1.775],[.03,1.86],[.095,1.925],[.185,1.925],[.262,1.86],[.292,1.755]],a=.8,l=-.6,o=new Dr(r.map(p=>jr(p[0],p[1],0))),c=[],h=p=>{let _=p/n,m=o.getPoint(_),x=o.getTangent(_),M=s*(.176*(1-_)**.72+.022),y=[];for(let v=0;v<=e;v++){let E=v/e*2*Hi,b=Math.cos(E)*M,g=Math.sin(E)*M,S=m.x-x.y*g,I=m.y+x.x*g;y.push([S*a-b*l,I,S*l+b*a])}return y},f=h(0);for(let p=1;p<=n;p++){let _=h(p);for(let m=0;m<e;m++)c.push(...f[m],..._[m],..._[m+1],...f[m],..._[m+1],...f[m+1]);f=_}let u=new ye;u.setAttribute("position",new Zt(c,3)),u.computeVertexNormals();{let p=u.attributes.position,_=u.attributes.normal,m=new Map,x=M=>[p.getX(M),p.getY(M),p.getZ(M)].map(y=>Math.round(y*2e3)).join();for(let M=0;M<p.count;M++){let y=x(M),v=m.get(y)||m.set(y,jr(0,0,0)).get(y);v.x+=_.getX(M),v.y+=_.getY(M),v.z+=_.getZ(M)}for(let M=0;M<p.count;M++){let y=m.get(x(M)).clone().normalize();_.setXYZ(M,y.x,y.y,y.z)}}i.add(u,t);let d=new qn(.168*s,.044,Math.max(5,e/2|0),e);d.rotateX(Hi/2),i.add(d,"#ffffff",[0,1.7,-.004],[-.16,0,0],[1,1.12,1.02]),i.add(me(.062,e,e*.6|0),"#ffffff",[.295*a,1.74,.295*l])}function dp(){let i=new de,t=new de;i.add(At(.86,.72,.86),"#fff"),i.add(At(.94,.2,.94),"#fff",[0,.36,0]),t.add(At(.2,.96,.965),"#fff",[0,0,0]),t.add(At(.965,.96,.2),"#fff",[0,0,0]);for(let e of[-1,1]){let n=new qn(.17,.06,8,18);t.add(n,"#fff",[e*.17,.6,0],[0,0,e*.5],[1.15,.8,1.3])}return t.add(me(.09,10,8),"#fff",[0,.52,0]),[i.geo(),t.geo()]}function pp(i){let t=Cs(5),e=new qn(1.55,.2,9,60);i.add(e,"#1f8f4a",[0,0,0],[0,0,0],[1,1,1],()=>pe("#1b7f42").lerp(pe("#49c96a"),t()));for(let n=0;n<90;n++){let s=t()*7,r=t()*7,a=1.55+Math.cos(r)*.17,l=new Ms(.09,.36,4);i.add(l,n%2?"#2aa455":"#176d39",[Math.cos(s)*a,Math.sin(s)*a,Math.sin(r)*.17],[r,s,t()*7])}for(let n=0;n<22;n++){let s=n/22*2*Hi,r=n%2?1:-1;i.add(me(.085,9,7),n%3?"#ff2f24":"#ffd23a",[Math.cos(s)*1.55,Math.sin(s)*1.55,r*.21])}for(let n of[-1,1])for(let s of[-1,1]){let r=new qn(.2,.085,8,16);i.add(r,"#ff2a20",[s*.27,-1.5,n*.2],[0,0,s*.45],[1.35,.85,1]),i.add(At(.15,.55,.05),"#e01d15",[s*.16,-1.86,n*.2],[0,0,s*.3])}for(let n of[-1,1])i.add(me(.13,10,8),"#ff5a4e",[0,-1.5,n*.24])}function mp(i,t,e,n,s,r){let a=Math.cos(s),l=Math.sin(s),o=(u,d,p,_=[0,0,0],m=[1,1,1])=>i.add(u,d,[t+(p[0]*a+p[2]*l)*r,e+p[1]*r,n+(-p[0]*l+p[2]*a)*r],[_[0],_[1]+s,_[2]],m.map(x=>x*r)),c="#f3f7ff";o(me(.62,20,14),c,[0,.5,0]),o(me(.45,20,14),c,[0,1.3,0]),o(me(.32,20,14),c,[0,1.92,0]);for(let u of[-1,1])o(me(.045,8,6),"#15171c",[u*.12,1.99,.285]),o(ie(.025,.035,.75,6),"#6b4630",[u*.68,1.5,0],[0,0,-u*1.05]);for(let u=0;u<3;u++)o(me(.045,8,6),"#15171c",[0,1.12+u*.17,.44-.02*Math.abs(u-1)]);let h=new Ms(.06,.36,8);h.rotateX(Hi/2),o(h,"#ff7a1a",[0,1.9,.44]);let f=new qn(.29,.08,8,20);f.rotateX(Hi/2),o(f,"#d8231d",[0,1.64,0]),o(At(.16,.5,.07),"#d8231d",[.16,1.38,.38],[-.2,0,.1]),o(ie(.42,.42,.05,18),"#1a1c24",[0,2.18,0]),o(ie(.26,.28,.42,18),"#1a1c24",[0,2.4,0]),o(ie(.285,.29,.09,18),"#d8231d",[0,2.25,0])}function gp(i,t){let e=Cs(11),n=new Si,s=new Ue(1,1);n.index=s.index,n.setAttribute("position",s.attributes.position);let r=new Float32Array(t*4).map(()=>e());n.setAttribute("a",new On(r,4)),n.instanceCount=t;let a={t:{value:0},c:{value:jr(0,0,0)},cv:{value:jr(0,0,0)}},l=new $t(n,new Qe({transparent:!0,depthWrite:!1,side:Fe,uniforms:a,vertexShader:`attribute vec4 a;uniform float t;uniform vec3 c,cv;varying vec2 u;varying float al;void main(){u=position.xy*2.;vec3 L=vec3(56.,22.,56.),v=vec3(.9+.5*a.w,-1.7-1.1*a.w,.5);vec3 b=a.xyz*L+v*t;b.x+=sin(t*1.1+a.w*40.)*.35;b.z+=cos(t*.9+a.w*70.)*.35;
  vec3 o=c-vec3(L.x*.5,0.,L.z*.5);o.y=max(c.y-7.,0.);vec3 p=o+mod(b-o,L);vec4 q=viewMatrix*vec4(p,1.);float d=-q.z;vec3 w=mat3(viewMatrix)*(v-cv)*.013;vec2 s=w.xy;float l=length(s);vec2 e=l>.0005?s/l:vec2(0.,1.),nn=vec2(-e.y,e.x);float sz=.05+.055*fract(a.w*17.);
  sz=max(sz,d*.0019);q.xy+=e*position.y*(sz+l)+nn*position.x*sz;gl_Position=projectionMatrix*q;al=smoothstep(1.3,3.2,d)*(1.-smoothstep(22.,30.,length(p-c)))*mix(1.,.5,min(1.,l*2.));}`,fragmentShader:"varying vec2 u;varying float al;void main(){float d=length(u);gl_FragColor=vec4(vec3(1.05,1.02,1.06),(1.-smoothstep(.45,1.,d))*al*.92);}"}));l.frustumCulled=!1,l.renderOrder=6,i.add(l);let o=jr(0,0,0),c=jr(0,0,0),h=0;return{M:l,frame(f,u,d){let p=f-h;h=f,d||p<=0||p>.2?a.cv.value.set(0,0,0):(c.copy(u).sub(o).divideScalar(p),c.length()>45&&c.set(0,0,0),a.cv.value.lerp(c,.5)),o.copy(u),a.t.value=f,a.c.value.copy(u)}}}function xp(i){let t=new de,e=new Wn,n="#7a4a2b",s="#4d2d1a",r=(o,c,h)=>{t.add(me(1,14,10),n,[o,0,c],[0,0,0],[.75,.38,.32]),t.add(ie(.13,.2,.8,8),n,[o+.72,.42,c],[0,0,-.6]),t.add(me(1,12,8),n,[o+1.1,.82,c],[0,0,-.25],[.34,.19,.17]),t.add(me(h?.1:.06,8,6),h?"#ff2a1c":"#201512",[o+1.42,.76,c]),t.add(ie(.03,.05,.22,6),"#fff",[o-.76,.14,c],[0,0,.7]);for(let f of[-1,1]){t.add(ie(.05,.045,.85,6),s,[o+.75,-.45,c+f*.15],[0,0,.9]),t.add(ie(.05,.045,.85,6),s,[o-.8,-.42,c+f*.15],[0,0,-.95]);for(let[u,d,p]of[[.95,1.2,.6],[.82,1.42,.34],[1.08,1.4,.34]])t.add(ie(.02,.03,p,5),"#d9c09a",[o+u,d,c+f*(.12+(d-1)*.35)],[f*.55,0,u<.9?.5:u>1?-.5:0])}};for(let o=0;o<4;o++)for(let c of[-1,1])o<3,r(3.6+o*2.5,c*.62,o==3&&c==1);t.add(At(2.3,.75,1.3),"#c81e1a",[0,.1,0]),t.add(At(.35,1.3,1.35),"#c81e1a",[-1.15,.55,0],[0,0,.22]),t.add(At(2.4,.1,1.4),"#ffd23a",[0,.5,0]),t.add(me(1,14,10),"#c81e1a",[1.2,.25,0],[0,0,0],[.5,.6,.62]);for(let o of[-1,1]){t.add(At(3.3,.09,.09),"#ffd23a",[.1,-.62,o*.6]),t.add(ie(.05,.05,.5,6),"#ffd23a",[-.7,-.4,o*.6]),t.add(ie(.05,.05,.5,6),"#ffd23a",[.7,-.4,o*.6]),t.add(ie(.018,.018,9.5,5),"#3a2418",[6.2,.3,o*.62],[0,0,Hi/2]);let c=new qn(.4,.05,6,14,Hi*1.1);t.add(c,"#ffd23a",[1.75,-.24,o*.6],[0,0,-1.6])}t.add(me(1,18,12),"#d8231d",[.1,1,0],[0,0,0],[.55,.68,.6]),t.add(me(.32,16,12),"#f0b48a",[.18,1.78,0]),t.add(me(1,14,10),"#fff",[.36,1.6,0],[0,0,0],[.26,.36,.3]);{let o=new de;nr(o,"#d8231d",12,7);let c=o.geo();t.add(c,"#fff",[.16,-1.35,0],[0,Hi/2,0],[1.95,1.95,1.95],(h,f,u,d,p)=>new Yt().fromBufferAttribute(c.attributes.color,p))}t.add(me(1,14,10),"#8a5a34",[-.85,1.15,0],[0,0,0],[.6,.85,.6]),t.add(At(.5,.5,.5),"#2fbf5a",[-.6,1.95,.1],[.2,.4,.2]),t.add(At(.4,.4,.4),"#ffd23a",[-1.05,1.95,-.2],[.4,.1,.5]);let a=t.mesh({roughness:.6,emissive:"#ffffff",emissiveIntensity:0});a.castShadow=!1,a.frustumCulled=!1,e.add(a);let l=new io;for(let o=0;o<70;o++){let c=o/70;l.dot(-1.6-c*17,-.3-c*1.6+Math.sin(o*2.1)*.55*c,Math.cos(o*3.7)*.9*c,ls,1.5*(1-c)+.2)}for(let o of[-1,1])for(let c=0;c<8;c++)l.dot(-1.1+c*.33,.58,o*.72,Ti[c%5],.8);return l.dot(3.6+7.5+1.45,.76,.62,Ti[0],2.4),l.build(e),i.add(e),{G:e,off:0,frame(o){let c=o*.115+2.15+this.off,h=245+175*Math.cos(c),f=40+95*Math.sin(c);e.position.set(h,27+3*Math.sin(o*.5),f),e.scale.setScalar(1.7),e.rotation.set(0,-Math.atan2(95*Math.cos(c),-175*Math.sin(c)),.06*Math.sin(o*1.4),"YXZ"),l.U.t.value=o}}}var _p=["#ffc21f","#ff5a4e","#17b3d6","#3ecf5e"],He=Math.PI,Cn=(i,t)=>{let e=Math.sin(i*.035)*1.2+Math.sin(i*.011+1)*1.5,n=t-e;return n>0?-n*.11-.02*n*Je(0,30,n):Math.min(-n*.085,2.6)+(n<-34?(-n-34)*.03:0)},ir=["#e8261f","#ffc83d","#1f9e52","#ffffff","#ff5a4e","#2fbf6a","#c81e3a"];function d1(i,t,e=8){let n=pe(i),s=pe(t);return(r,a,l)=>Math.floor((Math.atan2(l,r)/He+1)*e/2)%2?n:s}function so(i,t,e,n,s,r){return ss(1024,Math.round(1024*e/t),(a,l,o)=>{a.fillStyle=n,a.fillRect(0,0,l,o),a.fillStyle=s,a.font=`italic 900 ${o*.86}px Saira Extra Condensed`,a.textAlign="center",a.textBaseline="middle";let c=a.measureText(i).width,h=Math.min(1,l*.93/c);a.save(),a.translate(l/2,o*.55),a.scale(h,1),a.fillText(i,0,0),a.restore()})}function vp(i){let t=new we({vertexColors:!0,roughness:1});return t.onBeforeCompile=e=>{e.uniforms.nT={value:i.noise},e.vertexShader=`varying vec3 wP;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),e.fragmentShader=`varying vec3 wP;uniform sampler2D nT;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 hp=wP.xz*.012+wP.y*vec2(.009,.011);float fb=texture2D(nT,hp*.35).r,fg=texture2D(nT,hp*1.5).g,fh=texture2D(nT,hp*4.7).g;float tr=smoothstep(.40,.62,fg*.6+fh*.4);diffuseColor.rgb=mix(vec3(.88,.92,1.),vec3(.05,.17,.13),tr*smoothstep(4.,14.,wP.y)*(1.-.55*smoothstep(60.,105.,wP.y)));`)},t}function yp(i,t){let e=Cs(42),n=new io,s=[],r=(o,c)=>(c&&o.isMesh&&Nc(o.material),i.add(o),o);{let o=new Ue(1100,130,360,80);o.rotateX(-He/2),o.translate(180,0,-40);let c=o.attributes.position;for(let u=0;u<c.count;u++){let d=c.getX(u),p=c.getZ(u);c.setY(u,Cn(d,p)+(p<-3?.05*Math.sin(d*1.3+p)*Math.sin(p*1.7):0))}o.computeVertexNormals();let h=new we({color:"#eef3ff",roughness:.9});h.onBeforeCompile=u=>{u.uniforms.nT={value:t.noise},u.vertexShader=`varying vec3 wP;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),u.fragmentShader=`varying vec3 wP;uniform sampler2D nT;
`+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float n=texture2D(nT,wP.xz*.06).r,n3=texture2D(nT,wP.xz*.55).g;diffuseColor.rgb*=.90+.12*n+.12*(n3-.5);float wet=1.-smoothstep(.02,.30,wP.y+n*.14);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.50,.36),wet);`)};let f=r(new $t(o,h));f.receiveShadow=!0}{let o=new de;o.add(At(620,.5,7),"#c79a66",[200,2.9,-41]);for(let u=0;u<310;u++)o.add(At(.06,.02,7),"#8d6a45",[-110+u*2,3.16,-41]);for(let u=0;u<156;u++)o.add(At(.12,1,.12),"#fff",[-110+u*4,3.6,-37.7]);o.add(At(620,.09,.1),"#fff",[200,4.1,-37.7]),o.add(At(620,.06,.06),"#fff",[200,3.7,-37.7]);for(let u=0;u<155;u++)n.string([-110+u*4,4.12,-37.6],[-106+u*4,4.12,-37.6],7,.45,0,.9);let c=["#ff7f6b","#ffd166","#5cc8d8","#ff9ec4","#8fd694","#fff4e0","#b79bff","#ffb26b"];for(let u=0,d=-90;d<480;u++){let p=6+e()*4,_=c[e()*8|0];o.add(At(p,3.4,4.5),_,[d+p/2,4.8,-47.5]);let m=new Mi(.1,1,1,4,1);m.rotateY(He/4),o.add(m,["#fff","#e8573f","#2a9db0","#f2b632"][u%4],[d+p/2,7.2,-47.5],[0,0,0],[(p+1.6)*.71,1.7,4.6]),o.add(At(p*.7,1.4,.1),"#3a2f33",[d+p/2,4.9,-45.2]);let x=At(1,1,1),M=8;for(let y=0;y<M;y++)o.add(x,y%2?"#fff":c[(u*3+2)%8],[d+p/2-p*.4+p*.8*(y+.5)/M,5.9,-44.5],[.45,0,0],[p*.8/M,.06,1.7]);n.string([d-.7,6.35,-44.2],[d+p+.7,6.35,-44.2],Math.round(p*1.6),.12,u%2,1.1),n.string([d-.7,6.4,-44.2],[d+p/2,8.1,-47.3],5,.05,u%2,1.1),n.string([d+p+.7,6.4,-44.2],[d+p/2,8.1,-47.3],5,.05,u%2,1.1),d+=p+2.5+e()*7}let h=new de;for(let u=0,d=-140;d<560;u++){let p=16+e()*18,_=14+e()*30,m=["#fff6ea","#ffe0c7","#d9f1f2","#ffd9dc","#fbf0c6"][e()*5|0],x=-72-e()*24,M=Math.floor(_/3.4);o.add(At(p,_,14),m,[d+p/2,_/2+2,x]);for(let y=1;y<M;y++){o.add(At(p+.8,.28,1.6),"#ffffff",[d+p/2,2+y*3.4,x+7.6]),o.add(At(p-.8,1.9,.1),"#3c7f98",[d+p/2,2+y*3.4+1.5,x+7.04]);let v=p/3.4|0;for(let E=0;E<=v;E++)o.add(At(.7,3.2,.5),m,[d+p*E/v,2+y*3.4+1.7,x+7.1]);for(let E=0;E<v;E++)e()<.62&&h.add(At(p/v-.9,1.7,.1),["#ffb866","#ffd9a6","#f2a35a"][e()*3|0],[d+p*(E+.5)/v,2+y*3.4+1.5,x+7.12]);y%2&&n.string([d-.3,2+y*3.4+.35,x+8.5],[d+p+.3,2+y*3.4+.35,x+8.5],Math.round(p/1.6),0,(u+y)%4,2.2)}o.add(At(p*.5,2.4,8),"#ffffff",[d+p/2,_+3,x]),d+=p+6+e()*22}r(o.mesh({roughness:.8}),1);let f=h.mesh();f.material=new ts({vertexColors:!0}),f.material.color.setScalar(1.1),f.castShadow=!1,r(f)}{let o=new Ue(1700,360,150,34);o.rotateX(-He/2),o.translate(200,0,-300);let c=o.attributes.position,h=new Float32Array(c.count*3),f=(u,d)=>Math.sin(u*.011+1)*.5+Math.sin(u*.023+d*.013)*.3+Math.sin(u*.047-d*.03)*.14+Math.sin(u*.11+d*.09)*.06;for(let u=0;u<c.count;u++){let d=c.getX(u),p=c.getZ(u),_=Je(-120,-290,p)*(62+58*f(d,p))*(1+.35*Je(300,700,d));c.setY(u,Math.max(_,1)+(e()-.5)*4*Je(-130,-200,p));let m=pe("#4f9a4a").lerp(pe("#2f7d55"),Ee(.5+f(d*2.3,p*2.1)*.9)).multiplyScalar(.85+e()*.3);h.set([m.r,m.g,m.b],u*3)}o.setAttribute("color",new Pe(h,3)),o.computeVertexNormals(),r(new $t(o,vp(t)))}{let o=new de,c=0,h=0,f=9;for(let y=0;y<f;y++){let v=y/f;o.add(ie(.17-.075*v,.2-.075*v,1.02,8),y%2?"#a9825b":"#94704c",[1.5*v*v,.5+y*.97,0],[0,0,-.32*v])}let u=1.4,d=9;for(let y=0;y<13;y++){let v=y/13*He*2+y%2*.2,E=.25+.5*(y*7%5)/5,b=3.4+y*3%4*.25,g=[],S=[],I=11,T=D=>{let w=b*D*(1-.12*D);return[w,(1-E)*w*.55-1.05*(w*w)/b*.62*(1+E)]};for(let D=0;D<I;D++){let w=D/I,N=(D+1)/I,[U,z]=T(w),[B,$]=T(N),X=tt=>.78*Math.pow(Math.sin(He*Math.min(1,.12+tt*.88)),.7);for(let tt of[-1,1]){let ut=[U,z,0],ot=[B,$,0],Wt=[$n(U,B,.5)+.42,Math.min(z,$)-.24*X(w)-.05,tt*X((w+N)/2)],K=[U+.38,z-.2*X(w)-.05,tt*X(w)*.96],_t=(St,zt,lt)=>tt>0?g.push(...St,...lt,...zt):g.push(...St,...zt,...lt);_t(ut,ot,Wt),_t(ut,Wt,K)}}let C=new ye;C.setAttribute("position",new Zt(g,3)),C.computeVertexNormals(),o.add(C,y%2?"#3fa34d":"#5dbb4e",[u,d,0],[0,v,0])}for(let y=0;y<4;y++)o.add(me(.16,8,6),"#7a5230",[u+Math.cos(y*1.6)*.25,d-.2,Math.sin(y*1.6)*.25]);let p=o.geo(),_=new we({vertexColors:!0,roughness:.75,side:Fe}),m=[];for(let y=-110;y<500;y+=7+e()*10)m.push([y,-35.5-e()*1.5,.85+e()*.45]);for(let y=-90;y<470;y+=22+e()*26)m.push([y,-24-e()*7,.8+e()*.35]);for(let y=0;y<90;y++)m.push([-200+e()*800,-60-e()*8,1+e()*.5]);let x=new Bn(p,_,m.length),M=new an;m.forEach((y,v)=>{if(M.position.set(y[0],Math.max(Cn(y[0],y[1]),1)-.2,y[1]),M.rotation.set(0,e()*7,0),M.scale.setScalar(y[2]),M.updateMatrix(),x.setMatrixAt(v,M.matrix),y[1]>-40)for(let E=0;E<18;E++){let b=E/18,g=E*1.35,S=new O(1.5*b*b+Math.cos(g)*.24,.6+b*8,Math.sin(g)*.24).applyMatrix4(M.matrix);n.dot(S.x,S.y,S.z,v%3?ls:Ti[E%5],1)}}),x.receiveShadow=!0,x.frustumCulled=!1,Nc(_,.62,.95),r(x)}{let o=new de,c=(h,f,u,d)=>{let p=Cn(h,f);o.add(ie(.035,.035,2.5,6),"#fff",[h,p+1.2,f],[.08,0,.06]);let _=new Ms(1.45,.62,16,1,!0);o.add(_,u,[h+.12,p+2.45,f+.1],[.08,0,.06],[1,1,1],d1(u,d))};for(let h=0;h<170;h++){let f=-60+e()*470,u=-15-e()*16;if(f>172&&f<214&&u<-15||f>338&&f<392&&u<-13)continue;let d=ir[e()*7|0],p=e()<.6?"#ffffff":ir[e()*7|0];c(f,u,d,p),s.push([f,u,1.3]);let _=Cn(f+1.3,u+.6);o.add(At(.8,.03,1.8),ir[e()*7|0],[f+1.3,_+.03,u+.6],[.08,e()*.8-.4,0]),e()<.4&&(o.add(At(.65,.08,1.3),"#fff",[f-1.2,_+.32,u+.7]),o.add(At(.65,.08,.8),"#fff",[f-1.2,_+.58,u-.25],[.75,0,0]))}for(let h=-40;h<400;h+=5){let u=Cn(h,-2.2);o.add(ie(.04,.04,1.3,6),"#fff",[h,u+.6,-2.2]);for(let d=0;d<5;d++){let p=(d+.5)/5,_=u+1.15-.28*Math.sin(He*p),m=new ye;m.setAttribute("position",new Zt([-.3,0,0,.3,0,0,0,-.42,0,.3,0,0,-.3,0,0,0,-.42,0],3)),m.computeVertexNormals(),o.add(m,ir[(d+(h/5|0)*5)%6],[h+5*p,_,-2.2],[(e()-.5)*.6,0,0])}}r(o.mesh({side:Fe,roughness:.8}))}let a=[];{let o=new de;for(let c of[62,262]){let f=Cn(c,-11);for(let u of[-1,1])for(let d of[-1,1])o.add(ie(.09,.09,2.6,6),"#fff",[c+u*1.2,f+1.2,-11+d*1]);o.add(At(3.2,.16,2.8),"#e9e2d0",[c,f+2.4,-11]),o.add(At(2.3,1.7,1.9),"#ff5a4e",[c,f+3.3,-11-.3]),o.add(At(1.5,.8,.05),"#24414d",[c,f+3.5,-11+.67]),o.add(At(2.9,.15,2.7),"#fff",[c,f+4.25,-11-.1],[.08,0,0]),o.add(At(.05,1.2,.8),"#ffc83d",[c,f+4.9,-11])}for(let[c,h,f,u]of[[172,214,-16,9],[338,392,-14,11]]){let d=h-c,p=(c+h)/2,_=Cn(p,f);for(let M=0;M<u;M++){o.add(At(d,.55+M*.55,.95),M%2?"#e9edf2":"#ffffff",[p,_+.2+(.55+M*.55)/2,f-M*.95]),o.add(At(d,.06,.4),M%2?"#1fb6d5":"#ff5a4e",[p,_+.2+.55+M*.55+.03,f-M*.95-.25]);for(let y=c+.6;y<h-.4;y+=.78+e()*.3)e()<.93&&a.push([y,_+.2+.55+M*.55,f-M*.95+.12])}let m=_+6.5+u*.55,x=f-u*.95;for(let M=c;M<=h+.1;M+=d/6)o.add(ie(.12,.12,m-_,8),"#d5dbe2",[M,(m+_)/2,x]);for(let M=0;M<14;M++)o.add(At(d/14,.12,u*1.05),M%2?"#ffffff":"#ff5a4e",[c+d*(M+.5)/14,m,x+u*.42],[-.1,0,0])}for(let[c,h]of[[172,214],[338,392]]){let f=c<200?-16:-14,u=c<200?9:11,d=Cn((c+h)/2,f)+6.4+u*.55-.45;for(let p=c;p<h-1;p+=(h-c)/6)n.string([p,d+.1,f+.4],[p+(h-c)/6,d+.1,f+.4],11,.55,0,1.3)}r(o.mesh({roughness:.7}),1)}{let o=new de;o.add(At(12,.35,19.6),"#f4f6f8",[-6,De-.18,17.25]),o.add(At(12.1,.5,19.8),"#1b2a41",[-6,De-.62,17.25]);for(let h=0;h<4;h++)for(let f of[8.2,14.2,20.2,26.3])o.add(ie(.3,.3,8,10),"#c9d2dc",[-11+h*3.6,-1.6,f]);for(let[h,f]of Xr.map((u,d)=>[u,_p[d]])){let u=[];for(let _=0;_<24;_++){let m=_/24*12.6,x=(_+1)/24*12.6,M=De*(1-Je(0,12.5,m))-.03,y=De*(1-Je(0,12.5,x))-.03;for(let[v,E,b]of[[h-1.5,h+1.5,0]])u.push(m,M,v,x,y,E,x,y,v,m,M,v,m,M,E,x,y,E)}let p=new ye;p.setAttribute("position",new Zt(u,3)),p.computeVertexNormals(),o.add(p,"#ffffff",[0,0,0],[0,0,0],[1,1,1],(_,m,x)=>pe(f));for(let _ of[-1.55,1.55])for(let m=0;m<24;m++){let x=(m+.5)/24*12.6,M=De*(1-Je(0,12.5,x)),y=Math.atan2(De*(Je(0,12.5,x+.3)-Je(0,12.5,x-.3)),.6);o.add(At(.58,.34,.22),m%2?"#fff":f,[x,M+.08,h+_],[0,0,-y])}o.add(At(11,.03,2.6),f,[-6,De+.01,h]),o.add(At(.3,.035,2.6),"#fff",[-1.9,De+.015,h])}for(let h of[7.7,26.8])o.add(At(.35,5.4,.35),"#1b2a41",[-.9,De+2.7,h]);o.add(At(.5,1.5,19.4),"#1b2a41",[-.9,De+5.6,17.25]);for(let h=0;h<7;h++)o.add(At(.06,1.05,.06),"#fff",[-11.8+h*1.9,De+.5,7.6]),o.add(At(.06,1.05,.06),"#fff",[-11.8+h*1.9,De+.5,26.9]);for(let h of[7.6,26.9])o.add(At(11.6,.07,.07),"#fff",[-6.1,De+1.02,h]);r(o.mesh({roughness:.5}));for(let h of[-1,1]){let f=r(new $t(new Ue(8.6,1.2),new we({map:so("SPLASH GP",8.6,1.2,"#1b2a41","#ffffff"),roughness:.5})));f.position.set(-.9+h*.27,De+5.6,17.25),f.rotation.y=h*He/2}let c=new de;c.add(At(3,.2,18),"#c79a66",[-10.5,1.9,-1.4]);for(let h=0;h<6;h++)for(let f of[-1.3,1.3])c.add(ie(.12,.12,4,6),"#8d6a45",[-10.5+f,0,-8+h*2.6]);r(c.mesh(),1)}{for(let o of[-1,1])n.string([-.9+o*.3,De+6.42,7.6],[-.9+o*.3,De+6.42,26.9],36,0,0,1.1),n.string([-.9+o*.3,De+4.82,7.6],[-.9+o*.3,De+4.82,26.9],36,0,1,1);for(let o of[7.7,26.8])for(let c=0;c<14;c++)n.dot(-.9+Math.cos(c*1.3)*.3,De+.3+c*.36,o+Math.sin(c*1.3)*.3,Ti[c%5],1)}let l=[];for(let o=0;o<3;o++)for(let c of[1]){let h=new we({color:"#200",emissive:"#000",roughness:.3});for(let f of[-1,1])r(new $t(me(.34,20,14),h)).position.set(-.9+f*.28,De+4.45,17.25+(o-1)*.95);l.push(h)}{let o=new de;o.add(At(.5,.95,3.1),"#0c1220",[-.9,De+4.45,17.25]),r(o.mesh())}for(let o of ki)for(let[c,h]of o.zs.map((f,u)=>[f,o.zs.length>1?_p[u+1]:"#7a5cff"])){let f=new de,u=18,d=o.x1-o.x0,p=o.w,_=Math.sign(d),m=v=>o.h*Math.pow(Math.max(v,0),1.6),x=pe(h),M=pe("#fff");{let v=new ye,E=o.x0-_*Mc,b=-.04-.4*Mc;v.setAttribute("position",new Zt([E,b,c-p,E,b,c+p,o.x0,-.04,c+p,E,b,c-p,o.x0,-.04,c+p,o.x0,-.04,c-p],3)),v.computeVertexNormals(),f.add(v,"#fff")}for(let v=0;v<u;v++){let E=v/u,b=(v+1)/u,g=o.x0+d*E,S=o.x0+d*b,I=m(E)-.04,T=m(b)-.04,C=[],D=(N,U,z,B)=>C.push(...N,...U,...z,...N,...z,...B);D([g,I,c-p],[g,I,c+p],[S,T,c+p],[S,T,c-p]),D([g,-1,c+p],[S,-1,c+p],[S,T,c+p],[g,I,c+p]),D([S,-1,c-p],[g,-1,c-p],[g,I,c-p],[S,T,c-p]),v==u-1&&D([S,-1,c+p],[S,-1,c-p],[S,T,c-p],[S,T,c+p]);let w=new ye;w.setAttribute("position",new Zt(C,3)),w.computeVertexNormals(),f.add(w,h,[0,0,0],[0,0,0],[1,1,1],()=>v%6<3?x:M)}for(let v of[-1,1])for(let E=0;E<u;E++){let b=(E+.5)/u,g=Math.atan(o.h*1.6*Math.pow(b,.6)/d);f.add(ie(.17,.17,Math.abs(d)/u*1.15,10),E%2?"#ffc83d":"#fff",[o.x0+d*b,m(b)+.06,c+v*p],[0,0,He/2+g])}f.add(ie(.17,.17,2*p,10),"#ffc83d",[o.x1,o.h-.02,c],[He/2,0,0]);let y=f.mesh({roughness:.4,side:Fe});r(y);for(let v of[-1,1]){let E=r(new $t(new Ue(4.2,.85),new we({map:so("SLEIGH IT",4.2,.85,h,"#fff"),roughness:.4})));E.position.set(o.x1-2.3*_,.62,c+v*(p+.02)),E.rotation.y=v<0?He:0}}{let o=new de,c=oi-ri,h=oi+ri,f=8.2,u=.95,d=(_,m,x)=>{for(let M=0;M<x;M++){let y=(M+.5)/x,v=[0,1,2].map(b=>$n(_[b],m[b],y)),E=Math.hypot(...[0,1,2].map(b=>m[b]-_[b]))/x;o.add(ie(u,u,E*1.02,20),M%2?"#ffffff":"#ff5a4e",v,_[1]==m[1]?[He/2,0,0]:[0,0,0])}};d([se,-1,c],[se,f,c],7),d([se,-1,h],[se,f,h],7);for(let _ of[c,h])o.add(me(u*1.06,20,14),"#ffc83d",[se,f+.3,_]);d([se,f+.3,c],[se,f+.3,h],11),r(o.mesh({roughness:.35}),1);for(let _ of[c,h])for(let m=0;m<34;m++){let x=m*.62;n.dot(se+Math.cos(x)*1.02,.4+m*.24,_+Math.sin(x)*1.02,Ti[m%5],1.2)}for(let _=0;_<74;_++){let m=_*.62,x=c+(h-c)*_/74;n.dot(se+Math.cos(m)*1.04,f+.3+Math.sin(m)*1.04,x,Ti[_%5],1.2)}let p=ss(1024,128,(_,m,x)=>{for(let M=0;M<32;M++)for(let y=0;y<4;y++)_.fillStyle=(M+y)%2?"#111":"#fff",_.fillRect(M*32,y*32,32,32)});for(let _ of[-1,1]){let m=r(new $t(new Ue(9.4,1.5),new we({map:so("FINISH",9.4,1.5,"#1b2a41","#fff"),roughness:.4})));m.position.set(se+_*1.02,f+.35,(c+h)/2),m.rotation.y=_*He/2,m=r(new $t(new Ue(19,1),new we({map:p,roughness:.5}))),m.position.set(se+_*.3,f-1.15,(c+h)/2),m.rotation.y=_*He/2}}{let o=new we({map:ss(64,512,h=>{for(let f=0;f<4;f++)for(let u=0;u<32;u++)h.fillStyle=(f+u)%2?"#15171c":"#fff",h.fillRect(f*16,u*16,16,16)}),roughness:.5}),c=r(new $t(new Ue(1.6,19,1,28),o));c.rotation.x=-He/2,c.position.set(se,.3,oi),c.renderOrder=3,i.userData.line=c}{let o=new de;o.add(me(.55,16,12),"#ff7a1a",[0,.2,0],[0,0,0],[1,1.1,1]),o.add(ie(.56,.56,.2,16),"#fff",[0,.3,0]);let c=(f,u)=>{let d=bc.map((_,m)=>[..._,m]).filter(_=>_[2]==u),p=new Bn(f.geo(),new we({vertexColors:!0,roughness:.35}),d.length);return p.castShadow=!0,p.frustumCulled=!1,r(p),{I:p,pos:d}},h=new de;h.add(ie(.34,.62,1.5,14),"#ffd21f",[0,.75,0]),h.add(ie(.49,.53,.3,14),"#fff",[0,.75,0]),h.add(ie(.72,.72,.24,16),"#15223a",[0,.08,0]),h.add(me(.2,10,8),"#ff5a4e",[0,1.62,0]),i.userData.buoys=[c(o,0),c(h,1)]}{let o=ss(512,160,(u,d,p)=>{u.fillStyle="#fff",u.fillRect(0,0,d,p),u.fillStyle="#ff3b30";for(let _=-1;_<5;_++){let m=_*118;u.beginPath(),u.moveTo(m,0),u.lineTo(m+60,0),u.lineTo(m+120,p/2),u.lineTo(m+60,p),u.lineTo(m,p),u.lineTo(m+60,p/2),u.fill()}}),c=new we({map:o,roughness:.5}),h=new de,f=new de;i.userData.chev=[];for(let u of[34,46,58,70,82,94,yn-398,yn-386,yn-374,yn-362,yn-350,yn-338]){let d=gn(u),p=-(ri+3.2),_=d.x-d.tz*p,m=d.z+d.tx*p,x=Math.atan2(-d.tx,-d.tz)+He/2+He/2*0,M=new Wn,y=new $t(new Ue(5.2,1.6),c);y.position.y=1.75,y.castShadow=!0,M.add(y);let v=new de;v.add(At(5.4,1.8,.12),"#15223a",[0,1.75,-.08]);for(let E of[-1,1])v.add(ie(.62,.62,1.5,14),"#ffc83d",[E*1.7,.12,-.1],[0,0,He/2]);for(let E of[-1,1])v.add(ie(.07,.07,1.2,8),"#15223a",[E*1.7,.6,-.1]);M.add(v.mesh()),M.position.set(_,0,m),M.rotation.y=Math.atan2(-d.tz*1,d.tx*1),M.lookAt(d.x-d.tx*9,0,d.z-d.tz*9),M.userData.b=[_,m],r(M),i.userData.chev.push(M)}}{let c=gn(214),h=new de,f=7.6,u=.85,d=ri,p=(m,x,M)=>{for(let y=0;y<M;y++){let v=(y+.5)/M,E=[0,1,2].map(g=>$n(m[g],x[g],v)),b=Math.hypot(...[0,1,2].map(g=>x[g]-m[g]))/M;h.add(ie(u,u,b*1.02,18),y%2?"#ffffff":"#1fb6d5",E,m[1]==x[1]?[He/2,0,0]:[0,0,0])}};p([0,-1,-d],[0,f,-d],7),p([0,-1,d],[0,f,d],7),p([0,f+.3,-d],[0,f+.3,d],13);for(let m of[-d,d])h.add(me(u*1.06,18,12),"#ffc83d",[0,f+.3,m]);let _=r(h.mesh({roughness:.35}),1);{let m=c.tx,x=c.tz,M=(y,v,E,b)=>n.dot(c.x+y*m-E*x,v,c.z+y*x+E*m,b,1.2);for(let y=0;y<70;y++){let v=y*.62,E=-d+2*d*y/70;M(Math.cos(v)*.95,f+.3+Math.sin(v)*.95,E,y%2?ls:Ti[0])}for(let y of[-d,d])for(let v=0;v<30;v++){let E=v*.62;M(Math.cos(E)*.95,.4+v*.25,y+Math.sin(E)*.95,v%2?ls:Ti[0])}}for(let m of[-1,1]){let x=new $t(new Ue(11,1.6),new we({map:so("CORAL COLA",11,1.6,"#ff5a4e","#fff"),roughness:.4}));x.position.set(m*.92,f+.35,0),x.rotation.y=m*He/2,_.add(x)}_.position.set(c.x,0,c.z),_.rotation.y=Math.atan2(-c.tz,c.tx)}{let o=new de,c="#ffd21f";o.add(me(1,36,24),c,[0,1.05,0],[0,0,0],[2.5,1.45,1.9]),o.add(me(1,20,14),c,[-2.15,1.75,0],[0,0,.75],[1,.5,.8]),o.add(me(1,32,22),c,[1.35,3.05,0],[0,0,0],[1.25,1.2,1.2]);for(let f of[-1,1])o.add(me(1,20,14),"#f5bf0e",[-.25,1.45,f*1.72],[f*.2,0,.12],[1.25,.72,.32]),o.add(me(.2,14,10),"#101318",[2.25,3.35,f*.62]),o.add(me(.07,8,6),"#fff",[2.41,3.43,f*.62]);o.add(me(1,20,12),"#ff7a1a",[2.55,2.85,0],[0,0,-.12],[.75,.2,.62]),o.add(me(1,20,12),"#f06a10",[2.45,2.66,0],[0,0,.1],[.6,.15,.5]),o.add(ie(.95,1,.16,24),"#e0201c",[.95,2.25,0],[0,0,-.25]);{let f=new de;nr(f);let u=f.geo();o.add(u,"#fff",[1.2,-8.35,0],[0,He/2,0],[7.3,7.3,7.3],(d,p,_,m,x)=>new Yt().fromBufferAttribute(u.attributes.color,x))}let h=r(o.mesh({roughness:.28}));h.position.set(205,0,45),h.scale.setScalar(2.1),h.rotation.y=-2.2,i.userData.duck=h}{let o=new de,c=(f,u,d,p)=>{let _=new Mi(1,.62,1,4,1);_.rotateY(He/4);let m=(x,M,y,v)=>{let E=new O(...y).multiplyScalar(d).applyAxisAngle(new O(0,1,0),p);o.add(x,M,[f+E.x,E.y,u+E.z],[0,p,0],v.map(b=>b*d))};m(_,"#fff",[0,.7,0],[7,2,2.6]),m(At(1,1,1),"#1b2a41",[0,1.35,0],[9.6,.2,3.5]),m(At(1,1,1),"#fff",[-.6,2.5,0],[5,1.6,2.6]),m(At(1,1,1),"#24506a",[-.5,2.6,0],[5.1,.7,2.7]),m(At(1,1,1),"#fff",[-1,3.6,0],[3.2,.8,2.2])};c(120,104,1.1,.2),c(215,112,1.6,-.3),c(330,108,1.2,.15),c(20,100,1.3,.5),c(452,96,1.5,1.2),c(262,120,1.2,.1);for(let f=0;f<9;f++){let u=-150+f*85+e()*40,d=170+e()*160,p=1.3+e(),_=new ye;_.setAttribute("position",new Zt([0,1,0,0,13,0,6,1.6,0,0,1,0,-4.5,1.6,0,0,11,0],3)),_.computeVertexNormals(),o.add(_,ir[f%7],[u,0,d],[0,e()-.5,0],[p,p,p]),o.add(At(9,1.2,2),"#fff",[u,.5,d],[0,0,0],[p,p,p])}r(o.mesh({roughness:.45,side:Fe}),1);let h=new de;for(let[f,u,d,p,_]of[[900,-60,260,95,150],[-520,-80,240,80,150],[1050,190,150,45,70],[-760,330,170,50,80]]){let m=new Da(1,14);m.deleteAttribute("uv"),m.deleteAttribute("normal"),m=$d(m,1e-4);let x=m.attributes.position;for(let M=0;M<x.count;M++){let y=new O().fromBufferAttribute(x,M);y.multiplyScalar(1+.12*Math.sin(y.x*9+f)*Math.sin(y.z*8)+.05*Math.sin(y.x*23)*Math.sin(y.y*19+u)*Math.sin(y.z*21)),x.setXYZ(M,y.x,y.y,y.z)}m.computeVertexNormals(),h.add(m,"#3f8f55",[f,-4,u],[0,0,0],[d,p,_],(M,y)=>y*p<7?pe("#d9c39a"):pe("#3f8f55").lerp(pe("#6bb35a"),Ee(Math.sin(M*31)*Math.sin(y*27)*.5+.5)))}{let f=h.mesh();f.material=vp(t),f.castShadow=!1,r(f)}}{let c=[["MERRY CHRISTMAS","#d8231d","#fff"],["SPLASH GP","#1b2a41","#fff"],["HO HO HOLD ON","#1f8f4a","#fff"],["CORAL COLA","#fff","#d8231d"],["SLEIGH IT","#ffc83d","#1b2a41"]].map(h=>new we({map:so(h[0],6,.95,h[1],h[2]),roughness:.7,side:Fe}));for(let h=0,f=20;f<395;h++,f+=6.6){let u=r(new $t(new Ue(6,.95),c[h%5]));u.position.set(f,Cn(f,-1.4)+.5,-1.4),u.castShadow=!0}}{let o=new de,c=-2.9,h=null;for(let f=-56;f<=440;f+=15.5){let u=Cn(f,c);o.add(ie(.06,.09,6.4,7),"#8a1c1c",[f,u+3.1,c],[0,0,0],[1,1,1],(p,_)=>Math.floor((_+3.2)*2.2)%2?pe("#fff"):pe("#d8231d"));let d=[f,u+6.2,c];n.dot(...d,ls,2.4),h&&n.string(h,d,20,1.5,0,1.25),h=d}r(o.mesh({roughness:.5}))}{let o=fp(),c=new we({vertexColors:!0,roughness:.85,side:Fe}),h=[];Nc(c,.6,.92);for(let _=-85;_<470;_+=9+e()*9){let m=-19-e()*14;if(_>166&&_<220&&m<-10||_>332&&_<398&&m<-9||Math.abs(_-62)<4||Math.abs(_-262)<4)continue;let x=4+e()*3.6;h.push([_,Cn(_,m)-.1,m,x]),s.push([_,m,x*.36]),yu(n,_,Cn(_,m)-.1,m,x,38,1)}let f=[[300,46,23],[118,46,14],[205,-46,0]].filter(_=>_[2]);for(let[_,m,x]of f)h.push([_,.5,m,x]),yu(n,_,.5,m,x,x>20?420:200,x>20?2.3:1.7);let u=[];for(let _=0;_<220;_++){let m=-330+e()*1050,x=-108-e()*46;u.push([m,1,x,9+e()*10])}let d=new an;for(let _ of[h,u]){let m=new Bn(o,c,_.length);_.forEach((x,M)=>{d.position.set(x[0],x[1],x[2]),d.rotation.set(0,e()*7,0),d.scale.setScalar(x[3]),d.updateMatrix(),m.setMatrixAt(M,d.matrix)}),m.castShadow=m.receiveShadow=_===h,m.frustumCulled=!1,r(m)}let p=new de;for(let[_,m,x]of f){let M=x/23;p.add(ie(8.6*M,9.4*M,1.5,36),"#d8231d",[_,.1,m],[0,0,0],[1,1,1],(b,g,S)=>Math.floor((Math.atan2(S,b)/He+1)*9)%2?pe("#fff"):pe("#d8231d")),p.add(ie(8.7*M,8.7*M,.14,36),"#eef3ff",[_,.9,m]);let y=new bs;for(let b=0;b<10;b++){let g=b/10*2*He+He/2,S=b%2?.48:1.15;b?y.lineTo(Math.cos(g)*S,Math.sin(g)*S):y.moveTo(Math.cos(g)*S,Math.sin(g)*S)}let v=new Zs(y,{depth:.3,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:2}),E=r(new $t(v,new we({color:"#ffd23a",emissive:"#ffb020",emissiveIntensity:2.2,roughness:.3})));E.position.set(_,.5+x*1.03,m),E.scale.setScalar(M*1.5),E.rotation.y=.4,n.dot(_,.5+x*1.03,m,ls,9*M);for(let b=0;b<9;b++){let g=b/9*2*He,S=(6.6+e())*M,I=(1.3+e()*1.1)*M,T=["#d8231d","#1f9e52","#ffc83d","#3a7bd5"][b%4],C=[_+Math.cos(g)*S,.95+I*.5,m+Math.sin(g)*S],D=e()*3;p.add(At(I,I,I),T,C,[0,D,0]),p.add(At(I*1.03,I*1.03,I*.2),b%4==2?"#d8231d":"#fff",C,[0,D,0]),p.add(At(I*.2,I*1.03,I*1.03),b%4==2?"#d8231d":"#fff",C,[0,D,0])}}for(let _=0,m=-30;m<400;_++,m+=17+e()*12){let x=-6.5-e()*4;m>168&&m<218||m>334&&m<396||Math.abs(m-62)<4||Math.abs(m-262)<4||(mp(p,m,Cn(m,x)-.05,x,(e()-.5)*.9,.95+e()*.35),s.push([m,x,.9]))}r(p.mesh({roughness:.7}))}return n.build(i),{lights:l,seats:a,L:n,block:s}}var sr=i=>i.toFixed(6),Mp=`float sd(float z){return .12+.88*smoothstep(-1.,16.,z)+.55*smoothstep(40.,72.,z);}
vec3 wv(vec2 p,float s){float h=0.;vec2 g=vec2(0.);float a;
${mu.map(i=>`a=${sr(i[0])}*p.x+${sr(i[1])}*p.y-${sr(i[3])}*s;h+=${sr(i[2])}*sin(a);g+=${sr(i[2])}*cos(a)*vec2(${sr(i[0])},${sr(i[1])});`).join(`
`)}
return vec3(h,g)*sd(p.y);}
float shoreW(float x){return sin(x*.035)*1.2+sin(x*.011+1.)*1.5;}`,Gi=new O(-.5,.4,.66).normalize(),bp="uniform sampler2D skyT;vec3 skyC(vec3 d){float v=clamp(d.y,0.,1.);return textureLod(skyT,vec2(atan(d.z,d.x)/6.2831853+.5,sqrt(v)),0.).rgb;}";function Sp(i,t){let e=new tn(2048,512,{type:on,wrapS:vs,depthBuffer:!1}),n=new Qe({uniforms:{n:{value:t},sun:{value:Gi}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D n;uniform vec3 sun;
 float N(vec2 p){return texture2D(n,p).r;}
 float dens(vec2 a,float b){ // a azimuth coords, b elevation 0..1
  float base=N(vec2(a.x*2.,b*1.4+.1))*.62+texture2D(n,vec2(a.x*7.,b*5.)).g*.30+texture2D(n,vec2(a.x*21.,b*15.)).r*.14;
  float cover=N(vec2(a.x+.37,.2))*.55+.28;float band=smoothstep(.015,.07,b)*(1.-smoothstep(.16,.42,b));
  return smoothstep(.74,.90,base*(.55+cover)+band*.17);}
 void main(){float az=(u.x-.5)*6.2831853,e=u.y*u.y;float c=sqrt(max(0.,1.-e*e));vec3 d=vec3(cos(az)*c,e,sin(az)*c);
 vec3 col=mix(vec3(.36,.24,.50),vec3(.016,.034,.15),pow(e,.46));col=mix(col,vec3(.92,.42,.36),exp(-e*11.)*.80);
 float s=max(dot(d,sun),0.);col+=vec3(1.,.55,.30)*(pow(s,6.)*.26+pow(s,60.)*.5);vec2 sq=vec2(u.x*420.,e*170.);vec2 sf=fract(sq)-.5;float sh=fract(sin(dot(floor(sq),vec2(12.9898,78.233)))*43758.5);col+=vec3(.9,.95,1.)*step(.972,sh)*(1.-smoothstep(.05,.30,length(sf)))*smoothstep(.10,.45,e)*(.5+sh*40.*(sh-.972));
 float k=dens(vec2(u.x,0.),e);float k2=dens(vec2(u.x+.003,0.),e+.022);float lit=clamp(1.-k2*.62+.15*(1.-k),0.,1.);
 vec3 cc=mix(vec3(.15,.12,.29),vec3(.74,.36,.40),lit);cc=mix(cc,vec3(.86,.42,.38),exp(-e*22.)*.6);
 col=mix(col,cc,k*.75);
 col+=vec3(14.,9.,5.)*smoothstep(.9993,.9998,s);
 gl_FragColor=vec4(col,1.);}`,depthTest:!1}),s=new $t(new Ue(2,2),n),r=new xi;r.add(s),s.frustumCulled=!1,i.setRenderTarget(e),i.render(r,new bi),i.setRenderTarget(null);let a=new $t(new $s(3e3,48,24),new Qe({side:_n,depthWrite:!1,uniforms:{skyT:{value:e.texture}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:bp+"varying vec3 d;void main(){gl_FragColor=vec4(skyC(normalize(d)),1.);}"}));return a.frustumCulled=!1,a.renderOrder=-10,{tex:e.texture,dome:a}}function Ep(i,t,e,n,s=300){let r=s,a=new ye,l=[],o=[],c=d=>{let p=d/s*2-1;return Math.sign(p)*(Math.abs(p)*38+Math.pow(Math.abs(p),7)*2600)};for(let d=0;d<=s;d++)for(let p=0;p<=s;p++)l.push(c(p),0,c(d));for(let d=0;d<s;d++)for(let p=0;p<s;p++){let _=d*(s+1)+p;o.push(_,_+s+1,_+1,_+1,_+s+1,_+s+2)}a.setAttribute("position",new Zt(l,3)),a.setIndex(o);let h={s:{value:0},c:{value:new O},nT:{value:i.noise},nM:{value:i.normal},skyT:{value:t},foamT:{value:e.texture},fo:{value:new Se},reT:{value:n.texture},res:{value:new pt},sun:{value:Gi},useR:{value:1},sh:{value:[0,1,2,3].map(()=>new Se)}},f=new Qe({uniforms:h,transparent:!0,vertexShader:Mp+`uniform float s;uniform vec3 c;varying vec3 wp;uniform sampler2D foamT;uniform vec4 fo;
 void main(){vec3 p=position;p.xz+=c.xz;vec3 w=wv(p.xz,s);float far=1.-smoothstep(120.,500.,length(position.xz));p.y=w.x*far;vec2 fu=(p.xz-fo.xy)/fo.zw;if(fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.)p.y+=(texture2D(foamT,fu).g)*.55;wp=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Mp+bp+`uniform float s;varying vec3 wp;uniform sampler2D nT,nM,foamT,reT;uniform vec4 fo;uniform vec2 res;uniform vec3 sun;uniform vec4 sh[4];uniform float useR;
 void main(){vec3 V=cameraPosition-wp;float D=length(V);V/=D;vec2 p=wp.xz;
  vec3 w=wv(p,s);vec2 g=w.yz*(1.-smoothstep(150.,600.,D));
  float f1=1.-smoothstep(15.,70.,D),f2=1.-smoothstep(80.,420.,D),da=min(sd(p.y),1.);
  vec2 a=(texture2D(nM,p*.031+s*vec2(.010,-.016)).xy+texture2D(nM,p*.047-s*vec2(.013,.011)).xy-1.)*.42*mix(.35,1.,f2);
  a+=(texture2D(nM,p*.13+s*vec2(-.03,-.028)).xy+texture2D(nM,p*.17+s*vec2(.035,-.02)).xy-1.)*.36*f2;
  a+=(texture2D(nM,p*.53+s*vec2(.07,-.05)).xy-.5)*.30*f1;
  g+=a*mix(.45,1.,da);
  vec2 fu=(p-fo.xy)/fo.zw;float fm=0.;if(fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.){vec2 e=vec2(1./1024.);vec3 t=texture2D(foamT,fu).rgb;fm=t.r;
   g+=vec2(texture2D(foamT,fu+vec2(e.x*2.,0.)).g-texture2D(foamT,fu-vec2(e.x*2.,0.)).g,texture2D(foamT,fu+vec2(0.,e.y*2.)).g-texture2D(foamT,fu-vec2(0.,e.y*2.)).g)*.9;}
  vec3 N=normalize(vec3(-g.x,1.,-g.y));float nv=max(dot(N,V),.03);
  float F=.02+.98*pow(1.-nv,5.);F=min(F,.72);
  vec3 R=reflect(-V,N);R.y=abs(R.y)+.02;vec3 sk=min(skyC(normalize(R)),vec3(1.4));
  vec2 su=gl_FragCoord.xy/res;su.y=1.-su.y;su.y=gl_FragCoord.y/res.y;vec4 re=texture2D(reT,clamp(su+vec2(N.x,-abs(N.z)*.4)*.09,.001,.999));
  vec3 rf=mix(sk,re.rgb,re.a*.92*useR);
  float q=p.y-shoreW(p.x);float dep=max(q*.11+w.x*.4,0.);
  vec3 body=mix(vec3(.16,.80,.74),vec3(.015,.50,.60),smoothstep(.2,2.2,dep));body=mix(body,vec3(.006,.25,.44),smoothstep(2.,9.,dep));body=mix(body,vec3(.004,.13,.32),smoothstep(9.,40.,dep));body*=vec3(.42,.36,.52);
  float ca=texture2D(nT,p*.11+s*vec2(.02,.015)+N.xz*.05).b*texture2D(nT,p*.13-s*vec2(.018,.02)).b;body+=vec3(.5,.8,.6)*ca*.55*(1.-smoothstep(.3,3.,dep))*f2;
  float cr=clamp(w.x*2.2+.35,0.,1.);body*=.78+.42*cr;body+=vec3(.0,.16,.13)*pow(clamp(1.-N.y,0.,1.)*3.,1.)*max(dot(V,-sun)+.6,0.);
  float shd=1.;for(int i=0;i<4;i++){vec2 d=(p-sh[i].xy)/sh[i].z;shd*=1.-sh[i].w*exp(-dot(d,d)*1.6);}body*=shd;
  vec3 col=mix(body*.92,rf,F);
  vec3 H=normalize(V+sun);float nh=max(dot(N,H),0.);col+=vec3(1.,.70,.45)*(pow(nh,420.)*9.+pow(nh,60.)*.22)*shd*(1.-smoothstep(300.,1400.,D)*.6);
  // foam
  float n1=texture2D(nT,p*.21+N.xz*.02).r,n2=texture2D(nT,p*.55+s*.02).b,n3=texture2D(nT,p*.9).g;
  float fo1=smoothstep(.0,.55,fm*1.55-(1.-n2)*.55-(1.-n1)*.45*(1.-fm));fo1=max(fo1,smoothstep(.72,1.,fm)*(.75+.25*n3));
  float lap=sin(p.x*.13+s*.9)*.35+sin(s*.8+p.x*.031)*.55;float sf=q-lap;
  float edge=(1.-smoothstep(.0,.55+n1*.9,abs(sf-.25)))*smoothstep(.25,.6,n2*.5+n1*.6);
  float br=0.;for(int i=0;i<2;i++){float o=4.5+float(i)*4.6-mod(s*.75,4.6);float ln=sin(p.x*.06+float(i)*2.+floor(s*.75/4.6))*1.1;br+=(1.-smoothstep(0.,.9,abs(q-o-ln)))*smoothstep(.52,.74,n1*.55+n2*.45)*smoothstep(9.,3.,q);}
  float wc=smoothstep(.30,.42,w.x+n1*.13-.02)*smoothstep(.45,.8,n2)*.55*smoothstep(14.,26.,p.y);
  float fa=clamp(max(max(fo1,edge),max(br*.8,wc)),0.,1.);
  col=mix(col,vec3(.86,.76,.86)*(.62+.38*max(dot(N,sun),0.))*mix(.75,1.,shd),fa);
  float fog=1.-exp(-D*.00065);col=mix(col,vec3(.56,.32,.42),fog*.85);
  float al=max(smoothstep(-.35,2.6,sf)*.72+.28*smoothstep(-.3,.2,sf),fa*step(-.6,sf));
  gl_FragColor=vec4(col,al);}`}),u=new $t(a,f);return u.frustumCulled=!1,u.renderOrder=2,{M:u,U:h}}var cs=(i,t,e)=>new O(i,t,e),Mu=7,rr=96,Uc=4,jn=2*Math.PI/Uc,p1=[i=>{let t=Math.max(0,Math.sin(i*jn*4));return{hl:[.42,1.88+.08*t,.05],hr:[-.42,1.88+.08*t,.05],j:t*.24}},i=>({hl:[.42+.16*Math.sin(i*jn*6),1.85,.08],hr:[-.34,.95,.12],j:Math.max(0,Math.sin(i*jn*3))*.06}),i=>{let t=.03+.12*Math.abs(Math.sin(i*jn*5));return{hl:[t,1.3,.32],hr:[-t,1.3,.32],j:0}},i=>({hl:[.33,.92,.12],hr:[-.32,1.7+.18*Math.sin(i*jn*5),.12],j:Math.max(0,Math.sin(i*jn*5))*.1}),i=>{let t=Math.abs(Math.sin(i*jn*3));return{hl:[.22,1.86+.06*t,.12],hr:[-.22,1.86+.06*t,.12],j:t*.12}},i=>({hl:[.24,.92,.04],hr:[-.38+.1*Math.sin(i*jn*5),1.82,.08],j:0}),i=>({hl:[.36+.18*Math.sin(i*jn*4),1.84,.08],hr:[-.3,.98,.14],j:Math.max(0,Math.sin(i*jn*4))*.12})];function m1(){let i=new Float32Array(42*Mu*rr*4),t=new re,e=0;for(let s=0;s<Mu;s++)for(let r=0;r<rr;r++){let a=r/rr*Uc,l=p1[s](a),o=.05*Math.sin(a*jn*2),c=l.j*.35,h=Dc({pelvis:cs(o*.5,.815-(l.j<.01?.03*Math.abs(Math.sin(a*jn*2)):0)+l.j,0),pr:[.02,0,o],cr:[-.04,0,-o],hr:[-.06,.25*Math.sin(a*jn),o*1.5],hl:cs(l.hl[0],l.hl[1]+l.j,l.hl[2]),hrh:cs(l.hr[0],l.hr[1]+l.j,l.hr[2]),fl:cs(.11,.08-c*.3+l.j,-c),fr:cs(-.11,.08-c*.1+l.j,-c*.6),el:cs(.8,-.35,-.55),er:cs(-.8,-.35,-.55),kl:cs(.1,0,1),kr:cs(-.1,0,1),fp:c*2,fy:.25},t);for(let f of h){let u=f.elements;for(let d=0;d<3;d++)i[e++]=u[d],i[e++]=u[4+d],i[e++]=u[8+d],i[e++]=u[12+d]}}let n=new ii(i,42,Mu*rr,pn,sn);return n.needsUpdate=!0,n}var bu=12,g1=i=>`${i?"uniform float bone;uniform float colI;varying vec3 vCol;":"attribute vec4 bI,bW;"}attribute float aId;uniform highp sampler2D bT,pT;uniform float uT;varying vec3 vRest;flat varying vec4 q0,q1,q2,q3,q4,q5;int pRow;
mat4 bM(float b){int x=int(b)*3;vec4 a=texelFetch(bT,ivec2(x,pRow),0),c=texelFetch(bT,ivec2(x+1,pRow),0),d=texelFetch(bT,ivec2(x+2,pRow),0);
return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 sk;void rig(){int y=int(aId);vec4 P=texelFetch(pT,ivec2(6,y),0),M=texelFetch(pT,ivec2(7,y),0);pRow=int(M.y)*${rr}+int(mod((uT*M.w+M.z)*${(rr/Uc).toFixed(1)},${rr}.));
${i?"sk=bM(bone);":"sk=bM(bI.x)*bW.x;if(bW.y>0.)sk+=bM(bI.y)*bW.y;if(bW.z>0.)sk+=bM(bI.z)*bW.z;if(bW.w>0.)sk+=bM(bI.w)*bW.w;"}
float c=cos(P.w)*M.x,s=sin(P.w)*M.x;sk=mat4(c,0.,-s,0., 0.,M.x,0.,0., s,0.,c,0., P.x,P.y,P.z,1.)*sk;}`;function wp(i,t,e,n){let s=m1(),r=Cs(99),a=[],l=v=>v[r()*v.length|0],o=["#f0ae80","#dd9560","#c98a5b","#a9683c","#7d4a2a","#5b341f","#f3b98c"],c=["#1c1210","#2a1a12","#4a2a17","#7a4a22","#d9a94e","#b5522a","#111"],h=["#e8261f","#ffc83d","#1f9e52","#ffffff","#e8261f","#2fbf6a","#c81e3a","#ff8a2a","#14506a","#ffffff"],f=(v,E,b)=>{let g=r()<.5?1:0,S=pe(l(o)),I=g?r()<.55?3:r()<.5?4:r()<.5?1:2:r()<.42?0:r()<.35?1:r()<.5?2:5,T=g&&(I==4||r()<.6)?1:0,C=pe(l(h)),D=pe(l(h)),w=pe(l(h));g&&I==3&&r()<.7&&(D=C.clone()),w.equals(C)&&(w=pe("#fff"));let N=l(g?[2,2,3,3,4,5]:[0,0,0,1,5]),U=r(),z=U<.2?1:U<.74?2:0;z&&(N==5||N==1||N==4)&&(N=g?2:0),a.push({x:v,y:E,z:b,fem:g,sk:S,top:I,bot:T,t:C,b:D,a:w,h:N,hat:z,hc:pe(S.r<.35?l(["#120c0a","#1c1210"]):l(c)),gl:r()<.3,act:l([0,0,0,1,1,2,2,3,3,4,5,6]),ph:r()*Uc,sp:.85+r()*.35,sc:(g?.95:1.02)*(.95+r()*.1),pat:r(),eye:r()<.3?1:0,mo:.35+r()*.6,hcol:pe(l(h)),off:[r(),r()],rank:r(),ry:Ee(Math.atan2((r()-.5)*30,17-b),-1,1)+(r()-.5)*.5})};for(let v of e.seats)f(v[0],v[1],v[2]);let u=v=>Math.exp(-(((v-190)/34)**2))+Math.exp(-(((v-355)/36)**2))+.75*Math.exp(-(((v-5)/30)**2))+.35;{let v=[],E=0;for(;v.length<1250&&E++<4e4;){let b=-50+r()*460,g=-3-Math.pow(r(),1.25)*(r()<.8?10:22);r()>u(b)||(b>170&&b<216||b>336&&b<394)&&g<-13||[62,262].some(S=>Math.abs(b-S)<2.4&&Math.abs(g+11)<2.4)||v.some(S=>(S[0]-b)**2+(S[1]-g)**2<.62)||e.block.some(S=>(S[0]-b)**2+(S[1]-g)**2<S[2]*S[2])||(v.push([b,g]),f(b,Cn(b,g),g))}for(let b=0;b<60;b++){let g=-30+r()*420,S=1+r()*2.4;f(g,Cn(g,S),S)}for(let b=0;b<16;b++)f(-11.5+r()*8,2.71,(b%2?8.3:26.1)+r()*.4)}let d=a.length,p=new Float32Array(bu*d*4);a.forEach((v,E)=>{p.set([v.sk.r,v.sk.g,v.sk.b,v.top,v.t.r,v.t.g,v.t.b,v.bot,v.b.r,v.b.g,v.b.b,v.mo,v.a.r,v.a.g,v.a.b,0,v.off[0],v.off[1],v.pat,0,0,0,v.eye,.15,v.x,v.y,v.z,v.ry,v.sc,v.act,v.ph,v.sp,v.hc.r,v.hc.g,v.hc.b,1,v.hcol.r,v.hcol.g,v.hcol.b,1,1,1,1,1,.95,.87,.68,1],E*bu*4)});let _=new ii(p,bu,d,pn,sn);_.needsUpdate=!0;let m={bT:{value:s},pT:{value:_},uT:{value:0},nT:{value:t.noise}},x=[],M=(v,E)=>{let b=v?new Ss({depthPacking:qa}):new we({roughness:.6});return v&&(b.side=Fe),b.onBeforeCompile=g=>{Object.assign(g.uniforms,m),E&&(g.uniforms.bone={value:E.bone},g.uniforms.colI={value:E.col}),g.vertexShader=g1(!!E)+`
`+(E&&!v?`attribute vec3 vc;
`:"")+g.vertexShader.replace("#include <beginnormal_vertex>","rig();vec3 objectNormal=mat3(sk)*normal;").replace("#include <begin_vertex>",(v?"rig();":"")+"vec3 transformed=(sk*vec4(position,1.)).xyz;vRest=position;"+(E?v?"":"vCol=vc*texelFetch(pT,ivec2(int(colI),int(aId)),0).rgb;":"{int y=int(aId);q0=texelFetch(pT,ivec2(0,y),0);q1=texelFetch(pT,ivec2(1,y),0);q2=texelFetch(pT,ivec2(2,y),0);q3=texelFetch(pT,ivec2(3,y),0);q4=texelFetch(pT,ivec2(4,y),0);q5=texelFetch(pT,ivec2(5,y),0);}")),v||(g.fragmentShader=(E?"varying vec3 vCol;":"uniform sampler2D nT;varying vec3 vRest;flat varying vec4 q0,q1,q2,q3,q4,q5;"+vu)+`
`+g.fragmentShader.replace("#include <color_fragment>",E?"diffuseColor.rgb=vCol;":"float ro;diffuseColor.rgb=paint(vRest,ro);"))},b.customProgramCacheKey=()=>"cr"+!!v+!!E,b},y=(v,E,b,g)=>{let S=new Si;S.index=v.index;for(let C in v.attributes)S.setAttribute(C=="color"?"vc":C,v.attributes[C]);g&&!S.attributes.vc&&S.setAttribute("vc",new Pe(new Float32Array(v.attributes.position.count*3).fill(1),3));let I=new On(new Float32Array(E),1);I.setUsage(is),S.setAttribute("aId",I),S.instanceCount=0;let T=new $t(S,M(0,g));return b&&(T.castShadow=!0,T.customDepthMaterial=M(1,g)),T.receiveShadow=!0,T.frustumCulled=!1,T.ids=I,T.max=E,i.add(T),x.push(T),T};return{P:a,U:m,all:x,add:y,tick(v){m.uT.value=v},build:[()=>{In.b0=[0,1].map(v=>y(Ps(!!v,.0235,!1),90,!0))},()=>{In.b1=[0,1].map(v=>y(Ps(!!v,.04,!1),420,!0)),In.b2=[0,1].map(v=>y(Ps(!!v,.055,!1),700,!1)),In.b3=[0,1].map(v=>y(Ps(!!v,.082,!1),900,!1)),In.b4=[0,1].map(v=>y(Ps(!!v,.115,!1),1400,!1))},()=>{let v=["short","spiky","long","pony","bun","afro"],E=(C,D=8)=>({bone:3,col:C??D});In.h0=v.map(C=>y(no(C,.029),300,!0,E())),In.h1=v.map(C=>y(no(C,.06),900,!1,E()));let b=Lc(.022);b.rotateX(-.95),b.translate(0,1.63,-.2),In.tail=y(b,300,!1,E());let g=C=>{let D=new de;return C(D),D.geo()};In.gl=y(g(C=>{for(let D of[-1,1])C.add(me(1,12,8),"#101014",[D*.068,1.522,.15],[0,D*.28,0],[.057,.046,.03]),C.add(At(.012,.014,.17),"#fff",[D*.178,1.53,.06],[0,D*.05,0]);C.add(At(.05,.012,.012),"#fff",[0,1.53,.178])}),400,!1,{bone:3,col:10});let S=(C,D,w)=>g(N=>nr(N,C,D,w,1.06)),I={bone:3,col:10};In.sh=y(S("#1f9e52",12,7),200,!0,I),In.cap=y(S("#e0201c",12,7),300,!0,I),In.sh1=y(S("#1f9e52",5,4),700,!1,I),In.cap1=y(S("#e0201c",5,4),1500,!1,I);let T=C=>g(w=>{w.add(ie(.01,.01,.8,6),"#fff",[C*1,1.235,.03],[0,0,Math.PI/2]);for(let N of[-1,1]){let U=new Ue(.34,.5,1,6),z=U.attributes.position;for(let B=0;B<z.count;B++)z.setZ(B,Math.sin(z.getY(B)*11)*.035);U.computeVertexNormals(),w.add(U,"#fff",[C*1.23,.9750000000000001,.03],[0,N>0?0:Math.PI,0])}});In.fr=y(T(-1),320,!1,{bone:7,col:9}),In.fl=y(T(1),320,!1,{bone:5,col:9})}],cull(v,E,b){let g=In,S=new _i,I=b<.5?2:b<.8?1.35:1;if(!g.fr)return;for(let C of[g.b0,g.b1,g.b2,g.b3,g.b4])for(let D of C)D.isBody=1;for(let C of x)C.geometry.instanceCount=0;let T=(C,D)=>{let w=C.geometry;w.instanceCount<C.max&&(C.ids.array[w.instanceCount++]=D)};for(let C=0;C<d;C++){let D=a[C],w=D.x-E.x,N=D.z-E.z,U=Math.sqrt(w*w+N*N);if(U>290||U<1||D.rank>b||(S.center.set(D.x,D.y+1,D.z),S.radius=6,!v.intersectsSphere(S)))continue;let z=U*I,B=z<10?0:z<27?1:z<50?2:z<92?3:4;T([g.b0,g.b1,g.b2,g.b3,g.b4][B][D.fem],C),D.hat&&T(D.hat==2?z>18?g.cap1:g.cap:z>18?g.sh1:g.sh,C),T((z>24?g.h1:g.h0)[D.h],C),D.h==3&&U<90&&T(g.tail,C),D.gl&&U<70&&T(g.gl,C),D.act==5&&T(g.fr,C),D.act==6&&T(g.fl,C)}for(let C of x)C.ids.needsUpdate=!0}}}var In={};var ro=120;function Tp(i,t){let e=new tn(t,t,{type:on,depthBuffer:!1,generateMipmaps:!0,minFilter:Ei}),n=14e3,s=new ye,r=new Float32Array(n*2),a=new Float32Array(n*4);s.setAttribute("position",new Pe(new Float32Array(n*3),3)),s.setAttribute("q",new Pe(r,2).setUsage(is)),s.setAttribute("a",new Pe(a,4).setUsage(is));let l=new Se(0,0,ro,ro),o=new xi,c=new bi,h=new $t(s,new Qe({side:Fe,depthTest:!1,transparent:!0,blending:Al,blendSrc:Oa,blendDst:Oa,uniforms:{o:{value:l}},vertexShader:"attribute vec4 a;attribute vec2 q;varying vec4 v;uniform vec4 o;void main(){v=a;gl_Position=vec4((q-o.xy)/o.zw*2.-1.,0.,1.);}",fragmentShader:"varying vec4 v;void main(){float g;if(v.w>.5){float d=length(v.xy);g=exp(-pow((d-.8)*6.,2.))+.55*(1.-smoothstep(.05,.7,d));g*=1.-smoothstep(.95,1.,d);gl_FragColor=vec4(g*v.z,g*v.z*.3,0.,1.);}else{g=exp(-v.x*v.x*3.);gl_FragColor=vec4(g*v.y,g*v.z,0.,1.);}}"}));h.frustumCulled=!1,o.add(h);let f=[[],[],[],[]],u=[],d=-9,p=(_,m)=>{let x=Math.max(_.speed,.1);return{t:m,x:_.x,z:_.z,fx:_.speed>1?_.vx/x:Math.cos(_.yaw),fz:_.speed>1?_.vz/x:Math.sin(_.yaw),sp:Ee(_.speed/14),ok:_.wet&&_.speed>.6,w:Ee(Math.abs(_.yr))}};return{tex:e,o:l,reset(){for(let _ of f)_.length=0;u.length=0,d=-9},ring(_,m,x,M){u.push({x:_,z:m,m:x,t:M}),u.length>14&&u.shift()},rec(_,m){(m-d>.055||m<d)&&(d=m,_.forEach((x,M)=>{for(f[M].unshift(p(x,m));f[M].length>108;)f[M].pop()}))},draw(_,m,x,M){let y=ro/t;x=Math.round(x/y)*y,M=Math.round(M/y)*y,l.x=x-ro/2,l.y=M-ro/2;let v=0,E=(b,g,S,I,T,C)=>{r[v*2]=b,r[v*2+1]=g,a[v*4]=S,a[v*4+1]=I,a[v*4+2]=T,a[v*4+3]=C,v++};_.forEach((b,g)=>{if((b.x-x)**2+(b.z-M)**2>160**2)return;let S=[p(b,m),...f[g]],I=(T,C,D,w,N)=>{let U=null;for(let z of S){let B=m-z.t;if(B>N)break;let $=-z.fz,X=z.fx,tt=T(B),ut=C(B),ot={ok:z.ok,x:z.x-1.3*z.fx+$*tt,z:z.z-1.3*z.fz+X*tt,nx:$*ut,nz:X*ut,f:D(B)*z.sp*(1+.35*z.w),h:w(B)*z.sp};U&&U.ok&&ot.ok&&v<n-60&&Math.abs(U.x-ot.x)+Math.abs(U.z-ot.z)<9&&(E(U.x-U.nx,U.z-U.nz,-1.6,U.f,U.h,0),E(U.x+U.nx,U.z+U.nz,1.6,U.f,U.h,0),E(ot.x+ot.nx,ot.z+ot.nz,1.6,ot.f,ot.h,0),E(U.x-U.nx,U.z-U.nz,-1.6,U.f,U.h,0),E(ot.x+ot.nx,ot.z+ot.nz,1.6,ot.f,ot.h,0),E(ot.x-ot.nx,ot.z-ot.nz,-1.6,ot.f,ot.h,0)),U=ot}};I(()=>0,T=>.75+T*.42,T=>.92*Math.exp(-T*.5)*Ee((5.8-T)*2),T=>-.1*Math.exp(-T*1.5),5.8);for(let T of[-1,1])I(C=>T*(.55+C*2.1),C=>.42+C*.28,C=>.62*Math.exp(-C*1.2)*Ee((3.2-C)*3),C=>.42*Math.exp(-C*.75)*Ee((3.2-C)*3),3.2)});for(let b of u){let g=m-b.t;if(g<0||g>4||v>n-7)continue;let S=(1.6+5.2*(1-Math.exp(-g*1.3)))*b.m,I=1.5*Math.exp(-g*.75)*Ee(4-g);for(let[T,C]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])E(b.x+T*S,b.z+C*S,T,C,I,1)}s.setDrawRange(0,v);for(let b of["q","a"]){let g=s.attributes[b];g.clearUpdateRanges(),g.addUpdateRange(0,v*g.itemSize),g.needsUpdate=!0}i.setRenderTarget(e),i.setClearColor(0,0),i.clear(),i.render(o,c)}}}function Ap(i,t,e){let n=new Si,s=new Ue(1,1);n.index=s.index,n.setAttribute("position",s.attributes.position);let r=["a","b","c"].map(p=>{let _=new On(new Float32Array(e*4),4).setUsage(is);return n.setAttribute("i"+p,_),_});r[0].array.fill(-99),n.instanceCount=e;let a={nT:{value:t.noise},t:{value:0},pal:{value:ir.map(p=>pe(p))}},l=new $t(n,new Qe({transparent:!0,side:Fe,depthWrite:!1,uniforms:a,vertexShader:`attribute vec4 ia,ib,ic;uniform float t;uniform vec3 pal[7];varying vec2 u;varying vec4 c;varying float sd,kd;void main(){u=position.xy;float b=t-ia.w,k=b/ib.w;kd=ic.y;sd=ic.z;gl_Position=vec4(2.,2.,2.,1.);if(b<0.||k>=1.)return;
   float dr=kd<.5?1.6:kd<1.5?.5:1.1,m=exp(-dr*b),e=(1.-m)/dr,G=kd<.5?4.:kd<1.5?9.8:0.;vec3 p=ia.xyz+ib.xyz*e;p.y-=kd<1.5?.5*G*b*b:1.5*b*b/(1.+b*.8);vec3 v=ib.xyz*m;v.y-=G*b;if(p.y<-.12)return;
   float sz=ic.x;if(kd<.5)sz+=b*1.35;float al=ic.w*(1.-k*k)*min(1.,b*30.);c=vec4(0.,.55+.4*fract(sd*7.),1.,al);
   vec4 q=viewMatrix*vec4(p,1.);vec3 w=mat3(viewMatrix)*v;vec2 a=w.xy;float L=length(a);a=L>.01?a/L:vec2(0.,1.);vec2 n=vec2(-a.y,a.x);
   if(kd<1.5)q.xy+=a*position.y*(sz+(kd>.5?L*.014:0.))+n*position.x*sz;else{float r=(sd+b*.6)*6.283;p.x+=sin(b*3.+sd*40.)*.2;q=viewMatrix*vec4(p,1.);q.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*sz*vec2(1.,abs(sin(b*7.+sd*90.))+.15);c=vec4(pal[int(mod(sd*70.,7.))],1.);}gl_Position=projectionMatrix*q;}`,fragmentShader:"varying vec2 u;varying vec4 c;varying float sd,kd;uniform sampler2D nT;void main(){if(kd>1.5){gl_FragColor=vec4(c.rgb,1.);return;}float d=length(u)*2.,a=1.-smoothstep(.35,1.,d);if(kd<.5){float n=texture2D(nT,u*.35+sd*7.).g;a*=smoothstep(.25,.75,n+.35-d*.4);}gl_FragColor=vec4(mix(vec3(.78,.88,.94),vec3(1.12,1.12,1.10),clamp(c.g+u.y*.6,0.,1.))*vec3(.84,.76,.86),a*c.a);}"}));l.frustumCulled=!1,l.renderOrder=5,i.add(l);let o=0,c=0,h=0,f=Math.random,u=(p,_,m,x,M,y,v,E,b,g,S)=>{let I=o*4;r[0].array.set([p,_,m,x],I),r[1].array.set([M,y,v,E],I),r[2].array.set([b,g,f(),S],I),o=(o+1)%e,c++},d=()=>{if(!c)return;let p=c>=e;for(let _ of r)p?_.clearUpdateRanges():h+c<=e?_.addUpdateRange(h*4,c*4):(_.addUpdateRange(h*4,(e-h)*4),_.addUpdateRange(0,(h+c-e)*4)),_.needsUpdate=!0;h=o,c=0};return{M:l,clear(){r[0].array.fill(-99),r[0].clearUpdateRanges(),r[0].needsUpdate=!0,c=0,h=o},frame(p,_,m,x,M){a.t.value=_;for(let y of p){if(y.speed<3.5||y.x<11.5)continue;let v=Math.hypot(y.x-M.x,y.z-M.z);if(v>95)continue;let E=x*(v<25?1:v<50?.6:.3),b=y.vx/y.speed,g=y.vz/y.speed,S=Ee(y.speed/20),I=(C,D)=>{let w=C*E*m;for(w=(w|0)+(f()<w%1?1:0);w--;)D(f()*m)},T=(C,D,w,N)=>[y.x+b*w+g*C-y.vx*N,y.y+D,y.z+g*w-b*C-y.vz*N];y.wet?(I(900,C=>{let D=f()<.5?-1:1,w=1+D*-Math.sin(y.lean)*1.6,N=T(D*.5,.12,.7-f()*1.3,C),U=.62+.2*f(),z=D*(1.8+3.6*f())*S*Math.max(.3,w);u(...N,_-C,b*y.speed*U+g*z,(1.1+2.9*f())*S*Math.max(.4,w),g*y.speed*U-b*z,.85,.03+.05*f()**2,1,.8)}),I(800*(1+y.boost*.8),C=>{let D=T((f()-.5)*.3,.2,-1.6,C),w=.3+.28*f(),N=(f()-.5)*2.2;u(...D,_-C,b*y.speed*w+g*N,(2.2+4.4*f())*S*(1+.35*y.boost),g*y.speed*w-b*N,1.15,.03+.06*f()**2,1,.8)}),I(85,C=>{let D=T((f()-.5)*1.3,.15,-1.4+f()*1.4,C),w=.45+.2*f(),N=(f()-.5)*3.4;u(...D,_-C,b*y.speed*w+g*N,(.8+2.4*f())*S,g*y.speed*w-b*N,1,.32+.6*f(),0,.28)})):y.jump&&y.jump.t<1.2&&I(220,C=>{let D=T(f()-.5,.2,-1.5+f()*2.6,C),w=.82+.1*f(),N=(f()-.5)*1.2;u(...D,_-C,b*y.speed*w+g*N,y.vy*.6+f()*1.5,g*y.speed*w-b*N,1,.025+.035*f(),1,.85)})}d()},burst(p,_,m,x,M,y,v){let E=700*M*v|0;for(let b=0;b<E;b++){let g=b%9==0,S=f()*6.283,I=f(),T=(1.6+4.6*I)*Math.sqrt(M),C=(2+7.2*f()*(1-.4*I))*Math.sqrt(M);u(p+Math.cos(S)*.6,.1,_+Math.sin(S)*.6,y+f()*.12,Math.cos(S)*T+m*.42,C,Math.sin(S)*T+x*.42,2.1,g?.45+.7*f():.03+.085*f()**2,g?0:1,g?.34:.85)}},confetti(p,_,m,x,M,y){for(let v=0;v<x;v++)u(p+(f()-.5)*3,_,m+(f()-.5)*(y?3:16),M+f()*1.2,(f()-.5)*9,y?9+5*f():2.5*f(),(f()-.5)*9,7,.1+.05*f(),2,1)}}}var Qr=(i,t,e)=>new O(i,t,e),Hn=[{name:"MARA",num:"07",tag:"The challenger",main:"#ff4b3e",acc:"#ffc21f",white:"#fdf7ee",dark:"#2a1420",fem:1,skin:"#b8743f",suit:"#7a1230",hair:"#5a2412",style:"pony",eye:0},{name:"KAI",num:"11",tag:"The favourite",main:"#12a9d6",acc:"#b8f34a",white:"#f4fbff",dark:"#0e1f3a",fem:0,skin:"#eeab7c",suit:"#0e2a52",hair:"#f0c95a",style:"spiky",eye:1},{name:"ZURI",num:"23",tag:"The stunt queen",main:"#ffb81f",acc:"#8b4dff",white:"#fffaf0",dark:"#2b1850",fem:1,skin:"#6e3f24",suit:"#3b1f73",hair:"#1a1012",style:"bun",eye:0},{name:"FINN",num:"88",tag:"The local kid",main:"#2fc45a",acc:"#ff8a2a",white:"#f8fff6",dark:"#0f3322",fem:0,skin:"#f3b98c",suit:"#0f4a32",hair:"#c2521f",style:"short",eye:1}],Rp=[{px:75e4,msaa:0,refl:0,crowdRefl:0,shadow:1024,ex:30,dens:.32,blur:0,spray:.45,foam:768},{px:135e4,msaa:2,refl:.34,crowdRefl:0,shadow:1536,ex:34,dens:.62,blur:7,spray:.8,foam:1024},{px:23e5,msaa:4,refl:.5,crowdRefl:0,shadow:2048,ex:38,dens:1,blur:9,spray:1.15,foam:1024}],hs=(()=>{let i={hl:[.33,1.17,.16],hrh:[-.33,1.17,.16],hr:[0,0,0]},t=e=>({...i,fp:0,fy:.1,...e});return{ride:t({p:[0,1,-.4],pr:[.42,0,0],cr:[.12,0,0],fl:[.4,.47,-.16],fr:[-.4,.47,-.16],el:[.8,.35,-.5],er:[-.8,.35,-.5],kl:[.55,.5,1],kr:[-.55,.5,1]}),stand:t({p:[0,1.12,-.42],pr:[.62,0,0],cr:[.05,0,0],hr:[-.05,0,0],fl:[.4,.47,-.2],fr:[-.4,.47,-.2],el:[.9,.4,-.4],er:[-.9,.4,-.4],kl:[.5,.3,1],kr:[-.5,.3,1]}),tuck:t({p:[0,.98,-.36],pr:[.62,0,0],cr:[.22,0,0],hr:[.15,0,0],fl:[.38,.47,-.12],fr:[-.38,.47,-.12],el:[.9,.1,-.4],er:[-.9,.1,-.4],kl:[.5,.4,1],kr:[-.5,.4,1]}),superman:t({p:[0,1.52,-.62],pr:[1.35,0,0],cr:[0,0,0],hr:[.05,0,0],fl:[.26,1.66,-1.38],fr:[-.26,1.6,-1.38],el:[.9,-.1,-.1],er:[-.9,-.1,-.1],kl:[0,-1,.2],kr:[0,-1,.2],fp:1.3}),win:t({p:[0,1.24,-.38],pr:[-.04,0,0],cr:[-.12,0,0],hr:[-.1,0,0],hl:[.52,2.12,-.25],hrh:[-.52,2.12,-.25],fl:[.33,.47,-.32],fr:[-.33,.47,-.32],el:[1,.1,-.2],er:[-1,.1,-.2],kl:[.3,0,1],kr:[-.3,0,1],fy:.2}),idle:t({p:[0,.985,-.42],pr:[.12,0,0],cr:[.05,0,0],fl:[.4,.47,-.16],fr:[-.4,.47,-.16],el:[.8,-.2,-.5],er:[-.8,-.2,-.5],kl:[.6,.5,1],kr:[-.6,.5,1]}),wipe:t({p:[0,1.02,-.62],pr:[-.35,0,0],cr:[-.1,0,0],hr:[.2,0,0],hl:[.62,1.75,.05],hrh:[-.6,1.5,.25],fl:[.42,.62,.1],fr:[-.4,.47,-.16],el:[1,0,.1],er:[-1,0,.1],kl:[.6,.5,1],kr:[-.6,.5,1]}),sad:t({p:[0,.96,-.45],pr:[.1,0,0],cr:[.18,0,0],hr:[.18,0,0],hl:[.3,1.86,-.18],hrh:[-.3,1.86,-.18],fl:[.4,.47,-.16],fr:[-.4,.47,-.16],el:[1,0,.1],er:[-1,0,.1],kl:[.6,.5,1],kr:[-.6,.5,1]})}})(),x1=(i,t,e)=>i.map((n,s)=>$n(n,t[s],e)),us=(i,t,e)=>{if(e<=0)return i;let n={};for(let s in i)n[s]=Array.isArray(i[s])?x1(i[s],t[s],e):$n(i[s],t[s],e);return n},Su=i=>us(i,i,1);async function Cp(i,t,e,n){let s=new _c({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!n}),r=s.getContext();s.shadowMap.enabled=!0,s.shadowMap.type=Js,s.shadowMap.autoUpdate=!1,s.toneMapping=si,s.outputColorSpace=Gs,s.setPixelRatio(1),s.info.autoReset=!1;let a=e,l=Rp[a],o={},c=[],h=(P,G)=>c.push([P,G]),f,u,d,p,_,m,x,M,y,v,E=new xi,b=new Tn(60,16/9,.2,6e3),g=new Fa("#ffb27a",2.9),S=[],I=[],T=[],C=[],D=[],w,N=[!0,!1];h(5,()=>{f=Jd(e?512:256)}),h(2,()=>{u=Sp(s,f.noise);let P=new xi;P.add(u.dome.clone());let G=new $t(new qs(2500,32),new ts({color:"#8d86a8"}));G.rotation.x=-Math.PI/2,G.position.y=-30,P.add(G);let Y=new Gr(s);E.environment=Y.fromScene(P,0,.1,5e3).texture,Y.dispose(),E.environmentIntensity=1.05,E.fog=new _a("#8f5f7c",.001),E.add(u.dome),g.castShadow=!0,g.shadow.bias=-4e-4,g.shadow.normalBias=.03,E.add(g,g.target)}),h(4,()=>{d=yp(E,f),E.traverse(P=>{P.isMesh&&!P.isInstancedMesh&&P.updateMatrixWorld(!0)})}),Hn.forEach((P,G)=>h(2,()=>{let Y=up(P);Y.matrixAutoUpdate=!1,E.add(Y),S.push(Y)})),h(1,()=>{v=new Pc(12)});let U=e?.0128:.017;N.forEach((P,G)=>{let Y=Hn.map((nt,ht)=>ht).filter(nt=>!!Hn[nt].fem===P),rt=(nt,ht)=>{let J=cp(v,nt,f.noise,2);Y.forEach((Pt,it)=>J.ids.array[it]=Pt*3+ht),J.geometry.instanceCount=2,E.add(J),I.push(J)};h(12,()=>rt(Ps(P,U,!0),0)),h(3,()=>{rt(op(P,.0128),1),rt(lp(.0135),2)})}),Hn.forEach((P,G)=>h(2,()=>{let Y=new $t(no(P.style,.0135),new we({color:P.hair,roughness:.5}));Y.matrixAutoUpdate=!1,Y.castShadow=Y.receiveShadow=!0,Y.frustumCulled=!1,E.add(Y),T.push(Y),P.style=="pony"&&(w=new $t(Lc(.011),Y.material),w.matrixAutoUpdate=!1,w.castShadow=!0,w.frustumCulled=!1,E.add(w));let rt=new de,nt=new qn(.193,.016,8,32);nt.rotateX(Math.PI/2),rt.add(nt,P.main,[0,1.625,0],[-.22,0,0],[.97,1.6,.97]),rt.add(me(1,18,10),"#17181d",[0,1.672,.155],[-.5,0,0],[.115,.052,.05]),rt.add(me(1,18,10),P.acc,[0,1.676,.17],[-.5,0,0],[.098,.04,.045]);let ht=rt.mesh({roughness:.15});ht.matrixAutoUpdate=!1,ht.frustumCulled=!1,E.add(ht),C.push(ht);let J=new de;nr(J,"#e0201c",24,14,P.style=="spiky"?1.08:1.02);let Pt=J.mesh({roughness:.75});Pt.matrixAutoUpdate=!1,Pt.frustumCulled=!1,E.add(Pt),D.push(Pt)})),h(3,()=>{y=wp(E,f,d)});for(let P=0;P<3;P++)h([4,2,2][P],()=>y.build[P]());let z=new tn(4,4,{type:on}),B=new tn(4,4,{type:on,samples:l.msaa});B.depthTexture=new yi(4,4,Zn);let $={type:on,depthBuffer:!1},X=new tn(4,4,$),tt=X.clone(),ut=X.clone(),ot=X.clone();h(3,()=>{_=Tp(s,l.foam),p=Ep(f,u.tex,_.tex,z,[140,200,250][e]),E.add(p.M),m=Ap(E,f,[5e3,9e3,13e3][e]),x=gp(E,[1400,3e3,5200][e]),M=xp(E)});let Wt="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",K=new bi,_t=(P,G)=>{let Y=new Qe({uniforms:G,vertexShader:Wt,fragmentShader:"varying vec2 u;"+P,depthTest:!1,depthWrite:!1}),rt=new $t(new Ue(2,2),Y);rt.frustumCulled=!1;let nt=new xi;return nt.add(rt),{s:nt,U:Y.uniforms}},St=(P,G)=>{s.setRenderTarget(G),s.render(P.s,K)},zt=_t("uniform sampler2D t;void main(){vec3 c=vec3(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)c+=min(texture2D(t,u+vec2(i,j)*vec2(.00068,.0012)*1.5).rgb,vec3(8.));c/=9.;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.05,2.2,l),1.);}",{t:{value:B.texture}}),lt=_t("uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.204;c+=(texture2D(t,u+d*1.4).rgb+texture2D(t,u-d*1.4).rgb)*.304;c+=(texture2D(t,u+d*3.3).rgb+texture2D(t,u-d*3.3).rgb)*.094;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new pt}}),Ct=_t(`uniform sampler2D t,dT,g1,g2;uniform mat4 iVP,pVP;uniform vec4 rp[4];uniform vec3 rd[4];uniform float fl,zb,mv,sc,taps,rs,tm,asp;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float lz(vec2 q){float z=texture2D(dT,q).r;return .4*6000./(6000.2-(z*2.-1.)*5999.8);}
 void main(){vec3 c=texture2D(t,u).rgb;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5;
  if(taps>.5){float z=texture2D(dT,u).r;vec4 w=iVP*vec4(vec3(u,z)*2.-1.,1.);w/=w.w;vec3 p=w.xyz;for(int i=0;i<4;i++)if(length(w.xyz-rp[i].xyz)<rp[i].w)p=w.xyz-rd[i];vec4 k=pVP*vec4(p,1.);vec2 v=(u-(k.xy/k.w*.5+.5))*sc;float l=length(v);if(l>mv)v*=mv/l;vec2 e=u-.5;v+=e*zb*smoothstep(.26,.66,length(e*vec2(1.2,1.)));
   if(length(v)>.0009){float D=lz(u);c=min(c,vec3(12.));float W=1.;for(int i=0;i<9;i++){if(float(i)>=taps)break;vec2 q=u+v*((float(i)+.5+j)/taps-.5);float d=lz(q);float a=smoothstep(.0,.25,(d-D*.82)/(D*.25)+.25);a=max(a,.02);c+=min(texture2D(t,q).rgb,vec3(12.))*a;W+=a;}c/=W;}}
  c+=texture2D(g1,u).rgb*.16+texture2D(g2,u).rgb*.20;c*=.80;c=aces(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.16);c=mix(c,c*c*(3.-2.*c),.22);
  vec2 q=u-.5;if(rs>.01){float a=atan(q.y,q.x*asp)*30.,k=floor(a),h=fract(sin(k*91.7+floor(tm*22.)*13.13)*43758.5),R=length(q*vec2(1.,.92));c+=rs*step(.80,h)*smoothstep(.40+.12*fract(h*77.),.74,R)*(1.-abs(fract(a)-.5)*2.)*.55;}c*=1.-dot(q,q)*.42;c+=fl;c=pow(max(c,0.),vec3(1./2.2));c+=j/255.;gl_FragColor=vec4(c,1.);}`,{t:{value:B.texture},dT:{value:B.depthTexture},g1:{value:X.texture},g2:{value:ut.texture},iVP:{value:new re},pVP:{value:new re},rp:{value:[0,1,2,3].map(()=>new Se)},rd:{value:[0,1,2,3].map(()=>Qr(0,0,0))},fl:{value:0},zb:{value:0},mv:{value:.035},sc:{value:1},taps:{value:l.blur},rs:{value:0},tm:{value:0},asp:{value:1.78}}),ve=0,Ft=0,ee=1,ue=1,st=1,mt=()=>{let P=Math.min(window.devicePixelRatio||1,2),G=Math.min(1,Math.sqrt(l.px/(ue*st*P*P)));ve=Math.max(64,Math.round(ue*P*G*ee)),Ft=Math.max(64,Math.round(st*P*G*ee)),s.setSize(ve,Ft,!1),B.setSize(ve,Ft);let Y=l.refl||.02;z.setSize(Math.max(4,ve*Y|0),Math.max(4,Ft*Y|0));for(let rt of[X,tt])rt.setSize(ve>>2,Ft>>2);for(let rt of[ut,ot])rt.setSize(ve>>3,Ft>>3);b.aspect=ue/st},ft=()=>{l=Rp[a],B.samples!==l.msaa&&(B.dispose(),B.samples=l.msaa),g.shadow.mapSize.set(l.shadow,l.shadow),g.shadow.map&&(g.shadow.map.dispose(),g.shadow.map=null),Ct.U.taps.value=l.blur,p&&(p.U.useR.value=l.refl?1:0),mt()},Rt=c.reduce((P,G)=>P+G[0],0)+14,vt=0;for(let[P,G]of c)await new Promise(Y=>setTimeout(Y,0)),G(),vt+=P,t(vt/Rt);ft();let Kt=new Fn,Ot=new Nn,Qt=new re,Dt=new an,ae=P=>Qr(...P),k=P=>({pelvis:ae(P.p),pr:P.pr,cr:P.cr,hr:P.hr,hl:ae(P.hl),hrh:ae(P.hrh),fl:ae(P.fl),fr:ae(P.fr),el:ae(P.el),er:ae(P.er),kl:ae(P.kl),kr:ae(P.kr),fp:P.fp,fy:P.fy}),Ye=[0,1,2,3].map(()=>({win:0,wipe:0,stand:0,tr:0,trk:null,look:0,sad:0})),le=[0,1,2,3].map(()=>new re);function Le(P,G,Y,rt){let nt=Ye[P.k],ht=G.t,J=Hn[P.k],Pt=(Ge,fn,qi)=>nt[Ge]+=(fn-nt[Ge])*Math.min(1,qi*Y);Pt("win",P.fin&&P.pos==1||rt===P.k?1:0,3),Pt("sad",P.fin&&P.pos>2?1:0,3),Pt("wipe",P.wo>.3?1:0,P.wo>.3?14:6),Pt("stand",ht>0&&P.speed>4?.5+.5*Math.sin(ht*3.1+P.k*2):0,4),Pt("go",ht>-1.4?1:0,4);let it=us(hs.idle,hs.ride,Ee(Je(-1.6,-.3,ht)));if(it=us(it,hs.stand,nt.stand),it=Su(it),ht>0&&(it.p[1]+=(P.wet?.018*Math.sin(ht*17+P.k)*Ee(P.speed/12):0)+Ee(P.vy*.02,-.05,.05),it.pr[2]=-P.lean*.35-Ee(P.yr*.08,-.12,.12),it.hr[2]=-P.lean*.6,it.hr[1]=-Ee(P.yr*.22,-.35,.35),it.p[0]=-Ee(P.lean*.16,-.1,.1),P.boost>.1&&(it.pr[0]+=.22*P.boost,it.cr[0]+=.1*P.boost)),P.jump){let Ge=P.jump;it=us(it,hs.tuck,Je(0,.2,Ge.t)*(1-Je(.85,1,Ge.t/Ge.T))*.8)}if(P.land<.7&&!P.air){let Ge=Math.exp(-P.land*5)*Ee(P.landV/9);it=Su(it),it.p[1]-=.13*Ge,it.pr[0]+=.35*Ge,it.hr[0]+=.25*Ge}let dt=0,kt=0;if(P.trick){let Ge=Kn[P.trick.id],fn=Ee(P.trick.t/Ge.d),qi=fn*fn*(3-2*fn)*.6+fn*.4;P.trick.id=="B"?dt=2*Math.PI*qi:P.trick.id=="F"?dt=-2*Math.PI*qi:P.trick.id=="R"?kt=2*Math.PI*qi:P.trick.id=="L"?kt=-2*Math.PI*qi:it=us(it,hs.superman,Je(0,.26,fn)*(1-Je(.72,.98,fn))),P.trick.id!="S"&&(it=us(it,hs.tuck,Je(0,.15,fn)*(1-Je(.85,1,fn))))}if(nt.wipe>.01&&(it=us(it,hs.wipe,nt.wipe)),nt.sad>.01&&(it=us(it,hs.sad,nt.sad)),nt.win>.01){it=Su(us(it,hs.win,nt.win));let Ge=rt===P.k?performance.now()/1e3:ht,fn=Math.max(0,Math.sin(Ge*8.5))*nt.win;it.hl[1]+=.1*fn,it.hrh[1]+=.1*fn,it.hl[2]-=.05*fn,it.p[1]-=.05*(1-fn)*nt.win,it.pr[2]=.07*Math.sin(Ge*4.25)*nt.win}let Oe=P.wo>0?Math.PI*2*Je(0,1.05,P.spin||0):0,Mn=P.wo>0?-.32*Math.sin(Ee((P.spin||0)/.8)*Math.PI):0,wt=P.wo>0?.6*Math.sin((P.spin||0)*7)*Math.exp(-(P.spin||0)*1.6):0,ne=le[P.k];Kt.setFromEuler(Ot.set(-(P.pitch+dt),Math.PI/2-P.yaw-Oe,P.lean+kt+wt,"YXZ")),ne.makeRotationFromQuaternion(Kt),Qt.makeTranslation(0,-.6,0),ne.multiply(Qt),Qt.makeTranslation(P.x,P.y+.6+Mn,P.z),ne.premultiply(Qt),S[P.k].matrix.copy(ne),S[P.k].matrixWorldNeedsUpdate=!0;let jt=Dc(k(it),ne),Ke=pe(J.skin),Qn=pe(J.main),Un=pe(J.acc),Ri=pe(J.suit),ia=nt.win>.5,Ds=P.air?.85:ht<0?.12:.28;ia&&(Ds=.75+.2*Math.sin(ht*9+performance.now()/200)),nt.wipe>.5&&(Ds=1),nt.sad>.5&&(Ds=.2);let fs=P.air?.35:-.35;(ia||nt.wipe>.5)&&(fs=.3),nt.sad>.5&&(fs=.5);let ho=(performance.now()/1e3+P.k*1.3)%2.7<.12?1:0,ur=Ge=>[Ke.r,Ke.g,Ke.b,2,Qn.r,Qn.g,Qn.b,0,Ri.r,Ri.g,Ri.b,Ds,Un.r,Un.g,Un.b,ho,0,0,.5,Ge,0,0,J.eye,fs];v.set(P.k*3,jt,ur(1)),v.set(P.k*3+1,jt,ur(2)),v.set(P.k*3+2,jt,ur(1)),T[P.k].matrix.copy(jt[3]),C[P.k].matrix.copy(jt[3]),D[P.k].matrix.copy(jt[3]);let ds=[T[P.k],C[P.k],D[P.k]];if(J.style=="pony"){let Ge=Ee(P.speed/14);Qt.makeRotationFromEuler(Ot.set($n(-1.15,.12,Ge)+.22*Math.sin(ht*13)*(.3+Ge*.7)-P.yr*0,.25*Math.sin(ht*9)*Ge-P.yr*.3,0,"YXZ")),Qt.setPosition(0,1.63,-.205),w.matrix.copy(jt[3]).multiply(Qt),ds.push(w)}for(let Ge of ds)Ge.matrixWorldNeedsUpdate=!0}let ct=new Tn;ct.matrixAutoUpdate=!1,ct.matrixWorldAutoUpdate=!1;let qe=new re().makeScale(1,-1,1),Gt=r.frontFace.bind(r),Vt=!1;r.frontFace=P=>Gt(Vt?P==r.CW?r.CCW:r.CW:P);let L=(P,G)=>{let Y=P.elements,rt=new Se((Math.sign(G.x)+Y[8])/Y[0],(Math.sign(G.y)+Y[9])/Y[5],-1,(1+Y[10])/Y[14]),nt=2/G.dot(rt);Y[2]=G.x*nt,Y[6]=G.y*nt,Y[10]=G.z*nt+1,Y[14]=G.w*nt},A=new vi,V=new re,at=new re,et=!0,gt=0,yt=[0,1,2,3].map(()=>Qr(0,0,0)),j=new O().crossVectors(Qr(0,1,0),Gi).normalize(),Q=new O().crossVectors(Gi,j),xt=Qr(0,0,0);o.reset=()=>{_.reset(),m.clear(),et=!0,Ye.forEach(P=>{P.win=P.sad=P.wipe=P.stand=0})},o.cut=()=>{et=!0},o.resize=(P,G)=>{ue=P,st=G,mt()},o.setTier=P=>{P===a&&ve||(a=P,ee=1,ft())},o.setScale=P=>{ee=P,mt()},Object.defineProperties(o,{tier:{get:()=>a},scale:{get:()=>ee},px:{get:()=>[ve,Ft]}}),o.foam=_,o.spray=m,o.cam=b,o.rn=s,o.RIG=le,o.crowd=y,o.event=(P,G)=>{let Y=G.R[P.k],rt=l.spray;if(P.type=="splash"||P.type=="land"||P.type=="wipe"){let nt=P.type=="wipe"?1.7:P.type=="splash"?1.05:Ee(P.v/9,.5,1.35);_.ring(Y.x+.6,Y.z,nt*.72,G.t),(Y.x-b.position.x)**2+(Y.z-b.position.z)**2<120**2&&m.burst(Y.x+.4,Y.z,Y.vx,Y.vz,nt,G.t,rt)}P.type=="hop"&&(_.ring(Y.x,Y.z,.45,G.t),m.burst(Y.x,Y.z,Y.vx,Y.vz,.35,G.t,rt)),P.type=="ring"&&(_.ring(P.x,P.z,.8,G.t),m.confetti(P.x,1,P.z,46,G.t,1)),P.type=="can"&&m.confetti(P.x,.4,P.z,14,G.t,1),P.type=="finish"&&P.place==1&&m.confetti(se,8,oi,320*rt,G.t,0)},o.advance=(P,G)=>{_.rec(P.R,P.t),m.frame(P.R,P.t,G,l.spray,b.position)},o.scene=E,o.sleigh=M,o.dens=1,window.__FR=vi,o.frame=(P,G,Y,rt)=>{gt++;let nt=P.t,ht=G.wt??nt;s.info.reset(),b.position.copy(G.p),b.up.set(0,1,0);let J=G.f;b.aspect<1.2&&(J=2*Math.atan(Math.tan(G.f*Math.PI/360)*Math.min(1.55,1.35/b.aspect))*180/Math.PI),b.fov=J,b.lookAt(G.l),G.ro&&b.rotateZ(G.ro),b.updateProjectionMatrix(),b.updateMatrixWorld(!0),V.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse),A.setFromProjectionMatrix(V);for(let wt of P.R)Le(wt,P,Y,G.menu);v.tex.needsUpdate=!0,y.tick(rt),x.frame(rt,b.position,et),M.frame(rt),d.L.U.t.value=rt,y.cull(A,b.position,l.dens);for(let wt of E.userData.buoys)wt.pos.forEach((ne,jt)=>{let Ke=P.buoys[ne[3]],Qn=Ke.x+Ke.ox,Un=Ke.z+Ke.oz,Ri=Math.exp(-Ke.hit*1.2);Dt.position.set(Qn,Jn(Qn,Un,ht)-(wt===E.userData.buoys[1]?.25:0),Un),Dt.rotation.set(.12*Math.sin(ht*2+jt)+Ri*Math.sin(Ke.hit*9)*.9,0,.12*Math.cos(ht*1.7+jt)+Ri*Math.cos(Ke.hit*8)*.7),Dt.scale.setScalar(1),Dt.updateMatrix(),wt.I.setMatrixAt(jt,Dt.matrix)}),wt.I.instanceMatrix.needsUpdate=!0;P.cans.forEach((wt,ne)=>{let jt=(wt.t>0?1-Je(0,.5,wt.t):1)*Je(3.2,4.2,Math.hypot(wt.x-b.position.x,wt.z-b.position.z));Dt.position.set(wt.x,Jn(wt.x,wt.z,ht)+.72+.08*Math.sin(ht*2.5+ne),wt.z),Dt.rotation.set(.32,ht*2.4+ne,.12),Dt.scale.setScalar(Math.max(jt,.001)),Dt.updateMatrix(),o.cansI.setMatrixAt(ne,Dt.matrix),Dt.position.y-=.62,Dt.rotation.set(0,0,0),Dt.updateMatrix(),o.ringI.setMatrixAt(ne,Dt.matrix)}),o.cansI.instanceMatrix.needsUpdate=o.ringI.instanceMatrix.needsUpdate=!0,P.rings.forEach((wt,ne)=>{let jt=Math.hypot(wt.x-b.position.x,wt.z-b.position.z),Ke=Math.max(.001,(wt.t>0?1-Je(0,.4,wt.t):1)*Je(2.5,4,jt)),Qn=Jn(wt.x,wt.z,ht);Dt.scale.setScalar(Ke),Dt.position.set(wt.x,Qn+1.35+.1*Math.sin(ht*2.2+ne),wt.z),Dt.rotation.set(0,Math.PI/2-wt.a,0),Dt.updateMatrix(),o.hoop.setMatrixAt(ne,Dt.matrix),Dt.rotation.set(0,Math.PI/2-wt.a+.7*Math.sin(ht*2.4+ne),0),Dt.updateMatrix(),o.bolt.setMatrixAt(ne,Dt.matrix),Dt.position.y=Qn,Dt.rotation.set(0,0,0),Dt.scale.set(Ke,Math.max(Ke,.001),Ke),Dt.updateMatrix(),o.beam.setMatrixAt(ne,Dt.matrix)});for(let wt of[o.hoop,o.bolt,o.beam])wt.instanceMatrix.needsUpdate=!0;o.beam.material.opacity=.5+.12*Math.sin(ht*4);{let wt=E.userData.line,ne=wt.geometry.attributes.position;for(let jt=0;jt<ne.count;jt++)ne.setZ(jt,Jn(se+ne.getX(jt),oi-ne.getY(jt),ht)-.15);ne.needsUpdate=!0}for(let wt of E.userData.chev){let[ne,jt]=wt.userData.b;wt.position.y=Jn(ne,jt,ht)*.8}{let wt=E.userData.duck;wt.position.y=Jn(205,45,ht)*1.2-.2,wt.rotation.z=.05*Math.sin(ht*.9),wt.rotation.x=.05*Math.sin(ht*.7+1)}d.lights.forEach((wt,ne)=>{let jt=nt>=0,Ke=nt>-1.8+ne*.6;wt.emissive.set(jt?"#19ff5a":Ke?"#ff1c10":"#000"),wt.emissiveIntensity=jt||Ke?4:0,wt.color.set(jt?"#0a3":"#300")});let Pt=G.shEx||l.ex,it=xt.copy(G.shF||P.R[G.who||0]);it.y=0;let dt=2*Pt/l.shadow;{let wt=it.dot(j),ne=it.dot(Q);it.addScaledVector(j,Math.round(wt/dt)*dt-wt).addScaledVector(Q,Math.round(ne/dt)*dt-ne)}g.target.position.copy(it),g.position.copy(it).addScaledVector(Gi,160);let kt=g.shadow.camera;kt.right!==Pt&&(kt.left=kt.bottom=-Pt,kt.right=kt.top=Pt,kt.near=20,kt.far=330,kt.updateProjectionMatrix()),g.updateMatrixWorld(),g.target.updateMatrixWorld();let Oe=o.dir=Qr(0,0,0).copy(G.l).sub(G.p).setY(0).normalize();_.draw(P.R,nt,b.position.x+Oe.x*38,b.position.z+Oe.z*38),o.advance(P,Y),p.U.s.value=ht,p.U.c.value.set(Math.round(b.position.x+Oe.x*13),0,Math.round(b.position.z+Oe.z*13)),p.U.res.value.set(ve,Ft),p.U.fo.value.copy(_.o),P.R.forEach((wt,ne)=>{let jt=Math.max(wt.y,0);p.U.sh.value[ne].set(wt.x-Gi.x/Gi.y*jt,wt.z-Gi.z/Gi.y*jt-.2,1.25+jt*.12,wt.x<9?0:.62/(1+jt*.1))}),s.shadowMap.needsUpdate=!0;let Mn=[p.M,m.M,u.dome,x.M];if(l.refl){Mn.forEach(jt=>jt.visible=!1),l.crowdRefl||y.all.forEach(jt=>jt.visible=!1),ct.projectionMatrix.copy(b.projectionMatrix),ct.matrixWorld.copy(qe).multiply(b.matrixWorld),ct.matrixWorldInverse.copy(ct.matrixWorld).invert();let wt=ct.matrixWorld.elements,ne=new Se(wt[1],wt[5],wt[9],wt[13]+.12);L(ct.projectionMatrix,ne),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),s.state.reset(),Vt=!0,p.U.reT.value=null,s.setRenderTarget(z),s.setClearColor(0,0),s.clear(),s.render(E,ct),Vt=!1,s.state.reset(),p.U.reT.value=z.texture,Mn.forEach(jt=>jt.visible=!0),l.crowdRefl||y.all.forEach(jt=>jt.visible=!0)}s.setRenderTarget(B),s.setClearColor(0,0),s.clear(),s.render(E,b),St(zt,X),lt.U.t.value=X.texture,lt.U.d.value.set(4/ve,0),St(lt,tt),lt.U.t.value=tt.texture,lt.U.d.value.set(0,4/Ft),St(lt,X),lt.U.t.value=X.texture,lt.U.d.value.set(0,0),St(lt,ut);for(let wt=0;wt<2;wt++)lt.U.t.value=ut.texture,lt.U.d.value.set((1+wt*2)*8/ve,0),St(lt,ot),lt.U.t.value=ot.texture,lt.U.d.value.set(0,(1+wt*2)*8/Ft),St(lt,ut);Ct.U.iVP.value.copy(V).invert(),Ct.U.pVP.value.copy(et?V:at),Ct.U.sc.value=Ee(.55/60/Math.max(F(rt),.004),.1,1.2),Ct.U.zb.value=.075*(G.rush||0),Ct.U.fl.value=G.flash||0,Ct.U.rs.value=G.streak||0,Ct.U.tm.value=rt,Ct.U.asp.value=ue/st,P.R.forEach((wt,ne)=>{Ct.U.rp.value[ne].set(wt.x,wt.y+.9,wt.z,2.2);let jt=yt[ne];et?Ct.U.rd.value[ne].set(0,0,0):Ct.U.rd.value[ne].set(wt.x-jt.x,wt.y-jt.y,wt.z-jt.z),jt.set(wt.x,wt.y,wt.z)}),St(Ct,null),at.copy(V),et=!1};let It=0,F=P=>{let G=P-It;return It=P,G>0&&G<.1?G:.016};{let[G,Y]=dp();o.cansI=new Bn(G,new we({vertexColors:!0,roughness:.35}),48),["#e0201c","#1f9e52","#ffffff","#ffc23a"].map(pe).forEach((J,Pt)=>{for(let it=Pt;it<48;it+=4)o.cansI.setColorAt(it,J)});let rt=new Bn(Y,new we({vertexColors:!0,roughness:.25,metalness:.2}),48);["#ffd23a","#ffffff","#e0201c","#e0201c"].map(pe).forEach((J,Pt)=>{for(let it=Pt;it<48;it+=4)rt.setColorAt(it,J)}),rt.instanceMatrix=o.cansI.instanceMatrix;let nt=new de,ht=new qn(.62,.17,10,28);ht.rotateX(Math.PI/2),nt.add(ht,"#fff",[0,0,0],[0,0,0],[1,1,1],(J,Pt,it,dt)=>Math.floor((Math.atan2(it,J)/Math.PI+1)*4)%2?pe("#fff"):pe("#ffc83d")),o.ringI=new Bn(nt.geo(),new we({vertexColors:!0,roughness:.4}),48);for(let J of[o.cansI,rt,o.ringI])J.frustumCulled=!1,J.castShadow=!0,J.count=42,E.add(J);o.capI=rt}{let G=new de;pp(G);let Y=new bs;[[.18,1],[-.62,-.12],[-.08,-.12],[-.22,-1],[.62,.2],[.08,.2],[.42,1]].forEach(([it,dt],kt)=>kt?Y.lineTo(it,dt):Y.moveTo(it,dt));let rt=new Zs(Y,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});rt.translate(0,0,-.08);let nt=document.createElement("canvas");nt.width=4,nt.height=128;let ht=nt.getContext("2d"),J=ht.createLinearGradient(0,0,0,128);J.addColorStop(0,"#000"),J.addColorStop(.6,"#333"),J.addColorStop(1,"#bbb"),ht.fillStyle=J,ht.fillRect(0,0,4,128);let Pt=new Mi(.75,.95,16,20,1,!0);Pt.translate(0,8,0),o.hoop=new Bn(G.geo(),new we({vertexColors:!0,roughness:.35,emissive:"#1f8f4a",emissiveIntensity:.18}),5),o.bolt=new Bn(rt,new we({color:"#c8ff3d",roughness:.3,emissive:"#b6ff1a",emissiveIntensity:1.5}),5),o.beam=new Bn(Pt,new ts({color:"#c8ff3d",map:new Xs(nt),transparent:!0,blending:js,depthWrite:!1,side:Fe,fog:!1}),5),o.beam.renderOrder=4;for(let it of[o.hoop,o.bolt,o.beam])it.frustumCulled=!1,it.castShadow=it!==o.beam,E.add(it)}return o.steps=async()=>{t(1-7/Rt);try{await s.compileAsync(E,b)}catch{}t(1)},o}var Ip=["engine2","idle","crowd","roar","splash","whoosh","pop","music","vo-ready","vo-off","vo-flip","vo-roll","vo-super","vo-combo","vo-wipe","vo-lead","vo-lost","vo-final","vo-win","vo-lose"];function Pp(){let i=null,t,e,n,s,r=!0,a={},l={},o=0,c=!1,h=null,f={};for(let _ of Ip)l[_]=fetch("au/"+_+".mp3").then(m=>m.ok?m.arrayBuffer():null).catch(()=>null);let u=(_,m,x,M)=>{let y=_.sampleRate,v=(x-m-M)*y|0,E=M*y|0,b=i.createBuffer(_.numberOfChannels,v,y);for(let g=0;g<_.numberOfChannels;g++){let S=_.getChannelData(g),I=b.getChannelData(g),T=m*y|0;for(let C=0;C<v;C++)I[C]=S[T+C];for(let C=0;C<E;C++){let D=C/E;I[C]=I[C]*Math.sqrt(D)+S[T+v+C]*Math.sqrt(1-D)}}return b},d=(_,m,x,M=1)=>{let y=i.createBufferSource(),v=i.createGain();return y.buffer=_,y.loop=!0,y.playbackRate.value=M,v.gain.value=m,y.connect(v).connect(x),y.start(),{s:y,G:v}},p={get on(){return r},async start(){if(i){i.resume();return}let _=window.AudioContext||window.webkitAudioContext;if(!_)return;try{i=new _}catch{return}i.resume();let m=i.createDynamicsCompressor();m.threshold.value=-14,m.ratio.value=5,t=i.createGain(),t.gain.value=r?.9:0,t.connect(m).connect(i.destination),e=i.createGain(),n=i.createGain(),s=i.createGain(),e.gain.value=.3,n.gain.value=.8,s.gain.value=1.1;for(let v of[e,n,s])v.connect(t);if(await Promise.all(Ip.map(async v=>{let E=await l[v];if(E)try{a[v]=await i.decodeAudioData(E)}catch{}})),a.music&&(p.m=d(u(a.music,.05,a.music.duration-.1,.6),1,e)),a.crowd&&(p.c=d(u(a.crowd,.5,a.crowd.duration-.5,1),0,n)),a.engine2){let v=u(a.engine2,.4,a.engine2.duration-.5,.4),E=i.createBiquadFilter();E.type="lowpass",E.frequency.value=2500,E.connect(n),h={lp:E,me:d(v,0,E,.6),ot:d(v,0,n,.8)}}a.idle&&(p.i=d(u(a.idle,.4,a.idle.duration-.5,.4),0,n));let x=i.createBuffer(1,i.sampleRate*2,i.sampleRate),M=x.getChannelData(0);for(let v=0;v<M.length;v++)M[v]=Math.random()*2-1;let y=i.createBiquadFilter();y.type="bandpass",y.frequency.value=700,y.Q.value=.5,y.connect(n),p.w=d(x,0,y),c=!0},toggle(){return r=!r,t&&t.gain.setTargetAtTime(r?.9:0,i.currentTime,.05),r},set(_){r=_,t&&(t.gain.value=r?.9:0)},play(_,m=1,x=1,M=0){if(!c||!a[_])return;let y=i.createBufferSource(),v=i.createGain();y.buffer=a[_],y.playbackRate.value=x,v.gain.value=m,y.connect(v).connect(n),y.start(0,M)},beep(_,m){if(!i)return;let x=i.createOscillator(),M=i.createGain(),y=i.currentTime;x.type="triangle",x.frequency.value=_,M.gain.setValueAtTime(.35,y),M.gain.exponentialRampToValueAtTime(.001,y+m),x.connect(M).connect(n),x.start(y),x.stop(y+m)},say(_,m,x=9){if(!c||!a["vo-"+_])return;let M=i.currentTime;if(!m&&(M<o+.8||M-(f[_]??-99)<x))return;if(p.v&&M<o)try{p.v.stop()}catch{}f[_]=M;let y=i.createBufferSource();y.buffer=a["vo-"+_],y.connect(s),y.start(),p.v=y,o=M+y.buffer.duration,e.gain.setTargetAtTime(.15,M,.08),e.gain.setTargetAtTime(.3,o,.25)},frame(_,m,x){if(!c)return;let M=i.currentTime,y=(b,g,S=.08)=>b.setTargetAtTime(g,M,S),v=x==="race"&&_.t>=-3.5,E=Ce(_.speed/31);h&&(y(h.me.G.gain,v&&_.t>0?mn(.16,.34,E):0),y(h.me.s.playbackRate,(_.air?1.32:mn(.55,1.12,E))+.16*_.boost,.1),y(h.lp.frequency,_.air?1500:mn(1400,6500,E)),y(h.ot.G.gain,v?m*.16:0),y(h.ot.s.playbackRate,mn(.7,1.05,E)*.93)),p.i&&y(p.i.G.gain,v&&_.t<.5?.35:0,.2),p.w&&y(p.w.G.gain,v?E*E*.1+(_.air?.05:0):0),p.c&&y(p.c.G.gain,x==="race"?.1+.42*Math.exp(-Math.max(0,_.z-8)/26)*(.5+.5*Math.exp(-(((_.x-190)/60)**2))+.6*Math.exp(-(((_.x-360)/60)**2))):.28,.3)},pause(_){i&&(_?i.suspend():i.resume())}};return p}var Lt=i=>document.getElementById(i),ci=(i,t,e)=>new O(i,t,e),_1=5.4;var Bc=new URLSearchParams(location.search),Lp=Bc.has("still"),un=(i,t)=>Lt(i).classList.toggle("hide",!t),_e={name:"",rider:0,level:1,sound:1,gfx:"auto",best:{},races:0};try{Object.assign(_e,JSON.parse(localStorage.getItem("splashgpxmas")||"{}"))}catch{}var hr=()=>{try{localStorage.setItem("splashgpxmas",JSON.stringify(_e))}catch{}},Xi=matchMedia("(pointer:coarse)").matches||Bc.has("touch");document.body.classList.toggle("touch",Xi);var Fc=i=>{let t=i/60|0,e=i-t*60;return t+":"+(e<10?"0":"")+e.toFixed(2)},zp=i=>String(i||"").replace(/\s+/g," ").trim().slice(0,12);_e.name=zp(_e.name);var kp=i=>i.replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Lu=i=>i===he.player&&_e.name?_e.name.toUpperCase():Hn[i].name,Hp='<svg class="bolt" viewBox="0 0 20 32" aria-hidden="true"><path d="M13 0 1 18h7L5 32 19 12h-7L17 0z"/></svg>',v1=["","1<sup>ST</sup>","2<sup>ND</sup>","3<sup>RD</sup>","4<sup>TH</sup>"],Dp=`<span class="rh">${Hp}Ride through a ring to refill turbo</span>`,y1=Xi?"<span>Throttle is automatic</span><span><kbd>\u25C0 \u25B6</kbd>Steer</span><span><kbd>TURBO</kbd>Burn the bar</span><span>In the air: <kbd>\u25C0 \u25B6</kbd>Roll <kbd>FLIP</kbd> <kbd>SUPERMAN</kbd></span>"+Dp:"<span><kbd>\u2191</kbd>Go</span><span><kbd>\u2190 \u2192</kbd>Steer</span><span><kbd>\u2193</kbd>Brake</span><span><kbd>Space</kbd>Turbo</span><span>In the air: <kbd>\u2193</kbd>Backflip <kbd>\u2190 \u2192</kbd>Barrel roll <kbd>Space</kbd>Superman</span><span><kbd>R</kbd>Reset</span><span><kbd>P</kbd>Pause</span>"+Dp;Lt("keys").innerHTML=Lt("keys2").innerHTML=y1;var Ai={},Te={st:0,tq:null,l:0,r:0,a:0,z:0},Gp={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",Space:"t",ShiftLeft:"t",ShiftRight:"t"},Ne,he,Xe="load",na=!1,lr=1,Ls=0,Wi=_e.rider,Du=0,oo=0,or=null,oe=Pp();oe.set(!!_e.sound);var hi=()=>he.R[he.player],Vp=i=>{let t=he&&hi();return!t||!t.jump||Xe!="race"?!1:(Te.tq={d:"B",u:"F",l:"L",r:"R",t:"S"}[i],Te.tw=!!t.trick,!0)},cr=Lt("nm");cr.value=_e.name;cr.addEventListener("input",()=>{_e.name=zp(cr.value),hr(),zc()});cr.addEventListener("keydown",i=>{i.stopPropagation(),!i.isComposing&&(i.code==="Enter"?(i.preventDefault(),co()):i.code==="Escape"?cr.blur():!cr.value&&(i.code==="ArrowLeft"||i.code==="ArrowRight")&&(i.preventDefault(),lo((Wi+(i.code==="ArrowLeft"?3:1))%4)))});addEventListener("keydown",i=>{let t=Gp[i.code];if(t){(Xe==="race"||Xe==="menu"&&t!="t")&&i.preventDefault(),!i.repeat&&!Ai[t]&&(Ai[t]=1,Vp(t),Xe==="menu"&&!i.repeat&&(t=="l"&&lo((Wi+3)%4),t=="r"&&lo((Wi+1)%4)));return}i.repeat||(i.code==="Enter"&&document.activeElement===document.body&&(Xe==="menu"||Xe==="res")&&co(),(i.code==="KeyP"||i.code==="Escape")&&Xe==="race"&&kc(!na),i.code==="KeyR"&&Xe==="race"&&!hi().fin&&he.t>1&&he.reset(hi()),i.code==="KeyF"&&Lt("fps").classList.toggle("hide"),i.code==="KeyM"&&Lt("snd").click())});addEventListener("keyup",i=>{let t=Gp[i.code];t&&(Ai[t]=0)});addEventListener("blur",()=>{for(let i in Ai)Ai[i]=0;Te.l=Te.r=Te.a=Te.z=0});document.addEventListener("visibilitychange",()=>{document.hidden&&Xe==="race"&&kc(!0),oe.pause(document.hidden)});{let i=(t,e,n)=>{let s=Lt(t),r=()=>{Te[e]=0,s.classList.remove("on")};s.addEventListener("pointerdown",a=>{a.preventDefault();try{s.setPointerCapture(a.pointerId)}catch{}s.classList.add("on"),(!Vp(n)||e==="l"||e==="r")&&(Te[e]=1)});for(let a of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(a,r)};i("tl","l","l"),i("tr","r","r"),i("ta","a","d"),i("tz","z","t")}{let i=()=>{let t=Lt("nl-badge-frame");document.body.classList.toggle("badge",!!t&&t.getBoundingClientRect().height>10)};new MutationObserver(i).observe(document.body,{childList:!0,subtree:!1,attributes:!1}),setInterval(i,1500)}addEventListener("contextmenu",i=>i.preventDefault());function M1(i){let t=hi(),e=t.in,n=(Ai.r||Te.r?1:0)-(Ai.l||Te.l?1:0);if(Te.st+=Ce(n-Te.st,-i*(n?7:10),i*(n?7:10)),!t.fin){if(e.st=Te.st,e.t=Xi?Te.z?0:1:Ai.u?1:0,e.b=Ai.d||Te.z?1:0,e.tb=Ai.t||Te.a?1:0,Te.tq&&(t.jump&&!t.trick&&t.jump.t>.05?((!Te.tw||t.jump.T-t.jump.t>Kn[Te.tq].d*.85)&&(e.trick=Te.tq),Te.tq=null):t.jump||(Te.tq=null)),he.t<0)e.t&&!Te.pt&&(Te.thrT=he.t),Te.pt=e.t;else if(!Te.rk&&he.t<.25){let s=Te.thrT??(e.t?he.t:null);s!=null&&(Te.rk=1,s>-.32&&(t.kick=1.5,ar("ROCKET START!",1.2),oe.play("whoosh",.6,1.2,.9)))}}}var ce=null;function Eu(i){let t=hi(),e=t.speed,n=e>3?Math.atan2(t.vz,t.vx):t.yaw,s=t.yaw+Np(n-t.yaw)*.45;ce||(ce={a:t.yaw,y:t.y,h:0,d:6.4,f:62,ro:0,k:0});let r=Np(s-ce.a);ce.a+=r*Math.min(1,(t.jump?1.6:4.6)*i);let a=t.jump?1:0;ce.h+=(a-ce.h)*Math.min(1,3*i),ce.y+=((t.y<.9?.15:t.y)-ce.y)*Math.min(1,(t.x<13?9:5)*i);let l=Math.max(t.boost,t.kick>0?1:0);ce.k+=(l-ce.k)*Math.min(1,4*i),ce.d+=(6.3+2.6*ce.h+.9*ce.k-ce.d)*Math.min(1,4*i),ce.f+=(60+Ce(e/24)*12+13*ce.k-ce.f)*Math.min(1,4*i),ce.ro+=(-t.lean*.13-ce.ro)*Math.min(1,5*i);let o=Math.cos(ce.a),c=Math.sin(ce.a),h=(.012+.03*Ce(e/24)**2+.03*ce.k)*(t.air?.3:1)+(t.land<.4&&t.landV>4?.14*Math.exp(-t.land*9):0),f=M=>(Math.sin(Ls*M*6.1+M)*.6+Math.sin(Ls*M*13.7+M*3)*.4)*h,u=t.x-o*ce.d,d=t.z-c*ce.d,p=Qd(u,d,1.2)+1.1;ce.g=p>0?Math.max(p,(ce.g||0)-9*i):Math.max(0,(ce.g||0)-9*i);let _=Math.max(Jn(u,d,he.t)+.7,Math.min(ce.g,p>0?9:ce.g)),m=Math.max(_,ce.y+2.35+.25*ce.h),x=t.x<13?Math.max(m,De+1.6*ai(16,4,u)+.6):m;return{p:ci(u+f(1.1),x+f(1.3),d+f(.9)),l:ci(t.x+o*7,mn(ce.y+.95,t.y+.7,.55*ce.h),t.z+c*7),f:ce.f,ro:ce.ro,rush:Ce(e/22-.35)*.75+ce.k*.6,streak:ce.k,who:t.k}}var Np=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i},ta=null;function Wp(i){let t=he.R[Wi],e=innerWidth<innerHeight,n={z:t.z};ta||(ta={z:t.z}),ta.z+=(n.z-ta.z)*Math.min(1,5*i);let s=ta.z,r=Math.sin(Ls*.3)*.18;return{p:ci(t.x+3.5,t.y+1.5+.05*Math.sin(Ls*.5),s+1+r),l:ci(t.x-.4,t.y+(e?1:1.12),s+(e?-.05:.78)),f:e?44:40,who:Wi,shEx:12,shF:ci(t.x,0,s),menu:Wi}}function b1(i,t,e){return{...t,p:i.p.clone().lerp(t.p,e),l:i.l.clone().lerp(t.l,e),f:mn(i.f,t.f,e),ro:(t.ro||0)*e}}function S1(i){if(Xe==="menu")return Wp(i);let t=hi();if(he.t<.7){let e=Ce((he.t+4)/4),n={p:ci(-10.6+1.2*e,5.6,oi),l:ci(10,4.9-.4*e,oi),f:54,who:t.k};return he.t<-.5?n:b1(n,Eu(i),ai(-.5,.7,he.t))}if(t.fin){let e=he.t-t.fin;or||(or={a:t.yaw});let n=or.a+mn(-.5,.7,Ce(e/9)),s=mn(6.5,4.5,ai(0,2.5,e));return ai(.35,.36,e)?(or.c||(or.c=1,Ne.cut()),{p:ci(t.x+Math.cos(n)*s,Math.max(1.75,t.y+1.4),t.z+Math.sin(n)*s),l:ci(t.x,t.y+1.35,t.z).add(ci(Math.sin(n),0,-Math.cos(n)).multiplyScalar(-1.5*(innerWidth>innerHeight?1:0)*ai(1.5,3,e))),f:44,who:t.k,flash:0}):Eu(i)}return Eu(i)}var Ou=[];{Lt("riders").innerHTML=Hn.map((n,s)=>`<button class="sk" data-i="${s}" style="--k:${n.main}">${n.name}</button>`).join(""),Lt("riders").onclick=n=>{let s=n.target.closest("button");s&&lo(+s.dataset.i)},Lt("lv").innerHTML=ja.map((n,s)=>`<button data-i="${s}">${n.n}</button>`).join(""),Lt("lv").onclick=n=>{let s=n.target.closest("button");s&&(_e.level=+s.dataset.i,hr(),zc())},Lt("pos").innerHTML=Hn.map(n=>`<div class="sk" style="--k:${n.main}"><i></i><s></s><b></b><em></em></div>`).join(""),Ou.push(...Lt("pos").children);let i=n=>n,t=n=>n,e="";for(let n=0;n<vn.N;n+=4)e+=(n?"L":"M")+vn.x[n].toFixed(1)+" "+vn.z[n].toFixed(1);Lt("map").setAttribute("viewBox","-12 8 458 80"),Lt("map").innerHTML=`<path d="${e}Z" fill="none" stroke="rgba(10,24,48,.8)" stroke-width="13" stroke-linejoin="round"/><path d="${e}Z" fill="none" stroke="#fff" stroke-width="4"/><path d="M-4 17.25H70" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/><path d="M372 6V29" stroke="#c8ff3d" stroke-width="6"/>`+Sc.map(n=>`<rect x="${n[0]-5}" y="${n[1]-5}" width="10" height="10" transform="rotate(45 ${n[0]} ${n[1]})" fill="#c8ff3d" stroke="#0a1830" stroke-width="2.5"/>`).join("")+Hn.map(n=>`<circle r="8" fill="${n.main}" stroke="#fff" stroke-width="2.5"/>`).join("")}var wu=[...Lt("map").querySelectorAll("circle")],Tu=[...Lt("map").querySelectorAll("rect")];function E1(){Ou.forEach((i,t)=>{let e=i.querySelector("b"),n=Lu(t);e.textContent=n,e.style.fontSize=Math.min(1,7.5/n.length)+"em"})}function zc(){[...Lt("riders").children].forEach((e,n)=>e.setAttribute("aria-pressed",n===Wi)),[...Lt("lv").children].forEach((e,n)=>e.setAttribute("aria-pressed",n===_e.level));let i=Hn[Wi],t=_e.name?_e.name.toUpperCase():i.name;Lt("plate").innerHTML=`<b class="sk" style="background:${i.main};font-size:calc(var(--u)*${Math.min(8,60/t.length)})">${kp(t)}<small>#${i.num}</small></b><span class="sk">${_e.name?"Riding as "+i.name:i.tag}</span>`}function lo(i){Wi=_e.rider=i,hr(),zc(),oe.start(),oe.play("whoosh",.25,1.6,1)}function ar(i,t=1.4,e){Lt("msg").innerHTML=`<span class="sk" style="${e?"background:"+e:""}">${i}</span>`,Lt("msg").style.opacity=1,Du=t}function Up(i,t,e){let n=document.createElement("div");n.className="sk",n.style.setProperty("--k",e),n.innerHTML=i+(t?`<small>+${t}</small>`:"");let s=Lt("call");for(s.append(n);s.children.length>(Xi?2:4);)s.firstChild.remove();setTimeout(()=>n.style.opacity=0,1700),setTimeout(()=>n.remove(),2100)}var Fp=()=>{let i=Lt("tb");i.classList.remove("hit"),i.offsetWidth,i.classList.add("hit")},Op={},Vi=(i,t,e)=>{Op[i]!==e&&(Op[i]=e,t.innerHTML=e)},Nu="";function w1(i){let t=hi(),e=he.t;Lt("hud").classList.toggle("fin",!!t.fin);let n=e<-1.8?"":e<-1.2?"3":e<-.6?"2":e<0?"1":e<.8?"GO!":"";if(n!==Nu){Nu=n;let l=Lt("cd");l.textContent=n,l.style.color=n==="GO!"?"var(--lime)":"#fff",l.classList.remove("pop"),l.offsetWidth,l.classList.add("pop"),n&&oe.beep(n==="GO!"?1480:740,n==="GO!"?.6:.2),n==="GO!"&&(oe.say("off",!0),oe.play("roar",.5))}let s=[...he.R].sort((l,o)=>l.pos-o.pos),r=s[0];s.forEach((l,o)=>{let c=Ou[l.k],h=`calc(var(--u)*${o*4.35})`;c._t!==h&&(c._t=h,c.style.top=h),Vi("p"+l.k,c.children[0],o+1),c.classList.toggle("me",l.k===he.player),(Fu+l.k*3)%12===0&&Vi("g"+l.k,c.querySelector("em"),o===0||e<1?"":l.fin&&r.fin?"+"+(l.fin-r.fin).toFixed(2):"+"+Math.max(0,(r.P-l.P)/22).toFixed(1))}),Vi("lap",Lt("lap").firstElementChild,`LAP ${Math.min(Is,t.lap+1)}/${Is}`),Vi("time",Lt("lap").lastElementChild,Fc(Math.max(0,t.fin||e))),Vi("spd",Lt("sp").querySelector("span"),String(Math.round(t.speed*_1))),Lt("tb").firstElementChild.style.transform=`scaleX(${t.turbo.toFixed(3)})`,Lt("tb").classList.toggle("on",t.boost>0),Lt("tb").classList.toggle("full",t.turbo>.95&&!t.boost),Vi("pl",Lt("pl"),e>1?v1[t.pos]:""),he.R.forEach((l,o)=>{wu[o].setAttribute("cx",l.x),wu[o].setAttribute("cy",l.z),wu[o].setAttribute("r",o===he.player?10:7)}),he.rings.forEach((l,o)=>{let c=l.t>0?.2:1;Tu[o]._o!==c&&(Tu[o].style.opacity=Tu[o]._o=c)}),Du>0&&(Du-=i)<=0&&(Lt("msg").style.opacity=0);let a=t.jump;if(un("air",!!a&&!t.fin),a){let l=Ce(1-a.t/a.T),o=Lt("air"),c=t.trick?Kn[t.trick.id].d*.8-t.trick.t:0,h=c>a.T-a.t;o.querySelector("i").style.transform=`scaleX(${l})`,o.querySelector("u").style.transform=`scaleX(${t.trick?Ce((Kn[t.trick.id].d-t.trick.t)/a.T):0})`,o.classList.toggle("bad",h),Vi("air",o.querySelector("p"),t.trick?h?"TOO LATE!":"HOLD ON\u2026":a.T-a.t>Kn.L.d?Xi?"\u25C0 \u25B6 roll \xB7 FLIP \xB7 SUPERMAN":"<kbd>\u2193</kbd>flip &nbsp;<kbd>\u2190 \u2192</kbd>roll &nbsp;<kbd>Space</kbd>superman":"LAND IT")}Xi&&(Vi("ta",Lt("ta"),a?"FLIP":"TURBO"),Vi("tz",Lt("tz"),a?"SUPER<br>MAN":"BRAKE"))}function T1(){let i=hi();for(let t of he.ev){Ne.event(t,he);let e=t.k===he.player,n=he.R[t.k],s=e?0:Math.hypot(n.x-i.x,n.z-i.z),r=e?1:Math.max(0,1-s/45);if((t.type==="splash"||t.type==="land"||t.type==="wipe")&&oe.play("splash",.55*r*Ce(t.v/9,.4,1.2),t.type==="wipe"?.8:.95+Math.random()*.2),t.type==="hop"&&oe.play("splash",.18*r,1.4),e)switch(t.type){case"lip":oe.play("whoosh",.35,1.1,1),i.z<45&&oe.play("roar",.25,1);break;case"trickDone":Up(Kn[t.id].n,t.p,Hn[t.k].main),oe.beep(520+130*t.n,.16),t.n===1&&oe.say({B:"flip",F:"flip",L:"roll",R:"roll",S:"super"}[t.id],!1,16);break;case"bank":t.n>1&&(ar(`${t.n}x COMBO +${t.p}`,1.5),oe.say("combo",!1,20),oe.play("roar",.5));break;case"wipe":ar("WIPEOUT!",1.4,"var(--red)"),oe.say("wipe",!0);break;case"turbo":oe.play("whoosh",.5,1.5,1.1);break;case"reset":Te.tq=null,Lt("fade").style.opacity=1,oe.play("whoosh",.35,.7,.8);break;case"placed":Ne.cut(),ce=null,Lt("fade").style.opacity=0,ar("BACK ON TRACK",wc);break;case"ring":ar(Hp+"TURBO FULL",1.2),Fp(),[784,988,1319].forEach((a,l)=>setTimeout(()=>oe.beep(a,.18),l*75)),oe.play("whoosh",.45,1.7,1);break;case"can":Fp(),oe.beep(980,.1),setTimeout(()=>oe.beep(1470,.14),70);break;case"buoy":case"bump":case"knock":oe.beep(130,.12);break;case"pass":t.pos===1&&he.t>9&&!i.fin&&oe.say("lead",!1,14);break;case"lap":ar(t.lap===Is?"FINAL LAP":"LAP "+t.lap,1.8,t.lap===Is?"var(--red)":""),t.lap===Is&&oe.say("final",!0),oe.play("roar",.4);break;case"finish":lr=.25,Lt("call").innerHTML="",oo=0,oe.say(t.place===1?"win":"lose",!0),oe.play("roar",.9),t.place===1&&(oe.play("pop",.8),setTimeout(()=>oe.play("pop",.7,.85),900)),ar(["","WINNER!","2ND PLACE","3RD PLACE","4TH PLACE"][t.place],2.2,t.place===1?"var(--red)":"");break}else t.type==="pass"&&t.pos===1&&i.pos===2&&he.t>9&&!i.fin&&oe.say("lost",!1,14),t.type==="trickDone"&&s<40&&!Xi&&Up(Hn[t.k].name+" "+Kn[t.id].n.toLowerCase(),0,"rgba(10,24,48,.8)")}he.ev.length=0}function Xp(){let i=[[1,2,0,3],[2,1,0,3],[0,3,1,2],[0,3,2,1]];return new Tc({player:Wi,level:_e.level,seed:Math.random()*1e9|0})}function Uu(){Xe="menu",na=!1,Lt("fade").style.opacity=0,he=Xp(),Ne.reset(),ce=null,ta=null,or=null,lr=1,un("menu",1),un("hud",0),un("res",0),un("pause",0),un("pz",0),un("gfx",1),zc()}function co(){oe.start();let i=_e.races;_e.races++,hr(),he=Xp(),Ne.reset(),ce=null,or=null,lr=1,Nu="",Te.rk=0,Te.thrT=null,Te.pt=0,Te.tq=null,oo=0,Xe="race",na=!1,E1(),Lt("call").innerHTML="",Lt("msg").style.opacity=Lt("fade").style.opacity=0;for(let t of["menu","res","pause"])un(t,0);un("hud",1),un("pz",1),un("gfx",0),un("touch",Xi),document.activeElement&&document.activeElement.blur(),setTimeout(()=>oe.say("ready",!0),250)}function kc(i){Xe!=="race"||hi().fin||(na=i,un("pause",i),oe.pause(i),i||(ao=0))}function Bp(i){let t=hi();if(i){Xe="res",un("hud",0),un("res",1),un("pz",0),un("gfx",1);let n=_e.best[_e.level],s=!n||t.fin<n;s&&(_e.best[_e.level]=t.fin,hr()),Lt("rh").textContent=t.pos===1?Lu(t.k)+" WINS":["","","2ND PLACE","3RD PLACE","4TH PLACE"][t.pos],Lt("rs").textContent=s?"New best time on "+ja[_e.level].n:"Best on "+ja[_e.level].n+": "+Fc(_e.best[_e.level]);let r=Object.values(t.tricks).reduce((a,l)=>a+l,0);Lt("st").textContent=`Best lap ${Fc(Math.min(...t.lapT.slice(1)))}. ${r} trick${r===1?"":"s"} landed for ${t.score} points, ${t.rings} turbo ring${t.rings===1?"":"s"} and ${t.cans} present${t.cans===1?"":"s"} grabbed, ${t.wipes} wipeout${t.wipes===1?"":"s"}.`}let e=[...he.R].sort((n,s)=>n.pos-s.pos);Vi("tab",Lt("tab"),e.map((n,s)=>`<div class="sk ${n.k===he.player?"me":""}" style="--k:${Hn[n.k].main}"><i>${s+1}</i>${kp(Lu(n.k))}<span>${n.score} pts</span><span>${n.fin?Fc(n.fin):"racing"}</span></div>`).join(""))}Lt("go").onclick=Lt("again").onclick=Lt("restart").onclick=()=>{oe.pause(!1),co()};Lt("tomenu").onclick=Lt("quit").onclick=()=>{oe.pause(!1),Uu()};Lt("resume").onclick=()=>kc(!1);Lt("pz").onclick=()=>kc(!na);var qp=()=>Lt("snd").textContent=oe.on?"Sound on":"Sound off";Lt("snd").onclick=()=>{oe.start(),_e.sound=oe.toggle()?1:0,hr(),qp()};qp();var Oc=["auto","low","medium","high"],Yp=()=>Xi?Math.min(screen.width,screen.height)>700?1:0:2,Zp=()=>Lt("gfx").textContent="Graphics: "+_e.gfx[0].toUpperCase()+_e.gfx.slice(1);Zp();Lt("gfx").onclick=()=>{_e.gfx=Oc[(Oc.indexOf(_e.gfx)+1)%4],hr(),Zp(),Ne.setTier(_e.gfx==="auto"?Yp():Oc.indexOf(_e.gfx)-1),Ne.setScale(1),Ne.cut(),ea=0};var Au=0,Ru=0,ao=0,Fu=0,Cu=0,Iu=0,ea=0;function $p(i){if(Fu++,Ls+=i,na)return;let t=i*lr;if(Xe==="race"||Xe==="res"){Xe==="race"&&M1(t);let r=Math.max(1,Math.ceil(t*120));for(let a=0;a<r;a++)he.step(t/r);T1(),hi().fin&&(oo+=i,oo>.9&&(lr=Math.min(1,lr+i*1.5)),oo>3.6&&Xe==="race"?Bp(!0):Xe==="res"&&Fu%20===0&&Bp()),Xe==="race"&&w1(i)}else t=i;let e=S1(t);Xe==="menu"&&(e.wt=Ls),Ne.frame(he,e,t,Ls);let n=hi(),s=0;for(let r of he.R)r!==n&&(s=Math.max(s,1-Math.hypot(r.x-n.x,r.z-n.z)/30));oe.frame({...n,t:he.t},s,Xe==="res"?"race":Xe)}function A1(i){if(_e.gfx!=="auto"||Xe==="load"||document.hidden||i>250||(Cu+=i,++Iu<45))return;let t=Cu/Iu;Cu=Iu=0,t>20.5?ea++:ea=Math.max(0,ea-.5),ea>=2&&(ea=0,t>34&&Ne.tier>0?Ne.setTier(Ne.tier-1):Ne.scale>.66?Ne.setScale(Ne.scale*.86):Ne.tier>0?Ne.setTier(Ne.tier-1):Ne.scale>.5&&Ne.setScale(Ne.scale*.9))}function Jp(i){if(requestAnimationFrame(Jp),!ao){ao=i;return}let t=i-ao;ao=i,Au+=t,++Ru>=30&&(Lt("fps").textContent=Math.round(1e3*Ru/Au)+" fps \xB7 "+["low","medium","high"][Ne.tier]+" \xB7 "+Ne.px.join("x"),Au=Ru=0),A1(t),$p(Math.min(t/1e3,.05))}var Pu=["Chilling the sea\u2026","Snowing on the beach\u2026","Waxing the skis\u2026","Handing out Santa hats\u2026","Letting the crowd in\u2026","Checking the start lights\u2026"];(async()=>{try{await Promise.all(["900 20px Saira Extra Condensed","700 20px Saira Extra Condensed"].map(n=>document.fonts.load(n)));let i=Lt("c"),t=Bc.has("q")?+Bc.get("q"):_e.gfx==="auto"?Yp():Oc.indexOf(_e.gfx)-1;Ne=await Cp(i,n=>{Lt("bar").firstElementChild.style.width=n*100+"%",Lt("lt").textContent=Pu[Math.min(Pu.length-1,n*Pu.length|0)]},t,Lp);let e=()=>Ne.resize(innerWidth,innerHeight);e(),addEventListener("resize",e),Uu(),await Ne.steps(),Ne.frame(he,Wp(.016),.016,0),un("opts",1),!_e.name&&!Xi&&cr.focus({preventScroll:!0}),Lt("load").style.opacity=0,setTimeout(()=>un("load",0),500),window.GAME={get G(){return he},E:Ne,tick:$p,start:co,menu:Uu,K:Ai,I:Te,A:oe,set sel(n){lo(n)},get mode(){return Xe},get cam(){return ce},set slow(n){lr=n},frame:(n,s)=>Ne.frame(he,{...n,p:ci(...n.p),l:ci(...n.l)},.016,Ls+=.016),ready:1},Lp||requestAnimationFrame(Jp)}catch(i){console.error(i),Lt("lt").textContent="This browser could not start the 3D view. Try Chrome or Safari with hardware acceleration on. ("+(i&&i.message||i)+")"}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
