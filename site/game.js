(()=>{var of=0,uh=1,lf=2;var ks=1,cf=2,Tr=3,Ci=0,xn=1,ke=2,Hs=0,wr=1,Ea=2,fh=3,dh=4,pl=5;var Gs=100,hf=101,uf=102,ff=103,df=104,pf=200,Ta=201,mf=202,gf=203,ph=204,mh=205,xf=206,_f=207,vf=208,yf=209,Mf=210,Sf=211,bf=212,Ef=213,Tf=214,Po=0,Lo=1,Do=2,mr=3,No=4,Uo=5,Fo=6,Oo=7,gh=0,wf=1,Af=2,ti=0,xh=1,_h=2,vh=3,yh=4,Mh=5,Sh=6,bh=7;var Eh=300,Zi=301,_s=302,wa=303,Aa=304,hs=1e3,bi=1001,Bo=1002,Xe=1003,ml=1004;var Th=1005;var mn=1006,Rf=1007;var xi=1008;var Pn=1009,wh=1010,Ah=1011,Ar=1012,gl=1013,Gn=1014,tn=1015,sn=1016,xl=1017,_l=1018,Vs=1020,Rh=35902,Ch=35899,Ih=1021,Ph=1022,un=1023,Ei=1026,Ii=1027,vl=1028,yl=1029,vs=1030,Ml=1031;var Sl=1033,Ra=33776,Ca=33777,Ia=33778,Pa=33779,bl=35840,El=35841,Tl=35842,wl=35843,Al=36196,Rl=37492,Cl=37496,Il=37488,Pl=37489,La=37490,Ll=37491,Dl=37808,Nl=37809,Ul=37810,Fl=37811,Ol=37812,Bl=37813,zl=37814,kl=37815,Hl=37816,Gl=37817,Vl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,Zl=36494,$l=36495,Jl=36283,Kl=36284,Da=36285,jl=36286;var ta=2300,zo=2301,Co=2302,th=2303,eh=2400,nh=2401,ih=2402;var Cf=3200,Na=3201;var Ql=0,If=1,$i="",pn="srgb",Ds="srgb-linear",ea="linear",Re="srgb";var Io=7680;var Pf=519,Lf=512,Df=513,Nf=514,Lh=515,Uf=516,Ff=517,Dh=518,Nh=519,Of=35044,Ji=35048;var Uh="300 es",Jn=2e3,gr=2001;function Dp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Np={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Np.Float16Array=Float16Array);function Up(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function na(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bf(){let i=na("canvas");return i.style.display="block",i}var wu={},xr=null;function Fh(...i){let t="THREE."+i.shift();xr?xr("log",t,...i):console.log(t,...i)}function zf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=zf(i);let t="THREE."+i.shift();if(xr)xr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function qt(...i){i=zf(i);let t="THREE."+i.shift();if(xr)xr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Kn(...i){let t=i.join(" ");t in wu||(wu[t]=!0,Yt(...i))}function kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hf={[Po]:Po,[Do]:Fo,[No]:No,[mr]:Uo,[Lo]:Lo,[Fo]:Do,[Oo]:Oo,[Uo]:mr},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ac=Math.PI/180,ko=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Fp(i,t){return(i%t+t)%t}function Rc(i,t,e){return(1-e)*i+e*t}function tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Op(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*v;m<0&&(u=-u,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,o=Math.sin(o*y)/M,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cc.copy(this).projectOnVector(t),this.sub(Cc)}reflect(t){return this.sub(Cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cc=new O,Au=new In,$t=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],M=s[4],_=s[7],E=s[2],b=s[5],x=s[8];return r[0]=a*v+o*y+l*E,r[3]=a*m+o*M+l*b,r[6]=a*g+o*_+l*x,r[1]=c*v+h*y+f*E,r[4]=c*m+h*M+f*b,r[7]=c*g+h*_+f*x,r[2]=u*v+d*y+p*E,r[5]=u*m+d*M+p*b,r[8]=u*g+d*_+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new $t,Ru=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zp(){let i={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(s.r=pr(s.r),s.g=pr(s.g),s.b=pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?ea:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ds]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:Re,toXYZ:Ru,fromXYZ:Cu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var pe=zp();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tr,Ho=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{tr===void 0&&(tr=na("canvas")),tr.width=t.width,tr.height=t.height;let s=tr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=tr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=na("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kp=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pc(s[a].image)):r.push(Pc(s[a]))}else r=Pc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ho.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Hp=0,Lc=new O,Rn=class i extends Ti{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bi,s=bi,r=mn,a=xi,o=un,l=Pn,c=i.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Rr(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lc).x}get height(){return this.source.getSize(Lc).y}get depth(){return this.source.getSize(Lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Eh;Rn.DEFAULT_ANISOTROPY=1;var me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(d+1)/2,E=(g+1)/2,b=(h+u)/4,x=(f+v)/4,S=(p+m)/4;return M>_&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=x/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Je=class extends Go{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends Rn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,m)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Vp)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),as.crossVectors(n,Fn),as.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),as.crossVectors(n,Fn)),as.normalize(),to.crossVectors(Fn,as),s[0]=as.x,s[4]=to.x,s[8]=Fn.x,s[1]=as.y,s[5]=to.y,s[9]=Fn.y,s[2]=as.z,s[6]=to.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],M=n[7],_=n[11],E=n[15],b=s[0],x=s[4],S=s[8],I=s[12],T=s[1],C=s[5],U=s[9],A=s[13],D=s[2],F=s[6],k=s[10],H=s[14],Z=s[3],q=s[7],it=s[11],dt=s[15];return r[0]=a*b+o*T+l*D+c*Z,r[4]=a*x+o*C+l*F+c*q,r[8]=a*S+o*U+l*k+c*it,r[12]=a*I+o*A+l*H+c*dt,r[1]=h*b+f*T+u*D+d*Z,r[5]=h*x+f*C+u*F+d*q,r[9]=h*S+f*U+u*k+d*it,r[13]=h*I+f*A+u*H+d*dt,r[2]=p*b+v*T+m*D+g*Z,r[6]=p*x+v*C+m*F+g*q,r[10]=p*S+v*U+m*k+g*it,r[14]=p*I+v*A+m*H+g*dt,r[3]=y*b+M*T+_*D+E*Z,r[7]=y*x+M*C+_*F+E*q,r[11]=y*S+M*U+_*k+E*it,r[15]=y*I+M*A+_*H+E*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*d-c*u,M=o*d-c*f,_=o*u-l*f,E=a*d-c*h,b=a*u-l*h,x=a*f-o*h;return e*(v*y-m*M+g*_)-n*(p*y-m*E+g*b)+s*(p*M-v*E+g*x)-r*(p*_-v*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*o-n*a,M=e*l-s*a,_=e*c-r*a,E=n*l-s*o,b=n*c-r*o,x=s*c-r*l,S=h*v-f*p,I=h*m-u*p,T=h*g-d*p,C=f*m-u*v,U=f*g-d*v,A=u*g-d*m,D=y*A-M*U+_*C+E*T-b*I+x*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return t[0]=(o*A-l*U+c*C)*F,t[1]=(s*U-n*A-r*C)*F,t[2]=(v*x-m*b+g*E)*F,t[3]=(u*b-f*x-d*E)*F,t[4]=(l*T-a*A-c*I)*F,t[5]=(e*A-s*T+r*I)*F,t[6]=(m*_-p*x-g*M)*F,t[7]=(h*x-u*_+d*M)*F,t[8]=(a*U-o*T+c*S)*F,t[9]=(n*T-e*U-r*S)*F,t[10]=(p*b-v*_+g*y)*F,t[11]=(f*_-h*b-d*y)*F,t[12]=(o*I-a*C-l*S)*F,t[13]=(e*C-n*I+s*S)*F,t[14]=(v*M-p*E-m*y)*F,t[15]=(h*E-f*M+u*y)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,m=a*f,g=o*f,y=l*c,M=l*h,_=l*f,E=n.x,b=n.y,x=n.z;return s[0]=(1-(v+g))*E,s[1]=(d+_)*E,s[2]=(p-M)*E,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(u+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(p+M)*x,s[9]=(m-y)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=er.set(s[0],s[1],s[2]).length(),o=er.set(s[4],s[5],s[6]).length(),l=er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let c=1/a,h=1/o,f=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Jn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===gr)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Jn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===gr)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},er=new O,li=new te,Gp=new O(0,0,0),Vp=new O(1,1,1),as=new O,to=new O,Fn=new O,Iu=new te,Pu=new In,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pu.setFromEuler(this),this.setFromQuaternion(Pu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wp=0,Lu=new O,nr=new In,ki=new te,eo=new O,Xr=new O,Xp=new O,qp=new In,Du=new O(1,0,0),Nu=new O(0,1,0),Uu=new O(0,0,1),Fu={type:"added"},Yp={type:"removed"},ir={type:"childadded",child:null},Dc={type:"childremoved",child:null},Nc=!0,Uc=!0,gn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Cn,n=new In,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new $t}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Nc,this.matrixWorldAutoUpdate=Uc,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Du,t)}rotateY(t){return this.rotateOnAxis(Nu,t)}rotateZ(t){return this.rotateOnAxis(Uu,t)}translateOnAxis(t,e){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Du,t)}translateY(t){return this.translateOnAxis(Nu,t)}translateZ(t){return this.translateOnAxis(Uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Xr,eo,this.up):ki.lookAt(eo,Xr,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(ki),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fu),ir.child=t,this.dispatchEvent(ir),ir.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yp),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fu),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,qp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc=t}};gn.DEFAULT_UP=new O(0,1,0);var di=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},As={h:0,s:0,l:0};function Fc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Fp(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Fc(a,r,t+1/3),this.g=Fc(a,r,t),this.b=Fc(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=Gf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=pr(t.r),this.g=pr(t.g),this.b=pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return pe.workingToColorSpace(bn.copy(this),t),Math.round(ce(bn.r*255,0,255))*65536+Math.round(ce(bn.g*255,0,255))*256+Math.round(ce(bn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=pn){pe.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(As),ci.s===0&&(ci.h=As.h),As.s===0&&(As.h=ci.h);let n=Rc(ci.h,As.h,e),s=Rc(ci.s,As.s,e),r=Rc(ci.l,As.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Kt;Kt.NAMES=Gf;var ra=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var pi=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new O,Hi=new O,Oc=new O,Gi=new O,sr=new O,rr=new O,Ou=new O,Bc=new O,zc=new O,kc=new O,Hc=new me,Gc=new me,Vc=new me,aa=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Hi.subVectors(n,e),Oc.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(Hi),l=hi.dot(Oc),c=Hi.dot(Hi),h=Hi.dot(Oc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(a,Gi.y),l.addScaledVector(o,Gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hc.setScalar(0),Gc.setScalar(0),Vc.setScalar(0),Hc.fromBufferAttribute(t,e),Gc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hc,r.x),a.addScaledVector(Gc,r.y),a.addScaledVector(Vc,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Hi.subVectors(t,e),hi.cross(Hi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Hi.subVectors(this.a,this.b),hi.cross(Hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;sr.subVectors(s,n),rr.subVectors(r,n),Bc.subVectors(t,n);let l=sr.dot(Bc),c=rr.dot(Bc);if(l<=0&&c<=0)return e.copy(n);zc.subVectors(t,s);let h=sr.dot(zc),f=rr.dot(zc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(sr,a);kc.subVectors(t,r);let d=sr.dot(kc),p=rr.dot(kc);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(rr,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Ou.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(Ou,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(n).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(qr),io.subVectors(this.max,qr),ar.subVectors(t.a,qr),or.subVectors(t.b,qr),lr.subVectors(t.c,qr),!Wc($p,ar,or,lr,io)))return!1;os.subVectors(or,ar),ls.subVectors(lr,or),Rs.subVectors(ar,lr);let e=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Rs.z,Rs.y,os.z,0,-os.x,ls.z,0,-ls.x,Rs.z,0,-Rs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Rs.y,Rs.x,0];return Wc(e,ar,or,lr,io)?(so.crossVectors(os,ls),e=[so.x,so.y,so.z],Wc(e,ar,or,lr,io)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new O,new O,new O,new O,new O,new O,new O,new O],ui=new O,no=new wi,ar=new O,or=new O,lr=new O,os=new O,ls=new O,Rs=new O,qr=new O,io=new O,so=new O,Cs=new O,$p=[1,0,0,0,1,0,0,0,1];function Wc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Cs.fromArray(i,r);let o=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qe=new O,ro=new pt,Jp=0,Ce=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Of,this.updateRanges=[],this.gpuType=tn,this.version=0,this._normalizationScale=t!==void 0?Oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Op(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bp(t,this.array)}};var Ns=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Us=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kp=new wi,Yr=new O,Xc=new O,Ai=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Xc)),this.expandByPoint(Yr.copy(t.center).sub(Xc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jp=0,$n=new te,qc=new gn,cr=new O,On=new wi,Zr=new wi,Mi=new O,ao=new O,oo=new O,Se=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dp(t)?Us:Ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return qc.lookAt(t),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cr).negate(),this.translate(cr.x,cr.y,cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,On.min),oo.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(oo)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(ao.addVectors(On.min,Zr.min),oo.addVectors(On.max,Zr.max),On.expandByPoint(ao),On.expandByPoint(oo)):(On.expandByPoint(Zr.min),On.expandByPoint(Zr.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mi.fromBufferAttribute(o,c),l&&(cr.fromBufferAttribute(t,c),Mi.add(cr)),s=Math.max(s,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ce(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new O,l[I]=new O;let h=new O,f=new O,u=new O,d=new pt,p=new pt,v=new pt,m=new O,g=new O;function y(I,T,C){c[I]=c[T]=c[C]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,T),u.fromBufferAttribute(n,C),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,C),f.sub(h),u.sub(h),p.sub(d),v.sub(d);let U=1/(p.x*v.y-v.x*p.y);isFinite(U)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(U),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(U),o[I].add(m),o[T].add(m),o[C].add(m),l[I].add(g),l[T].add(g),l[C].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,T=M.length;I<T;++I){let C=M[I],U=C.start,A=C.count;for(let D=U,F=Math.min(t.count,U+A);D<F;D+=3)y(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new O,E=new O,b=new O,x=new O;function S(I){b.fromBufferAttribute(s,I),x.copy(b);let T=o[I];_.copy(T),_.sub(b.multiplyScalar(b.dot(T))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),E.crossVectors(x,T);let U=E.dot(l[I])<0?-1:1;a.setXYZW(I,_.x,_.y,_.z,U)}for(let I=0,T=n.count;I<T;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,f=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Ce(u,h,f)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yc=new O,Qp=new O,tm=new $t,fi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Yc.subVectors(n,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tm.getNormalMatrix(t),s=this.coplanarPoint(Yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},em=0,us=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=wr,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ph,this.blendDst=mh,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Wi=new O,Zc=new O,lo=new O,co=new O,Wo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Zc.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),co.copy(this.origin).sub(Zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lo),o=co.dot(this.direction),l=-co.dot(lo),c=co.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Zc).addScaledVector(lo,u),d}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,y=n.y-a.y,M=n.z-a.z,_=Math.abs(l),E=Math.abs(c),b=Math.abs(h),x,S,I,T,C,U,A,D,F,k,H,Z;if(_>=E&&_>=b?(I=l,U=f,F=p,Z=g,l>=0?(x=c,S=h,T=u,C=d,A=v,D=m,k=y,H=M):(x=h,S=c,T=d,C=u,A=m,D=v,k=M,H=y)):E>=b?(I=c,U=u,F=v,Z=y,c>=0?(x=h,S=l,T=d,C=f,A=m,D=p,k=M,H=g):(x=l,S=h,T=f,C=d,A=p,D=m,k=g,H=M)):(I=h,U=d,F=m,Z=M,h>=0?(x=l,S=c,T=f,C=u,A=p,D=v,k=g,H=y):(x=c,S=l,T=u,C=f,A=v,D=p,k=y,H=g)),I===0)return null;let q=x/I,it=S/I,dt=1/I,ht=T-q*U,kt=C-it*U,j=A-q*F,ut=D-it*F,Mt=k-q*Z,Lt=H-it*Z,mt=Mt*ut-Lt*j,Bt=ht*Lt-kt*Mt,be=j*kt-ut*ht;if(s){if(mt<0||Bt<0||be<0)return null}else if((mt<0||Bt<0||be<0)&&(mt>0||Bt>0||be>0))return null;let zt=mt+Bt+be;if(zt===0)return null;let Qt=dt*(mt*U+Bt*F+be*Z);return(zt>0?Qt<0:Qt>0)?null:this.at(Qt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fs=class extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bu=new te,Is=new Wo,ho=new Ai,zu=new O,uo=new O,fo=new O,po=new O,ku=new O,Hu=new O,Gu=new O,mo=new pt,go=new pt,xo=new pt,$c=new me,_o=new me,Vu=new O,vo=new O,Jt=class extends gn{constructor(t=new Se,e=new Fs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){_o.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&($c.fromBufferAttribute(a[c],e),o?_o.addScaledVector($c,f):_o.addScaledVector($c.sub(n),f))}n.add(_o)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),Is.copy(t.ray).recast(t.near),!(ho.containsPoint(Is.origin)===!1&&(Is.intersectSphere(ho,zu)===null||Is.origin.distanceToSquared(zu)>(t.far-t.near)**2))&&(Bu.copy(r).invert(),Is.copy(t.ray).applyMatrix4(Bu),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Is)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=M;_<E;_+=3){let b=o.getX(_),x=o.getX(_+1),S=o.getX(_+2);s=yo(this,g,t,n,c,h,f,b,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=yo(this,a,t,n,c,h,f,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,E=M;_<E;_+=3){let b=_,x=_+1,S=_+2;s=yo(this,g,t,n,c,h,f,b,x,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=m,M=m+1,_=m+2;s=yo(this,a,t,n,c,h,f,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function nm(i,t,e,n,s,r,a,o){let l;if(t.side===xn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ci,o),l===null)return null;vo.copy(o),vo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:i}}function yo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,uo),i.getVertexAttribute("position",l,fo),i.getVertexAttribute("position",c,po);let h=nm(i,t,e,n,uo,fo,po,Vu);if(h){let f=new O;aa.getBarycoord(Vu,uo,fo,po,f),s&&(i.getVertexAttribute("uv",o,mo),i.getVertexAttribute("uv",l,go),i.getVertexAttribute("uv",c,xo),h.uv=new pt().addScaledVector(mo,f.x).addScaledVector(go,f.y).addScaledVector(xo,f.z)),r&&(i.getVertexAttribute("uv1",o,mo),i.getVertexAttribute("uv1",l,go),i.getVertexAttribute("uv1",c,xo),h.uv1=new pt().addScaledVector(mo,f.x).addScaledVector(go,f.y).addScaledVector(xo,f.z)),a&&(i.getVertexAttribute("normal",o,ku),i.getVertexAttribute("normal",l,Hu),i.getVertexAttribute("normal",c,Gu),h.normal=new O().addScaledVector(ku,f.x).addScaledVector(Hu,f.y).addScaledVector(Gu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};aa.getNormal(uo,fo,po,u.normal),h.face=u,h.barycoord=f}return h}var jn=class extends Rn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Xe,h=Xe,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},hr=new te,Wu=new te,Mo=[],Xu=new wi,im=new te,$r=new Jt,Jr=new Ai,Bn=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,im)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Xu.copy(t.boundingBox).applyMatrix4(hr),this.boundingBox.union(Xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hr),Jr.copy(t.boundingSphere).applyMatrix4(hr),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,hr),Wu.multiplyMatrices(n,hr),$r.matrixWorld=Wu,$r.raycast(t,Mo);for(let a=0,o=Mo.length;a<o;a++){let l=Mo[a];l.instanceId=r,l.object=this,e.push(l)}Mo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(s*this.count),s,this.count,vl,tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new Ai,sm=new pt(.5,.5),So=new O,Ri=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],M=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-a,d-h,g-p,E-y).normalize(),s[1].setComponents(c+a,d+h,g+p,E+y).normalize(),s[2].setComponents(c+o,d+f,g+v,E+M).normalize(),s[3].setComponents(c-o,d-f,g-v,E-M).normalize(),n)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(c-l,d-u,g-m,E-_).normalize();else if(s[4].setComponents(c-l,d-u,g-m,E-_).normalize(),e===Jn)s[5].setComponents(c+l,d+u,g+m,E+_).normalize();else if(e===gr)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=sm.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qu=new te,Xo=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ri),n[s].setFromProjectionMatrix(qu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oa=class extends Rn{constructor(t=[],e=Zi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fs=class extends Rn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends Rn{constructor(t,e,n=Gn,s,r,a,o=Xe,l=Xe,c,h=Ei,f=1){if(h!==Ei&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends mi{constructor(t,e=Gn,n=Zi,s,r,a=Xe,o=Xe,l,c=Ei){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ds=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2));function p(v,m,g,y,M,_,E,b,x,S,I){let T=_/x,C=E/S,U=_/2,A=E/2,D=b/2,F=x+1,k=S+1,H=0,Z=0,q=new O;for(let it=0;it<k;it++){let dt=it*C-A;for(let ht=0;ht<F;ht++){let kt=ht*T-U;q[v]=kt*y,q[m]=dt*M,q[g]=D,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[g]=b>0?1:-1,h.push(q.x,q.y,q.z),f.push(ht/x),f.push(1-it/S),H+=1}}for(let it=0;it<S;it++)for(let dt=0;dt<x;dt++){let ht=u+dt+F*it,kt=u+dt+F*(it+1),j=u+(dt+1)+F*(it+1),ut=u+(dt+1)+F*it;l.push(ht,kt,ut),l.push(kt,j,ut),Z+=6}o.addGroup(d,Z,I),d+=Z,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Os=class i extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new pt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(o,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zn=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],m=n/2,g=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new jt(f,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2));function y(){let _=new O,E=new O,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let I=[],T=S/r,C=T*(e-t)+t;for(let U=0;U<=s;U++){let A=U/s,D=A*l+o,F=Math.sin(D),k=Math.cos(D);E.x=C*F,E.y=-T*n+m,E.z=C*k,f.push(E.x,E.y,E.z),_.set(F,x,k).normalize(),u.push(_.x,_.y,_.z),d.push(A,1-T),I.push(p++)}v.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let T=v[I][S],C=v[I+1][S],U=v[I+1][S+1],A=v[I][S+1];(t>0||I!==0)&&(h.push(T,C,A),b+=3),(e>0||I!==r-1)&&(h.push(C,U,A),b+=3)}c.addGroup(g,b,0),g+=b}function M(_){let E=p,b=new pt,x=new O,S=0,I=_===!0?t:e,T=_===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,m*T,0),u.push(0,T,0),d.push(.5,.5),p++;let C=p;for(let U=0;U<=s;U++){let D=U/s*l+o,F=Math.cos(D),k=Math.sin(D);x.x=I*k,x.y=m*T,x.z=I*F,f.push(x.x,x.y,x.z),u.push(0,T,0),b.x=F*.5+.5,b.y=k*.5*T+.5,d.push(b.x,b.y),p++}for(let U=0;U<s;U++){let A=E+U,D=C+U;_===!0?h.push(D,D+1,A):h.push(D+1,D,A),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class i extends zn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qo=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new jt(r,3)),this.setAttribute("normal",new jt(r.slice(),3)),this.setAttribute("uv",new jt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new O,_=new O,E=new O;for(let b=0;b<e.length;b+=3)d(e[b+0],M),d(e[b+1],_),d(e[b+2],E),l(M,_,E,y)}function l(y,M,_,E){let b=E+1,x=[];for(let S=0;S<=b;S++){x[S]=[];let I=y.clone().lerp(_,S/b),T=M.clone().lerp(_,S/b),C=b-S;for(let U=0;U<=C;U++)U===0&&S===b?x[S][U]=I:x[S][U]=I.clone().lerp(T,U/C)}for(let S=0;S<b;S++)for(let I=0;I<2*(b-S)-1;I++){let T=Math.floor(I/2);I%2===0?(u(x[S][T+1]),u(x[S+1][T]),u(x[S][T])):(u(x[S][T+1]),u(x[S+1][T+1]),u(x[S+1][T]))}}function c(y){let M=new O;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(y),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let y=new O;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let _=m(y)/2/Math.PI+.5,E=g(y)/Math.PI+.5;a.push(_,1-E)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){let M=a[y+0],_=a[y+2],E=a[y+4],b=Math.max(M,_,E),x=Math.min(M,_,E);b>.9&&x<.1&&(M<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,M){let _=y*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let y=new O,M=new O,_=new O,E=new O,b=new pt,x=new pt,S=new pt;for(let I=0,T=0;I<r.length;I+=9,T+=6){y.set(r[I+0],r[I+1],r[I+2]),M.set(r[I+3],r[I+4],r[I+5]),_.set(r[I+6],r[I+7],r[I+8]),b.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),E.copy(y).add(M).add(_).divideScalar(3);let C=m(E);v(b,T+0,y,C),v(x,T+2,M,C),v(S,T+4,_,C)}}function v(y,M,_,E){E<0&&y.x===1&&(a[M]=y.x-1),_.x===0&&_.z===0&&(a[M]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new te;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yr=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yo=class extends yr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Yu=new O,Zu=new O,Jc=new Bh,Kc=new Bh,jc=new Bh,Zo=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Zu.subVectors(s[0],s[1]).add(s[0]),c=Zu);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Yu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Jc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,m),Kc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,m),jc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Kc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),jc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Jc.calc(l),Kc.calc(l),jc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function $u(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function rm(i,t){let e=1-i;return e*e*t}function am(i,t){return 2*(1-i)*i*t}function om(i,t){return i*i*t}function jr(i,t,e,n){return rm(i,t)+am(i,e)+om(i,n)}function lm(i,t){let e=1-i;return e*e*e*t}function cm(i,t){let e=1-i;return 3*e*e*i*t}function hm(i,t){return 3*(1-i)*i*i*t}function um(i,t){return i*i*i*t}function Qr(i,t,e,n,s){return lm(i,t)+cm(i,e)+hm(i,n)+um(i,s)}var ua=class extends kn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$o=class extends kn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Qr(t,s.x,r.x,a.x,o.x),Qr(t,s.y,r.y,a.y,o.y),Qr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends kn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends kn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends kn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends kn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(jr(t,s.x,r.x,a.x),jr(t,s.y,r.y,a.y),jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set($u(o,l.x,c.x,h.x,f.x),$u(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},sh=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:Zo,CubicBezierCurve:ua,CubicBezierCurve3:$o,EllipseCurve:yr,LineCurve:fa,LineCurve3:Jo,QuadraticBezierCurve:da,QuadraticBezierCurve3:Ko,SplineCurve:pa}),jo=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new sh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ma=class extends jo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new da(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ua(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new yr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mr=class extends ma{constructor(t){super(t),this.uuid=Rr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ma().fromJSON(s))}return this}};function fm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Vf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=xm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return ga(r,a,e,o,l,c,0),a}function Vf(i,t,e,n,s){let r;if(s===Rm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ju(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ju(a/n|0,i[a],i[a+1],r);return r&&Sr(r,r.next)&&(_a(r),r=r.next),r}function Bs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Sr(e,e.next)||We(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ga(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Sm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?pm(i,n,s,r):dm(i)){t.push(l.i,i.i,c.i),_a(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=mm(Bs(i),t),ga(i,t,e,n,s,r,2)):a===2&&gm(i,t,e,n,s,r):ga(Bs(i),t,e,n,s,r,1);break}}}function dm(i){let t=i.prev,e=i,n=i.next;if(We(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Kr(s,o,r,l,a,c,p.x,p.y)&&We(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function pm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(We(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(o,l,c),p=Math.min(h,f,u),v=Math.max(o,l,c),m=Math.max(h,f,u),g=rh(d,p,t,e,n),y=rh(v,m,t,e,n),M=i.prevZ,_=i.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Kr(o,h,l,f,c,u,M.x,M.y)&&We(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Kr(o,h,l,f,c,u,_.x,_.y)&&We(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Kr(o,h,l,f,c,u,M.x,M.y)&&We(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=v&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Kr(o,h,l,f,c,u,_.x,_.y)&&We(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function mm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Sr(n,s)&&Xf(n,e,e.next,s)&&xa(n,s)&&xa(s,n)&&(t.push(n.i,e.i,s.i),_a(e),_a(e.next),e=i=s),e=e.next}while(e!==i);return Bs(e)}function gm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tm(a,o)){let l=qf(a,o);a=Bs(a,a.next),l=Bs(l,l.next),ga(a,t,e,n,s,r,0),ga(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function xm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Vf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Em(c))}s.sort(_m);for(let r=0;r<s.length;r++)e=vm(s[r],e);return e}function _m(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function vm(i,t){let e=ym(i,t);if(!e)return t;let n=qf(e,i);return Bs(n,n.next),Bs(e,e.next)}function ym(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Sr(i,e))return e;do{if(Sr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Wf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);xa(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Mm(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Mm(i,t){return We(i.prev,i,t.prev)<0&&We(t.next,i,i.next)<0}function Sm(i,t,e,n){let s=i;do s.z===0&&(s.z=rh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,bm(s)}function bm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function rh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Em(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Kr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Wf(i,t,e,n,s,r,a,o)}function Tm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!wm(i,t)&&(xa(i,t)&&xa(t,i)&&Am(i,t)&&(We(i.prev,i,t.prev)||We(i,t.prev,t))||Sr(i,t)&&We(i.prev,i,i.next)>0&&We(t.prev,t,t.next)>0)}function We(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Sr(i,t){return i.x===t.x&&i.y===t.y}function Xf(i,t,e,n){let s=Eo(We(i,t,e)),r=Eo(We(i,t,n)),a=Eo(We(e,n,i)),o=Eo(We(e,n,t));return!!(s!==r&&a!==o||s===0&&bo(i,e,t)||r===0&&bo(i,n,t)||a===0&&bo(e,i,n)||o===0&&bo(e,t,n))}function bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Eo(i){return i>0?1:i<0?-1:0}function wm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xa(i,t){return We(i.prev,i,i.next)<0?We(i,t,i.next)>=0&&We(i,i.prev,t)>=0:We(i,t,i.prev)<0||We(i,i.next,t)<0}function Am(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qf(i,t){let e=ah(i.i,i.x,i.y),n=ah(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ju(i,t,e,n){let s=ah(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ah(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var oh=class{static triangulate(t,e,n=2){return fm(t,e,n)}},Ls=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ku(t),ju(n,t);let a=t.length;e.forEach(Ku);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ju(n,e[l]);let o=oh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ku(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ju(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var va=class i extends Se{constructor(t=new Mr([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new jt(s,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Cm,M,_=!1,E,b,x,S;if(g){M=g.getSpacedPoints(h),_=!0,u=!1;let st=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,st),b=new O,x=new O,S=new O}u||(m=0,d=0,p=0,v=0);let I=o.extractPoints(c),T=I.shape,C=I.holes;!Ls.isClockWise(T)&&(T=T.reverse());for(let st=0,vt=C.length;st<vt;st++){let ft=C[st];Ls.isClockWise(ft)&&(C[st]=ft.reverse())}function A(st){let ft=10000000000000001e-36,Rt=st[0];for(let gt=1;gt<=st.length;gt++){let At=gt%st.length,It=st[At],re=It.x-Rt.x,le=It.y-Rt.y,xe=re*re+le*le,B=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(Rt.x),Math.abs(Rt.y)),Me=ft*B*B;if(xe<=Me){st.splice(At,1),gt--;continue}Rt=It}}A(T),C.forEach(A);let D=C.length,F=T;for(let st=0;st<D;st++){let vt=C[st];T=T.concat(vt)}function k(st,vt,ft){return vt||qt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(vt,ft)}let H=T.length;function Z(st,vt,ft){let Rt,gt,At,It=st.x-vt.x,re=st.y-vt.y,le=ft.x-st.x,xe=ft.y-st.y,B=It*It+re*re,Me=It*xe-re*le;if(Math.abs(Me)>Number.EPSILON){let ae=Math.sqrt(B),Pe=Math.sqrt(le*le+xe*xe),xt=vt.x-re/ae,Ge=vt.y+It/ae,Gt=ft.x-xe/Pe,Wt=ft.y+le/Pe,L=((Gt-xt)*xe-(Wt-Ge)*le)/(It*xe-re*le);Rt=xt+It*L-st.x,gt=Ge+re*L-st.y;let w=Rt*Rt+gt*gt;if(w<=2)return new pt(Rt,gt);At=Math.sqrt(w/2)}else{let ae=!1;It>Number.EPSILON?le>Number.EPSILON&&(ae=!0):It<-Number.EPSILON?le<-Number.EPSILON&&(ae=!0):Math.sign(re)===Math.sign(xe)&&(ae=!0),ae?(Rt=-re,gt=It,At=Math.sqrt(B)):(Rt=It,gt=re,At=Math.sqrt(B/2))}return new pt(Rt/At,gt/At)}let q=[];for(let st=0,vt=F.length,ft=vt-1,Rt=st+1;st<vt;st++,ft++,Rt++)ft===vt&&(ft=0),Rt===vt&&(Rt=0),q[st]=Z(F[st],F[ft],F[Rt]);let it=[],dt,ht=q.concat();for(let st=0,vt=D;st<vt;st++){let ft=C[st];dt=[];for(let Rt=0,gt=ft.length,At=gt-1,It=Rt+1;Rt<gt;Rt++,At++,It++)At===gt&&(At=0),It===gt&&(It=0),dt[Rt]=Z(ft[Rt],ft[At],ft[It]);it.push(dt),ht=ht.concat(dt)}let kt;if(m===0)kt=Ls.triangulateShape(F,C);else{let st=[],vt=[];for(let ft=0;ft<m;ft++){let Rt=ft/m,gt=d*Math.cos(Rt*Math.PI/2),At=p*Math.sin(Rt*Math.PI/2)+v;for(let It=0,re=F.length;It<re;It++){let le=k(F[It],q[It],At);Bt(le.x,le.y,-gt),Rt===0&&st.push(le)}for(let It=0,re=D;It<re;It++){let le=C[It];dt=it[It];let xe=[];for(let B=0,Me=le.length;B<Me;B++){let ae=k(le[B],dt[B],At);Bt(ae.x,ae.y,-gt),Rt===0&&xe.push(ae)}Rt===0&&vt.push(xe)}}kt=Ls.triangulateShape(st,vt)}let j=kt.length,ut=p+v;for(let st=0;st<H;st++){let vt=u?k(T[st],ht[st],ut):T[st];_?(x.copy(E.normals[0]).multiplyScalar(vt.x),b.copy(E.binormals[0]).multiplyScalar(vt.y),S.copy(M[0]).add(x).add(b),Bt(S.x,S.y,S.z)):Bt(vt.x,vt.y,0)}for(let st=1;st<=h;st++)for(let vt=0;vt<H;vt++){let ft=u?k(T[vt],ht[vt],ut):T[vt];_?(x.copy(E.normals[st]).multiplyScalar(ft.x),b.copy(E.binormals[st]).multiplyScalar(ft.y),S.copy(M[st]).add(x).add(b),Bt(S.x,S.y,S.z)):Bt(ft.x,ft.y,f/h*st)}for(let st=m-1;st>=0;st--){let vt=st/m,ft=d*Math.cos(vt*Math.PI/2),Rt=p*Math.sin(vt*Math.PI/2)+v;for(let gt=0,At=F.length;gt<At;gt++){let It=k(F[gt],q[gt],Rt);Bt(It.x,It.y,f+ft)}for(let gt=0,At=C.length;gt<At;gt++){let It=C[gt];dt=it[gt];for(let re=0,le=It.length;re<le;re++){let xe=k(It[re],dt[re],Rt);_?Bt(xe.x,xe.y+M[h-1].y,M[h-1].x+ft):Bt(xe.x,xe.y,f+ft)}}}Mt(),Lt();function Mt(){let st=s.length/3;if(u){let vt=0,ft=H*vt;for(let Rt=0;Rt<j;Rt++){let gt=kt[Rt];be(gt[2]+ft,gt[1]+ft,gt[0]+ft)}vt=h+m*2,ft=H*vt;for(let Rt=0;Rt<j;Rt++){let gt=kt[Rt];be(gt[0]+ft,gt[1]+ft,gt[2]+ft)}}else{for(let vt=0;vt<j;vt++){let ft=kt[vt];be(ft[2],ft[1],ft[0])}for(let vt=0;vt<j;vt++){let ft=kt[vt];be(ft[0]+H*h,ft[1]+H*h,ft[2]+H*h)}}n.addGroup(st,s.length/3-st,0)}function Lt(){let st=s.length/3,vt=0;mt(F,vt),vt+=F.length;for(let ft=0,Rt=C.length;ft<Rt;ft++){let gt=C[ft];mt(gt,vt),vt+=gt.length}n.addGroup(st,s.length/3-st,1)}function mt(st,vt){let ft=st.length;for(;--ft>=0;){let Rt=ft,gt=ft-1;gt<0&&(gt=st.length-1);for(let At=0,It=h+m*2;At<It;At++){let re=H*At,le=H*(At+1),xe=vt+Rt+re,B=vt+gt+re,Me=vt+gt+le,ae=vt+Rt+le;zt(xe,B,Me,ae)}}}function Bt(st,vt,ft){l.push(st),l.push(vt),l.push(ft)}function be(st,vt,ft){Qt(st),Qt(vt),Qt(ft);let Rt=s.length/3,gt=y.generateTopUV(n,s,Rt-3,Rt-2,Rt-1);fe(gt[0]),fe(gt[1]),fe(gt[2])}function zt(st,vt,ft,Rt){Qt(st),Qt(vt),Qt(Rt),Qt(vt),Qt(ft),Qt(Rt);let gt=s.length/3,At=y.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);fe(At[0]),fe(At[1]),fe(At[3]),fe(At[1]),fe(At[2]),fe(At[3])}function Qt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function fe(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Im(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new sh[s.type]().fromJSON(s)),new i(n,t.options)}},Cm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new pt(r,a),new pt(o,l),new pt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new pt(a,1-l),new pt(c,1-f),new pt(u,1-p),new pt(v,1-g)]:[new pt(o,1-l),new pt(h,1-f),new pt(d,1-p),new pt(m,1-g)]}};function Im(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ya=class i extends qo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Fe=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*u-a;for(let M=0;M<c;M++){let _=M*f-r;p.push(_,-y,0),v.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let M=y+c*g,_=y+c*(g+1),E=y+1+c*(g+1),b=y+1+c*g;d.push(M,_,b),d.push(_,E,b)}this.setIndex(d),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var qi=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new O,u=new O,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,_=a+M*o,E=t*Math.cos(_),b=Math.sqrt(t*t-E*E),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let I=S/e,T=s+I*r;f.x=-b*Math.cos(T),f.y=E,f.z=b*Math.sin(T),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(I+x,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],_=h[g][y],E=h[g+1][y],b=h[g+1][y+1];(g!==0||a>0)&&d.push(M,_,b),(g!==n-1||l<Math.PI)&&d.push(_,E,b)}this.setIndex(d),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zs=class i extends Se{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new O,d=new O,p=new O;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,_=(s+1)*v+m;l.push(g,y,_),l.push(y,M,_)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ws(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qu(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Tn(i){let t={};for(let e=0;e<i.length;e++){let n=Ws(i[e]);for(let s in n)t[s]=n[s]}return t}function Qu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Yf={clone:Ws,merge:Tn},Lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ws(t.uniforms),this.uniformsGroups=Pm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Qo=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ye=class extends us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},br=class extends ye{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ps=class extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},tl=class extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ur(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function To(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},el=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nh:r=t,o=2*e-n;break;case ih:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nh:a=t,l=2*n-e;break;case ih:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,_=d*m-d*v;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+y*a[c+E]+M*a[l+E]+_*a[f+E];return r}},nl=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},il=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},sl=class extends ms{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*u+p*2,y=f[g],M=f[g+1],_=t*u+p*2,E=h[_],b=h[_+1],x=Um(n,e,y,E,s);r[p]=Zf(x,v,M,b,m)}return r}};function Zf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Nm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Um(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Zf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Nm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ur(e,this.TimeBufferType),this.values=ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ur(t.times,Array),values:ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),To(t.settings)&&(n.settings={inTangents:ur(t.settings.inTangents,Array),outTangents:ur(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case Co:e=this.InterpolantFactoryMethodSmooth;break;case th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Co;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;To(this.settings)&&(tf(this.settings.inTangents,t),tf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;To(this.settings)&&(ef(this.settings.inTangents,t),ef(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Up(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Co,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,To(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function tf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ef(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=zo;var gs=class extends Hn{constructor(t,e,n){super(t,e,n)}};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=ta;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};rl.prototype.ValueTypeName="color";var al=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="number";var ol=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)In.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ma=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Hn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ta;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};ll.prototype.ValueTypeName="vector";var cl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new cl,hl=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ul=class extends gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Qc=new te,nf=new O,sf=new O,fl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(nf),sf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===gr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wo=new O,Ao=new In,Si=new O,gi=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wo,Ao,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,Si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(wo,Ao,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},cs=new O,rf=new pt,af=new pt,En=class extends gi{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,rf,af),e.subVectors(af,rf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ac*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sa=class extends gi{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends fl{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends ul{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yi=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var fr=-90,dr=1,Er=class extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(fr,dr,t,e);s.layers=this.layers,this.add(s);let r=new En(fr,dr,t,e);r.layers=this.layers,this.add(r);let a=new En(fr,dr,t,e);a.layers=this.layers,this.add(a);let o=new En(fr,dr,t,e);o.layers=this.layers,this.add(o);let l=new En(fr,dr,t,e);l.layers=this.layers,this.add(l);let c=new En(fr,dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},dl=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kh="\\[\\]\\.:\\/",Fm=new RegExp("["+kh+"]","g"),Hh="[^"+kh+"]",Om="[^"+kh.replace("\\.","")+"]",Bm=/((?:WC+[\/:])*)/.source.replace("WC",Hh),zm=/(WCOD+)?/.source.replace("WCOD",Om),km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),Gm=new RegExp("^"+Bm+zm+km+Hm+"$"),Vm=["material","materials","bones","map"],Ro=["__proto__","constructor","prototype"],ch=class{constructor(t,e,n){let s=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fm,"")}static parseTrackName(t){let e=Gm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ro.includes(n)||Ro.includes(e.objectIndex)||Ro.includes(s)||Ro.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=ch;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);var hh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Gh(i,t,e,n){let s=Wm(n);switch(e){case Ih:return i*t;case vl:return i*t/s.components*s.byteLength;case yl:return i*t/s.components*s.byteLength;case vs:return i*t*2/s.components*s.byteLength;case Ml:return i*t*2/s.components*s.byteLength;case Ph:return i*t*3/s.components*s.byteLength;case un:return i*t*4/s.components*s.byteLength;case Sl:return i*t*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:case wl:return Math.max(i,16)*Math.max(t,8)/4;case bl:case Tl:return Math.max(i,8)*Math.max(t,8)/2;case Al:case Rl:case Il:case Pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:case La:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yl:case Zl:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Da:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wm(i){switch(i){case Pn:case wh:return{byteLength:1,components:1};case Ar:case Ah:case sn:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case Gn:case gl:case tn:return{byteLength:4,components:1};case Rh:case Ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function xd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jm(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let v=u[d],m=u[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Qm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t0=`#ifdef USE_ALPHAHASH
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
#endif`,e0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r0=`#ifdef USE_AOMAP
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
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,d0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,b0=`vec3 transformedNormal = objectNormal;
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
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",C0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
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
}`,k0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,W0=`#ifdef USE_ANISOTROPY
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
#endif`,X0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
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
#endif`,J0=`uniform sampler2D dfgLUT;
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
}`,K0=`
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
#endif`,j0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,og=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lg=`#if defined( USE_POINTS_UV )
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
#endif`,cg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pg=`#ifdef USE_MORPHTARGETS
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
#endif`,mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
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
#endif`,Sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Yg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qg=`uniform sampler2D t2D;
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
}`,tx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform float backgroundBlurriness;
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sx=`#include <common>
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
}`,rx=`#if DEPTH_PACKING == 3200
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
}`,ax=`#define DISTANCE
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
}`,ox=`#define DISTANCE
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`uniform float scale;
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
}`,ux=`uniform vec3 diffuse;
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
}`,fx=`#include <common>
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
}`,dx=`uniform vec3 diffuse;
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
}`,px=`#define LAMBERT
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
}`,mx=`#define LAMBERT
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
}`,gx=`#define MATCAP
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
}`,xx=`#define MATCAP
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
}`,_x=`#define NORMAL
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
}`,vx=`#define NORMAL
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
}`,yx=`#define PHONG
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
}`,Mx=`#define PHONG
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
}`,Sx=`#define STANDARD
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
}`,bx=`#define STANDARD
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
}`,Ex=`#define TOON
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
}`,Tx=`#define TOON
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
}`,wx=`uniform float size;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Rx=`#include <common>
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
}`,Cx=`uniform vec3 color;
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
}`,Ix=`uniform float rotation;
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
}`,Px=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Qm,alphahash_pars_fragment:t0,alphamap_fragment:e0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:s0,aomap_fragment:r0,aomap_pars_fragment:a0,batching_pars_vertex:o0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:h0,bsdfs:u0,iridescence_fragment:f0,bumpmap_pars_fragment:d0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:x0,color_fragment:_0,color_pars_fragment:v0,color_pars_vertex:y0,color_vertex:M0,common:S0,defaultnormal_vertex:b0,displacementmap_pars_vertex:E0,displacementmap_vertex:T0,emissivemap_fragment:w0,emissivemap_pars_fragment:A0,colorspace_fragment:R0,colorspace_pars_fragment:C0,envmap_fragment:I0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:D0,envmap_physical_pars_fragment:W0,envmap_vertex:N0,fog_vertex:U0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:k0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:G0,lights_pars_begin:V0,lights_toon_fragment:X0,lights_toon_pars_fragment:q0,lights_phong_fragment:Y0,lights_phong_pars_fragment:Z0,lights_physical_fragment:$0,lights_physical_pars_fragment:J0,lights_fragment_begin:K0,lights_fragment_maps:j0,lights_fragment_end:Q0,lightprobes_pars_fragment:tg,logdepthbuf_fragment:eg,logdepthbuf_pars_fragment:ng,logdepthbuf_pars_vertex:ig,logdepthbuf_vertex:sg,map_fragment:rg,map_pars_fragment:ag,map_particle_fragment:og,map_particle_pars_fragment:lg,metalnessmap_fragment:cg,metalnessmap_pars_fragment:hg,morphinstance_vertex:ug,morphcolor_vertex:fg,morphnormal_vertex:dg,morphtarget_pars_vertex:pg,morphtarget_vertex:mg,normal_fragment_begin:gg,normal_fragment_maps:xg,normal_pars_fragment:_g,normal_pars_vertex:vg,normal_vertex:yg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:Sg,clearcoat_normal_fragment_maps:bg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Tg,opaque_fragment:wg,packing:Ag,premultiplied_alpha_fragment:Rg,project_vertex:Cg,dithering_fragment:Ig,dithering_pars_fragment:Pg,roughnessmap_fragment:Lg,roughnessmap_pars_fragment:Dg,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Ug,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:zg,skinning_vertex:kg,skinnormal_vertex:Hg,specularmap_fragment:Gg,specularmap_pars_fragment:Vg,tonemapping_fragment:Wg,tonemapping_pars_fragment:Xg,transmission_fragment:qg,transmission_pars_fragment:Yg,uv_pars_fragment:Zg,uv_pars_vertex:$g,uv_vertex:Jg,worldpos_vertex:Kg,background_vert:jg,background_frag:Qg,backgroundCube_vert:tx,backgroundCube_frag:ex,cube_vert:nx,cube_frag:ix,depth_vert:sx,depth_frag:rx,distance_vert:ax,distance_frag:ox,equirect_vert:lx,equirect_frag:cx,linedashed_vert:hx,linedashed_frag:ux,meshbasic_vert:fx,meshbasic_frag:dx,meshlambert_vert:px,meshlambert_frag:mx,meshmatcap_vert:gx,meshmatcap_frag:xx,meshnormal_vert:_x,meshnormal_frag:vx,meshphong_vert:yx,meshphong_frag:Mx,meshphysical_vert:Sx,meshphysical_frag:bx,meshtoon_vert:Ex,meshtoon_frag:Tx,points_vert:wx,points_frag:Ax,shadow_vert:Rx,shadow_frag:Cx,sprite_vert:Ix,sprite_frag:Px},Oa=class extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ds(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Hs});r.uniforms.tEquirect.value=e;let a=new Jt(s,r),o=e.minFilter;return e.minFilter===xi&&(e.minFilter=mn),new Er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ic=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new Jt(new ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Zi||t.mapping===_s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function sc(i,t,e){return new Oa(i,{minFilter:xi,generateMipmaps:t,type:sn,colorSpace:Ds,depthBuffer:e})}function Pr(i,t,e){return new nn({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:xn,blending:Hs,depthTest:!1,depthWrite:!1})}function Jf(i){return Pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kf(i){return Pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Lx=256,jf=256,Dx=512,Xh=class{constructor(t){this._cubeMapGenerator=new ic(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tc(6/r),16),Lx),o=Math.min(2*a,jf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=sc(a,!1,!1),n.texture.minFilter=mn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Nx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Zi||t.mapping===_s?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(tc(s),jf),Dx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Nx(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Tt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Li={basic:{uniforms:Tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Tn([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Tn([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Tn([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Tn([Tt.points,Tt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Tn([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Tn([Tt.common,Tt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Tn([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Tn([Tt.sprite,Tt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Tn([Tt.common,Tt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Tn([Tt.lights,Tt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Li.physical={uniforms:Tn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var ec={r:0,b:0,g:0},Ux=new te,_d=new $t;_d.set(-1,0,0,0,1,0,0,0,1);function Fx(i,t,e,n,s,r){let a=new Kt(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function v(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Zi||x===_s||x===wa||x===Aa)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Xh(i)),x.renderTarget=p.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function g(E){let b=!1,x=v(E);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new Jt(new ds(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Ws(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=pe.getTransfer(x.colorSpace)!==Re,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Jt(new Fe(2,2),new nn({name:"BackgroundMaterial",uniforms:Ws(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=pe.getTransfer(x.colorSpace)!==Re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,b){E.getRGB(ec,zh(i)),e.buffers.color.setClear(ec.r,ec.g,ec.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,M(a,o)},render:g,addToRenderList:y,dispose:_}}function Ox(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(C,U,A,D,F){let k=!1,H=f(C,D,A,U);r!==H&&(r=H,c(r.object)),k=d(C,D,A,F),k&&p(C,D,A,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(C,U,A,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function f(C,U,A,D){let F=D.wireframe===!0,k=n[U.id];k===void 0&&(k={},n[U.id]=k);let H=C.isInstancedMesh===!0?C.id:0,Z=k[H];Z===void 0&&(Z={},k[H]=Z);let q=Z[A.id];q===void 0&&(q={},Z[A.id]=q);let it=q[F];return it===void 0&&(it=u(l()),q[F]=it),it}function u(C){let U=[],A=[],D=[];for(let F=0;F<e;F++)U[F]=0,A[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:A,attributeDivisors:D,object:C,attributes:{},index:null}}function d(C,U,A,D){let F=r.attributes,k=U.attributes,H=0,Z=A.getAttributes();for(let q in Z)if(Z[q].location>=0){let dt=F[q],ht=k[q];if(ht===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(ht=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(ht=C.instanceColor)),dt===void 0||dt.attribute!==ht||ht&&dt.data!==ht.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function p(C,U,A,D){let F={},k=U.attributes,H=0,Z=A.getAttributes();for(let q in Z)if(Z[q].location>=0){let dt=k[q];dt===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(dt=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(dt=C.instanceColor));let ht={};ht.attribute=dt,dt&&dt.data&&(ht.data=dt.data),F[q]=ht,H++}r.attributes=F,r.attributesNum=H,r.index=D}function v(){let C=r.newAttributes;for(let U=0,A=C.length;U<A;U++)C[U]=0}function m(C){g(C,0)}function g(C,U){let A=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;A[C]=1,D[C]===0&&(i.enableVertexAttribArray(C),D[C]=1),F[C]!==U&&(i.vertexAttribDivisor(C,U),F[C]=U)}function y(){let C=r.newAttributes,U=r.enabledAttributes;for(let A=0,D=U.length;A<D;A++)U[A]!==C[A]&&(i.disableVertexAttribArray(A),U[A]=0)}function M(C,U,A,D,F,k,H){H===!0?i.vertexAttribIPointer(C,U,A,F,k):i.vertexAttribPointer(C,U,A,D,F,k)}function _(C,U,A,D){v();let F=D.attributes,k=A.getAttributes(),H=U.defaultAttributeValues;for(let Z in k){let q=k[Z];if(q.location>=0){let it=F[Z];if(it===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(it=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(it=C.instanceColor)),it!==void 0){let dt=it.normalized,ht=it.itemSize,kt=t.get(it);if(kt===void 0)continue;let j=kt.buffer,ut=kt.type,Mt=kt.bytesPerElement,Lt=ut===i.INT||ut===i.UNSIGNED_INT||it.gpuType===gl;if(it.isInterleavedBufferAttribute){let mt=it.data,Bt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,be=it.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let zt=0;zt<q.locationSize;zt++)g(q.location+zt,mt.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let zt=0;zt<q.locationSize;zt++)m(q.location+zt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let zt=0;zt<q.locationSize;zt++)M(q.location+zt,ht/q.locationSize,ut,dt,Bt*Mt,(be+ht/q.locationSize*zt)*Mt,Lt)}else{if(it.isInstancedBufferAttribute){for(let mt=0;mt<q.locationSize;mt++)g(q.location+mt,it.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let mt=0;mt<q.locationSize;mt++)m(q.location+mt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let mt=0;mt<q.locationSize;mt++)M(q.location+mt,ht/q.locationSize,ut,dt,ht*Mt,ht/q.locationSize*mt*Mt,Lt)}}else if(H!==void 0){let dt=H[Z];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(q.location,dt);break;case 3:i.vertexAttrib3fv(q.location,dt);break;case 4:i.vertexAttrib4fv(q.location,dt);break;default:i.vertexAttrib1fv(q.location,dt)}}}}y()}function E(){I();for(let C in n){let U=n[C];for(let A in U){let D=U[A];for(let F in D){let k=D[F];for(let H in k)h(k[H].object),delete k[H];delete D[F]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;let U=n[C.id];for(let A in U){let D=U[A];for(let F in D){let k=D[F];for(let H in k)h(k[H].object),delete k[H];delete D[F]}}delete n[C.id]}function x(C){for(let U in n){let A=n[U];for(let D in A){let F=A[D];if(F[C.id]===void 0)continue;let k=F[C.id];for(let H in k)h(k[H].object),delete k[H];delete F[C.id]}}}function S(C){for(let U in n){let A=n[U],D=C.isInstancedMesh===!0?C.id:0,F=A[D];if(F!==void 0){for(let k in F){let H=F[k];for(let Z in H)h(H[Z].object),delete H[Z];delete F[k]}delete A[D],Object.keys(A).length===0&&delete n[U]}}}function I(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function Bx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==un&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Pn&&x!==tn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:E,samples:b}}function kx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,_=g.clippingState||null;l.value=_,_=h(p,u,M,d);for(let E=0;E!==M;++E)_[E]=e[E];g.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==v;++M,_+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Qf=256,Hx=3,Gx=20,vd=256,yd=16,Vx=3,Wx=new O,Xx=new Kt,Ir=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ic(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Wx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Xx));let m=new Er(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qf,tc(t))}_fromTexture(t,e){t.mapping===Zi||t.mapping===_s?this._setSize(t.image.length===0?Qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sc(t,!1,!1),n=Math.log2(t)-Hx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=qx(),this._integrationMaterial=Yx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/yd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Vx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(vd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Zx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function qx(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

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
	`)}function Yx(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yd}},`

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
	`)}function Zx(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Gx}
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
	`)}function $x(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===wa||d===Aa)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Oa(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===wa||d===Aa,v=d===Zi||d===_s;if(p||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Ir(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Ir(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===wa?u.mapping=Zi:d===Aa&&(u.mapping=_s),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Jx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function Kx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,M=m.count>=65535?Us:Ns,_=new M(Math.ceil(y/3)*6,1),E=_.array;if(v!==null){let x=v.array;g=v.version;for(let S=0,I=0;S<y;S+=3){let T=x[S+0],C=x[S+1],U=x[S+2];E[I++]=T,E[I++]=C,E[I++]=C,E[I++]=U,E[I++]=U,E[I++]=T}}else{g=m.version;for(let x=0,S=0;x<y;x+=3){let I=x+0,T=x+1,C=x+2;E[S++]=I,E[S++]=T,E[S++]=T,E[S++]=C,E[S++]=C,E[S++]=I}}_.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,_)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function jx(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*a,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t_(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let _=o.attributes.position.count*M,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*E*4*f),x=new ia(b,_,E,f);x.type=tn,x.needsUpdate=!0;let S=M*4;for(let T=0;T<f;T++){let C=m[T],U=g[T],A=y[T],D=_*E*4*T;for(let F=0;F<C.count;F++){let k=F*S;d===!0&&(s.fromBufferAttribute(C,F),b[D+k+0]=s.x,b[D+k+1]=s.y,b[D+k+2]=s.z,b[D+k+3]=0),p===!0&&(s.fromBufferAttribute(U,F),b[D+k+4]=s.x,b[D+k+5]=s.y,b[D+k+6]=s.z,b[D+k+7]=0),v===!0&&(s.fromBufferAttribute(A,F),b[D+k+8]=s.x,b[D+k+9]=s.y,b[D+k+10]=s.z,b[D+k+11]=A.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new pt(_,E)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function e_(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var n_={[xh]:"LINEAR_TONE_MAPPING",[_h]:"REINHARD_TONE_MAPPING",[vh]:"CINEON_TONE_MAPPING",[yh]:"ACES_FILMIC_TONE_MAPPING",[Sh]:"AGX_TONE_MAPPING",[bh]:"NEUTRAL_TONE_MAPPING",[Mh]:"CUSTOM_TONE_MAPPING"};function i_(i,t,e,n,s,r){let a=new Je(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Se;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let f=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Jt(h,f),d=new Sa(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,M=[],_=!1,E=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<M.length;S++){let I=M[S];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){M=b,_=M.length>0&&M[0].isRenderPass===!0;let x=a.width,S=a.height;M.length>0&&o===null&&(o=new Je(x,S,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new Je(x,S,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(T=>T.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new mi(x,S),r===!0&&(c.format=Ii,c.type=Vs)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let T=0;T<M.length;T++){let C=M[T];C.setSize&&C.setSize(x,S),I&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===ti&&M.length===0)return!1;if(y=x,x!==null){let S=x.width,I=x.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return _===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=ti,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let I=a,T=o;for(let C=0;C<M.length;C++){let U=M[C];U.enabled!==!1&&(U.render(b,T,I,S),U.needsSwap!==!1&&(I=T,T=T===o?l:o))}if(p!==b.outputColorSpace||v!==b.toneMapping){p=b.outputColorSpace,v=b.toneMapping,f.defines={},pe.getTransfer(p)===Re&&(f.defines.SRGB_TRANSFER="");let C=n_[v];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Md=new Rn,Sd=new mi(1,1),bd=new la(1),Ed=new ia,Td=new Vo,wd=new oa,td=[],ed=[],nd=new Float32Array(16),id=new Float32Array(9),sd=new Float32Array(4);function Lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=td[s];if(r===void 0&&(r=new Float32Array(s),td[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ac(i,t){let e=ed[t];e===void 0&&(e=new Int32Array(t),ed[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function s_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function r_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function l_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;sd.set(n),i.uniformMatrix2fv(this.addr,!1,sd),an(e,n)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;id.set(n),i.uniformMatrix3fv(this.addr,!1,id),an(e,n)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(rn(e,n))return;nd.set(n),i.uniformMatrix4fv(this.addr,!1,nd),an(e,n)}}function u_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function m_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function oc(i){return i.version===0&&(i.compareFunction=Nh,i.needsUpdate=!0),i}function v_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=oc(Sd):r=Md,e.setTexture2D(t||r,s)}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Td,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=oc(bd):r=wd,e.setTextureCube(t||r,s)}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ed,s)}function b_(i){switch(i){case 5126:return s_;case 35664:return r_;case 35665:return a_;case 35666:return o_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return x_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return S_}}function E_(i,t){i.uniform1fv(this.addr,t)}function T_(i,t){let e=Lr(t,this.size,2);i.uniform2fv(this.addr,e)}function w_(i,t){let e=Lr(t,this.size,3);i.uniform3fv(this.addr,e)}function A_(i,t){let e=Lr(t,this.size,4);i.uniform4fv(this.addr,e)}function R_(i,t){let e=Lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function C_(i,t){let e=Lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function I_(i,t){let e=Lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function P_(i,t){i.uniform1iv(this.addr,t)}function L_(i,t){i.uniform2iv(this.addr,t)}function D_(i,t){i.uniform3iv(this.addr,t)}function N_(i,t){i.uniform4iv(this.addr,t)}function U_(i,t){i.uniform1uiv(this.addr,t)}function F_(i,t){i.uniform2uiv(this.addr,t)}function O_(i,t){i.uniform3uiv(this.addr,t)}function B_(i,t){i.uniform4uiv(this.addr,t)}function z_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=oc(Sd):a=Md;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function k_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Td,r[a])}function H_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=oc(bd):a=wd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function G_(i,t,e){let n=this.cache,s=t.length,r=ac(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ed,r[a])}function V_(i){switch(i){case 5126:return E_;case 35664:return T_;case 35665:return w_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return N_;case 5125:return U_;case 36294:return F_;case 36295:return O_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}var qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=b_(e.type)}},Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=V_(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Vh=/(\w+)(\])?(\[|\.)?/g;function rd(i,t){i.seq.push(t),i.map[t.id]=t}function W_(i,t,e){let n=i.name,s=n.length;for(Vh.lastIndex=0;;){let r=Vh.exec(n),a=Vh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){rd(e,c===void 0?new qh(o,i,t):new Yh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Zh(o),rd(e,f)),e=f}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);W_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ad(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X_=37297,q_=0;function Y_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var od=new $t;function Z_(i){pe._getMatrix(od,pe.workingColorSpace,i);let t=`mat3( ${od.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ld(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Y_(i.getShaderSource(t),o)}else return r}function $_(i,t){let e=Z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J_={[xh]:"Linear",[_h]:"Reinhard",[vh]:"Cineon",[yh]:"ACESFilmic",[Sh]:"AgX",[bh]:"Neutral",[Mh]:"Custom"};function K_(i,t){let e=J_[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var nc=new O;function j_(){pe.getLuminanceCoefficients(nc);let i=nc.x.toFixed(4),t=nc.y.toFixed(4),e=nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fa).join(`
`)}function tv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ev(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Fa(i){return i!==""}function cd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function hd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $h(i){return i.replace(nv,iv)}function iv(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $h(e)}var sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(sv,rv)}function rv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var av={[ks]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function ov(i){return av[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var lv={[_s]:"ENVMAP_MODE_REFRACTION"};function cv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":lv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hv={[gh]:"ENVMAP_BLENDING_MULTIPLY",[wf]:"ENVMAP_BLENDING_MIX",[Af]:"ENVMAP_BLENDING_ADD"};function uv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":hv[i.combine]||"ENVMAP_BLENDING_NONE"}function fv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ov(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=cv(e),f=uv(e),u=Q_(e),d=tv(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Fa).join(`
`),m.length>0&&(m+=`
`)):(v=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fa).join(`
`),m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?oe.tonemapping_pars_fragment:"",e.toneMapping!==ti?K_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,$_("linearToOutputTexel",e.outputColorSpace),j_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fa).join(`
`)),a=$h(a),a=cd(a,e),a=hd(a,e),o=$h(o),o=cd(o,e),o=hd(o,e),a=ud(a),o=ud(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+a,M=g+m+o,_=ad(s,s.VERTEX_SHADER,y),E=ad(s,s.FRAGMENT_SHADER,M);s.attachShader(p,_),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(T){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(_)||"",A=s.getShaderInfoLog(E)||"",D=C.trim(),F=U.trim(),k=A.trim(),H=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,_,E);else{let q=ld(s,_,"vertex"),it=ld(s,E,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+q+`
`+it)}else D!==""?Yt("WebGLProgram: Program Info Log:",D):(F===""||k==="")&&(Z=!1);Z&&(T.diagnostics={runnable:H,programLog:D,vertexShader:{log:F,prefix:v},fragmentShader:{log:k,prefix:m}})}s.deleteShader(_),s.deleteShader(E),x=new Cr(s,p),S=ev(s,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,X_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=E,this}var dv=0,Jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kh(t),e.set(t,n)),n}},Kh=class{constructor(t){this.id=dv++,this.code=t,this.usedTimes=0}};function pv(i){return i===vs||i===La||i===Da}function mv(i,t,e,n,s,r){let a=new sa,o=new Jh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,I,T,C,U){let A=T.fog,D=C.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||F,k),Z=u[x.type],q=n.precision;x.precision!==null&&(q=n.getMaxPrecision(x.precision),q!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let it=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,dt=it!==void 0?it.length:0,ht=0;D.morphAttributes.position!==void 0&&(ht=1),D.morphAttributes.normal!==void 0&&(ht=2),D.morphAttributes.color!==void 0&&(ht=3);let kt,j,ut,Mt;if(Z){let St=Li[Z];kt=St.vertexShader,j=St.fragmentShader}else{kt=x.vertexShader,j=x.fragmentShader;let St=o.getVertexShaderStage(x),rt=o.getFragmentShaderStage(x);o.update(x,St,rt),ut=St.id,Mt=rt.id}let Lt=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Bt=C.isInstancedMesh===!0,be=C.isBatchedMesh===!0,zt=!!x.map,Qt=!!x.matcap,fe=!!H,st=fe&&H.isPMREMTexture===!0,vt=!!x.aoMap,ft=!!x.lightMap,Rt=!!x.bumpMap&&x.wireframe===!1,gt=!!x.normalMap,At=!!x.displacementMap,It=!!x.emissiveMap,re=!!x.metalnessMap,le=!!x.roughnessMap,xe=x.anisotropy>0,B=x.clearcoat>0,Me=x.diffuseRoughness>0,ae=x.dispersion>0,Pe=x.retroreflectivity>0,xt=x.iridescence>0,Ge=x.sheen>0,Gt=x.transmission>0,Wt=xe&&!!x.anisotropyMap,L=B&&!!x.clearcoatMap,w=B&&!!x.clearcoatNormalMap,V=B&&!!x.clearcoatRoughnessMap,lt=Me&&!!x.diffuseRoughnessMap,nt=xt&&!!x.iridescenceMap,_t=xt&&!!x.iridescenceThicknessMap,yt=Ge&&!!x.sheenColorMap,Q=Ge&&!!x.sheenRoughnessMap,tt=!!x.specularMap,N=!!x.specularColorMap,J=!!x.specularIntensityMap,P=Gt&&!!x.transmissionMap,G=Gt&&!!x.thicknessMap,Y=!!x.gradientMap,K=!!x.alphaMap,ct=x.alphaTest>0,at=!!x.alphaHash,ot=!!x.extensions,et=ti;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(et=i.toneMapping);let Ut=st?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ct={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:kt,fragmentShader:j,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:be,batchingColor:be&&C._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&C.instanceColor!==null,instancingMorph:Bt&&C.morphTexture!==null,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:Qt,envMap:fe,envMapMode:fe&&H.mapping,envMapPMREM:st,envMapMaxLod:st?Ut.length-1:null,envMapSize:st?Ut[0].width:null,aoMap:vt,lightMap:ft,bumpMap:Rt,normalMap:gt,displacementMap:At,emissiveMap:It,normalMapObjectSpace:gt&&x.normalMapType===If,normalMapTangentSpace:gt&&x.normalMapType===Ql,packedNormalMap:gt&&x.normalMapType===Ql&&pv(x.normalMap.format),metalnessMap:re,roughnessMap:le,anisotropy:xe,anisotropyMap:Wt,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:Me,diffuseRoughnessMap:lt,dispersion:ae,retroreflection:Pe,iridescence:xt,iridescenceMap:nt,iridescenceThicknessMap:_t,sheen:Ge,sheenColorMap:yt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:N,specularIntensityMap:J,transmission:Gt,transmissionMap:P,thicknessMap:G,gradientMap:Y,opaque:x.transparent===!1&&x.blending===wr&&x.alphaToCoverage===!1,alphaMap:K,alphaTest:ct,alphaHash:at,combine:x.combine,mapUv:zt&&d(x.map.channel),aoMapUv:vt&&d(x.aoMap.channel),lightMapUv:ft&&d(x.lightMap.channel),bumpMapUv:Rt&&d(x.bumpMap.channel),normalMapUv:gt&&d(x.normalMap.channel),displacementMapUv:At&&d(x.displacementMap.channel),emissiveMapUv:It&&d(x.emissiveMap.channel),metalnessMapUv:re&&d(x.metalnessMap.channel),roughnessMapUv:le&&d(x.roughnessMap.channel),anisotropyMapUv:Wt&&d(x.anisotropyMap.channel),clearcoatMapUv:L&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(x.sheenRoughnessMap.channel),specularMapUv:tt&&d(x.specularMap.channel),specularColorMapUv:N&&d(x.specularColorMap.channel),specularIntensityMapUv:J&&d(x.specularIntensityMap.channel),transmissionMapUv:P&&d(x.transmissionMap.channel),thicknessMapUv:G&&d(x.thicknessMap.channel),alphaMapUv:K&&d(x.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(gt||xe),vertexNormals:!!D.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(zt||K),fog:!!A,useFog:x.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||D.attributes.normal===void 0&&gt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:mt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:ht,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:et,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===Re,decodeVideoTextureEmissive:It&&x.emissiveMap.isVideoTexture===!0&&pe.getTransfer(x.emissiveMap.colorSpace)===Re,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ke,flipSided:x.side===xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ot&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&x.extensions.multiDraw===!0||be)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function v(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)S.push(I),S.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(S,x),g(S,x)),S.push(x.customProgramCacheKey),S.join()}function m(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function g(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let S=u[x.type],I;if(S){let T=Li[S];I=Yf.clone(T.uniforms)}else I=x.uniforms;return I}function M(x,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new fv(i,S,x,s),c.push(I),h.set(S,I)),I}function _(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:b}}function gv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,m,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,d,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let M=o(u,d,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,d,p,v,m,g){let y=o(u,d,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||xv),n.length>1&&n.sort(d||dd),s.length>1&&s.sort(d||dd)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function _v(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new pd,i.set(n,[a])):s>=r.length?(a=new pd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Kt};break;case"SpotLight":e={position:new O,direction:new O,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mv=0;function Sv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bv(i){let t=new vv,e=yv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new te,a=new te;function o(c){let h=0,f=0,u=0,d=0,p=0,v=0,m=0,g=0,y=0,M=0,_=0,E=0,b=0,x=0,S=0,I=0;c.sort(Sv);for(let C=0,U=c.length;C<U;C++){let A=c[C],D=A.color,F=A.intensity,k=A.distance,H=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===vs?H=A.shadow.map.texture:H=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=D.r*F,f+=D.g*F,u+=D.b*F;else if(A.isSunLight){let Z=t.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,it=e.get(A);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=it,n.sunShadowMap[p]=H;let dt=q.getViewportCount();for(let ht=0;ht<dt;ht++)n.sunShadowMatrix[v+ht]=q.getMatrix(ht),n.sunShadowCascade[v+ht]=q._cascadeData[ht];v+=dt,p++}n.sun[d]=Z,d++}else if(A.isDirectionalLight){let Z=t.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,it=e.get(A);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,n.directionalShadow[m]=it,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=A.shadow.matrix,E++}n.directional[m]=Z,m++}else if(A.isSpotLight){let Z=t.get(A);Z.position.setFromMatrixPosition(A.matrixWorld),Z.color.copy(D).multiplyScalar(F),Z.distance=k,Z.coneCos=Math.cos(A.angle),Z.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),Z.decay=A.decay,n.spot[y]=Z;let q=A.shadow;if(A.map&&(n.spotLightMap[S]=A.map,S++,q.updateMatrices(A),A.castShadow&&I++),n.spotLightMatrix[y]=q.matrix,A.castShadow){let it=e.get(A);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,n.spotShadow[y]=it,n.spotShadowMap[y]=H,x++}y++}else if(A.isRectAreaLight){let Z=t.get(A);Z.color.copy(D).multiplyScalar(F),Z.halfWidth.set(A.width*.5,0,0),Z.halfHeight.set(0,A.height*.5,0),n.rectArea[M]=Z,M++}else if(A.isPointLight){let Z=t.get(A);if(Z.color.copy(A.color).multiplyScalar(A.intensity),Z.distance=A.distance,Z.decay=A.decay,A.castShadow){let q=A.shadow,it=e.get(A);it.shadowIntensity=q.intensity,it.shadowBias=q.bias,it.shadowNormalBias=q.normalBias,it.shadowRadius=q.radius,it.shadowMapSize=q.mapSize,it.shadowCameraNear=q.camera.near,it.shadowCameraFar=q.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=A.shadow.matrix,b++}n.point[g]=Z,g++}else if(A.isHemisphereLight){let Z=t.get(A);Z.skyColor.copy(A.color).multiplyScalar(F),Z.groundColor.copy(A.groundColor).multiplyScalar(F),n.hemi[_]=Z,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let T=n.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==M||T.hemiLength!==_||T.numSunShadows!==p||T.numDirectionalShadows!==E||T.numPointShadows!==b||T.numSpotShadows!==x||T.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,T.sunLength=d,T.directionalLength=m,T.pointLength=g,T.spotLength=y,T.rectAreaLength=M,T.hemiLength=_,T.numSunShadows=p,T.numDirectionalShadows=E,T.numPointShadows=b,T.numSpotShadows=x,T.numSpotMaps=S,n.version=Mv++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let _=c[y];if(_.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(_.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let E=n.rectArea[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let E=n.point[d];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function md(i){let t=new bv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ev(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new md(i),t.set(s,[o])):r>=a.length?(o=new md(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wv=`uniform sampler2D shadow_pass;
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
}`,Av=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Rv=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],gd=new te,Ua=new O,Wh=new O;function Cv(i,t,e){let n=new Ri,s=new pt,r=new pt,a=new me,o=new ps,l=new tl,c={},h=e.maxTextureSize,f={[Ci]:xn,[xn]:Ci,[ke]:ke},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Tv,fragmentShader:wv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Se;p.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Jt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let g=this.type;this.render=function(b,x,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===cf&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks);let I=i.getRenderTarget(),T=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Hs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let A=g!==this.type;A&&x.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=b.length;D<F;D++){let k=b[D],H=k.shadow;if(H===void 0){Yt("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Z=H.getFrameExtents();s.multiply(Z),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,H.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||A===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Tr){if(k.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Je(s.x,s.y,{format:vs,type:sn,minFilter:mn,magFilter:mn,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new mi(s.x,s.y,tn),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=Ei,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Xe,H.map.depthTexture.magFilter=Xe}else k.isPointLight?(H.map=new Oa(s.x),H.map.depthTexture=new la(s.x,Gn)):(H.map=new Je(s.x,s.y),H.map.depthTexture=new mi(s.x,s.y,Gn)),H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=Ei,this.type===ks?(H.map.depthTexture.compareFunction=q?Dh:Lh,H.map.depthTexture.minFilter=mn,H.map.depthTexture.magFilter=mn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Xe,H.map.depthTexture.magFilter=Xe);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let it=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();k.isPointLight!==!0&&H.updateMatrices(k,S);let dt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let ht=0;ht<it;ht++){let kt=H.getCamera(ht);if(k.isPointLight){let j=H.camera,ut=H.matrix,Mt=k.distance||j.far;Mt!==j.far&&(j.far=Mt,j.updateProjectionMatrix()),Ua.setFromMatrixPosition(k.matrixWorld),j.position.copy(Ua),Wh.copy(j.position),Wh.add(Av[ht]),j.up.copy(Rv[ht]),j.lookAt(Wh),j.updateMatrixWorld(),ut.makeTranslation(-Ua.x,-Ua.y,-Ua.z),gd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(gd,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ht),i.clear();else{ht===0&&(i.setRenderTarget(H.map),i.clear());let j=H.getViewport(ht);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),U.viewport(a)}n=H.getFrustum(ht),_(x,S,kt,k,dt,this.type)}H.isPointLightShadow!==!0&&this.type===Tr&&y(H,S),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,T,C)};function y(b,x){let S=t.update(v);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new Je(s.x,s.y,{format:vs,type:sn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,S,d,v,null)}function M(b,x,S,I){let T=null,C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=T.uuid,A=x.uuid,D=c[U];D===void 0&&(D={},c[U]=D);let F=D[A];F===void 0&&(F=T.clone(),D[A]=F,x.addEventListener("dispose",E)),T=F}if(T.visible=x.visible,T.wireframe=x.wireframe,I===Tr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:f[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let U=i.properties.get(T);U.light=S}return T}function _(b,x,S,I,T,C){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Tr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let D=t.update(b),F=b.material;if(Array.isArray(F)){let k=D.groups;for(let H=0,Z=k.length;H<Z;H++){let q=k[H],it=F[q.materialIndex];if(it&&it.visible){let dt=M(b,it,I,C);b.onBeforeShadow(i,b,x,S,D,dt,q),i.renderBufferDirect(S,null,D,dt,b,q),b.onAfterShadow(i,b,x,S,D,dt,q)}}}else if(F.visible){let k=M(b,F,I,C);b.onBeforeShadow(i,b,x,S,D,k,null),i.renderBufferDirect(S,null,D,k,b,null),b.onAfterShadow(i,b,x,S,D,k,null)}}let A=b.children;for(let D=0,F=A.length;D<F;D++)_(A[D],x,S,I,T,C)}function E(b){b.target.removeEventListener("dispose",E);for(let S in c){let I=c[S],T=b.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function Iv(i,t){function e(){let P=!1,G=new me,Y=null,K=new me(0,0,0,0);return{setMask:function(ct){Y!==ct&&!P&&(i.colorMask(ct,ct,ct,ct),Y=ct)},setLocked:function(ct){P=ct},setClear:function(ct,at,ot,et,Ut){Ut===!0&&(ct*=et,at*=et,ot*=et),G.set(ct,at,ot,et),K.equals(G)===!1&&(i.clearColor(ct,at,ot,et),K.copy(G))},reset:function(){P=!1,Y=null,K.set(-1,0,0,0)}}}function n(){let P=!1,G=!1,Y=null,K=null,ct=null;return{setReversed:function(at){if(G!==at){let ot=t.get("EXT_clip_control");at?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),G=at;let et=ct;ct=null,this.setClear(et)}},getReversed:function(){return G},setTest:function(at){at?mt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(at){Y!==at&&!P&&(i.depthMask(at),Y=at)},setFunc:function(at){if(G&&(at=Hf[at]),K!==at){switch(at){case Po:i.depthFunc(i.NEVER);break;case Lo:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case mr:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=at}},setLocked:function(at){P=at},setClear:function(at){ct!==at&&(ct=at,G&&(at=1-at),i.clearDepth(at))},reset:function(){P=!1,Y=null,K=null,ct=null,G=!1}}}function s(){let P=!1,G=null,Y=null,K=null,ct=null,at=null,ot=null,et=null,Ut=null;return{setTest:function(Ct){P||(Ct?mt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(Ct){G!==Ct&&!P&&(i.stencilMask(Ct),G=Ct)},setFunc:function(Ct,St,rt){(Y!==Ct||K!==St||ct!==rt)&&(i.stencilFunc(Ct,St,rt),Y=Ct,K=St,ct=rt)},setOp:function(Ct,St,rt){(at!==Ct||ot!==St||et!==rt)&&(i.stencilOp(Ct,St,rt),at=Ct,ot=St,et=rt)},setLocked:function(Ct){P=Ct},setClear:function(Ct){Ut!==Ct&&(i.clearStencil(Ct),Ut=Ct)},reset:function(){P=!1,G=null,Y=null,K=null,ct=null,at=null,ot=null,et=null,Ut=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,_=null,E=null,b=null,x=null,S=new Kt(0,0,0),I=0,T=!1,C=null,U=null,A=null,D=null,F=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=Z>=2);let it=null,dt={},ht=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),j=new me().fromArray(ht),ut=new me().fromArray(kt);function Mt(P,G,Y,K){let ct=new Uint8Array(4),at=i.createTexture();i.bindTexture(P,at),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<Y;ot++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(G,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(G+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return at}let Lt={};Lt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Lt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Lt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),a.setFunc(mr),gt(!1),At(uh),mt(i.CULL_FACE),ft(Hs);function mt(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Bt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function be(P,G){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===G&&u[i.READ_FRAMEBUFFER]===G?!1:(i.bindFramebuffer(i.FRAMEBUFFER,G),u[i.DRAW_FRAMEBUFFER]=G,u[i.READ_FRAMEBUFFER]=G,!0):u[P]===G?!1:(i.bindFramebuffer(P,G),u[P]=G,!0)}function zt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Qt(P,G){let Y=p,K=!1;if(P){Y=d.get(G),Y===void 0&&(Y=[],d.set(G,Y));let ct=P.textures;if(Y.length!==ct.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let at=0,ot=ct.length;at<ot;at++)Y[at]=i.COLOR_ATTACHMENT0+at;Y.length=ct.length,K=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,K=!0);K&&i.drawBuffers(Y)}function fe(P){return v!==P?(i.useProgram(P),v=P,!0):!1}let st={[Gs]:i.FUNC_ADD,[hf]:i.FUNC_SUBTRACT,[uf]:i.FUNC_REVERSE_SUBTRACT};st[ff]=i.MIN,st[df]=i.MAX;let vt={[pf]:i.ZERO,[Ta]:i.ONE,[mf]:i.SRC_COLOR,[ph]:i.SRC_ALPHA,[Mf]:i.SRC_ALPHA_SATURATE,[vf]:i.DST_COLOR,[xf]:i.DST_ALPHA,[gf]:i.ONE_MINUS_SRC_COLOR,[mh]:i.ONE_MINUS_SRC_ALPHA,[yf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[bf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Tf]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(P,G,Y,K,ct,at,ot,et,Ut,Ct){if(P===Hs){m===!0&&(Bt(i.BLEND),m=!1);return}if(m===!1&&(mt(i.BLEND),m=!0),P!==pl){if(P!==g||Ct!==T){if((y!==Gs||E!==Gs)&&(i.blendEquation(i.FUNC_ADD),y=Gs,E=Gs),Ct)switch(P){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qt("WebGLState: Invalid blending: ",P);break}else switch(P){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",P);break}M=null,_=null,b=null,x=null,S.set(0,0,0),I=0,g=P,T=Ct}return}ct=ct||G,at=at||Y,ot=ot||K,(G!==y||ct!==E)&&(i.blendEquationSeparate(st[G],st[ct]),y=G,E=ct),(Y!==M||K!==_||at!==b||ot!==x)&&(i.blendFuncSeparate(vt[Y],vt[K],vt[at],vt[ot]),M=Y,_=K,b=at,x=ot),(et.equals(S)===!1||Ut!==I)&&(i.blendColor(et.r,et.g,et.b,Ut),S.copy(et),I=Ut),g=P,T=!1}function Rt(P,G){P.side===ke?Bt(i.CULL_FACE):mt(i.CULL_FACE);let Y=P.side===xn;G&&(Y=!Y),gt(Y),P.blending===wr&&P.transparent===!1?ft(Hs):ft(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let K=P.stencilWrite;o.setTest(K),K&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),re(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(P){C!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),C=P)}function At(P){P!==of?(mt(i.CULL_FACE),P!==U&&(P===uh?i.cullFace(i.BACK):P===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),U=P}function It(P){P!==A&&(H&&i.lineWidth(P),A=P)}function re(P,G,Y){P?(mt(i.POLYGON_OFFSET_FILL),(D!==G||F!==Y)&&(D=G,F=Y,a.getReversed()&&(G=-G,Y=-Y),i.polygonOffset(G,Y))):Bt(i.POLYGON_OFFSET_FILL)}function le(P){P?mt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function xe(P){P===void 0&&(P=i.TEXTURE0+k-1),it!==P&&(i.activeTexture(P),it=P)}function B(P,G,Y){Y===void 0&&(it===null?Y=i.TEXTURE0+k-1:Y=it);let K=dt[Y];K===void 0&&(K={type:void 0,texture:void 0},dt[Y]=K),(K.type!==P||K.texture!==G)&&(it!==Y&&(i.activeTexture(Y),it=Y),i.bindTexture(P,G||Lt[P]),K.type=P,K.texture=G)}function Me(){let P=dt[it];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(P){qt("WebGLState:",P)}}function Pe(){try{i.compressedTexImage3D(...arguments)}catch(P){qt("WebGLState:",P)}}function xt(){try{i.texSubImage2D(...arguments)}catch(P){qt("WebGLState:",P)}}function Ge(){try{i.texSubImage3D(...arguments)}catch(P){qt("WebGLState:",P)}}function Gt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){qt("WebGLState:",P)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){qt("WebGLState:",P)}}function L(){try{i.texStorage2D(...arguments)}catch(P){qt("WebGLState:",P)}}function w(){try{i.texStorage3D(...arguments)}catch(P){qt("WebGLState:",P)}}function V(){try{i.texImage2D(...arguments)}catch(P){qt("WebGLState:",P)}}function lt(){try{i.texImage3D(...arguments)}catch(P){qt("WebGLState:",P)}}function nt(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function _t(P,G){f[P]!==G&&(i.pixelStorei(P,G),f[P]=G)}function yt(P){j.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),j.copy(P))}function Q(P){ut.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),ut.copy(P))}function tt(P,G){let Y=c.get(G);Y===void 0&&(Y=new WeakMap,c.set(G,Y));let K=Y.get(P);K===void 0&&(K=i.getUniformBlockIndex(G,P.name),i.uniformBlockBinding(G,K,K),Y.set(P,K))}function N(P,G,Y){let ct=c.get(G).get(P);l[ct]!==Y&&(i.bindBufferBase(i.UNIFORM_BUFFER,ct,Y),l[ct]=Y)}function J(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},it=null,dt={},u={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,_=null,E=null,b=null,x=null,S=new Kt(0,0,0),I=0,T=!1,C=null,U=null,A=null,D=null,F=null,j.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:Bt,bindFramebuffer:be,getBoundFramebuffer:zt,drawBuffers:Qt,useProgram:fe,setBlending:ft,setMaterial:Rt,setFlipSided:gt,setCullFace:At,setLineWidth:It,setPolygonOffset:re,setScissorTest:le,activeTexture:xe,bindTexture:B,unbindTexture:Me,compressedTexImage2D:ae,compressedTexImage3D:Pe,texImage2D:V,texImage3D:lt,pixelStorei:_t,getParameter:nt,updateUBOMapping:tt,uniformBlockBinding:N,texStorage2D:L,texStorage3D:w,texSubImage2D:xt,texSubImage3D:Ge,compressedTexSubImage2D:Gt,compressedTexSubImage3D:Wt,scissor:yt,viewport:Q,reset:J}}function Pv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return m?new OffscreenCanvas(L,w):na("canvas")}function y(L,w,V){let lt=1,nt=Wt(L);if((nt.width>V||nt.height>V)&&(lt=V/Math.max(nt.width,nt.height)),lt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let _t=Math.floor(lt*nt.width),yt=Math.floor(lt*nt.height);u===void 0&&(u=g(_t,yt));let Q=w?g(_t,yt):u;return Q.width=_t,Q.height=yt,Q.getContext("2d").drawImage(L,0,0,_t,yt),Yt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+_t+"x"+yt+")."),Q}else return"data"in L&&Yt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function M(L){return L.type===tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){i.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,w,V,lt,nt,_t=!1){if(L!==null){if(i[L]!==void 0)return i[L];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let yt;lt&&(yt=t.get("EXT_texture_norm16"),yt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===i.RED&&(V===i.FLOAT&&(Q=i.R32F),V===i.HALF_FLOAT&&(Q=i.R16F),V===i.UNSIGNED_BYTE&&(Q=i.R8),V===i.UNSIGNED_SHORT&&yt&&(Q=yt.R16_EXT),V===i.SHORT&&yt&&(Q=yt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.R8UI),V===i.UNSIGNED_SHORT&&(Q=i.R16UI),V===i.UNSIGNED_INT&&(Q=i.R32UI),V===i.BYTE&&(Q=i.R8I),V===i.SHORT&&(Q=i.R16I),V===i.INT&&(Q=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Q=i.RG32F),V===i.HALF_FLOAT&&(Q=i.RG16F),V===i.UNSIGNED_BYTE&&(Q=i.RG8),V===i.UNSIGNED_SHORT&&yt&&(Q=yt.RG16_EXT),V===i.SHORT&&yt&&(Q=yt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RG8UI),V===i.UNSIGNED_SHORT&&(Q=i.RG16UI),V===i.UNSIGNED_INT&&(Q=i.RG32UI),V===i.BYTE&&(Q=i.RG8I),V===i.SHORT&&(Q=i.RG16I),V===i.INT&&(Q=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),V===i.UNSIGNED_INT&&(Q=i.RGB32UI),V===i.BYTE&&(Q=i.RGB8I),V===i.SHORT&&(Q=i.RGB16I),V===i.INT&&(Q=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),V===i.UNSIGNED_INT&&(Q=i.RGBA32UI),V===i.BYTE&&(Q=i.RGBA8I),V===i.SHORT&&(Q=i.RGBA16I),V===i.INT&&(Q=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGB16_EXT),V===i.SHORT&&yt&&(Q=yt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),w===i.RGBA){let tt=_t?ea:pe.getTransfer(nt);V===i.FLOAT&&(Q=i.RGBA32F),V===i.HALF_FLOAT&&(Q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Q=tt===Re?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&yt&&(Q=yt.RGBA16_EXT),V===i.SHORT&&yt&&(Q=yt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(L,w){let V;return L?w===null||w===Gn||w===Vs?V=i.DEPTH24_STENCIL8:w===tn?V=i.DEPTH32F_STENCIL8:w===Ar&&(V=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Gn||w===Vs?V=i.DEPTH_COMPONENT24:w===tn?V=i.DEPTH_COMPONENT32F:w===Ar&&(V=i.DEPTH_COMPONENT16),V}function S(L,w){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==Xe&&L.minFilter!==mn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function I(L){let w=new WeakRef(L);n.get(L).__ref=w,p.add(w),v.register(L,w,w)}function T(L){let w=n.get(L).__ref;w!==void 0&&(p.delete(w),v.unregister(w))}function C(L){A(L.target)}function U(L){D(L.target)}function A(L){L.removeEventListener("dispose",C),T(L),k(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function D(L){L.removeEventListener("dispose",U),T(L),Z(L)}function F(){for(let L of p){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):A(w))}p.clear(),f.clear()}function k(L){let w=n.get(L);if(w.__webglInit===void 0)return;let V=L.source,lt=d.get(V);if(lt){let nt=lt[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&H(L),Object.keys(lt).length===0&&d.delete(V)}n.remove(L)}function H(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let V=L.source,lt=d.get(V);delete lt[w.__cacheKey],a.memory.textures--}function Z(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&A(V),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(w.__webglFramebuffer[nt]))for(let _t=0;_t<w.__webglFramebuffer[nt].length;_t++)i.deleteFramebuffer(w.__webglFramebuffer[nt][_t]);else i.deleteFramebuffer(w.__webglFramebuffer[nt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[nt])}else{if(Array.isArray(w.__webglFramebuffer))for(let nt=0;nt<w.__webglFramebuffer.length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[nt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let nt=0;nt<w.__webglColorRenderbuffer.length;nt++)w.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[nt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let lt=L.textures;for(let nt=0,_t=lt.length;nt<_t;nt++){let yt=n.get(lt[nt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(lt[nt])}n.remove(L)}let q=0;function it(){q=0}function dt(){return q}function ht(L){q=L}function kt(){let L=q;return L>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,L}function j(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function ut(L,w){let V=n.get(L);if(L.isVideoTexture&&Ge(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let lt=L.image;if(lt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(V,L,w);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function Mt(L,w){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ft(V,L,w);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function Lt(L,w){let V=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ft(V,L,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function mt(L,w){let V=n.get(L);if(L.version>0&&V.__version!==L.version){Rt(V,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let Bt={[hs]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},be={[Xe]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[Th]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Rf]:i.LINEAR_MIPMAP_NEAREST,[xi]:i.LINEAR_MIPMAP_LINEAR},zt={[Lf]:i.NEVER,[Nh]:i.ALWAYS,[Df]:i.LESS,[Lh]:i.LEQUAL,[Nf]:i.EQUAL,[Dh]:i.GEQUAL,[Uf]:i.GREATER,[Ff]:i.NOTEQUAL};function Qt(L,w){let V=w.magFilter,lt=w.minFilter;if(w.type===tn&&w.format!==Ei&&w.format!==Ii&&t.has("OES_texture_float_linear")===!1&&((V!==Xe||lt!==Xe&&lt!==ml)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Xe,lt=lt!==Xe&&lt!==mn&&w.mipmaps.length>0?ml:Xe),i.texParameteri(L,i.TEXTURE_WRAP_S,Bt[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Bt[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Bt[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,be[V]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,be[lt]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,zt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Xe||w.minFilter!==Th&&w.minFilter!==xi||w.type===tn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function fe(L,w){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",C),I(w));let lt=w.source,nt=d.get(lt);nt===void 0&&(nt={},d.set(lt,nt));let _t=j(w);if(_t!==L.__cacheKey){nt[_t]===void 0&&(nt[_t]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),nt[_t].usedTimes++;let yt=nt[L.__cacheKey];yt!==void 0&&(nt[L.__cacheKey].usedTimes--,yt.usedTimes===0&&H(w)),L.__cacheKey=_t,L.__webglTexture=nt[_t].texture}return V}function st(L,w,V){return Math.floor(Math.floor(L/V)/w)}function vt(L,w,V,lt){let _t=L.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,lt,w.data);else{_t.sort((J,P)=>J.start-P.start);let yt=0;for(let J=1;J<_t.length;J++){let P=_t[yt],G=_t[J],Y=P.start+P.count,K=st(G.start,w.width,4),ct=st(P.start,w.width,4);G.start<=Y+1&&K===ct&&st(G.start+G.count-1,w.width,4)===K?P.count=Math.max(P.count,G.start+G.count-P.start):(++yt,_t[yt]=G)}_t.length=yt+1;let Q=e.getParameter(i.UNPACK_ROW_LENGTH),tt=e.getParameter(i.UNPACK_SKIP_PIXELS),N=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let J=0,P=_t.length;J<P;J++){let G=_t[J],Y=Math.floor(G.start/4),K=Math.ceil(G.count/4),ct=Y%w.width,at=Math.floor(Y/w.width),ot=K,et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,at),e.texSubImage2D(i.TEXTURE_2D,0,ct,at,ot,et,V,lt,w.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,N)}}function ft(L,w,V){let lt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(lt=i.TEXTURE_3D);let nt=fe(L,w),_t=w.source;e.bindTexture(lt,L.__webglTexture,i.TEXTURE0+V);let yt=n.get(_t);if(_t.version!==yt.__version||nt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let et=pe.getPrimaries(pe.workingColorSpace),Ut=w.colorSpace===$i?null:pe.getPrimaries(w.colorSpace),Ct=w.colorSpace===$i||et===Ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let tt=y(w.image,!1,s.maxTextureSize);tt=Gt(w,tt);let N=r.convert(w.format,w.colorSpace),J=r.convert(w.type),P=b(w.internalFormat,N,J,w.normalized,w.colorSpace,w.isVideoTexture);Qt(lt,w);let G,Y=w.mipmaps,K=w.isVideoTexture!==!0,ct=yt.__version===void 0||nt===!0,at=_t.dataReady,ot=S(w,tt);if(w.isDepthTexture)P=x(w.format===Ii,w.type),ct&&(K?e.texStorage2D(i.TEXTURE_2D,1,P,tt.width,tt.height):e.texImage2D(i.TEXTURE_2D,0,P,tt.width,tt.height,0,N,J,null));else if(w.isDataTexture)if(Y.length>0){K&&ct&&e.texStorage2D(i.TEXTURE_2D,ot,P,Y[0].width,Y[0].height);for(let et=0,Ut=Y.length;et<Ut;et++)G=Y[et],K?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,G.width,G.height,N,J,G.data):e.texImage2D(i.TEXTURE_2D,et,P,G.width,G.height,0,N,J,G.data);w.generateMipmaps=!1}else K?(ct&&e.texStorage2D(i.TEXTURE_2D,ot,P,tt.width,tt.height),at&&vt(w,tt,N,J)):e.texImage2D(i.TEXTURE_2D,0,P,tt.width,tt.height,0,N,J,tt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){K&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,P,Y[0].width,Y[0].height,tt.depth);for(let et=0,Ut=Y.length;et<Ut;et++)if(G=Y[et],w.format!==un)if(N!==null)if(K){if(at)if(w.layerUpdates.size>0){let Ct=Gh(G.width,G.height,w.format,w.type);for(let St of w.layerUpdates){let rt=G.data.subarray(St*Ct/G.data.BYTES_PER_ELEMENT,(St+1)*Ct/G.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,St,G.width,G.height,1,N,rt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,G.width,G.height,tt.depth,N,G.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,P,G.width,G.height,tt.depth,0,G.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else K?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,G.width,G.height,tt.depth,N,J,G.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,P,G.width,G.height,tt.depth,0,N,J,G.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{K&&ct&&e.texStorage2D(i.TEXTURE_2D,ot,P,Y[0].width,Y[0].height);for(let et=0,Ut=Y.length;et<Ut;et++)G=Y[et],w.format!==un?N!==null?K?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,G.width,G.height,N,G.data):e.compressedTexImage2D(i.TEXTURE_2D,et,P,G.width,G.height,0,G.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):K?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,G.width,G.height,N,J,G.data):e.texImage2D(i.TEXTURE_2D,et,P,G.width,G.height,0,N,J,G.data)}else if(w.isDataArrayTexture)if(K){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,P,tt.width,tt.height,tt.depth),at)if(w.layerUpdates.size>0){let et=Gh(tt.width,tt.height,w.format,w.type);for(let Ut of w.layerUpdates){let Ct=tt.data.subarray(Ut*et/tt.data.BYTES_PER_ELEMENT,(Ut+1)*et/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,tt.width,tt.height,1,N,J,Ct)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,N,J,tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,tt.width,tt.height,tt.depth,0,N,J,tt.data);else if(w.isData3DTexture)K?(ct&&e.texStorage3D(i.TEXTURE_3D,ot,P,tt.width,tt.height,tt.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,N,J,tt.data)):e.texImage3D(i.TEXTURE_3D,0,P,tt.width,tt.height,tt.depth,0,N,J,tt.data);else if(w.isFramebufferTexture){if(ct)if(K)e.texStorage2D(i.TEXTURE_2D,ot,P,tt.width,tt.height);else{let et=tt.width,Ut=tt.height;for(let Ct=0;Ct<ot;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,P,et,Ut,0,N,J,null),et>>=1,Ut>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let et=i.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==et){et.appendChild(tt),f.add(w),et.onpaint=rt=>{let Ft=rt.changedElements;for(let Ht of f)Ft.includes(Ht.image)&&(Ht.needsUpdate=!0)},et.requestPaint();return}let Ut;try{Ut=et.getElementImageDefaultSize(tt)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;et.requestPaint();return}let Ct=Math.ceil(Ut.width),St=Math.ceil(Ut.height);if(Ct===0||St===0)return;(ct||L.__width!==Ct||L.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,St,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=Ct,L.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,tt,{width:Ct,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Y.length>0){if(K&&ct){let et=Wt(Y[0]);e.texStorage2D(i.TEXTURE_2D,ot,P,et.width,et.height)}for(let et=0,Ut=Y.length;et<Ut;et++)G=Y[et],K?at&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,N,J,G):e.texImage2D(i.TEXTURE_2D,et,P,N,J,G);w.generateMipmaps=!1}else if(K){if(ct){let et=Wt(tt);e.texStorage2D(i.TEXTURE_2D,ot,P,et.width,et.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,N,J,tt)}else e.texImage2D(i.TEXTURE_2D,0,P,N,J,tt);M(w)&&w.mipmapsAutoUpdate===!0&&_(lt),yt.__version=_t.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Rt(L,w,V){if(w.image.length!==6)return;let lt=fe(L,w),nt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);let _t=n.get(nt);if(nt.version!==_t.__version||lt===!0){e.activeTexture(i.TEXTURE0+V);let yt=pe.getPrimaries(pe.workingColorSpace),Q=w.colorSpace===$i?null:pe.getPrimaries(w.colorSpace),tt=w.colorSpace===$i||yt===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let N=w.isCompressedTexture||w.image[0].isCompressedTexture,J=w.image[0]&&w.image[0].isDataTexture,P=[];for(let St=0;St<6;St++)!N&&!J?P[St]=y(w.image[St],!0,s.maxCubemapSize):P[St]=J?w.image[St].image:w.image[St],P[St]=Gt(w,P[St]);let G=P[0],Y=r.convert(w.format,w.colorSpace),K=r.convert(w.type),ct=b(w.internalFormat,Y,K,w.normalized,w.colorSpace),at=w.isVideoTexture!==!0,ot=_t.__version===void 0||lt===!0,et=nt.dataReady,Ut=S(w,G);Qt(i.TEXTURE_CUBE_MAP,w);let Ct;if(w.isDepthTexture){if(ct=x(w.format===Ii,w.type),ot)if(at)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,G.width,G.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ct,G.width,G.height,0,Y,K,null)}else if(N){at&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,G.width,G.height);for(let St=0;St<6;St++){Ct=P[St].mipmaps;for(let rt=0;rt<Ct.length;rt++){let Ft=Ct[rt];w.format!==un?Y!==null?at?et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,rt,0,0,Ft.width,Ft.height,Y,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,rt,ct,Ft.width,Ft.height,0,Ft.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,rt,0,0,Ft.width,Ft.height,Y,K,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,rt,ct,Ft.width,Ft.height,0,Y,K,Ft.data)}}}else{if(Ct=w.mipmaps,at&&ot){Ct.length>0&&Ut++;let St=Wt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ct,St.width,St.height)}for(let St=0;St<6;St++)if(J){at?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,P[St].width,P[St].height,Y,K,P[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ct,P[St].width,P[St].height,0,Y,K,P[St].data);for(let rt=0;rt<Ct.length;rt++){let Ht=Ct[rt].image[St].image;at?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,rt+1,0,0,Ht.width,Ht.height,Y,K,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,rt+1,ct,Ht.width,Ht.height,0,Y,K,Ht.data)}}else{at?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,Y,K,P[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ct,Y,K,P[St]);for(let rt=0;rt<Ct.length;rt++){let Ft=Ct[rt];at?et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,rt+1,0,0,Y,K,Ft.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,rt+1,ct,Y,K,Ft.image[St])}}}M(w)&&w.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),_t.__version=nt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function gt(L,w,V,lt,nt,_t){let yt=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),tt=b(V.internalFormat,yt,Q,V.normalized,V.colorSpace),N=n.get(w),J=n.get(V);if(J.__renderTarget=w,!N.__hasExternalTextures){let P=Math.max(1,w.width>>_t),G=Math.max(1,w.height>>_t);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,_t,tt,P,G,w.depth,0,yt,Q,null):e.texImage2D(nt,_t,tt,P,G,0,yt,Q,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),xt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,nt,J.__webglTexture,0,Pe(w)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,nt,J.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function At(L,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let lt=w.depthTexture,nt=lt&&lt.isDepthTexture?lt.type:null,_t=x(w.stencilBuffer,nt),yt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(w),_t,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(w),_t,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,_t,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,L)}else{let lt=w.textures;for(let nt=0;nt<lt.length;nt++){let _t=lt[nt],yt=r.convert(_t.format,_t.colorSpace),Q=r.convert(_t.type),tt=b(_t.internalFormat,yt,Q,_t.normalized,_t.colorSpace);xt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe(w),tt,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe(w),tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,tt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(L,w,V){let lt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(w.depthTexture);nt.__renderTarget=w;let _t=lt?w.depthTexture.image[0]:w.depthTexture.image;(!nt.__webglTexture||_t.width!==w.width||_t.height!==w.height)&&(_t.width=w.width,_t.height=w.height,w.depthTexture.needsUpdate=!0),lt?mt(w.depthTexture,0):ut(w.depthTexture,0);let yt=nt.__webglTexture,Q=Pe(w),tt=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,N=w.depthTexture.format===Ii?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ei)xt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,N,tt,yt,0);else if(w.depthTexture.format===Ii)xt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,tt,yt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,N,tt,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(L){let w=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let lt=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),lt){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,lt.removeEventListener("dispose",nt)};lt.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=lt}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let lt=0;lt<6;lt++)It(w.__webglFramebuffer[lt],L,lt);else L.texture.mipmaps.length>0?It(w.__webglFramebuffer[0],L,0):It(w.__webglFramebuffer,L,0);else if(V){w.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[lt]),w.__webglDepthbuffer[lt]===void 0)w.__webglDepthbuffer[lt]=i.createRenderbuffer(),At(w.__webglDepthbuffer[lt],L,!1);else{let nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=w.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,_t)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),At(w.__webglDepthbuffer,L,!1);else{let nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function le(L,w,V){let lt=n.get(L);w!==void 0&&gt(lt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&re(L)}function xe(L){let w=L.texture,V=n.get(L),lt=n.get(w);L.addEventListener("dispose",U),I(L);let nt=L.textures,_t=L.isWebGLCubeRenderTarget===!0,yt=nt.length>1;if(yt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=w.version,a.memory.textures++),_t){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let tt=0;tt<w.mipmaps.length;tt++)V.__webglFramebuffer[Q][tt]=i.createFramebuffer()}else V.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)V.__webglFramebuffer[Q]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(yt)for(let Q=0,tt=nt.length;Q<tt;Q++){let N=n.get(nt[Q]);N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&xt(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){let tt=nt[Q];V.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let N=r.convert(tt.format,tt.colorSpace),J=r.convert(tt.type),P=b(tt.internalFormat,N,J,tt.normalized,tt.colorSpace,L.isXRRenderTarget===!0),G=Pe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,G,P,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),At(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Qt(i.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)gt(V.__webglFramebuffer[Q][tt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else gt(V.__webglFramebuffer[Q],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(w)?_(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let Q=0,tt=nt.length;Q<tt;Q++){let N=nt[Q],J=n.get(N),P=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(P=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,J.__webglTexture),Qt(P,N),gt(V.__webglFramebuffer,L,N,i.COLOR_ATTACHMENT0+Q,P,0),M(N)&&_(P)}e.unbindTexture()}else{let Q=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,lt.__webglTexture),Qt(Q,w),w.mipmaps.length>0)for(let tt=0;tt<w.mipmaps.length;tt++)gt(V.__webglFramebuffer[tt],L,w,i.COLOR_ATTACHMENT0,Q,tt);else gt(V.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,Q,0);M(w)?_(Q):w.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&re(L)}function B(L){let w=L.textures;for(let V=0,lt=w.length;V<lt;V++){let nt=w[V];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let _t=E(L),yt=n.get(nt).__webglTexture;e.bindTexture(_t,yt),_(_t),e.unbindTexture()}}}let Me=[];function ae(L){if(L.samples>0){if(xt(L)===!1){let w=L.textures,V=L.width,lt=L.height,nt=i.COLOR_BUFFER_BIT,_t=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(L),Q=w.length>1;if(Q)for(let N=0;N<w.length;N++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let N=0;N<w.length;N++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[N]);let J=n.get(w[N]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,V,lt,0,0,V,lt,nt,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+N),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Me.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let N=0;N<w.length;N++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,yt.__webglColorRenderbuffer[N]);let J=n.get(w[N]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,J,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Pe(L){return Math.min(s.maxSamples,L.samples)}function xt(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ge(L){let w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Gt(L,w){let V=L.colorSpace,lt=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Ds&&V!==$i&&(pe.getTransfer(V)===Re?(lt!==un||nt!==Pn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",V)),w}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=it,this.getTextureUnits=dt,this.setTextureUnits=ht,this.setTexture2D=ut,this.setTexture2DArray=Mt,this.setTexture3D=Lt,this.setTextureCube=mt,this.rebindTextures=le,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=xt,this.dispose=F}function Lv(i,t){function e(n,s=$i){let r,a=pe.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===_l)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Ah)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===tn)return i.FLOAT;if(n===sn)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Ph)return i.RGB;if(n===un)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Ii)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===yl)return i.RED_INTEGER;if(n===vs)return i.RG;if(n===Ml)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===Ia||n===Pa)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===El||n===Tl||n===wl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===La||n===Ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Al||n===Rl)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Il)return r.COMPRESSED_R11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===La)return r.COMPRESSED_RG11_EAC;if(n===Ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yl||n===Zl||n===$l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yl)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Kl||n===Da||n===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`,jh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:Dv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends Ti{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new jh,g={},y=e.getContextAttributes(),M=null,_=null,E=[],b=[],x=new pt,S=null,I=null,T=new En;T.viewport=new me;let C=new En;C.viewport=new me;let U=[T,C],A=new dl,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ut=E[j];return ut===void 0&&(ut=new vr,E[j]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(j){let ut=E[j];return ut===void 0&&(ut=new vr,E[j]=ut),ut.getGripSpace()},this.getHand=function(j){let ut=E[j];return ut===void 0&&(ut=new vr,E[j]=ut),ut.getHandSpace()};function k(j){let ut=b.indexOf(j.inputSource);if(ut===-1)return;let Mt=E[ut];Mt!==void 0&&(Mt.update(j.inputSource,j.frame,c||a),Mt.dispatchEvent({type:j.type,data:j.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let j=0;j<E.length;j++){let ut=b[j];ut!==null&&(b[j]=null,E[j].disconnect(ut))}D=null,F=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,_=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Lt=null,mt=null;y.depth&&(mt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=y.stencil?Ii:Ei,Lt=y.stencil?Vs:Gn);let Bt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new Je(u.textureWidth,u.textureHeight,{format:un,type:Pn,depthTexture:new mi(u.textureWidth,u.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Je(d.framebufferWidth,d.framebufferHeight,{format:un,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(j){for(let ut=0;ut<j.removed.length;ut++){let Mt=j.removed[ut],Lt=b.indexOf(Mt);Lt>=0&&(b[Lt]=null,E[Lt].disconnect(Mt))}for(let ut=0;ut<j.added.length;ut++){let Mt=j.added[ut],Lt=b.indexOf(Mt);if(Lt===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=b.length){b.push(Mt),Lt=Bt;break}else if(b[Bt]===null){b[Bt]=Mt,Lt=Bt;break}if(Lt===-1)break}let mt=E[Lt];mt&&mt.connect(Mt)}}function q(j,ut){ut===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ut.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ut=j.near,Mt=j.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),A.near=C.near=T.near=ut,A.far=C.far=T.far=Mt,(D!==A.near||F!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),D=A.near,F=A.far),A.layers.mask=j.layers.mask|6,T.layers.mask=A.layers.mask&-5,C.layers.mask=A.layers.mask&-3;let Lt=j.parent,mt=A.cameras;q(A,Lt);for(let Bt=0;Bt<mt.length;Bt++)q(mt[Bt],Lt);A.projectionMatrix.copy(T.projectionMatrix),A.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),it(j,A,Lt)};function it(j,ut,Mt){Mt===null?j.matrix.copy(ut.matrixWorld):(j.matrix.copy(Mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(ut.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ko*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(j){return g[j]};let dt=null;function ht(j,ut){if(h=ut.getViewerPose(c||a),p=ut,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Lt=!1;Mt.length!==A.cameras.length&&(A.cameras.length=0,Lt=!0);for(let zt=0;zt<Mt.length;zt++){let Qt=Mt[zt],fe=null;if(d!==null)fe=d.getViewport(Qt);else{let vt=f.getViewSubImage(u,Qt);fe=vt.viewport,zt===0&&(t.setRenderTargetTextures(_,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(_))}let st=U[zt];st===void 0&&(st=new En,st.layers.enable(zt),st.viewport=new me,U[zt]=st),st.matrix.fromArray(Qt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Qt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(fe.x,fe.y,fe.width,fe.height),zt===0&&(A.matrix.copy(st.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Lt===!0&&A.cameras.push(st)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let zt=f.getDepthInformation(Mt[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let zt=0;zt<Mt.length;zt++){let Qt=Mt[zt].camera;if(Qt){let fe=g[Qt];fe||(fe=new ca,g[Qt]=fe);let st=f.getCameraImage(Qt);fe.sourceTexture=st}}}}for(let Mt=0;Mt<E.length;Mt++){let Lt=b[Mt],mt=E[Mt];Lt!==null&&mt!==void 0&&mt.update(Lt,ut,c||a)}dt&&dt(j,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),p=null}let kt=new xd;kt.setAnimationLoop(ht),this.setAnimationLoop=function(j){dt=j},this.dispose=function(){}}},Uv=new te,Ad=new $t;Ad.set(-1,0,0,0,1,0,0,0,1);function Fv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,zh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Uv.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ad),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ov(i,t,e,n){let s={},r={};function a(y,M){let _=M.program;n.uniformBlockBinding(y,_,s[y.id])}function o(y,M){let _=s[y.id];_===void 0&&(p(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let E=M.program;n.updateUBOMapping(y,E);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=i.createBuffer(),_=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],_=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,x=_.length;b<x;b++){let S=_[b];if(Array.isArray(S))for(let I=0,T=S.length;I<T;I++)h(S[I],b,I,E);else h(S,b,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,_,E){if(u(y,M,_,E)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let I=0;I<x.length;I++){let T=x[I],C=v(T,!0);f(T,y.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,y.__data)}}function f(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function u(y,M,_,E){let b=y.value,x=M+"_"+_;if(Array.isArray(b)){E[x]===void 0&&(E[x]=[]);let S=E[x],I=!1;for(let T=0;T<b.length;T++)d(b[T],S,T)===!0&&(I=!0);return I}return d(b,E,x)}function d(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let E=M[_];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function p(y){let M=y.uniforms,_=0,E=16;for(let x=0,S=M.length;x<S;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,C=I.length;T<C;T++){let U=I[T],A=Array.isArray(U.value)?U.value:[U.value],D=Array.isArray(M[x])||Array.isArray(U.value),F=_;for(let H=0,Z=A.length;H<Z;H++){let q=A[H],it=v(q,D),dt=_%E,ht=dt%it.boundary,kt=dt+ht;_+=ht,kt!==0&&E-kt<it.storage&&(_+=E-kt),H===0&&(F=_),_+=it.storage}let k=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new k((_-F)/Float32Array.BYTES_PER_ELEMENT),U.__offset=F}}let b=_%E;return b>0&&(_+=E-b),y.__size=_,y.__cache={},this}function v(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var Bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function zv(){return Pi===null&&(Pi=new jn(Bv,16,16,vs,sn),Pi.name="DFG_LUT",Pi.minFilter=mn,Pi.magFilter=mn,Pi.wrapS=bi,Pi.wrapT=bi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var rc=class{constructor(t={}){let{canvas:e=Bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=d,m=new Set([Sl,Ml,yl]),g=new Set([Pn,Gn,Ar,Vs,xl,_l]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,x=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,C=!1,U=null,A=null,D=null,F=null;this._outputColorSpace=pn;let k=0,H=0,Z=null,q=-1,it=null,dt=new me,ht=new me,kt=null,j=new Kt(0),ut=0,Mt=e.width,Lt=e.height,mt=1,Bt=null,be=null,zt=new me(0,0,Mt,Lt),Qt=new me(0,0,Mt,Lt),fe=!1,st=new Ri,vt=new Xo,ft=!1,Rt=!1,gt=new te,At=new O,It=new me,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function xe(){return Z===null?mt:1}let B=n;function Me(R,z){return e.getContext(R,z)}let ae,Pe,xt,Ge,Gt,Wt,L,w,V,lt,nt,_t,yt,Q,tt,N,J,P,G,Y,K,ct,at;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",St,!1),B===null){let z="webgl2";if(B=Me(z,R),B===null)throw Me(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(R){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",St,!1),qt("WebGLRenderer: "+R.message),R}function ot(){ae=new Jx(B),ae.init(),K=new Lv(B,ae),Pe=new zx(B,ae,t,K),xt=new Iv(B,ae),Pe.reversedDepthBuffer&&u&&xt.buffers.depth.setReversed(!0),A=B.createFramebuffer(),D=B.createFramebuffer(),F=B.createFramebuffer(),Ge=new Qx(B),Gt=new gv,Wt=new Pv(B,ae,xt,Gt,Pe,K,Ge),L=new $x(T),w=new jm(B),ct=new Ox(B,w),V=new Kx(B,w,Ge,ct),lt=new e_(B,V,w,ct,Ge),P=new t_(B,Pe,Wt),tt=new kx(Gt),nt=new mv(T,L,ae,Pe,ct,tt),_t=new Fv(T,Gt),yt=new _v,Q=new Ev(ae),J=new Fx(T,L,xt,lt,p,l),N=new Cv(T,lt,Pe),at=new Ov(B,Ge,Pe,xt),G=new Bx(B,ae,Ge),Y=new jx(B,ae,Ge),Ge.programs=nt.programs,T.capabilities=Pe,T.extensions=ae,T.properties=Gt,T.renderLists=yt,T.shadowMap=N,T.state=xt,T.info=Ge}v!==Pn&&(I=new i_(v,e.width,e.height,o,s,r));let et=new Qh(T,B);this.xr=et,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=ae.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ae.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(R){R===void 0||R===mt||(mt=R,this.setSize(Mt,Lt,!1))},this.getSize=function(R){return R.set(Mt,Lt)},this.setSize=function(R,z,$=!0){if(et.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=R,Lt=z,e.width=Math.floor(R*mt),e.height=Math.floor(z*mt),$===!0&&(e.style.width=R+"px",e.style.height=z+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(Mt*mt,Lt*mt).floor()},this.setDrawingBufferSize=function(R,z,$){Mt=R,Lt=z,mt=$,e.width=Math.floor(R*$),e.height=Math.floor(z*$),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(v===Pn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(dt)},this.getViewport=function(R){return R.copy(zt)},this.setViewport=function(R,z,$,W){R.isVector4?zt.set(R.x,R.y,R.z,R.w):zt.set(R,z,$,W),xt.viewport(dt.copy(zt).multiplyScalar(xe()).round())},this.getScissor=function(R){return R.copy(Qt)},this.setScissor=function(R,z,$,W){R.isVector4?Qt.set(R.x,R.y,R.z,R.w):Qt.set(R,z,$,W),xt.scissor(ht.copy(Qt).multiplyScalar(xe()).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){xt.setScissorTest(fe=R)},this.setOpaqueSort=function(R){Bt=R},this.setTransparentSort=function(R){be=R},this.getClearColor=function(R){return R.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,$=!0){let W=0;if(R){let X=!1;if(Z!==null){let bt=Z.texture.format;X=m.has(bt)}if(X){let bt=Z.texture.type,Dt=g.has(bt),Et=J.getClearColor(),wt=J.getClearAlpha(),Vt=Et.r,Zt=Et.g,de=Et.b;Dt?(y[0]=Vt,y[1]=Zt,y[2]=de,y[3]=wt,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=Vt,M[1]=Zt,M[2]=de,M[3]=wt,B.clearBufferiv(B.COLOR,0,M))}else W|=B.COLOR_BUFFER_BIT}z&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",St,!1),I!==null&&I.dispose(),J.dispose(),yt.dispose(),Q.dispose(),Wt.dispose(),Gt.dispose(),L.dispose(),lt.dispose(),V.dispose(),ct.dispose(),at.dispose(),nt.dispose(),et.dispose(),et.removeEventListener("sessionstart",zi),et.removeEventListener("sessionend",Wr),Yn.stop()};function Ut(R){R.preventDefault(),Fh("WebGLRenderer: Context Lost."),C=!0}function Ct(){Fh("WebGLRenderer: Context Restored."),C=!1;let R=Ge.autoReset,z=N.enabled,$=N.autoUpdate,W=N.needsUpdate,X=N.type;ot(),Ge.autoReset=R,N.enabled=z,N.autoUpdate=$,N.needsUpdate=W,N.type=X}function St(R){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function rt(R){let z=R.target;z.removeEventListener("dispose",rt),Ft(z)}function Ft(R){Ht(R),Gt.remove(R)}function Ht(R){let z=Gt.get(R).programs;z!==void 0&&(z.forEach(function($){nt.releaseProgram($)}),(R.isShaderMaterial||R.isNodeMaterial)&&nt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,$,W,X,bt){z===null&&(z=re);let Dt=X.isMesh&&X.matrixWorld.determinantAffine()<0,Et=Ip(R,z,$,W,X);xt.setMaterial(W,Dt);let wt=$.index,Vt=1;if(W.wireframe===!0){if(wt=V.getWireframeAttribute($),wt===void 0)return;Vt=2}let Zt=$.drawRange,de=$.attributes.position,Ot=Zt.start*Vt,he=(Zt.start+Zt.count)*Vt;bt!==null&&(Ot=Math.max(Ot,bt.start*Vt),he=Math.min(he,(bt.start+bt.count)*Vt)),wt!==null?(Ot=Math.max(Ot,0),he=Math.min(he,wt.count)):de!=null&&(Ot=Math.max(Ot,0),he=Math.min(he,de.count));let Ze=he-Ot;if(Ze<0||Ze===1/0)return;ct.setup(X,W,Et,$,wt);let Ue,De=G;if(wt!==null&&(Ue=w.get(wt),De=Y,De.setIndex(Ue)),X.isMesh)W.wireframe===!0?(xt.setLineWidth(W.wireframeLinewidth*xe()),De.setMode(B.LINES)):De.setMode(B.TRIANGLES);else if(X.isLine){let yn=W.linewidth;yn===void 0&&(yn=1),xt.setLineWidth(yn*xe()),X.isLineSegments?De.setMode(B.LINES):X.isLineLoop?De.setMode(B.LINE_LOOP):De.setMode(B.LINE_STRIP)}else X.isPoints?De.setMode(B.POINTS):X.isSprite&&De.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(ae.get("WEBGL_multi_draw"))De.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let yn=X._multiDrawStarts,Nt=X._multiDrawCounts,An=X._multiDrawCount,Ee=wt?w.get(wt).bytesPerElement:1,Ts=Gt.get(W).currentProgram.getUniforms();for(let Mn=0;Mn<An;Mn++)Ts.setValue(B,"_gl_DrawID",Mn),De.render(yn[Mn]/Ee,Nt[Mn])}else if(X.isInstancedMesh)De.renderInstances(Ot,Ze,X.count);else if($.isInstancedBufferGeometry){let yn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nt=Math.min($.instanceCount,yn);De.renderInstances(Ot,Ze,Nt)}else De.render(Ot,Ze)};function Ye(R,z,$,W){U!==null&&R.isNodeMaterial&&U.setObject(W,R),ft===!0&&tt.setState(R,$,!1),R.transparent===!0&&R.side===ke&&R.forceSinglePass===!1?(R.side=xn,R.needsUpdate=!0,Zn(R,z,W),R.side=Ci,R.needsUpdate=!0,Zn(R,z,W),R.side=ke):Zn(R,z,W)}this.compile=function(R,z,$=null){$===null&&($=R),U!==null&&U.renderStart(R,z,$),b=Q.get($),b.init(z),S.push(b),$.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),R!==$&&R.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Rt=this.localClippingEnabled,ft=tt.init(this.clippingPlanes,Rt),ft===!0&&tt.setGlobalState(this.clippingPlanes,z),U!==null&&N.render(b.state.shadowsArray,$,z);let W=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let bt=X.material;if(bt)if(Array.isArray(bt))for(let Dt=0;Dt<bt.length;Dt++){let Et=bt[Dt];Ye(Et,$,z,X),W.add(Et)}else Ye(bt,$,z,X),W.add(bt)}),b=S.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(R,z,$=null){let W=this.compile(R,z,$);return new Promise(X=>{function bt(){if(W.forEach(function(Dt){let wt=Gt.get(Dt).currentProgram;(wt===void 0||wt.isReady())&&W.delete(Dt)}),W.size===0){X(R);return}setTimeout(bt,10)}ae.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let Un=null;function ss(R){Un&&Un(R)}function zi(){Yn.stop()}function Wr(){Yn.start()}let Yn=new xd;Yn.setAnimationLoop(ss),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(R){Un=R,et.setAnimationLoop(R),R===null?Yn.stop():Yn.start()},et.addEventListener("sessionstart",zi),et.addEventListener("sessionend",Wr),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;U!==null&&U.renderStart(R,z);let $=et.enabled===!0&&et.isPresenting===!0,W=I!==null&&(Z===null||$)&&I.begin(T,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(z),z=et.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,z,Z),b=Q.get(R,S.length),b.init(z),b.state.textureUnits=Wt.getTextureUnits(),S.push(b),gt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?vt.setFromArrayCamera(z):st.setFromProjectionMatrix(gt,Jn,z.reversedDepth),Rt=this.localClippingEnabled,ft=tt.init(this.clippingPlanes,Rt),E=yt.get(R,x.length),E.init(),x.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Dt=T.xr.getDepthSensingMesh();Dt!==null&&bs(Dt,z,-1/0,T.sortObjects)}bs(R,z,0,T.sortObjects),E.finish(),U!==null&&U.updateLights(b.state.lightsArray),T.sortObjects===!0&&E.sort(Bt,be),le=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,le&&J.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),ft===!0&&tt.beginShadows();let X=b.state.shadowsArray;if(N.render(X,R,z),ft===!0&&tt.endShadows(),(W&&I.hasRenderPass())===!1){let Dt=E.opaque,Et=E.transmissive;if(b.setupLights(),z.isArrayCamera){let wt=z.cameras;if(Et.length>0)for(let Vt=0,Zt=wt.length;Vt<Zt;Vt++){let de=wt[Vt];Qs(Dt,Et,R,de)}le&&J.render(R);for(let Vt=0,Zt=wt.length;Vt<Zt;Vt++){let de=wt[Vt];ja(E,R,de,de.viewport)}}else Et.length>0&&Qs(Dt,Et,R,z),le&&J.render(R),ja(E,R,z)}Z!==null&&H===0&&(Wt.updateMultisampleRenderTarget(Z),Wt.updateRenderTargetMipmap(Z)),W&&I.end(T),R.isScene===!0&&R.onAfterRender(T,R,z),ct.resetDefaultState(),q=-1,it=null,S.pop(),S.length>0?(b=S[S.length-1],Wt.setTextureUnits(b.state.textureUnits),ft===!0&&tt.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,U!==null&&U.renderEnd()};function bs(R,z,$,W){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Dt=z.isArrayCamera?vt:st;if(!R.frustumCulled||R.intersectsFrustum(Dt)){W&&It.setFromMatrixPosition(R.matrixWorld).applyMatrix4(gt);let Et=lt.update(R),wt=R.material;wt.visible&&E.push(R,Et,wt,$,It.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Dt=z.isArrayCamera?vt:st;if(!R.frustumCulled||R.intersectsFrustum(Dt)){let Et=lt.update(R),wt=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),It.copy(R.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),It.copy(Et.boundingSphere.center)),It.applyMatrix4(R.matrixWorld).applyMatrix4(gt)),Array.isArray(wt)){let Vt=Et.groups;for(let Zt=0,de=Vt.length;Zt<de;Zt++){let Ot=Vt[Zt],he=wt[Ot.materialIndex];he&&he.visible&&E.push(R,Et,he,$,It.z,Ot,z)}}else wt.visible&&E.push(R,Et,wt,$,It.z,null,z)}}}let bt=R.children;for(let Dt=0,Et=bt.length;Dt<Et;Dt++)bs(bt[Dt],z,$,W)}function ja(R,z,$,W){let{opaque:X,transmissive:bt,transparent:Dt}=R;b.setupLightsView($),ft===!0&&tt.setGlobalState(T.clippingPlanes,$),W&&xt.viewport(dt.copy(W)),X.length>0&&Es(X,z,$),bt.length>0&&Es(bt,z,$),Dt.length>0&&Es(Dt,z,$),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function Qs(R,z,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Ot=ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new Je(1,1,{generateMipmaps:!0,type:Ot?sn:Pn,minFilter:xi,samples:Math.max(4,Pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let bt=b.state.transmissionRenderTarget[W.id],Dt=W.viewport||dt;bt.setSize(Dt.z*T.transmissionResolutionScale,Dt.w*T.transmissionResolutionScale);let Et=T.getRenderTarget(),wt=T.getActiveCubeFace(),Vt=T.getActiveMipmapLevel();T.setRenderTarget(bt),T.getClearColor(j),ut=T.getClearAlpha(),ut<1&&T.setClearColor(16777215,.5),T.clear(),le&&J.render($);let Zt=T.toneMapping;T.toneMapping=ti;let de=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),ft===!0&&tt.setGlobalState(T.clippingPlanes,W),Es(R,$,W),Wt.updateMultisampleRenderTarget(bt),Wt.updateRenderTargetMipmap(bt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let he=0,Ze=z.length;he<Ze;he++){let Ue=z[he],{object:De,geometry:yn,material:Nt,group:An}=Ue;if(Nt.side===ke&&De.layers.test(W.layers)){let Ee=Nt.side;Nt.side=xn,Nt.needsUpdate=!0,Ne(De,$,W,yn,Nt,An),Nt.side=Ee,Nt.needsUpdate=!0,Ot=!0}}Ot===!0&&(Wt.updateMultisampleRenderTarget(bt),Wt.updateRenderTargetMipmap(bt))}T.setRenderTarget(Et,wt,Vt),T.setClearColor(j,ut),de!==void 0&&(W.viewport=de),T.toneMapping=Zt}function Es(R,z,$){let W=z.isScene===!0?z.overrideMaterial:null;for(let X=0,bt=R.length;X<bt;X++){let Dt=R[X],{object:Et,geometry:wt,group:Vt}=Dt,Zt=Dt.material;Zt.allowOverride===!0&&W!==null&&(Zt=W),Et.layers.test($.layers)&&Ne(Et,z,$,wt,Zt,Vt)}}function Ne(R,z,$,W,X,bt){U!==null&&X.isNodeMaterial&&U.setObject(R,X),R.onBeforeRender(T,z,$,W,X,bt),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(T,z,$,W,R,bt),X.transparent===!0&&X.side===ke&&X.forceSinglePass===!1?(X.side=xn,X.needsUpdate=!0,T.renderBufferDirect($,z,W,X,R,bt),X.side=Ci,X.needsUpdate=!0,T.renderBufferDirect($,z,W,X,R,bt),X.side=ke):T.renderBufferDirect($,z,W,X,R,bt),R.onAfterRender(T,z,$,W,X,bt)}function cn(R){let z=0;for(let $ of R)$.texture!==null&&z++;return z}function Zn(R,z,$){z.isScene!==!0&&(z=re);let W=Gt.get(R),X=b.state.lights,bt=b.state.shadowsArray,Dt=X.state.version,Et=nt.getParameters(R,X.state,bt,z,$,b.state.lightProbeGridArray),wt=nt.getProgramCacheKey(Et),Vt=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Zt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=L.get(R.envMap||W.environment,Zt),W.envMapRotation=W.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Vt===void 0&&(R.addEventListener("dispose",rt),Vt=new Map,W.programs=Vt,W.programVariants=new Map);let de=Vt.get(wt);if(de!==void 0){if(W.currentProgram===de&&W.lightsStateVersion===Dt)return bu(R,Et),de}else Et.uniforms=nt.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,$,Et),R.onBeforeCompile(Et,T),de=nt.acquireProgram(Et,wt),Vt.set(wt,de),W.uniforms=Et.uniforms;let Ot=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ot.clippingPlanes=tt.uniform),bu(R,Et),W.needsLights=Lp(R),W.lightsStateVersion=Dt,W.needsLights&&(Ot.ambientLightColor.value=X.state.ambient,Ot.sunLights.value=X.state.sun,Ot.sunLightShadows.value=X.state.sunShadow,Ot.directionalLights.value=X.state.directional,Ot.directionalLightShadows.value=X.state.directionalShadow,Ot.spotLights.value=X.state.spot,Ot.spotLightShadows.value=X.state.spotShadow,Ot.rectAreaLights.value=X.state.rectArea,Ot.ltc_1.value=X.state.rectAreaLTC1,Ot.ltc_2.value=X.state.rectAreaLTC2,Ot.pointLights.value=X.state.point,Ot.pointLightShadows.value=X.state.pointShadow,Ot.hemisphereLights.value=X.state.hemi,Ot.sunShadowMatrix.value=X.state.sunShadowMatrix,Ot.sunShadowCascade.value=X.state.sunShadowCascade,Ot.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ot.spotLightMatrix.value=X.state.spotLightMatrix,Ot.spotLightMap.value=X.state.spotLightMap,Ot.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=cn(b.state.lightProbeGridArray),W.currentProgram=de,W.uniformsList=null,de}function Cp(R,z,$,W,X){let bt=Gt.get(R),Dt=bt.currentProgram.id+","+W+","+X,Et=bt.programVariants.get(Dt);return Et===void 0?(Et=Zn(R,z,$),bt.programVariants.set(Dt,Et)):(bt.currentProgram=Et,bt.uniformsList=null,bt.outputColorSpace=W,bt.toneMapping=X),Et}function Su(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=Cr.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function bu(R,z){let $=Gt.get(R);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Ip(R,z,$,W,X){z.isScene!==!0&&(z=re),Wt.resetTextureUnits();let bt=z.fog,Dt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,Et=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:pe.workingColorSpace,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Vt=L.get(W.envMap||Dt,wt),Zt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,de=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,Ze=!!$.morphAttributes.color,Ue=ti;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ue=T.toneMapping);let De=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yn=De!==void 0?De.length:0,Nt=Gt.get(W),An=b.state.lights;if(ft===!0&&(Rt===!0||R!==it)){let Be=R===it&&W.id===q;tt.setState(W,R,Be)}let Ee=!1,Ts=!1;W.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==An.state.version||X.isBatchedMesh&&Nt.batching===!1||!X.isBatchedMesh&&Nt.batching===!0||X.isBatchedMesh&&Nt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Nt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Nt.instancing===!1||!X.isInstancedMesh&&Nt.instancing===!0||X.isSkinnedMesh&&Nt.skinning===!1||!X.isSkinnedMesh&&Nt.skinning===!0||X.isInstancedMesh&&Nt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Nt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Nt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Nt.instancingMorph===!1&&X.morphTexture!==null||Nt.envMap!==Vt||W.fog===!0&&Nt.fog!==bt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==tt.numPlanes||Nt.numIntersection!==tt.numIntersection)||Nt.vertexAlphas!==Zt||Nt.vertexTangents!==de||Nt.morphTargets!==Ot||Nt.morphNormals!==he||Nt.morphColors!==Ze||Nt.morphTargetsCount!==yn||Nt.numLightProbeGrids!==cn(b.state.lightProbeGridArray)?Ee=!0:(Nt.outputColorSpace!==Et||Nt.toneMapping!==Ue)&&(Ts=!0):(Ee=!0,Nt.__version=W.version);let Mn=Nt.currentProgram;(Ee===!0||Ts===!0)&&(Mn=Ts===!0?Cp(W,z,X,Et,Ue):Zn(W,z,X),U&&W.isNodeMaterial&&U.onUpdateProgram(W,Mn,Nt));let Qa=!1,rs=!1,ws=!1,ve=Mn.getUniforms(),hn=Nt.uniforms;if(xt.useProgram(Mn.program)&&(Qa=!0,rs=!0,ws=!0),W.id!==q&&(q=W.id,rs=!0),Qa||it!==R){xt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ve.setValue(B,"projectionMatrix",R.projectionMatrix),ve.setValue(B,"viewMatrix",R.matrixWorldInverse);let en=ve.map.cameraPosition;en!==void 0&&en.setValue(B,At.setFromMatrixPosition(R.matrixWorld)),Pe.logarithmicDepthBuffer&&ve.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ve.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),it!==R&&(it=R,rs=!0,ws=!0)}if(Nt.needsLights&&(An.state.sunShadowMap.length>0&&ve.setValue(B,"sunShadowMap",An.state.sunShadowMap,Wt),An.state.directionalShadowMap.length>0&&ve.setValue(B,"directionalShadowMap",An.state.directionalShadowMap,Wt),An.state.spotShadowMap.length>0&&ve.setValue(B,"spotShadowMap",An.state.spotShadowMap,Wt),An.state.pointShadowMap.length>0&&ve.setValue(B,"pointShadowMap",An.state.pointShadowMap,Wt)),X.isSkinnedMesh){ve.setOptional(B,X,"bindMatrix"),ve.setOptional(B,X,"bindMatrixInverse");let Be=X.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ve.setValue(B,"boneTexture",Be.boneTexture,Wt))}X.isBatchedMesh&&(ve.setOptional(B,X,"batchingTexture"),ve.setValue(B,"batchingTexture",X._matricesTexture,Wt),ve.setOptional(B,X,"batchingIdTexture"),ve.setValue(B,"batchingIdTexture",X._indirectTexture,Wt),ve.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&ve.setValue(B,"batchingColorTexture",X._colorsTexture,Wt));let oi=$.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&P.update(X,$,Mn),(rs||Nt.receiveShadow!==X.receiveShadow)&&(Nt.receiveShadow=X.receiveShadow,ve.setValue(B,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(hn.envMapIntensity.value=z.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=zv()),rs){if(ve.setValue(B,"toneMappingExposure",T.toneMappingExposure),Nt.needsLights&&Pp(hn,ws),bt&&W.fog===!0&&_t.refreshFogUniforms(hn,bt),_t.refreshMaterialUniforms(hn,W,mt,Lt,b.state.transmissionRenderTarget[R.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Be=_,en=0;for(let yi of b.state.lightProbeGridArray)yi.texture!==null&&(Be.textures[en]=yi.texture,Be.min[en]=yi.boundingBox.min,Be.max[en]=yi.boundingBox.max,Be.resolution[en]=yi.resolution,Be.intensity[en]=yi.intensity,en++);for(let yi in Be)Be[yi].length=en;hn.probesSH.value=Be.textures,hn.probesMin.value=Be.min,hn.probesMax.value=Be.max,hn.probesResolution.value=Be.resolution,hn.probesIntensity.value=Be.intensity}Cr.upload(B,Su(Nt),hn,Wt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Cr.upload(B,Su(Nt),hn,Wt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ve.setValue(B,"center",X.center),ve.setValue(B,"modelViewMatrix",X.modelViewMatrix),ve.setValue(B,"normalMatrix",X.normalMatrix),ve.setValue(B,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Be=W.uniformsGroups;for(let en=0,yi=Be.length;en<yi;en++){let Tu=Be[en];at.update(Tu,Mn),at.bind(Tu,Mn)}}return Mn}function Pp(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Lp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,z,$){let W=Gt.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Gt.get(R.texture).__webglTexture=z,Gt.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let $=Gt.get(R);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,$=0){Z=R,k=z,H=$;let W=null,X=!1,bt=!1;if(R){let Et=Gt.get(R);if(Et.__useDefaultFramebuffer!==void 0){xt.bindFramebuffer(B.FRAMEBUFFER,Et.__webglFramebuffer),dt.copy(R.viewport),ht.copy(R.scissor),kt=R.scissorTest,xt.viewport(dt),xt.scissor(ht),xt.setScissorTest(kt),q=-1;return}else if(Et.__webglFramebuffer===void 0)Wt.setupRenderTarget(R);else if(Et.__hasExternalTextures)Wt.rebindTextures(R,Gt.get(R.texture).__webglTexture,Gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Zt=R.depthTexture;if(Et.__boundDepthTexture!==Zt){if(Zt!==null&&Gt.has(Zt)&&(R.width!==Zt.image.width||R.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(R)}}let wt=R.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(bt=!0);let Vt=Gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Vt[z])?W=Vt[z][$]:W=Vt[z],X=!0):R.samples>0&&Wt.useMultisampledRTT(R)===!1?W=Gt.get(R).__webglMultisampledFramebuffer:Array.isArray(Vt)?W=Vt[$]:W=Vt,dt.copy(R.viewport),ht.copy(R.scissor),kt=R.scissorTest}else dt.copy(zt).multiplyScalar(mt).round(),ht.copy(Qt).multiplyScalar(mt).round(),kt=fe;if($!==0&&(W=A),xt.bindFramebuffer(B.FRAMEBUFFER,W)&&xt.drawBuffers(R,W),xt.viewport(dt),xt.scissor(ht),xt.setScissorTest(kt),X){let Et=Gt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,Et.__webglTexture,$)}else if(bt){let Et=z;for(let wt=0;wt<R.textures.length;wt++){let Vt=Gt.get(R.textures[wt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+wt,Vt.__webglTexture,$,Et)}}else if(R!==null&&$!==0){let Et=Gt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Et.__webglTexture,$)}q=-1};function Eu(R){let z=Gt.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Pe.textureFormatReadable(R.format),z.__typeReadable=Pe.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,$,W,X,bt,Dt,Et=0){if(!(R&&R.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(wt=wt[Dt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Vt=xt.getBoundFramebuffer(B.READ_FRAMEBUFFER);xt.bindFramebuffer(B.READ_FRAMEBUFFER,wt);try{let Zt=R.textures[Et],de=Zt.format,Ot=Zt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Et);let he=Eu(Zt);if(he.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-W&&$>=0&&$<=R.height-X&&B.readPixels(z,$,W,X,K.convert(de),K.convert(Ot),bt)}finally{xt.bindFramebuffer(B.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,z,$,W,X,bt,Dt,Et=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(wt=wt[Dt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(z>=0&&z<=R.width-W&&$>=0&&$<=R.height-X){let Vt=xt.getBoundFramebuffer(B.READ_FRAMEBUFFER);xt.bindFramebuffer(B.READ_FRAMEBUFFER,wt);let Zt=R.textures[Et],de=Zt.format,Ot=Zt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Et);let he=Eu(Zt);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.bufferData(B.PIXEL_PACK_BUFFER,bt.byteLength,B.STREAM_READ),B.readPixels(z,$,W,X,K.convert(de),K.convert(Ot),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),xt.bindFramebuffer(B.READ_FRAMEBUFFER,Vt);let Ue=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await kf(B,Ue,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Ze),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,bt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Ze),B.deleteSync(Ue),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,$=0){let W=Math.pow(2,-$),X=Math.floor(R.image.width*W),bt=Math.floor(R.image.height*W),Dt=z!==null?z.x:0,Et=z!==null?z.y:0;Wt.setTexture2D(R,0),xt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Dt,Et,X,bt),xt.unbindTexture()},this.copyTextureToTexture=function(R,z,$=null,W=null,X=0,bt=0){let Dt,Et,wt,Vt,Zt,de,Ot,he,Ze,Ue=R.isCompressedTexture?R.mipmaps[bt]:R.image;if($!==null)Dt=$.max.x-$.min.x,Et=$.max.y-$.min.y,wt=$.isBox3?$.max.z-$.min.z:1,Vt=$.min.x,Zt=$.min.y,de=$.isBox3?$.min.z:0;else{let ve=Math.pow(2,-X);Dt=Math.floor(R.width*ve),Et=Math.floor(R.height*ve),R.isDataArrayTexture?wt=Ue.depth:R.isData3DTexture?wt=Math.floor(Ue.depth*ve):wt=1,Vt=0,Zt=0,de=0}W!==null?(Ot=W.x,he=W.y,Ze=W.z):(Ot=0,he=0,Ze=0);let De=K.convert(z.format),yn=K.convert(z.type),Nt;z.isData3DTexture?(Wt.setTexture3D(z,0),Nt=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Wt.setTexture2DArray(z,0),Nt=B.TEXTURE_2D_ARRAY):(Wt.setTexture2D(z,0),Nt=B.TEXTURE_2D),xt.activeTexture(B.TEXTURE0),xt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),xt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),xt.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let An=xt.getParameter(B.UNPACK_ROW_LENGTH),Ee=xt.getParameter(B.UNPACK_IMAGE_HEIGHT),Ts=xt.getParameter(B.UNPACK_SKIP_PIXELS),Mn=xt.getParameter(B.UNPACK_SKIP_ROWS),Qa=xt.getParameter(B.UNPACK_SKIP_IMAGES);xt.pixelStorei(B.UNPACK_ROW_LENGTH,Ue.width),xt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ue.height),xt.pixelStorei(B.UNPACK_SKIP_PIXELS,Vt),xt.pixelStorei(B.UNPACK_SKIP_ROWS,Zt),xt.pixelStorei(B.UNPACK_SKIP_IMAGES,de);let rs=R.isDataArrayTexture||R.isData3DTexture,ws=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let ve=Gt.get(R),hn=Gt.get(z),oi=Gt.get(ve.__renderTarget),Be=Gt.get(hn.__renderTarget);xt.bindFramebuffer(B.READ_FRAMEBUFFER,oi.__webglFramebuffer),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let en=0;en<wt;en++)rs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(R).__webglTexture,X,de+en),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.get(z).__webglTexture,bt,Ze+en)),B.blitFramebuffer(Vt,Zt,Vt+Dt,Zt+Et,Ot,he,Ot+Dt,he+Et,B.DEPTH_BUFFER_BIT,B.NEAREST);xt.bindFramebuffer(B.READ_FRAMEBUFFER,null),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||Gt.has(R)){let ve=Gt.get(R),hn=Gt.get(z);xt.bindFramebuffer(B.READ_FRAMEBUFFER,D),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,F);for(let oi=0;oi<wt;oi++)rs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.__webglTexture,X,de+oi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,X),ws?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,hn.__webglTexture,bt,Ze+oi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,hn.__webglTexture,bt),X!==0?B.blitFramebuffer(Vt,Zt,Vt+Dt,Zt+Et,Ot,he,Ot+Dt,he+Et,B.COLOR_BUFFER_BIT,B.NEAREST):ws?B.copyTexSubImage3D(Nt,bt,Ot,he,Ze+oi,Vt,Zt,Dt,Et):B.copyTexSubImage2D(Nt,bt,Ot,he,Vt,Zt,Dt,Et);xt.bindFramebuffer(B.READ_FRAMEBUFFER,null),xt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ws?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(Nt,bt,Ot,he,Ze,Dt,Et,wt,De,yn,Ue.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Nt,bt,Ot,he,Ze,Ue.width,Ue.height,wt,De,Ue.data):B.texSubImage3D(Nt,bt,Ot,he,Ze,Dt,Et,wt,De,yn,Ue):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,bt,Ot,he,Dt,Et,De,yn,Ue.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,bt,Ot,he,Ue.width,Ue.height,De,Ue.data):B.texSubImage2D(B.TEXTURE_2D,bt,Ot,he,Dt,Et,De,yn,Ue);xt.pixelStorei(B.UNPACK_ROW_LENGTH,An),xt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ee),xt.pixelStorei(B.UNPACK_SKIP_PIXELS,Ts),xt.pixelStorei(B.UNPACK_SKIP_ROWS,Mn),xt.pixelStorei(B.UNPACK_SKIP_IMAGES,Qa),bt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(Nt),xt.unbindTexture()},this.initRenderTarget=function(R){Gt.get(R).__webglFramebuffer===void 0&&Wt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Wt.setTextureCube(R,0):R.isData3DTexture?Wt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Wt.setTexture2DArray(R,0):Wt.setTexture2D(R,0),xt.unbindTexture()},this.resetState=function(){k=0,H=0,Z=null,xt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};function Pd(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let p=0;p<d.count;++p)f.push(d.getX(p)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Rd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][u]);let p=Rd(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Rd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?tn:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ce(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let p=0;p<e;p++){let v=h.getComponent(u,p);o.setComponent(u+f,p,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Ld=new Float64Array(1),Cd=new Int32Array(Ld.buffer);function Dd(i,t=1e-4){t=Math.max(t,Number.EPSILON);let e=i.getIndex(),n=Object.values(i.attributes),s=0;for(let b of n)s+=b.itemSize;let r=n.length>0?n[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,h=new Float64Array(r*s),f=0;for(let b of n){let x=b.itemSize;for(let S=0;S<r;S++)for(let I=0;I<x;I++){let T=Math.trunc(b.getComponent(S,I)*l+c)+0;h[S*s+f+I]=T===T?T:.5}f+=x}let u=1;for(;u<r*2;)u<<=1;let d=u-1,p=new Uint32Array(u).fill(4294967295),v=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),g=new Uint32Array(a),y=0;for(let b=0;b<a;b++){let x=e?e.getX(b):b,S=v[x];if(S===4294967295){let I=x*s,T=-2128831035;for(let U=0;U<s;U++)Ld[0]=h[I+U],T^=Cd[0]^Cd[1],T=Math.imul(T,2654435761),T^=T>>>16;T=Math.imul(T,2246822507),T^=T>>>13,T=Math.imul(T,3266489909),T^=T>>>16;let C=T&d;for(;;){let U=p[C];if(U===4294967295){m[y]=x,S=y++,p[C]=x;break}let A=U*s,D=!0;for(let F=0;F<s;F++)if(h[A+F]!==h[I+F]){D=!1;break}if(D){S=v[U];break}C=C+1&d}v[x]=S}g[b]=S}let M=m.subarray(0,y),_=new Map,E=i.clone();for(let b in i.attributes)E.setAttribute(b,Id(i.attributes[b],M,_));for(let b in i.morphAttributes)E.morphAttributes[b]=i.morphAttributes[b].map(x=>Id(x,M,_));return E.setIndex(y>65535?new Us(g.buffer,1):new Ns(g,1)),E}function Id(i,t,e=new Map){let n=i.isInterleavedBufferAttribute,s=n?i.data:i,r=n?s.stride:i.itemSize,a=n?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=s.array[t[c]*r+h];a=n?new s.constructor(l,r,s.meshPerAttribute):new i.constructor(l,i.itemSize,i.normalized,i.meshPerAttribute),a.setUsage(s.usage),n&&e.set(s,a)}let o=n?new i.constructor(a,i.itemSize,i.offset,i.normalized):a;return o.name=i.name,n||(o.gpuType=i.gpuType),o}var ge=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Vn=(i,t,e)=>i+(t-i)*e,qe=(i,t,e)=>(e=ge((e-i)/(t-i)),e*e*(3-2*e)),Ba=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Te=i=>new Kt(i);function za(i){let t=i.length,e=[],n=[];for(let s=0;s<t-1;s++)e.push((i[s+1][1]-i[s][1])/(i[s+1][0]-i[s][0]));for(let s=0;s<t;s++)n.push(s==0?e[0]:s==t-1?e[t-2]:e[s-1]*e[s]<=0?0:2*e[s-1]*e[s]/(e[s-1]+e[s]));return s=>{if(s<=i[0][0])return i[0][1]+n[0]*(s-i[0][0]);if(s>=i[t-1][0])return i[t-1][1]+n[t-1]*(s-i[t-1][0]);let r=0;for(;s>i[r+1][0];)r++;let a=i[r+1][0]-i[r][0],o=(s-i[r][0])/a,l=o*o,c=l*o;return(2*c-3*l+1)*i[r][1]+(c-2*l+o)*a*n[r]+(-2*c+3*l)*i[r+1][1]+(c-l)*a*n[r+1]}}var Ie=class{constructor(){this.g=[]}add(t,e,n=[0,0,0],s=[0,0,0],r=[1,1,1],a){let o=t.index?t.toNonIndexed():t.clone();for(let d in o.attributes)["position","normal"].includes(d)||o.deleteAttribute(d);let l=new te().compose(new O(...n),new In().setFromEuler(new Cn(...s,"YXZ")),new O(...r.length?r:[r,r,r])),c=o.attributes.position.count,h=new Float32Array(c*3),f=Te(e),u=o.attributes.position;for(let d=0;d<c;d++){let p=f;a&&(p=a(u.getX(d),u.getY(d),u.getZ(d),f,d)),h[d*3]=p.r,h[d*3+1]=p.g,h[d*3+2]=p.b}return o.setAttribute("color",new Ce(h,3)),o.applyMatrix4(l),this.g.push(o),this}geo(){return Pd(this.g)}mesh(t={}){let e=new Jt(this.geo(),new ye({vertexColors:!0,roughness:.7,...t}));return e.castShadow=e.receiveShadow=!0,e}},Xt=(i,t,e)=>new ds(i,t,e),we=(i,t,e,n=12,s=!1)=>new zn(i,t,e,n,1,s),$e=(i,t=16,e=10)=>new qi(i,t,e);function Ki(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new fs(n);return s.colorSpace=pn,s.anisotropy=8,s}function Nd(i=512){let t=Ba(7),e=(u,d)=>{let p=new Float32Array(i*i),v=.5,m=u;for(let M=0;M<d;M++){let _=new Float32Array(m*m).map(()=>t());for(let E=0;E<i;E++)for(let b=0;b<i;b++){let x=b/i*m,S=E/i*m,I=x|0,T=S|0,C=x-I,U=S-T,A=C*C*(3-2*C),D=U*U*(3-2*U),F=(k,H)=>_[k%m+m*(H%m)];p[E*i+b]+=v*((F(I,T)*(1-A)+F(I+1,T)*A)*(1-D)+(F(I,T+1)*(1-A)+F(I+1,T+1)*A)*D)}v*=.5,m*=2}let g=1e9,y=-1e9;for(let M of p)g=Math.min(g,M),y=Math.max(y,M);return p.map(M=>(M-g)/(y-g))},n=e(4,6),s=e(8,6),r=e(6,6),a=14,o=[];for(let u=0;u<a*a;u++)o.push([t(),t()]);let l=new Float32Array(i*i);for(let u=0;u<i;u++)for(let d=0;d<i;d++){let p=d/i*a,v=u/i*a,m=p|0,g=v|0,y=9,M=9;for(let _=-1;_<2;_++)for(let E=-1;E<2;E++){let b=(m+_+a)%a,x=(g+E+a)%a,S=o[b+a*x],I=m+_+S[0]-p,T=g+E+S[1]-v,C=Math.sqrt(I*I+T*T);C<y?(M=y,y=C):C<M&&(M=C)}l[u*i+d]=ge(1-(M-y)*2.2)}let c=new Uint8Array(i*i*4);for(let u=0;u<i*i;u++)c[u*4]=n[u]*255,c[u*4+1]=s[u]*255,c[u*4+2]=l[u]*255,c[u*4+3]=r[u]*255;let h=new Uint8Array(i*i*4);for(let u=0;u<i;u++)for(let d=0;d<i;d++){let p=(m,g)=>r[(g+i)%i*i+(m+i)%i]*.6+n[(g+i)%i*i+(m+i)%i]*.4,v=(u*i+d)*4;h[v]=ge(.5+(p(d+1,u)-p(d-1,u))*9)*255,h[v+1]=ge(.5+(p(d,u+1)-p(d,u-1))*9)*255,h[v+2]=255,h[v+3]=255}let f=u=>{let d=new jn(u,i,i,un);return d.wrapS=d.wrapT=hs,d.minFilter=xi,d.magFilter=mn,d.generateMipmaps=!0,d.anisotropy=8,d.needsUpdate=!0,d};return{noise:f(c),normal:f(h)}}var Ae=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),fn=(i,t,e)=>i+(t-i)*e,ni=(i,t,e)=>(e=Ae((e-i)/(t-i)),e*e*(3-2*e)),tu=[[.35,-.94,22,.15],[-.42,-.91,13,.1],[.8,-.6,8,.055],[-.75,-.66,5,.035],[.95,.3,3.1,.02]].map(([i,t,e,n])=>{let s=2*Math.PI/e,r=Math.hypot(i,t);return[i/r*s,t/r*s,n,Math.sqrt(9.8*s)]}),kv=i=>.12+.88*ni(-1,16,i)+.55*ni(40,72,i);function Wn(i,t,e){let n=0;for(let s of tu)n+=s[2]*Math.sin(s[0]*i+s[1]*t-s[3]*e);return n*kv(t)}var ee=372,Ve=2.7,ii=17.25,Dr=[10.5,15,19.5,24],ei=10.5,Ni=[{x0:141,x1:150,h:3,zs:[15,19.5],w:2.25},{x0:268,x1:279,h:4,zs:[15,19.5],w:2.25},{x0:247,x1:235,h:4.2,zs:[72],w:3.4}];for(let i of Ni)i.D=Math.sign(i.x1-i.x0),i.L=Math.abs(i.x1-i.x0),i.cz=i.zs.reduce((t,e)=>t+e)/i.zs.length,i.H=(Math.max(...i.zs)-Math.min(...i.zs))/2+i.w;var Ud=[[372,17.25],[400,17.25],[424,24],[434,43],[424,62],[402,70],[370,72],[335,79],[298,69],[268,72],[236,72],[196,72],[158,63],[120,78],[86,74],[59,66],[47,45],[57,25],[82,17.25],[110,17.25],[150,17.25],[200,17.25],[250,17.25],[300,17.25],[340,17.25]],_n=(()=>{let i=Ud.length,t=[];for(let f=0;f<i;f++){let u=[-1,0,1,2].map(p=>Ud[(f+p+i)%i]),d=[0];for(let p=0;p<3;p++)d.push(d[p]+Math.sqrt(Math.hypot(u[p+1][0]-u[p][0],u[p+1][1]-u[p][1])));for(let p=0;p<60;p++){let v=fn(d[1],d[2],p/60),m=(b,x,S,I)=>[0,1].map(T=>b[T]*(I-v)/(I-S)+x[T]*(v-S)/(I-S)),g=m(u[0],u[1],d[0],d[1]),y=m(u[1],u[2],d[1],d[2]),M=m(u[2],u[3],d[2],d[3]),_=m(g,y,d[0],d[2]),E=m(y,M,d[1],d[3]);t.push(m(_,E,d[1],d[2]))}}let e=0,n=[0];for(let f=0;f<t.length;f++){let u=t[f],d=t[(f+1)%t.length];e+=Math.hypot(d[0]-u[0],d[1]-u[1]),n.push(e)}let s=Math.round(e),r=new Float32Array(s),a=new Float32Array(s),o=new Float32Array(s),l=new Float32Array(s),c=new Float32Array(s),h=0;for(let f=0;f<s;f++){let u=f*e/s;for(;n[h+1]<u;)h++;let d=(u-n[h])/(n[h+1]-n[h]),p=t[h],v=t[(h+1)%t.length];r[f]=fn(p[0],v[0],d),a[f]=fn(p[1],v[1],d)}for(let f=0;f<s;f++){let u=(f+s-1)%s,d=(f+1)%s,p=Math.hypot(r[d]-r[u],a[d]-a[u]);o[f]=(r[d]-r[u])/p,l[f]=(a[d]-a[u])/p}for(let f=0;f<s;f++){let u=(f+s-4)%s,d=(f+4)%s;c[f]=(o[u]*l[d]-l[u]*o[d])/8}return{N:s,len:e,step:e/s,x:r,z:a,tx:o,tz:l,k:c}})(),vn=_n.len;function dn(i){if(i<-ee+110)return{x:ee+i,z:ii,tx:1,tz:0,k:0};let t=_n.N,e=i/_n.step;e=(e%t+t)%t;let n=e|0,s=(n+1)%t,r=e-n;return{x:fn(_n.x[n],_n.x[s],r),z:fn(_n.z[n],_n.z[s],r),tx:_n.tx[n],tz:_n.tz[n],k:_n.k[n]}}var lc=1.8,Fd=(i,t)=>{for(let e of Ni){let n=(i-e.x0)/(e.x1-e.x0);if(!(n<=-lc/e.L||n>1)){for(let s of e.zs)if(Math.abs(t-s)<=e.w)return n<0?n*e.L*.4:e.h*Math.pow(n,1.6)}}return-9},Od=(i,t,e)=>{let n=-9;for(let s of Ni){let r=(i-s.x0)*s.D;r>-e&&r<s.L+e&&Math.abs(t-s.cz)<s.H+e&&(n=Math.max(n,s.h*Math.pow(Ae((r+e)/s.L),1.6)))}return n},eu=i=>i<0?Ve:i<12?Ve*(1-ni(0,12.5,i))-.02:-9,Bd=(()=>{let i=dn(214),t=[];for(let e of[-ei,ei])t.push([ee,ii+e,1.8],[i.x-i.tz*e,i.z+i.tx*e,1.7]);return t})(),cc=(()=>{let i=[];for(let t=-ee+22;t<vn-ee+100;t+=11){let e=dn(t);if(t>0&&t>vn-ee+88)break;let n=Math.abs(e.k)>.02;for(let s of[-1,1]){let r=e.x-e.tz*s*ei,a=e.z+e.tx*s*ei;if(i.some(l=>Math.hypot(l[0]-r,l[1]-a)<6))continue;t<-ee+80&&s<0;let o=0;for(let l=0;l<_n.N;l+=3)Math.hypot(_n.x[l]-r,_n.z[l]-a)<ei-1.2&&(o=1);o||i.push([r,a,0])}}for(let[t,e]of[[60,17.2],[82,15],[104,19.5],[205,17.2],[228,14],[250,20.5],[352,79],[318,71],[176,72],[140,66],[104,79]])i.push([t,e,1]);return i})(),zd=(()=>{let i=[],t=(e,n,s=3,r=5)=>{for(let a=0;a<s;a++){let o=dn(e+a*r);i.push([o.x-o.tz*n,o.z+o.tx*n])}};return t(-ee+118,-5.5),t(-ee+118,7),t(-ee+222,5.5),t(-ee+262,-6),t(-ee+338,0),t(28,-3),t(72,4),t(112,-4.5),t(152,4.5),t(268,-5),t(312,4),t(352,-4),t(396,4),t(440,3),i})(),hc=[[-ee+182,-3.5],[-ee+326,3.5],[98,-3],[242,3],[506,-3]].map(([i,t])=>{let e=dn(i);return[e.x-e.tz*t,e.z+e.tx*t,Math.atan2(e.tz,e.tx)]});var Hv=2.3,fc=1.85,ys=3,xS=(ys-1)*vn,Gv=23.5,uc=9.8,Xn={B:{n:"BACKFLIP",d:.92,p:100},F:{n:"FRONT FLIP",d:.92,p:110},L:{n:"BARREL ROLL",d:.78,p:80},R:{n:"BARREL ROLL",d:.78,p:80},S:{n:"SUPERMAN",d:.95,p:130}},Ha=[{n:"Easy",v:.8,trick:.3,rub:.1},{n:"Medium",v:.885,trick:.6,rub:.08},{n:"Hard",v:.945,trick:.9,rub:.05}],ka=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i};function Vv(i){let t=i|0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var dc=class{constructor({player:t=0,level:e=1,seed:n=1,order:s=null,auto:r=!1}={}){this.t=-4,this.level=Ha[e],this.r=Vv(n),this.player=t,this.auto=r,this.ev=[],this.done=0;let a=s||[1,2,0,3];this.R=a.map((o,l)=>({k:l,ai:r||l!==t,x:-4,z:Dr[o],lane:Dr[o],y:Ve,vx:0,vy:0,vz:0,yaw:0,yr:0,pitch:0,roll:0,lean:0,air:0,jump:null,trick:null,turbo:.25,boost:0,wo:0,score:0,P:-ee-4,lap:0,pos:l+1,fin:0,lapT:[],best:0,off:0,wrong:0,wayT:0,offT:0,stuckT:0,goodP:-ee+20,hiP:-ee,rst:0,ghost:0,resets:0,wet:0,contact:1,land:9,landV:0,in:{t:0,b:0,st:0,tb:0,trick:null},want:Dr[o]-17.25,skill:.99+.018*this.r(),nextT:0,plan:[],draft:0,tricks:{},wipes:0,cans:0,rings:0,speed:0,trickRot:0})),this.buoys=cc.map(o=>({x:o[0],z:o[1],ox:0,oz:0,vx:0,vz:0,hit:9,kind:o[2]})),this.cans=zd.map(o=>({x:o[0],z:o[1],t:0})),this.rings=hc.map(o=>({x:o[0],z:o[1],a:o[2],t:0}))}emit(t,e,n={}){this.ev.push({type:t,k:e.k,...n})}ground(t,e,n){let s=Wn(e,n,this.t),r=Fd(e,n);return r>t.y+.45&&t.splashed&&(r=-9),{y:Math.max(s,r,eu(e)),solid:r>s||eu(e)>s}}step(t){this.t+=t;for(let n of this.R)(n.ai||n.fin)&&this.think(n,t),this.ride(n,t);if(this.contacts(t),this.t>0)for(let n of this.R)n.rst>0||this.ramps(n,t);[...this.R].sort((n,s)=>(n.fin||1e9)-(s.fin||1e9)||s.P-n.P).forEach((n,s)=>{n.pos!==s+1&&this.t>2&&s+1<n.pos&&this.emit("pass",n,{pos:s+1}),n.pos=s+1})}ride(t,e){let n=t.in,s=this.t>=0;if(t.land+=e,!s){t.vx=t.vz=0,t.y=Ve,t.speed=0;return}if(t.ghost>0&&(t.ghost-=e),t.rst>0&&this.resetting(t,e))return;let r=t.rst>0,a=t.wo>0||r;t.wo>0&&(t.wo-=e);let o=a?0:n.t,l=a?0:n.b,c=a?0:n.st,h=Math.cos(t.yaw),f=Math.sin(t.yaw),u=t.vx*h+t.vz*f,d=-t.vx*f+t.vz*h,p=t.fin>0;n.tb&&!a&&!p&&(t.boost>0?t.turbo>0:t.turbo>.08)&&!t.jump?(t.boost||this.emit("turbo",t),t.boost=Math.min(1,t.boost+e*4),t.turbo=Math.max(0,t.turbo-e*.27)):t.boost=Math.max(0,t.boost-e*2.2),t.kick>0&&(t.kick-=e);let m=Gv*(1+.33*(t.kick>0?1:t.boost))*(t.mul||1)*(1+.05*t.draft);if(t.off>0&&(m*=fn(1,.6,Ae(t.off/3))),!t.air||t.gap<.5){let S=p?6:14;o>0?u+=u<m*o?S*o*(1.08-(u/m/o)**2)*e*(t.boost>.3||t.kick>0?1.7:1):-(u-m*o)*1.1*e:u-=u*.45*e,u>m&&(u-=(u-m)*.9*e),l&&(u-=(u>1?13:5)*l*e,u<-5&&(u=-5));let I=u>=-1&&u<3.5&&o>0?.44:u/(Math.abs(u)+4.5),T=1+.45*l;t.yr+=(c*1.62*I*T-t.yr)*Math.min(1,7*e),u-=Math.abs(t.yr)*Math.max(u,0)*.1*e,t.x<12.5&&t.P<-300&&(t.yr=0,t.yaw=0,d=0),t.yaw=ka(t.yaw+t.yr*e)}else t.yr*=Math.exp(-3*e),t.yaw=ka(t.yaw+c*.35*e),d+=c*4.5*e;if(!t.air||t.gap<.5){let S=Math.cos(t.yaw),I=Math.sin(t.yaw),T=u*h-d*f,C=u*f+d*h,U=T*S+C*I,A=-T*I+C*S,D=Math.abs(A)*(1-Math.exp(-(l?2.2:3.4)*e));U+=D*.45*Math.sign(U||1),A-=Math.sign(A)*D,t.vx=U*S-A*I,t.vz=U*I+A*S}else t.vx=u*h-d*f,t.vz=u*f+d*h;if(r){let S=Math.exp(-4*e);t.vx*=S,t.vz*=S}let g=dn(t.P),y=-(t.x-g.x)*g.tz+(t.z-g.z)*g.tx;if(t.lat=y,t.off=Math.max(0,Math.abs(y)-ei-.6),t.off>0&&t.x>14){let S=-Math.sign(y)*Math.min(t.off*5,9)*e;if(t.vx+=-g.tz*S,t.vz+=g.tx*S,t.off>5){let I=(-g.tz*t.vx+g.tx*t.vz)*Math.sign(y);I>0&&(t.vx+=g.tz*I*Math.sign(y),t.vz-=g.tx*I*Math.sign(y))}}let M=this.ground(t,t.x,t.z);t.x+=t.vx*e,t.z+=t.vz*e,t.maxP>-ee+22&&t.x<14&&(t.x=14,t.vx<0&&(t.vx=0));let _=this.ground(t,t.x,t.z);t.gap=t.y-_.y;let E=t.vy;if(!t.air){let S=(_.y-t.y)/e,I=_.solid||M.solid?uc:19;if(M.solid&&!_.solid&&t.x>13&&t.y-_.y>.3){let T=Ni.reduce((U,A)=>Math.abs(A.x1-t.x)<Math.abs(U.x1-t.x)?A:U),C=Math.abs(T.x1-T.x0);if(Math.abs(T.x1-t.x)<1.5&&Math.sign(T.x1-T.x0)*t.vx>0){let U=Math.abs(t.vx);t.vy=Ae(T.h*1.6/C*U*.86,1.5,12.8),t.y=T.h,t.air=1,t.onRamp=0;let A=(t.vy+Math.sqrt(t.vy**2+2*uc*T.h))/uc;t.jump={t:0,T:A,n:0,pts:0,list:[],vy:t.vy},this.emit("lip",t,{T:A}),t.ai&&this.planTricks(t,A)}else t.air=1,t.vy=0}else S<t.vy-I*e-.001&&t.y-_.y>.06?(t.air=1,t.vy=Math.min(t.vy,4.5)):(t.vy=Ae(S,-12,14),t.y=_.y)}if(t.air&&(t.vy-=(t.jump?uc:16)*e,t.y+=t.vy*e,t.jump&&(t.jump.t+=e),t.y<=_.y)){t.y=_.y;let S=-t.vy;t.air=0,t.landV=S,t.jump?this.touchdown(t,S):S>2.6&&(t.land=0,this.emit("hop",t,{v:S})),t.vy=0,t.jump=null}if(t.contact=!t.air||t.gap<.12?1:0,t.wet=t.contact&&!_.solid&&t.x>11?1:0,t.lap===0&&!t.splashed&&t.x>11.4&&(t.splashed=1,t.land=0,t.landV=6,this.emit("splash",t,{v:6})),t.jump){let S=t.jump;if(n.trick&&!t.trick&&S.t>.05&&(t.trick={id:n.trick,t:0},this.emit("trick",t,{id:n.trick})),t.trick){t.trick.t+=e;let I=Xn[t.trick.id];if(t.trick.t>=I.d){let T=S.list.filter(U=>U===t.trick.id).length,C=Math.round(I.p*(1+.35*S.list.length)*(T?.6:1));S.list.push(t.trick.id),S.pts+=C,this.emit("trickDone",t,{id:t.trick.id,p:C,n:S.list.length}),t.trick=null}}}n.trick=null;let b=t.vx*Math.cos(t.yaw)+t.vz*Math.sin(t.yaw);t.speed=Math.hypot(t.vx,t.vz);let x;t.air&&t.jump?x=fn(Math.atan2(t.vy,Math.max(b,5))*.85,.06,ni(.55,1,t.jump.t/t.jump.T)):_.solid?x=Math.atan2(t.vy,Math.max(b,4))*.95:x=Ae(t.vy*.045,-.22,.22)+.075*Ae(b/20)+.07*t.boost-.1*l*Ae(b/12),t.land<.6&&!t.air&&(x+=-.16*Math.sin(t.land*10)*Math.exp(-t.land*4)*Ae(t.landV/8)),t.pitch+=(x-t.pitch)*Math.min(1,(_.solid||t.jump?16:9)*e),t.lean+=((t.air?c*.18:Ae(t.yr*.42*Ae(b/12),-.62,.62))-t.lean)*Math.min(1,7*e),t.wo>0&&(t.spin=(t.spin||0)+e),this.progress(t,e),t.draft=0;for(let S of this.R)if(S!==t&&!t.air){let I=S.x-t.x,T=S.z-t.z,C=I*Math.cos(t.yaw)+T*Math.sin(t.yaw),U=Math.abs(-I*Math.sin(t.yaw)+T*Math.cos(t.yaw));C>3&&C<14&&U<1.8&&S.speed>12&&(t.draft=1,t.turbo=Math.min(1,t.turbo+e*.05))}}touchdown(t,e){let n=t.jump,s=!1;if(t.trick){let r=Xn[t.trick.id];if(t.trick.t/r.d<.8)s=!0;else{let a=Math.round(r.p*(1+.35*n.list.length)*.8);n.list.push(t.trick.id),n.pts+=a,this.emit("trickDone",t,{id:t.trick.id,p:a,n:n.list.length,close:1})}}if(t.trick=null,t.land=0,s){t.wo=1.35,t.spin=0,t.vx*=.3,t.vz*=.3,t.wipes++,this.emit("wipe",t,{v:e+4});return}if(n.pts){t.score+=n.pts,t.turbo=Math.min(1,t.turbo+n.pts/330);for(let r of n.list)t.tricks[r]=(t.tricks[r]||0)+1;t.kick=.55,this.emit("bank",t,{p:n.pts,n:n.list.length,v:e})}this.emit("land",t,{v:e})}progress(t,e){let n=t.P;if(n<-ee+110)n=t.x-ee,t.dir=Math.cos(t.yaw),n>=-ee+110&&(n=-ee+110);else{let a=1e9,o=n;for(let c=-7;c<=7;c+=.5){let h=dn(n+c),f=(h.x-t.x)**2+(h.z-t.z)**2;f<a&&(a=f,o=n+c)}let l=dn(o);o+=Ae((t.x-l.x)*l.tx+(t.z-l.z)*l.tz,-.5,.5),n=Math.max(o,-ee+111),t.dir=Math.cos(t.yaw)*l.tx+Math.sin(t.yaw)*l.tz}let s=t.vx*Math.cos(t.yaw)+t.vz*Math.sin(t.yaw);this.lost(t,e);let r=t.maxP??-1e9;if(t.P=n,n>r){t.maxP=n;let a=Math.floor(n/vn)+1;if(a>t.lap&&n>=0&&!t.fin){let o=t.lapT.length?t.lapT.reduce((l,c)=>l+c,0):0;t.lapT.push(this.t-o),t.lap=a,a>=ys?(t.fin=this.t,this.done++,this.emit("finish",t,{place:this.done})):this.emit("lap",t,{lap:a+1,time:this.t-o})}}}contacts(t){let e=this.R;for(let n=0;n<4;n++)for(let s=n+1;s<4;s++){let r=e[n],a=e[s],o=a.x-r.x,l=a.z-r.z,c=Math.hypot(o,l)||.01;if(c<1.75&&Math.abs(r.y-a.y)<1.1&&!(r.rst>0||a.rst>0||r.ghost>0||a.ghost>0)&&r.x>13&&a.x>13){let h=o/c,f=l/c,u=(1.75-c)/2;r.x-=h*u,r.z-=f*u,a.x+=h*u,a.z+=f*u;let d=(a.vx-r.vx)*h+(a.vz-r.vz)*f;if(d<0){let p=d*.8;r.vx+=h*p,r.vz+=f*p,a.vx-=h*p,a.vz-=f*p,d<-1.5&&this.emit("knock",r,{o:a.k,v:-d})}}}for(let n of e)for(let s of Bd){let r=n.x-s[0],a=n.z-s[1],o=Math.hypot(r,a)||.01;if(o<s[2]&&n.y<8){let l=r/o,c=a/o;n.x+=l*(s[2]-o),n.z+=c*(s[2]-o);let h=n.vx*l+n.vz*c;h<0&&(n.vx-=l*h*1.4,n.vz-=c*h*1.4,h<-3&&this.emit("bump",n,{v:-h}))}}for(let n of this.buoys){n.hit+=t;for(let s of e){if(s.y>1.4)continue;let r=n.x+n.ox-s.x,a=n.z+n.oz-s.z,o=Math.hypot(r,a);if(o<1.25){let l=Math.max(s.speed,3);n.vx=s.vx*.5+r/(o||1)*l*.35,n.vz=s.vz*.5+a/(o||1)*l*.35,n.hit>.6&&s.speed>4&&(s.vx*=.93,s.vz*=.93,this.emit("buoy",s,{})),n.hit=0}}n.hit<6&&(n.vx+=(-n.ox*5-n.vx*1.7)*t,n.vz+=(-n.oz*5-n.vz*1.7)*t,n.ox+=n.vx*t,n.oz+=n.vz*t)}for(let n of this.rings){if(n.t>0){n.t-=t;continue}for(let s of e)if(!(s.rst>0)&&s.y<2.4&&(s.x-n.x)**2+(s.z-n.z)**2<4.8){n.t=5,s.turbo=1,s.rings++,this.emit("ring",s,{x:n.x,z:n.z});break}}for(let n of this.cans){if(n.t>0){n.t-=t;continue}for(let s of e)if(!(s.rst>0)&&s.y<1.7&&(s.x-n.x)**2+(s.z-n.z)**2<3.2){n.t=7,s.turbo=Math.min(1,s.turbo+.13),s.cans++,this.emit("can",s,{x:n.x,z:n.z});break}}}ramps(t,e){for(let n of Ni){let s=n.D,r=(t.x-n.x0)*s,a=t.z-n.cz,o=Math.abs(a),l=r<1.6?.85:.55*Math.abs(Math.cos(t.yaw))+1.5*Math.abs(Math.sin(t.yaw))+.08;if(r<-11||r>n.L+1.5||o>n.H+l)continue;let c=r>n.L?n.h:r>0?n.h*Math.pow(r/n.L,1.6):0,h=t.vx*s,f=a<0?-1:1,u=n.zs[0];for(let v of n.zs)Math.abs(t.z-v)<Math.abs(t.z-u)&&(u=v);let d=u+Ae(t.z-u,-n.w+.75,n.w-.75),p=(v,m)=>{let g=v-t.z;if(!g)return;t.z+=Ae(g,-m*e,m*e);let y=Math.sign(g);t.vz*y<0&&(t.vz*=Math.exp(-14*e));let M=Math.cos(t.yaw)*s>0?s>0?0:Math.PI:s>0?Math.PI:0;Math.sin(t.yaw)*y<0&&!t.air&&(t.yaw=ka(t.yaw+ka(M-t.yaw)*Math.min(1,7*e)),t.yr*=Math.exp(-9*e))};r<1.6?h>2&&t.y<1.3&&Math.abs(t.vz)<Math.abs(t.vx)*.8&&p(o>n.H?n.cz+f*(n.H+l):d,7*ni(-11,-3,r)):r<=n.L&&t.y>=c-.45&&o<=n.H?(!t.air||t.y<c+.3)&&p(d,16):t.y<c-(o>n.H?-.1:.45)&&(r>n.L-1&&h<.5?(t.x+=s*Math.min(n.L+1.5-r,14*e),h<-1&&(h<-3&&this.bump(t,-h),t.vx*=-.25)):r<=n.L&&(t.vz*f<-3&&this.bump(t,Math.abs(t.vz)),p(n.cz+f*(n.H+l),20),t.vz*f<0&&(t.vz=0)))}}bump(t,e){(!t.bumpT||this.t-t.bumpT>.5)&&(this.emit("bump",t,{v:e}),t.bumpT=this.t)}lost(t,e){if(t.fin||this.t<1||!t.splashed||t.rst>0||(t.off<1&&t.dir>.3&&(t.goodP=t.P),t.hiP=Math.max(t.hiP,t.P),t.jump))return;let n=(s,r,a)=>t[s]=a?t[s]+e*r:Math.max(0,t[s]-e*2);n("wayT",1,t.dir<-.25&&(t.speed>1.5||t.in.t>0)),n("offT",1,t.off>2.2),n("stuckT",1,t.in.t>0&&t.speed<2&&!(t.wo>0)),(t.wayT>1||t.offT>1||t.off>5||t.stuckT>1.6||t.hiP-t.P>20)&&this.reset(t)}reset(t){t.rst>0||t.fin||(t.rst=Hv,t.resets++,t.wayT=t.offT=t.stuckT=0,this.emit("reset",t))}resetting(t,e){let n=t.rst;if(t.rst-=e,t.rst>fc)return!1;n>fc&&this.place(t);let s=dn(t.P);return t.y=Wn(t.x,t.z,this.t),t.pitch+=(Ae(.04*Math.sin(this.t*3),-.1,.1)-t.pitch)*Math.min(1,8*e),t.lean*=Math.exp(-6*e),t.gap=0,t.wet=t.contact=1,t.in.trick=null,t.rst<=0&&(t.rst=0,t.ghost=1.5,t.vx=s.tx*7,t.vz=s.tz*7),!0}place(t){let e=Math.max(t.goodP,-ee+20),n=dn(e),s=()=>Ni.some(r=>{let a=(n.x-r.x0)*r.D;return a>-22&&a<r.L+3&&Math.abs(n.z-r.cz)<r.H+8});for(let r=0;r<60&&s();r++)n=dn(--e);Object.assign(t,{P:e,goodP:e,hiP:e,x:n.x,z:n.z,yaw:Math.atan2(n.tz,n.tx),vx:0,vz:0,vy:0,yr:0,speed:0,air:0,jump:null,trick:null,wo:0,spin:0,boost:0,kick:0,draft:0,off:0,lat:0,lean:0,roll:0,pitch:0,dir:1}),t.y=Wn(t.x,t.z,this.t),this.emit("placed",t)}planTricks(t,e){let n=this.level;t.plan=[];let s=e-.22,r=["B","L","R","S","F"],a=t.k===0?["S","B","F"]:t.k===1?["L","B","B"]:r;for(;;){let o=a[this.r()*a.length|0];if(s<Xn[o].d+.04){this.r()<.035&&s>.5&&t.ai&&!t.fin&&t.plan.push(o);break}if(this.r()>n.trick)break;t.plan.push(o),s-=Xn[o].d+.05}}think(t,e){let n=t.in,s=this.level;if(this.t<0){n.t=0;return}if(n.t=1,n.b=0,n.tb=0,t.fin)n.t=.42,t.mul=1;else if(t.ai){let v=this.R[this.player],m=this.auto?0:v.P-t.P;t.mul=s.v*t.skill*(1+Ae(m*.0022,-s.rub,s.rub))}if(t.jump){n.st=0,!t.trick&&t.plan.length&&t.jump.t>.12&&(n.trick=t.plan.shift());return}let r=Math.max(t.speed,4),a=t.P;if(t.nextT-=e,t.nextT<=0){t.nextT=1.2+this.r()*2;let v=dn(a+40);t.want=Ae(-Math.sign(v.k)*-Math.min(1,Math.abs(v.k)*30)*5+(this.r()-.5)*7+(t.k-1.5)*1.2,-7,7)}let o=t.want,l=(a%vn+vn)%vn,c=a<0?a+ee:l>vn-ee?l-vn+ee:-1;for(let v of Ni){let m=v.x1<v.x0,g=m?c<0&&l>60?t.x-v.x0:-1:c>=0?v.x0-c:-1;if(g>-14&&g<62&&Math.abs(t.x-v.x0)<75){let y=v.zs[(t.k+(t.lap||0))%v.zs.length];v.zs.length===1&&(y+=(t.k-1.5)*1.3);let M=dn(a+Math.max(g,0));o=m?-(y-72):y-17.25;break}}for(let v of this.R)if(v!==t&&!t.air){let m=v.P-a;m>0&&m<9&&Math.abs(v.lat-t.lat)<2&&v.speed<t.speed+1&&(o+=(v.lat>0?-1:1)*3)}let h=7+r*.5,f=dn(a+h),u=f.x-f.tz*o,d=f.z+f.tx*o,p=ka(Math.atan2(d-t.z,u-t.x)-t.yaw);n.st=Ae(p*2.6,-1,1),Math.abs(p)>.62&&r>16&&(n.b=.5),Math.abs(dn(a+h*1.4).k)<.014&&Math.abs(p)<.14&&(t.turbo>.45||t.boost>0)&&!t.fin&&(n.tb=1)}};var Oe=(i,t,e)=>{let n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25},on=(i,t,e,n,s,r,a,o,l)=>{i-=n,t-=s,e-=r;let c=Math.hypot(i/a,t/o,e/l),h=Math.hypot(i/a/a,t/o/o,e/l/l);return h<1e-6?-Math.min(a,o,l):c*(c-1)/h},Ln=(i,t,e,n,s,r,a,o=1)=>{let l=s[0]-n[0],c=s[1]-n[1],h=s[2]-n[2],f=i-n[0],u=t-n[1],d=e-n[2],p=Math.min(1,Math.max(0,(f*l+u*c+d*h)/(l*l+c*c+h*h)));return Math.hypot(f-l*p,u-c*p,(d-h*p)*o)-(r+(a-r)*p)};function Nr(i,t,e,n){let s=[0,1,2].map(y=>Math.ceil((e[y]-t[y])/n)+1),[r,a,o]=s,l=new Float32Array(r*a*o),c=0;for(let y=0;y<o;y++)for(let M=0;M<a;M++)for(let _=0;_<r;_++)l[c++]=i(t[0]+_*n,t[1]+M*n,t[2]+y*n);let h=(y,M,_)=>y+r*(M+a*_),f=new Int32Array(r*a*o).fill(-1),u=[],d=[];for(let y=0;y<o-1;y++)for(let M=0;M<a-1;M++)for(let _=0;_<r-1;_++){let E=0,b=0,x=0,S=0,I=(C,U,A)=>l[h(_+C,M+U,y+A)],T=(C,U,A,D,F,k)=>{let H=I(C,U,A),Z=I(D,F,k);if(H<0!=Z<0){let q=H/(H-Z);E+=C+(D-C)*q,b+=U+(F-U)*q,x+=A+(k-A)*q,S++}};for(let C=0;C<2;C++)for(let U=0;U<2;U++)T(0,C,U,1,C,U),T(C,0,U,C,1,U),T(C,U,0,C,U,1);S&&(f[h(_,M,y)]=u.length/3,u.push(t[0]+(_+E/S)*n,t[1]+(M+b/S)*n,t[2]+(y+x/S)*n))}let p=(y,M,_,E,b)=>{y<0||M<0||_<0||E<0||(b?d.push(y,M,_,y,_,E):d.push(y,_,M,y,E,_))};for(let y=1;y<o-1;y++)for(let M=1;M<a-1;M++)for(let _=1;_<r-1;_++){let E=l[h(_,M,y)]<0;E!==l[h(_+1,M,y)]<0&&p(f[h(_,M-1,y-1)],f[h(_,M,y-1)],f[h(_,M,y)],f[h(_,M-1,y)],E),E!==l[h(_,M+1,y)]<0&&p(f[h(_-1,M,y-1)],f[h(_-1,M,y)],f[h(_,M,y)],f[h(_,M,y-1)],E),E!==l[h(_,M,y+1)]<0&&p(f[h(_-1,M-1,y)],f[h(_,M-1,y)],f[h(_,M,y)],f[h(_-1,M,y)],E)}let v=new Float32Array(u.length),m=n*.4;for(let y=0;y<u.length;y+=3){let[M,_,E]=[u[y],u[y+1],u[y+2]],b=i(M+m,_,E)-i(M-m,_,E),x=i(M,_+m,E)-i(M,_-m,E),S=i(M,_,E+m)-i(M,_,E-m),I=Math.hypot(b,x,S)||1;v[y]=b/I,v[y+1]=x/I,v[y+2]=S/I}let g=new Se;return g.setAttribute("position",new jt(u,3)),g.setAttribute("normal",new Ce(v,3)),g.setIndex(d),g}var Ke=(i,t,e)=>new O(i,t,e),si={pelvis:Ke(0,.84,0),belly:Ke(0,.95,0),chest:Ke(0,1.05,0),head:Ke(0,1.31,0),sh:Ke(.165,1.235,0),el:Ke(.405,1.235,0),wr:Ke(.625,1.235,0),hip:Ke(.085,.8,0),kn:Ke(.09,.43,0),an:Ke(.09,.08,0)},Wv=14;function Wd(i,t){return(e,n,s)=>{let r=Math.abs(e),a=on(e,n,s,0,.84,-.005,i?.152:.142,.115,.108);if(a=Oe(a,on(e,n,s,0,.985,0,i?.108:.13,.15,i?.085:.1),.07),a=Oe(a,on(e,n,s,0,1.135,0,i?.132:.168,.125,i?.095:.112),.07),i&&(a=Oe(a,on(r,n,s,.056,1.125,.062,.054,.054,.05),.03)),a=Oe(a,Ln(r,n,s,[0,1.225,0],[.15,1.232,0],.052,i?.047:.058),.05),a=Oe(a,Ln(e,n,s,[0,1.2,0],[0,1.36,.01],.052,.05),.03),a=Oe(a,Ln(r,n,s,[.15,1.235,0],[.405,1.235,0],i?.046:.06,i?.037:.046),.04),a=Oe(a,Ln(r,n,s,[.405,1.235,0],[.625,1.235,0],i?.037:.047,.029),.02),t)a=Oe(a,on(r,n,s,.69,1.232,.005,.058,.045,.052),.02);else{a=Oe(a,on(r,n,s,.675,1.235,0,.05,.024,.042),.015);for(let c=0;c<4;c++)a=Oe(a,Ln(r,n,s,[.7,1.235,-.03+c*.02],[.765-(c%3?0:.012),1.235,-.036+c*.024],.0135,.012),.006);a=Oe(a,Ln(r,n,s,[.66,1.235,.035],[.71,1.24,.068],.015,.012),.012)}let o=Ln(r,n,s,[.085,.8,0],[.09,.43,0],i?.084:.08,.054);o=Oe(o,Ln(r,n,s,[.09,.43,0],[.09,.3,-.012],.052,.052),.03),o=Oe(o,Ln(r,n,s,[.09,.3,-.012],[.09,.08,0],.05,.034),.03),o=Oe(o,on(r,n,s,.093,.038,.05,.046,.036,.105),.03),a=Oe(a,o,.03);let l=on(e,n,s,0,1.525,0,.178,.195,.175);return l=Oe(l,on(e,n,s,0,1.435,.03,.145,.105,.13),.08),l=Oe(l,on(e,n,s,0,1.475,.188,.026,.024,.032),.018),l=Oe(l,on(r,n,s,.182,1.49,-.005,.022,.046,.034),.012),Oe(a,l,.02)}}var Qi=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e));function iu(i){let t=i.attributes.position,e=t.count,n=new Float32Array(e*4),s=new Float32Array(e*4);for(let r=0;r<e;r++){let a=t.getX(r),o=t.getY(r),l=a>=0,c=Math.abs(a),h={},f=(x,S)=>{S>.001&&(h[x]=(h[x]||0)+S)},u=o>1?Qi(.125,.19,c):0;o>1.31&&(u=0);let d=(1-Qi(.76,.86,o))*(1-u),p=1-u-d,v=Qi(.37,.44,c);f(l?4:6,u*(1-v)),f(l?5:7,u*v);let m=1-Qi(.38,.48,o),g=1-Qi(.06,.11,o);f(l?8:11,d*(1-m)),f(l?9:12,d*m*(1-g)),f(l?10:13,d*m*g);let y=Qi(.88,.98,o),M=Qi(.98,1.1,o),_=Qi(1.28,1.34,o);f(0,p*(1-y)),f(1,p*y*(1-M)),f(2,p*M*(1-_)),f(3,p*_);let E=Object.entries(h).sort((x,S)=>S[1]-x[1]).slice(0,4),b=0;E.forEach(x=>b+=x[1]),E.forEach((x,S)=>{n[r*4+S]=+x[0],s[r*4+S]=x[1]/b})}return i.setAttribute("bI",new Ce(n,4)),i.setAttribute("bW",new Ce(s,4)),i}function Ms(i,t,e){return iu(Nr(Wd(i,e),[-.8,-.02,-.23],[.8,1.75,.25],t))}function Xd(i,t){let e=Wd(i,!0);return iu(Nr((n,s,r)=>{let a=Math.abs(n),o=e(n,s,r)-.034;return o=Math.max(o,s-1.262,.9-s,a-(.165+.02*Qi(1.1,1.2,s))),o=Math.max(o,.082-Math.hypot(n,(s-1.27)*1,r*.8-.03)),o},[-.27,.86,-.23],[.27,1.3,.25],t))}function qd(i){return iu(Nr((t,e,n)=>{let s=Math.abs(t),r=on(t,e,n,0,.86,-.005,.165,.125,.13);return r=Oe(r,Ln(s,e,n,[.085,.8,0],[.1,.5,0],.1,.092),.05),Math.max(r,e-.95,.5-e)},[-.27,.46,-.2],[.27,1,.2],i))}function Xa(i,t){let e=(r,a,o,l)=>Math.sin(r*l)*Math.sin(a*l*1.1+1)*Math.sin(o*l*.9+2),n=(r,a,o,l)=>on(r,a,o,0,1.525,0,.178+l,.195+l,.175+l);return Nr({short:(r,a,o)=>Math.max(n(r,a,o,.018)+e(r,a,o,60)*.006,-(a-1.555-Math.max(0,-o)*2+(o>0,0))-(o<.02?.12:0)),spiky:(r,a,o)=>{let l=Math.max(n(r,a,o,.016),1.57-a-(o<.04?.13:0));for(let c=0;c<16;c++){let h=c*2.4,f=.035+.0095*c,u=Math.cos(h)*f,d=Math.sin(h)*f*.95-.01,p=1.525+.19*Math.sqrt(Math.max(0,1-(u*u+d*d)/.032));l=Oe(l,Ln(r,a,o,[u,p-.02,d],[u*1.35+.01,p+.075,d*1.25-.05],.043,.007),.025)}return l},long:(r,a,o)=>{let l=Math.max(n(r,a,o,.022),1.585-a-(o<.03?.15:0)-(Math.abs(r)>.13?.07:0));return l=Oe(l,Math.max(on(r,a,o,0,1.4,-.09,.19,.27,.095),o-.035),.04),l+Math.sin(r*70)*.004},pony:(r,a,o)=>{let l=Math.max(n(r,a,o,.019),1.6-a-(o<.05?.14:0)-(o<0?.08:0));return l=Oe(l,on(r,a,o,0,1.63,-.185,.045,.045,.045),.015),l+Math.sin(r*60)*.003},bun:(r,a,o)=>{let l=Math.max(n(r,a,o,.018),1.6-a-(o<.05?.14:0)-(o<0?.08:0));return Oe(l,on(r,a,o,0,1.75,-.05,.075,.07,.075),.02)},afro:(r,a,o)=>Math.max(on(r,a,o,0,1.6,-.03,.27,.25,.25)+e(r,a,o,75)*.009,-on(r,a,o,0,1.47,.17,.165,.15,.2))}[i],[-.32,1.1,-.32],[.32,1.9,.3],t)}function vc(i){return Nr((t,e,n)=>Oe(Ln(t,e,n,[0,0,0],[0,-.02,-.16],.035,.058),Ln(t,e,n,[0,-.02,-.16],[0,-.07,-.38],.058,.008),.03)+Math.sin(t*110)*.003,[-.09,-.16,-.42],[.09,.08,.06],i)}var ts=()=>new te,Ur=Ke(),Ga=Ke(),nu=Ke();function Wa(i,t,e){return Ga.copy(i).normalize(),Ur.crossVectors(t,Ga),Ur.lengthSq()<1e-8&&Ur.crossVectors(nu.set(.31,.2,.9),Ga),Ur.normalize(),nu.crossVectors(Ur,Ga),e.makeBasis(Ur,Ga,nu)}var xc={};{let i=(t,e,n)=>xc[t]=Wa(e,n,ts()).clone().transpose();i("armL",Ke(1,0,0),Ke(0,0,-1)),i("armR",Ke(-1,0,0),Ke(0,0,-1)),i("leg",Ke(0,-1,0),Ke(0,0,1))}var Fr=i=>Ke(-si[i].x,si[i].y,si[i].z),kd={sh:Fr("sh"),el:Fr("el"),wr:Fr("wr"),hip:Fr("hip"),kn:Fr("kn"),an:Fr("an")},pc=ts(),mc=ts(),Va=new Cn;function ji(i,t,e,n){return i.copy(t).setPosition(0,0,0),pc.makeTranslation(-e.x,-e.y,-e.z),i.multiply(pc),pc.makeTranslation(n.x,n.y,n.z),i.premultiply(pc),i}function Hd(i,t,e,n,s){let r=t.clone().sub(i),a=r.length(),o=(e+n)*.998;a>o&&(a=o),a=Math.max(a,Math.abs(e-n)+.02),r.normalize();let l=(e*e-n*n+a*a)/(2*a),c=Math.sqrt(Math.max(0,e*e-l*l)),h=s.clone().addScaledVector(r,-s.dot(r)).normalize();return{mid:i.clone().addScaledVector(r,l).addScaledVector(h,c),end:i.clone().addScaledVector(r,a)}}var wn=Array.from({length:Wv},ts);function yc(i,t){let e=ts().makeRotationFromEuler(Va.set(...i.pr,"YXZ")),n=ts().makeRotationFromEuler(Va.set(i.pr[0]+i.cr[0],i.pr[1]+i.cr[1],i.pr[2]+i.cr[2],"YXZ")),s=ts().makeRotationFromEuler(Va.set(i.pr[0]+i.cr[0]*.5,i.pr[1]+i.cr[1]*.5,i.pr[2]+i.cr[2]*.5,"YXZ")),r=ts().makeRotationFromEuler(Va.set(...i.hr,"YXZ"));ji(wn[0],e,si.pelvis,i.pelvis);let a=si.belly.clone().applyMatrix4(wn[0]);ji(wn[1],s,si.belly,a);let o=si.chest.clone().applyMatrix4(wn[1]);ji(wn[2],n,si.chest,o);let l=si.head.clone().applyMatrix4(wn[2]);ji(wn[3],r,si.head,l);let c=(f,u)=>{let d=f==="L",p=d?si:kd,v=p.sh.clone().applyMatrix4(wn[2]),m=d?i.hl:i.hrh,g=d?i.el:i.er,y=Hd(v,m,.24,.22,g),M=y.mid.clone().sub(v),_=y.end.clone().sub(y.mid),E=xc["arm"+f];ji(wn[u],Wa(M,g,mc).clone().multiply(E),p.sh,v),ji(wn[u+1],Wa(_,g,mc).clone().multiply(E),p.el,y.mid)};c("L",4),c("R",6);let h=(f,u)=>{let d=f?si:kd,p=d.hip.clone().applyMatrix4(wn[0]),v=f?i.fl:i.fr,m=f?i.kl:i.kr,g=Hd(p,v,.37,.35,m),y=g.mid.clone().sub(p),M=g.end.clone().sub(g.mid);ji(wn[u],Wa(y,m,mc).clone().multiply(xc.leg),d.hip,p),ji(wn[u+1],Wa(M,m,mc).clone().multiply(xc.leg),d.kn,g.mid),ji(wn[u+2],ts().makeRotationFromEuler(Va.set(i.fp||0,(f?1:-1)*(i.fy??.15),0,"YXZ")),d.an,g.end)};h(!0,8),h(!1,11);for(let f of wn)f.premultiply(t);return wn}var MS=Ke(),gc=50,_c=class{constructor(t){this.max=t,this.data=new Float32Array(gc*t*4),this.tex=new jn(this.data,gc,t,un,tn),this.tex.needsUpdate=!0}set(t,e,n){let s=this.data,r=t*gc*4;for(let a of e){let o=a.elements;for(let l=0;l<3;l++)s[r++]=o[l],s[r++]=o[4+l],s[r++]=o[8+l],s[r++]=o[12+l]}r=(t*gc+42)*4,s.set(n,r)}},Xv=`attribute vec4 bI,bW;attribute float aId;uniform highp sampler2D bT;varying vec3 vRest;
flat varying vec4 q0,q1,q2,q3,q4,q5;
mat4 bM(float b){int x=int(b)*3,y=int(aId);vec4 a=texelFetch(bT,ivec2(x,y),0),c=texelFetch(bT,ivec2(x+1,y),0),d=texelFetch(bT,ivec2(x+2,y),0);
return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 sk;`,Gd="sk=bM(bI.x)*bW.x;if(bW.y>0.)sk+=bM(bI.y)*bW.y;if(bW.z>0.)sk+=bM(bI.z)*bW.z;if(bW.w>0.)sk+=bM(bI.w)*bW.w;",su=`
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
 return c;}`;function Vd(i,t,e){let n=e?new ps({depthPacking:Na}):new ye({roughness:.6});return n.side=e?ke:Ci,n.onBeforeCompile=s=>{s.uniforms.bT={value:i.tex},s.uniforms.nT={value:t},s.vertexShader=Xv+`
`+s.vertexShader.replace("#include <beginnormal_vertex>",Gd+"vec3 objectNormal=mat3(sk)*normal;").replace("#include <begin_vertex>",(e?Gd:"")+"vec3 transformed=(sk*vec4(position,1.)).xyz;vRest=position;{int y=int(aId);q0=texelFetch(bT,ivec2(42,y),0);q1=texelFetch(bT,ivec2(43,y),0);q2=texelFetch(bT,ivec2(44,y),0);q3=texelFetch(bT,ivec2(45,y),0);q4=texelFetch(bT,ivec2(46,y),0);q5=texelFetch(bT,ivec2(47,y),0);}"),e||(s.fragmentShader="uniform sampler2D nT;varying vec3 vRest;flat varying vec4 q0,q1,q2,q3,q4,q5;"+su+`
`+s.fragmentShader.replace("#include <color_fragment>","float ro;diffuseColor.rgb=paint(vRest,ro);").replace("#include <roughnessmap_fragment>","float roughnessFactor=ro;").replace("#include <opaque_fragment>",`{float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);outgoingLight+=diffuseColor.rgb*rim*.55;}
#include <opaque_fragment>`))},n.customProgramCacheKey=()=>"ppl"+!!e,n}function Yd(i,t,e,n){let s=new Yi;s.index=t.index;for(let o in t.attributes)s.setAttribute(o,t.attributes[o]);let r=new Qn(new Float32Array(n),1);r.setUsage(Ji),s.setAttribute("aId",r),s.instanceCount=0;let a=new Jt(s,Vd(i,e));return a.customDepthMaterial=Vd(i,e,!0),a.frustumCulled=!1,a.castShadow=a.receiveShadow=!0,a.ids=r,a}function Or(i,t,e){let n=[],s=[],r=i(e[0]).length,a=(l,c,h)=>n.push(...l,...c,...h),o=e.map(l=>{let c=i(l);return[c.map(h=>[h[0],h[1],l]),c.map(h=>[-h[0],h[1],l])]});for(let l=0;l<e.length-1;l++)for(let c=0;c<r-1;c++){let h=o[l][0][c],f=o[l][0][c+1],u=o[l+1][0][c+1],d=o[l+1][0][c];a(h,f,u),a(h,u,d),h=o[l][1][c],f=o[l][1][c+1],u=o[l+1][1][c+1],d=o[l+1][1][c],a(h,u,f),a(h,d,u)}for(let[l,c]of[[0,1],[e.length-1,0]])for(let h=0;h<r-1;h++){let f=o[l][0][h],u=o[l][0][h+1],d=o[l][1][h+1],p=o[l][1][h];c?(a(f,d,u),a(f,p,d)):(a(f,u,d),a(f,d,p))}return n}function Br(i,t=.72){let e=i.length/9,n=[],s=new Map,r=c=>i.slice(c,c+3).map(h=>Math.round(h*2e3)).join();for(let c=0;c<e;c++){let h=c*9,f=new O(i[h+3]-i[h],i[h+4]-i[h+1],i[h+5]-i[h+2]),u=new O(i[h+6]-i[h],i[h+7]-i[h+1],i[h+8]-i[h+2]);n.push(f.cross(u));for(let d=0;d<3;d++){let p=r(h+d*3);(s.get(p)||s.set(p,[]).get(p)).push(c)}}let a=n.map(c=>c.clone().normalize()),o=[];for(let c=0;c<e;c++)for(let h=0;h<3;h++){let f=new O;for(let u of s.get(r(c*9+h*3)))a[u].dot(a[c])>t&&f.add(n[u]);f.lengthSq()<1e-14&&f.copy(a[c]),f.normalize(),o.push(f.x,f.y,f.z)}let l=new Se;return l.setAttribute("position",new jt(i,3)),l.setAttribute("normal",new jt(o,3)),l}var zr=(i,t,e)=>Array.from({length:e+1},(n,s)=>Vn(i,t,s/e));function $d(i){let t=new di,e=[-1.55,-1,-.3,.4,.9,1.25,1.5,1.68],n=A=>za(e.map((D,F)=>[D,A[F]])),s=n([.52,.57,.59,.57,.48,.35,.19,.03]),r=n([0,0,0,.02,.08,.19,.34,.5]),a=n([.1,.1,.1,.13,.21,.32,.44,.53]),o=n([.36,.36,.37,.41,.48,.545,.59,.6]),l=Br(Or(A=>{let D=s(A),F=r(A),k=a(A),H=o(A);return[[0,F],[D*.4,Vn(F,k,.5)-.004],[D*.8,k],[D*.9,Vn(k,H,.45)],[D,H-.05]]},5,zr(-1.55,1.68,40))),c=Br(Or(A=>{let D=s(A),F=o(A);return[[D*.96,F-.075],[D+.022,F-.06],[D+.03,F-.02],[D+.015,F+.02],[D*.93,F+.03]]},5,zr(-1.57,1.7,40))),h=Br(Or(A=>{let D=s(A),F=o(A),k=A<.55?1:0;return[[D*.95,F+.025],[D*.86,F+.03],[D*.8,F+.025-.05*ge((.75-A)*4)],[0,F+.02-.05*ge((.75-A)*4)]]},4,zr(-1.55,1.66,40))),f=[-1.42,-1.2,-.6,0,.32,.55,.8,1.1,1.4,1.6],u=A=>za(f.map((D,F)=>[D,A[F]])),d=u([.2,.23,.22,.24,.31,.37,.4,.33,.2,.06]),p=u([.6,.66,.7,.72,.84,.98,.95,.82,.7,.62]),v=(A,D,F,k,H=9)=>Array.from({length:H+1},(Z,q)=>{let it=q/H*Math.PI/2;return[A*Math.pow(Math.cos(it),k),Vn(D,F,Math.pow(Math.sin(it),k))]}).map((Z,q)=>q==H?[0,F]:Z),m=Br(Or(A=>v(d(A),o(ge(A,-1.55,1.6))-.03,p(A),.62),10,zr(-1.42,1.6,44)),.6),g=za([[-1.32,.7],[-1,.8],[-.72,.86],[-.45,.8],[-.1,.8],[.22,.86],[.3,.8]]),y=za([[-1.32,.13],[-1,.2],[-.5,.19],[0,.17],[.3,.13]]),M=Br(Or(A=>v(y(A),.62,g(A),.55),10,zr(-1.32,.3,30)),.5),_=Ki(2048,768,(A,D,F)=>{let k=Z=>(Z+1.75)/3.5*D,H=Z=>F-Z/1.1*F;A.fillStyle=i.white,A.fillRect(0,0,D,F),A.fillStyle=i.main,A.beginPath(),A.moveTo(k(-1.75),H(.3)),A.lineTo(k(-.5),H(.24)),A.lineTo(k(.5),H(.62)),A.lineTo(k(1.75),H(.72)),A.lineTo(k(1.75),H(1.1)),A.lineTo(k(-1.75),H(1.1)),A.fill(),A.fillStyle=i.acc,A.beginPath(),A.moveTo(k(-1.75),H(.27)),A.lineTo(k(-.45),H(.205)),A.lineTo(k(.55),H(.575)),A.lineTo(k(1.75),H(.685)),A.lineTo(k(1.75),H(.73)),A.lineTo(k(.5),H(.64)),A.lineTo(k(-.5),H(.265)),A.lineTo(k(-1.75),H(.32)),A.fill(),A.fillStyle=i.dark,A.fillRect(0,H(.115),D,F),A.fillStyle=i.white;for(let Z=0;Z<3;Z++)A.beginPath(),A.moveTo(k(.62+Z*.11),H(.98)),A.lineTo(k(.68+Z*.11),H(.98)),A.lineTo(k(.95+Z*.11),H(.72)),A.lineTo(k(.89+Z*.11),H(.72)),A.fill()}),E=A=>{let D=A.attributes.position,F=new Float32Array(D.count*2);for(let k=0;k<D.count;k++)F[k*2]=(D.getZ(k)+1.75)/3.5,F[k*2+1]=D.getY(k)/1.1;return A.setAttribute("uv",new Ce(F,2)),A},b=new br({map:_,roughness:.32,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1}),x=(A,D)=>{let F=new Jt(A,D);return F.castShadow=F.receiveShadow=!0,t.add(F),F};x(E(l),b),x(E(m),b);let S=new Ie;S.add(c,"#15171c"),S.add(h,"#23262d"),S.add(M,"#1a1b20",[0,0,0],[0,0,0],[1,1,1],(A,D,F,k)=>Math.abs(Math.abs(A)-.085)<.012?new Kt(i.acc):k),S.add(we(.1,.12,.14,16),"#2b2e35",[0,.17,-1.6],[Math.PI/2,0,0]),S.add(we(.075,.075,.16,16),"#050505",[0,.17,-1.62],[Math.PI/2,0,0]),S.add(Xt(.5,.05,.14),"#15171c",[0,.4,-1.62]),S.add(we(.045,.07,.3,12),"#15171c",[0,1,.34],[-.45,0,0]),S.add(Xt(.17,.07,.12),i.main,[0,1.135,.27],[-.3,0,0]);for(let A of[-1,1])S.add(we(.017,.017,.26,8),"#c9ced6",[A*.16,1.13,.25],[0,A*.18,A*1.45]),S.add(we(.024,.024,.14,10),"#0b0b0d",[A*.335,1.145,.215],[0,A*.18,A*1.5]),S.add($e(.03,10,8),i.acc,[A*.41,1.15,.2]),S.add(Xt(.15,.085,.05),"#15171c",[A*.4,.99,.72],[0,-A*.15,0]),S.add(Xt(.05,.03,.1),"#15171c",[A*.345,.94,.7]),S.add(Xt(.02,.05,.34),"#0c0d10",[A*.395,.75,.72],[.25,0,0]),S.add(Xt(.16,.012,.9),"#3a3f49",[A*.42,.375,-.45]);let I=Br(Or(A=>{let D=(A-.52)/.26,F=.93+.2*Math.sqrt(ge(1-D))+.02;return v(.25*Math.sqrt(ge(D*1.5+.25)),.86,F,.8,7)},8,zr(.52,.775,10)),.4);x(I,new br({color:"#0a1016",roughness:.08,clearcoat:1,envMapIntensity:1.6})),t.add(S.mesh({roughness:.55}));let T=Ki(256,256,A=>{A.clearRect(0,0,256,256),A.fillStyle="#fff",A.beginPath(),A.ellipse(128,128,124,124,0,0,7),A.fill(),A.fillStyle="#111",A.font="900 190px Saira Extra Condensed",A.textAlign="center",A.textBaseline="middle",A.fillText(i.num,128,138)}),C=Ki(512,128,A=>{A.clearRect(0,0,512,128),A.fillStyle=i.nameCol||"#fff",A.font="italic 900 124px Saira Extra Condensed",A.textAlign="center",A.textBaseline="middle",A.fillText(i.name,256,70)}),U=A=>new ye({map:A,transparent:!0,alphaTest:.05,roughness:.35,polygonOffset:!0,polygonOffsetFactor:-2});for(let A of[-1,1]){let D=new Jt(new Os(.135,24),U(T));D.position.set(A*.408,.8,.98),D.rotation.set(0,A*(Math.PI/2-.32),0),D.rotation.order="YXZ",D.rotation.x=-.32,D.position.x=A*.4,t.add(D),D=new Jt(new Fe(.62,.155),U(C)),D.position.set(A*.578,.235,-.55),D.rotation.order="YXZ",D.rotation.set(.2,A*Math.PI/2,0),t.add(D)}return t}var Jd=["#ffc21f","#ff5a4e","#17b3d6","#3ecf5e"],je=Math.PI,_i=(i,t)=>{let e=Math.sin(i*.035)*1.2+Math.sin(i*.011+1)*1.5,n=t-e;return n>0?-n*.11-.02*n*qe(0,30,n):Math.min(-n*.085,2.6)+(n<-34?(-n-34)*.03:0)},Xs=["#ff5a4e","#ffc83d","#1fb6d5","#ffffff","#ff8fb1","#3ecf8e","#7a5cff"];function qv(i,t,e=8){let n=Te(i),s=Te(t);return(r,a,o)=>Math.floor((Math.atan2(o,r)/je+1)*e/2)%2?n:s}function qa(i,t,e,n,s,r){return Ki(1024,Math.round(1024*e/t),(a,o,l)=>{a.fillStyle=n,a.fillRect(0,0,o,l),a.fillStyle=s,a.font=`italic 900 ${l*.86}px Saira Extra Condensed`,a.textAlign="center",a.textBaseline="middle";let c=a.measureText(i).width,h=Math.min(1,o*.93/c);a.save(),a.translate(o/2,l*.55),a.scale(h,1),a.fillText(i,0,0),a.restore()})}function Kd(i){let t=new ye({vertexColors:!0,roughness:1});return t.onBeforeCompile=e=>{e.uniforms.nT={value:i.noise},e.vertexShader=`varying vec3 wP;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),e.fragmentShader=`varying vec3 wP;uniform sampler2D nT;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec2 hp=wP.xz*.012+wP.y*vec2(.009,.011);float fb=texture2D(nT,hp*.35).r,fg=texture2D(nT,hp*1.5).g,fh=texture2D(nT,hp*4.7).g;float tr=smoothstep(.30,.68,fg*.6+fh*.4);if(wP.y>6.)diffuseColor.rgb*=mix(.58,1.25,tr)*(.80+.4*fb);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.3,1.15,.6),smoothstep(.45,.75,fb)*.5);`)},t}function jd(i,t){let e=Ba(42),n=a=>(i.add(a),a);{let a=new Fe(1100,130,360,80);a.rotateX(-je/2),a.translate(180,0,-40);let o=a.attributes.position;for(let h=0;h<o.count;h++){let f=o.getX(h),u=o.getZ(h);o.setY(h,_i(f,u)+(u<-3?.05*Math.sin(f*1.3+u)*Math.sin(u*1.7):0))}a.computeVertexNormals();let l=new ye({color:"#f3d6a0",roughness:.95});l.onBeforeCompile=h=>{h.uniforms.nT={value:t.noise},h.vertexShader=`varying vec3 wP;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),h.fragmentShader=`varying vec3 wP;uniform sampler2D nT;
`+h.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   float n=texture2D(nT,wP.xz*.06).r,n3=texture2D(nT,wP.xz*.55).g;diffuseColor.rgb*=.84+.2*n+.2*(n3-.5);float wet=1.-smoothstep(.02,.32,wP.y+n*.12);diffuseColor.rgb*=mix(vec3(1.),vec3(.66,.60,.52),wet);`)};let c=n(new Jt(a,l));c.receiveShadow=!0}{let a=new Ie;a.add(Xt(620,.5,7),"#c79a66",[200,2.9,-41]);for(let l=0;l<310;l++)a.add(Xt(.06,.02,7),"#8d6a45",[-110+l*2,3.16,-41]);for(let l=0;l<156;l++)a.add(Xt(.12,1,.12),"#fff",[-110+l*4,3.6,-37.7]);a.add(Xt(620,.09,.1),"#fff",[200,4.1,-37.7]),a.add(Xt(620,.06,.06),"#fff",[200,3.7,-37.7]);let o=["#ff7f6b","#ffd166","#5cc8d8","#ff9ec4","#8fd694","#fff4e0","#b79bff","#ffb26b"];for(let l=0,c=-90;c<480;l++){let h=6+e()*4,f=o[e()*8|0];a.add(Xt(h,3.4,4.5),f,[c+h/2,4.8,-47.5]);let u=new zn(.1,1,1,4,1);u.rotateY(je/4),a.add(u,["#fff","#e8573f","#2a9db0","#f2b632"][l%4],[c+h/2,7.2,-47.5],[0,0,0],[(h+1.6)*.71,1.7,4.6]),a.add(Xt(h*.7,1.4,.1),"#3a2f33",[c+h/2,4.9,-45.2]);let d=Xt(1,1,1),p=8;for(let v=0;v<p;v++)a.add(d,v%2?"#fff":o[(l*3+2)%8],[c+h/2-h*.4+h*.8*(v+.5)/p,5.9,-44.5],[.45,0,0],[h*.8/p,.06,1.7]);c+=h+2.5+e()*7}for(let l=0,c=-140;c<560;l++){let h=16+e()*18,f=14+e()*30,u=["#fff6ea","#ffe0c7","#d9f1f2","#ffd9dc","#fbf0c6"][e()*5|0],d=-72-e()*24,p=Math.floor(f/3.4);a.add(Xt(h,f,14),u,[c+h/2,f/2+2,d]);for(let v=1;v<p;v++){a.add(Xt(h+.8,.28,1.6),"#ffffff",[c+h/2,2+v*3.4,d+7.6]),a.add(Xt(h-.8,1.9,.1),"#3c7f98",[c+h/2,2+v*3.4+1.5,d+7.04]);let m=h/3.4|0;for(let g=0;g<=m;g++)a.add(Xt(.7,3.2,.5),u,[c+h*g/m,2+v*3.4+1.7,d+7.1])}a.add(Xt(h*.5,2.4,8),"#ffffff",[c+h/2,f+3,d]),c+=h+6+e()*22}n(a.mesh({roughness:.8}))}{let a=new Fe(1700,360,150,34);a.rotateX(-je/2),a.translate(200,0,-300);let o=a.attributes.position,l=new Float32Array(o.count*3),c=(h,f)=>Math.sin(h*.011+1)*.5+Math.sin(h*.023+f*.013)*.3+Math.sin(h*.047-f*.03)*.14+Math.sin(h*.11+f*.09)*.06;for(let h=0;h<o.count;h++){let f=o.getX(h),u=o.getZ(h),d=qe(-120,-290,u)*(62+58*c(f,u))*(1+.35*qe(300,700,f));o.setY(h,Math.max(d,1)+(e()-.5)*4*qe(-130,-200,u));let p=Te("#4f9a4a").lerp(Te("#2f7d55"),ge(.5+c(f*2.3,u*2.1)*.9)).multiplyScalar(.85+e()*.3);l.set([p.r,p.g,p.b],h*3)}a.setAttribute("color",new Ce(l,3)),a.computeVertexNormals(),n(new Jt(a,Kd(t)))}{let a=new Ie,o=0,l=0,c=9;for(let g=0;g<c;g++){let y=g/c;a.add(we(.17-.075*y,.2-.075*y,1.02,8),g%2?"#a9825b":"#94704c",[1.5*y*y,.5+g*.97,0],[0,0,-.32*y])}let h=1.4,f=9;for(let g=0;g<13;g++){let y=g/13*je*2+g%2*.2,M=.25+.5*(g*7%5)/5,_=3.4+g*3%4*.25,E=[],b=[],x=11,S=T=>{let C=_*T*(1-.12*T);return[C,(1-M)*C*.55-1.05*(C*C)/_*.62*(1+M)]};for(let T=0;T<x;T++){let C=T/x,U=(T+1)/x,[A,D]=S(C),[F,k]=S(U),H=Z=>.78*Math.pow(Math.sin(je*Math.min(1,.12+Z*.88)),.7);for(let Z of[-1,1]){let q=[A,D,0],it=[F,k,0],dt=[Vn(A,F,.5)+.42,Math.min(D,k)-.24*H(C)-.05,Z*H((C+U)/2)],ht=[A+.38,D-.2*H(C)-.05,Z*H(C)*.96],kt=(j,ut,Mt)=>Z>0?E.push(...j,...Mt,...ut):E.push(...j,...ut,...Mt);kt(q,it,dt),kt(q,dt,ht)}}let I=new Se;I.setAttribute("position",new jt(E,3)),I.computeVertexNormals(),a.add(I,g%2?"#3fa34d":"#5dbb4e",[h,f,0],[0,y,0])}for(let g=0;g<4;g++)a.add($e(.16,8,6),"#7a5230",[h+Math.cos(g*1.6)*.25,f-.2,Math.sin(g*1.6)*.25]);let u=a.geo(),d=new ye({vertexColors:!0,roughness:.75,side:ke}),p=[];for(let g=-110;g<500;g+=7+e()*10)p.push([g,-35.5-e()*1.5,.85+e()*.45]);for(let g=-90;g<470;g+=22+e()*26)p.push([g,-24-e()*7,.8+e()*.35]);for(let g=0;g<90;g++)p.push([-200+e()*800,-60-e()*8,1+e()*.5]);let v=new Bn(u,d,p.length),m=new gn;p.forEach((g,y)=>{m.position.set(g[0],Math.max(_i(g[0],g[1]),1)-.2,g[1]),m.rotation.set(0,e()*7,0),m.scale.setScalar(g[2]),m.updateMatrix(),v.setMatrixAt(y,m.matrix)}),v.receiveShadow=!0,v.frustumCulled=!1,n(v)}{let a=new Ie,o=(l,c,h,f)=>{let u=_i(l,c);a.add(we(.035,.035,2.5,6),"#fff",[l,u+1.2,c],[.08,0,.06]);let d=new ha(1.45,.62,16,1,!0);a.add(d,h,[l+.12,u+2.45,c+.1],[.08,0,.06],[1,1,1],qv(h,f))};for(let l=0;l<170;l++){let c=-60+e()*470,h=-15-e()*16;if(c>172&&c<214&&h<-15||c>338&&c<392&&h<-13)continue;let f=Xs[e()*7|0],u=e()<.6?"#ffffff":Xs[e()*7|0];o(c,h,f,u);let d=_i(c+1.3,h+.6);a.add(Xt(.8,.03,1.8),Xs[e()*7|0],[c+1.3,d+.03,h+.6],[.08,e()*.8-.4,0]),e()<.4&&(a.add(Xt(.65,.08,1.3),"#fff",[c-1.2,d+.32,h+.7]),a.add(Xt(.65,.08,.8),"#fff",[c-1.2,d+.58,h-.25],[.75,0,0]))}for(let l=-40;l<400;l+=5){let h=_i(l,-2.2);a.add(we(.04,.04,1.3,6),"#fff",[l,h+.6,-2.2]);for(let f=0;f<5;f++){let u=(f+.5)/5,d=h+1.15-.28*Math.sin(je*u),p=new Se;p.setAttribute("position",new jt([-.3,0,0,.3,0,0,0,-.42,0,.3,0,0,-.3,0,0,0,-.42,0],3)),p.computeVertexNormals(),a.add(p,Xs[(f+(l/5|0)*5)%6],[l+5*u,d,-2.2],[(e()-.5)*.6,0,0])}}n(a.mesh({side:ke,roughness:.8}))}let s=[];{let a=new Ie;for(let o of[62,262]){let c=_i(o,-11);for(let h of[-1,1])for(let f of[-1,1])a.add(we(.09,.09,2.6,6),"#fff",[o+h*1.2,c+1.2,-11+f*1]);a.add(Xt(3.2,.16,2.8),"#e9e2d0",[o,c+2.4,-11]),a.add(Xt(2.3,1.7,1.9),"#ff5a4e",[o,c+3.3,-11-.3]),a.add(Xt(1.5,.8,.05),"#24414d",[o,c+3.5,-11+.67]),a.add(Xt(2.9,.15,2.7),"#fff",[o,c+4.25,-11-.1],[.08,0,0]),a.add(Xt(.05,1.2,.8),"#ffc83d",[o,c+4.9,-11])}for(let[o,l,c,h]of[[172,214,-16,9],[338,392,-14,11]]){let f=l-o,u=(o+l)/2,d=_i(u,c);for(let m=0;m<h;m++){a.add(Xt(f,.55+m*.55,.95),m%2?"#e9edf2":"#ffffff",[u,d+.2+(.55+m*.55)/2,c-m*.95]),a.add(Xt(f,.06,.4),m%2?"#1fb6d5":"#ff5a4e",[u,d+.2+.55+m*.55+.03,c-m*.95-.25]);for(let g=o+.6;g<l-.4;g+=.78+e()*.3)e()<.93&&s.push([g,d+.2+.55+m*.55,c-m*.95+.12])}let p=d+6.5+h*.55,v=c-h*.95;for(let m=o;m<=l+.1;m+=f/6)a.add(we(.12,.12,p-d,8),"#d5dbe2",[m,(p+d)/2,v]);for(let m=0;m<14;m++)a.add(Xt(f/14,.12,h*1.05),m%2?"#ffffff":"#ff5a4e",[o+f*(m+.5)/14,p,v+h*.42],[-.1,0,0])}n(a.mesh({roughness:.7}))}{let a=new Ie;a.add(Xt(12,.35,19.6),"#f4f6f8",[-6,Ve-.18,17.25]),a.add(Xt(12.1,.5,19.8),"#1b2a41",[-6,Ve-.62,17.25]);for(let l=0;l<4;l++)for(let c of[8.2,14.2,20.2,26.3])a.add(we(.3,.3,8,10),"#c9d2dc",[-11+l*3.6,-1.6,c]);for(let[l,c]of Dr.map((h,f)=>[h,Jd[f]])){let h=[];for(let d=0;d<24;d++){let p=d/24*12.6,v=(d+1)/24*12.6,m=Ve*(1-qe(0,12.5,p))-.03,g=Ve*(1-qe(0,12.5,v))-.03;for(let[y,M,_]of[[l-1.5,l+1.5,0]])h.push(p,m,y,v,g,M,v,g,y,p,m,y,p,m,M,v,g,M)}let u=new Se;u.setAttribute("position",new jt(h,3)),u.computeVertexNormals(),a.add(u,"#ffffff",[0,0,0],[0,0,0],[1,1,1],(d,p,v)=>Te(c));for(let d of[-1.55,1.55])for(let p=0;p<24;p++){let v=(p+.5)/24*12.6,m=Ve*(1-qe(0,12.5,v)),g=Math.atan2(Ve*(qe(0,12.5,v+.3)-qe(0,12.5,v-.3)),.6);a.add(Xt(.58,.34,.22),p%2?"#fff":c,[v,m+.08,l+d],[0,0,-g])}a.add(Xt(11,.03,2.6),c,[-6,Ve+.01,l]),a.add(Xt(.3,.035,2.6),"#fff",[-1.9,Ve+.015,l])}for(let l of[7.7,26.8])a.add(Xt(.35,5.4,.35),"#1b2a41",[-.9,Ve+2.7,l]);a.add(Xt(.5,1.5,19.4),"#1b2a41",[-.9,Ve+5.6,17.25]);for(let l=0;l<7;l++)a.add(Xt(.06,1.05,.06),"#fff",[-11.8+l*1.9,Ve+.5,7.6]),a.add(Xt(.06,1.05,.06),"#fff",[-11.8+l*1.9,Ve+.5,26.9]);for(let l of[7.6,26.9])a.add(Xt(11.6,.07,.07),"#fff",[-6.1,Ve+1.02,l]);n(a.mesh({roughness:.5}));for(let l of[-1,1]){let c=n(new Jt(new Fe(8.6,1.2),new ye({map:qa("SPLASH GP",8.6,1.2,"#1b2a41","#ffffff"),roughness:.5})));c.position.set(-.9+l*.27,Ve+5.6,17.25),c.rotation.y=l*je/2}let o=new Ie;o.add(Xt(3,.2,18),"#c79a66",[-10.5,1.9,-1.4]);for(let l=0;l<6;l++)for(let c of[-1.3,1.3])o.add(we(.12,.12,4,6),"#8d6a45",[-10.5+c,0,-8+l*2.6]);n(o.mesh())}let r=[];for(let a=0;a<3;a++)for(let o of[1]){let l=new ye({color:"#200",emissive:"#000",roughness:.3});for(let c of[-1,1])n(new Jt($e(.34,20,14),l)).position.set(-.9+c*.28,Ve+4.45,17.25+(a-1)*.95);r.push(l)}{let a=new Ie;a.add(Xt(.5,.95,3.1),"#0c1220",[-.9,Ve+4.45,17.25]),n(a.mesh())}for(let a of Ni)for(let[o,l]of a.zs.map((c,h)=>[c,a.zs.length>1?Jd[h+1]:"#7a5cff"])){let c=new Ie,h=18,f=a.x1-a.x0,u=a.w,d=Math.sign(f),p=y=>a.h*Math.pow(Math.max(y,0),1.6),v=Te(l),m=Te("#fff");{let y=new Se,M=a.x0-d*lc,_=-.04-.4*lc;y.setAttribute("position",new jt([M,_,o-u,M,_,o+u,a.x0,-.04,o+u,M,_,o-u,a.x0,-.04,o+u,a.x0,-.04,o-u],3)),y.computeVertexNormals(),c.add(y,"#fff")}for(let y=0;y<h;y++){let M=y/h,_=(y+1)/h,E=a.x0+f*M,b=a.x0+f*_,x=p(M)-.04,S=p(_)-.04,I=[],T=(U,A,D,F)=>I.push(...U,...A,...D,...U,...D,...F);T([E,x,o-u],[E,x,o+u],[b,S,o+u],[b,S,o-u]),T([E,-1,o+u],[b,-1,o+u],[b,S,o+u],[E,x,o+u]),T([b,-1,o-u],[E,-1,o-u],[E,x,o-u],[b,S,o-u]),y==h-1&&T([b,-1,o+u],[b,-1,o-u],[b,S,o-u],[b,S,o+u]);let C=new Se;C.setAttribute("position",new jt(I,3)),C.computeVertexNormals(),c.add(C,l,[0,0,0],[0,0,0],[1,1,1],()=>y%6<3?v:m)}for(let y of[-1,1])for(let M=0;M<h;M++){let _=(M+.5)/h,E=Math.atan(a.h*1.6*Math.pow(_,.6)/f);c.add(we(.17,.17,Math.abs(f)/h*1.15,10),M%2?"#ffc83d":"#fff",[a.x0+f*_,p(_)+.06,o+y*u],[0,0,je/2+E])}c.add(we(.17,.17,2*u,10),"#ffc83d",[a.x1,a.h-.02,o],[je/2,0,0]);let g=c.mesh({roughness:.4,side:ke});n(g);for(let y of[-1,1]){let M=n(new Jt(new Fe(4.2,.85),new ye({map:qa("SEND IT",4.2,.85,l,"#fff"),roughness:.4})));M.position.set(a.x1-2.3*d,.62,o+y*(u+.02)),M.rotation.y=y<0?je:0}}{let a=new Ie,o=ii-ei,l=ii+ei,c=8.2,h=.95,f=(d,p,v)=>{for(let m=0;m<v;m++){let g=(m+.5)/v,y=[0,1,2].map(_=>Vn(d[_],p[_],g)),M=Math.hypot(...[0,1,2].map(_=>p[_]-d[_]))/v;a.add(we(h,h,M*1.02,20),m%2?"#ffffff":"#ff5a4e",y,d[1]==p[1]?[je/2,0,0]:[0,0,0])}};f([ee,-1,o],[ee,c,o],7),f([ee,-1,l],[ee,c,l],7);for(let d of[o,l])a.add($e(h*1.06,20,14),"#ffc83d",[ee,c+.3,d]);f([ee,c+.3,o],[ee,c+.3,l],11),n(a.mesh({roughness:.35}));let u=Ki(1024,128,(d,p,v)=>{for(let m=0;m<32;m++)for(let g=0;g<4;g++)d.fillStyle=(m+g)%2?"#111":"#fff",d.fillRect(m*32,g*32,32,32)});for(let d of[-1,1]){let p=n(new Jt(new Fe(9.4,1.5),new ye({map:qa("FINISH",9.4,1.5,"#1b2a41","#fff"),roughness:.4})));p.position.set(ee+d*1.02,c+.35,(o+l)/2),p.rotation.y=d*je/2,p=n(new Jt(new Fe(19,1),new ye({map:u,roughness:.5}))),p.position.set(ee+d*.3,c-1.15,(o+l)/2),p.rotation.y=d*je/2}}{let a=new ye({map:Ki(64,512,l=>{for(let c=0;c<4;c++)for(let h=0;h<32;h++)l.fillStyle=(c+h)%2?"#15171c":"#fff",l.fillRect(c*16,h*16,16,16)}),roughness:.5}),o=n(new Jt(new Fe(1.6,19,1,28),a));o.rotation.x=-je/2,o.position.set(ee,.3,ii),o.renderOrder=3,i.userData.line=o}{let a=new Ie;a.add($e(.55,16,12),"#ff7a1a",[0,.2,0],[0,0,0],[1,1.1,1]),a.add(we(.56,.56,.2,16),"#fff",[0,.3,0]);let o=(c,h)=>{let f=cc.map((d,p)=>[...d,p]).filter(d=>d[2]==h),u=new Bn(c.geo(),new ye({vertexColors:!0,roughness:.35}),f.length);return u.castShadow=!0,u.frustumCulled=!1,n(u),{I:u,pos:f}},l=new Ie;l.add(we(.34,.62,1.5,14),"#ffd21f",[0,.75,0]),l.add(we(.49,.53,.3,14),"#fff",[0,.75,0]),l.add(we(.72,.72,.24,16),"#15223a",[0,.08,0]),l.add($e(.2,10,8),"#ff5a4e",[0,1.62,0]),i.userData.buoys=[o(a,0),o(l,1)]}{let a=Ki(512,160,(h,f,u)=>{h.fillStyle="#fff",h.fillRect(0,0,f,u),h.fillStyle="#ff3b30";for(let d=-1;d<5;d++){let p=d*118;h.beginPath(),h.moveTo(p,0),h.lineTo(p+60,0),h.lineTo(p+120,u/2),h.lineTo(p+60,u),h.lineTo(p,u),h.lineTo(p+60,u/2),h.fill()}}),o=new ye({map:a,roughness:.5}),l=new Ie,c=new Ie;i.userData.chev=[];for(let h of[34,46,58,70,82,94,vn-398,vn-386,vn-374,vn-362,vn-350,vn-338]){let f=dn(h),u=-(ei+3.2),d=f.x-f.tz*u,p=f.z+f.tx*u,v=Math.atan2(-f.tx,-f.tz)+je/2+je/2*0,m=new di,g=new Jt(new Fe(5.2,1.6),o);g.position.y=1.75,g.castShadow=!0,m.add(g);let y=new Ie;y.add(Xt(5.4,1.8,.12),"#15223a",[0,1.75,-.08]);for(let M of[-1,1])y.add(we(.62,.62,1.5,14),"#ffc83d",[M*1.7,.12,-.1],[0,0,je/2]);for(let M of[-1,1])y.add(we(.07,.07,1.2,8),"#15223a",[M*1.7,.6,-.1]);m.add(y.mesh()),m.position.set(d,0,p),m.rotation.y=Math.atan2(-f.tz*1,f.tx*1),m.lookAt(f.x-f.tx*9,0,f.z-f.tz*9),m.userData.b=[d,p],n(m),i.userData.chev.push(m)}}{let o=dn(214),l=new Ie,c=7.6,h=.85,f=ei,u=(p,v,m)=>{for(let g=0;g<m;g++){let y=(g+.5)/m,M=[0,1,2].map(E=>Vn(p[E],v[E],y)),_=Math.hypot(...[0,1,2].map(E=>v[E]-p[E]))/m;l.add(we(h,h,_*1.02,18),g%2?"#ffffff":"#1fb6d5",M,p[1]==v[1]?[je/2,0,0]:[0,0,0])}};u([0,-1,-f],[0,c,-f],7),u([0,-1,f],[0,c,f],7),u([0,c+.3,-f],[0,c+.3,f],13);for(let p of[-f,f])l.add($e(h*1.06,18,12),"#ffc83d",[0,c+.3,p]);let d=n(l.mesh({roughness:.35}));for(let p of[-1,1]){let v=new Jt(new Fe(11,1.6),new ye({map:qa("CORAL COLA",11,1.6,"#ff5a4e","#fff"),roughness:.4}));v.position.set(p*.92,c+.35,0),v.rotation.y=p*je/2,d.add(v)}d.position.set(o.x,0,o.z),d.rotation.y=Math.atan2(-o.tz,o.tx)}{let a=new Ie,o="#ffd21f";a.add($e(1,36,24),o,[0,1.05,0],[0,0,0],[2.5,1.45,1.9]),a.add($e(1,20,14),o,[-2.15,1.75,0],[0,0,.75],[1,.5,.8]),a.add($e(1,32,22),o,[1.35,3.05,0],[0,0,0],[1.25,1.2,1.2]);for(let c of[-1,1])a.add($e(1,20,14),"#f5bf0e",[-.25,1.45,c*1.72],[c*.2,0,.12],[1.25,.72,.32]),a.add($e(.2,14,10),"#101318",[2.25,3.35,c*.62]),a.add($e(.07,8,6),"#fff",[2.41,3.43,c*.62]);a.add($e(1,20,12),"#ff7a1a",[2.55,2.85,0],[0,0,-.12],[.75,.2,.62]),a.add($e(1,20,12),"#f06a10",[2.45,2.66,0],[0,0,.1],[.6,.15,.5]),a.add(we(.95,1,.12,24),"#ff5a4e",[.95,2.25,0],[0,0,-.25]);let l=n(a.mesh({roughness:.28}));l.position.set(205,0,45),l.scale.setScalar(2.1),l.rotation.y=-2.2,i.userData.duck=l}{let a=new Ie,o=(c,h,f,u)=>{let d=new zn(1,.62,1,4,1);d.rotateY(je/4);let p=(v,m,g,y)=>{let M=new O(...g).multiplyScalar(f).applyAxisAngle(new O(0,1,0),u);a.add(v,m,[c+M.x,M.y,h+M.z],[0,u,0],y.map(_=>_*f))};p(d,"#fff",[0,.7,0],[7,2,2.6]),p(Xt(1,1,1),"#1b2a41",[0,1.35,0],[9.6,.2,3.5]),p(Xt(1,1,1),"#fff",[-.6,2.5,0],[5,1.6,2.6]),p(Xt(1,1,1),"#24506a",[-.5,2.6,0],[5.1,.7,2.7]),p(Xt(1,1,1),"#fff",[-1,3.6,0],[3.2,.8,2.2])};o(120,104,1.1,.2),o(215,112,1.6,-.3),o(330,108,1.2,.15),o(20,100,1.3,.5),o(452,96,1.5,1.2),o(262,120,1.2,.1);for(let c=0;c<9;c++){let h=-150+c*85+e()*40,f=170+e()*160,u=1.3+e(),d=new Se;d.setAttribute("position",new jt([0,1,0,0,13,0,6,1.6,0,0,1,0,-4.5,1.6,0,0,11,0],3)),d.computeVertexNormals(),a.add(d,Xs[c%7],[h,0,f],[0,e()-.5,0],[u,u,u]),a.add(Xt(9,1.2,2),"#fff",[h,.5,f],[0,0,0],[u,u,u])}n(a.mesh({roughness:.45,side:ke}));let l=new Ie;for(let[c,h,f,u,d]of[[900,-60,260,95,150],[-520,-80,240,80,150],[1050,190,150,45,70],[-760,330,170,50,80]]){let p=new ya(1,14);p.deleteAttribute("uv"),p.deleteAttribute("normal"),p=Dd(p,1e-4);let v=p.attributes.position;for(let m=0;m<v.count;m++){let g=new O().fromBufferAttribute(v,m);g.multiplyScalar(1+.12*Math.sin(g.x*9+c)*Math.sin(g.z*8)+.05*Math.sin(g.x*23)*Math.sin(g.y*19+h)*Math.sin(g.z*21)),v.setXYZ(m,g.x,g.y,g.z)}p.computeVertexNormals(),l.add(p,"#3f8f55",[c,-4,h],[0,0,0],[f,u,d],(m,g)=>g*u<7?Te("#d9c39a"):Te("#3f8f55").lerp(Te("#6bb35a"),ge(Math.sin(m*31)*Math.sin(g*27)*.5+.5)))}{let c=l.mesh();c.material=Kd(t),c.castShadow=!1,n(c)}}{let o=[["ISLA BRAVA","#ff5a4e","#fff"],["SPLASH GP","#1b2a41","#fff"],["HOLD ON TIGHT","#ffc83d","#1b2a41"],["CORAL COLA","#fff","#ff5a4e"],["SEA YOU THERE","#17b3d6","#fff"]].map(l=>new ye({map:qa(l[0],6,.95,l[1],l[2]),roughness:.7,side:ke}));for(let l=0,c=20;c<395;l++,c+=6.6){let h=n(new Jt(new Fe(6,.95),o[l%5]));h.position.set(c,_i(c,-1.4)+.5,-1.4),h.castShadow=!0}}return{lights:r,seats:s}}var qs=i=>i.toFixed(6),Qd=`float sd(float z){return .12+.88*smoothstep(-1.,16.,z)+.55*smoothstep(40.,72.,z);}
vec3 wv(vec2 p,float s){float h=0.;vec2 g=vec2(0.);float a;
${tu.map(i=>`a=${qs(i[0])}*p.x+${qs(i[1])}*p.y-${qs(i[3])}*s;h+=${qs(i[2])}*sin(a);g+=${qs(i[2])}*cos(a)*vec2(${qs(i[0])},${qs(i[1])});`).join(`
`)}
return vec3(h,g)*sd(p.y);}
float shoreW(float x){return sin(x*.035)*1.2+sin(x*.011+1.)*1.5;}`,Ui=new O(-.42,.62,.6).normalize(),tp="uniform sampler2D skyT;vec3 skyC(vec3 d){float v=clamp(d.y,0.,1.);return textureLod(skyT,vec2(atan(d.z,d.x)/6.2831853+.5,sqrt(v)),0.).rgb;}";function ep(i,t){let e=new Je(2048,512,{type:sn,wrapS:hs,depthBuffer:!1}),n=new nn({uniforms:{n:{value:t},sun:{value:Ui}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D n;uniform vec3 sun;
 float N(vec2 p){return texture2D(n,p).r;}
 float dens(vec2 a,float b){ // a azimuth coords, b elevation 0..1
  float base=N(vec2(a.x*2.,b*1.4+.1))*.62+texture2D(n,vec2(a.x*7.,b*5.)).g*.30+texture2D(n,vec2(a.x*21.,b*15.)).r*.14;
  float cover=N(vec2(a.x+.37,.2))*.55+.28;float band=smoothstep(.015,.07,b)*(1.-smoothstep(.16,.42,b));
  return smoothstep(.74,.90,base*(.55+cover)+band*.17);}
 void main(){float az=(u.x-.5)*6.2831853,e=u.y*u.y;float c=sqrt(max(0.,1.-e*e));vec3 d=vec3(cos(az)*c,e,sin(az)*c);
 vec3 col=mix(vec3(.60,.82,.95),vec3(.10,.36,.82),pow(e,.52));col=mix(col,vec3(.86,.93,.97),exp(-e*16.)*.75);
 float s=max(dot(d,sun),0.);col+=vec3(1.,.85,.6)*(pow(s,8.)*.12+pow(s,90.)*.5);
 float k=dens(vec2(u.x,0.),e);float k2=dens(vec2(u.x+.003,0.),e+.022);float lit=clamp(1.-k2*.62+.15*(1.-k),0.,1.);
 vec3 cc=mix(vec3(.62,.72,.84),vec3(1.12,1.08,1.02),lit);cc=mix(cc,vec3(.86,.93,.97),exp(-e*22.)*.6);
 col=mix(col,cc,k*.96);
 col+=vec3(14.,12.,9.)*smoothstep(.9993,.9998,s);
 gl_FragColor=vec4(col,1.);}`,depthTest:!1}),s=new Jt(new Fe(2,2),n),r=new pi;r.add(s),s.frustumCulled=!1,i.setRenderTarget(e),i.render(r,new gi),i.setRenderTarget(null);let a=new Jt(new qi(3e3,48,24),new nn({side:xn,depthWrite:!1,uniforms:{skyT:{value:e.texture}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:tp+"varying vec3 d;void main(){gl_FragColor=vec4(skyC(normalize(d)),1.);}"}));return a.frustumCulled=!1,a.renderOrder=-10,{tex:e.texture,dome:a}}function np(i,t,e,n,s=300){let r=s,a=new Se,o=[],l=[],c=d=>{let p=d/s*2-1;return Math.sign(p)*(Math.abs(p)*38+Math.pow(Math.abs(p),7)*2600)};for(let d=0;d<=s;d++)for(let p=0;p<=s;p++)o.push(c(p),0,c(d));for(let d=0;d<s;d++)for(let p=0;p<s;p++){let v=d*(s+1)+p;l.push(v,v+s+1,v+1,v+1,v+s+1,v+s+2)}a.setAttribute("position",new jt(o,3)),a.setIndex(l);let h={s:{value:0},c:{value:new O},nT:{value:i.noise},nM:{value:i.normal},skyT:{value:t},foamT:{value:e.texture},fo:{value:new me},reT:{value:n.texture},res:{value:new pt},sun:{value:Ui},useR:{value:1},sh:{value:[0,1,2,3].map(()=>new me)}},f=new nn({uniforms:h,transparent:!0,vertexShader:Qd+`uniform float s;uniform vec3 c;varying vec3 wp;uniform sampler2D foamT;uniform vec4 fo;
 void main(){vec3 p=position;p.xz+=c.xz;vec3 w=wv(p.xz,s);float far=1.-smoothstep(120.,500.,length(position.xz));p.y=w.x*far;vec2 fu=(p.xz-fo.xy)/fo.zw;if(fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.)p.y+=(texture2D(foamT,fu).g)*.55;wp=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:Qd+tp+`uniform float s;varying vec3 wp;uniform sampler2D nT,nM,foamT,reT;uniform vec4 fo;uniform vec2 res;uniform vec3 sun;uniform vec4 sh[4];uniform float useR;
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
  vec3 body=mix(vec3(.16,.80,.74),vec3(.015,.50,.60),smoothstep(.2,2.2,dep));body=mix(body,vec3(.006,.25,.44),smoothstep(2.,9.,dep));body=mix(body,vec3(.004,.13,.32),smoothstep(9.,40.,dep));
  float ca=texture2D(nT,p*.11+s*vec2(.02,.015)+N.xz*.05).b*texture2D(nT,p*.13-s*vec2(.018,.02)).b;body+=vec3(.5,.8,.6)*ca*.55*(1.-smoothstep(.3,3.,dep))*f2;
  float cr=clamp(w.x*2.2+.35,0.,1.);body*=.78+.42*cr;body+=vec3(.0,.16,.13)*pow(clamp(1.-N.y,0.,1.)*3.,1.)*max(dot(V,-sun)+.6,0.);
  float shd=1.;for(int i=0;i<4;i++){vec2 d=(p-sh[i].xy)/sh[i].z;shd*=1.-sh[i].w*exp(-dot(d,d)*1.6);}body*=shd;
  vec3 col=mix(body*.92,rf,F);
  vec3 H=normalize(V+sun);float nh=max(dot(N,H),0.);col+=vec3(1.,.93,.8)*(pow(nh,420.)*9.+pow(nh,60.)*.22)*shd*(1.-smoothstep(300.,1400.,D)*.6);
  // foam
  float n1=texture2D(nT,p*.21+N.xz*.02).r,n2=texture2D(nT,p*.55+s*.02).b,n3=texture2D(nT,p*.9).g;
  float fo1=smoothstep(.0,.55,fm*1.55-(1.-n2)*.55-(1.-n1)*.45*(1.-fm));fo1=max(fo1,smoothstep(.72,1.,fm)*(.75+.25*n3));
  float lap=sin(p.x*.13+s*.9)*.35+sin(s*.8+p.x*.031)*.55;float sf=q-lap;
  float edge=(1.-smoothstep(.0,.55+n1*.9,abs(sf-.25)))*smoothstep(.25,.6,n2*.5+n1*.6);
  float br=0.;for(int i=0;i<2;i++){float o=4.5+float(i)*4.6-mod(s*.75,4.6);float ln=sin(p.x*.06+float(i)*2.+floor(s*.75/4.6))*1.1;br+=(1.-smoothstep(0.,.9,abs(q-o-ln)))*smoothstep(.52,.74,n1*.55+n2*.45)*smoothstep(9.,3.,q);}
  float wc=smoothstep(.30,.42,w.x+n1*.13-.02)*smoothstep(.45,.8,n2)*.55*smoothstep(14.,26.,p.y);
  float fa=clamp(max(max(fo1,edge),max(br*.8,wc)),0.,1.);
  col=mix(col,vec3(.93,.97,.98)*(.72+.38*max(dot(N,sun),0.))*mix(.75,1.,shd),fa);
  float fog=1.-exp(-D*.00065);col=mix(col,vec3(.70,.86,.95),fog*.85);
  float al=max(smoothstep(-.35,2.6,sf)*.72+.28*smoothstep(-.3,.2,sf),fa*step(-.6,sf));
  gl_FragColor=vec4(col,al);}`}),u=new Jt(a,f);return u.frustumCulled=!1,u.renderOrder=2,{M:u,U:h}}var es=(i,t,e)=>new O(i,t,e),ru=7,Ys=96,Mc=4,qn=2*Math.PI/Mc,Yv=[i=>{let t=Math.max(0,Math.sin(i*qn*4));return{hl:[.42,1.88+.08*t,.05],hr:[-.42,1.88+.08*t,.05],j:t*.24}},i=>({hl:[.42+.16*Math.sin(i*qn*6),1.85,.08],hr:[-.34,.95,.12],j:Math.max(0,Math.sin(i*qn*3))*.06}),i=>{let t=.03+.12*Math.abs(Math.sin(i*qn*5));return{hl:[t,1.3,.32],hr:[-t,1.3,.32],j:0}},i=>({hl:[.33,.92,.12],hr:[-.32,1.7+.18*Math.sin(i*qn*5),.12],j:Math.max(0,Math.sin(i*qn*5))*.1}),i=>{let t=Math.abs(Math.sin(i*qn*3));return{hl:[.22,1.86+.06*t,.12],hr:[-.22,1.86+.06*t,.12],j:t*.12}},i=>({hl:[.24,.92,.04],hr:[-.38+.1*Math.sin(i*qn*5),1.82,.08],j:0}),i=>({hl:[.36+.18*Math.sin(i*qn*4),1.84,.08],hr:[-.3,.98,.14],j:Math.max(0,Math.sin(i*qn*4))*.12})];function Zv(){let i=new Float32Array(42*ru*Ys*4),t=new te,e=0;for(let s=0;s<ru;s++)for(let r=0;r<Ys;r++){let a=r/Ys*Mc,o=Yv[s](a),l=.05*Math.sin(a*qn*2),c=o.j*.35,h=yc({pelvis:es(l*.5,.815-(o.j<.01?.03*Math.abs(Math.sin(a*qn*2)):0)+o.j,0),pr:[.02,0,l],cr:[-.04,0,-l],hr:[-.06,.25*Math.sin(a*qn),l*1.5],hl:es(o.hl[0],o.hl[1]+o.j,o.hl[2]),hrh:es(o.hr[0],o.hr[1]+o.j,o.hr[2]),fl:es(.11,.08-c*.3+o.j,-c),fr:es(-.11,.08-c*.1+o.j,-c*.6),el:es(.8,-.35,-.55),er:es(-.8,-.35,-.55),kl:es(.1,0,1),kr:es(-.1,0,1),fp:c*2,fy:.25},t);for(let f of h){let u=f.elements;for(let d=0;d<3;d++)i[e++]=u[d],i[e++]=u[4+d],i[e++]=u[8+d],i[e++]=u[12+d]}}let n=new jn(i,42,ru*Ys,un,tn);return n.needsUpdate=!0,n}var au=12,$v=i=>`${i?"uniform float bone;uniform float colI;varying vec3 vCol;":"attribute vec4 bI,bW;"}attribute float aId;uniform highp sampler2D bT,pT;uniform float uT;varying vec3 vRest;flat varying vec4 q0,q1,q2,q3,q4,q5;int pRow;
mat4 bM(float b){int x=int(b)*3;vec4 a=texelFetch(bT,ivec2(x,pRow),0),c=texelFetch(bT,ivec2(x+1,pRow),0),d=texelFetch(bT,ivec2(x+2,pRow),0);
return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 sk;void rig(){int y=int(aId);vec4 P=texelFetch(pT,ivec2(6,y),0),M=texelFetch(pT,ivec2(7,y),0);pRow=int(M.y)*${Ys}+int(mod((uT*M.w+M.z)*${(Ys/Mc).toFixed(1)},${Ys}.));
${i?"sk=bM(bone);":"sk=bM(bI.x)*bW.x;if(bW.y>0.)sk+=bM(bI.y)*bW.y;if(bW.z>0.)sk+=bM(bI.z)*bW.z;if(bW.w>0.)sk+=bM(bI.w)*bW.w;"}
float c=cos(P.w)*M.x,s=sin(P.w)*M.x;sk=mat4(c,0.,-s,0., 0.,M.x,0.,0., s,0.,c,0., P.x,P.y,P.z,1.)*sk;}`;function ip(i,t,e,n){let s=Zv(),r=Ba(99),a=[],o=_=>_[r()*_.length|0],l=["#f0ae80","#dd9560","#c98a5b","#a9683c","#7d4a2a","#5b341f","#f3b98c"],c=["#1c1210","#2a1a12","#4a2a17","#7a4a22","#d9a94e","#b5522a","#111"],h=["#ff5a4e","#ffc83d","#17b3d6","#ffffff","#ff7fb0","#2fbf87","#6a55e0","#ff8a2a","#103a5c","#e9f56a"],f=(_,E,b)=>{let x=r()<.5?1:0,S=Te(o(l)),I=x?r()<.55?3:r()<.5?4:r()<.5?1:2:r()<.42?0:r()<.35?1:r()<.5?2:5,T=x&&(I==4||r()<.6)?1:0,C=Te(o(h)),U=Te(o(h)),A=Te(o(h));x&&I==3&&r()<.7&&(U=C.clone()),A.equals(C)&&(A=Te("#fff"));let D=o(x?[2,2,3,3,4,5]:[0,0,0,1,5]),F=r(),k=F<.14?1:F<.28?2:0;k&&(D==5||D==1||D==4)&&(D=x?2:0),a.push({x:_,y:E,z:b,fem:x,sk:S,top:I,bot:T,t:C,b:U,a:A,h:D,hat:k,hc:Te(S.r<.35?o(["#120c0a","#1c1210"]):o(c)),gl:r()<.3,act:o([0,0,0,1,1,2,2,3,3,4,5,6]),ph:r()*Mc,sp:.85+r()*.35,sc:(x?.95:1.02)*(.95+r()*.1),pat:r(),eye:r()<.3?1:0,mo:.35+r()*.6,hcol:Te(o(h)),off:[r(),r()],rank:r(),ry:ge(Math.atan2((r()-.5)*30,17-b),-1,1)+(r()-.5)*.5})};for(let _ of e.seats)f(_[0],_[1],_[2]);let u=_=>Math.exp(-(((_-190)/34)**2))+Math.exp(-(((_-355)/36)**2))+.75*Math.exp(-(((_-5)/30)**2))+.35;{let _=[],E=0;for(;_.length<1250&&E++<4e4;){let b=-50+r()*460,x=-3-Math.pow(r(),1.25)*(r()<.8?10:22);r()>u(b)||(b>170&&b<216||b>336&&b<394)&&x<-13||[62,262].some(S=>Math.abs(b-S)<2.4&&Math.abs(x+11)<2.4)||_.some(S=>(S[0]-b)**2+(S[1]-x)**2<.62)||(_.push([b,x]),f(b,_i(b,x),x))}for(let b=0;b<60;b++){let x=-30+r()*420,S=1+r()*2.4;f(x,_i(x,S),S)}for(let b=0;b<16;b++)f(-11.5+r()*8,2.71,(b%2?8.3:26.1)+r()*.4)}let d=a.length,p=new Float32Array(au*d*4);a.forEach((_,E)=>{p.set([_.sk.r,_.sk.g,_.sk.b,_.top,_.t.r,_.t.g,_.t.b,_.bot,_.b.r,_.b.g,_.b.b,_.mo,_.a.r,_.a.g,_.a.b,0,_.off[0],_.off[1],_.pat,0,0,0,_.eye,.15,_.x,_.y,_.z,_.ry,_.sc,_.act,_.ph,_.sp,_.hc.r,_.hc.g,_.hc.b,1,_.hcol.r,_.hcol.g,_.hcol.b,1,1,1,1,1,.95,.87,.68,1],E*au*4)});let v=new jn(p,au,d,un,tn);v.needsUpdate=!0;let m={bT:{value:s},pT:{value:v},uT:{value:0},nT:{value:t.noise}},g=[],y=(_,E)=>{let b=_?new ps({depthPacking:Na}):new ye({roughness:.6});return _&&(b.side=ke),b.onBeforeCompile=x=>{Object.assign(x.uniforms,m),E&&(x.uniforms.bone={value:E.bone},x.uniforms.colI={value:E.col}),x.vertexShader=$v(!!E)+`
`+(E&&!_?`attribute vec3 vc;
`:"")+x.vertexShader.replace("#include <beginnormal_vertex>","rig();vec3 objectNormal=mat3(sk)*normal;").replace("#include <begin_vertex>",(_?"rig();":"")+"vec3 transformed=(sk*vec4(position,1.)).xyz;vRest=position;"+(E?_?"":"vCol=vc*texelFetch(pT,ivec2(int(colI),int(aId)),0).rgb;":"{int y=int(aId);q0=texelFetch(pT,ivec2(0,y),0);q1=texelFetch(pT,ivec2(1,y),0);q2=texelFetch(pT,ivec2(2,y),0);q3=texelFetch(pT,ivec2(3,y),0);q4=texelFetch(pT,ivec2(4,y),0);q5=texelFetch(pT,ivec2(5,y),0);}")),_||(x.fragmentShader=(E?"varying vec3 vCol;":"uniform sampler2D nT;varying vec3 vRest;flat varying vec4 q0,q1,q2,q3,q4,q5;"+su)+`
`+x.fragmentShader.replace("#include <color_fragment>",E?"diffuseColor.rgb=vCol;":"float ro;diffuseColor.rgb=paint(vRest,ro);"))},b.customProgramCacheKey=()=>"cr"+!!_+!!E,b},M=(_,E,b,x)=>{let S=new Yi;S.index=_.index;for(let C in _.attributes)S.setAttribute(C=="color"?"vc":C,_.attributes[C]);x&&!S.attributes.vc&&S.setAttribute("vc",new Ce(new Float32Array(_.attributes.position.count*3).fill(1),3));let I=new Qn(new Float32Array(E),1);I.setUsage(Ji),S.setAttribute("aId",I),S.instanceCount=0;let T=new Jt(S,y(0,x));return b&&(T.castShadow=!0,T.customDepthMaterial=y(1,x)),T.receiveShadow=!0,T.frustumCulled=!1,T.ids=I,T.max=E,i.add(T),g.push(T),T};return{P:a,U:m,all:g,add:M,tick(_){m.uT.value=_},build:[()=>{Dn.b0=[0,1].map(_=>M(Ms(!!_,.0235,!1),90,!0))},()=>{Dn.b1=[0,1].map(_=>M(Ms(!!_,.04,!1),420,!0)),Dn.b2=[0,1].map(_=>M(Ms(!!_,.055,!1),700,!1)),Dn.b3=[0,1].map(_=>M(Ms(!!_,.082,!1),900,!1)),Dn.b4=[0,1].map(_=>M(Ms(!!_,.115,!1),1400,!1))},()=>{let _=["short","spiky","long","pony","bun","afro"],E=(I,T=8)=>({bone:3,col:I??T});Dn.h0=_.map(I=>M(Xa(I,.029),300,!0,E())),Dn.h1=_.map(I=>M(Xa(I,.06),900,!1,E()));let b=vc(.022);b.rotateX(-.95),b.translate(0,1.63,-.2),Dn.tail=M(b,300,!1,E());let x=I=>{let T=new Ie;return I(T),T.geo()};Dn.gl=M(x(I=>{for(let T of[-1,1])I.add($e(1,12,8),"#101014",[T*.068,1.522,.15],[0,T*.28,0],[.057,.046,.03]),I.add(Xt(.012,.014,.17),"#fff",[T*.178,1.53,.06],[0,T*.05,0]);I.add(Xt(.05,.012,.012),"#fff",[0,1.53,.178])}),400,!1,{bone:3,col:10}),Dn.sh=M(x(I=>{I.add(we(.15,.195,.17,18),"#fff",[0,1.7,-.015],[-.1,0,0]),I.add(we(.33,.345,.018,20),"#fff",[0,1.625,-.02],[-.1,0,0]),I.add(we(.199,.202,.045,18),"#444",[0,1.648,-.02],[-.1,0,0])}),500,!0,{bone:3,col:11}),Dn.cap=M(x(I=>{I.add(new qi(1,16,8,0,7,0,Math.PI/2),"#fff",[0,1.575,-.005],[-.08,0,0],[.196,.165,.196]),I.add(we(.13,.13,.016,16),"#fff",[0,1.585,.19],[.12,0,0],[1,1,1.05])}),500,!0,{bone:3,col:9});let S=I=>x(C=>{C.add(we(.01,.01,.8,6),"#fff",[I*1,1.235,.03],[0,0,Math.PI/2]);for(let U of[-1,1]){let A=new Fe(.34,.5,1,6),D=A.attributes.position;for(let F=0;F<D.count;F++)D.setZ(F,Math.sin(D.getY(F)*11)*.035);A.computeVertexNormals(),C.add(A,"#fff",[I*1.23,.9750000000000001,.03],[0,U>0?0:Math.PI,0])}});Dn.fr=M(S(-1),320,!1,{bone:7,col:9}),Dn.fl=M(S(1),320,!1,{bone:5,col:9})}],cull(_,E,b){let x=Dn,S=new Ai,I=b<.5?2:b<.8?1.35:1;if(!x.fr)return;for(let C of g)C.geometry.instanceCount=0;let T=(C,U)=>{let A=C.geometry;A.instanceCount<C.max&&(C.ids.array[A.instanceCount++]=U)};for(let C=0;C<d;C++){let U=a[C],A=U.x-E.x,D=U.z-E.z,F=Math.sqrt(A*A+D*D);if(F>290||F<1||U.rank>b||(S.center.set(U.x,U.y+1,U.z),S.radius=6,!_.intersectsSphere(S)))continue;let k=F*I,H=k<10?0:k<27?1:k<50?2:k<92?3:4;T([x.b0,x.b1,x.b2,x.b3,x.b4][H][U.fem],C),U.hat==2?T(x.cap,C):U.hat==1&&T(x.sh,C),T((k>24?x.h1:x.h0)[U.h],C),U.h==3&&F<90&&T(x.tail,C),U.gl&&F<70&&T(x.gl,C),U.act==5&&T(x.fr,C),U.act==6&&T(x.fl,C)}for(let C of g)C.ids.needsUpdate=!0}}}var Dn={};var Ya=120;function sp(i,t){let e=new Je(t,t,{type:sn,depthBuffer:!1,generateMipmaps:!0,minFilter:xi}),n=14e3,s=new Se,r=new Float32Array(n*2),a=new Float32Array(n*4);s.setAttribute("position",new Ce(new Float32Array(n*3),3)),s.setAttribute("q",new Ce(r,2).setUsage(Ji)),s.setAttribute("a",new Ce(a,4).setUsage(Ji));let o=new me(0,0,Ya,Ya),l=new pi,c=new gi,h=new Jt(s,new nn({side:ke,depthTest:!1,transparent:!0,blending:pl,blendSrc:Ta,blendDst:Ta,uniforms:{o:{value:o}},vertexShader:"attribute vec4 a;attribute vec2 q;varying vec4 v;uniform vec4 o;void main(){v=a;gl_Position=vec4((q-o.xy)/o.zw*2.-1.,0.,1.);}",fragmentShader:"varying vec4 v;void main(){float g;if(v.w>.5){float d=length(v.xy);g=exp(-pow((d-.8)*6.,2.))+.55*(1.-smoothstep(.05,.7,d));g*=1.-smoothstep(.95,1.,d);gl_FragColor=vec4(g*v.z,g*v.z*.3,0.,1.);}else{g=exp(-v.x*v.x*3.);gl_FragColor=vec4(g*v.y,g*v.z,0.,1.);}}"}));h.frustumCulled=!1,l.add(h);let f=[[],[],[],[]],u=[],d=-9,p=(v,m)=>{let g=Math.max(v.speed,.1);return{t:m,x:v.x,z:v.z,fx:v.speed>1?v.vx/g:Math.cos(v.yaw),fz:v.speed>1?v.vz/g:Math.sin(v.yaw),sp:ge(v.speed/14),ok:v.wet&&v.speed>.6,w:ge(Math.abs(v.yr))}};return{tex:e,o,reset(){for(let v of f)v.length=0;u.length=0,d=-9},ring(v,m,g,y){u.push({x:v,z:m,m:g,t:y}),u.length>14&&u.shift()},rec(v,m){(m-d>.055||m<d)&&(d=m,v.forEach((g,y)=>{for(f[y].unshift(p(g,m));f[y].length>108;)f[y].pop()}))},draw(v,m,g,y){let M=Ya/t;g=Math.round(g/M)*M,y=Math.round(y/M)*M,o.x=g-Ya/2,o.y=y-Ya/2;let _=0,E=(b,x,S,I,T,C)=>{r[_*2]=b,r[_*2+1]=x,a[_*4]=S,a[_*4+1]=I,a[_*4+2]=T,a[_*4+3]=C,_++};v.forEach((b,x)=>{if((b.x-g)**2+(b.z-y)**2>160**2)return;let S=[p(b,m),...f[x]],I=(T,C,U,A,D)=>{let F=null;for(let k of S){let H=m-k.t;if(H>D)break;let Z=-k.fz,q=k.fx,it=T(H),dt=C(H),ht={ok:k.ok,x:k.x-1.3*k.fx+Z*it,z:k.z-1.3*k.fz+q*it,nx:Z*dt,nz:q*dt,f:U(H)*k.sp*(1+.35*k.w),h:A(H)*k.sp};F&&F.ok&&ht.ok&&_<n-60&&Math.abs(F.x-ht.x)+Math.abs(F.z-ht.z)<9&&(E(F.x-F.nx,F.z-F.nz,-1.6,F.f,F.h,0),E(F.x+F.nx,F.z+F.nz,1.6,F.f,F.h,0),E(ht.x+ht.nx,ht.z+ht.nz,1.6,ht.f,ht.h,0),E(F.x-F.nx,F.z-F.nz,-1.6,F.f,F.h,0),E(ht.x+ht.nx,ht.z+ht.nz,1.6,ht.f,ht.h,0),E(ht.x-ht.nx,ht.z-ht.nz,-1.6,ht.f,ht.h,0)),F=ht}};I(()=>0,T=>.75+T*.42,T=>.92*Math.exp(-T*.5)*ge((5.8-T)*2),T=>-.1*Math.exp(-T*1.5),5.8);for(let T of[-1,1])I(C=>T*(.55+C*2.1),C=>.42+C*.28,C=>.62*Math.exp(-C*1.2)*ge((3.2-C)*3),C=>.42*Math.exp(-C*.75)*ge((3.2-C)*3),3.2)});for(let b of u){let x=m-b.t;if(x<0||x>4||_>n-7)continue;let S=(1.6+5.2*(1-Math.exp(-x*1.3)))*b.m,I=1.5*Math.exp(-x*.75)*ge(4-x);for(let[T,C]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])E(b.x+T*S,b.z+C*S,T,C,I,1)}s.setDrawRange(0,_);for(let b of["q","a"]){let x=s.attributes[b];x.clearUpdateRanges(),x.addUpdateRange(0,_*x.itemSize),x.needsUpdate=!0}i.setRenderTarget(e),i.setClearColor(0,0),i.clear(),i.render(l,c)}}}function rp(i,t,e){let n=new Yi,s=new Fe(1,1);n.index=s.index,n.setAttribute("position",s.attributes.position);let r=["a","b","c"].map(p=>{let v=new Qn(new Float32Array(e*4),4).setUsage(Ji);return n.setAttribute("i"+p,v),v});r[0].array.fill(-99),n.instanceCount=e;let a={nT:{value:t.noise},t:{value:0},pal:{value:Xs.map(p=>Te(p))}},o=new Jt(n,new nn({transparent:!0,side:ke,depthWrite:!1,uniforms:a,vertexShader:`attribute vec4 ia,ib,ic;uniform float t;uniform vec3 pal[7];varying vec2 u;varying vec4 c;varying float sd,kd;void main(){u=position.xy;float b=t-ia.w,k=b/ib.w;kd=ic.y;sd=ic.z;gl_Position=vec4(2.,2.,2.,1.);if(b<0.||k>=1.)return;
   float dr=kd<.5?1.6:kd<1.5?.5:1.1,m=exp(-dr*b),e=(1.-m)/dr,G=kd<.5?4.:kd<1.5?9.8:0.;vec3 p=ia.xyz+ib.xyz*e;p.y-=kd<1.5?.5*G*b*b:1.5*b*b/(1.+b*.8);vec3 v=ib.xyz*m;v.y-=G*b;if(p.y<-.12)return;
   float sz=ic.x;if(kd<.5)sz+=b*1.35;float al=ic.w*(1.-k*k)*min(1.,b*30.);c=vec4(0.,.55+.4*fract(sd*7.),1.,al);
   vec4 q=viewMatrix*vec4(p,1.);vec3 w=mat3(viewMatrix)*v;vec2 a=w.xy;float L=length(a);a=L>.01?a/L:vec2(0.,1.);vec2 n=vec2(-a.y,a.x);
   if(kd<1.5)q.xy+=a*position.y*(sz+(kd>.5?L*.014:0.))+n*position.x*sz;else{float r=(sd+b*.6)*6.283;p.x+=sin(b*3.+sd*40.)*.2;q=viewMatrix*vec4(p,1.);q.xy+=mat2(cos(r),sin(r),-sin(r),cos(r))*position.xy*sz*vec2(1.,abs(sin(b*7.+sd*90.))+.15);c=vec4(pal[int(mod(sd*70.,7.))],1.);}gl_Position=projectionMatrix*q;}`,fragmentShader:"varying vec2 u;varying vec4 c;varying float sd,kd;uniform sampler2D nT;void main(){if(kd>1.5){gl_FragColor=vec4(c.rgb,1.);return;}float d=length(u)*2.,a=1.-smoothstep(.35,1.,d);if(kd<.5){float n=texture2D(nT,u*.35+sd*7.).g;a*=smoothstep(.25,.75,n+.35-d*.4);}gl_FragColor=vec4(mix(vec3(.78,.88,.94),vec3(1.12,1.12,1.10),clamp(c.g+u.y*.6,0.,1.)),a*c.a);}"}));o.frustumCulled=!1,o.renderOrder=5,i.add(o);let l=0,c=0,h=0,f=Math.random,u=(p,v,m,g,y,M,_,E,b,x,S)=>{let I=l*4;r[0].array.set([p,v,m,g],I),r[1].array.set([y,M,_,E],I),r[2].array.set([b,x,f(),S],I),l=(l+1)%e,c++},d=()=>{if(!c)return;let p=c>=e;for(let v of r)p?v.clearUpdateRanges():h+c<=e?v.addUpdateRange(h*4,c*4):(v.addUpdateRange(h*4,(e-h)*4),v.addUpdateRange(0,(h+c-e)*4)),v.needsUpdate=!0;h=l,c=0};return{M:o,clear(){r[0].array.fill(-99),r[0].clearUpdateRanges(),r[0].needsUpdate=!0,c=0,h=l},frame(p,v,m,g,y){a.t.value=v;for(let M of p){if(M.speed<3.5||M.x<11.5)continue;let _=Math.hypot(M.x-y.x,M.z-y.z);if(_>95)continue;let E=g*(_<25?1:_<50?.6:.3),b=M.vx/M.speed,x=M.vz/M.speed,S=ge(M.speed/20),I=(C,U)=>{let A=C*E*m;for(A=(A|0)+(f()<A%1?1:0);A--;)U(f()*m)},T=(C,U,A,D)=>[M.x+b*A+x*C-M.vx*D,M.y+U,M.z+x*A-b*C-M.vz*D];M.wet?(I(900,C=>{let U=f()<.5?-1:1,A=1+U*-Math.sin(M.lean)*1.6,D=T(U*.5,.12,.7-f()*1.3,C),F=.62+.2*f(),k=U*(1.8+3.6*f())*S*Math.max(.3,A);u(...D,v-C,b*M.speed*F+x*k,(1.1+2.9*f())*S*Math.max(.4,A),x*M.speed*F-b*k,.85,.03+.05*f()**2,1,.8)}),I(800*(1+M.boost*.8),C=>{let U=T((f()-.5)*.3,.2,-1.6,C),A=.3+.28*f(),D=(f()-.5)*2.2;u(...U,v-C,b*M.speed*A+x*D,(2.2+4.4*f())*S*(1+.35*M.boost),x*M.speed*A-b*D,1.15,.03+.06*f()**2,1,.8)}),I(85,C=>{let U=T((f()-.5)*1.3,.15,-1.4+f()*1.4,C),A=.45+.2*f(),D=(f()-.5)*3.4;u(...U,v-C,b*M.speed*A+x*D,(.8+2.4*f())*S,x*M.speed*A-b*D,1,.32+.6*f(),0,.28)})):M.jump&&M.jump.t<1.2&&I(220,C=>{let U=T(f()-.5,.2,-1.5+f()*2.6,C),A=.82+.1*f(),D=(f()-.5)*1.2;u(...U,v-C,b*M.speed*A+x*D,M.vy*.6+f()*1.5,x*M.speed*A-b*D,1,.025+.035*f(),1,.85)})}d()},burst(p,v,m,g,y,M,_){let E=700*y*_|0;for(let b=0;b<E;b++){let x=b%9==0,S=f()*6.283,I=f(),T=(1.6+4.6*I)*Math.sqrt(y),C=(2+7.2*f()*(1-.4*I))*Math.sqrt(y);u(p+Math.cos(S)*.6,.1,v+Math.sin(S)*.6,M+f()*.12,Math.cos(S)*T+m*.42,C,Math.sin(S)*T+g*.42,2.1,x?.45+.7*f():.03+.085*f()**2,x?0:1,x?.34:.85)}},confetti(p,v,m,g,y,M){for(let _=0;_<g;_++)u(p+(f()-.5)*3,v,m+(f()-.5)*(M?3:16),y+f()*1.2,(f()-.5)*9,M?9+5*f():2.5*f(),(f()-.5)*9,7,.1+.05*f(),2,1)}}}var kr=(i,t,e)=>new O(i,t,e),Nn=[{name:"MARA",num:"07",tag:"The challenger",main:"#ff4b3e",acc:"#ffc21f",white:"#fdf7ee",dark:"#2a1420",fem:1,skin:"#b8743f",suit:"#7a1230",hair:"#5a2412",style:"pony",eye:0},{name:"KAI",num:"11",tag:"The favourite",main:"#12a9d6",acc:"#b8f34a",white:"#f4fbff",dark:"#0e1f3a",fem:0,skin:"#eeab7c",suit:"#0e2a52",hair:"#f0c95a",style:"spiky",eye:1},{name:"ZURI",num:"23",tag:"The stunt queen",main:"#ffb81f",acc:"#8b4dff",white:"#fffaf0",dark:"#2b1850",fem:1,skin:"#6e3f24",suit:"#3b1f73",hair:"#1a1012",style:"bun",eye:0},{name:"FINN",num:"88",tag:"The local kid",main:"#2fc45a",acc:"#ff8a2a",white:"#f8fff6",dark:"#0f3322",fem:0,skin:"#f3b98c",suit:"#0f4a32",hair:"#c2521f",style:"short",eye:1}],ap=[{px:75e4,msaa:0,refl:0,crowdRefl:0,shadow:1024,ex:30,dens:.32,blur:0,spray:.45,foam:768},{px:135e4,msaa:2,refl:.34,crowdRefl:0,shadow:1536,ex:34,dens:.62,blur:7,spray:.8,foam:1024},{px:23e5,msaa:4,refl:.5,crowdRefl:0,shadow:2048,ex:38,dens:1,blur:9,spray:1.15,foam:1024}],ns=(()=>{let i={hl:[.33,1.17,.16],hrh:[-.33,1.17,.16],hr:[0,0,0]},t=e=>({...i,fp:0,fy:.1,...e});return{ride:t({p:[0,1,-.4],pr:[.42,0,0],cr:[.12,0,0],fl:[.4,.47,-.16],fr:[-.4,.47,-.16],el:[.8,.35,-.5],er:[-.8,.35,-.5],kl:[.55,.5,1],kr:[-.55,.5,1]}),stand:t({p:[0,1.12,-.42],pr:[.62,0,0],cr:[.05,0,0],hr:[-.05,0,0],fl:[.4,.47,-.2],fr:[-.4,.47,-.2],el:[.9,.4,-.4],er:[-.9,.4,-.4],kl:[.5,.3,1],kr:[-.5,.3,1]}),tuck:t({p:[0,.98,-.36],pr:[.62,0,0],cr:[.22,0,0],hr:[.15,0,0],fl:[.38,.47,-.12],fr:[-.38,.47,-.12],el:[.9,.1,-.4],er:[-.9,.1,-.4],kl:[.5,.4,1],kr:[-.5,.4,1]}),superman:t({p:[0,1.52,-.62],pr:[1.35,0,0],cr:[0,0,0],hr:[.05,0,0],fl:[.26,1.66,-1.38],fr:[-.26,1.6,-1.38],el:[.9,-.1,-.1],er:[-.9,-.1,-.1],kl:[0,-1,.2],kr:[0,-1,.2],fp:1.3}),win:t({p:[0,1.24,-.38],pr:[-.04,0,0],cr:[-.12,0,0],hr:[-.1,0,0],hl:[.52,2.12,-.25],hrh:[-.52,2.12,-.25],fl:[.33,.47,-.32],fr:[-.33,.47,-.32],el:[1,.1,-.2],er:[-1,.1,-.2],kl:[.3,0,1],kr:[-.3,0,1],fy:.2}),idle:t({p:[0,.985,-.42],pr:[.12,0,0],cr:[.05,0,0],fl:[.4,.47,-.16],fr:[-.4,.47,-.16],el:[.8,-.2,-.5],er:[-.8,-.2,-.5],kl:[.6,.5,1],kr:[-.6,.5,1]}),wipe:t({p:[0,1.02,-.62],pr:[-.35,0,0],cr:[-.1,0,0],hr:[.2,0,0],hl:[.62,1.75,.05],hrh:[-.6,1.5,.25],fl:[.42,.62,.1],fr:[-.4,.47,-.16],el:[1,0,.1],er:[-1,0,.1],kl:[.6,.5,1],kr:[-.6,.5,1]}),sad:t({p:[0,.96,-.45],pr:[.1,0,0],cr:[.18,0,0],hr:[.18,0,0],hl:[.3,1.86,-.18],hrh:[-.3,1.86,-.18],fl:[.4,.47,-.16],fr:[-.4,.47,-.16],el:[1,0,.1],er:[-1,0,.1],kl:[.6,.5,1],kr:[-.6,.5,1]})}})(),Jv=(i,t,e)=>i.map((n,s)=>Vn(n,t[s],e)),is=(i,t,e)=>{if(e<=0)return i;let n={};for(let s in i)n[s]=Array.isArray(i[s])?Jv(i[s],t[s],e):Vn(i[s],t[s],e);return n},ou=i=>is(i,i,1);async function op(i,t,e,n){let s=new rc({canvas:i,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!n}),r=s.getContext();s.shadowMap.enabled=!0,s.shadowMap.type=ks,s.shadowMap.autoUpdate=!1,s.toneMapping=ti,s.outputColorSpace=Ds,s.setPixelRatio(1),s.info.autoReset=!1;let a=e,o=ap[a],l={},c=[],h=(N,J)=>c.push([N,J]),f,u,d,p,v,m,g,y,M=new pi,_=new En(60,16/9,.2,6e3),E=new ba("#fff0d8",3.6),b=[],x=[],S=[],I=[],T,C=[!0,!1];h(5,()=>{f=Nd(e?512:256)}),h(2,()=>{u=ep(s,f.noise);let N=new pi;N.add(u.dome.clone());let J=new Jt(new Os(2500,32),new Fs({color:"#b9d3c8"}));J.rotation.x=-Math.PI/2,J.position.y=-30,N.add(J);let P=new Ir(s);M.environment=P.fromScene(N,0,.1,5e3).texture,P.dispose(),M.environmentIntensity=.62,M.fog=new ra("#b4dbf0",85e-5),M.add(u.dome),E.castShadow=!0,E.shadow.bias=-4e-4,E.shadow.normalBias=.03,M.add(E,E.target)}),h(4,()=>{d=jd(M,f),M.traverse(N=>{N.isMesh&&!N.isInstancedMesh&&N.updateMatrixWorld(!0)})}),Nn.forEach((N,J)=>h(2,()=>{let P=$d(N);P.matrixAutoUpdate=!1,M.add(P),b.push(P)})),h(1,()=>{y=new _c(12)});let U=e?.0128:.017;C.forEach((N,J)=>{let P=Nn.map((Y,K)=>K).filter(Y=>!!Nn[Y].fem===N),G=(Y,K)=>{let ct=Yd(y,Y,f.noise,2);P.forEach((at,ot)=>ct.ids.array[ot]=at*3+K),ct.geometry.instanceCount=2,M.add(ct),x.push(ct)};h(12,()=>G(Ms(N,U,!0),0)),h(3,()=>{G(Xd(N,.0128),1),G(qd(.0135),2)})}),Nn.forEach((N,J)=>h(2,()=>{let P=new Jt(Xa(N.style,.0135),new ye({color:N.hair,roughness:.5}));P.matrixAutoUpdate=!1,P.castShadow=P.receiveShadow=!0,P.frustumCulled=!1,M.add(P),S.push(P),N.style=="pony"&&(T=new Jt(vc(.011),P.material),T.matrixAutoUpdate=!1,T.castShadow=!0,T.frustumCulled=!1,M.add(T));let G=new Ie,Y=new zs(.193,.016,8,32);Y.rotateX(Math.PI/2),G.add(Y,N.main,[0,1.625,0],[-.22,0,0],[.97,1.6,.97]),G.add($e(1,18,10),"#17181d",[0,1.672,.155],[-.5,0,0],[.115,.052,.05]),G.add($e(1,18,10),N.acc,[0,1.676,.17],[-.5,0,0],[.098,.04,.045]);let K=G.mesh({roughness:.15});K.matrixAutoUpdate=!1,K.frustumCulled=!1,M.add(K),I.push(K)})),h(3,()=>{g=ip(M,f,d)});for(let N=0;N<3;N++)h([4,2,2][N],()=>g.build[N]());let A=new Je(4,4,{type:sn}),D=new Je(4,4,{type:sn,samples:o.msaa});D.depthTexture=new mi(4,4,Gn);let F={type:sn,depthBuffer:!1},k=new Je(4,4,F),H=k.clone(),Z=k.clone(),q=k.clone();h(3,()=>{v=sp(s,o.foam),p=np(f,u.tex,v.tex,A,[140,200,250][e]),M.add(p.M),m=rp(M,f,[5e3,9e3,13e3][e])});let it="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",dt=new gi,ht=(N,J)=>{let P=new nn({uniforms:J,vertexShader:it,fragmentShader:"varying vec2 u;"+N,depthTest:!1,depthWrite:!1}),G=new Jt(new Fe(2,2),P);G.frustumCulled=!1;let Y=new pi;return Y.add(G),{s:Y,U:P.uniforms}},kt=(N,J)=>{s.setRenderTarget(J),s.render(N.s,dt)},j=ht("uniform sampler2D t;void main(){vec3 c=vec3(0.);for(int i=-1;i<2;i++)for(int j=-1;j<2;j++)c+=min(texture2D(t,u+vec2(i,j)*vec2(.00068,.0012)*1.5).rgb,vec3(8.));c/=9.;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(1.05,2.2,l),1.);}",{t:{value:D.texture}}),ut=ht("uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,u).rgb*.204;c+=(texture2D(t,u+d*1.4).rgb+texture2D(t,u-d*1.4).rgb)*.304;c+=(texture2D(t,u+d*3.3).rgb+texture2D(t,u-d*3.3).rgb)*.094;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new pt}}),Mt=ht(`uniform sampler2D t,dT,g1,g2;uniform mat4 iVP,pVP;uniform vec4 rp[4];uniform vec3 rd[4];uniform float fl,zb,mv,sc,taps,rs,tm,asp;
 vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}float lz(vec2 q){float z=texture2D(dT,q).r;return .4*6000./(6000.2-(z*2.-1.)*5999.8);}
 void main(){vec3 c=texture2D(t,u).rgb;float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5;
  if(taps>.5){float z=texture2D(dT,u).r;vec4 w=iVP*vec4(vec3(u,z)*2.-1.,1.);w/=w.w;vec3 p=w.xyz;for(int i=0;i<4;i++)if(length(w.xyz-rp[i].xyz)<rp[i].w)p=w.xyz-rd[i];vec4 k=pVP*vec4(p,1.);vec2 v=(u-(k.xy/k.w*.5+.5))*sc;float l=length(v);if(l>mv)v*=mv/l;vec2 e=u-.5;v+=e*zb*smoothstep(.26,.66,length(e*vec2(1.2,1.)));
   if(length(v)>.0009){float D=lz(u);c=min(c,vec3(12.));float W=1.;for(int i=0;i<9;i++){if(float(i)>=taps)break;vec2 q=u+v*((float(i)+.5+j)/taps-.5);float d=lz(q);float a=smoothstep(.0,.25,(d-D*.82)/(D*.25)+.25);a=max(a,.02);c+=min(texture2D(t,q).rgb,vec3(12.))*a;W+=a;}c/=W;}}
  c+=texture2D(g1,u).rgb*.16+texture2D(g2,u).rgb*.20;c*=.80;c=aces(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.16);c=mix(c,c*c*(3.-2.*c),.22);
  vec2 q=u-.5;if(rs>.01){float a=atan(q.y,q.x*asp)*30.,k=floor(a),h=fract(sin(k*91.7+floor(tm*22.)*13.13)*43758.5),R=length(q*vec2(1.,.92));c+=rs*step(.80,h)*smoothstep(.40+.12*fract(h*77.),.74,R)*(1.-abs(fract(a)-.5)*2.)*.55;}c*=1.-dot(q,q)*.42;c+=fl;c=pow(max(c,0.),vec3(1./2.2));c+=j/255.;gl_FragColor=vec4(c,1.);}`,{t:{value:D.texture},dT:{value:D.depthTexture},g1:{value:k.texture},g2:{value:Z.texture},iVP:{value:new te},pVP:{value:new te},rp:{value:[0,1,2,3].map(()=>new me)},rd:{value:[0,1,2,3].map(()=>kr(0,0,0))},fl:{value:0},zb:{value:0},mv:{value:.035},sc:{value:1},taps:{value:o.blur},rs:{value:0},tm:{value:0},asp:{value:1.78}}),Lt=0,mt=0,Bt=1,be=1,zt=1,Qt=()=>{let N=Math.min(window.devicePixelRatio||1,2),J=Math.min(1,Math.sqrt(o.px/(be*zt*N*N)));Lt=Math.max(64,Math.round(be*N*J*Bt)),mt=Math.max(64,Math.round(zt*N*J*Bt)),s.setSize(Lt,mt,!1),D.setSize(Lt,mt);let P=o.refl||.02;A.setSize(Math.max(4,Lt*P|0),Math.max(4,mt*P|0));for(let G of[k,H])G.setSize(Lt>>2,mt>>2);for(let G of[Z,q])G.setSize(Lt>>3,mt>>3);_.aspect=be/zt},fe=()=>{o=ap[a],D.samples!==o.msaa&&(D.dispose(),D.samples=o.msaa),E.shadow.mapSize.set(o.shadow,o.shadow),E.shadow.map&&(E.shadow.map.dispose(),E.shadow.map=null),Mt.U.taps.value=o.blur,p&&(p.U.useR.value=o.refl?1:0),Qt()},st=c.reduce((N,J)=>N+J[0],0)+14,vt=0;for(let[N,J]of c)await new Promise(P=>setTimeout(P,0)),J(),vt+=N,t(vt/st);fe();let ft=new In,Rt=new Cn,gt=new te,At=new gn,It=N=>kr(...N),re=N=>({pelvis:It(N.p),pr:N.pr,cr:N.cr,hr:N.hr,hl:It(N.hl),hrh:It(N.hrh),fl:It(N.fl),fr:It(N.fr),el:It(N.el),er:It(N.er),kl:It(N.kl),kr:It(N.kr),fp:N.fp,fy:N.fy}),le=[0,1,2,3].map(()=>({win:0,wipe:0,stand:0,tr:0,trk:null,look:0,sad:0})),xe=[0,1,2,3].map(()=>new te);function B(N,J,P,G){let Y=le[N.k],K=J.t,ct=Nn[N.k],at=(Ne,cn,Zn)=>Y[Ne]+=(cn-Y[Ne])*Math.min(1,Zn*P);at("win",N.fin&&N.pos==1||G===N.k?1:0,3),at("sad",N.fin&&N.pos>2?1:0,3),at("wipe",N.wo>.3?1:0,N.wo>.3?14:6),at("stand",K>0&&N.speed>4?.5+.5*Math.sin(K*3.1+N.k*2):0,4),at("go",K>-1.4?1:0,4);let ot=is(ns.idle,ns.ride,ge(qe(-1.6,-.3,K)));if(ot=is(ot,ns.stand,Y.stand),ot=ou(ot),K>0&&(ot.p[1]+=(N.wet?.018*Math.sin(K*17+N.k)*ge(N.speed/12):0)+ge(N.vy*.02,-.05,.05),ot.pr[2]=-N.lean*.35-ge(N.yr*.08,-.12,.12),ot.hr[2]=-N.lean*.6,ot.hr[1]=-ge(N.yr*.22,-.35,.35),ot.p[0]=-ge(N.lean*.16,-.1,.1),N.boost>.1&&(ot.pr[0]+=.22*N.boost,ot.cr[0]+=.1*N.boost)),N.jump){let Ne=N.jump;ot=is(ot,ns.tuck,qe(0,.2,Ne.t)*(1-qe(.85,1,Ne.t/Ne.T))*.8)}if(N.land<.7&&!N.air){let Ne=Math.exp(-N.land*5)*ge(N.landV/9);ot=ou(ot),ot.p[1]-=.13*Ne,ot.pr[0]+=.35*Ne,ot.hr[0]+=.25*Ne}let et=0,Ut=0;if(N.trick){let Ne=Xn[N.trick.id],cn=ge(N.trick.t/Ne.d),Zn=cn*cn*(3-2*cn)*.6+cn*.4;N.trick.id=="B"?et=2*Math.PI*Zn:N.trick.id=="F"?et=-2*Math.PI*Zn:N.trick.id=="R"?Ut=2*Math.PI*Zn:N.trick.id=="L"?Ut=-2*Math.PI*Zn:ot=is(ot,ns.superman,qe(0,.26,cn)*(1-qe(.72,.98,cn))),N.trick.id!="S"&&(ot=is(ot,ns.tuck,qe(0,.15,cn)*(1-qe(.85,1,cn))))}if(Y.wipe>.01&&(ot=is(ot,ns.wipe,Y.wipe)),Y.sad>.01&&(ot=is(ot,ns.sad,Y.sad)),Y.win>.01){ot=ou(is(ot,ns.win,Y.win));let Ne=G===N.k?performance.now()/1e3:K,cn=Math.max(0,Math.sin(Ne*8.5))*Y.win;ot.hl[1]+=.1*cn,ot.hrh[1]+=.1*cn,ot.hl[2]-=.05*cn,ot.p[1]-=.05*(1-cn)*Y.win,ot.pr[2]=.07*Math.sin(Ne*4.25)*Y.win}let Ct=N.wo>0?Math.PI*2*qe(0,1.05,N.spin||0):0,St=N.wo>0?-.32*Math.sin(ge((N.spin||0)/.8)*Math.PI):0,rt=N.wo>0?.6*Math.sin((N.spin||0)*7)*Math.exp(-(N.spin||0)*1.6):0,Ft=xe[N.k];ft.setFromEuler(Rt.set(-(N.pitch+et),Math.PI/2-N.yaw-Ct,N.lean+Ut+rt,"YXZ")),Ft.makeRotationFromQuaternion(ft),gt.makeTranslation(0,-.6,0),Ft.multiply(gt),gt.makeTranslation(N.x,N.y+.6+St,N.z),Ft.premultiply(gt),b[N.k].matrix.copy(Ft),b[N.k].matrixWorldNeedsUpdate=!0;let Ht=yc(re(ot),Ft),Ye=Te(ct.skin),Un=Te(ct.main),ss=Te(ct.acc),zi=Te(ct.suit),Wr=Y.win>.5,Yn=N.air?.85:K<0?.12:.28;Wr&&(Yn=.75+.2*Math.sin(K*9+performance.now()/200)),Y.wipe>.5&&(Yn=1),Y.sad>.5&&(Yn=.2);let bs=N.air?.35:-.35;(Wr||Y.wipe>.5)&&(bs=.3),Y.sad>.5&&(bs=.5);let ja=(performance.now()/1e3+N.k*1.3)%2.7<.12?1:0,Qs=Ne=>[Ye.r,Ye.g,Ye.b,2,Un.r,Un.g,Un.b,0,zi.r,zi.g,zi.b,Yn,ss.r,ss.g,ss.b,ja,0,0,.5,Ne,0,0,ct.eye,bs];y.set(N.k*3,Ht,Qs(1)),y.set(N.k*3+1,Ht,Qs(2)),y.set(N.k*3+2,Ht,Qs(1)),S[N.k].matrix.copy(Ht[3]),I[N.k].matrix.copy(Ht[3]);let Es=[S[N.k],I[N.k]];if(ct.style=="pony"){let Ne=ge(N.speed/14);gt.makeRotationFromEuler(Rt.set(Vn(-1.15,.12,Ne)+.22*Math.sin(K*13)*(.3+Ne*.7)-N.yr*0,.25*Math.sin(K*9)*Ne-N.yr*.3,0,"YXZ")),gt.setPosition(0,1.63,-.205),T.matrix.copy(Ht[3]).multiply(gt),Es.push(T)}for(let Ne of Es)Ne.matrixWorldNeedsUpdate=!0}let Me=new En;Me.matrixAutoUpdate=!1,Me.matrixWorldAutoUpdate=!1;let ae=new te().makeScale(1,-1,1),Pe=r.frontFace.bind(r),xt=!1;r.frontFace=N=>Pe(xt?N==r.CW?r.CCW:r.CW:N);let Ge=(N,J)=>{let P=N.elements,G=new me((Math.sign(J.x)+P[8])/P[0],(Math.sign(J.y)+P[9])/P[5],-1,(1+P[10])/P[14]),Y=2/J.dot(G);P[2]=J.x*Y,P[6]=J.y*Y,P[10]=J.z*Y+1,P[14]=J.w*Y},Gt=new Ri,Wt=new te,L=new te,w=!0,V=0,lt=[0,1,2,3].map(()=>kr(0,0,0)),nt=new O().crossVectors(kr(0,1,0),Ui).normalize(),_t=new O().crossVectors(Ui,nt),yt=kr(0,0,0);l.reset=()=>{v.reset(),m.clear(),w=!0,le.forEach(N=>{N.win=N.sad=N.wipe=N.stand=0})},l.cut=()=>{w=!0},l.resize=(N,J)=>{be=N,zt=J,Qt()},l.setTier=N=>{N===a&&Lt||(a=N,Bt=1,fe())},l.setScale=N=>{Bt=N,Qt()},Object.defineProperties(l,{tier:{get:()=>a},scale:{get:()=>Bt},px:{get:()=>[Lt,mt]}}),l.foam=v,l.spray=m,l.cam=_,l.rn=s,l.RIG=xe,l.crowd=g,l.event=(N,J)=>{let P=J.R[N.k],G=o.spray;if(N.type=="splash"||N.type=="land"||N.type=="wipe"){let Y=N.type=="wipe"?1.7:N.type=="splash"?1.05:ge(N.v/9,.5,1.35);v.ring(P.x+.6,P.z,Y*.72,J.t),(P.x-_.position.x)**2+(P.z-_.position.z)**2<120**2&&m.burst(P.x+.4,P.z,P.vx,P.vz,Y,J.t,G)}N.type=="hop"&&(v.ring(P.x,P.z,.45,J.t),m.burst(P.x,P.z,P.vx,P.vz,.35,J.t,G)),N.type=="ring"&&(v.ring(N.x,N.z,.8,J.t),m.confetti(N.x,1,N.z,46,J.t,1)),N.type=="can"&&m.confetti(N.x,.4,N.z,14,J.t,1),N.type=="finish"&&N.place==1&&m.confetti(ee,8,ii,320*G,J.t,0)},l.advance=(N,J)=>{v.rec(N.R,N.t),m.frame(N.R,N.t,J,o.spray,_.position)},l.scene=M,l.frame=(N,J,P,G)=>{V++;let Y=N.t,K=J.wt??Y;s.info.reset(),_.position.copy(J.p),_.up.set(0,1,0);let ct=J.f;_.aspect<1.2&&(ct=2*Math.atan(Math.tan(J.f*Math.PI/360)*Math.min(1.55,1.35/_.aspect))*180/Math.PI),_.fov=ct,_.lookAt(J.l),J.ro&&_.rotateZ(J.ro),_.updateProjectionMatrix(),_.updateMatrixWorld(!0),Wt.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),Gt.setFromProjectionMatrix(Wt);for(let rt of N.R)B(rt,N,P,J.menu);y.tex.needsUpdate=!0,g.tick(G),g.cull(Gt,_.position,o.dens);for(let rt of M.userData.buoys)rt.pos.forEach((Ft,Ht)=>{let Ye=N.buoys[Ft[3]],Un=Ye.x+Ye.ox,ss=Ye.z+Ye.oz,zi=Math.exp(-Ye.hit*1.2);At.position.set(Un,Wn(Un,ss,K)-(rt===M.userData.buoys[1]?.25:0),ss),At.rotation.set(.12*Math.sin(K*2+Ht)+zi*Math.sin(Ye.hit*9)*.9,0,.12*Math.cos(K*1.7+Ht)+zi*Math.cos(Ye.hit*8)*.7),At.scale.setScalar(1),At.updateMatrix(),rt.I.setMatrixAt(Ht,At.matrix)}),rt.I.instanceMatrix.needsUpdate=!0;N.cans.forEach((rt,Ft)=>{let Ht=(rt.t>0?1-qe(0,.5,rt.t):1)*qe(3.2,4.2,Math.hypot(rt.x-_.position.x,rt.z-_.position.z));At.position.set(rt.x,Wn(rt.x,rt.z,K)+.72+.08*Math.sin(K*2.5+Ft),rt.z),At.rotation.set(.32,K*2.4+Ft,.12),At.scale.setScalar(Math.max(Ht,.001)),At.updateMatrix(),l.cansI.setMatrixAt(Ft,At.matrix),At.position.y-=.62,At.rotation.set(0,0,0),At.updateMatrix(),l.ringI.setMatrixAt(Ft,At.matrix)}),l.cansI.instanceMatrix.needsUpdate=l.ringI.instanceMatrix.needsUpdate=!0,N.rings.forEach((rt,Ft)=>{let Ht=Math.hypot(rt.x-_.position.x,rt.z-_.position.z),Ye=Math.max(.001,(rt.t>0?1-qe(0,.4,rt.t):1)*qe(2.5,4,Ht)),Un=Wn(rt.x,rt.z,K);At.scale.setScalar(Ye),At.position.set(rt.x,Un+1.35+.1*Math.sin(K*2.2+Ft),rt.z),At.rotation.set(0,Math.PI/2-rt.a,0),At.updateMatrix(),l.hoop.setMatrixAt(Ft,At.matrix),At.rotation.set(0,Math.PI/2-rt.a+.7*Math.sin(K*2.4+Ft),0),At.updateMatrix(),l.bolt.setMatrixAt(Ft,At.matrix),At.position.y=Un,At.rotation.set(0,0,0),At.scale.set(Ye,Math.max(Ye,.001),Ye),At.updateMatrix(),l.beam.setMatrixAt(Ft,At.matrix)});for(let rt of[l.hoop,l.bolt,l.beam])rt.instanceMatrix.needsUpdate=!0;l.beam.material.opacity=.5+.12*Math.sin(K*4);{let rt=M.userData.line,Ft=rt.geometry.attributes.position;for(let Ht=0;Ht<Ft.count;Ht++)Ft.setZ(Ht,Wn(ee+Ft.getX(Ht),ii-Ft.getY(Ht),K)-.15);Ft.needsUpdate=!0}for(let rt of M.userData.chev){let[Ft,Ht]=rt.userData.b;rt.position.y=Wn(Ft,Ht,K)*.8}{let rt=M.userData.duck;rt.position.y=Wn(205,45,K)*1.2-.2,rt.rotation.z=.05*Math.sin(K*.9),rt.rotation.x=.05*Math.sin(K*.7+1)}d.lights.forEach((rt,Ft)=>{let Ht=Y>=0,Ye=Y>-1.8+Ft*.6;rt.emissive.set(Ht?"#19ff5a":Ye?"#ff1c10":"#000"),rt.emissiveIntensity=Ht||Ye?4:0,rt.color.set(Ht?"#0a3":"#300")});let at=J.shEx||o.ex,ot=yt.copy(J.shF||N.R[J.who||0]);ot.y=0;let et=2*at/o.shadow;{let rt=ot.dot(nt),Ft=ot.dot(_t);ot.addScaledVector(nt,Math.round(rt/et)*et-rt).addScaledVector(_t,Math.round(Ft/et)*et-Ft)}E.target.position.copy(ot),E.position.copy(ot).addScaledVector(Ui,160);let Ut=E.shadow.camera;Ut.right!==at&&(Ut.left=Ut.bottom=-at,Ut.right=Ut.top=at,Ut.near=20,Ut.far=330,Ut.updateProjectionMatrix()),E.updateMatrixWorld(),E.target.updateMatrixWorld();let Ct=l.dir=kr(0,0,0).copy(J.l).sub(J.p).setY(0).normalize();v.draw(N.R,Y,_.position.x+Ct.x*38,_.position.z+Ct.z*38),l.advance(N,P),p.U.s.value=K,p.U.c.value.set(Math.round(_.position.x+Ct.x*13),0,Math.round(_.position.z+Ct.z*13)),p.U.res.value.set(Lt,mt),p.U.fo.value.copy(v.o),N.R.forEach((rt,Ft)=>{let Ht=Math.max(rt.y,0);p.U.sh.value[Ft].set(rt.x-Ui.x/Ui.y*Ht,rt.z-Ui.z/Ui.y*Ht-.2,1.25+Ht*.12,rt.x<9?0:.62/(1+Ht*.1))}),s.shadowMap.needsUpdate=!0;let St=[p.M,m.M,u.dome];if(o.refl){St.forEach(Ht=>Ht.visible=!1),o.crowdRefl||g.all.forEach(Ht=>Ht.visible=!1),Me.projectionMatrix.copy(_.projectionMatrix),Me.matrixWorld.copy(ae).multiply(_.matrixWorld),Me.matrixWorldInverse.copy(Me.matrixWorld).invert();let rt=Me.matrixWorld.elements,Ft=new me(rt[1],rt[5],rt[9],rt[13]+.12);Ge(Me.projectionMatrix,Ft),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),s.state.reset(),xt=!0,p.U.reT.value=null,s.setRenderTarget(A),s.setClearColor(0,0),s.clear(),s.render(M,Me),xt=!1,s.state.reset(),p.U.reT.value=A.texture,St.forEach(Ht=>Ht.visible=!0),o.crowdRefl||g.all.forEach(Ht=>Ht.visible=!0)}s.setRenderTarget(D),s.setClearColor(0,0),s.clear(),s.render(M,_),kt(j,k),ut.U.t.value=k.texture,ut.U.d.value.set(4/Lt,0),kt(ut,H),ut.U.t.value=H.texture,ut.U.d.value.set(0,4/mt),kt(ut,k),ut.U.t.value=k.texture,ut.U.d.value.set(0,0),kt(ut,Z);for(let rt=0;rt<2;rt++)ut.U.t.value=Z.texture,ut.U.d.value.set((1+rt*2)*8/Lt,0),kt(ut,q),ut.U.t.value=q.texture,ut.U.d.value.set(0,(1+rt*2)*8/mt),kt(ut,Z);Mt.U.iVP.value.copy(Wt).invert(),Mt.U.pVP.value.copy(w?Wt:L),Mt.U.sc.value=ge(.55/60/Math.max(tt(G),.004),.1,1.2),Mt.U.zb.value=.075*(J.rush||0),Mt.U.fl.value=J.flash||0,Mt.U.rs.value=J.streak||0,Mt.U.tm.value=G,Mt.U.asp.value=be/zt,N.R.forEach((rt,Ft)=>{Mt.U.rp.value[Ft].set(rt.x,rt.y+.9,rt.z,2.2);let Ht=lt[Ft];w?Mt.U.rd.value[Ft].set(0,0,0):Mt.U.rd.value[Ft].set(rt.x-Ht.x,rt.y-Ht.y,rt.z-Ht.z),Ht.set(rt.x,rt.y,rt.z)}),kt(Mt,null),L.copy(Wt),w=!1};let Q=0,tt=N=>{let J=N-Q;return Q=N,J>0&&J<.1?J:.016};{let N=(()=>{let at=document.createElement("canvas");at.width=512,at.height=256;let ot=at.getContext("2d");ot.fillStyle="#ff4b3e",ot.fillRect(0,0,512,256),ot.fillStyle="#fff",ot.beginPath(),ot.moveTo(0,196),ot.bezierCurveTo(130,130,200,250,512,160),ot.lineTo(512,210),ot.bezierCurveTo(220,290,130,180,0,238),ot.fill(),ot.font='italic 900 124px "Saira Extra Condensed"',ot.textAlign="center";for(let Ut of[128,384])ot.fillText("CORAL",Ut,112);let et=new fs(at);return et.colorSpace=pn,et})(),J=48,P=new zn(.36,.36,1.05,24,1,!0),G=new Ie;l.cansI=new Bn(P,new ye({map:N,roughness:.25,metalness:.1,emissive:"#ff4b3e",emissiveIntensity:.18}),J);let Y=new Bn((()=>{for(let at of[-1,1])G.add(new zn(at>0?.27:.36,at>0?.36:.27,.09,24),"#e6ebf0",[0,at*.57,0]);return G.geo()})(),new ye({vertexColors:!0,roughness:.2,metalness:.5}),J);Y.instanceMatrix=l.cansI.instanceMatrix;let K=new Ie,ct=new zs(.62,.17,10,28);ct.rotateX(Math.PI/2),K.add(ct,"#fff",[0,0,0],[0,0,0],[1,1,1],(at,ot,et,Ut)=>Math.floor((Math.atan2(et,at)/Math.PI+1)*4)%2?Te("#fff"):Te("#ffc83d")),l.ringI=new Bn(K.geo(),new ye({vertexColors:!0,roughness:.4}),J);for(let at of[l.cansI,Y,l.ringI])at.frustumCulled=!1,at.castShadow=!0,at.count=42,M.add(at);l.capI=Y}{let J=new Ie,P=new zs(1.55,.17,12,44);J.add(P,"#fff",[0,0,0],[0,0,0],[1,1,1],(et,Ut)=>Math.floor((Math.atan2(Ut,et)/Math.PI+1)*6)%2?Te("#fff"):Te("#c8ff3d"));let G=new Mr;[[.18,1],[-.62,-.12],[-.08,-.12],[-.22,-1],[.62,.2],[.08,.2],[.42,1]].forEach(([et,Ut],Ct)=>Ct?G.lineTo(et,Ut):G.moveTo(et,Ut));let Y=new va(G,{depth:.16,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:2});Y.translate(0,0,-.08);let K=document.createElement("canvas");K.width=4,K.height=128;let ct=K.getContext("2d"),at=ct.createLinearGradient(0,0,0,128);at.addColorStop(0,"#000"),at.addColorStop(.6,"#333"),at.addColorStop(1,"#bbb"),ct.fillStyle=at,ct.fillRect(0,0,4,128);let ot=new zn(.75,.95,16,20,1,!0);ot.translate(0,8,0),l.hoop=new Bn(J.geo(),new ye({vertexColors:!0,roughness:.35,emissive:"#c8ff3d",emissiveIntensity:.35}),5),l.bolt=new Bn(Y,new ye({color:"#c8ff3d",roughness:.3,emissive:"#b6ff1a",emissiveIntensity:1.5}),5),l.beam=new Bn(ot,new Fs({color:"#c8ff3d",map:new fs(K),transparent:!0,blending:Ea,depthWrite:!1,side:ke,fog:!1}),5),l.beam.renderOrder=4;for(let et of[l.hoop,l.bolt,l.beam])et.frustumCulled=!1,et.castShadow=et!==l.beam,M.add(et)}return l.steps=async()=>{t(1-7/st);try{await s.compileAsync(M,_)}catch{}t(1)},l}var lp=["engine2","idle","crowd","roar","splash","whoosh","pop","music","vo-ready","vo-off","vo-flip","vo-roll","vo-super","vo-combo","vo-wipe","vo-lead","vo-lost","vo-final","vo-win","vo-lose"];function cp(){let i=null,t,e,n,s,r=!0,a={},o={},l=0,c=!1,h=null,f={};for(let v of lp)o[v]=fetch("au/"+v+".mp3").then(m=>m.ok?m.arrayBuffer():null).catch(()=>null);let u=(v,m,g,y)=>{let M=v.sampleRate,_=(g-m-y)*M|0,E=y*M|0,b=i.createBuffer(v.numberOfChannels,_,M);for(let x=0;x<v.numberOfChannels;x++){let S=v.getChannelData(x),I=b.getChannelData(x),T=m*M|0;for(let C=0;C<_;C++)I[C]=S[T+C];for(let C=0;C<E;C++){let U=C/E;I[C]=I[C]*Math.sqrt(U)+S[T+_+C]*Math.sqrt(1-U)}}return b},d=(v,m,g,y=1)=>{let M=i.createBufferSource(),_=i.createGain();return M.buffer=v,M.loop=!0,M.playbackRate.value=y,_.gain.value=m,M.connect(_).connect(g),M.start(),{s:M,G:_}},p={get on(){return r},async start(){if(i){i.resume();return}let v=window.AudioContext||window.webkitAudioContext;if(!v)return;try{i=new v}catch{return}i.resume();let m=i.createDynamicsCompressor();m.threshold.value=-14,m.ratio.value=5,t=i.createGain(),t.gain.value=r?.9:0,t.connect(m).connect(i.destination),e=i.createGain(),n=i.createGain(),s=i.createGain(),e.gain.value=.3,n.gain.value=.8,s.gain.value=1.1;for(let _ of[e,n,s])_.connect(t);if(await Promise.all(lp.map(async _=>{let E=await o[_];if(E)try{a[_]=await i.decodeAudioData(E)}catch{}})),a.music&&(p.m=d(u(a.music,.05,a.music.duration-.1,.6),1,e)),a.crowd&&(p.c=d(u(a.crowd,.5,a.crowd.duration-.5,1),0,n)),a.engine2){let _=u(a.engine2,.4,a.engine2.duration-.5,.4),E=i.createBiquadFilter();E.type="lowpass",E.frequency.value=2500,E.connect(n),h={lp:E,me:d(_,0,E,.6),ot:d(_,0,n,.8)}}a.idle&&(p.i=d(u(a.idle,.4,a.idle.duration-.5,.4),0,n));let g=i.createBuffer(1,i.sampleRate*2,i.sampleRate),y=g.getChannelData(0);for(let _=0;_<y.length;_++)y[_]=Math.random()*2-1;let M=i.createBiquadFilter();M.type="bandpass",M.frequency.value=700,M.Q.value=.5,M.connect(n),p.w=d(g,0,M),c=!0},toggle(){return r=!r,t&&t.gain.setTargetAtTime(r?.9:0,i.currentTime,.05),r},set(v){r=v,t&&(t.gain.value=r?.9:0)},play(v,m=1,g=1,y=0){if(!c||!a[v])return;let M=i.createBufferSource(),_=i.createGain();M.buffer=a[v],M.playbackRate.value=g,_.gain.value=m,M.connect(_).connect(n),M.start(0,y)},beep(v,m){if(!i)return;let g=i.createOscillator(),y=i.createGain(),M=i.currentTime;g.type="triangle",g.frequency.value=v,y.gain.setValueAtTime(.35,M),y.gain.exponentialRampToValueAtTime(.001,M+m),g.connect(y).connect(n),g.start(M),g.stop(M+m)},say(v,m,g=9){if(!c||!a["vo-"+v])return;let y=i.currentTime;if(!m&&(y<l+.8||y-(f[v]??-99)<g))return;if(p.v&&y<l)try{p.v.stop()}catch{}f[v]=y;let M=i.createBufferSource();M.buffer=a["vo-"+v],M.connect(s),M.start(),p.v=M,l=y+M.buffer.duration,e.gain.setTargetAtTime(.15,y,.08),e.gain.setTargetAtTime(.3,l,.25)},frame(v,m,g){if(!c)return;let y=i.currentTime,M=(b,x,S=.08)=>b.setTargetAtTime(x,y,S),_=g==="race"&&v.t>=-3.5,E=Ae(v.speed/31);h&&(M(h.me.G.gain,_&&v.t>0?fn(.16,.34,E):0),M(h.me.s.playbackRate,(v.air?1.32:fn(.55,1.12,E))+.16*v.boost,.1),M(h.lp.frequency,v.air?1500:fn(1400,6500,E)),M(h.ot.G.gain,_?m*.16:0),M(h.ot.s.playbackRate,fn(.7,1.05,E)*.93)),p.i&&M(p.i.G.gain,_&&v.t<.5?.35:0,.2),p.w&&M(p.w.G.gain,_?E*E*.1+(v.air?.05:0):0),p.c&&M(p.c.G.gain,g==="race"?.1+.42*Math.exp(-Math.max(0,v.z-8)/26)*(.5+.5*Math.exp(-(((v.x-190)/60)**2))+.6*Math.exp(-(((v.x-360)/60)**2))):.28,.3)},pause(v){i&&(v?i.suspend():i.resume())}};return p}var Pt=i=>document.getElementById(i),ri=(i,t,e)=>new O(i,t,e),Kv=5.4;var Ec=new URLSearchParams(location.search),hp=Ec.has("still"),ln=(i,t)=>Pt(i).classList.toggle("hide",!t),ue={name:"",rider:0,level:1,sound:1,gfx:"auto",best:{},races:0};try{Object.assign(ue,JSON.parse(localStorage.getItem("splashgp")||"{}"))}catch{}var js=()=>{try{localStorage.setItem("splashgp",JSON.stringify(ue))}catch{}},Bi=matchMedia("(pointer:coarse)").matches||Ec.has("touch");document.body.classList.toggle("touch",Bi);var Sc=i=>{let t=i/60|0,e=i-t*60;return t+":"+(e<10?"0":"")+e.toFixed(2)},xp=i=>String(i||"").replace(/\s+/g," ").trim().slice(0,12);ue.name=xp(ue.name);var _p=i=>i.replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),gu=i=>i===se.player&&ue.name?ue.name.toUpperCase():Nn[i].name,vp='<svg class="bolt" viewBox="0 0 20 32" aria-hidden="true"><path d="M13 0 1 18h7L5 32 19 12h-7L17 0z"/></svg>',jv=["","1<sup>ST</sup>","2<sup>ND</sup>","3<sup>RD</sup>","4<sup>TH</sup>"],up=`<span class="rh">${vp}Ride through a ring to refill turbo</span>`,Qv=Bi?"<span>Throttle is automatic</span><span><kbd>\u25C0 \u25B6</kbd>Steer</span><span><kbd>TURBO</kbd>Burn the bar</span><span>In the air: <kbd>\u25C0 \u25B6</kbd>Roll <kbd>FLIP</kbd> <kbd>SUPERMAN</kbd></span>"+up:"<span><kbd>\u2191</kbd>Go</span><span><kbd>\u2190 \u2192</kbd>Steer</span><span><kbd>\u2193</kbd>Brake</span><span><kbd>Space</kbd>Turbo</span><span>In the air: <kbd>\u2193</kbd>Backflip <kbd>\u2190 \u2192</kbd>Barrel roll <kbd>Space</kbd>Superman</span><span><kbd>R</kbd>Reset</span><span><kbd>P</kbd>Pause</span>"+up;Pt("keys").innerHTML=Pt("keys2").innerHTML=Qv;var vi={},_e={st:0,tq:null,l:0,r:0,a:0,z:0},yp={ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d",ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",Space:"t",ShiftLeft:"t",ShiftRight:"t"},Le,se,He="load",Vr=!1,Js=1,Ss=0,Oi=ue.rider,xu=0,$a=0,$s=null,ne=cp();ne.set(!!ue.sound);var ai=()=>se.R[se.player],Mp=i=>{let t=se&&ai();return!t||!t.jump||He!="race"?!1:(_e.tq={d:"B",u:"F",l:"L",r:"R",t:"S"}[i],_e.tw=!!t.trick,!0)},Ks=Pt("nm");Ks.value=ue.name;Ks.addEventListener("input",()=>{ue.name=xp(Ks.value),js(),Tc()});Ks.addEventListener("keydown",i=>{i.stopPropagation(),!i.isComposing&&(i.code==="Enter"?(i.preventDefault(),Ka()):i.code==="Escape"?Ks.blur():!Ks.value&&(i.code==="ArrowLeft"||i.code==="ArrowRight")&&(i.preventDefault(),Ja((Oi+(i.code==="ArrowLeft"?3:1))%4)))});addEventListener("keydown",i=>{let t=yp[i.code];if(t){(He==="race"||He==="menu"&&t!="t")&&i.preventDefault(),!i.repeat&&!vi[t]&&(vi[t]=1,Mp(t),He==="menu"&&!i.repeat&&(t=="l"&&Ja((Oi+3)%4),t=="r"&&Ja((Oi+1)%4)));return}i.repeat||(i.code==="Enter"&&document.activeElement===document.body&&(He==="menu"||He==="res")&&Ka(),(i.code==="KeyP"||i.code==="Escape")&&He==="race"&&wc(!Vr),i.code==="KeyR"&&He==="race"&&!ai().fin&&se.t>1&&se.reset(ai()),i.code==="KeyF"&&Pt("fps").classList.toggle("hide"),i.code==="KeyM"&&Pt("snd").click())});addEventListener("keyup",i=>{let t=yp[i.code];t&&(vi[t]=0)});addEventListener("blur",()=>{for(let i in vi)vi[i]=0;_e.l=_e.r=_e.a=_e.z=0});document.addEventListener("visibilitychange",()=>{document.hidden&&He==="race"&&wc(!0),ne.pause(document.hidden)});{let i=(t,e,n)=>{let s=Pt(t),r=()=>{_e[e]=0,s.classList.remove("on")};s.addEventListener("pointerdown",a=>{a.preventDefault();try{s.setPointerCapture(a.pointerId)}catch{}s.classList.add("on"),(!Mp(n)||e==="l"||e==="r")&&(_e[e]=1)});for(let a of["pointerup","pointercancel","lostpointercapture"])s.addEventListener(a,r)};i("tl","l","l"),i("tr","r","r"),i("ta","a","d"),i("tz","z","t")}{let i=()=>{let t=Pt("nl-badge-frame");document.body.classList.toggle("badge",!!t&&t.getBoundingClientRect().height>10)};new MutationObserver(i).observe(document.body,{childList:!0,subtree:!1,attributes:!1}),setInterval(i,1500)}addEventListener("contextmenu",i=>i.preventDefault());function ty(i){let t=ai(),e=t.in,n=(vi.r||_e.r?1:0)-(vi.l||_e.l?1:0);if(_e.st+=Ae(n-_e.st,-i*(n?7:10),i*(n?7:10)),!t.fin){if(e.st=_e.st,e.t=Bi?_e.z?0:1:vi.u?1:0,e.b=vi.d||_e.z?1:0,e.tb=vi.t||_e.a?1:0,_e.tq&&(t.jump&&!t.trick&&t.jump.t>.05?((!_e.tw||t.jump.T-t.jump.t>Xn[_e.tq].d*.85)&&(e.trick=_e.tq),_e.tq=null):t.jump||(_e.tq=null)),se.t<0)e.t&&!_e.pt&&(_e.thrT=se.t),_e.pt=e.t;else if(!_e.rk&&se.t<.25){let s=_e.thrT??(e.t?se.t:null);s!=null&&(_e.rk=1,s>-.32&&(t.kick=1.5,Zs("ROCKET START!",1.2),ne.play("whoosh",.6,1.2,.9)))}}}var ie=null;function lu(i){let t=ai(),e=t.speed,n=e>3?Math.atan2(t.vz,t.vx):t.yaw,s=t.yaw+fp(n-t.yaw)*.45;ie||(ie={a:t.yaw,y:t.y,h:0,d:6.4,f:62,ro:0,k:0});let r=fp(s-ie.a);ie.a+=r*Math.min(1,(t.jump?1.6:4.6)*i);let a=t.jump?1:0;ie.h+=(a-ie.h)*Math.min(1,3*i),ie.y+=((t.y<.9?.15:t.y)-ie.y)*Math.min(1,(t.x<13?9:5)*i);let o=Math.max(t.boost,t.kick>0?1:0);ie.k+=(o-ie.k)*Math.min(1,4*i),ie.d+=(6.3+2.6*ie.h+.9*ie.k-ie.d)*Math.min(1,4*i),ie.f+=(60+Ae(e/24)*12+13*ie.k-ie.f)*Math.min(1,4*i),ie.ro+=(-t.lean*.13-ie.ro)*Math.min(1,5*i);let l=Math.cos(ie.a),c=Math.sin(ie.a),h=(.012+.03*Ae(e/24)**2+.03*ie.k)*(t.air?.3:1)+(t.land<.4&&t.landV>4?.14*Math.exp(-t.land*9):0),f=y=>(Math.sin(Ss*y*6.1+y)*.6+Math.sin(Ss*y*13.7+y*3)*.4)*h,u=t.x-l*ie.d,d=t.z-c*ie.d,p=Od(u,d,1.2)+1.1;ie.g=p>0?Math.max(p,(ie.g||0)-9*i):Math.max(0,(ie.g||0)-9*i);let v=Math.max(Wn(u,d,se.t)+.7,Math.min(ie.g,p>0?9:ie.g)),m=Math.max(v,ie.y+2.35+.25*ie.h),g=t.x<13?Math.max(m,Ve+1.6*ni(16,4,u)+.6):m;return{p:ri(u+f(1.1),g+f(1.3),d+f(.9)),l:ri(t.x+l*7,fn(ie.y+.95,t.y+.7,.55*ie.h),t.z+c*7),f:ie.f,ro:ie.ro,rush:Ae(e/22-.35)*.75+ie.k*.6,streak:ie.k,who:t.k}}var fp=i=>{for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return i},Hr=null;function Sp(i){let t=se.R[Oi],e=innerWidth<innerHeight,n={z:t.z};Hr||(Hr={z:t.z}),Hr.z+=(n.z-Hr.z)*Math.min(1,5*i);let s=Hr.z,r=Math.sin(Ss*.3)*.18;return{p:ri(t.x+3.5,t.y+1.5+.05*Math.sin(Ss*.5),s+1+r),l:ri(t.x-.4,t.y+(e?1:1.12),s+(e?-.05:.78)),f:e?44:40,who:Oi,shEx:12,shF:ri(t.x,0,s),menu:Oi}}function ey(i,t,e){return{...t,p:i.p.clone().lerp(t.p,e),l:i.l.clone().lerp(t.l,e),f:fn(i.f,t.f,e),ro:(t.ro||0)*e}}function ny(i){if(He==="menu")return Sp(i);let t=ai();if(se.t<.7){let e=Ae((se.t+4)/4),n={p:ri(-10.6+1.2*e,5.6,ii),l:ri(10,4.9-.4*e,ii),f:54,who:t.k};return se.t<-.5?n:ey(n,lu(i),ni(-.5,.7,se.t))}if(t.fin){let e=se.t-t.fin;$s||($s={a:t.yaw});let n=$s.a+fn(-.5,.7,Ae(e/9)),s=fn(6.5,4.5,ni(0,2.5,e));return ni(.35,.36,e)?($s.c||($s.c=1,Le.cut()),{p:ri(t.x+Math.cos(n)*s,Math.max(1.75,t.y+1.4),t.z+Math.sin(n)*s),l:ri(t.x,t.y+1.35,t.z).add(ri(Math.sin(n),0,-Math.cos(n)).multiplyScalar(-1.5*(innerWidth>innerHeight?1:0)*ni(1.5,3,e))),f:44,who:t.k,flash:0}):lu(i)}return lu(i)}var Mu=[];{Pt("riders").innerHTML=Nn.map((n,s)=>`<button class="sk" data-i="${s}" style="--k:${n.main}">${n.name}</button>`).join(""),Pt("riders").onclick=n=>{let s=n.target.closest("button");s&&Ja(+s.dataset.i)},Pt("lv").innerHTML=Ha.map((n,s)=>`<button data-i="${s}">${n.n}</button>`).join(""),Pt("lv").onclick=n=>{let s=n.target.closest("button");s&&(ue.level=+s.dataset.i,js(),Tc())},Pt("pos").innerHTML=Nn.map(n=>`<div class="sk" style="--k:${n.main}"><i></i><s></s><b></b><em></em></div>`).join(""),Mu.push(...Pt("pos").children);let i=n=>n,t=n=>n,e="";for(let n=0;n<_n.N;n+=4)e+=(n?"L":"M")+_n.x[n].toFixed(1)+" "+_n.z[n].toFixed(1);Pt("map").setAttribute("viewBox","-12 8 458 80"),Pt("map").innerHTML=`<path d="${e}Z" fill="none" stroke="rgba(10,24,48,.8)" stroke-width="13" stroke-linejoin="round"/><path d="${e}Z" fill="none" stroke="#fff" stroke-width="4"/><path d="M-4 17.25H70" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/><path d="M372 6V29" stroke="#c8ff3d" stroke-width="6"/>`+hc.map(n=>`<rect x="${n[0]-5}" y="${n[1]-5}" width="10" height="10" transform="rotate(45 ${n[0]} ${n[1]})" fill="#c8ff3d" stroke="#0a1830" stroke-width="2.5"/>`).join("")+Nn.map(n=>`<circle r="8" fill="${n.main}" stroke="#fff" stroke-width="2.5"/>`).join("")}var cu=[...Pt("map").querySelectorAll("circle")],hu=[...Pt("map").querySelectorAll("rect")];function iy(){Mu.forEach((i,t)=>{let e=i.querySelector("b"),n=gu(t);e.textContent=n,e.style.fontSize=Math.min(1,7.5/n.length)+"em"})}function Tc(){[...Pt("riders").children].forEach((e,n)=>e.setAttribute("aria-pressed",n===Oi)),[...Pt("lv").children].forEach((e,n)=>e.setAttribute("aria-pressed",n===ue.level));let i=Nn[Oi],t=ue.name?ue.name.toUpperCase():i.name;Pt("plate").innerHTML=`<b class="sk" style="background:${i.main};font-size:calc(var(--u)*${Math.min(8,60/t.length)})">${_p(t)}<small>#${i.num}</small></b><span class="sk">${ue.name?"Riding as "+i.name:i.tag}</span>`}function Ja(i){Oi=ue.rider=i,js(),Tc(),ne.start(),ne.play("whoosh",.25,1.6,1)}function Zs(i,t=1.4,e){Pt("msg").innerHTML=`<span class="sk" style="${e?"background:"+e:""}">${i}</span>`,Pt("msg").style.opacity=1,xu=t}function dp(i,t,e){let n=document.createElement("div");n.className="sk",n.style.setProperty("--k",e),n.innerHTML=i+(t?`<small>+${t}</small>`:"");let s=Pt("call");for(s.append(n);s.children.length>(Bi?2:4);)s.firstChild.remove();setTimeout(()=>n.style.opacity=0,1700),setTimeout(()=>n.remove(),2100)}var pp=()=>{let i=Pt("tb");i.classList.remove("hit"),i.offsetWidth,i.classList.add("hit")},mp={},Fi=(i,t,e)=>{mp[i]!==e&&(mp[i]=e,t.innerHTML=e)},_u="";function sy(i){let t=ai(),e=se.t;Pt("hud").classList.toggle("fin",!!t.fin);let n=e<-1.8?"":e<-1.2?"3":e<-.6?"2":e<0?"1":e<.8?"GO!":"";if(n!==_u){_u=n;let o=Pt("cd");o.textContent=n,o.style.color=n==="GO!"?"var(--lime)":"#fff",o.classList.remove("pop"),o.offsetWidth,o.classList.add("pop"),n&&ne.beep(n==="GO!"?1480:740,n==="GO!"?.6:.2),n==="GO!"&&(ne.say("off",!0),ne.play("roar",.5))}let s=[...se.R].sort((o,l)=>o.pos-l.pos),r=s[0];s.forEach((o,l)=>{let c=Mu[o.k],h=`calc(var(--u)*${l*4.35})`;c._t!==h&&(c._t=h,c.style.top=h),Fi("p"+o.k,c.children[0],l+1),c.classList.toggle("me",o.k===se.player),(yu+o.k*3)%12===0&&Fi("g"+o.k,c.querySelector("em"),l===0||e<1?"":o.fin&&r.fin?"+"+(o.fin-r.fin).toFixed(2):"+"+Math.max(0,(r.P-o.P)/22).toFixed(1))}),Fi("lap",Pt("lap").firstElementChild,`LAP ${Math.min(ys,t.lap+1)}/${ys}`),Fi("time",Pt("lap").lastElementChild,Sc(Math.max(0,t.fin||e))),Fi("spd",Pt("sp").querySelector("span"),String(Math.round(t.speed*Kv))),Pt("tb").firstElementChild.style.transform=`scaleX(${t.turbo.toFixed(3)})`,Pt("tb").classList.toggle("on",t.boost>0),Pt("tb").classList.toggle("full",t.turbo>.95&&!t.boost),Fi("pl",Pt("pl"),e>1?jv[t.pos]:""),se.R.forEach((o,l)=>{cu[l].setAttribute("cx",o.x),cu[l].setAttribute("cy",o.z),cu[l].setAttribute("r",l===se.player?10:7)}),se.rings.forEach((o,l)=>{let c=o.t>0?.2:1;hu[l]._o!==c&&(hu[l].style.opacity=hu[l]._o=c)}),xu>0&&(xu-=i)<=0&&(Pt("msg").style.opacity=0);let a=t.jump;if(ln("air",!!a&&!t.fin),a){let o=Ae(1-a.t/a.T),l=Pt("air"),c=t.trick?Xn[t.trick.id].d*.8-t.trick.t:0,h=c>a.T-a.t;l.querySelector("i").style.transform=`scaleX(${o})`,l.querySelector("u").style.transform=`scaleX(${t.trick?Ae((Xn[t.trick.id].d-t.trick.t)/a.T):0})`,l.classList.toggle("bad",h),Fi("air",l.querySelector("p"),t.trick?h?"TOO LATE!":"HOLD ON\u2026":a.T-a.t>Xn.L.d?Bi?"\u25C0 \u25B6 roll \xB7 FLIP \xB7 SUPERMAN":"<kbd>\u2193</kbd>flip &nbsp;<kbd>\u2190 \u2192</kbd>roll &nbsp;<kbd>Space</kbd>superman":"LAND IT")}Bi&&(Fi("ta",Pt("ta"),a?"FLIP":"TURBO"),Fi("tz",Pt("tz"),a?"SUPER<br>MAN":"BRAKE"))}function ry(){let i=ai();for(let t of se.ev){Le.event(t,se);let e=t.k===se.player,n=se.R[t.k],s=e?0:Math.hypot(n.x-i.x,n.z-i.z),r=e?1:Math.max(0,1-s/45);if((t.type==="splash"||t.type==="land"||t.type==="wipe")&&ne.play("splash",.55*r*Ae(t.v/9,.4,1.2),t.type==="wipe"?.8:.95+Math.random()*.2),t.type==="hop"&&ne.play("splash",.18*r,1.4),e)switch(t.type){case"lip":ne.play("whoosh",.35,1.1,1),i.z<45&&ne.play("roar",.25,1);break;case"trickDone":dp(Xn[t.id].n,t.p,Nn[t.k].main),ne.beep(520+130*t.n,.16),t.n===1&&ne.say({B:"flip",F:"flip",L:"roll",R:"roll",S:"super"}[t.id],!1,16);break;case"bank":t.n>1&&(Zs(`${t.n}x COMBO +${t.p}`,1.5),ne.say("combo",!1,20),ne.play("roar",.5));break;case"wipe":Zs("WIPEOUT!",1.4,"var(--red)"),ne.say("wipe",!0);break;case"turbo":ne.play("whoosh",.5,1.5,1.1);break;case"reset":_e.tq=null,Pt("fade").style.opacity=1,ne.play("whoosh",.35,.7,.8);break;case"placed":Le.cut(),ie=null,Pt("fade").style.opacity=0,Zs("BACK ON TRACK",fc);break;case"ring":Zs(vp+"TURBO FULL",1.2),pp(),[784,988,1319].forEach((a,o)=>setTimeout(()=>ne.beep(a,.18),o*75)),ne.play("whoosh",.45,1.7,1);break;case"can":pp(),ne.beep(980,.1),setTimeout(()=>ne.beep(1470,.14),70);break;case"buoy":case"bump":case"knock":ne.beep(130,.12);break;case"pass":t.pos===1&&se.t>9&&!i.fin&&ne.say("lead",!1,14);break;case"lap":Zs(t.lap===ys?"FINAL LAP":"LAP "+t.lap,1.8,t.lap===ys?"var(--red)":""),t.lap===ys&&ne.say("final",!0),ne.play("roar",.4);break;case"finish":Js=.25,Pt("call").innerHTML="",$a=0,ne.say(t.place===1?"win":"lose",!0),ne.play("roar",.9),t.place===1&&(ne.play("pop",.8),setTimeout(()=>ne.play("pop",.7,.85),900)),Zs(["","WINNER!","2ND PLACE","3RD PLACE","4TH PLACE"][t.place],2.2,t.place===1?"var(--red)":"");break}else t.type==="pass"&&t.pos===1&&i.pos===2&&se.t>9&&!i.fin&&ne.say("lost",!1,14),t.type==="trickDone"&&s<40&&!Bi&&dp(Nn[t.k].name+" "+Xn[t.id].n.toLowerCase(),0,"rgba(10,24,48,.8)")}se.ev.length=0}function bp(){let i=[[1,2,0,3],[2,1,0,3],[0,3,1,2],[0,3,2,1]];return new dc({player:Oi,level:ue.level,seed:Math.random()*1e9|0})}function vu(){He="menu",Vr=!1,Pt("fade").style.opacity=0,se=bp(),Le.reset(),ie=null,Hr=null,$s=null,Js=1,ln("menu",1),ln("hud",0),ln("res",0),ln("pause",0),ln("pz",0),ln("gfx",1),Tc()}function Ka(){ne.start();let i=ue.races;ue.races++,js(),se=bp(),Le.reset(),ie=null,$s=null,Js=1,_u="",_e.rk=0,_e.thrT=null,_e.pt=0,_e.tq=null,$a=0,He="race",Vr=!1,iy(),Pt("call").innerHTML="",Pt("msg").style.opacity=Pt("fade").style.opacity=0;for(let t of["menu","res","pause"])ln(t,0);ln("hud",1),ln("pz",1),ln("gfx",0),ln("touch",Bi),document.activeElement&&document.activeElement.blur(),setTimeout(()=>ne.say("ready",!0),250)}function wc(i){He!=="race"||ai().fin||(Vr=i,ln("pause",i),ne.pause(i),i||(Za=0))}function gp(i){let t=ai();if(i){He="res",ln("hud",0),ln("res",1),ln("pz",0),ln("gfx",1);let n=ue.best[ue.level],s=!n||t.fin<n;s&&(ue.best[ue.level]=t.fin,js()),Pt("rh").textContent=t.pos===1?gu(t.k)+" WINS":["","","2ND PLACE","3RD PLACE","4TH PLACE"][t.pos],Pt("rs").textContent=s?"New best time on "+Ha[ue.level].n:"Best on "+Ha[ue.level].n+": "+Sc(ue.best[ue.level]);let r=Object.values(t.tricks).reduce((a,o)=>a+o,0);Pt("st").textContent=`Best lap ${Sc(Math.min(...t.lapT.slice(1)))}. ${r} trick${r===1?"":"s"} landed for ${t.score} points, ${t.rings} turbo ring${t.rings===1?"":"s"} and ${t.cans} can${t.cans===1?"":"s"} grabbed, ${t.wipes} wipeout${t.wipes===1?"":"s"}.`}let e=[...se.R].sort((n,s)=>n.pos-s.pos);Fi("tab",Pt("tab"),e.map((n,s)=>`<div class="sk ${n.k===se.player?"me":""}" style="--k:${Nn[n.k].main}"><i>${s+1}</i>${_p(gu(n.k))}<span>${n.score} pts</span><span>${n.fin?Sc(n.fin):"racing"}</span></div>`).join(""))}Pt("go").onclick=Pt("again").onclick=Pt("restart").onclick=()=>{ne.pause(!1),Ka()};Pt("tomenu").onclick=Pt("quit").onclick=()=>{ne.pause(!1),vu()};Pt("resume").onclick=()=>wc(!1);Pt("pz").onclick=()=>wc(!Vr);var Ep=()=>Pt("snd").textContent=ne.on?"Sound on":"Sound off";Pt("snd").onclick=()=>{ne.start(),ue.sound=ne.toggle()?1:0,js(),Ep()};Ep();var bc=["auto","low","medium","high"],Tp=()=>Bi?Math.min(screen.width,screen.height)>700?1:0:2,wp=()=>Pt("gfx").textContent="Graphics: "+ue.gfx[0].toUpperCase()+ue.gfx.slice(1);wp();Pt("gfx").onclick=()=>{ue.gfx=bc[(bc.indexOf(ue.gfx)+1)%4],js(),wp(),Le.setTier(ue.gfx==="auto"?Tp():bc.indexOf(ue.gfx)-1),Le.setScale(1),Le.cut(),Gr=0};var uu=0,fu=0,Za=0,yu=0,du=0,pu=0,Gr=0;function Ap(i){if(yu++,Ss+=i,Vr)return;let t=i*Js;if(He==="race"||He==="res"){He==="race"&&ty(t);let r=Math.max(1,Math.ceil(t*120));for(let a=0;a<r;a++)se.step(t/r);ry(),ai().fin&&($a+=i,$a>.9&&(Js=Math.min(1,Js+i*1.5)),$a>3.6&&He==="race"?gp(!0):He==="res"&&yu%20===0&&gp()),He==="race"&&sy(i)}else t=i;let e=ny(t);He==="menu"&&(e.wt=Ss),Le.frame(se,e,t,Ss);let n=ai(),s=0;for(let r of se.R)r!==n&&(s=Math.max(s,1-Math.hypot(r.x-n.x,r.z-n.z)/30));ne.frame({...n,t:se.t},s,He==="res"?"race":He)}function ay(i){if(ue.gfx!=="auto"||He==="load"||document.hidden||i>250||(du+=i,++pu<45))return;let t=du/pu;du=pu=0,t>20.5?Gr++:Gr=Math.max(0,Gr-.5),Gr>=2&&(Gr=0,t>34&&Le.tier>0?Le.setTier(Le.tier-1):Le.scale>.66?Le.setScale(Le.scale*.86):Le.tier>0?Le.setTier(Le.tier-1):Le.scale>.5&&Le.setScale(Le.scale*.9))}function Rp(i){if(requestAnimationFrame(Rp),!Za){Za=i;return}let t=i-Za;Za=i,uu+=t,++fu>=30&&(Pt("fps").textContent=Math.round(1e3*fu/uu)+" fps \xB7 "+["low","medium","high"][Le.tier]+" \xB7 "+Le.px.join("x"),uu=fu=0),ay(t),Ap(Math.min(t/1e3,.05))}var mu=["Filling the sea\u2026","Building the beach\u2026","Waxing the skis\u2026","Waking the riders\u2026","Letting the crowd in\u2026","Checking the start lights\u2026"];(async()=>{try{await Promise.all(["900 20px Saira Extra Condensed","700 20px Saira Extra Condensed"].map(n=>document.fonts.load(n)));let i=Pt("c"),t=Ec.has("q")?+Ec.get("q"):ue.gfx==="auto"?Tp():bc.indexOf(ue.gfx)-1;Le=await op(i,n=>{Pt("bar").firstElementChild.style.width=n*100+"%",Pt("lt").textContent=mu[Math.min(mu.length-1,n*mu.length|0)]},t,hp);let e=()=>Le.resize(innerWidth,innerHeight);e(),addEventListener("resize",e),vu(),await Le.steps(),Le.frame(se,Sp(.016),.016,0),ln("opts",1),!ue.name&&!Bi&&Ks.focus({preventScroll:!0}),Pt("load").style.opacity=0,setTimeout(()=>ln("load",0),500),window.GAME={get G(){return se},E:Le,tick:Ap,start:Ka,menu:vu,K:vi,I:_e,A:ne,set sel(n){Ja(n)},get mode(){return He},get cam(){return ie},set slow(n){Js=n},frame:(n,s)=>Le.frame(se,{...n,p:ri(...n.p),l:ri(...n.l)},.016,Ss+=.016),ready:1},hp||requestAnimationFrame(Rp)}catch(i){console.error(i),Pt("lt").textContent="This browser could not start the 3D view. Try Chrome or Safari with hardware acceleration on. ("+(i&&i.message||i)+")"}})();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
