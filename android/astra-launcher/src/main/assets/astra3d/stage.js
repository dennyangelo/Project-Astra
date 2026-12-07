self.__ASTRA_POLY="(function(){\nfunction at(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return n<0||n>=this.length?undefined:this[n];}\n[Array,String,Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array].forEach(function(C){if(!C.prototype.at)Object.defineProperty(C.prototype,'at',{value:at,writable:true,configurable:true});});\nif(!Object.hasOwn)Object.hasOwn=function(o,k){return Object.prototype.hasOwnProperty.call(o,k);};\nif(!String.prototype.replaceAll)String.prototype.replaceAll=function(a,b){return typeof a==='string'?this.split(a).join(b):this.replace(a,b);};\nif(!Promise.allSettled)Promise.allSettled=function(ps){return Promise.all(Array.from(ps,function(p){return Promise.resolve(p).then(function(v){return{status:'fulfilled',value:v};},function(e){return{status:'rejected',reason:e};});}));};\nif(typeof globalThis.FinalizationRegistry!=='function')globalThis.FinalizationRegistry=function(){this.register=function(){};this.unregister=function(){return false;};};\nif(typeof globalThis.WeakRef!=='function')globalThis.WeakRef=function(t){this.deref=function(){return t;};};\n[typeof CanvasRenderingContext2D!=='undefined'&&CanvasRenderingContext2D,typeof OffscreenCanvasRenderingContext2D!=='undefined'&&OffscreenCanvasRenderingContext2D,typeof Path2D!=='undefined'&&Path2D].forEach(function(C){if(C&&!C.prototype.roundRect)C.prototype.roundRect=function(x,y,w,h,r){r=Array.isArray(r)?(r[0]||0):(r||0);r=Math.max(0,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+r,y);this.lineTo(x+w-r,y);this.quadraticCurveTo(x+w,y,x+w,y+r);this.lineTo(x+w,y+h-r);this.quadraticCurveTo(x+w,y+h,x+w-r,y+h);this.lineTo(x+r,y+h);this.quadraticCurveTo(x,y+h,x,y+h-r);this.lineTo(x,y+r);this.quadraticCurveTo(x,y,x+r,y);this.closePath();};});\nif(typeof Element!=='undefined'&&!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(){while(this.firstChild)this.removeChild(this.firstChild);this.append.apply(this,arguments);};\nif(typeof globalThis.structuredClone!=='function')globalThis.structuredClone=function(v){return JSON.parse(JSON.stringify(v));};\n})();";(0,eval)(self.__ASTRA_POLY);
(()=>{var od=0,pu=1,ad=2;var ea=1,ld=2,Vr=3,Ps=0,An=1,Et=2,Qs=0,Cn=1,Pn=2,mu=3,gu=4,cd=5;var er=100,ud=101,hd=102,dd=103,fd=104,pd=200,md=201,gd=202,xd=203,xu=204,vu=205,vd=206,Ed=207,_d=208,yd=209,Md=210,Sd=211,bd=212,Td=213,Rd=214,qa=0,Ya=1,Za=2,Lr=3,Ja=4,Ka=5,$a=6,ja=7,Tl=0,wd=1,Ad=2,zi=0,Eu=1,_u=2,yu=3,ta=4,Mu=5,Su=6,bu=7;var Tu=300,tr=301,Wr=302,Rl=303,wl=304,Yn=1e3,Oi=1001,Qa=1002,Sn=1003,Cd=1004;var na=1005;var vn=1006,Al=1007;var as=1008;var Zn=1009,Ru=1010,wu=1011,Xr=1012,Cl=1013,bi=1014,di=1015,Ti=1016,Pl=1017,Il=1018,nr=1020,Au=35902,Cu=35899,Pu=1021,Iu=1022,Ri=1023,is=1026,ls=1027,Ll=1028,Hl=1029,Is=1030,Dl=1031;var Nl=1033,ia=33776,sa=33777,ra=33778,oa=33779,Ul=35840,Ol=35841,Fl=35842,Bl=35843,kl=36196,Gl=37492,zl=37496,Vl=37488,Wl=37489,aa=37490,Xl=37491,ql=37808,Yl=37809,Zl=37810,Jl=37811,Kl=37812,$l=37813,jl=37814,Ql=37815,ec=37816,tc=37817,nc=37818,ic=37819,sc=37820,rc=37821,oc=36492,ac=36494,lc=36495,cc=36283,uc=36284,la=36285,hc=36286;var So=2300,el=2301,Wa=2302,iu=2303,su=2400,ru=2401,ou=2402;var Pd=3200;var ca=0,Id=1,On="",Gt="srgb",bo="srgb-linear",To="linear",Xt="srgb";var Xa=7680;var Ld=519,Hd=512,Dd=513,Nd=514,Lu=515,Ud=516,Od=517,Hu=518,Du=519,Fd=35044,ua=35048;var Nu="300 es",ci=2e3,Hr=2001;function Sp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function bp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ro(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bd(){let s=Ro("canvas");return s.style.display="block",s}var Ah={},Dr=null;function Uu(...s){let e="THREE."+s.shift();Dr?Dr("log",e,...s):console.log(e,...s)}function kd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function gt(...s){s=kd(s);let e="THREE."+s.shift();if(Dr)Dr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function vt(...s){s=kd(s);let e="THREE."+s.shift();if(Dr)Dr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ys(...s){let e=s.join(" ");e in Ah||(Ah[e]=!0,gt(...s))}function Gd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zd={[qa]:qa,[Za]:$a,[Ja]:Ja,[Lr]:Ka,[Ya]:Ya,[$a]:Za,[ja]:ja,[Ka]:Lr},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ch=1234567,Eo=Math.PI/180,Nr=180/Math.PI;function ir(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function Lt(s,e,t){return Math.max(e,Math.min(t,s))}function Ou(s,e){return(s%e+e)%e}function Tp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Rp(s,e,t){return s!==e?(t-s)/(e-s):0}function _o(s,e,t){return(1-t)*s+t*e}function wp(s,e,t,n){return _o(s,e,1-Math.exp(-t*n))}function Ap(s,e=1){return e-Math.abs(Ou(s,e*2)-e)}function Cp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Pp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ip(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Lp(s,e){return s+Math.random()*(e-s)}function Hp(s){return s*(.5-Math.random())}function Dp(s){s!==void 0&&(Ch=s);let e=Ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Np(s){return s*Eo}function Up(s){return s*Nr}function Op(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Fp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Fu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*d,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*u,a*c);break;default:gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Bu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(s,e){if(e.constructor===Float32Array)return s;let t=Bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Wd(s,e){if(e.constructor===Float32Array)return s;let t=Bu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var Z={DEG2RAD:Eo,RAD2DEG:Nr,generateUUID:ir,clamp:Lt,euclideanModulo:Ou,mapLinear:Tp,inverseLerp:Rp,lerp:_o,damp:wp,pingpong:Ap,smoothstep:Cp,smootherstep:Pp,randInt:Ip,randFloat:Lp,randFloatSpread:Hp,seededRandom:Dp,degToRad:Np,radToDeg:Up,isPowerOfTwo:Op,ceilPowerOfTwo:Fp,floorPowerOfTwo:Fu,setQuaternionFromProperEuler:Bp,normalize:Wd,denormalize:Vd},Xu=class Xu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xu.prototype.isVector2=!0;var be=Xu,ui=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(d!==v||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*v;p<0&&(h=-h,f=-f,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let E=Math.acos(p),y=Math.sin(E);m=Math.sin(m*E)/y,a=Math.sin(a*E)/y,l=l*m+h*a,c=c*m+f*a,u=u*m+g*a,d=d*m+v*a}else{l=l*m+h*a,c=c*m+f*a,u=u*m+g*a,d=d*m+v*a;let E=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=E,c*=E,u*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-a*f,e[t+2]=c*g+u*f+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},qu=class qu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};qu.prototype.isVector3=!0;var P=qu,Dc=new P,Ph=new ui,Yu=class Yu{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],E=i[1],y=i[4],_=i[7],b=i[2],S=i[5],x=i[8];return r[0]=o*v+a*E+l*b,r[3]=o*p+a*y+l*S,r[6]=o*m+a*_+l*x,r[1]=c*v+u*E+d*b,r[4]=c*p+u*y+d*S,r[7]=c*m+u*_+d*x,r[2]=h*v+f*E+g*b,r[5]=h*p+f*y+g*S,r[8]=h*m+f*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,g=t*d+n*h+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=h*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yu.prototype.isMatrix3=!0;var Tt=Yu,Nc=new Tt,Ih=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let s={enabled:!0,workingColorSpace:bo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xt&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xt&&(i.r=Ir(i.r),i.g=Ir(i.g),i.b=Ir(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?To:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[bo]:{primaries:e,whitePoint:n,transfer:To,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:Xt,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),s}var Ft=kp();function ns(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ir(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var xr,tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xr===void 0&&(xr=Ro("canvas")),xr.width=e.width,xr.height=e.height;let i=xr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ro("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ns(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ns(t[n]/255)*255):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gp=0,Ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Uc(i[o].image)):r.push(Uc(i[o]))}else r=Uc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Uc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?tl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var zp=0,Oc=new P,Vn=class s extends Bi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Oi,i=Oi,r=vn,o=as,a=Ri,l=Zn,c=s.DEFAULT_ANISOTROPY,u=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ir(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yn:e.x=e.x-Math.floor(e.x);break;case Oi:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yn:e.y=e.y-Math.floor(e.y);break;case Oi:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Tu;Vn.DEFAULT_ANISOTROPY=1;var Zu=class Zu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,b=(m+1)/2,S=(u+h)/4,x=(d+v)/4,M=(g+p)/4;return y>_&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=x/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=M/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=x/r,i=M/r),this.set(n,i,r,t),this}let E=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(d-v)/E,this.z=(h-u)/E,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zu.prototype.isVector4=!0;var cn=Zu,nl=class extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new cn(0,0,e,t),this.scissorTest=!1,this.viewport=new cn(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wo=class extends Vn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends Vn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bl=class bl{constructor(e,t,n,i,r,o,a,l,c,u,d,h,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,d,h,f,g,v,p)}set(e,t,n,i,r,o,a,l,c,u,d,h,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/vr.setFromMatrixColumn(e,0).length(),r=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Wp)}lookAt(e,t,n){let i=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),gs.crossVectors(n,Qn),gs.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),gs.crossVectors(n,Qn)),gs.normalize(),ya.crossVectors(Qn,gs),i[0]=gs.x,i[4]=ya.x,i[8]=Qn.x,i[1]=gs.y,i[5]=ya.y,i[9]=Qn.y,i[2]=gs.z,i[6]=ya.z,i[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],E=n[3],y=n[7],_=n[11],b=n[15],S=i[0],x=i[4],M=i[8],C=i[12],T=i[1],A=i[5],I=i[9],O=i[13],L=i[2],B=i[6],q=i[10],G=i[14],re=i[3],Y=i[7],ee=i[11],W=i[15];return r[0]=o*S+a*T+l*L+c*re,r[4]=o*x+a*A+l*B+c*Y,r[8]=o*M+a*I+l*q+c*ee,r[12]=o*C+a*O+l*G+c*W,r[1]=u*S+d*T+h*L+f*re,r[5]=u*x+d*A+h*B+f*Y,r[9]=u*M+d*I+h*q+f*ee,r[13]=u*C+d*O+h*G+f*W,r[2]=g*S+v*T+p*L+m*re,r[6]=g*x+v*A+p*B+m*Y,r[10]=g*M+v*I+p*q+m*ee,r[14]=g*C+v*O+p*G+m*W,r[3]=E*S+y*T+_*L+b*re,r[7]=E*x+y*A+_*B+b*Y,r[11]=E*M+y*I+_*q+b*ee,r[15]=E*C+y*O+_*G+b*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],E=l*f-c*h,y=a*f-c*d,_=a*h-l*d,b=o*f-c*u,S=o*h-l*u,x=o*d-a*u;return t*(v*E-p*y+m*_)-n*(g*E-p*b+m*S)+i*(g*y-v*b+m*x)-r*(g*_-v*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],E=t*a-n*o,y=t*l-i*o,_=t*c-r*o,b=n*l-i*a,S=n*c-r*a,x=i*c-r*l,M=u*v-d*g,C=u*p-h*g,T=u*m-f*g,A=d*p-h*v,I=d*m-f*v,O=h*m-f*p,L=E*O-y*I+_*A+b*T-S*C+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/L;return e[0]=(a*O-l*I+c*A)*B,e[1]=(i*I-n*O-r*A)*B,e[2]=(v*x-p*S+m*b)*B,e[3]=(h*S-d*x-f*b)*B,e[4]=(l*T-o*O-c*C)*B,e[5]=(t*O-i*T+r*C)*B,e[6]=(p*_-g*x-m*y)*B,e[7]=(u*x-h*_+f*y)*B,e[8]=(o*I-a*T+c*M)*B,e[9]=(n*T-t*I-r*M)*B,e[10]=(g*S-v*_+m*E)*B,e[11]=(d*_-u*S-f*E)*B,e[12]=(a*C-o*A-l*M)*B,e[13]=(t*A-n*C+i*M)*B,e[14]=(v*y-g*b-p*E)*B,e[15]=(u*b-d*y+h*E)*B,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,g=r*d,v=o*u,p=o*d,m=a*d,E=l*c,y=l*u,_=l*d,b=n.x,S=n.y,x=n.z;return i[0]=(1-(v+m))*b,i[1]=(f+_)*b,i[2]=(g-y)*b,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(h+m))*S,i[6]=(p+E)*S,i[7]=0,i[8]=(g+y)*x,i[9]=(p-E)*x,i[10]=(1-(h+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=vr.set(i[0],i[1],i[2]).length(),a=vr.set(i[4],i[5],i[6]).length(),l=vr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,u=1/a,d=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=d,Ei.elements[9]*=d,Ei.elements[10]*=d,t.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=ci,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===ci)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Hr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ci,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===ci)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Hr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};bl.prototype.isMatrix4=!0;var Wt=bl,vr=new P,Ei=new Wt,Vp=new P(0,0,0),Wp=new P(1,1,1),gs=new P,ya=new P,Qn=new P,Hh=new Wt,Dh=new ui,ki=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var Ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xp=0,Nh=new P,Er=new ui,$i=new Wt,Ma=new P,ho=new P,qp=new P,Yp=new ui,Uh=new P(1,0,0),Oh=new P(0,1,0),Fh=new P(0,0,1),Bh={type:"added"},Zp={type:"removed"},_r={type:"childadded",child:null},Fc={type:"childremoved",child:null},En=class s extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new ki,n=new ui,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Tt}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Nh.copy(e).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ma.copy(e):Ma.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(ho,Ma,this.up):$i.lookAt(Ma,ho,this.up),this.quaternion.setFromRotationMatrix($i),i&&($i.extractRotation(i.matrixWorld),Er.setFromRotationMatrix($i),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(vt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bh),_r.child=e,this.dispatchEvent(_r),_r.child=null):vt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zp),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bh),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,e,qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};En.DEFAULT_UP=new P(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ht=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Sa={h:0,s:0,l:0};function Bc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ft.workingColorSpace){if(e=Ou(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Bc(o,r,e+1/3),this.g=Bc(o,r,e),this.b=Bc(o,r,e-1/3)}return Ft.colorSpaceToWorking(this,i),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=Xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Ft.workingToColorSpace(Dn.copy(this),e),Math.round(Lt(Dn.r*255,0,255))*65536+Math.round(Lt(Dn.g*255,0,255))*256+Math.round(Lt(Dn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,i=Dn.g,r=Dn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Gt){Ft.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,i=Dn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(Sa);let n=_o(xs.h,Sa.h,t),i=_o(xs.s,Sa.s,t),r=_o(xs.l,Sa.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new De;De.NAMES=Xd;var Ms=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new P,ji=new P,kc=new P,Qi=new P,yr=new P,Mr=new P,kh=new P,Gc=new P,zc=new P,Vc=new P,Wc=new cn,Xc=new cn,qc=new cn,ys=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_i.subVectors(e,t),i.cross(_i);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){_i.subVectors(i,t),ji.subVectors(n,t),kc.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(ji),l=_i.dot(kc),c=ji.dot(ji),u=ji.dot(kc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Wc.setScalar(0),Xc.setScalar(0),qc.setScalar(0),Wc.fromBufferAttribute(e,t),Xc.fromBufferAttribute(e,n),qc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Wc,r.x),o.addScaledVector(Xc,r.y),o.addScaledVector(qc,r.z),o}static isFrontFacing(e,t,n,i){return _i.subVectors(n,t),ji.subVectors(e,t),_i.cross(ji).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),_i.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;yr.subVectors(i,n),Mr.subVectors(r,n),Gc.subVectors(e,n);let l=yr.dot(Gc),c=Mr.dot(Gc);if(l<=0&&c<=0)return t.copy(n);zc.subVectors(e,i);let u=yr.dot(zc),d=Mr.dot(zc);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(yr,o);Vc.subVectors(e,r);let f=yr.dot(Vc),g=Mr.dot(Vc);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Mr,a);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return kh.subVectors(r,i),a=(d-u)/(d-u+(f-g)),t.copy(i).addScaledVector(kh,a);let m=1/(p+v+h);return o=v*m,a=h*m,t.copy(n).addScaledVector(yr,o).addScaledVector(Mr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gi=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fo),Ta.subVectors(this.max,fo),Sr.subVectors(e.a,fo),br.subVectors(e.b,fo),Tr.subVectors(e.c,fo),vs.subVectors(br,Sr),Es.subVectors(Tr,br),Vs.subVectors(Sr,Tr);let t=[0,-vs.z,vs.y,0,-Es.z,Es.y,0,-Vs.z,Vs.y,vs.z,0,-vs.x,Es.z,0,-Es.x,Vs.z,0,-Vs.x,-vs.y,vs.x,0,-Es.y,Es.x,0,-Vs.y,Vs.x,0];return!Yc(t,Sr,br,Tr,Ta)||(t=[1,0,0,0,1,0,0,0,1],!Yc(t,Sr,br,Tr,Ta))?!1:(Ra.crossVectors(vs,Es),t=[Ra.x,Ra.y,Ra.z],Yc(t,Sr,br,Tr,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new P,new P,new P,new P,new P,new P,new P,new P],yi=new P,ba=new Gi,Sr=new P,br=new P,Tr=new P,vs=new P,Es=new P,Vs=new P,fo=new P,Ta=new P,Ra=new P,Ws=new P;function Yc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ws.fromArray(s,r);let a=i.x*Math.abs(Ws.x)+i.y*Math.abs(Ws.y)+i.z*Math.abs(Ws.z),l=e.dot(Ws),c=t.dot(Ws),u=n.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var xn=new P,wa=new be,Kp=0,lt=class extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fd,this.updateRanges=[],this.gpuType=di,this.version=0,this._normalizationScale=e!==void 0?Bu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wa.fromBufferAttribute(this,t),wa.applyMatrix3(e),this.setXY(t,wa.x,wa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wd(e,this.array)}};var Co=class extends lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Po=class extends lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends lt{constructor(e,t,n){super(new Float32Array(e),t,n)}},$p=new Gi,po=new P,Zc=new P,Ss=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$p.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;po.subVectors(e,this.center);let t=po.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(po,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(po.copy(e.center).add(Zc)),this.expandByPoint(po.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jp=0,li=new Wt,Jc=new En,Rr=new P,ei=new Gi,mo=new Gi,Mn=new P,ut=class s extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sp(e)?Po:Co)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return Jc.lookAt(e),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(ei.min,mo.min),ei.expandByPoint(Mn),Mn.addVectors(ei.max,mo.max),ei.expandByPoint(Mn)):(ei.expandByPoint(mo.min),ei.expandByPoint(mo.max))}ei.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Mn.fromBufferAttribute(a,c),l&&(Rr.fromBufferAttribute(e,c),Mn.add(Rr)),i=Math.max(i,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new lt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;let u=new P,d=new P,h=new P,f=new be,g=new be,v=new be,p=new P,m=new P;function E(C,T,A){c[C]=c[T]=c[A]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,T),v.fromBufferAttribute(r,A),d.sub(u),h.sub(u),g.sub(f),v.sub(f);let I=1/(g.x*v.y-v.x*g.y);isFinite(I)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(I),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(I),a[C].add(p),a[T].add(p),a[A].add(p),l[C].add(m),l[T].add(m),l[A].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,T=y.length;C<T;++C){let A=y[C],I=A.start,O=A.count;for(let L=I,B=I+O;L<B;L+=3)E(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new P,b=new P,S=new P,x=new P;function M(C){S.fromBufferAttribute(i,C),x.copy(S);let T=a[C];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),b.crossVectors(x,T);let I=b.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,T=n.count;C<T;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,d=new P;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new lt(h,u,d)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Kc=new P,Qp=new P,e0=new Tt,Mi=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Kc.subVectors(n,t).cross(Qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Kc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e0.getNormalMatrix(e),i=this.coplanarPoint(Kc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},t0=0,ss=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=Cn,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=vu,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xa,this.stencilZFail=Xa,this.stencilZPass=Xa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ts=new P,$c=new P,Aa=new P,Ca=new P,Fr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$c.copy(e).add(t).multiplyScalar(.5),Aa.copy(t).sub(e).normalize(),Ca.copy(this.origin).sub($c);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Aa),a=Ca.dot(this.direction),l=-Ca.dot(Aa),c=Ca.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy($c).addScaledVector(Aa,h),f}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),i=ts.dot(ts)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=n.x-o.x,E=n.y-o.y,y=n.z-o.z,_=Math.abs(l),b=Math.abs(c),S=Math.abs(u),x,M,C,T,A,I,O,L,B,q,G,re;if(_>=b&&_>=S?(C=l,I=d,B=g,re=m,l>=0?(x=c,M=u,T=h,A=f,O=v,L=p,q=E,G=y):(x=u,M=c,T=f,A=h,O=p,L=v,q=y,G=E)):b>=S?(C=c,I=h,B=v,re=E,c>=0?(x=u,M=l,T=f,A=d,O=p,L=g,q=y,G=m):(x=l,M=u,T=d,A=f,O=g,L=p,q=m,G=y)):(C=u,I=f,B=p,re=y,u>=0?(x=l,M=c,T=d,A=h,O=g,L=v,q=m,G=E):(x=c,M=l,T=h,A=d,O=v,L=g,q=E,G=m)),C===0)return null;let Y=x/C,ee=M/C,W=1/C,me=T-Y*I,ue=A-ee*I,V=O-Y*B,ce=L-ee*B,Te=q-Y*re,Se=G-ee*re,Ee=Te*ce-Se*V,ze=me*Se-ue*Te,_t=V*ue-ce*me;if(i){if(Ee<0||ze<0||_t<0)return null}else if((Ee<0||ze<0||_t<0)&&(Ee>0||ze>0||_t>0))return null;let ye=Ee+ze+_t;if(ye===0)return null;let Ce=W*(Ee*I+ze*B+_t*re);return(ye>0?Ce<0:Ce>0)?null:this.at(Ce/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hn=class extends ss{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gh=new Wt,Xs=new Fr,Pa=new Ss,zh=new P,Ia=new P,La=new P,Ha=new P,jc=new P,Da=new P,Vh=new P,Na=new P,X=class extends En{constructor(e=new ut,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(jc.fromBufferAttribute(d,e),o?Da.addScaledVector(jc,u):Da.addScaledVector(jc.sub(t),u))}t.add(Da)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(Pa.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Pa,zh)===null||Xs.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(Gh.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=o[p.materialIndex],E=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=E,b=y;_<b;_+=3){let S=a.getX(_),x=a.getX(_+1),M=a.getX(_+2);i=Ua(this,m,e,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let E=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);i=Ua(this,o,e,n,c,u,d,E,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=o[p.materialIndex],E=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=E,b=y;_<b;_+=3){let S=_,x=_+1,M=_+2;i=Ua(this,m,e,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let E=p,y=p+1,_=p+2;i=Ua(this,o,e,n,c,u,d,E,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function n0(s,e,t,n,i,r,o,a){let l;if(e.side===An?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Ps,a),l===null)return null;Na.copy(a),Na.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Na);return c<t.near||c>t.far?null:{distance:c,point:Na.clone(),object:s}}function Ua(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ia),s.getVertexPosition(l,La),s.getVertexPosition(c,Ha);let u=n0(s,e,t,n,Ia,La,Ha,Vh);if(u){let d=new P;ys.getBarycoord(Vh,Ia,La,Ha,d),i&&(u.uv=ys.getInterpolatedAttribute(i,a,l,c,d,new be)),r&&(u.uv1=ys.getInterpolatedAttribute(r,a,l,c,d,new be)),o&&(u.normal=ys.getInterpolatedAttribute(o,a,l,c,d,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new P,materialIndex:0};ys.getNormal(Ia,La,Ha,h.normal),u.face=h,u.barycoord=d}return u}var Io=class extends Vn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Sn,u=Sn,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lo=class extends lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wr=new Wt,Wh=new Wt,Oa=[],Xh=new Gi,i0=new Wt,go=new X,xo=new Ss,bs=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,i0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),Xh.copy(e.boundingBox).applyMatrix4(wr),this.boundingBox.union(Xh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wr),xo.copy(e.boundingSphere).applyMatrix4(wr),this.boundingSphere.union(xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),e.ray.intersectsSphere(xo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,wr),Wh.multiplyMatrices(n,wr),go.matrixWorld=Wh,go.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let l=Oa[o];l.instanceId=r,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Io(new Float32Array(i*this.count),i,this.count,Ll,di));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qs=new Ss,s0=new be(.5,.5),Fa=new P,Ts=class{constructor(e=new Mi,t=new Mi,n=new Mi,i=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ci,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],E=r[12],y=r[13],_=r[14],b=r[15];if(i[0].setComponents(c-o,f-u,m-g,b-E).normalize(),i[1].setComponents(c+o,f+u,m+g,b+E).normalize(),i[2].setComponents(c+a,f+d,m+v,b+y).normalize(),i[3].setComponents(c-a,f-d,m-v,b-y).normalize(),n)i[4].setComponents(l,h,p,_).normalize(),i[5].setComponents(c-l,f-h,m-p,b-_).normalize();else if(i[4].setComponents(c-l,f-h,m-p,b-_).normalize(),t===ci)i[5].setComponents(c+l,f+h,m+p,b+_).normalize();else if(t===Hr)i[5].setComponents(l,h,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);let t=s0.distanceTo(e.center);return qs.radius=.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Fa.x=i.normal.x>0?e.max.x:e.min.x,Fa.y=i.normal.y>0?e.max.y:e.min.y,Fa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qh=new Wt,sl=class s{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ts),n[i].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ts),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ho=class extends Vn{constructor(e=[],t=tr,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rn=class extends Vn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends Vn{constructor(e,t,n=bi,i,r,o,a=Sn,l=Sn,c,u=is,d=1){if(u!==is&&u!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Do=class extends rs{constructor(e,t=bi,n=tr,i,r,o=Sn,a=Sn,l,c=is){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},No=class extends Vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},It=class s extends ut{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2));function g(v,p,m,E,y,_,b,S,x,M,C){let T=_/x,A=b/M,I=_/2,O=b/2,L=S/2,B=x+1,q=M+1,G=0,re=0,Y=new P;for(let ee=0;ee<q;ee++){let W=ee*A-O;for(let me=0;me<B;me++){let ue=me*T-I;Y[v]=ue*E,Y[p]=W*y,Y[m]=L,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[p]=0,Y[m]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(me/x),d.push(1-ee/M),G+=1}}for(let ee=0;ee<M;ee++)for(let W=0;W<x;W++){let me=h+W+B*ee,ue=h+W+B*(ee+1),V=h+(W+1)+B*(ee+1),ce=h+(W+1)+B*ee;l.push(me,ue,ce),l.push(ue,V,ce),re+=6}a.addGroup(f,re,C),f+=re,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qt=class s extends ut{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=n*2+r,v=i+1,p=new P,m=new P;for(let E=0;E<=g;E++){let y=0,_=0,b=0,S=0;if(E<=n){let C=E/n,T=C*Math.PI/2;_=-u-e*Math.cos(T),b=e*Math.sin(T),S=-e*Math.cos(T),y=C*d}else if(E<=n+r){let C=(E-n)/r;_=-u+C*t,b=e,S=0,y=d+C*h}else{let C=(E-n-r)/n,T=C*Math.PI/2;_=u+e*Math.sin(T),b=e*Math.cos(T),S=e*Math.sin(T),y=d+h+C*d}let x=Math.max(0,Math.min(1,y/f)),M=0;E===0?M=.5/i:E===g&&(M=-.5/i);for(let C=0;C<=i;C++){let T=C/i,A=T*Math.PI*2,I=Math.sin(A),O=Math.cos(A);m.x=-b*O,m.y=_,m.z=b*I,a.push(m.x,m.y,m.z),p.set(-b*O,S,b*I),p.normalize(),l.push(p.x,p.y,p.z),c.push(T+M,x)}if(E>0){let C=(E-1)*v;for(let T=0;T<i;T++){let A=C+T,I=C+T+1,O=E*v+T,L=E*v+T+1;o.push(A,I,O),o.push(I,L,O)}}}this.setIndex(o),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Uo=class s extends ut{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,u=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(a,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class s extends ut{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,v=[],p=n/2,m=0;E(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function E(){let _=new P,b=new P,S=0,x=(t-e)/n;for(let M=0;M<=r;M++){let C=[],T=M/r,A=T*(t-e)+e;for(let I=0;I<=i;I++){let O=I/i,L=O*l+a,B=Math.sin(L),q=Math.cos(L);b.x=A*B,b.y=-T*n+p,b.z=A*q,d.push(b.x,b.y,b.z),_.set(B,x,q).normalize(),h.push(_.x,_.y,_.z),f.push(O,1-T),C.push(g++)}v.push(C)}for(let M=0;M<i;M++)for(let C=0;C<r;C++){let T=v[C][M],A=v[C+1][M],I=v[C+1][M+1],O=v[C][M+1];(e>0||C!==0)&&(u.push(T,A,O),S+=3),(t>0||C!==r-1)&&(u.push(A,I,O),S+=3)}c.addGroup(m,S,0),m+=S}function y(_){let b=g,S=new be,x=new P,M=0,C=_===!0?e:t,T=_===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,p*T,0),h.push(0,T,0),f.push(.5,.5),g++;let A=g;for(let I=0;I<=i;I++){let L=I/i*l+a,B=Math.cos(L),q=Math.sin(L);x.x=C*q,x.y=p*T,x.z=C*B,d.push(x.x,x.y,x.z),h.push(0,T,0),S.x=B*.5+.5,S.y=q*.5*T+.5,f.push(S.x,S.y),g++}for(let I=0;I<i;I++){let O=b+I,L=A+I;_===!0?u.push(L,L+1,O):u.push(L+1,L,O),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oo=class s extends Jt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new be:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new Wt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Lt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Lt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Br=class extends ti{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rl=class extends Br{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ku(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Yh=new P,Zh=new P,Qc=new ku,eu=new ku,tu=new ku,mn=class extends ti{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Zh.subVectors(i[0],i[1]).add(i[0]),c=Zh);let d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Yh.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Yh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Qc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,v,p),eu.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,v,p),tu.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),eu.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),tu.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Qc.calc(l),eu.calc(l),tu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function r0(s,e){let t=1-s;return t*t*e}function o0(s,e){return 2*(1-s)*s*e}function a0(s,e){return s*s*e}function yo(s,e,t,n){return r0(s,e)+o0(s,t)+a0(s,n)}function l0(s,e){let t=1-s;return t*t*t*e}function c0(s,e){let t=1-s;return 3*t*t*s*e}function u0(s,e){return 3*(1-s)*s*s*e}function h0(s,e){return s*s*s*e}function Mo(s,e,t,n,i){return l0(s,e)+c0(s,t)+u0(s,n)+h0(s,i)}var Fo=class extends ti{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(e,i.x,r.x,o.x,a.x),Mo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends ti{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Mo(e,i.x,r.x,o.x,a.x),Mo(e,i.y,r.y,o.y,a.y),Mo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Bo=class extends ti{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},al=class extends ti{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ko=class extends ti{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(yo(e,i.x,r.x,o.x),yo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Go=class extends ti{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(yo(e,i.x,r.x,o.x),yo(e,i.y,r.y,o.y),yo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Jh(a,l.x,c.x,u.x,d.x),Jh(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},ll=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:mn,CubicBezierCurve:Fo,CubicBezierCurve3:ol,EllipseCurve:Br,LineCurve:Bo,LineCurve3:al,QuadraticBezierCurve:ko,QuadraticBezierCurve3:Go,SplineCurve:zo}),cl=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ll[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ll[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Zs=class extends cl{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Bo(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ko(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Fo(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Br(e,t,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hi=class extends Zs{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Zs().fromJSON(i))}return this}};function d0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=qd(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=x0(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,d=l;for(let h=t;h<i;h+=t){let f=s[h],g=s[h+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Vo(r,o,t,a,l,c,0),o}function qd(s,e,t,n,i){let r;if(i===A0(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Kh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Kh(o/n|0,s[o],s[o+1],r);return r&&kr(r,r.next)&&(Xo(r),r=r.next),r}function Js(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(kr(t,t.next)||un(t.prev,t,t.next)===0)){if(Xo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Vo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&M0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?p0(s,n,i,r):f0(s)){e.push(l.i,s.i,c.i),Xo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=m0(Js(s),e),Vo(s,e,t,n,i,r,2)):o===2&&g0(s,e,t,n,i,r):Vo(Js(s),e,t,n,i,r,1);break}}}function f0(s){let e=s.prev,t=s,n=s.next;if(un(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),d=Math.min(a,l,c),h=Math.max(i,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&vo(i,a,r,l,o,c,g.x,g.y)&&un(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p0(s,e,t,n){let i=s.prev,r=s,o=s.next;if(un(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,h=o.y,f=Math.min(a,l,c),g=Math.min(u,d,h),v=Math.max(a,l,c),p=Math.max(u,d,h),m=au(f,g,e,t,n),E=au(v,p,e,t,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=E;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&vo(a,u,l,d,c,h,y.x,y.y)&&un(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&vo(a,u,l,d,c,h,_.x,_.y)&&un(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&vo(a,u,l,d,c,h,y.x,y.y)&&un(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=E;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&vo(a,u,l,d,c,h,_.x,_.y)&&un(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function m0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!kr(n,i)&&Zd(n,t,t.next,i)&&Wo(n,i)&&Wo(i,n)&&(e.push(n.i,t.i,i.i),Xo(t),Xo(t.next),t=s=i),t=t.next}while(t!==s);return Js(t)}function g0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T0(o,a)){let l=Jd(o,a);o=Js(o,o.next),l=Js(l,l.next),Vo(o,e,t,n,i,r,0),Vo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function x0(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=qd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(b0(c))}i.sort(v0);for(let r=0;r<i.length;r++)t=E0(i[r],t);return t}function v0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function E0(s,e){let t=_0(s,e);if(!t)return e;let n=Jd(t,s);return Js(n,n.next),Js(t,t.next)}function _0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(kr(s,t))return t;do{if(kr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yd(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);Wo(t,s)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&y0(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function y0(s,e){return un(s.prev,s,e.prev)<0&&un(e.next,s,s.next)<0}function M0(s,e,t,n){let i=s;do i.z===0&&(i.z=au(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,S0(i)}function S0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function au(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function b0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Yd(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function vo(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Yd(s,e,t,n,i,r,o,a)}function T0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!R0(s,e)&&(Wo(s,e)&&Wo(e,s)&&w0(s,e)&&(un(s.prev,s,e.prev)||un(s,e.prev,e))||kr(s,e)&&un(s.prev,s,s.next)>0&&un(e.prev,e,e.next)>0)}function un(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function kr(s,e){return s.x===e.x&&s.y===e.y}function Zd(s,e,t,n){let i=ka(un(s,e,t)),r=ka(un(s,e,n)),o=ka(un(t,n,s)),a=ka(un(t,n,e));return!!(i!==r&&o!==a||i===0&&Ba(s,t,e)||r===0&&Ba(s,n,e)||o===0&&Ba(t,s,n)||a===0&&Ba(t,e,n))}function Ba(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ka(s){return s>0?1:s<0?-1:0}function R0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Zd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Wo(s,e){return un(s.prev,s,s.next)<0?un(s,e,s.next)>=0&&un(s,s.prev,e)>=0:un(s,e,s.prev)<0||un(s,s.next,e)<0}function w0(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Jd(s,e){let t=lu(s.i,s.x,s.y),n=lu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kh(s,e,t,n){let i=lu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Xo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var cu=class{static triangulate(e,t,n=2){return d0(e,t,n)}},Fi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];$h(e),jh(n,e);let o=e.length;t.forEach($h);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,jh(n,t[l]);let a=cu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function $h(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function jh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var os=class s extends ut{constructor(e=new hi([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ft(i,3)),this.setAttribute("uv",new ft(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:C0,y,_=!1,b,S,x,M;if(m){y=m.getSpacedPoints(u),_=!0,h=!1;let ie=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,ie),S=new P,x=new P,M=new P}h||(p=0,f=0,g=0,v=0);let C=a.extractPoints(c),T=C.shape,A=C.holes;if(!Fi.isClockWise(T)){T=T.reverse();for(let ie=0,K=A.length;ie<K;ie++){let z=A[ie];Fi.isClockWise(z)&&(A[ie]=z.reverse())}}function O(ie){let z=10000000000000001e-36,F=ie[0];for(let J=1;J<=ie.length;J++){let ge=J%ie.length,ve=ie[ge],Ne=ve.x-F.x,Be=ve.y-F.y,ke=Ne*Ne+Be*Be,D=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(F.x),Math.abs(F.y)),ot=z*D*D;if(ke<=ot){ie.splice(ge,1),J--;continue}F=ve}}O(T),A.forEach(O);let L=A.length,B=T;for(let ie=0;ie<L;ie++){let K=A[ie];T=T.concat(K)}function q(ie,K,z){return K||vt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(K,z)}let G=T.length;function re(ie,K,z){let F,J,ge,ve=ie.x-K.x,Ne=ie.y-K.y,Be=z.x-ie.x,ke=z.y-ie.y,D=ve*ve+Ne*Ne,ot=ve*ke-Ne*Be;if(Math.abs(ot)>Number.EPSILON){let Ze=Math.sqrt(D),pt=Math.sqrt(Be*Be+ke*ke),_e=K.x-Ne/Ze,Rt=K.y+ve/Ze,Ke=z.x-ke/pt,Qe=z.y+Be/pt,H=((Ke-_e)*ke-(Qe-Rt)*Be)/(ve*ke-Ne*Be);F=_e+ve*H-ie.x,J=Rt+Ne*H-ie.y;let R=F*F+J*J;if(R<=2)return new be(F,J);ge=Math.sqrt(R/2)}else{let Ze=!1;ve>Number.EPSILON?Be>Number.EPSILON&&(Ze=!0):ve<-Number.EPSILON?Be<-Number.EPSILON&&(Ze=!0):Math.sign(Ne)===Math.sign(ke)&&(Ze=!0),Ze?(F=-Ne,J=ve,ge=Math.sqrt(D)):(F=ve,J=Ne,ge=Math.sqrt(D/2))}return new be(F/ge,J/ge)}let Y=[];for(let ie=0,K=B.length,z=K-1,F=ie+1;ie<K;ie++,z++,F++)z===K&&(z=0),F===K&&(F=0),Y[ie]=re(B[ie],B[z],B[F]);let ee=[],W,me=Y.concat();for(let ie=0,K=L;ie<K;ie++){let z=A[ie];W=[];for(let F=0,J=z.length,ge=J-1,ve=F+1;F<J;F++,ge++,ve++)ge===J&&(ge=0),ve===J&&(ve=0),W[F]=re(z[F],z[ge],z[ve]);ee.push(W),me=me.concat(W)}let ue;if(p===0)ue=Fi.triangulateShape(B,A);else{let ie=[],K=[];for(let z=0;z<p;z++){let F=z/p,J=f*Math.cos(F*Math.PI/2),ge=g*Math.sin(F*Math.PI/2)+v;for(let ve=0,Ne=B.length;ve<Ne;ve++){let Be=q(B[ve],Y[ve],ge);ze(Be.x,Be.y,-J),F===0&&ie.push(Be)}for(let ve=0,Ne=L;ve<Ne;ve++){let Be=A[ve];W=ee[ve];let ke=[];for(let D=0,ot=Be.length;D<ot;D++){let Ze=q(Be[D],W[D],ge);ze(Ze.x,Ze.y,-J),F===0&&ke.push(Ze)}F===0&&K.push(ke)}}ue=Fi.triangulateShape(ie,K)}let V=ue.length,ce=g+v;for(let ie=0;ie<G;ie++){let K=h?q(T[ie],me[ie],ce):T[ie];_?(x.copy(b.normals[0]).multiplyScalar(K.x),S.copy(b.binormals[0]).multiplyScalar(K.y),M.copy(y[0]).add(x).add(S),ze(M.x,M.y,M.z)):ze(K.x,K.y,0)}for(let ie=1;ie<=u;ie++)for(let K=0;K<G;K++){let z=h?q(T[K],me[K],ce):T[K];_?(x.copy(b.normals[ie]).multiplyScalar(z.x),S.copy(b.binormals[ie]).multiplyScalar(z.y),M.copy(y[ie]).add(x).add(S),ze(M.x,M.y,M.z)):ze(z.x,z.y,d/u*ie)}for(let ie=p-1;ie>=0;ie--){let K=ie/p,z=f*Math.cos(K*Math.PI/2),F=g*Math.sin(K*Math.PI/2)+v;for(let J=0,ge=B.length;J<ge;J++){let ve=q(B[J],Y[J],F);ze(ve.x,ve.y,d+z)}for(let J=0,ge=A.length;J<ge;J++){let ve=A[J];W=ee[J];for(let Ne=0,Be=ve.length;Ne<Be;Ne++){let ke=q(ve[Ne],W[Ne],F);_?ze(ke.x,ke.y+y[u-1].y,y[u-1].x+z):ze(ke.x,ke.y,d+z)}}}Te(),Se();function Te(){let ie=i.length/3;if(h){let K=0,z=G*K;for(let F=0;F<V;F++){let J=ue[F];_t(J[2]+z,J[1]+z,J[0]+z)}K=u+p*2,z=G*K;for(let F=0;F<V;F++){let J=ue[F];_t(J[0]+z,J[1]+z,J[2]+z)}}else{for(let K=0;K<V;K++){let z=ue[K];_t(z[2],z[1],z[0])}for(let K=0;K<V;K++){let z=ue[K];_t(z[0]+G*u,z[1]+G*u,z[2]+G*u)}}n.addGroup(ie,i.length/3-ie,0)}function Se(){let ie=i.length/3,K=0;Ee(B,K),K+=B.length;for(let z=0,F=A.length;z<F;z++){let J=A[z];Ee(J,K),K+=J.length}n.addGroup(ie,i.length/3-ie,1)}function Ee(ie,K){let z=ie.length;for(;--z>=0;){let F=z,J=z-1;J<0&&(J=ie.length-1);for(let ge=0,ve=u+p*2;ge<ve;ge++){let Ne=G*ge,Be=G*(ge+1),ke=K+F+Ne,D=K+J+Ne,ot=K+J+Be,Ze=K+F+Be;ye(ke,D,ot,Ze)}}}function ze(ie,K,z){l.push(ie),l.push(K),l.push(z)}function _t(ie,K,z){Ce(ie),Ce(K),Ce(z);let F=i.length/3,J=E.generateTopUV(n,i,F-3,F-2,F-1);Ye(J[0]),Ye(J[1]),Ye(J[2])}function ye(ie,K,z,F){Ce(ie),Ce(K),Ce(F),Ce(K),Ce(z),Ce(F);let J=i.length/3,ge=E.generateSideWallUV(n,i,J-6,J-3,J-2,J-1);Ye(ge[0]),Ye(ge[1]),Ye(ge[3]),Ye(ge[1]),Ye(ge[2]),Ye(ge[3])}function Ce(ie){i.push(l[ie*3+0]),i.push(l[ie*3+1]),i.push(l[ie*3+2])}function Ye(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return P0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ll[i.type]().fromJSON(i)),new s(n,e.options)}},C0={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new be(r,o),new be(a,l),new be(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-d),new be(h,1-g),new be(v,1-m)]:[new be(a,1-l),new be(u,1-d),new be(f,1-g),new be(p,1-m)]}};function P0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var qo=class s extends ut{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Lt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,d=new P,h=new be,f=new P,g=new P,v=new P,p=0,m=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:p=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let E=0;E<=t;E++){let y=n+E*u*i,_=Math.sin(y),b=Math.cos(y);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*_,d.y=e[S].y,d.z=e[S].x*b,o.push(d.x,d.y,d.z),h.x=E/t,h.y=S/(e.length-1),a.push(h.x,h.y);let x=l[3*S+0]*_,M=l[3*S+1],C=l[3*S+0]*b;c.push(x,M,C)}}for(let E=0;E<t;E++)for(let y=0;y<e.length-1;y++){let _=y+E*e.length,b=_,S=_+e.length,x=_+e.length+1,M=_+1;r.push(b,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(a,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var wn=class s extends ut{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){let E=m*h-o;for(let y=0;y<c;y++){let _=y*d-r;g.push(_,-E,0),v.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let y=E+c*m,_=E+c*(m+1),b=E+1+c*(m+1),S=E+1+c*m;f.push(y,_,S),f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Yo=class s extends ut{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/i,f=new P,g=new be;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let v=0;v<i;v++){let p=v*(n+1);for(let m=0;m<n;m++){let E=m+p,y=E,_=E+n+1,b=E+n+2,S=E+1;a.push(y,_,S),a.push(_,b,S)}}this.setIndex(a),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Zo=class s extends ut{constructor(e=new hi([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ft(i,3)),this.setAttribute("normal",new ft(r,3)),this.setAttribute("uv",new ft(o,2));function c(u){let d=i.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;Fi.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let E=g[p];Fi.isClockWise(E)===!0&&(g[p]=E.reverse())}let v=Fi.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let E=g[p];f=f.concat(E)}for(let p=0,m=f.length;p<m;p++){let E=f[p];i.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let p=0,m=v.length;p<m;p++){let E=v[p],y=E[0]+d,_=E[1]+d,b=E[2]+d;n.push(y,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return I0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function I0(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ks=class s extends ut{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new P,h=new P,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let E=[],y=m/n,_=o+y*a,b=e*Math.cos(_),S=Math.sqrt(e*e-b*b),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let C=M/t,T=i+C*r;d.x=-S*Math.cos(T),d.y=b,d.z=S*Math.sin(T),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(C+x,1-y),E.push(c++)}u.push(E)}for(let m=0;m<n;m++)for(let E=0;E<t;E++){let y=u[m][E+1],_=u[m][E],b=u[m+1][E],S=u[m+1][E+1];(m!==0||o>0)&&f.push(y,_,S),(m!==n-1||l<Math.PI)&&f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Si=class s extends ut{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],h=new P,f=new P,g=new P;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let m=0;m<=i;m++){let E=m/i*r;f.x=(e+t*Math.cos(p))*Math.cos(E),f.y=(e+t*Math.cos(p))*Math.sin(E),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=i;p++){let m=(i+1)*v+p-1,E=(i+1)*(v-1)+p-1,y=(i+1)*(v-1)+p,_=(i+1)*v+p;l.push(m,E,_),l.push(E,y,_)}this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var on=class s extends ut{constructor(e=new Go(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new be,u=new P,d=[],h=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(f,2));function v(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),E(),m()}function p(y){u=e.getPointAt(y/t,u);let _=o.normals[y],b=o.binormals[y];for(let S=0;S<=i;S++){let x=S/i*Math.PI*2,M=Math.sin(x),C=-Math.cos(x);l.x=C*_.x+M*b.x,l.y=C*_.y+M*b.y,l.z=C*_.z+M*b.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){let b=(i+1)*(y-1)+(_-1),S=(i+1)*y+(_-1),x=(i+1)*y+_,M=(i+1)*(y-1)+_;g.push(b,S,M),g.push(S,x,M)}}function E(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ll[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function sr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Qh(i))i.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Qh(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Fn(s){let e={};for(let t=0;t<s.length;t++){let n=sr(s[t]);for(let i in n)e[i]=n[i]}return e}function Qh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function L0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var Kd={clone:sr,merge:Fn},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends ss{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(i.value);break;case"v2":this.uniforms[n].value=new be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new cn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Tt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Wt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ul=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Vt=class extends ss{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},an=class extends Vt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Jo=class extends ss{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Tl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends ss{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends ss{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ga(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Rs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends Rs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ru:r=e,a=2*t-n;break;case ou:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ru:o=e,l=2*n-t;break;case ou:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,E=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,y=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+E*o[c+b]+y*o[l+b]+_*o[d+b];return r}},pl=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},ml=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},gl=class extends Rs{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(i-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*g;return r}let h=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[c+g],p=o[l+g],m=f*h+g*2,E=d[m],y=d[m+1],_=e*h+g*2,b=u[_],S=u[_+1],x=U0(n,t,E,b,i);r[g]=$d(x,v,y,S,p)}return r}};function $d(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function N0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function U0(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=$d(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=N0(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ni=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ga(e.settings)&&(n.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case So:t=this.InterpolantFactoryMethodDiscrete;break;case el:t=this.InterpolantFactoryMethodLinear;break;case Wa:t=this.InterpolantFactoryMethodSmooth;break;case iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return gt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Wa;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ga(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ga(this.settings)&&(td(this.settings.inTangents,e),td(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(vt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(vt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){vt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){vt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&bp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){vt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Wa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ga(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ed(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function td(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=el;var ws=class extends ni{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=So;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};xl.prototype.ValueTypeName="color";var vl=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};vl.prototype.ValueTypeName="number";var El=class extends Rs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)ui.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ko=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends ni{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=So;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};_l.prototype.ValueTypeName="vector";var yl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jd=new yl,Ml=class{constructor(e){this.manager=e!==void 0?e:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$o=class extends Gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nu=new Wt,nd=new P,id=new P,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(nd),id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(id),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){nu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Hr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},za=new P,Va=new ui,Ui=new P,Qo=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(za,Va,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Va,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(za,Va,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(za,Va,Ui.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_s=new P,sd=new be,rd=new be,Nn=class extends Qo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Eo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_s.x,_s.y).multiplyScalar(-e/_s.z),_s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_s.x,_s.y).multiplyScalar(-e/_s.z)}getViewSize(e,t){return this.getViewBounds(e,sd,rd),t.subVectors(rd,sd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var uu=class extends jo{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0}},$s=class extends Gr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},js=class extends Qo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends jo{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cr=-90,Pr=1,zr=class extends En{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Nn(Cr,Pr,e,t);i.layers=this.layers,this.add(i);let r=new Nn(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let o=new Nn(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let a=new Nn(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let l=new Nn(Cr,Pr,e,t);l.layers=this.layers,this.add(l);let c=new Nn(Cr,Pr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sl=class extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zu="\\[\\]\\.:\\/",O0=new RegExp("["+zu+"]","g"),Vu="[^"+zu+"]",F0="[^"+zu.replace("\\.","")+"]",B0=/((?:WC+[\/:])*)/.source.replace("WC",Vu),k0=/(WCOD+)?/.source.replace("WCOD",F0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),V0=new RegExp("^"+B0+k0+G0+z0+"$"),W0=["material","materials","bones","map"],du=class{constructor(e,t,n){let i=n||sn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},sn=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){let t=V0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;vt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=du;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var Ju=class Ju{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Ju.prototype.isMatrix2=!0;var fu=Ju;function Wu(s,e,t,n){let i=X0(n);switch(t){case Pu:return s*e;case Ll:return s*e/i.components*i.byteLength;case Hl:return s*e/i.components*i.byteLength;case Is:return s*e*2/i.components*i.byteLength;case Dl:return s*e*2/i.components*i.byteLength;case Iu:return s*e*3/i.components*i.byteLength;case Ri:return s*e*4/i.components*i.byteLength;case Nl:return s*e*4/i.components*i.byteLength;case ia:case sa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ra:case oa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ol:case Bl:return Math.max(s,16)*Math.max(e,8)/4;case Ul:case Fl:return Math.max(s,8)*Math.max(e,8)/2;case kl:case Gl:case Vl:case Wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zl:case aa:case Xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case jl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case tc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case nc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ic:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case sc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case rc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case oc:case ac:case lc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case cc:case uc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case la:case hc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X0(s){switch(s){case Zn:case Ru:return{byteLength:1,components:1};case Xr:case wu:case Ti:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case bi:case Cl:case di:return{byteLength:4,components:1};case Au:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yf(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Y0(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];s.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Z0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J0=`#ifdef USE_ALPHAHASH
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
#endif`,K0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,em=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nm=`#ifdef USE_BATCHING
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
#endif`,im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,om=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,am=`#ifdef USE_IRIDESCENCE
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
#endif`,lm=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xm=`#define PI 3.141592653589793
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
} // validated`,vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Em=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",bm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,Bm=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wm=`PhysicalMaterial material;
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
#endif`,Xm=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,qm=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Km=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ig=`#if defined( USE_POINTS_UV )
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
#endif`,sg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,lg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gg=`#ifdef USE_NORMALMAP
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
#endif`,xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vg=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ig=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lg=`float getShadowMask() {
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
}`,Hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ug=`#ifdef USE_SKINNING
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
#endif`,Og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zg=`uniform sampler2D t2D;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qg=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,tx=`#define DISTANCE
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
}`,nx=`#define DISTANCE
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
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,ox=`uniform vec3 diffuse;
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
}`,ax=`#include <common>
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,dx=`#define MATCAP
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
}`,fx=`#define NORMAL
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
}`,px=`#define NORMAL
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
}`,mx=`#define PHONG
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
}`,gx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,_x=`#define TOON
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
}`,yx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,bx=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Rx=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:Z0,alphahash_pars_fragment:J0,alphamap_fragment:K0,alphamap_pars_fragment:$0,alphatest_fragment:j0,alphatest_pars_fragment:Q0,aomap_fragment:em,aomap_pars_fragment:tm,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:am,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:hm,clipping_planes_vertex:dm,color_fragment:fm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:xm,defaultnormal_vertex:vm,displacementmap_pars_vertex:Em,displacementmap_vertex:_m,emissivemap_fragment:ym,emissivemap_pars_fragment:Mm,colorspace_fragment:Sm,colorspace_pars_fragment:bm,envmap_fragment:Tm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:wm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Bm,envmap_vertex:Cm,fog_vertex:Pm,fog_pars_vertex:Im,fog_fragment:Lm,fog_pars_fragment:Hm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Om,lights_pars_begin:Fm,lights_toon_fragment:km,lights_toon_pars_fragment:Gm,lights_phong_fragment:zm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Wm,lights_physical_pars_fragment:Xm,lights_fragment_begin:qm,lights_fragment_maps:Ym,lights_fragment_end:Zm,lightprobes_pars_fragment:Jm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:Qm,map_fragment:eg,map_pars_fragment:tg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:ug,normal_fragment_begin:hg,normal_fragment_maps:dg,normal_pars_fragment:fg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:_g,opaque_fragment:yg,packing:Mg,premultiplied_alpha_fragment:Sg,project_vertex:bg,dithering_fragment:Tg,dithering_pars_fragment:Rg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Hg,skinning_pars_vertex:Dg,skinning_vertex:Ng,skinnormal_vertex:Ug,specularmap_fragment:Og,specularmap_pars_fragment:Fg,tonemapping_fragment:Bg,tonemapping_pars_fragment:kg,transmission_fragment:Gg,transmission_pars_fragment:zg,uv_pars_fragment:Vg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:Kg,cube_vert:$g,cube_frag:jg,depth_vert:Qg,depth_frag:ex,distance_vert:tx,distance_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:ux,meshmatcap_vert:hx,meshmatcap_frag:dx,meshnormal_vert:fx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:vx,meshtoon_vert:Ex,meshtoon_frag:_x,points_vert:yx,points_frag:Mx,shadow_vert:Sx,shadow_frag:bx,sprite_vert:Tx,sprite_frag:Rx},Je={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},Wi={basic:{uniforms:Fn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:Fn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:Fn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:Fn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:Fn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new De(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:Fn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:Fn([Je.points,Je.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:Fn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:Fn([Je.common,Je.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:Fn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:Fn([Je.sprite,Je.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:Fn([Je.common,Je.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:Fn([Je.lights,Je.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};Wi.physical={uniforms:Fn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var dc={r:0,b:0,g:0},wx=new Wt,Mf=new Tt;Mf.set(-1,0,0,0,1,0,0,0,1);function Ax(s,e,t,n,i,r){let o=new De(0),a=i===!0?0:1,l,c,u=null,d=0,h=null;function f(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let _=E.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(E){let y=!1,_=f(E);_===null?p(o,a):_&&_.isColor&&(p(_,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,y){let _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new X(new It(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:sr(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mf),c.material.toneMapped=Ft.getTransfer(_.colorSpace)!==Xt,(u!==_||d!==_.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new X(new wn(2,2),new Kt({name:"BackgroundMaterial",uniforms:sr(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(_.colorSpace)!==Xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,y){E.getRGB(dc,Gu(s)),t.buffers.color.setClear(dc.r,dc.g,dc.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,p(o,a)},render:g,addToRenderList:v,dispose:m}}function Cx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(A,I,O,L,B){let q=!1,G=d(A,L,O,I);r!==G&&(r=G,c(r.object)),q=f(A,L,O,B),q&&g(A,L,O,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(A,I,O,L),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function d(A,I,O,L){let B=L.wireframe===!0,q=n[I.id];q===void 0&&(q={},n[I.id]=q);let G=A.isInstancedMesh===!0?A.id:0,re=q[G];re===void 0&&(re={},q[G]=re);let Y=re[O.id];Y===void 0&&(Y={},re[O.id]=Y);let ee=Y[B];return ee===void 0&&(ee=h(l()),Y[B]=ee),ee}function h(A){let I=[],O=[],L=[];for(let B=0;B<t;B++)I[B]=0,O[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:L,object:A,attributes:{},index:null}}function f(A,I,O,L){let B=r.attributes,q=I.attributes,G=0,re=O.getAttributes();for(let Y in re)if(re[Y].location>=0){let W=B[Y],me=q[Y];if(me===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(me=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(me=A.instanceColor)),W===void 0||W.attribute!==me||me&&W.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function g(A,I,O,L){let B={},q=I.attributes,G=0,re=O.getAttributes();for(let Y in re)if(re[Y].location>=0){let W=q[Y];W===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(W=A.instanceColor));let me={};me.attribute=W,W&&W.data&&(me.data=W.data),B[Y]=me,G++}r.attributes=B,r.attributesNum=G,r.index=L}function v(){let A=r.newAttributes;for(let I=0,O=A.length;I<O;I++)A[I]=0}function p(A){m(A,0)}function m(A,I){let O=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;O[A]=1,L[A]===0&&(s.enableVertexAttribArray(A),L[A]=1),B[A]!==I&&(s.vertexAttribDivisor(A,I),B[A]=I)}function E(){let A=r.newAttributes,I=r.enabledAttributes;for(let O=0,L=I.length;O<L;O++)I[O]!==A[O]&&(s.disableVertexAttribArray(O),I[O]=0)}function y(A,I,O,L,B,q,G){G===!0?s.vertexAttribIPointer(A,I,O,B,q):s.vertexAttribPointer(A,I,O,L,B,q)}function _(A,I,O,L){v();let B=L.attributes,q=O.getAttributes(),G=I.defaultAttributeValues;for(let re in q){let Y=q[re];if(Y.location>=0){let ee=B[re];if(ee===void 0&&(re==="instanceMatrix"&&A.instanceMatrix&&(ee=A.instanceMatrix),re==="instanceColor"&&A.instanceColor&&(ee=A.instanceColor)),ee!==void 0){let W=ee.normalized,me=ee.itemSize,ue=e.get(ee);if(ue===void 0)continue;let V=ue.buffer,ce=ue.type,Te=ue.bytesPerElement,Se=ce===s.INT||ce===s.UNSIGNED_INT||ee.gpuType===Cl;if(ee.isInterleavedBufferAttribute){let Ee=ee.data,ze=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,_t=ee.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let ye=0;ye<Y.locationSize;ye++)m(Y.location+ye,Ee.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let ye=0;ye<Y.locationSize;ye++)p(Y.location+ye);s.bindBuffer(s.ARRAY_BUFFER,V);for(let ye=0;ye<Y.locationSize;ye++)y(Y.location+ye,me/Y.locationSize,ce,W,ze*Te,(_t+me/Y.locationSize*ye)*Te,Se)}else{if(ee.isInstancedBufferAttribute){for(let Ee=0;Ee<Y.locationSize;Ee++)m(Y.location+Ee,ee.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ee=0;Ee<Y.locationSize;Ee++)p(Y.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,V);for(let Ee=0;Ee<Y.locationSize;Ee++)y(Y.location+Ee,me/Y.locationSize,ce,W,me*Te,me/Y.locationSize*Ee*Te,Se)}}else if(G!==void 0){let W=G[re];if(W!==void 0)switch(W.length){case 2:s.vertexAttrib2fv(Y.location,W);break;case 3:s.vertexAttrib3fv(Y.location,W);break;case 4:s.vertexAttrib4fv(Y.location,W);break;default:s.vertexAttrib1fv(Y.location,W)}}}}E()}function b(){C();for(let A in n){let I=n[A];for(let O in I){let L=I[O];for(let B in L){let q=L[B];for(let G in q)u(q[G].object),delete q[G];delete L[B]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let O in I){let L=I[O];for(let B in L){let q=L[B];for(let G in q)u(q[G].object),delete q[G];delete L[B]}}delete n[A.id]}function x(A){for(let I in n){let O=n[I];for(let L in O){let B=O[L];if(B[A.id]===void 0)continue;let q=B[A.id];for(let G in q)u(q[G].object),delete q[G];delete B[A.id]}}}function M(A){for(let I in n){let O=n[I],L=A.isInstancedMesh===!0?A.id:0,B=O[L];if(B!==void 0){for(let q in B){let G=B[q];for(let re in G)u(G[re].object),delete G[re];delete B[q]}delete O[L],Object.keys(O).length===0&&delete n[I]}}}function C(){T(),o=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:E}}function Px(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ix(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Ri&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Zn&&x!==di&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(gt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:_,maxSamples:b,samples:S}}function Lx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Mi,a=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?u(null):c();else{let E=r?0:n,y=E*4,_=m.clippingState||null;l.value=_,_=u(g,h,y,f);for(let b=0;b!==y;++b)_[b]=t[b];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(d[y]).applyMatrix4(E,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var fa=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ho(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new It(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Qs});r.uniforms.tEquirect.value=t;let o=new X(i,r),a=t.minFilter;return t.minFilter===as&&(t.minFilter=vn),new zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Qd=256,Hx=3,Dx=20,Sf=256,bf=16,Nx=3,Ux=new P,Ox=new De,Yr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new zr(1,10,null),this._boxMesh=new X(new It(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ux}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Ox));let p=new zr(n,i,u);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qd,Fu(e))}_fromTexture(e,t){e.mapping===tr||e.mapping===Wr?this._setSize(e.image.length===0?Qd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ef(e,!1,!1),n=Math.log2(e)-Hx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ef(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===tr||e.mapping===Wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fx(),this._integrationMaterial=Bx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bf);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Nx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Sf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function ef(s,e,t){return new fa(s,{minFilter:as,generateMipmaps:e,type:Ti,colorSpace:bo,depthBuffer:t})}function pa(s,e,t){return new Kt({name:s,uniforms:e,vertexShader:Dt.cube_vert,fragmentShader:t,side:An,blending:Qs,depthTest:!1,depthWrite:!1})}function Fx(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sf}u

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
	`)}function Bx(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bf}},`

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
	`)}function kx(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dx}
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
	`)}function tf(){return pa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nf(){return pa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Rl||f===wl)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new fa(g.height);return v.fromEquirectangularTexture(s,h),e.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Rl||f===wl,v=f===tr||f===Wr;if(g||v){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Yr(s)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let E=h.image;return g&&E&&E.height>0||v&&E&&l(E)?(n===null&&(n=new Yr(s)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===Rl?h.mapping=tr:f===wl&&(h.mapping=Wr),h}function l(h){let f=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function zx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ys("WebGLRenderer: "+n+" extension not supported."),i}}}function Vx(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let p in v)e.update(v[p],s.ARRAY_BUFFER)}function d(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let E=v!==null?v.array.length:p.array.length/3-1,y=p.count>=65535?Po:Co,_=new y(Math.ceil(E/3)*6,1),b=_.array;if(v!==null){let x=v.array;m=v.version;for(let M=0,C=0;M<E;M+=3){let T=x[M+0],A=x[M+1],I=x[M+2];b[C++]=T,b[C++]=A,b[C++]=A,b[C++]=I,b[C++]=I,b[C++]=T}}else{m=p.version;for(let x=0,M=0;x<E;x+=3){let C=x+0,T=x+1,A=x+2;b[M++]=C,b[M++]=T,b[M++]=T,b[M++]=A,b[M++]=A,b[M++]=C}}_.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function h(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in i){let v=i[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Wx(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=h[p];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:vt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function qx(s,e,t){let n=new WeakMap,i=new cn;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*b*4*d),x=new wo(S,_,b,d);x.type=di,x.needsUpdate=!0;let M=y*4;for(let T=0;T<d;T++){let A=p[T],I=m[T],O=E[T],L=_*b*4*T;for(let B=0;B<A.count;B++){let q=B*M;f===!0&&(i.fromBufferAttribute(A,B),S[L+q+0]=i.x,S[L+q+1]=i.y,S[L+q+2]=i.z,S[L+q+3]=0),g===!0&&(i.fromBufferAttribute(I,B),S[L+q+4]=i.x,S[L+q+5]=i.y,S[L+q+6]=i.z,S[L+q+7]=0),v===!0&&(i.fromBufferAttribute(O,B),S[L+q+8]=i.x,S[L+q+9]=i.y,S[L+q+10]=i.z,S[L+q+11]=O.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new be(_,b)},n.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Yx(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Zx={[Eu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[yu]:"CINEON_TONE_MAPPING",[ta]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[bu]:"NEUTRAL_TONE_MAPPING",[Mu]:"CUSTOM_TONE_MAPPING"};function Jx(s,e,t,n,i,r){let o=new Un(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ut;u.setAttribute("position",new ft([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ft([0,2,0,0,2,0],2));let d=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new X(u,d),f=new js(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,E=null,y=[],_=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let x=0;x<y.length;x++){let M=y[x];M.setSize&&M.setSize(b,S)}},this.setEffects=function(b){y=b,_=y.length>0&&y[0].isRenderPass===!0;let S=o.width,x=o.height;y.length>0&&a===null&&(a=new Un(S,x,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new Un(S,x,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&y.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new rs(S,x),r===!0&&(c.format=ls,c.type=nr)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<y.length;C++){let T=y[C];T.setSize&&T.setSize(S,x),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,S){if(p||b.toneMapping===zi&&y.length===0)return!1;if(E=S,S!==null){let x=S.width,M=S.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return _===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=zi,!0},this.hasRenderPass=function(){return _},this.end=function(b,S){b.toneMapping=m,p=!0;let x=o,M=a;for(let C=0;C<y.length;C++){let T=y[C];T.enabled!==!1&&(T.render(b,M,x,S),T.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,d.defines={},Ft.getTransfer(g)===Xt&&(d.defines.SRGB_TRANSFER="");let C=Zx[v];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(E),b.render(h,f),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Tf=new Vn,Rf=new rs(1,1),wf=new Do(1),Af=new wo,Cf=new il,Pf=new Ho,sf=[],rf=[],of=new Float32Array(16),af=new Float32Array(9),lf=new Float32Array(4);function Zr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=sf[i];if(r===void 0&&(r=new Float32Array(i),sf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function _n(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function yn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function mc(s,e){let t=rf[e];t===void 0&&(t=new Int32Array(e),rf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Kx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function $x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;s.uniform2fv(this.addr,e),yn(t,e)}}function jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_n(t,e))return;s.uniform3fv(this.addr,e),yn(t,e)}}function Qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;s.uniform4fv(this.addr,e),yn(t,e)}}function ev(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,n))return;lf.set(n),s.uniformMatrix2fv(this.addr,!1,lf),yn(t,n)}}function tv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,n))return;af.set(n),s.uniformMatrix3fv(this.addr,!1,af),yn(t,n)}}function nv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(_n(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(_n(t,n))return;of.set(n),s.uniformMatrix4fv(this.addr,!1,of),yn(t,n)}}function iv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function sv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;s.uniform2iv(this.addr,e),yn(t,e)}}function rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;s.uniform3iv(this.addr,e),yn(t,e)}}function ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;s.uniform4iv(this.addr,e),yn(t,e)}}function av(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function lv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_n(t,e))return;s.uniform2uiv(this.addr,e),yn(t,e)}}function cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_n(t,e))return;s.uniform3uiv(this.addr,e),yn(t,e)}}function uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_n(t,e))return;s.uniform4uiv(this.addr,e),yn(t,e)}}function gc(s){return s.version===0&&(s.compareFunction=Du,s.needsUpdate=!0),s}function hv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=gc(Rf):r=Tf,t.setTexture2D(e||r,i)}function dv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cf,i)}function fv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=gc(wf):r=Pf,t.setTextureCube(e||r,i)}function pv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Af,i)}function mv(s){switch(s){case 5126:return Kx;case 35664:return $x;case 35665:return jx;case 35666:return Qx;case 35674:return ev;case 35675:return tv;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}function gv(s,e){s.uniform1fv(this.addr,e)}function xv(s,e){let t=Zr(e,this.size,2);s.uniform2fv(this.addr,t)}function vv(s,e){let t=Zr(e,this.size,3);s.uniform3fv(this.addr,t)}function Ev(s,e){let t=Zr(e,this.size,4);s.uniform4fv(this.addr,t)}function _v(s,e){let t=Zr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function yv(s,e){let t=Zr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Mv(s,e){let t=Zr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Sv(s,e){s.uniform1iv(this.addr,e)}function bv(s,e){s.uniform2iv(this.addr,e)}function Tv(s,e){s.uniform3iv(this.addr,e)}function Rv(s,e){s.uniform4iv(this.addr,e)}function wv(s,e){s.uniform1uiv(this.addr,e)}function Av(s,e){s.uniform2uiv(this.addr,e)}function Cv(s,e){s.uniform3uiv(this.addr,e)}function Pv(s,e){s.uniform4uiv(this.addr,e)}function Iv(s,e,t){let n=this.cache,i=e.length,r=mc(t,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=gc(Rf):o=Tf;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Lv(s,e,t){let n=this.cache,i=e.length,r=mc(t,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cf,r[o])}function Hv(s,e,t){let n=this.cache,i=e.length,r=mc(t,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=gc(wf):o=Pf;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Dv(s,e,t){let n=this.cache,i=e.length,r=mc(t,i);_n(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Af,r[o])}function Nv(s){switch(s){case 5126:return gv;case 35664:return xv;case 35665:return vv;case 35666:return Ev;case 35674:return _v;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return bv;case 35668:case 35672:return Tv;case 35669:case 35673:return Rv;case 5125:return wv;case 36294:return Av;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Dv}}var ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mv(t.type)}},Qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nv(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function cf(s,e){s.seq.push(e),s.map[e.id]=e}function Uv(s,e,t){let n=s.name,i=n.length;for(Ku.lastIndex=0;;){let r=Ku.exec(n),o=Ku.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){cf(t,c===void 0?new ju(a,s,e):new Qu(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new eh(a),cf(t,d)),t=d}}}var qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Uv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function uf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ov=37297,Fv=0;function Bv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var hf=new Tt;function kv(s){Ft._getMatrix(hf,Ft.workingColorSpace,s);let e=`mat3( ${hf.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(s)){case To:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function df(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Bv(s.getShaderSource(e),a)}else return r}function Gv(s,e){let t=kv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zv={[Eu]:"Linear",[_u]:"Reinhard",[yu]:"Cineon",[ta]:"ACESFilmic",[Su]:"AgX",[bu]:"Neutral",[Mu]:"Custom"};function Vv(s,e){let t=zv[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var fc=new P;function Wv(){Ft.getLuminanceCoefficients(fc);let s=fc.x.toFixed(4),e=fc.y.toFixed(4),t=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(da).join(`
`)}function qv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function da(s){return s!==""}function ff(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(s){return s.replace(Zv,Jv)}function Jv(s,e){let t=Dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return th(t)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(s){return s.replace(Kv,$v)}function $v(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gf(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var jv={[ea]:"SHADOWMAP_TYPE_PCF",[Vr]:"SHADOWMAP_TYPE_VSM"};function Qv(s){return jv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eE={[Wr]:"ENVMAP_MODE_REFRACTION"};function tE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":eE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nE={[Tl]:"ENVMAP_BLENDING_MULTIPLY",[wd]:"ENVMAP_BLENDING_MIX",[Ad]:"ENVMAP_BLENDING_ADD"};function iE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":nE[s.combine]||"ENVMAP_BLENDING_NONE"}function sE(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Qv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=tE(t),d=iE(t),h=Xv(t),f=qv(r),g=i.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(da).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(da).join(`
`),p.length>0&&(p+=`
`)):(v=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(da).join(`
`),p=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?Dt.tonemapping_pars_fragment:"",t.toneMapping!==zi?Vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,Gv("linearToOutputTexel",t.outputColorSpace),Wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(da).join(`
`)),o=th(o),o=ff(o,t),o=pf(o,t),a=th(a),a=ff(a,t),a=pf(a,t),o=mf(o),a=mf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=m+v+o,y=m+p+a,_=uf(i,i.VERTEX_SHADER,E),b=uf(i,i.FRAGMENT_SHADER,y);i.attachShader(g,_),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(T){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(g)||"",I=i.getShaderInfoLog(_)||"",O=i.getShaderInfoLog(b)||"",L=A.trim(),B=I.trim(),q=O.trim(),G=!0,re=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,b);else{let Y=df(i,_,"vertex"),ee=df(i,b,"fragment");vt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+Y+`
`+ee)}else L!==""?gt("WebGLProgram: Program Info Log:",L):(B===""||q==="")&&(re=!1);re&&(T.diagnostics={runnable:G,programLog:L,vertexShader:{log:B,prefix:v},fragmentShader:{log:q,prefix:p}})}i.deleteShader(_),i.deleteShader(b),x=new qr(i,g),M=Yv(i,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,Ov)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=b,this}var rE=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ih(e),t.set(e,n)),n}},ih=class{constructor(e){this.id=rE++,this.code=e,this.usedTimes=0}};function oE(s){return s===Is||s===aa||s===la}function aE(s,e,t,n,i,r){let o=new Ao,a=new nh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,C,T,A,I){let O=T.fog,L=A.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||B,q),re=h[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&gt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let ee=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,W=ee!==void 0?ee.length:0,me=0;L.morphAttributes.position!==void 0&&(me=1),L.morphAttributes.normal!==void 0&&(me=2),L.morphAttributes.color!==void 0&&(me=3);let ue,V,ce,Te;if(re){let Ve=Wi[re];ue=Ve.vertexShader,V=Ve.fragmentShader}else{ue=x.vertexShader,V=x.fragmentShader;let Ve=a.getVertexShaderStage(x),Nt=a.getFragmentShaderStage(x);a.update(x,Ve,Nt),ce=Ve.id,Te=Nt.id}let Se=s.getRenderTarget(),Ee=s.state.buffers.depth.getReversed(),ze=A.isInstancedMesh===!0,_t=A.isBatchedMesh===!0,ye=!!x.map,Ce=!!x.matcap,Ye=!!G,ie=Ye&&G.isPMREMTexture===!0,K=!!x.aoMap,z=!!x.lightMap,F=!!x.bumpMap&&x.wireframe===!1,J=!!x.normalMap,ge=!!x.displacementMap,ve=!!x.emissiveMap,Ne=!!x.metalnessMap,Be=!!x.roughnessMap,ke=x.anisotropy>0,D=x.clearcoat>0,ot=x.diffuseRoughness>0,Ze=x.dispersion>0,pt=x.retroreflectivity>0,_e=x.iridescence>0,Rt=x.sheen>0,Ke=x.transmission>0,Qe=ke&&!!x.anisotropyMap,H=D&&!!x.clearcoatMap,R=D&&!!x.clearcoatNormalMap,$=D&&!!x.clearcoatRoughnessMap,Me=ot&&!!x.diffuseRoughnessMap,pe=_e&&!!x.iridescenceMap,Pe=_e&&!!x.iridescenceThicknessMap,Le=Rt&&!!x.sheenColorMap,le=Rt&&!!x.sheenRoughnessMap,oe=!!x.specularMap,Re=!!x.specularColorMap,U=!!x.specularIntensityMap,de=Ke&&!!x.transmissionMap,ae=Ke&&!!x.thicknessMap,He=!!x.gradientMap,Ae=!!x.alphaMap,Ie=x.alphaTest>0,tt=!!x.alphaHash,wt=!!x.extensions,we=zi;x.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(we=s.toneMapping);let it=ie?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,yt={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:ue,fragmentShader:V,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:_t,batchingColor:_t&&A._colorsTexture!==null,instancing:ze,instancingColor:ze&&A.instanceColor!==null,instancingMorph:ze&&A.morphTexture!==null,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ye,matcap:Ce,envMap:Ye,envMapMode:Ye&&G.mapping,envMapPMREM:ie,envMapMaxLod:ie?it.length-1:null,envMapSize:ie?it[0].width:null,aoMap:K,lightMap:z,bumpMap:F,normalMap:J,displacementMap:ge,emissiveMap:ve,normalMapObjectSpace:J&&x.normalMapType===Id,normalMapTangentSpace:J&&x.normalMapType===ca,packedNormalMap:J&&x.normalMapType===ca&&oE(x.normalMap.format),metalnessMap:Ne,roughnessMap:Be,anisotropy:ke,anisotropyMap:Qe,clearcoat:D,clearcoatMap:H,clearcoatNormalMap:R,clearcoatRoughnessMap:$,diffuseRoughness:ot,diffuseRoughnessMap:Me,dispersion:Ze,retroreflection:pt,iridescence:_e,iridescenceMap:pe,iridescenceThicknessMap:Pe,sheen:Rt,sheenColorMap:Le,sheenRoughnessMap:le,specularMap:oe,specularColorMap:Re,specularIntensityMap:U,transmission:Ke,transmissionMap:de,thicknessMap:ae,gradientMap:He,opaque:x.transparent===!1&&x.blending===Cn&&x.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Ie,alphaHash:tt,combine:x.combine,mapUv:ye&&f(x.map.channel),aoMapUv:K&&f(x.aoMap.channel),lightMapUv:z&&f(x.lightMap.channel),bumpMapUv:F&&f(x.bumpMap.channel),normalMapUv:J&&f(x.normalMap.channel),displacementMapUv:ge&&f(x.displacementMap.channel),emissiveMapUv:ve&&f(x.emissiveMap.channel),metalnessMapUv:Ne&&f(x.metalnessMap.channel),roughnessMapUv:Be&&f(x.roughnessMap.channel),anisotropyMapUv:Qe&&f(x.anisotropyMap.channel),clearcoatMapUv:H&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:le&&f(x.sheenRoughnessMap.channel),specularMapUv:oe&&f(x.specularMap.channel),specularColorMapUv:Re&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:de&&f(x.transmissionMap.channel),thicknessMapUv:ae&&f(x.thicknessMap.channel),alphaMapUv:Ae&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(J||ke),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(ye||Ae),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&J===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(Ve=>Ve.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:we,decodeVideoTexture:ye&&x.map.isVideoTexture===!0&&Ft.getTransfer(x.map.colorSpace)===Xt,decodeVideoTextureEmissive:ve&&x.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(x.emissiveMap.colorSpace)===Xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Et,flipSided:x.side===An,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:wt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(wt&&x.extensions.multiDraw===!0||_t)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(M,x),m(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function E(x){let M=h[x.type],C;if(M){let T=Wi[M];C=Kd.clone(T.uniforms)}else C=x.uniforms;return C}function y(x,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new sE(s,M,x,i),c.push(C),u.set(M,C)),C}function _(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:E,acquireProgram:y,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:S}}function lE(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function cE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function xf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,v,p,m){let E=s[e];return E===void 0?(E={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},s[e]=E):(E.id=h.id,E.object=h,E.geometry=f,E.material=g,E.materialVariant=o(h),E.groupOrder=v,E.renderOrder=h.renderOrder,E.z=p,E.group=m),e++,E}function l(h,f,g,v,p,m,E){E.reversedDepth===!0&&(p=-p);let y=a(h,f,g,v,p,m);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function c(h,f,g,v,p,m){let E=a(h,f,g,v,p,m);g.transmission>0?n.unshift(E):g.transparent===!0?i.unshift(E):t.unshift(E)}function u(h,f){t.length>1&&t.sort(h||cE),n.length>1&&n.sort(f||xf),i.length>1&&i.sort(f||xf)}function d(){for(let h=e,f=s.length;h<f;h++){let g=s[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function uE(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new vf,s.set(n,[o])):i>=r.length?(o=new vf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function hE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new De};break;case"SpotLight":t={position:new P,direction:new P,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function dE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var fE=0;function pE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function mE(s){let e=new hE,t=dE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new Wt,o=new Wt;function a(c){let u=0,d=0,h=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,E=0,y=0,_=0,b=0,S=0,x=0,M=0,C=0,T=0;c.sort(pE);for(let I=0,O=c.length;I<O;I++){let L=c[I],B=L.color,q=L.intensity,G=L.distance,re=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Is?re=L.shadow.map.texture:re=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=B.r*q,d+=B.g*q,h+=B.b*q;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],q);T++}else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,W=t.get(L);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),n.sunShadow[g]=W,n.sunShadowMap[g]=re;let me=ee.getViewportCount();for(let ue=0;ue<me;ue++)n.sunShadowMatrix[v+ue]=ee.getMatrix(ue),n.sunShadowCascade[v+ue]=ee._cascadeData[ue];v+=me,g++}n.sun[f]=Y,f++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let ee=L.shadow,W=t.get(L);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=re,n.directionalShadowMatrix[p]=L.shadow.matrix,b++}n.directional[p]=Y,p++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(B).multiplyScalar(q),Y.distance=G,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[E]=Y;let ee=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,ee.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[E]=ee.matrix,L.castShadow){let W=t.get(L);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.spotShadow[E]=W,n.spotShadowMap[E]=re,x++}E++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(B).multiplyScalar(q),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=Y,y++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let ee=L.shadow,W=t.get(L);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=re,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=Y,m++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(q),Y.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[_]=Y,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==E||A.rectAreaLength!==y||A.hemiLength!==_||A.numSunShadows!==g||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==M||A.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=p,n.spot.length=E,n.rectArea.length=y,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,A.sunLength=f,A.directionalLength=p,A.pointLength=m,A.spotLength=E,A.rectAreaLength=y,A.hemiLength=_,A.numSunShadows=g,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=M,A.numLightProbes=T,n.version=fE++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,p=0,m=u.matrixWorldInverse;for(let E=0,y=c.length;E<y;E++){let _=c[E];if(_.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(_.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Ef(s){let e=new mE(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gE(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Ef(s),e.set(i,[a])):r>=o.length?(a=new Ef(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vE=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,EE=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],_E=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],_f=new Wt,ha=new P,$u=new P;function yE(s,e,t){let n=new Ts,i=new be,r=new be,o=new cn,a=new hl,l=new dl,c={},u=t.maxTextureSize,d={[Ps]:An,[An]:Ps,[Et]:Et},h=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:xE,fragmentShader:vE}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new ut;g.setAttribute("position",new lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new X(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ea;let m=this.type;this.render=function(S,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ld&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ea);let C=s.getRenderTarget(),T=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Qs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let O=m!==this.type;O&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(B=>B.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,B=S.length;L<B;L++){let q=S[L],G=q.shadow;if(G===void 0){gt("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let re=G.getFrameExtents();i.multiply(re),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/re.x),i.x=r.x*re.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/re.y),i.y=r.y*re.y,G.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Vr){if(q.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Un(i.x,i.y,{format:Is,type:Ti,minFilter:vn,magFilter:vn,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new rs(i.x,i.y,di),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=is,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Sn,G.map.depthTexture.magFilter=Sn}else q.isPointLight?(G.map=new fa(i.x),G.map.depthTexture=new Do(i.x,bi)):(G.map=new Un(i.x,i.y),G.map.depthTexture=new rs(i.x,i.y,bi)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=is,this.type===ea?(G.map.depthTexture.compareFunction=Y?Hu:Lu,G.map.depthTexture.minFilter=vn,G.map.depthTexture.magFilter=vn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Sn,G.map.depthTexture.magFilter=Sn);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let ee=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,M);let W=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let me=0;me<ee;me++){let ue=G.getCamera(me);if(q.isPointLight){let V=G.camera,ce=G.matrix,Te=q.distance||V.far;Te!==V.far&&(V.far=Te,V.updateProjectionMatrix()),ha.setFromMatrixPosition(q.matrixWorld),V.position.copy(ha),$u.copy(V.position),$u.add(EE[me]),V.up.copy(_E[me]),V.lookAt($u),V.updateMatrixWorld(),ce.makeTranslation(-ha.x,-ha.y,-ha.z),_f.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),G._frustum.setFromProjectionMatrix(_f,V.coordinateSystem,V.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,me),s.clear();else{me===0&&(s.setRenderTarget(G.map),s.clear());let V=G.getViewport(me);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),I.viewport(o)}n=G.getFrustum(me),_(x,M,ue,q,W,this.type)}G.isPointLightShadow!==!0&&this.type===Vr&&E(G,M),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(C,T,A)};function E(S,x){let M=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Un(i.x,i.y,{format:Is,type:Ti}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,M,h,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,M,f,v,null)}function y(S,x,M,C){let T=null,A=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=M.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,O=x.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let B=L[O];B===void 0&&(B=T.clone(),L[O]=B,x.addEventListener("dispose",b)),T=B}if(T.visible=x.visible,T.wireframe=x.wireframe,C===Vr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=s.properties.get(T);I.light=M}return T}function _(S,x,M,C,T,A){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Vr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let L=e.update(S),B=S.material;if(Array.isArray(B)){let q=L.groups;for(let G=0,re=q.length;G<re;G++){let Y=q[G],ee=B[Y.materialIndex];if(ee&&ee.visible){let W=y(S,ee,C,A);S.onBeforeShadow(s,S,x,M,L,W,Y),s.renderBufferDirect(M,null,L,W,S,Y),S.onAfterShadow(s,S,x,M,L,W,Y)}}}else if(B.visible){let q=y(S,B,C,A);S.onBeforeShadow(s,S,x,M,L,q,null),s.renderBufferDirect(M,null,L,q,S,null),S.onAfterShadow(s,S,x,M,L,q,null)}}let O=S.children;for(let L=0,B=O.length;L<B;L++)_(O[L],x,M,C,T,A)}function b(S){S.target.removeEventListener("dispose",b);for(let M in c){let C=c[M],T=S.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function ME(s,e){function t(){let U=!1,de=new cn,ae=null,He=new cn(0,0,0,0);return{setMask:function(Ae){ae!==Ae&&!U&&(s.colorMask(Ae,Ae,Ae,Ae),ae=Ae)},setLocked:function(Ae){U=Ae},setClear:function(Ae,Ie,tt,wt,we){we===!0&&(Ae*=wt,Ie*=wt,tt*=wt),de.set(Ae,Ie,tt,wt),He.equals(de)===!1&&(s.clearColor(Ae,Ie,tt,wt),He.copy(de))},reset:function(){U=!1,ae=null,He.set(-1,0,0,0)}}}function n(){let U=!1,de=!1,ae=null,He=null,Ae=null;return{setReversed:function(Ie){if(de!==Ie){let tt=e.get("EXT_clip_control");Ie?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),de=Ie;let wt=Ae;Ae=null,this.setClear(wt)}},getReversed:function(){return de},setTest:function(Ie){Ie?Ee(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Ie){ae!==Ie&&!U&&(s.depthMask(Ie),ae=Ie)},setFunc:function(Ie){if(de&&(Ie=zd[Ie]),He!==Ie){switch(Ie){case qa:s.depthFunc(s.NEVER);break;case Ya:s.depthFunc(s.ALWAYS);break;case Za:s.depthFunc(s.LESS);break;case Lr:s.depthFunc(s.LEQUAL);break;case Ja:s.depthFunc(s.EQUAL);break;case Ka:s.depthFunc(s.GEQUAL);break;case $a:s.depthFunc(s.GREATER);break;case ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}He=Ie}},setLocked:function(Ie){U=Ie},setClear:function(Ie){Ae!==Ie&&(Ae=Ie,de&&(Ie=1-Ie),s.clearDepth(Ie))},reset:function(){U=!1,ae=null,He=null,Ae=null,de=!1}}}function i(){let U=!1,de=null,ae=null,He=null,Ae=null,Ie=null,tt=null,wt=null,we=null;return{setTest:function(it){U||(it?Ee(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(it){de!==it&&!U&&(s.stencilMask(it),de=it)},setFunc:function(it,yt,Ve){(ae!==it||He!==yt||Ae!==Ve)&&(s.stencilFunc(it,yt,Ve),ae=it,He=yt,Ae=Ve)},setOp:function(it,yt,Ve){(Ie!==it||tt!==yt||wt!==Ve)&&(s.stencilOp(it,yt,Ve),Ie=it,tt=yt,wt=Ve)},setLocked:function(it){U=it},setClear:function(it){we!==it&&(s.clearStencil(it),we=it)},reset:function(){U=!1,de=null,ae=null,He=null,Ae=null,Ie=null,tt=null,wt=null,we=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],v=null,p=!1,m=null,E=null,y=null,_=null,b=null,S=null,x=null,M=new De(0,0,0),C=0,T=!1,A=null,I=null,O=null,L=null,B=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,re=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=re>=2);let ee=null,W={},me=s.getParameter(s.SCISSOR_BOX),ue=s.getParameter(s.VIEWPORT),V=new cn().fromArray(me),ce=new cn().fromArray(ue);function Te(U,de,ae,He){let Ae=new Uint8Array(4),Ie=s.createTexture();s.bindTexture(U,Ie),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<ae;tt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,He,0,s.RGBA,s.UNSIGNED_BYTE,Ae):s.texImage2D(de+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ae);return Ie}let Se={};Se[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ee(s.DEPTH_TEST),o.setFunc(Lr),F(!1),J(pu),Ee(s.CULL_FACE),K(Qs);function Ee(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function ze(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function _t(U,de){return h[U]!==de?(s.bindFramebuffer(U,de),h[U]=de,U===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=de),U===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=de),!0):!1}function ye(U,de){let ae=g,He=!1;if(U){ae=f.get(de),ae===void 0&&(ae=[],f.set(de,ae));let Ae=U.textures;if(ae.length!==Ae.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,tt=Ae.length;Ie<tt;Ie++)ae[Ie]=s.COLOR_ATTACHMENT0+Ie;ae.length=Ae.length,He=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,He=!0);He&&s.drawBuffers(ae)}function Ce(U){return v!==U?(s.useProgram(U),v=U,!0):!1}let Ye={[er]:s.FUNC_ADD,[ud]:s.FUNC_SUBTRACT,[hd]:s.FUNC_REVERSE_SUBTRACT};Ye[dd]=s.MIN,Ye[fd]=s.MAX;let ie={[pd]:s.ZERO,[md]:s.ONE,[gd]:s.SRC_COLOR,[xu]:s.SRC_ALPHA,[Md]:s.SRC_ALPHA_SATURATE,[_d]:s.DST_COLOR,[vd]:s.DST_ALPHA,[xd]:s.ONE_MINUS_SRC_COLOR,[vu]:s.ONE_MINUS_SRC_ALPHA,[yd]:s.ONE_MINUS_DST_COLOR,[Ed]:s.ONE_MINUS_DST_ALPHA,[Sd]:s.CONSTANT_COLOR,[bd]:s.ONE_MINUS_CONSTANT_COLOR,[Td]:s.CONSTANT_ALPHA,[Rd]:s.ONE_MINUS_CONSTANT_ALPHA};function K(U,de,ae,He,Ae,Ie,tt,wt,we,it){if(U===Qs){p===!0&&(ze(s.BLEND),p=!1);return}if(p===!1&&(Ee(s.BLEND),p=!0),U!==cd){if(U!==m||it!==T){if((E!==er||b!==er)&&(s.blendEquation(s.FUNC_ADD),E=er,b=er),it)switch(U){case Cn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pn:s.blendFunc(s.ONE,s.ONE);break;case mu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:vt("WebGLState: Invalid blending: ",U);break}else switch(U){case Cn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Pn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case mu:vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:vt("WebGLState: Invalid blending: ",U);break}y=null,_=null,S=null,x=null,M.set(0,0,0),C=0,m=U,T=it}return}Ae=Ae||de,Ie=Ie||ae,tt=tt||He,(de!==E||Ae!==b)&&(s.blendEquationSeparate(Ye[de],Ye[Ae]),E=de,b=Ae),(ae!==y||He!==_||Ie!==S||tt!==x)&&(s.blendFuncSeparate(ie[ae],ie[He],ie[Ie],ie[tt]),y=ae,_=He,S=Ie,x=tt),(wt.equals(M)===!1||we!==C)&&(s.blendColor(wt.r,wt.g,wt.b,we),M.copy(wt),C=we),m=U,T=!1}function z(U,de){U.side===Et?ze(s.CULL_FACE):Ee(s.CULL_FACE);let ae=U.side===An;de&&(ae=!ae),F(ae),U.blending===Cn&&U.transparent===!1?K(Qs):K(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let He=U.stencilWrite;a.setTest(He),He&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ee(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function F(U){A!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),A=U)}function J(U){U!==od?(Ee(s.CULL_FACE),U!==I&&(U===pu?s.cullFace(s.BACK):U===ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),I=U}function ge(U){U!==O&&(G&&s.lineWidth(U),O=U)}function ve(U,de,ae){U?(Ee(s.POLYGON_OFFSET_FILL),(L!==de||B!==ae)&&(L=de,B=ae,o.getReversed()&&(de=-de,ae=-ae),s.polygonOffset(de,ae))):ze(s.POLYGON_OFFSET_FILL)}function Ne(U){U?Ee(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function Be(U){U===void 0&&(U=s.TEXTURE0+q-1),ee!==U&&(s.activeTexture(U),ee=U)}function ke(U,de,ae){ae===void 0&&(ee===null?ae=s.TEXTURE0+q-1:ae=ee);let He=W[ae];He===void 0&&(He={type:void 0,texture:void 0},W[ae]=He),(He.type!==U||He.texture!==de)&&(ee!==ae&&(s.activeTexture(ae),ee=ae),s.bindTexture(U,de||Se[U]),He.type=U,He.texture=de)}function D(){let U=W[ee];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ot(){try{s.compressedTexImage2D(...arguments)}catch(U){vt("WebGLState:",U)}}function Ze(){try{s.compressedTexImage3D(...arguments)}catch(U){vt("WebGLState:",U)}}function pt(){try{s.texSubImage2D(...arguments)}catch(U){vt("WebGLState:",U)}}function _e(){try{s.texSubImage3D(...arguments)}catch(U){vt("WebGLState:",U)}}function Rt(){try{s.compressedTexSubImage2D(...arguments)}catch(U){vt("WebGLState:",U)}}function Ke(){try{s.compressedTexSubImage3D(...arguments)}catch(U){vt("WebGLState:",U)}}function Qe(){try{s.texStorage2D(...arguments)}catch(U){vt("WebGLState:",U)}}function H(){try{s.texStorage3D(...arguments)}catch(U){vt("WebGLState:",U)}}function R(){try{s.texImage2D(...arguments)}catch(U){vt("WebGLState:",U)}}function $(){try{s.texImage3D(...arguments)}catch(U){vt("WebGLState:",U)}}function Me(U){return d[U]!==void 0?d[U]:s.getParameter(U)}function pe(U,de){d[U]!==de&&(s.pixelStorei(U,de),d[U]=de)}function Pe(U){V.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),V.copy(U))}function Le(U){ce.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ce.copy(U))}function le(U,de){let ae=c.get(de);ae===void 0&&(ae=new WeakMap,c.set(de,ae));let He=ae.get(U);He===void 0&&(He=s.getUniformBlockIndex(de,U.name),s.uniformBlockBinding(de,He,He),ae.set(U,He))}function oe(U,de,ae){let Ae=c.get(de).get(U);l[Ae]!==ae&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ae,ae),l[Ae]=ae)}function Re(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,W={},h={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,E=null,y=null,_=null,b=null,S=null,x=null,M=new De(0,0,0),C=0,T=!1,A=null,I=null,O=null,L=null,B=null,V.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ee,disable:ze,bindFramebuffer:_t,drawBuffers:ye,useProgram:Ce,setBlending:K,setMaterial:z,setFlipSided:F,setCullFace:J,setLineWidth:ge,setPolygonOffset:ve,setScissorTest:Ne,activeTexture:Be,bindTexture:ke,unbindTexture:D,compressedTexImage2D:ot,compressedTexImage3D:Ze,texImage2D:R,texImage3D:$,pixelStorei:pe,getParameter:Me,updateUBOMapping:le,uniformBlockBinding:oe,texStorage2D:Qe,texStorage3D:H,texSubImage2D:pt,texSubImage3D:_e,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ke,scissor:Pe,viewport:Le,reset:Re}}function SE(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,v=new FinalizationRegistry(H=>g.delete(H)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(H,R){return p?new OffscreenCanvas(H,R):Ro("canvas")}function E(H,R,$){let Me=1,pe=Qe(H);if((pe.width>$||pe.height>$)&&(Me=$/Math.max(pe.width,pe.height)),Me<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let Pe=Math.floor(Me*pe.width),Le=Math.floor(Me*pe.height);h===void 0&&(h=m(Pe,Le));let le=R?m(Pe,Le):h;return le.width=Pe,le.height=Le,le.getContext("2d").drawImage(H,0,0,Pe,Le),gt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Pe+"x"+Le+")."),le}else return"data"in H&&gt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),H;return H}function y(H){return H.generateMipmaps}function _(H){s.generateMipmap(H)}function b(H){return H.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?s.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(H,R,$,Me,pe,Pe=!1){if(H!==null){if(s[H]!==void 0)return s[H];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Le;Me&&(Le=e.get("EXT_texture_norm16"),Le||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=R;if(R===s.RED&&($===s.FLOAT&&(le=s.R32F),$===s.HALF_FLOAT&&(le=s.R16F),$===s.UNSIGNED_BYTE&&(le=s.R8),$===s.UNSIGNED_SHORT&&Le&&(le=Le.R16_EXT),$===s.SHORT&&Le&&(le=Le.R16_SNORM_EXT)),R===s.RED_INTEGER&&($===s.UNSIGNED_BYTE&&(le=s.R8UI),$===s.UNSIGNED_SHORT&&(le=s.R16UI),$===s.UNSIGNED_INT&&(le=s.R32UI),$===s.BYTE&&(le=s.R8I),$===s.SHORT&&(le=s.R16I),$===s.INT&&(le=s.R32I)),R===s.RG&&($===s.FLOAT&&(le=s.RG32F),$===s.HALF_FLOAT&&(le=s.RG16F),$===s.UNSIGNED_BYTE&&(le=s.RG8),$===s.UNSIGNED_SHORT&&Le&&(le=Le.RG16_EXT),$===s.SHORT&&Le&&(le=Le.RG16_SNORM_EXT)),R===s.RG_INTEGER&&($===s.UNSIGNED_BYTE&&(le=s.RG8UI),$===s.UNSIGNED_SHORT&&(le=s.RG16UI),$===s.UNSIGNED_INT&&(le=s.RG32UI),$===s.BYTE&&(le=s.RG8I),$===s.SHORT&&(le=s.RG16I),$===s.INT&&(le=s.RG32I)),R===s.RGB_INTEGER&&($===s.UNSIGNED_BYTE&&(le=s.RGB8UI),$===s.UNSIGNED_SHORT&&(le=s.RGB16UI),$===s.UNSIGNED_INT&&(le=s.RGB32UI),$===s.BYTE&&(le=s.RGB8I),$===s.SHORT&&(le=s.RGB16I),$===s.INT&&(le=s.RGB32I)),R===s.RGBA_INTEGER&&($===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),$===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),$===s.UNSIGNED_INT&&(le=s.RGBA32UI),$===s.BYTE&&(le=s.RGBA8I),$===s.SHORT&&(le=s.RGBA16I),$===s.INT&&(le=s.RGBA32I)),R===s.RGB&&($===s.UNSIGNED_SHORT&&Le&&(le=Le.RGB16_EXT),$===s.SHORT&&Le&&(le=Le.RGB16_SNORM_EXT),$===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),$===s.UNSIGNED_INT_10F_11F_11F_REV&&(le=s.R11F_G11F_B10F)),R===s.RGBA){let oe=Pe?To:Ft.getTransfer(pe);$===s.FLOAT&&(le=s.RGBA32F),$===s.HALF_FLOAT&&(le=s.RGBA16F),$===s.UNSIGNED_BYTE&&(le=oe===Xt?s.SRGB8_ALPHA8:s.RGBA8),$===s.UNSIGNED_SHORT&&Le&&(le=Le.RGBA16_EXT),$===s.SHORT&&Le&&(le=Le.RGBA16_SNORM_EXT),$===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),$===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function x(H,R){let $;return H?R===null||R===bi||R===nr?$=s.DEPTH24_STENCIL8:R===di?$=s.DEPTH32F_STENCIL8:R===Xr&&($=s.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===bi||R===nr?$=s.DEPTH_COMPONENT24:R===di?$=s.DEPTH_COMPONENT32F:R===Xr&&($=s.DEPTH_COMPONENT16),$}function M(H,R){return y(H)===!0||H.isFramebufferTexture&&H.minFilter!==Sn&&H.minFilter!==vn?Math.log2(Math.max(R.width,R.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?R.mipmaps.length:1}function C(H){let R=new WeakRef(H);n.get(H).__ref=R,g.add(R),v.register(H,R,R)}function T(H){let R=n.get(H).__ref;R!==void 0&&(g.delete(R),v.unregister(R))}function A(H){O(H.target)}function I(H){L(H.target)}function O(H){H.removeEventListener("dispose",A),T(H),q(H),H.isVideoTexture&&u.delete(H),H.isHTMLTexture&&d.delete(H)}function L(H){H.removeEventListener("dispose",I),T(H),re(H)}function B(){for(let H of g){let R=H.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):O(R))}g.clear(),d.clear()}function q(H){let R=n.get(H);if(R.__webglInit===void 0)return;let $=H.source,Me=f.get($);if(Me){let pe=Me[R.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&G(H),Object.keys(Me).length===0&&f.delete($)}n.remove(H)}function G(H){let R=n.get(H);s.deleteTexture(R.__webglTexture);let $=H.source,Me=f.get($);delete Me[R.__cacheKey],o.memory.textures--}function re(H){let R=n.get(H);R.__depthDisposeCallback&&R.__depthDisposeCallback();let $=H.depthTexture;if($&&$.renderTarget===H&&O($),H.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(R.__webglFramebuffer[pe]))for(let Pe=0;Pe<R.__webglFramebuffer[pe].length;Pe++)s.deleteFramebuffer(R.__webglFramebuffer[pe][Pe]);else s.deleteFramebuffer(R.__webglFramebuffer[pe]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[pe])}else{if(Array.isArray(R.__webglFramebuffer))for(let pe=0;pe<R.__webglFramebuffer.length;pe++)s.deleteFramebuffer(R.__webglFramebuffer[pe]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let pe=0;pe<R.__webglColorRenderbuffer.length;pe++)R.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[pe]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Me=H.textures;for(let pe=0,Pe=Me.length;pe<Pe;pe++){let Le=n.get(Me[pe]);Le.__webglTexture&&(s.deleteTexture(Le.__webglTexture),o.memory.textures--),n.remove(Me[pe])}n.remove(H)}let Y=0;function ee(){Y=0}function W(){return Y}function me(H){Y=H}function ue(){let H=Y;return H>=i.maxTextures&&gt("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,H}function V(H){let R=[];return R.push(H.wrapS),R.push(H.wrapT),R.push(H.wrapR||0),R.push(H.magFilter),R.push(H.minFilter),R.push(H.anisotropy),R.push(H.internalFormat),R.push(H.format),R.push(H.type),R.push(H.generateMipmaps),R.push(H.mipmapsAutoUpdate),R.push(H.premultiplyAlpha),R.push(H.flipY),R.push(H.unpackAlignment),R.push(H.colorSpace),R.join()}function ce(H,R){let $=n.get(H);if(H.isVideoTexture&&Rt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&$.__version!==H.version){let Me=H.image;if(Me===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{z($,H,R);return}}else H.isExternalTexture&&($.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,$.__webglTexture,s.TEXTURE0+R)}function Te(H,R){let $=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&$.__version!==H.version){z($,H,R);return}else H.isExternalTexture&&($.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,$.__webglTexture,s.TEXTURE0+R)}function Se(H,R){let $=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&$.__version!==H.version){z($,H,R);return}t.bindTexture(s.TEXTURE_3D,$.__webglTexture,s.TEXTURE0+R)}function Ee(H,R){let $=n.get(H);if(H.version>0&&$.__version!==H.version){F($,H,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture,s.TEXTURE0+R)}let ze={[Yn]:s.REPEAT,[Oi]:s.CLAMP_TO_EDGE,[Qa]:s.MIRRORED_REPEAT},_t={[Sn]:s.NEAREST,[Cd]:s.NEAREST_MIPMAP_NEAREST,[na]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[Al]:s.LINEAR_MIPMAP_NEAREST,[as]:s.LINEAR_MIPMAP_LINEAR},ye={[Hd]:s.NEVER,[Du]:s.ALWAYS,[Dd]:s.LESS,[Lu]:s.LEQUAL,[Nd]:s.EQUAL,[Hu]:s.GEQUAL,[Ud]:s.GREATER,[Od]:s.NOTEQUAL};function Ce(H,R){if(R.type===di&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===vn||R.magFilter===Al||R.magFilter===na||R.magFilter===as||R.minFilter===vn||R.minFilter===Al||R.minFilter===na||R.minFilter===as)&&gt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(H,s.TEXTURE_WRAP_S,ze[R.wrapS]),s.texParameteri(H,s.TEXTURE_WRAP_T,ze[R.wrapT]),(H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY)&&s.texParameteri(H,s.TEXTURE_WRAP_R,ze[R.wrapR]),s.texParameteri(H,s.TEXTURE_MAG_FILTER,_t[R.magFilter]),s.texParameteri(H,s.TEXTURE_MIN_FILTER,_t[R.minFilter]),R.compareFunction&&(s.texParameteri(H,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(H,s.TEXTURE_COMPARE_FUNC,ye[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Sn||R.minFilter!==na&&R.minFilter!==as||R.type===di&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");s.texParameterf(H,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ye(H,R){let $=!1;H.__webglInit===void 0&&(H.__webglInit=!0,R.addEventListener("dispose",A),C(R));let Me=R.source,pe=f.get(Me);pe===void 0&&(pe={},f.set(Me,pe));let Pe=V(R);if(Pe!==H.__cacheKey){pe[Pe]===void 0&&(pe[Pe]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,$=!0),pe[Pe].usedTimes++;let Le=pe[H.__cacheKey];Le!==void 0&&(pe[H.__cacheKey].usedTimes--,Le.usedTimes===0&&G(R)),H.__cacheKey=Pe,H.__webglTexture=pe[Pe].texture}return $}function ie(H,R,$){return Math.floor(Math.floor(H/$)/R)}function K(H,R,$,Me){let Pe=H.updateRanges;if(Pe.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,$,Me,R.data);else{Pe.sort((U,de)=>U.start-de.start);let Le=0;for(let U=1;U<Pe.length;U++){let de=Pe[Le],ae=Pe[U],He=de.start+de.count,Ae=ie(ae.start,R.width,4),Ie=ie(de.start,R.width,4);ae.start<=He+1&&Ae===Ie&&ie(ae.start+ae.count-1,R.width,4)===Ae?de.count=Math.max(de.count,ae.start+ae.count-de.start):(++Le,Pe[Le]=ae)}Pe.length=Le+1;let le=t.getParameter(s.UNPACK_ROW_LENGTH),oe=t.getParameter(s.UNPACK_SKIP_PIXELS),Re=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let U=0,de=Pe.length;U<de;U++){let ae=Pe[U],He=Math.floor(ae.start/4),Ae=Math.ceil(ae.count/4),Ie=He%R.width,tt=Math.floor(He/R.width),wt=Ae,we=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,tt),t.texSubImage2D(s.TEXTURE_2D,0,Ie,tt,wt,we,$,Me,R.data)}H.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,le),t.pixelStorei(s.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Re)}}function z(H,R,$){let Me=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Me=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Me=s.TEXTURE_3D);let pe=Ye(H,R),Pe=R.source;t.bindTexture(Me,H.__webglTexture,s.TEXTURE0+$);let Le=n.get(Pe);if(Pe.version!==Le.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+$),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let we=Ft.getPrimaries(Ft.workingColorSpace),it=R.colorSpace===On?null:Ft.getPrimaries(R.colorSpace),yt=R.colorSpace===On||we===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let oe=E(R.image,!1,i.maxTextureSize);oe=Ke(R,oe);let Re=r.convert(R.format,R.colorSpace),U=r.convert(R.type),de=S(R.internalFormat,Re,U,R.normalized,R.colorSpace,R.isVideoTexture);Ce(Me,R);let ae,He=R.mipmaps,Ae=R.isVideoTexture!==!0,Ie=Le.__version===void 0||pe===!0,tt=Pe.dataReady,wt=M(R,oe);if(R.isDepthTexture)de=x(R.format===ls,R.type),Ie&&(Ae?t.texStorage2D(s.TEXTURE_2D,1,de,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,de,oe.width,oe.height,0,Re,U,null));else if(R.isDataTexture)if(He.length>0){Ae&&Ie&&t.texStorage2D(s.TEXTURE_2D,wt,de,He[0].width,He[0].height);for(let we=0,it=He.length;we<it;we++)ae=He[we],Ae?tt&&t.texSubImage2D(s.TEXTURE_2D,we,0,0,ae.width,ae.height,Re,U,ae.data):t.texImage2D(s.TEXTURE_2D,we,de,ae.width,ae.height,0,Re,U,ae.data);R.generateMipmaps=!1}else Ae?(Ie&&t.texStorage2D(s.TEXTURE_2D,wt,de,oe.width,oe.height),tt&&K(R,oe,Re,U)):t.texImage2D(s.TEXTURE_2D,0,de,oe.width,oe.height,0,Re,U,oe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ae&&Ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,wt,de,He[0].width,He[0].height,oe.depth);for(let we=0,it=He.length;we<it;we++)if(ae=He[we],R.format!==Ri)if(Re!==null)if(Ae){if(tt)if(R.layerUpdates.size>0){let yt=Wu(ae.width,ae.height,R.format,R.type);for(let Ve of R.layerUpdates){let Nt=ae.data.subarray(Ve*yt/ae.data.BYTES_PER_ELEMENT,(Ve+1)*yt/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,Ve,ae.width,ae.height,1,Re,Nt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,0,ae.width,ae.height,oe.depth,Re,ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,we,de,ae.width,ae.height,oe.depth,0,ae.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?tt&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,0,ae.width,ae.height,oe.depth,Re,U,ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,we,de,ae.width,ae.height,oe.depth,0,Re,U,ae.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ae&&Ie&&t.texStorage2D(s.TEXTURE_2D,wt,de,He[0].width,He[0].height);for(let we=0,it=He.length;we<it;we++)ae=He[we],R.format!==Ri?Re!==null?Ae?tt&&t.compressedTexSubImage2D(s.TEXTURE_2D,we,0,0,ae.width,ae.height,Re,ae.data):t.compressedTexImage2D(s.TEXTURE_2D,we,de,ae.width,ae.height,0,ae.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?tt&&t.texSubImage2D(s.TEXTURE_2D,we,0,0,ae.width,ae.height,Re,U,ae.data):t.texImage2D(s.TEXTURE_2D,we,de,ae.width,ae.height,0,Re,U,ae.data)}else if(R.isDataArrayTexture)if(Ae){if(Ie&&t.texStorage3D(s.TEXTURE_2D_ARRAY,wt,de,oe.width,oe.height,oe.depth),tt)if(R.layerUpdates.size>0){let we=Wu(oe.width,oe.height,R.format,R.type);for(let it of R.layerUpdates){let yt=oe.data.subarray(it*we/oe.data.BYTES_PER_ELEMENT,(it+1)*we/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,oe.width,oe.height,1,Re,U,yt)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Re,U,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,de,oe.width,oe.height,oe.depth,0,Re,U,oe.data);else if(R.isData3DTexture)Ae?(Ie&&t.texStorage3D(s.TEXTURE_3D,wt,de,oe.width,oe.height,oe.depth),tt&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Re,U,oe.data)):t.texImage3D(s.TEXTURE_3D,0,de,oe.width,oe.height,oe.depth,0,Re,U,oe.data);else if(R.isFramebufferTexture){if(Ie)if(Ae)t.texStorage2D(s.TEXTURE_2D,wt,de,oe.width,oe.height);else{let we=oe.width,it=oe.height;for(let yt=0;yt<wt;yt++)t.texImage2D(s.TEXTURE_2D,yt,de,we,it,0,Re,U,null),we>>=1,it>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in s){let we=s.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),oe.parentNode!==we){we.appendChild(oe),d.add(R),we.onpaint=it=>{let yt=it.changedElements;for(let Ve of d)yt.includes(Ve.image)&&(Ve.needsUpdate=!0)},we.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,oe);else{let yt=s.RGBA,Ve=s.RGBA,Nt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,yt,Ve,Nt,oe)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(He.length>0){if(Ae&&Ie){let we=Qe(He[0]);t.texStorage2D(s.TEXTURE_2D,wt,de,we.width,we.height)}for(let we=0,it=He.length;we<it;we++)ae=He[we],Ae?tt&&t.texSubImage2D(s.TEXTURE_2D,we,0,0,Re,U,ae):t.texImage2D(s.TEXTURE_2D,we,de,Re,U,ae);R.generateMipmaps=!1}else if(Ae){if(Ie){let we=Qe(oe);t.texStorage2D(s.TEXTURE_2D,wt,de,we.width,we.height)}tt&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re,U,oe)}else t.texImage2D(s.TEXTURE_2D,0,de,Re,U,oe);y(R)&&R.mipmapsAutoUpdate===!0&&_(Me),Le.__version=Pe.version,R.onUpdate&&R.onUpdate(R)}H.__version=R.version}function F(H,R,$){if(R.image.length!==6)return;let Me=Ye(H,R),pe=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+$);let Pe=n.get(pe);if(pe.version!==Pe.__version||Me===!0){t.activeTexture(s.TEXTURE0+$);let Le=Ft.getPrimaries(Ft.workingColorSpace),le=R.colorSpace===On?null:Ft.getPrimaries(R.colorSpace),oe=R.colorSpace===On||Le===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Re=R.isCompressedTexture||R.image[0].isCompressedTexture,U=R.image[0]&&R.image[0].isDataTexture,de=[];for(let Ve=0;Ve<6;Ve++)!Re&&!U?de[Ve]=E(R.image[Ve],!0,i.maxCubemapSize):de[Ve]=U?R.image[Ve].image:R.image[Ve],de[Ve]=Ke(R,de[Ve]);let ae=de[0],He=r.convert(R.format,R.colorSpace),Ae=r.convert(R.type),Ie=S(R.internalFormat,He,Ae,R.normalized,R.colorSpace),tt=R.isVideoTexture!==!0,wt=Pe.__version===void 0||Me===!0,we=pe.dataReady,it=M(R,ae);Ce(s.TEXTURE_CUBE_MAP,R);let yt;if(R.isDepthTexture){if(Ie=x(R.format===ls,R.type),wt)if(tt)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ie,ae.width,ae.height);else for(let Ve=0;Ve<6;Ve++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ie,ae.width,ae.height,0,He,Ae,null)}else if(Re){tt&&wt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,it,Ie,ae.width,ae.height);for(let Ve=0;Ve<6;Ve++){yt=de[Ve].mipmaps;for(let Nt=0;Nt<yt.length;Nt++){let dn=yt[Nt];R.format!==Ri?He!==null?tt?we&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Nt,0,0,dn.width,dn.height,He,dn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Nt,Ie,dn.width,dn.height,0,dn.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Nt,0,0,dn.width,dn.height,He,Ae,dn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Nt,Ie,dn.width,dn.height,0,He,Ae,dn.data)}}}else{if(yt=R.mipmaps,tt&&wt){yt.length>0&&it++;let Ve=Qe(de[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,it,Ie,Ve.width,Ve.height)}for(let Ve=0;Ve<6;Ve++)if(U){tt?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,de[Ve].width,de[Ve].height,He,Ae,de[Ve].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ie,de[Ve].width,de[Ve].height,0,He,Ae,de[Ve].data);for(let Nt=0;Nt<yt.length;Nt++){let ri=yt[Nt].image[Ve].image;tt?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Nt+1,0,0,ri.width,ri.height,He,Ae,ri.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Nt+1,Ie,ri.width,ri.height,0,He,Ae,ri.data)}}else{tt?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,0,0,He,Ae,de[Ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0,Ie,He,Ae,de[Ve]);for(let Nt=0;Nt<yt.length;Nt++){let dn=yt[Nt];tt?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Nt+1,0,0,He,Ae,dn.image[Ve]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,Nt+1,Ie,He,Ae,dn.image[Ve])}}}y(R)&&R.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Pe.__version=pe.version,R.onUpdate&&R.onUpdate(R)}H.__version=R.version}function J(H,R,$,Me,pe,Pe){let Le=r.convert($.format,$.colorSpace),le=r.convert($.type),oe=S($.internalFormat,Le,le,$.normalized,$.colorSpace),Re=n.get(R),U=n.get($);if(U.__renderTarget=R,!Re.__hasExternalTextures){let de=Math.max(1,R.width>>Pe),ae=Math.max(1,R.height>>Pe);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,Pe,oe,de,ae,R.depth,0,Le,le,null):t.texImage2D(pe,Pe,oe,de,ae,0,Le,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,H),_e(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,pe,U.__webglTexture,0,pt(R)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Me,pe,U.__webglTexture,Pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(H,R,$){if(s.bindRenderbuffer(s.RENDERBUFFER,H),R.depthBuffer){let Me=R.depthTexture,pe=Me&&Me.isDepthTexture?Me.type:null,Pe=x(R.stencilBuffer,pe),Le=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_e(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt(R),Pe,R.width,R.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt(R),Pe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Pe,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,H)}else{let Me=R.textures;for(let pe=0;pe<Me.length;pe++){let Pe=Me[pe],Le=r.convert(Pe.format,Pe.colorSpace),le=r.convert(Pe.type),oe=S(Pe.internalFormat,Le,le,Pe.normalized,Pe.colorSpace);_e(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pt(R),oe,R.width,R.height):$?s.renderbufferStorageMultisample(s.RENDERBUFFER,pt(R),oe,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,oe,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(H,R,$){let Me=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,H),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(R.depthTexture);pe.__renderTarget=R;let Pe=Me?R.depthTexture.image[0]:R.depthTexture.image;(!pe.__webglTexture||Pe.width!==R.width||Pe.height!==R.height)&&(Pe.width=R.width,Pe.height=R.height,R.depthTexture.needsUpdate=!0),Me?Ee(R.depthTexture,0):ce(R.depthTexture,0);let Le=pe.__webglTexture,le=pt(R),oe=Me?s.TEXTURE_CUBE_MAP_POSITIVE_X+$:s.TEXTURE_2D,Re=R.depthTexture.format===ls?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===is)_e(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,oe,Le,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Re,oe,Le,0);else if(R.depthTexture.format===ls)_e(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Re,oe,Le,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Re,oe,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(H){let R=n.get(H),$=H.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==H.depthTexture){let Me=H.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Me){let pe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Me.removeEventListener("dispose",pe)};Me.addEventListener("dispose",pe),R.__depthDisposeCallback=pe}R.__boundDepthTexture=Me}if(H.depthTexture&&!R.__autoAllocateDepthBuffer)if($)for(let Me=0;Me<6;Me++)ve(R.__webglFramebuffer[Me],H,Me);else H.texture.mipmaps.length>0?ve(R.__webglFramebuffer[0],H,0):ve(R.__webglFramebuffer,H,0);else if($){R.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[Me]),R.__webglDepthbuffer[Me]===void 0)R.__webglDepthbuffer[Me]=s.createRenderbuffer(),ge(R.__webglDepthbuffer[Me],H,!1);else{let pe=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=R.__webglDepthbuffer[Me];s.bindRenderbuffer(s.RENDERBUFFER,Pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Pe)}}else if(H.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),ge(R.__webglDepthbuffer,H,!1);else{let pe=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Pe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(H,R,$){let Me=n.get(H);R!==void 0&&J(Me.__webglFramebuffer,H,H.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),$!==void 0&&Ne(H)}function ke(H){let R=H.texture,$=n.get(H),Me=n.get(R);H.addEventListener("dispose",I),C(H);let pe=H.textures,Pe=H.isWebGLCubeRenderTarget===!0,Le=pe.length>1;if(Le||(Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture()),Me.__version=R.version,o.memory.textures++),Pe){$.__webglFramebuffer=[];for(let le=0;le<6;le++)if(R.mipmaps.length>0){$.__webglFramebuffer[le]=[];for(let oe=0;oe<R.mipmaps.length;oe++)$.__webglFramebuffer[le][oe]=s.createFramebuffer()}else $.__webglFramebuffer[le]=s.createFramebuffer()}else{if(R.mipmaps.length>0){$.__webglFramebuffer=[];for(let le=0;le<R.mipmaps.length;le++)$.__webglFramebuffer[le]=s.createFramebuffer()}else $.__webglFramebuffer=s.createFramebuffer();if(Le)for(let le=0,oe=pe.length;le<oe;le++){let Re=n.get(pe[le]);Re.__webglTexture===void 0&&(Re.__webglTexture=s.createTexture(),o.memory.textures++)}if(H.samples>0&&_e(H)===!1){$.__webglMultisampledFramebuffer=s.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let le=0;le<pe.length;le++){let oe=pe[le];$.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,$.__webglColorRenderbuffer[le]);let Re=r.convert(oe.format,oe.colorSpace),U=r.convert(oe.type),de=S(oe.internalFormat,Re,U,oe.normalized,oe.colorSpace,H.isXRRenderTarget===!0),ae=pt(H);s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,de,H.width,H.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,$.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),H.depthBuffer&&($.__webglDepthRenderbuffer=s.createRenderbuffer(),ge($.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(s.TEXTURE_CUBE_MAP,Me.__webglTexture),Ce(s.TEXTURE_CUBE_MAP,R);for(let le=0;le<6;le++)if(R.mipmaps.length>0)for(let oe=0;oe<R.mipmaps.length;oe++)J($.__webglFramebuffer[le][oe],H,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,oe);else J($.__webglFramebuffer[le],H,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);y(R)?_(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let le=0,oe=pe.length;le<oe;le++){let Re=pe[le],U=n.get(Re),de=s.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(de=H.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,U.__webglTexture),Ce(de,Re),J($.__webglFramebuffer,H,Re,s.COLOR_ATTACHMENT0+le,de,0),y(Re)&&_(de)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(le=H.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,Me.__webglTexture),Ce(le,R),R.mipmaps.length>0)for(let oe=0;oe<R.mipmaps.length;oe++)J($.__webglFramebuffer[oe],H,R,s.COLOR_ATTACHMENT0,le,oe);else J($.__webglFramebuffer,H,R,s.COLOR_ATTACHMENT0,le,0);y(R)?_(le):R.mipmaps.length>0&&s.texParameteri(le,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}H.depthBuffer&&Ne(H)}function D(H){let R=H.textures;for(let $=0,Me=R.length;$<Me;$++){let pe=R[$];if(y(pe)&&pe.mipmapsAutoUpdate===!0){let Pe=b(H),Le=n.get(pe).__webglTexture;t.bindTexture(Pe,Le),_(Pe),t.unbindTexture()}}}let ot=[];function Ze(H){if(H.samples>0){if(_e(H)===!1){let R=H.textures,$=H.width,Me=H.height,pe=s.COLOR_BUFFER_BIT,Pe=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(H),le=R.length>1;if(le)for(let Re=0;Re<R.length;Re++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Re=0;Re<R.length;Re++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let U=n.get(R[Re]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,$,Me,0,0,$,Me,pe,s.NEAREST),l===!0&&(ot.length=0,ot.push(s.COLOR_ATTACHMENT0+Re),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&ot.push(Pe),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let Re=0;Re<R.length;Re++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let U=n.get(R[Re]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,U,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){let R=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function pt(H){return Math.min(i.maxSamples,H.samples)}function _e(H){let R=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Rt(H){let R=o.render.frame;u.get(H)!==R&&(u.set(H,R),H.update())}function Ke(H,R){let $=H.colorSpace,Me=H.format,pe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||$!==bo&&$!==On&&(Ft.getTransfer($)===Xt?(Me!==Ri||pe!==Zn)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):vt("WebGLTextures: Unsupported texture color space:",$)),R}function Qe(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=ee,this.getTextureUnits=W,this.setTextureUnits=me,this.setTexture2D=ce,this.setTexture2DArray=Te,this.setTexture3D=Se,this.setTextureCube=Ee,this.rebindTextures=Be,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=J,this.useMultisampledRTT=_e,this.dispose=B}function bE(s,e){function t(n,i=On){let r,o=Ft.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===Pl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Au)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ru)return s.BYTE;if(n===wu)return s.SHORT;if(n===Xr)return s.UNSIGNED_SHORT;if(n===Cl)return s.INT;if(n===bi)return s.UNSIGNED_INT;if(n===di)return s.FLOAT;if(n===Ti)return s.HALF_FLOAT;if(n===Pu)return s.ALPHA;if(n===Iu)return s.RGB;if(n===Ri)return s.RGBA;if(n===is)return s.DEPTH_COMPONENT;if(n===ls)return s.DEPTH_STENCIL;if(n===Ll)return s.RED;if(n===Hl)return s.RED_INTEGER;if(n===Is)return s.RG;if(n===Dl)return s.RG_INTEGER;if(n===Nl)return s.RGBA_INTEGER;if(n===ia||n===sa||n===ra||n===oa)if(o===Xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Ol||n===Fl||n===Bl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Gl||n===zl||n===Vl||n===Wl||n===aa||n===Xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Gl)return o===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Vl)return r.COMPRESSED_R11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return r.COMPRESSED_RG11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ql)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ec)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oc||n===ac||n===lc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oc)return o===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===uc||n===la||n===hc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var TE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RE=`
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

}`,sh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new No(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:TE,fragmentShader:RE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rh=class extends Bi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new sh,m={},E=t.getContextAttributes(),y=null,_=null,b=[],S=[],x=new be,M=null,C=null,T=new Nn;T.viewport=new cn;let A=new Nn;A.viewport=new cn;let I=[T,A],O=new Sl,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ce=b[V];return ce===void 0&&(ce=new Or,b[V]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(V){let ce=b[V];return ce===void 0&&(ce=new Or,b[V]=ce),ce.getGripSpace()},this.getHand=function(V){let ce=b[V];return ce===void 0&&(ce=new Or,b[V]=ce),ce.getHandSpace()};function q(V){let ce=S.indexOf(V.inputSource);if(ce===-1)return;let Te=b[ce];Te!==void 0&&(Te.update(V.inputSource,V.frame,c||o),Te.dispatchEvent({type:V.type,data:V.inputSource}))}function G(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",re);for(let V=0;V<b.length;V++){let ce=S[V];ce!==null&&(S[V]=null,b[V].disconnect(ce))}L=null,B=null,p.reset();for(let V in m)delete m[V];if(e.setRenderTarget(y),f=null,h=null,d=null,i=null,_=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),C!==null){let V=C.camera;V.fov=C.fov,V.zoom=C.zoom,V.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",G),i.addEventListener("inputsourceschange",re),E.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Se=null,Ee=null;E.depth&&(Ee=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=E.stencil?ls:is,Se=E.stencil?nr:bi);let ze={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ze),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Un(h.textureWidth,h.textureHeight,{format:Ri,type:Zn,depthTexture:new rs(h.textureWidth,h.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Te={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Un(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ue.setContext(i),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(V){for(let ce=0;ce<V.removed.length;ce++){let Te=V.removed[ce],Se=S.indexOf(Te);Se>=0&&(S[Se]=null,b[Se].disconnect(Te))}for(let ce=0;ce<V.added.length;ce++){let Te=V.added[ce],Se=S.indexOf(Te);if(Se===-1){for(let ze=0;ze<b.length;ze++)if(ze>=S.length){S.push(Te),Se=ze;break}else if(S[ze]===null){S[ze]=Te,Se=ze;break}if(Se===-1)break}let Ee=b[Se];Ee&&Ee.connect(Te)}}function Y(V,ce){ce===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ce.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let ce=V.near,Te=V.far;p.texture!==null&&(p.depthNear>0&&(ce=p.depthNear),p.depthFar>0&&(Te=p.depthFar)),O.near=A.near=T.near=ce,O.far=A.far=T.far=Te,(L!==O.near||B!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,B=O.far),O.layers.mask=V.layers.mask|6,T.layers.mask=O.layers.mask&-5,A.layers.mask=O.layers.mask&-3;let Se=V.parent,Ee=O.cameras;Y(O,Se);for(let ze=0;ze<Ee.length;ze++)Y(Ee[ze],Se);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&V.isPerspectiveCamera&&(C={camera:V,fov:V.fov,zoom:V.zoom}),ee(V,O,Se)};function ee(V,ce,Te){Te===null?V.matrix.copy(ce.matrixWorld):(V.matrix.copy(Te.matrixWorld),V.matrix.invert(),V.matrix.multiply(ce.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ce.projectionMatrix),V.projectionMatrixInverse.copy(ce.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Nr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(V){l=V,h!==null&&(h.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(V){return m[V]};let W=null;function me(V,ce){if(u=ce.getViewerPose(c||o),g=ce,u!==null){let Te=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Se=!1;Te.length!==O.cameras.length&&(O.cameras.length=0,Se=!0);for(let ye=0;ye<Te.length;ye++){let Ce=Te[ye],Ye=null;if(f!==null)Ye=f.getViewport(Ce);else{let K=d.getViewSubImage(h,Ce);Ye=K.viewport,ye===0&&(e.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(_))}let ie=I[ye];ie===void 0&&(ie=new Nn,ie.layers.enable(ye),ie.viewport=new cn,I[ye]=ie),ie.matrix.fromArray(Ce.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ce.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),ye===0&&(O.matrix.copy(ie.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Se===!0&&O.cameras.push(ie)}let Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let ye=d.getDepthInformation(Te[0]);ye&&ye.isValid&&ye.texture&&p.init(ye,i.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let ye=0;ye<Te.length;ye++){let Ce=Te[ye].camera;if(Ce){let Ye=m[Ce];Ye||(Ye=new No,m[Ce]=Ye);let ie=d.getCameraImage(Ce);Ye.sourceTexture=ie}}}}for(let Te=0;Te<b.length;Te++){let Se=S[Te],Ee=b[Te];Se!==null&&Ee!==void 0&&Ee.update(Se,ce,c||o)}W&&W(V,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),g=null}let ue=new yf;ue.setAnimationLoop(me),this.setAnimationLoop=function(V){W=V},this.dispose=function(){}}},wE=new Wt,If=new Tt;If.set(-1,0,0,0,1,0,0,0,1);function AE(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Gu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,E,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,E,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===An&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===An&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=e.get(m),y=E.envMap,_=E.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(wE.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(If),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,E,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,E){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===An&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let E=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function CE(s,e,t,n){let i={},r={};function o(E,y){let _=y.program;n.uniformBlockBinding(E,_,i[E.id])}function a(E,y){let _=i[E.id];_===void 0&&(g(E),_=l(E),i[E.id]=_,E.addEventListener("dispose",p));let b=y.program;n.updateUBOMapping(E,b);let S=e.render.frame;r[E.id]!==S&&(c(E),r[E.id]=S)}function l(E){let y=s.createBuffer(),_=E.__size,b=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,b),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(E){let y=i[E.id],_=E.uniforms,b=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,x=_.length;S<x;S++){let M=_[S];if(Array.isArray(M))for(let C=0,T=M.length;C<T;C++)u(M[C],S,C,b);else u(M,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(E,y,_,b){if(h(E,y,_,b)===!0){let S=E.__offset,x=E.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let T=x[C],A=v(T,!0);d(T,E.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,E.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,E.__data)}}function d(E,y,_){typeof E=="number"||typeof E=="boolean"?y[_]=E:E.isMatrix3?(y[_]=E.elements[0],y[_+1]=E.elements[1],y[_+2]=E.elements[2],y[_+3]=0,y[_+4]=E.elements[3],y[_+5]=E.elements[4],y[_+6]=E.elements[5],y[_+7]=0,y[_+8]=E.elements[6],y[_+9]=E.elements[7],y[_+10]=E.elements[8],y[_+11]=0):ArrayBuffer.isView(E)?y.set(E.subarray(0,y.length-_),_):E.toArray(y,_)}function h(E,y,_,b){let S=E.value,x=y+"_"+_;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let M=b[x],C=!1;for(let T=0;T<S.length;T++)f(S[T],M,T)===!0&&(C=!0);return C}return f(S,b,x)}function f(E,y,_){if(y[_]===void 0)return typeof E=="number"||typeof E=="boolean"?y[_]=E:ArrayBuffer.isView(E)?y[_]=E.slice():y[_]=E.clone(),!0;{let b=y[_];if(typeof E=="number"||typeof E=="boolean"){if(b!==E)return y[_]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(b.equals(E)===!1)return b.copy(E),!0}}return!1}function g(E){let y=E.uniforms,_=0,b=16;for(let x=0,M=y.length;x<M;x++){let C=Array.isArray(y[x])?y[x]:[y[x]];for(let T=0,A=C.length;T<A;T++){let I=C[T],O=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(y[x])||Array.isArray(I.value),B=_;for(let G=0,re=O.length;G<re;G++){let Y=O[G],ee=v(Y,L),W=_%b,me=W%ee.boundary,ue=W+me;_+=me,ue!==0&&b-ue<ee.storage&&(_+=b-ue),G===0&&(B=_),_+=ee.storage}let q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new q((_-B)/Float32Array.BYTES_PER_ELEMENT),I.__offset=B}}let S=_%b;return S>0&&(_+=b-S),E.__size=_,E.__cache={},this}function v(E,y){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=16,_.storage=48):E.isMatrix4?(_.boundary=16,_.storage=64):E.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(_.boundary=16,_.storage=E.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",E),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(E){let y=E.target;y.removeEventListener("dispose",p),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let E in i)s.deleteBuffer(i[E]);i={},r={}}return{bind:o,update:a,dispose:m}}var PE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function IE(){return Vi===null&&(Vi=new Io(PE,16,16,Is,Ti),Vi.name="DFG_LUT",Vi.minFilter=vn,Vi.magFilter=vn,Vi.wrapS=Oi,Vi.wrapT=Oi,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var pc=class{constructor(e={}){let{canvas:t=Bd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Zn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,p=new Set([Nl,Dl,Hl]),m=new Set([Zn,bi,Xr,nr,Pl,Il]),E=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,S=null,x=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,I=null,O=null,L=null,B=null;this._outputColorSpace=Gt;let q=0,G=0,re=null,Y=-1,ee=null,W=new cn,me=new cn,ue=null,V=new De(0),ce=0,Te=t.width,Se=t.height,Ee=1,ze=null,_t=null,ye=new cn(0,0,Te,Se),Ce=new cn(0,0,Te,Se),Ye=!1,ie=new Ts,K=new sl,z=!1,F=!1,J=new Wt,ge=new P,ve=new cn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function ke(){return re===null?Ee:1}let D=n;function ot(w,k){return t.getContext(w,k)}let Ze,pt,_e,Rt,Ke,Qe,H,R,$,Me,pe,Pe,Le,le,oe,Re,U,de,ae,He,Ae,Ie,tt;try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",yt,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),D===null){let k="webgl2";if(D=ot(k,w),D===null)throw ot(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}wt()}catch(w){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),vt("WebGLRenderer: "+w.message),w}function wt(){Ze=new zx(D),Ze.init(),Ae=new bE(D,Ze),pt=new Ix(D,Ze,e,Ae),_e=new ME(D,Ze),pt.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),O=D.createFramebuffer(),L=D.createFramebuffer(),B=D.createFramebuffer(),Rt=new Xx(D),Ke=new lE,Qe=new SE(D,Ze,_e,Ke,pt,Ae,Rt),H=new Gx(T),R=new Y0(D),Ie=new Cx(D,R),$=new Vx(D,R,Rt,Ie),Me=new Yx(D,$,R,Ie,Rt),de=new qx(D,pt,Qe),oe=new Lx(Ke),pe=new aE(T,H,Ze,pt,Ie,oe),Pe=new AE(T,Ke),Le=new uE,le=new gE(Ze),U=new Ax(T,H,_e,Me,g,l),Re=new yE(T,Me,pt),tt=new CE(D,Rt,pt,_e),ae=new Px(D,Ze,Rt),He=new Wx(D,Ze,Rt),Rt.programs=pe.programs,T.capabilities=pt,T.extensions=Ze,T.properties=Ke,T.renderLists=Le,T.shadowMap=Re,T.state=_e,T.info=Rt}v!==Zn&&(C=new Jx(v,t.width,t.height,a,i,r));let we=new rh(T,D);this.xr=we,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let w=Ze.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ze.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(w){w!==void 0&&(Ee=w,this.setSize(Te,Se,!1))},this.getSize=function(w){return w.set(Te,Se)},this.setSize=function(w,k,se=!0){if(we.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=w,Se=k,t.width=Math.floor(w*Ee),t.height=Math.floor(k*Ee),se===!0&&(t.style.width=w+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(Te*Ee,Se*Ee).floor()},this.setDrawingBufferSize=function(w,k,se){Te=w,Se=k,Ee=se,t.width=Math.floor(w*se),t.height=Math.floor(k*se),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(v===Zn){vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(W)},this.getViewport=function(w){return w.copy(ye)},this.setViewport=function(w,k,se,j){w.isVector4?ye.set(w.x,w.y,w.z,w.w):ye.set(w,k,se,j),_e.viewport(W.copy(ye).multiplyScalar(ke()).round())},this.getScissor=function(w){return w.copy(Ce)},this.setScissor=function(w,k,se,j){w.isVector4?Ce.set(w.x,w.y,w.z,w.w):Ce.set(w,k,se,j),_e.scissor(me.copy(Ce).multiplyScalar(ke()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(w){_e.setScissorTest(Ye=w)},this.setOpaqueSort=function(w){ze=w},this.setTransparentSort=function(w){_t=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,se=!0){let j=0;if(w){let Q=!1;if(re!==null){let Ue=re.texture.format;Q=p.has(Ue)}if(Q){let Ue=re.texture.type,$e=m.has(Ue),Oe=U.getClearColor(),qe=U.getClearAlpha(),et=Oe.r,mt=Oe.g,N=Oe.b;$e?(E[0]=et,E[1]=mt,E[2]=N,E[3]=qe,D.clearBufferuiv(D.COLOR,0,E)):(y[0]=et,y[1]=mt,y[2]=N,y[3]=qe,D.clearBufferiv(D.COLOR,0,y))}else j|=D.COLOR_BUFFER_BIT}k&&(j|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),U.dispose(),Le.dispose(),le.dispose(),Qe.dispose(),Ke.dispose(),H.dispose(),Me.dispose(),$.dispose(),Ie.dispose(),tt.dispose(),pe.dispose(),we.dispose(),we.removeEventListener("sessionstart",hs),we.removeEventListener("sessionend",Bs),gi.stop()};function it(w){w.preventDefault(),Uu("WebGLRenderer: Context Lost."),A=!0}function yt(){Uu("WebGLRenderer: Context Restored."),A=!1;let w=Rt.autoReset,k=Re.enabled,se=Re.autoUpdate,j=Re.needsUpdate,Q=Re.type;wt(),Rt.autoReset=w,Re.enabled=k,Re.autoUpdate=se,Re.needsUpdate=j,Re.type=Q}function Ve(w){vt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Nt(w){let k=w.target;k.removeEventListener("dispose",Nt),dn(k)}function dn(w){ri(w),Ke.remove(w)}function ri(w){let k=Ke.get(w).programs;k!==void 0&&(k.forEach(function(se){pe.releaseProgram(se)}),w.isShaderMaterial&&pe.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,se,j,Q,Ue){k===null&&(k=Ne);let $e=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Oe=ps(w,k,se,j,Q);_e.setMaterial(j,$e);let qe=se.index,et=1;if(j.wireframe===!0){if(qe=$.getWireframeAttribute(se),qe===void 0)return;et=2}let mt=se.drawRange,N=se.attributes.position,ne=mt.start*et,fe=(mt.start+mt.count)*et;Ue!==null&&(ne=Math.max(ne,Ue.start*et),fe=Math.min(fe,(Ue.start+Ue.count)*et)),qe!==null?(ne=Math.max(ne,0),fe=Math.min(fe,qe.count)):N!=null&&(ne=Math.max(ne,0),fe=Math.min(fe,N.count));let Ge=fe-ne;if(Ge<0||Ge===1/0)return;Ie.setup(Q,j,Oe,se,qe);let Xe,je=ae;if(qe!==null&&(Xe=R.get(qe),je=He,je.setIndex(Xe)),Q.isMesh)j.wireframe===!0?(_e.setLineWidth(j.wireframeLinewidth*ke()),je.setMode(D.LINES)):je.setMode(D.TRIANGLES);else if(Q.isLine){let rt=j.linewidth;rt===void 0&&(rt=1),_e.setLineWidth(rt*ke()),Q.isLineSegments?je.setMode(D.LINES):Q.isLineLoop?je.setMode(D.LINE_LOOP):je.setMode(D.LINE_STRIP)}else Q.isPoints?je.setMode(D.POINTS):Q.isSprite&&je.setMode(D.TRIANGLES);if(Q.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))je.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let rt=Q._multiDrawStarts,xe=Q._multiDrawCounts,Mt=Q._multiDrawCount,nt=qe?R.get(qe).bytesPerElement:1,st=Ke.get(j).currentProgram.getUniforms();for(let St=0;St<Mt;St++)st.setValue(D,"_gl_DrawID",St),je.render(rt[St]/nt,xe[St])}else if(Q.isInstancedMesh)je.renderInstances(ne,Ge,Q.count);else if(se.isInstancedBufferGeometry){let rt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,xe=Math.min(se.instanceCount,rt);je.renderInstances(ne,Ge,xe)}else je.render(ne,Ge)};function Ji(w,k,se,j){I!==null&&w.isNodeMaterial&&I.setObject(j,w),z===!0&&oe.setState(w,se,!1),w.transparent===!0&&w.side===Et&&w.forceSinglePass===!1?(w.side=An,w.needsUpdate=!0,Hi(w,k,j),w.side=Ps,w.needsUpdate=!0,Hi(w,k,j),w.side=Et):Hi(w,k,j)}this.compile=function(w,k,se=null){se===null&&(se=w),I!==null&&I.renderStart(w,k,se),S=le.get(se),S.init(k),M.push(S),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),w!==se&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),F=this.localClippingEnabled,z=oe.init(this.clippingPlanes,F),z===!0&&oe.setGlobalState(this.clippingPlanes,k),I!==null&&Re.render(S.state.shadowsArray,se,k);let j=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ue=Q.material;if(Ue)if(Array.isArray(Ue))for(let $e=0;$e<Ue.length;$e++){let Oe=Ue[$e];Ji(Oe,se,k,Q),j.add(Oe)}else Ji(Ue,se,k,Q),j.add(Ue)}),S=M.pop(),I!==null&&I.renderEnd(),j},this.compileAsync=function(w,k,se=null){let j=this.compile(w,k,se);return new Promise(Q=>{function Ue(){if(j.forEach(function($e){let qe=Ke.get($e).currentProgram;(qe===void 0||qe.isReady())&&j.delete($e)}),j.size===0){Q(w);return}setTimeout(Ue,10)}Ze.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Ci=null;function Fs(w){Ci&&Ci(w)}function hs(){gi.stop()}function Bs(){gi.start()}let gi=new yf;gi.setAnimationLoop(Fs),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(w){Ci=w,we.setAnimationLoop(w),w===null?gi.stop():gi.start()},we.addEventListener("sessionstart",hs),we.addEventListener("sessionend",Bs),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(w,k);let se=we.enabled===!0&&we.isPresenting===!0,j=C!==null&&(re===null||se)&&C.begin(T,re);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(k),k=we.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,k,re),S=le.get(w,M.length),S.init(k),S.state.textureUnits=Qe.getTextureUnits(),M.push(S),J.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?K.setFromArrayCamera(k):ie.setFromProjectionMatrix(J,ci,k.reversedDepth),F=this.localClippingEnabled,z=oe.init(this.clippingPlanes,F),b=Le.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let $e=T.xr.getDepthSensingMesh();$e!==null&&ds($e,k,-1/0,T.sortObjects)}ds(w,k,0,T.sortObjects),b.finish(),I!==null&&I.updateLights(S.state.lightsArray),T.sortObjects===!0&&b.sort(ze,_t),Be=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Be&&U.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),z===!0&&oe.beginShadows();let Q=S.state.shadowsArray;if(Re.render(Q,w,k),z===!0&&oe.endShadows(),(j&&C.hasRenderPass())===!1){let $e=b.opaque,Oe=b.transmissive;if(S.setupLights(),k.isArrayCamera){let qe=k.cameras;if(Oe.length>0)for(let et=0,mt=qe.length;et<mt;et++){let N=qe[et];Ki($e,Oe,w,N)}Be&&U.render(w);for(let et=0,mt=qe.length;et<mt;et++){let N=qe[et];fs(b,w,N,N.viewport)}}else Oe.length>0&&Ki($e,Oe,w,k),Be&&U.render(w),fs(b,w,k)}re!==null&&G===0&&(Qe.updateMultisampleRenderTarget(re),Qe.updateRenderTargetMipmap(re)),j&&C.end(T),w.isScene===!0&&w.onAfterRender(T,w,k),Ie.resetDefaultState(),Y=-1,ee=null,M.pop(),M.length>0?(S=M[M.length-1],Qe.setTextureUnits(S.state.textureUnits),z===!0&&oe.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,I!==null&&I.renderEnd()};function ds(w,k,se,j){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)se=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let $e=k.isArrayCamera?K:ie;if(!w.frustumCulled||w.intersectsFrustum($e)){j&&ve.setFromMatrixPosition(w.matrixWorld).applyMatrix4(J);let Oe=Me.update(w),qe=w.material;qe.visible&&b.push(w,Oe,qe,se,ve.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let $e=k.isArrayCamera?K:ie;if(!w.frustumCulled||w.intersectsFrustum($e)){let Oe=Me.update(w),qe=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ve.copy(w.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),ve.copy(Oe.boundingSphere.center)),ve.applyMatrix4(w.matrixWorld).applyMatrix4(J)),Array.isArray(qe)){let et=Oe.groups;for(let mt=0,N=et.length;mt<N;mt++){let ne=et[mt],fe=qe[ne.materialIndex];fe&&fe.visible&&b.push(w,Oe,fe,se,ve.z,ne,k)}}else qe.visible&&b.push(w,Oe,qe,se,ve.z,null,k)}}}let Ue=w.children;for(let $e=0,Oe=Ue.length;$e<Oe;$e++)ds(Ue[$e],k,se,j)}function fs(w,k,se,j){let{opaque:Q,transmissive:Ue,transparent:$e}=w;S.setupLightsView(se),z===!0&&oe.setGlobalState(T.clippingPlanes,se),j&&_e.viewport(W.copy(j)),Q.length>0&&Pi(Q,k,se),Ue.length>0&&Pi(Ue,k,se),$e.length>0&&Pi($e,k,se),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Ki(w,k,se,j){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let ne=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new Un(1,1,{generateMipmaps:!0,type:ne?Ti:Zn,minFilter:as,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let Ue=S.state.transmissionRenderTarget[j.id],$e=j.viewport||W;Ue.setSize($e.z*T.transmissionResolutionScale,$e.w*T.transmissionResolutionScale);let Oe=T.getRenderTarget(),qe=T.getActiveCubeFace(),et=T.getActiveMipmapLevel();T.setRenderTarget(Ue),T.getClearColor(V),ce=T.getClearAlpha(),ce<1&&T.setClearColor(16777215,.5),T.clear(),Be&&U.render(se);let mt=T.toneMapping;T.toneMapping=zi;let N=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),z===!0&&oe.setGlobalState(T.clippingPlanes,j),Pi(w,se,j),Qe.updateMultisampleRenderTarget(Ue),Qe.updateRenderTargetMipmap(Ue),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let fe=0,Ge=k.length;fe<Ge;fe++){let Xe=k[fe],{object:je,geometry:rt,material:xe,group:Mt}=Xe;if(xe.side===Et&&je.layers.test(j.layers)){let nt=xe.side;xe.side=An,xe.needsUpdate=!0,Ii(je,se,j,rt,xe,Mt),xe.side=nt,xe.needsUpdate=!0,ne=!0}}ne===!0&&(Qe.updateMultisampleRenderTarget(Ue),Qe.updateRenderTargetMipmap(Ue))}T.setRenderTarget(Oe,qe,et),T.setClearColor(V,ce),N!==void 0&&(j.viewport=N),T.toneMapping=mt}function Pi(w,k,se){let j=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,Ue=w.length;Q<Ue;Q++){let $e=w[Q],{object:Oe,geometry:qe,group:et}=$e,mt=$e.material;mt.allowOverride===!0&&j!==null&&(mt=j),Oe.layers.test(se.layers)&&Ii(Oe,k,se,qe,mt,et)}}function Ii(w,k,se,j,Q,Ue){I!==null&&Q.isNodeMaterial&&I.setObject(w,Q),w.onBeforeRender(T,k,se,j,Q,Ue),w.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(T,k,se,j,w,Ue),Q.transparent===!0&&Q.side===Et&&Q.forceSinglePass===!1?(Q.side=An,Q.needsUpdate=!0,T.renderBufferDirect(se,k,j,Q,w,Ue),Q.side=Ps,Q.needsUpdate=!0,T.renderBufferDirect(se,k,j,Q,w,Ue),Q.side=Et):T.renderBufferDirect(se,k,j,Q,w,Ue),w.onAfterRender(T,k,se,j,Q,Ue)}function Li(w){let k=0;for(let se of w)se.texture!==null&&k++;return k}function Hi(w,k,se){k.isScene!==!0&&(k=Ne);let j=Ke.get(w),Q=S.state.lights,Ue=S.state.shadowsArray,$e=Q.state.version,Oe=pe.getParameters(w,Q.state,Ue,k,se,S.state.lightProbeGridArray),qe=pe.getProgramCacheKey(Oe),et=j.programs;j.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,j.fog=k.fog;let mt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;j.envMap=H.get(w.envMap||j.environment,mt),j.envMapRotation=j.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,et===void 0&&(w.addEventListener("dispose",Nt),et=new Map,j.programs=et,j.programVariants=new Map);let N=et.get(qe);if(N!==void 0){if(j.currentProgram===N&&j.lightsStateVersion===$e)return Gs(w,Oe),N}else Oe.uniforms=pe.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,se,Oe),w.onBeforeCompile(Oe,T),N=pe.acquireProgram(Oe,qe),et.set(qe,N),j.uniforms=Oe.uniforms;let ne=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ne.clippingPlanes=oe.uniform),Gs(w,Oe),j.needsLights=zs(w),j.lightsStateVersion=$e,j.needsLights&&(ne.ambientLightColor.value=Q.state.ambient,ne.lightProbe.value=Q.state.probe,ne.sunLights.value=Q.state.sun,ne.sunLightShadows.value=Q.state.sunShadow,ne.directionalLights.value=Q.state.directional,ne.directionalLightShadows.value=Q.state.directionalShadow,ne.spotLights.value=Q.state.spot,ne.spotLightShadows.value=Q.state.spotShadow,ne.rectAreaLights.value=Q.state.rectArea,ne.ltc_1.value=Q.state.rectAreaLTC1,ne.ltc_2.value=Q.state.rectAreaLTC2,ne.pointLights.value=Q.state.point,ne.pointLightShadows.value=Q.state.pointShadow,ne.hemisphereLights.value=Q.state.hemi,ne.sunShadowMatrix.value=Q.state.sunShadowMatrix,ne.sunShadowCascade.value=Q.state.sunShadowCascade,ne.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,ne.spotLightMatrix.value=Q.state.spotLightMatrix,ne.spotLightMap.value=Q.state.spotLightMap,ne.pointShadowMatrix.value=Q.state.pointShadowMatrix),j.numLightProbeGrids=Li(S.state.lightProbeGridArray),j.currentProgram=N,j.uniformsList=null,N}function mr(w,k,se,j,Q){let Ue=Ke.get(w),$e=Ue.currentProgram.id+","+j+","+Q,Oe=Ue.programVariants.get($e);return Oe===void 0?(Oe=Hi(w,k,se),Ue.programVariants.set($e,Oe)):(Ue.currentProgram=Oe,Ue.uniformsList=null,Ue.outputColorSpace=j,Ue.toneMapping=Q),Oe}function ks(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=qr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Gs(w,k){let se=Ke.get(w);se.outputColorSpace=k.outputColorSpace,se.batching=k.batching,se.batchingColor=k.batchingColor,se.instancing=k.instancing,se.instancingColor=k.instancingColor,se.instancingMorph=k.instancingMorph,se.skinning=k.skinning,se.morphTargets=k.morphTargets,se.morphNormals=k.morphNormals,se.morphColors=k.morphColors,se.morphTargetsCount=k.morphTargetsCount,se.numClippingPlanes=k.numClippingPlanes,se.numIntersection=k.numClipIntersection,se.vertexAlphas=k.vertexAlphas,se.vertexTangents=k.vertexTangents,se.toneMapping=k.toneMapping}function ps(w,k,se,j,Q){k.isScene!==!0&&(k=Ne),Qe.resetTextureUnits();let Ue=k.fog,$e=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?k.environment:null,Oe=re===null?T.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ft.workingColorSpace,qe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,et=H.get(j.envMap||$e,qe),mt=j.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,N=!!se.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ne=!!se.morphAttributes.position,fe=!!se.morphAttributes.normal,Ge=!!se.morphAttributes.color,Xe=zi;j.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Xe=T.toneMapping);let je=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,rt=je!==void 0?je.length:0,xe=Ke.get(j),Mt=S.state.lights;if(z===!0&&(F===!0||w!==ee)){let Bt=w===ee&&j.id===Y;oe.setState(j,w,Bt)}let nt=!1,st=!1;j.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==Mt.state.version||Q.isBatchedMesh&&xe.batching===!1||!Q.isBatchedMesh&&xe.batching===!0||Q.isBatchedMesh&&xe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&xe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&xe.instancing===!1||!Q.isInstancedMesh&&xe.instancing===!0||Q.isSkinnedMesh&&xe.skinning===!1||!Q.isSkinnedMesh&&xe.skinning===!0||Q.isInstancedMesh&&xe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&xe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&xe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&xe.instancingMorph===!1&&Q.morphTexture!==null||xe.envMap!==et||j.fog===!0&&xe.fog!==Ue||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==oe.numPlanes||xe.numIntersection!==oe.numIntersection)||xe.vertexAlphas!==mt||xe.vertexTangents!==N||xe.morphTargets!==ne||xe.morphNormals!==fe||xe.morphColors!==Ge||xe.morphTargetsCount!==rt||xe.numLightProbeGrids!==Li(S.state.lightProbeGridArray)?nt=!0:(xe.outputColorSpace!==Oe||xe.toneMapping!==Xe)&&(st=!0):(nt=!0,xe.__version=j.version);let St=xe.currentProgram;(nt===!0||st===!0)&&(St=st===!0?mr(j,k,Q,Oe,Xe):Hi(j,k,Q),I&&j.isNodeMaterial&&I.onUpdateProgram(j,St,xe));let Yt=!1,nn=!1,gn=!1,dt=St.getUniforms(),Zt=xe.uniforms;if(_e.useProgram(St.program)&&(Yt=!0,nn=!0,gn=!0),j.id!==Y&&(Y=j.id,nn=!0),Yt||ee!==w){_e.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),dt.setValue(D,"projectionMatrix",w.projectionMatrix),dt.setValue(D,"viewMatrix",w.matrixWorldInverse);let xt=dt.map.cameraPosition;xt!==void 0&&xt.setValue(D,ge.setFromMatrixPosition(w.matrixWorld)),pt.logarithmicDepthBuffer&&dt.setValue(D,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&dt.setValue(D,"isOrthographic",w.isOrthographicCamera===!0),ee!==w&&(ee=w,nn=!0,gn=!0)}if(xe.needsLights&&(Mt.state.sunShadowMap.length>0&&dt.setValue(D,"sunShadowMap",Mt.state.sunShadowMap,Qe),Mt.state.directionalShadowMap.length>0&&dt.setValue(D,"directionalShadowMap",Mt.state.directionalShadowMap,Qe),Mt.state.spotShadowMap.length>0&&dt.setValue(D,"spotShadowMap",Mt.state.spotShadowMap,Qe),Mt.state.pointShadowMap.length>0&&dt.setValue(D,"pointShadowMap",Mt.state.pointShadowMap,Qe)),Q.isSkinnedMesh){dt.setOptional(D,Q,"bindMatrix"),dt.setOptional(D,Q,"bindMatrixInverse");let Bt=Q.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),dt.setValue(D,"boneTexture",Bt.boneTexture,Qe))}Q.isBatchedMesh&&(dt.setOptional(D,Q,"batchingTexture"),dt.setValue(D,"batchingTexture",Q._matricesTexture,Qe),dt.setOptional(D,Q,"batchingIdTexture"),dt.setValue(D,"batchingIdTexture",Q._indirectTexture,Qe),dt.setOptional(D,Q,"batchingColorTexture"),Q._colorsTexture!==null&&dt.setValue(D,"batchingColorTexture",Q._colorsTexture,Qe));let ln=se.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&de.update(Q,se,St),(nn||xe.receiveShadow!==Q.receiveShadow)&&(xe.receiveShadow=Q.receiveShadow,dt.setValue(D,"receiveShadow",Q.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&k.environment!==null&&(Zt.envMapIntensity.value=k.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=IE()),nn){if(dt.setValue(D,"toneMappingExposure",T.toneMappingExposure),xe.needsLights&&xi(Zt,gn),Ue&&j.fog===!0&&Pe.refreshFogUniforms(Zt,Ue),Pe.refreshMaterialUniforms(Zt,j,Ee,Se,S.state.transmissionRenderTarget[w.id]),xe.needsLights&&xe.numLightProbeGrids>0){let Bt=_,xt=0;for(let bt of S.state.lightProbeGridArray)bt.texture!==null&&(Bt.textures[xt]=bt.texture,Bt.min[xt]=bt.boundingBox.min,Bt.max[xt]=bt.boundingBox.max,Bt.resolution[xt]=bt.resolution,xt++);for(let bt in Bt)Bt[bt].length=xt;Zt.probesSH.value=Bt.textures,Zt.probesMin.value=Bt.min,Zt.probesMax.value=Bt.max,Zt.probesResolution.value=Bt.resolution}qr.upload(D,ks(xe),Zt,Qe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(qr.upload(D,ks(xe),Zt,Qe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&dt.setValue(D,"center",Q.center),dt.setValue(D,"modelViewMatrix",Q.modelViewMatrix),dt.setValue(D,"normalMatrix",Q.normalMatrix),dt.setValue(D,"modelMatrix",Q.matrixWorld),j.uniformsGroups!==void 0){let Bt=j.uniformsGroups;for(let xt=0,bt=Bt.length;xt<bt;xt++){let Qt=Bt[xt];tt.update(Qt,St),tt.bind(Qt,St)}}return St}function xi(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function zs(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(w,k,se){let j=Ke.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ke.get(w.texture).__webglTexture=k,Ke.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:se,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let se=Ke.get(w);se.__webglFramebuffer=k,se.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,se=0){re=w,q=k,G=se;let j=null,Q=!1,Ue=!1;if(w){let Oe=Ke.get(w);if(Oe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(D.FRAMEBUFFER,Oe.__webglFramebuffer),W.copy(w.viewport),me.copy(w.scissor),ue=w.scissorTest,_e.viewport(W),_e.scissor(me),_e.setScissorTest(ue),Y=-1;return}else if(Oe.__webglFramebuffer===void 0)Qe.setupRenderTarget(w);else if(Oe.__hasExternalTextures)Qe.rebindTextures(w,Ke.get(w.texture).__webglTexture,Ke.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let mt=w.depthTexture;if(Oe.__boundDepthTexture!==mt){if(mt!==null&&Ke.has(mt)&&(w.width!==mt.image.width||w.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(w)}}let qe=w.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ue=!0);let et=Ke.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(et[k])?j=et[k][se]:j=et[k],Q=!0):w.samples>0&&Qe.useMultisampledRTT(w)===!1?j=Ke.get(w).__webglMultisampledFramebuffer:Array.isArray(et)?j=et[se]:j=et,W.copy(w.viewport),me.copy(w.scissor),ue=w.scissorTest}else W.copy(ye).multiplyScalar(Ee).floor(),me.copy(Ce).multiplyScalar(Ee).floor(),ue=Ye;if(se!==0&&(j=O),_e.bindFramebuffer(D.FRAMEBUFFER,j)&&_e.drawBuffers(w,j),_e.viewport(W),_e.scissor(me),_e.setScissorTest(ue),Q){let Oe=Ke.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Oe.__webglTexture,se)}else if(Ue){let Oe=k;for(let qe=0;qe<w.textures.length;qe++){let et=Ke.get(w.textures[qe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+qe,et.__webglTexture,se,Oe)}}else if(w!==null&&se!==0){let Oe=Ke.get(w.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Oe.__webglTexture,se)}Y=-1};function ms(w){let k=Ke.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=pt.textureFormatReadable(w.format),k.__typeReadable=pt.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,se,j,Q,Ue,$e,Oe=0){if(!(w&&w.isWebGLRenderTarget)){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$e!==void 0&&(qe=qe[$e],Array.isArray(qe)&&(qe=qe[0])),qe){_e.bindFramebuffer(D.FRAMEBUFFER,qe);try{let et=w.textures[Oe],mt=et.format,N=et.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe);let ne=ms(et);if(ne.__formatReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-j&&se>=0&&se<=w.height-Q&&D.readPixels(k,se,j,Q,Ae.convert(mt),Ae.convert(N),Ue)}finally{let et=re!==null?Ke.get(re).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(w,k,se,j,Q,Ue,$e,Oe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&$e!==void 0&&(qe=qe[$e],Array.isArray(qe)&&(qe=qe[0])),qe)if(k>=0&&k<=w.width-j&&se>=0&&se<=w.height-Q){_e.bindFramebuffer(D.FRAMEBUFFER,qe);let et=w.textures[Oe],mt=et.format,N=et.type;w.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Oe);let ne=ms(et);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,fe),D.bufferData(D.PIXEL_PACK_BUFFER,Ue.byteLength,D.STREAM_READ),D.readPixels(k,se,j,Q,Ae.convert(mt),Ae.convert(N),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Ge=re!==null?Ke.get(re).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,Ge);let Xe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Gd(D,Xe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,fe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ue),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(fe),D.deleteSync(Xe),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,se=0){let j=Math.pow(2,-se),Q=Math.floor(w.image.width*j),Ue=Math.floor(w.image.height*j),$e=k!==null?k.x:0,Oe=k!==null?k.y:0;Qe.setTexture2D(w,0),D.copyTexSubImage2D(D.TEXTURE_2D,se,0,0,$e,Oe,Q,Ue),_e.unbindTexture()},this.copyTextureToTexture=function(w,k,se=null,j=null,Q=0,Ue=0){let $e,Oe,qe,et,mt,N,ne,fe,Ge,Xe=w.isCompressedTexture?w.mipmaps[Ue]:w.image;if(se!==null)$e=se.max.x-se.min.x,Oe=se.max.y-se.min.y,qe=se.isBox3?se.max.z-se.min.z:1,et=se.min.x,mt=se.min.y,N=se.isBox3?se.min.z:0;else{let dt=Math.pow(2,-Q);$e=Math.floor(Xe.width*dt),Oe=Math.floor(Xe.height*dt),w.isDataArrayTexture?qe=Xe.depth:w.isData3DTexture?qe=Math.floor(Xe.depth*dt):qe=1,et=0,mt=0,N=0}j!==null?(ne=j.x,fe=j.y,Ge=j.z):(ne=0,fe=0,Ge=0);let je=Ae.convert(k.format),rt=Ae.convert(k.type),xe;k.isData3DTexture?(Qe.setTexture3D(k,0),xe=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Qe.setTexture2DArray(k,0),xe=D.TEXTURE_2D_ARRAY):(Qe.setTexture2D(k,0),xe=D.TEXTURE_2D),_e.activeTexture(D.TEXTURE0),_e.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let Mt=_e.getParameter(D.UNPACK_ROW_LENGTH),nt=_e.getParameter(D.UNPACK_IMAGE_HEIGHT),st=_e.getParameter(D.UNPACK_SKIP_PIXELS),St=_e.getParameter(D.UNPACK_SKIP_ROWS),Yt=_e.getParameter(D.UNPACK_SKIP_IMAGES);_e.pixelStorei(D.UNPACK_ROW_LENGTH,Xe.width),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xe.height),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,et),_e.pixelStorei(D.UNPACK_SKIP_ROWS,mt),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,N);let nn=w.isDataArrayTexture||w.isData3DTexture,gn=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let dt=Ke.get(w),Zt=Ke.get(k),ln=Ke.get(dt.__renderTarget),Bt=Ke.get(Zt.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,ln.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let xt=0;xt<qe;xt++)nn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ke.get(w).__webglTexture,Q,N+xt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ke.get(k).__webglTexture,Ue,Ge+xt)),D.blitFramebuffer(et,mt,et+$e,mt+Oe,ne,fe,ne+$e,fe+Oe,D.DEPTH_BUFFER_BIT,D.NEAREST);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Q!==0||w.isRenderTargetTexture||Ke.has(w)){let dt=Ke.get(w),Zt=Ke.get(k);_e.bindFramebuffer(D.READ_FRAMEBUFFER,L),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,B);for(let ln=0;ln<qe;ln++)nn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dt.__webglTexture,Q,N+ln):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dt.__webglTexture,Q),gn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Zt.__webglTexture,Ue,Ge+ln):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Zt.__webglTexture,Ue),Q!==0?D.blitFramebuffer(et,mt,et+$e,mt+Oe,ne,fe,ne+$e,fe+Oe,D.COLOR_BUFFER_BIT,D.NEAREST):gn?D.copyTexSubImage3D(xe,Ue,ne,fe,Ge+ln,et,mt,$e,Oe):D.copyTexSubImage2D(xe,Ue,ne,fe,et,mt,$e,Oe);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else gn?w.isDataTexture||w.isData3DTexture?D.texSubImage3D(xe,Ue,ne,fe,Ge,$e,Oe,qe,je,rt,Xe.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(xe,Ue,ne,fe,Ge,$e,Oe,qe,je,Xe.data):D.texSubImage3D(xe,Ue,ne,fe,Ge,$e,Oe,qe,je,rt,Xe):w.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ue,ne,fe,$e,Oe,je,rt,Xe.data):w.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ue,ne,fe,Xe.width,Xe.height,je,Xe.data):D.texSubImage2D(D.TEXTURE_2D,Ue,ne,fe,$e,Oe,je,rt,Xe);_e.pixelStorei(D.UNPACK_ROW_LENGTH,Mt),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,nt),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,st),_e.pixelStorei(D.UNPACK_SKIP_ROWS,St),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,Yt),Ue===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&D.generateMipmap(xe),_e.unbindTexture()},this.initRenderTarget=function(w){Ke.get(w).__webglFramebuffer===void 0&&Qe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Qe.setTextureCube(w,0):w.isData3DTexture?Qe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Qe.setTexture2DArray(w,0):Qe.setTexture2D(w,0),_e.unbindTexture()},this.resetState=function(){q=0,G=0,re=null,_e.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var xc=class extends Ms{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new It;e.deleteAttribute("uv");let t=new Vt({side:An}),n=new Vt,i=new $s(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new X(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new bs(e,n,6),a=new En;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new X(e,Jr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new X(e,Jr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new X(e,Jr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new X(e,Jr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new X(e,Jr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new X(e,Jr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Jr(s){return new Jo({color:0,emissive:16777215,emissiveIntensity:s})}function ar(s,e){let t=s.length;if(e<=s[0][0])return s[0][1];if(e>=s[t-1][0])return s[t-1][1];let n=0;for(let b=0;b<t-1;b++)if(e>=s[b][0]&&e<=s[b+1][0]){n=b;break}let i=s[Math.max(0,n-1)],r=s[n],o=s[n+1],a=s[Math.min(t-1,n+2)],l=o[0]-r[0],c=l>1e-6?(e-r[0])/l:0,u=(r[1]-i[1])/Math.max(1e-6,r[0]-i[0]),d=(o[1]-r[1])/Math.max(1e-6,l),h=(a[1]-o[1])/Math.max(1e-6,a[0]-o[0]),f=n===0?d:u*d<=0?0:.5*(u+d),g=n+1===t-1?d:d*h<=0?0:.5*(d+h),v=c*c,p=v*c,m=2*p-3*v+1,E=p-2*v+c,y=-2*p+3*v,_=p-v;return m*r[1]+E*l*f+y*o[1]+_*l*g}function LE(s,e){let t=s.length-3,n=Z.clamp(e,0,1)*t,i=Math.min(t-1,Math.floor(n)),r=n-i,o=s[i],a=s[i+1],l=s[i+2],c=s[i+3],u=r*r,d=u*r,h=.5*(2*a[0]+(-o[0]+l[0])*r+(2*o[0]-5*a[0]+4*l[0]-c[0])*u+(-o[0]+3*a[0]-3*l[0]+c[0])*d),f=.5*(2*a[1]+(-o[1]+l[1])*r+(2*o[1]-5*a[1]+4*l[1]-c[1])*u+(-o[1]+3*a[1]-3*l[1]+c[1])*d);return[h,f]}var $t=-2.35,Bn=2.35,rr=1.7,or=-1.72,kn=1.39,bn=-1.32,ii=.336,Lf=.362,si=.368,Xi=-.02,cs=.88,us=-.9,qi=-.06,Kr=1.05,vc=2.16,Jn=-1.96,tn=-2.18,HE=[[-2.35,.215],[-2.2,.195],[-1.82,.174],[-1.32,.165],[0,.165],[1.39,.165],[1.88,.17],[2.18,.178],[2.35,.188]],DE=[[-2.35,.675],[-2.22,.842],[-1.98,.915],[-1.66,.93],[-1.32,.918],[-.5,.888],[.25,.858],[1.02,.832],[1.48,.805],[1.86,.758],[2.12,.708],[2.26,.665],[2.35,.625]],NE=[[-2.35,.675],[-2.25,.882],[-2.11,1.118],[-1.96,1.268],[-1.66,1.32],[-1,1.335],[-.22,1.338],[.22,1.318],[.64,1.125],[1.04,.87],[1.48,.845],[1.86,.788],[2.12,.728],[2.26,.678],[2.35,.625]],oh=[[-1.72,.914],[-1.52,.926],[-1.32,.936],[-.6,.914],[.18,.908],[.88,.914],[1.39,.932],[1.7,.908]],UE=[[-2.35,0],[-2.22,.34],[-2.02,.495],[-1.74,.555],[-1.08,.582],[-.22,.586],[.22,.568],[.68,.588],[1.04,.658],[1.52,.648],[1.88,.578],[2.16,.39],[2.35,0]];function Hf(s){return ar(HE,s)}function OE(s){return ar(DE,s)}function Ls(s){return ar(NE,s)}function $r(s){if(s>rr){let e=ar(oh,rr),t=Z.clamp((s-rr)/(Bn-rr),0,1);return e*Math.pow(Math.max(0,1-Math.pow(t,2.38)),.44)}if(s<or){let e=ar(oh,or),t=Z.clamp((or-s)/(or-$t),0,1);return e*Math.pow(Math.max(0,1-Math.pow(t,2.68)),.43)}return ar(oh,s)}function FE(s){let e=$r(s),t=ar(UE,s);return Math.min(t,e*.78)}function BE(s){for(let e of[kn,bn]){let t=Math.abs(s-e);if(t<si-1e-5){let n=Hf(s),i=Lf,r=i*.985;if(t<=r)return Math.max(n,ii+Math.sqrt(Math.max(0,i*i-t*t)));let o=Z.clamp((t-r)/(si-r),0,1),a=ii+Math.sqrt(i*i-r*r);return Z.lerp(a,n,Math.pow(o,.72))}}return null}function Ec(s){let e=BE(s);if(e===null)return 0;let t=0,n=.55;for(let i=0;i<14;i++){let r=.5*(t+n);zt(1,s,r).y<e?t=r:n=r}return .5*(t+n)}function zt(s,e,t){let n=Hf(e),i=OE(e),r=Ls(e),o=$r(e),a=FE(e),l=Math.max(0,r-i),c=Math.max(.06,i-n),u=Z.smoothstep(l,.03,.16),d=[o*.71,n-.014],h=[o*.945,n+c*.19],f=[o*1,n+c*.54],g=[o*.895,i],v=Z.lerp(o*.64,Z.lerp(o*.895,a,.52)+.036,u),p=i+l*.5,m=Z.lerp(o*.34,a,u),E=i+l*Z.lerp(.84,.955,u),y=[0,r],_=[o*.46,n-.034],b=[-m,E],[S,x]=LE([_,d,h,f,g,[v,p],[m,E],y,b],t),M=Math.max(0,S),C=e;if(e>1.88){let T=Z.smoothstep(e,1.88,Bn),A=Math.sin(Math.pow(Z.clamp(t,0,1),.72)*Math.PI),I=.018*Z.smoothstep(t,0,.24)*(1-Z.smoothstep(t,.35,.65));C+=(.052*A+I)*T}else if(e<-1.86){let T=Z.smoothstep(-e,1.86,-$t),A=Math.sin(Z.clamp((t-.02)/.42,0,1)*Math.PI),I=Math.sin(Math.pow(Z.clamp(t,0,1),.85)*Math.PI);C-=(.026*I+.044*A)*T}if(e>-.94&&e<.86&&t>.1&&t<.45){let T=.24+.12*Z.smoothstep(e,.82,-.9),A=Math.abs(t-T);if(A<.075){let I=Math.cos(A/.075*Math.PI*.5);M-=.01*I*I}}for(let T of[kn,bn]){let A=Math.hypot(e-T,x-ii),I=Lf+.045,O=.085,L=Math.abs(A-I);if(L<O){let B=.5*(1+Math.cos(L/O*Math.PI));M+=B*B*.018}}if(e>1.1&&e<2.2&&t>.72){let T=Z.smoothstep(t,.72,.96),A=Math.sin(Z.clamp((e-1.1)/(2.2-1.1),0,1)*Math.PI);return new P(s*M,x+.014*T*A,C)}return new P(s*M,x,C)}var Df=[{id:"red",label:"Rood",primaryHex:"#FF2B14",secondaryHex:"#FF8A65",swatch:"#FF2B14"},{id:"amber",label:"Amber",primaryHex:"#FF9D00",secondaryHex:"#FFF1B8",swatch:"#F59E0B"},{id:"cyan",label:"Cyaan",primaryHex:"#00D9FF",secondaryHex:"#D6FAFF",swatch:"#06B6D4"},{id:"white",label:"Wit",primaryHex:"#DCEBFF",secondaryHex:"#FFFFFF",swatch:"#E2E8F0"},{id:"emerald",label:"Groen",primaryHex:"#10E88A",secondaryHex:"#D1FFE9",swatch:"#10B981"}];function ah(s="MAXIMUS",e=8){let i=document.createElement("canvas");i.width=1040,i.height=220;let r=i.getContext("2d");if(r){let a=r.createLinearGradient(0,0,0,220);a.addColorStop(0,"#FAD018"),a.addColorStop(.5,"#F3BE08"),a.addColorStop(1,"#E2AA04"),r.fillStyle=a,r.fillRect(0,0,1040,220),r.fillStyle="rgba(255, 255, 255, 0.04)";for(let y=0;y<220;y+=6)r.fillRect(0,y,1040,2);let l=114,c=r.createLinearGradient(0,0,0,220);c.addColorStop(0,"#0E42A8"),c.addColorStop(1,"#082E7A"),r.fillStyle=c,r.fillRect(0,0,l,220);let u=l/2,d=66,h=31;r.fillStyle="#FFCC00";for(let y=0;y<12;y++){let _=y/12*Math.PI*2-Math.PI/2,b=u+Math.cos(_)*h,S=d+Math.sin(_)*h;kE(r,b,S,5,5.2,2.3)}r.fillStyle="#FFFFFF",r.font='700 54px "Outfit", "Arial Narrow", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText("NL",l/2,162),r.strokeStyle="#111318",r.lineWidth=10,r.strokeRect(5,5,1030,210),r.strokeStyle="rgba(255, 255, 255, 0.35)",r.lineWidth=2,r.strokeRect(12,12,1016,196);let f=(s.trim()||"MAXIMUS").toUpperCase().slice(0,10),g=l+(1040-l)/2,v=220/2+5,p=136;r.font=`700 ${p}px "Outfit", "Arial Black", "Helvetica Neue", sans-serif`;let m=1040-l-64,E=r.measureText(f).width;E>m&&(p=Math.floor(p*(m/E)),r.font=`700 ${p}px "Outfit", "Arial Black", "Helvetica Neue", sans-serif`),r.textAlign="center",r.textBaseline="middle",r.fillStyle="rgba(255, 240, 150, 0.55)",r.fillText(f,g+2,v+3),r.fillStyle="#0D1014",r.fillText(f,g,v),r.strokeStyle="rgba(255, 255, 255, 0.14)",r.lineWidth=1.5,r.strokeText(f,g-.5,v-.5)}let o=new rn(i);return o.colorSpace=Gt,o.anisotropy=Math.max(1,e),o.needsUpdate=!0,o}function kE(s,e,t,n,i,r){let o=Math.PI/2*3,a=Math.PI/n;s.beginPath(),s.moveTo(e,t-i);for(let l=0;l<n;l++)s.lineTo(e+Math.cos(o)*i,t+Math.sin(o)*i),o+=a,s.lineTo(e+Math.cos(o)*r,t+Math.sin(o)*r),o+=a;s.lineTo(e,t-i),s.closePath(),s.fill()}function Nf(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");if(t){t.clearRect(0,0,512,512);let i=t.createRadialGradient(512/2,512/2,512*.08,512/2,512/2,512*.48);i.addColorStop(0,"rgba(0, 0, 0, 0.85)"),i.addColorStop(.55,"rgba(0, 0, 0, 0.52)"),i.addColorStop(.82,"rgba(0, 0, 0, 0.16)"),i.addColorStop(1,"rgba(0, 0, 0, 0.0)"),t.fillStyle=i,t.fillRect(0,0,512,512)}let n=new rn(e);return n.colorSpace=Gt,n.needsUpdate=!0,n}var lh=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vNormalView = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`,Uf=`
  uniform float uPhase;
  uniform float uIntensity;
  uniform float uIsHalo;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorHot;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  float cometWave(float u, float headPos, float tailLen) {
    float d = fract(headPos - u);
    float head = smoothstep(0.045, 0.0, d);
    float tail = exp(-d / tailLen) * smoothstep(0.0, 0.018, d);
    return clamp(head + tail, 0.0, 1.0);
  }

  void main() {
    if (uIntensity <= 0.002) discard;

    // Two opposing running comets tracing smoothly around the open panel edge
    float runnerA = cometWave(vUv.x, fract(uPhase), 0.22);
    float runnerB = cometWave(vUv.x, fract(uPhase + 0.5), 0.22);
    float runner = max(runnerA, runnerB);

    // Calm, smooth breathing heartbeat pulse synchronized to integer cycles of uPhase
    float pulse = 0.48 + 0.52 * (0.5 + 0.5 * sin(uPhase * 6.2831853));

    vec3 viewDir = normalize(vViewPos);
    float facing = abs(dot(normalize(vNormalView), viewDir));
    float radial = uIsHalo > 0.5
      ? pow(clamp(facing, 0.0, 1.0), 1.95)
      : pow(clamp(facing, 0.0, 1.0), 0.55);

    float energy = (0.45 * pulse + 1.05 * runner) * uIntensity;
    vec3 col = mix(uColorPrimary, uColorHot, clamp(runner * 0.72, 0.0, 1.0));

    float alpha = uIsHalo > 0.5
      ? clamp(energy * radial * 0.72, 0.0, 0.94)
      : clamp((0.55 * pulse + 0.95 * runner) * radial * uIntensity, 0.0, 1.0);

    vec3 outRgb = col * (uIsHalo > 0.5 ? 1.25 : 1.65);
    gl_FragColor = vec4(outRgb, alpha);
  }
`,GE=`
  uniform float uPhase;
  uniform float uIntensity;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorHot;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    if (uIntensity <= 0.002) discard;

    vec3 viewDir = normalize(vViewPos);
    float ndotv = abs(dot(normalize(vNormalView), viewDir));
    float fresnel = pow(1.0 - clamp(ndotv, 0.0, 1.0), 2.1);

    // Calm sweeping pulse wave across the open door surface
    float pulse = 0.42 + 0.58 * (0.5 + 0.5 * sin(uPhase * 6.2831853));
    float sweep = 0.5 + 0.5 * sin((vUv.x + vUv.y) * 3.5 - uPhase * 6.2831853);

    vec3 col = mix(uColorPrimary, uColorHot, fresnel * 0.45);
    float alpha = (0.12 + 0.38 * fresnel + 0.12 * sweep) * pulse * uIntensity;

    gl_FragColor = vec4(col * 1.25, clamp(alpha, 0.0, 0.65));
  }
`;function jr(s,e){let t=new De(s),n=new De(e),i=new Kt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uIsHalo:{value:0},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:lh,fragmentShader:Uf,transparent:!0,depthWrite:!1,blending:Cn,side:Et}),r=new Kt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uIsHalo:{value:1},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:lh,fragmentShader:Uf,transparent:!0,depthWrite:!1,blending:Pn,side:Et}),o=new Kt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:lh,fragmentShader:GE,transparent:!0,depthWrite:!1,blending:Pn,side:Et,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return{coreMaterial:i,haloMaterial:r,panelAuraMaterial:o,setIntensity(a){i.uniforms.uIntensity.value=a,r.uniforms.uIntensity.value=a,o.uniforms.uIntensity.value=a},setPhase(a){i.uniforms.uPhase.value=a,r.uniforms.uPhase.value=a,o.uniforms.uPhase.value=a},setColors(a,l){i.uniforms.uColorPrimary.value.set(a),i.uniforms.uColorHot.value.set(l),r.uniforms.uColorPrimary.value.set(a),r.uniforms.uColorHot.value.set(l),o.uniforms.uColorPrimary.value.set(a),o.uniforms.uColorHot.value.set(l)},dispose(){i.dispose(),r.dispose(),o.dispose()}}}function ch(s=8,e="#0d1016"){let i=T=>(T-$t)/(Bn-$t)*2048,r=T=>(1-T)*1024,o=()=>{let T=document.createElement("canvas");return T.width=2048,T.height=1024,{canvas:T,ctx:T.getContext("2d")}},a=o(),l=o(),c=o(),u=o(),d=o(),h=a.ctx,f=l.ctx,g=c.ctx,v=u.ctx,p=d.ctx;h.fillStyle=e,h.fillRect(0,0,2048,1024),f.fillStyle="rgb(38, 38, 38)",f.fillRect(0,0,2048,1024),g.fillStyle="rgb(128, 128, 128)",g.fillRect(0,0,2048,1024),v.fillStyle="#ffffff",v.fillRect(0,0,2048,1024),p.fillStyle="#000000",p.fillRect(0,0,2048,1024),h.fillStyle="#090b0f",h.fillRect(0,r(.08),2048,1024-r(.08)),f.fillStyle="rgb(148, 148, 148)",f.fillRect(0,r(.08),2048,1024-r(.08)),g.fillStyle="rgb(28, 28, 28)",g.fillRect(0,r(.08),2048,1024-r(.08));let m=(T,A=10)=>{h.save(),T(h),h.lineJoin="round",h.lineCap="round",h.strokeStyle="#05070a",h.lineWidth=A*2,h.stroke(),h.restore(),f.save(),T(f),f.lineJoin="round",f.lineCap="round",f.strokeStyle="rgb(140, 140, 140)",f.lineWidth=A*2,f.stroke(),f.restore(),v.save(),T(v),v.fillStyle="#000000",v.fill(),v.strokeStyle="#ffffff",v.lineWidth=Math.max(4,A*.85),v.lineJoin="round",v.stroke(),v.restore(),p.save(),T(p),p.fillStyle="#ffffff",p.fill(),p.restore()};m(T=>{T.beginPath(),T.moveTo(i(.28),r(1.08)),T.lineTo(i(1.03),r(1.08)),T.lineTo(i(1.01),r(.808)),T.bezierCurveTo(i(.76),r(.808),i(.48),r(.818),i(.26),r(.835)),T.closePath()},10);let E=T=>{T.beginPath(),T.moveTo(i(1),r(.515)),T.bezierCurveTo(i(.76),r(.665),i(.42),r(.768),i(0),r(.772)),T.bezierCurveTo(i(-.62),r(.772),i(-1.3),r(.755),i(-1.72),r(.715)),T.quadraticCurveTo(i(-1.89),r(.648),i(-1.78),r(.582)),T.bezierCurveTo(i(-1.26),r(.552),i(-.2),r(.525),i(1),r(.515)),T.closePath()};m(E,6);let y=(T,A,I=0)=>{let O=L=>{L.beginPath(),L.moveTo(i(T),r(.51)),L.lineTo(i(A),r(.51)),L.lineTo(i(A+I),r(.785)),L.lineTo(i(T+I),r(.785)),L.closePath()};h.save(),E(h),h.clip(),O(h),h.fillStyle="#07090d",h.fill(),h.restore(),f.save(),E(f),f.clip(),O(f),f.fillStyle="rgb(20, 20, 20)",f.fill(),f.restore(),v.save(),E(v),v.clip(),O(v),v.fillStyle="#ffffff",v.fill(),v.restore(),p.save(),E(p),p.clip(),O(p),p.fillStyle="#000000",p.fill(),p.restore()};y(.855,.895,-.04),y(qi-.015,Xi+.035,0),y(-.965,us+.025,.025),h.save(),E(h),h.lineJoin="round",h.lineCap="round",h.strokeStyle="#e4ebf4",h.lineWidth=10,h.stroke(),h.restore(),f.save(),E(f),f.lineJoin="round",f.lineCap="round",f.strokeStyle="rgb(18, 18, 18)",f.lineWidth=10,f.stroke(),f.restore(),g.save(),E(g),g.lineJoin="round",g.lineCap="round",g.strokeStyle="rgb(250, 250, 250)",g.lineWidth=10,g.stroke(),g.restore(),v.save(),E(v),v.lineJoin="round",v.lineCap="round",v.strokeStyle="#ffffff",v.lineWidth=13,v.stroke(),v.restore(),h.strokeStyle="#040507",h.lineWidth=3;for(let T of[cs,Xi,qi,us])h.beginPath(),h.moveTo(i(T),r(.05)),h.lineTo(i(T),r(.51)),h.stroke();h.beginPath(),h.arc(i(-1.66),r(.38),21,0,Math.PI*2),h.stroke(),h.fillStyle="#dce4ee",h.beginPath(),h.ellipse(i(1.02),r(.335),14,6,-.08,0,Math.PI*2),h.fill(),h.strokeStyle="#1b2029",h.lineWidth=2,h.stroke();let _=(T,A)=>{let I=new rn(T);return I.colorSpace=A?Gt:On,I.anisotropy=Math.max(1,s),I.needsUpdate=!0,I},b=_(a.canvas,!0),S=_(l.canvas,!1),x=_(c.canvas,!1),M=_(u.canvas,!1),C=_(d.canvas,!1);return{colorMap:b,roughnessMap:S,metalnessMap:x,opaqueAlphaMap:M,glassAlphaMap:C,dispose(){b.dispose(),S.dispose(),x.dispose(),M.dispose(),C.dispose()}}}function Of(s,e,t,n,i){let r=s.getSpacedPoints(n),o=[];for(let v=0;v<=n;v++)o.push(s.getTangent(v/n).normalize());let a=[],l=[],c=[],u=new P,d=new P,h=e*.5,f=t*.5;for(let v=0;v<=n;v++){let p=o[v];d.copy(i).addScaledVector(p,-i.dot(p)),d.lengthSq()<1e-4?d.set(0,1,0):d.normalize(),u.crossVectors(d,p).normalize();let m=r[v],E=v/n,y=m.clone().addScaledVector(u,-h).addScaledVector(d,f),_=m.clone().addScaledVector(u,h).addScaledVector(d,f),b=m.clone().addScaledVector(u,h).addScaledVector(d,-f),S=m.clone().addScaledVector(u,-h).addScaledVector(d,-f);if(a.push(y.x,y.y,y.z,_.x,_.y,_.z,b.x,b.y,b.z,S.x,S.y,S.z),l.push(E,0,E,1,E,1,E,0),v<n){let x=v*4,M=(v+1)*4;c.push(x+0,M+0,M+1,x+0,M+1,x+1),c.push(x+1,M+1,M+2,x+1,M+2,x+2),c.push(x+2,M+2,M+3,x+2,M+3,x+3),c.push(x+3,M+3,M+0,x+3,M+0,x+0)}}let g=new ut;return g.setAttribute("position",new ft(a,3)),g.setAttribute("uv",new ft(l,2)),g.setIndex(c),g.computeVertexNormals(),g}function fi(s,e,t,n){let i=Math.cos(-.22),r=Math.sin(-.22);return new P(s+e,.43+t*i-n*r,-.1+t*r+n*i)}function Kn(s,e,t){let n=Math.cos(-.24),i=Math.sin(-.24);return new P(s,.65+e*n-t*i,-.955+e*i+t*n)}function zE(){let s=[],e=[{id:"bestuurder",sx:.35,side:1},{id:"bijrijder",sx:-.35,side:-1}];for(let n of e){let i=n.side,r=n.sx,o=[fi(r,i*.19,.49,.054),fi(r,i*.14,.42,.075),fi(r,i*.05,.3,.078),fi(r,-i*.045,.17,.078),fi(r,-i*.14,.06,.072),new P(r-i*.195,.468,-.012)],a=[new P(r-i*.195,.468,-.012),new P(r-i*.1,.468,.068),new P(r,.467,.092),new P(r+i*.11,.468,.066),new P(r+i*.205,.458,-.008)],l=[fi(r,-.185,.495,.064),fi(r,0,.518,.062),fi(r,.185,.495,.064),fi(r,.218,.27,.068),fi(r,.215,.04,.064),new P(r+.218,.462,.105),new P(r+.195,.462,.295),new P(r,.462,.312),new P(r-.195,.462,.295),new P(r-.218,.462,.105),fi(r,-.215,.04,.064),fi(r,-.218,.27,.068)];s.push({id:n.id,center:new P(r,.62,-.02),hitBoxSize:[.48,.72,.62],hitBoxPos:new P(r,.66,.02),lightPos:new P(r,.72,.16),shoulderBeltPts:o,lapBeltPts:a,outlineLoopPts:l,bucklePos:new P(r-i*.202,.468,-.012),unlatchOffset:new P(i*.048,.048,-.024)})}let t=[{id:"linksachter",cx:.385,halfW:.172,shoulderDir:1},{id:"middenachter",cx:0,halfW:.156,shoulderDir:1},{id:"rechtsachter",cx:-.385,halfW:.172,shoulderDir:-1}];for(let n of t){let i=n.cx,r=n.halfW,o=n.shoulderDir,a=[Kn(i+o*(r-.025),.225,.072),Kn(i+o*(r-.045),.155,.088),Kn(i+o*.02,.035,.09),Kn(i-o*.065,-.08,.088),Kn(i-o*(r-.03),-.175,.082),new P(i-o*(r-.015),.492,-.78)],l=[new P(i-o*(r-.015),.492,-.78),new P(i-o*(r*.45),.492,-.688),new P(i,.492,-.662),new P(i+o*(r*.45),.492,-.688),new P(i+o*(r-.015),.488,-.78)],c=[Kn(i-r,.215,.078),Kn(i,.228,.078),Kn(i+r,.215,.078),Kn(i+r,.015,.08),Kn(i+r,-.175,.078),new P(i+r,.488,-.7),new P(i+r*.92,.484,-.54),new P(i,.486,-.532),new P(i-r*.92,.484,-.54),new P(i-r,.488,-.7),Kn(i-r,-.175,.078),Kn(i-r,.015,.08)];s.push({id:n.id,center:new P(i,.64,-.78),hitBoxSize:[r*2.05,.66,.56],hitBoxPos:new P(i,.65,-.76),lightPos:new P(i,.76,-.62),shoulderBeltPts:a,lapBeltPts:l,outlineLoopPts:c,bucklePos:new P(i-o*(r-.015),.492,-.78),unlatchOffset:new P(o*.042,.048,-.022)})}return s}function VE(s=8){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle="#181c24",t.fillRect(0,0,128,128),t.strokeStyle="rgba(255,255,255,0.08)",t.lineWidth=3;for(let i=-128;i<256;i+=10)t.beginPath(),t.moveTo(i,0),t.lineTo(i+128,128),t.stroke();let n=new rn(e);return n.colorSpace=Gt,n.wrapS=Yn,n.wrapT=Yn,n.repeat.set(16,2),n.anisotropy=Math.max(1,s),n.needsUpdate=!0,n}function Ff(s,e,t,n=8){let i=new Ht;s.add(i);let r=VE(n),o=new Vt({color:2238258,map:r,roughness:.84,metalness:.06}),a=new Vt({color:921879,roughness:.45,metalness:.22}),l=new Vt({color:14427686,emissive:4523526,emissiveIntensity:.35,roughness:.3,metalness:.08}),c=new an({color:14870768,metalness:.94,roughness:.16,clearcoat:.5}),u=new Vt({color:2304051,roughness:.72,metalness:.08}),d=new hn({visible:!1});for(let y of[-.19,.19]){let _=[Kn(y,.22,.074),Kn(y,-.18,.074),new P(y,.482,-.68),new P(y,.472,-.525)],b=new X(new on(new mn(_),24,.0055,8,!1),u);i.add(b)}let h=zE(),f={},g=[],v=[o,a,l,c,u,d],p=[];for(let y of h){let _=new Ht;i.add(_);let b=jr(e,t),S=new mn(y.shoulderBeltPts),x=new mn(y.lapBeltPts),M=Of(S,.044,.005,28,new P(0,.24,.97)),C=Of(x,.042,.005,20,new P(0,.96,.25));_.add(new X(M,o)),_.add(new X(C,o));let T=new X(new on(S,44,.012,10,!1),b.coreMaterial);T.renderOrder=14;let A=new X(new on(S,44,.026,10,!1),b.haloMaterial);A.renderOrder=15,_.add(T,A);let I=new X(new on(x,32,.01,10,!1),b.coreMaterial);I.renderOrder=14;let O=new X(new on(x,32,.022,10,!1),b.haloMaterial);O.renderOrder=15,_.add(I,O);let L=new mn(y.outlineLoopPts,!0),B=new X(new on(L,64,.0052,8,!0),b.coreMaterial);B.renderOrder=14;let q=new X(new on(L,64,.014,8,!0),b.haloMaterial);q.renderOrder=15,_.add(B,q);let G=new Ht;G.position.copy(y.bucklePos),_.add(G);let re=new X(new It(.036,.056,.028),a);G.add(re);let Y=new X(new It(.024,.016,.022),l);Y.position.set(0,.026,.002),G.add(Y);let ee=new Vt({color:1096065,emissive:1096065,emissiveIntensity:.45,roughness:.25});p.push(ee);let W=new X(new It(.022,.007,.03),ee);W.position.set(0,.006,0),G.add(W);let me=y.bucklePos.clone().add(new P(0,.036,.005)),ue=me.clone().add(y.unlatchOffset),V=new Ht;V.position.copy(me),_.add(V);let ce=new X(new It(.022,.028,.006),c);V.add(ce);let Te=new X(new It(.034,.016,.012),a);Te.position.y=.018,V.add(Te);let Se=new X(new It(...y.hitBoxSize),d);Se.position.copy(y.hitBoxPos),Se.userData.seatId=y.id,_.add(Se),g.push(Se),f[y.id]={id:y.id,center:y.center.clone(),group:_,hitProxy:Se,glow:b,buckleLatchGroup:V,buckleStatusMat:ee,currentAlert:0,latchedPos:me,unlatchedPos:ue}}let m=new De(e),E=new De(1096065);return{group:i,seats:f,hitProxies:g,setColors(y,_){m.set(y),Object.values(f).forEach(b=>{b.glow.setColors(y,_)})},updateSeat(y,_,b,S){let x=f[y];if(!x)return;x.currentAlert=_;let M=Z.clamp(_*(.62+.36*S),0,1);x.glow.setIntensity(M),x.glow.setPhase(b);let C=.78+.22*Math.sin(b*Math.PI*2);x.buckleLatchGroup.position.lerpVectors(x.latchedPos,x.unlatchedPos,_),x.buckleLatchGroup.rotation.z=_*.24,x.buckleStatusMat.color.copy(E).lerp(m,_),x.buckleStatusMat.emissive.copy(E).lerp(m,_),x.buckleStatusMat.emissiveIntensity=.35+_*(1.1*C)},dispose(){r.dispose(),v.forEach(y=>y.dispose()),p.forEach(y=>y.dispose()),Object.values(f).forEach(y=>{y.glow.dispose()})}}}function ma(s){let e=t=>{let n=i=>i==="rood"?3:i==="oranje"?2:i==="groen"?1:0;return new P(n(s.left)>=t?1:0,n(s.center)>=t?1:0,n(s.right)>=t?1:0)};return{green:e(1),orange:e(2),red:e(3)}}function dh(s,e,t,n){let i=l=>l==="rood"?3:l==="oranje"?2:l==="groen"?1:0,r=i(e.left),o=i(e.center),a=i(e.right);s.green.x=Z.damp(s.green.x,r>=1?1:0,t,n),s.green.y=Z.damp(s.green.y,o>=1?1:0,t,n),s.green.z=Z.damp(s.green.z,a>=1?1:0,t,n),s.orange.x=Z.damp(s.orange.x,r>=2?1:0,t,n),s.orange.y=Z.damp(s.orange.y,o>=2?1:0,t,n),s.orange.z=Z.damp(s.orange.z,a>=2?1:0,t,n),s.red.x=Z.damp(s.red.x,r>=3?1:0,t,n),s.red.y=Z.damp(s.red.y,o>=3?1:0,t,n),s.red.z=Z.damp(s.red.z,a>=3?1:0,t,n)}function WE(s){let e=(s%1+1)%1;if(e<.07){let t=e/.07;return t*t*(3-2*t)}if(e<.44){let t=(e-.07)/.37;return .94+.06*Math.sin(t*Math.PI)}if(e<.58){let t=(e-.44)/.14,n=t*t*(3-2*t);return Z.lerp(.94,.07,n)}return .07}var lr=new De("#12E064"),uh=new De("#B8FFD4"),cr=new De("#FF8C00"),hh=new De("#FFE2A8"),Bf=new De("#FF2B14"),kf=new De("#FF9470"),_c=.36,Gf=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,XE=`
  uniform vec3 uGreen;   // (left, center, right) 0..1
  uniform vec3 uOrange;  // (left, center, right) 0..1
  uniform vec3 uRed;     // (left, center, right) 0..1
  uniform float uBlink;
  uniform float uOrangePulse;
  uniform float uEndOpacity;
  uniform vec3 uColorGreen;
  uniform vec3 uColorOrange;
  uniform vec3 uColorRed;
  uniform vec3 uColorRedHot;

  varying vec2 vUv;

  void main() {
    if (uEndOpacity <= 0.005) discard;
    // vUv.x: 0 (-X right) -> 1 (+X left); u in [-1, 1]
    float u = vUv.x * 2.0 - 1.0;
    float sideDist = abs(u);
    float r = vUv.y; // 0 at bumper -> 1 at outer reach

    float sideFade = 1.0 - smoothstep(0.86, 1.0, sideDist);
    float innerFade = smoothstep(0.0, 0.045, r);
    float outerFade = 1.0 - smoothstep(0.78, 1.0, r);
    float mask = sideFade * innerFade * outerFade;
    if (mask <= 0.002) discard;

    // Identify which of the 3 sectors (Links: u > 0.36, Midden: |u| <= 0.36, Rechts: u < -0.36)
    float wLeft = step(0.36, u);
    float wRight = step(0.36, -u);
    float wCenter = 1.0 - max(wLeft, wRight);

    float secGreen = uGreen.x * wLeft + uGreen.y * wCenter + uGreen.z * wRight;
    float secOrange = uOrange.x * wLeft + uOrange.y * wCenter + uOrange.z * wRight;
    float secRed = uRed.x * wLeft + uRed.y * wCenter + uRed.z * wRight;

    // Crisp fwidth-AA 3-part sector divider lines & outer frame lines (butter-smooth at every angle!)
    float fwU = max(fwidth(sideDist) * 1.25, 0.004);
    float fwR = max(fwidth(r) * 1.25, 0.004);
    float divGap = abs(sideDist - 0.36);
    float sectorLineA = 1.0 - smoothstep(0.004, 0.008 + fwU, divGap);
    float sectorLineB = 1.0 - smoothstep(0.004, 0.008 + fwU, abs(sideDist - 0.95));
    float sectorLines = max(sectorLineA * 0.72, sectorLineB * 0.75) * (1.0 - smoothstep(0.72, 0.99, r));

    // Radial tier masks: Inner Red (0..0.34), Mid Orange (0.34..0.67), Outer Green (0.67..1.0)
    float inRedBand = 1.0 - smoothstep(0.32, 0.36, r);
    float inOrangeBand = smoothstep(0.32, 0.36, r) * (1.0 - smoothstep(0.65, 0.69, r));
    float inGreenBand = smoothstep(0.65, 0.69, r);

    // Subtle distance band divider hairlines with smooth AA
    float bandLine1 = (1.0 - smoothstep(0.003, 0.008 + fwR, abs(r - 0.34))) * 0.35;
    float bandLine2 = (1.0 - smoothstep(0.003, 0.008 + fwR, abs(r - 0.67))) * 0.35;
    float bandGuides = max(bandLine1, bandLine2);

    // Unlit standby appearance: completely static, clean cool slate glass (zero animation!)
    vec3 unlitCol = vec3(0.42, 0.49, 0.60);
    float unlitAlpha = (0.10 * (1.0 - r * 0.45) + 0.19 * sectorLines + 0.08 * bandGuides) * mask;

    // Active PDC tier lighting inside this sector
    float redEnergy = secRed * inRedBand * mix(0.14, 1.0, uBlink);
    float orangeEnergy = secOrange * inOrangeBand * mix(0.74, 1.0, uOrangePulse);
    float greenEnergy = secGreen * inGreenBand * 0.92;

    // Soft color bleed near bumper for lit sectors
    float totalLit = clamp(redEnergy + orangeEnergy + greenEnergy, 0.0, 1.0);
    vec3 redCol = mix(uColorRed, uColorRedHot, 0.38 * uBlink) * (1.15 + 0.50 * uBlink);
    vec3 orangeCol = uColorOrange * (1.08 + 0.18 * uOrangePulse);
    vec3 greenCol = uColorGreen * 1.05;

    vec3 tierCol =
      redCol * redEnergy +
      orangeCol * orangeEnergy +
      greenCol * greenEnergy;

    vec3 normTierCol = totalLit > 0.001 ? tierCol / totalLit : unlitCol;
    float activeAlpha = (
      redEnergy * 0.46 +
      orangeEnergy * 0.32 +
      greenEnergy * 0.25 +
      sectorLines * (0.19 + 0.16 * max(secGreen, max(secOrange, secRed)))
    ) * mask;

    vec3 outCol = mix(unlitCol, normTierCol, clamp(totalLit * 1.15, 0.0, 1.0));
    float outAlpha = max(unlitAlpha, activeAlpha);

    gl_FragColor = vec4(outCol, clamp(outAlpha * uEndOpacity, 0.0, 0.85));
  }
`,qE=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vNormalView = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`,YE=`
  uniform vec3 uGreen;
  uniform vec3 uOrange;
  uniform vec3 uRed;
  uniform float uBlink;
  uniform float uOrangePulse;
  uniform float uEndOpacity;
  uniform float uTier; // 0 = Red (inner), 1 = Orange (mid), 2 = Green (outer)
  uniform float uRingSub; // 0 = inner of pair, 1 = outer of pair
  uniform vec3 uColorGreen;
  uniform vec3 uColorGreenHot;
  uniform vec3 uColorOrange;
  uniform vec3 uColorOrangeHot;
  uniform vec3 uColorRed;
  uniform vec3 uColorRedHot;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    if (uEndOpacity <= 0.005) discard;
    // vUv.x: 0 (-X right) -> 1 (+X left); u in [-1, 1]
    float u = vUv.x * 2.0 - 1.0;
    float sideDist = abs(u);
    float tipFade = 1.0 - smoothstep(0.93, 1.0, sideDist);

    // Clean fwidth-AA 3-part lateral PDC split between Links | Midden | Rechts
    float fwArc = max(fwidth(sideDist) * 1.25, 0.005);
    float gSplit = abs(sideDist - 0.36);
    float gapMask = smoothstep(0.017 - fwArc * 0.4, 0.022 + fwArc, gSplit);

    float alphaShape = tipFade * gapMask;
    if (alphaShape <= 0.01) discard;

    // Determine sector weight (Links: u > 0.36, Midden: |u| <= 0.36, Rechts: u < -0.36)
    float wLeft = step(0.36, u);
    float wRight = step(0.36, -u);
    float wCenter = 1.0 - max(wLeft, wRight);

    float litVal = 0.0;
    vec3 baseCol = uColorGreen;
    vec3 hotCol = uColorGreenHot;
    float animEnergy = 1.0;

    if (uTier < 0.5) {
      // INNER TIER: ROOD (blinks sharply!)
      litVal = uRed.x * wLeft + uRed.y * wCenter + uRed.z * wRight;
      baseCol = uColorRed;
      hotCol = uColorRedHot;
      animEnergy = uBlink;
    } else if (uTier < 1.5) {
      // MIDDLE TIER: ORANJE (warm steady glow with subtle amber breath)
      litVal = uOrange.x * wLeft + uOrange.y * wCenter + uOrange.z * wRight;
      baseCol = uColorOrange;
      hotCol = uColorOrangeHot;
      animEnergy = mix(0.76, 1.0, uOrangePulse);
    } else {
      // OUTER TIER: GROEN (clean steady safe green)
      litVal = uGreen.x * wLeft + uGreen.y * wCenter + uGreen.z * wRight;
      baseCol = uColorGreen;
      hotCol = uColorGreenHot;
      animEnergy = 0.94;
    }

    // 3D beveled sheen
    vec3 viewDir = normalize(vViewPos);
    float facing = abs(dot(normalize(vNormalView), viewDir));
    float bevelSheen = 0.66 + 0.34 * pow(clamp(facing, 0.0, 1.0), 0.7);

    // Unlit standby bar: crisp frosted slate glass (ZERO animation!)
    vec3 unlitCol = mix(vec3(0.27, 0.33, 0.43), vec3(0.48, 0.56, 0.68), bevelSheen);
    float unlitAlpha = (0.34 - uTier * 0.03 - uRingSub * 0.02) * alphaShape;

    // Active illuminated PDC bar
    vec3 litCore = mix(baseCol, hotCol, 0.42 * animEnergy);
    vec3 litCol = mix(baseCol * 0.28, litCore * (uTier < 0.5 ? 1.72 : 1.38), animEnergy);
    float litAlpha = mix(0.22, clamp(0.95 * bevelSheen, 0.0, 0.98), animEnergy) * alphaShape;

    vec3 outCol = mix(unlitCol, litCol, litVal);
    float outAlpha = mix(unlitAlpha, litAlpha, litVal);

    gl_FragColor = vec4(outCol, clamp(outAlpha * uEndOpacity, 0.0, 1.0));
  }
`,ZE=`
  uniform vec3 uGreen;
  uniform vec3 uOrange;
  uniform vec3 uRed;
  uniform float uBlink;
  uniform float uOrangePulse;
  uniform float uEndOpacity;
  uniform vec3 uColorGreen;
  uniform vec3 uColorOrange;
  uniform vec3 uColorRed;
  uniform vec3 uColorRedHot;

  varying vec2 vUv;

  void main() {
    if (uEndOpacity <= 0.005) discard;
    float u = vUv.x * 2.0 - 1.0;
    float sideFade = 1.0 - smoothstep(0.78, 1.0, abs(u));
    float heightFade = pow(1.0 - vUv.y, 1.9) * smoothstep(0.0, 0.14, vUv.y);
    float mask = sideFade * heightFade;
    if (mask <= 0.002) discard;

    float wLeft = step(0.36, u);
    float wRight = step(0.36, -u);
    float wCenter = 1.0 - max(wLeft, wRight);

    float sG = uGreen.x * wLeft + uGreen.y * wCenter + uGreen.z * wRight;
    float sO = uOrange.x * wLeft + uOrange.y * wCenter + uOrange.z * wRight;
    float sR = uRed.x * wLeft + uRed.y * wCenter + uRed.z * wRight;

    float anyLit = max(sG, max(sO, sR));
    if (anyLit <= 0.003) discard;

    vec3 col = uColorGreen * 1.05;
    float pulse = 0.72;
    col = mix(col, uColorOrange * 1.18, sO);
    pulse = mix(pulse, mix(0.68, 0.92, uOrangePulse), sO);
    col = mix(col, mix(uColorRed, uColorRedHot, 0.35 * uBlink) * (1.25 + 0.55 * uBlink), sR);
    pulse = mix(pulse, mix(0.10, 1.0, uBlink), sR);

    float alpha = (0.34 * pulse) * anyLit * mask * uEndOpacity;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.52));
  }
`,JE=`
  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    vNormalView = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`,KE=`
  uniform float uIntensity;
  uniform float uPulse;
  uniform float uIsHalo;
  uniform float uFrontWeight;
  uniform float uRearWeight;
  uniform float uUseLongitudinalGradient;
  uniform vec3 uGreen;   // (left, center, right) for bumper mode
  uniform vec3 uOrange;
  uniform vec3 uRed;
  uniform float uBlink;
  uniform float uOrangePulse;
  uniform vec3 uColorGreen;
  uniform vec3 uColorOrange;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorHot;

  varying vec2 vUv;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    if (uIntensity <= 0.003) discard;

    vec3 viewDir = normalize(vViewPos);
    float facing = abs(dot(normalize(vNormalView), viewDir));
    float radial = uIsHalo > 0.5
      ? pow(clamp(facing, 0.0, 1.0), 2.15)
      : pow(clamp(facing, 0.0, 1.0), 0.58);

    if (uUseLongitudinalGradient < 0.5) {
      // PER-SECTOR BUMPER CONTOUR: vUv.x 0.0..0.34 = Left (+X), 0.34..0.66 = Center, 0.66..1.0 = Right (-X)
      float wLeft = 1.0 - smoothstep(0.28, 0.38, vUv.x);
      float wRight = smoothstep(0.62, 0.72, vUv.x);
      float wCenter = clamp(1.0 - wLeft - wRight, 0.0, 1.0);
      float endTaper = smoothstep(0.0, 0.07, vUv.x) * (1.0 - smoothstep(0.93, 1.0, vUv.x));

      float sG = uGreen.x * wLeft + uGreen.y * wCenter + uGreen.z * wRight;
      float sO = uOrange.x * wLeft + uOrange.y * wCenter + uOrange.z * wRight;
      float sR = uRed.x * wLeft + uRed.y * wCenter + uRed.z * wRight;

      float localLit = max(sG, max(sO, sR)) * endTaper;
      if (localLit <= 0.004) discard;

      vec3 col = uColorGreen;
      float localPulse = 0.78;
      col = mix(col, uColorOrange, sO);
      localPulse = mix(localPulse, mix(0.68, 0.94, uOrangePulse), sO);
      col = mix(col, mix(uColorPrimary, uColorHot, uIsHalo > 0.5 ? 0.24 * uBlink : 0.52 * uBlink), sR);
      localPulse = mix(localPulse, mix(0.10, 1.0, uBlink), sR);

      float mult = uIsHalo > 0.5 ? 1.15 : 1.55;
      float baseAlpha = uIsHalo > 0.5 ? 0.36 : 0.78;
      float alpha = baseAlpha * localPulse * radial * localLit * uIntensity;
      gl_FragColor = vec4(col * mult, clamp(alpha, 0.0, 0.92));
      return;
    }

    // PER-SIDE FLANK CONTOUR (only front/rear corner on THAT specific side lights up!)
    float frontCorner = smoothstep(0.54, 0.94, vUv.x) * uFrontWeight;
    float rearCorner = smoothstep(0.46, 0.06, vUv.x) * uRearWeight;
    float ends = smoothstep(0.0, 0.06, vUv.x) * (1.0 - smoothstep(0.94, 1.0, vUv.x));
    float zoneMask = clamp(max(frontCorner, rearCorner), 0.0, 1.0) * ends;

    if (zoneMask <= 0.005) discard;

    vec3 col = mix(uColorPrimary, uColorHot, uIsHalo > 0.5 ? 0.22 * uPulse : 0.48 * uPulse);
    float mult = uIsHalo > 0.5 ? 1.12 : 1.48;
    float alpha = (uIsHalo > 0.5 ? 0.30 : 0.68) * uPulse * radial * zoneMask * uIntensity;
    gl_FragColor = vec4(col * mult, clamp(alpha, 0.0, 0.85));
  }
`;function ur(s,e,t,n,i){let r=s===1?Bn:$t,o=.89,a=Math.abs(e),l=e*o,c=.06+.5*Math.pow(a,2.35),u=r+s*(.07-c),d=e*.74,h=t*n,f=e*t*.32,g=l+Math.sin(d)*h+f,v=u+s*Math.cos(d)*h;return new P(g,i,v)}function zf(s,e,t,n=-1,i=1){let r=n===-1&&i===1?64:22,o=24,a=new Float32Array((r+1)*(o+1)*3),l=new Float32Array((r+1)*(o+1)*2);for(let d=0;d<=o;d++){let h=d/o;for(let f=0;f<=r;f++){let g=f/r,v=Z.lerp(n,i,g),p=(v+1)*.5,m=ur(s,v,h,e,t),E=d*(r+1)+f;a[E*3]=m.x,a[E*3+1]=m.y,a[E*3+2]=m.z,l[E*2]=p,l[E*2+1]=h}}let c=[];for(let d=0;d<o;d++)for(let h=0;h<r;h++){let f=d*(r+1)+h,g=f+1,v=(d+1)*(r+1)+h,p=v+1;s===1?c.push(f,v,p,f,p,g):c.push(f,p,v,f,g,p)}let u=new ut;return u.setAttribute("position",new lt(a,3)),u.setAttribute("uv",new lt(l,2)),u.setIndex(c),u.computeVertexNormals(),u}function $E(s,e,t,n,i,r,o){let l=Math.max(.01,e-t*.5),c=e+t*.5,u=r,d=r+n,h=[],f=[],g=[];for(let p=0;p<=76;p++){let m=p/76,E=(m*2-1)*o,y=ur(s,E,l,i,u),_=ur(s,E,c,i,u),b=ur(s,E,c-t*.08,i,d),S=ur(s,E,l+t*.08,i,d);if(h.push(y.x,y.y,y.z,_.x,_.y,_.z,b.x,b.y,b.z,S.x,S.y,S.z),f.push(m,0,m,.33,m,.66,m,1),p<76){let x=p*4,M=(p+1)*4;g.push(x+3,x+2,M+2,x+3,M+2,M+3),g.push(x+2,x+1,M+1,x+2,M+1,M+2),g.push(x+0,x+3,M+3,x+0,M+3,M+0)}}let v=new ut;return v.setAttribute("position",new ft(h,3)),v.setAttribute("uv",new ft(f,2)),v.setIndex(g),v.computeVertexNormals(),v}function jE(s,e,t,n,i){let o=new Float32Array(294),a=new Float32Array(196);for(let u=0;u<=48;u++){let d=u/48,h=(d*2-1)*.95,f=ur(s,h,e,t,n),g=ur(s,h,e*.72,t,i),v=u*2,p=u*2+1;o[v*3]=f.x,o[v*3+1]=f.y,o[v*3+2]=f.z,a[v*2]=d,a[v*2+1]=0,o[p*3]=g.x,o[p*3+1]=g.y,o[p*3+2]=g.z,a[p*2]=d,a[p*2+1]=1}let l=[];for(let u=0;u<48;u++){let d=u*2,h=d+1,f=(u+1)*2,g=f+1;l.push(d,f,g,d,g,h)}let c=new ut;return c.setAttribute("position",new lt(o,3)),c.setAttribute("uv",new lt(a,2)),c.setIndex(l),c.computeVertexNormals(),c}var QE=new De,e_=new De,Hs=new De,yc=new De;function Vf(s,e,t){let n=new Ht;n.name="AstraParkingSensorSystem",s.add(n);let i=new De(e||Bf),r=new De(t||kf),o=[],a=[],l=(E,y)=>{let _=new Kt({uniforms:{uIntensity:{value:0},uPulse:{value:1},uIsHalo:{value:E?1:0},uFrontWeight:{value:0},uRearWeight:{value:0},uUseLongitudinalGradient:{value:y?1:0},uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uColorGreen:{value:lr.clone()},uColorOrange:{value:cr.clone()},uColorPrimary:{value:i.clone()},uColorHot:{value:r.clone()}},vertexShader:JE,fragmentShader:KE,transparent:!0,depthWrite:!1,blending:E?Pn:Cn,side:Et});return a.push(_),_},c=(E,y)=>{let b=zf(E,2.18,.026);o.push(b);let S=new Kt({uniforms:{uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uColorGreen:{value:lr.clone()},uColorOrange:{value:cr.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:Gf,fragmentShader:XE,transparent:!0,depthWrite:!1,blending:Cn,side:Et,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});a.push(S);let x=new X(b,S);x.renderOrder=2,n.add(x);let M=[{r:.11,thick:.068,h:.032,span:.94,tier:0,sub:0},{r:.25,thick:.068,h:.03,span:.95,tier:0,sub:1},{r:.42,thick:.072,h:.027,span:.96,tier:1,sub:0},{r:.58,thick:.072,h:.025,span:.97,tier:1,sub:1},{r:.75,thick:.074,h:.022,span:.98,tier:2,sub:0},{r:.91,thick:.07,h:.019,span:.99,tier:2,sub:1}],C=[];M.forEach((ee,W)=>{let me=$E(E,ee.r,ee.thick,ee.h,2.18,.032,ee.span);o.push(me);let ue=new Kt({uniforms:{uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uTier:{value:ee.tier},uRingSub:{value:ee.sub},uColorGreen:{value:lr.clone()},uColorGreenHot:{value:uh.clone()},uColorOrange:{value:cr.clone()},uColorOrangeHot:{value:hh.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:qE,fragmentShader:YE,transparent:!0,depthWrite:!1,blending:Cn,side:Et});a.push(ue),C.push(ue);let V=new X(me,ue);V.renderOrder=3+W,n.add(V)});let T=jE(E,.1,2.18,.03,.32);o.push(T);let A=new Kt({uniforms:{uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uColorGreen:{value:lr.clone()},uColorOrange:{value:cr.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:Gf,fragmentShader:ZE,transparent:!0,depthWrite:!1,blending:Pn,side:Et});a.push(A);let I=new X(T,A);I.renderOrder=10,n.add(I);let O=l(!1,!1),L=l(!0,!1),B=l(!1,!1),q=l(!0,!1),G=[{zoneKey:`${y}-right`,uMin:-1,uMax:-_c},{zoneKey:`${y}-center`,uMin:-_c,uMax:_c},{zoneKey:`${y}-left`,uMin:_c,uMax:1}],re=[],Y=new hn({visible:!1,side:Et});a.push(Y);for(let ee of G){let W=zf(E,2.18,.06,ee.uMin,ee.uMax);o.push(W);let me=new X(W,Y);me.userData.pdcZone=ee.zoneKey,n.add(me),re.push(me)}return{fanMat:S,arcMats:C,veilMat:A,bumperCoreMat:O,bumperHaloMat:L,upperBumperCoreMat:B,upperBumperHaloMat:q,hitProxies:re}},u=c(1,"front"),d=c(-1,"rear"),h=[],f=[],g={intensity:0,color:i.clone(),zOffset:0},v=(E,y,_,b,S)=>{let x=Math.max(E.green.x,E.green.y,E.green.z),M=Math.max(E.orange.x,E.orange.y,E.orange.z),C=Math.max(E.red.x,E.red.y,E.red.z),T=Math.max(x,Math.max(M,C));b.copy(lr),S.copy(uh);let A=.85;return M>.001&&(b.lerp(cr,M),S.lerp(hh,M),A=Z.lerp(A,Z.lerp(.66,.96,_),M)),C>.001&&(b.lerp(i,C),S.lerp(r,C),A=Z.lerp(A,Z.lerp(.09,1,y),C)),{intensity:T,pulse:A,redPeak:C,orangePeak:M,greenPeak:x}},p=(E,y,_,b,S,x)=>{E.fanMat.uniforms.uGreen.value.copy(y.green),E.fanMat.uniforms.uOrange.value.copy(y.orange),E.fanMat.uniforms.uRed.value.copy(y.red),E.fanMat.uniforms.uBlink.value=b,E.fanMat.uniforms.uOrangePulse.value=S,E.fanMat.uniforms.uEndOpacity.value=x;for(let T=0;T<E.arcMats.length;T++){let A=E.arcMats[T];A.uniforms.uGreen.value.copy(y.green),A.uniforms.uOrange.value.copy(y.orange),A.uniforms.uRed.value.copy(y.red),A.uniforms.uBlink.value=b,A.uniforms.uOrangePulse.value=S,A.uniforms.uEndOpacity.value=x}E.veilMat.uniforms.uGreen.value.copy(y.green),E.veilMat.uniforms.uOrange.value.copy(y.orange),E.veilMat.uniforms.uRed.value.copy(y.red),E.veilMat.uniforms.uBlink.value=b,E.veilMat.uniforms.uOrangePulse.value=S,E.veilMat.uniforms.uEndOpacity.value=x;let M=v(y,b,S,QE,e_),C=(.35+.65*_)*x;for(let T of[E.bumperCoreMat,E.bumperHaloMat,E.upperBumperCoreMat,E.upperBumperHaloMat]){let A=T===E.upperBumperCoreMat||T===E.upperBumperHaloMat;T.uniforms.uIntensity.value=A?C*.55:C*.85,T.uniforms.uPulse.value=M.pulse,T.uniforms.uGreen.value.copy(y.green),T.uniforms.uOrange.value.copy(y.orange),T.uniforms.uRed.value.copy(y.red),T.uniforms.uBlink.value=b,T.uniforms.uOrangePulse.value=S,T.uniforms.uColorPrimary.value.copy(i),T.uniforms.uColorHot.value.copy(r)}return M},m=(E,y,_,b,S,x,M,C,T,A,I,O)=>{let L=Math.max(y,_,b)*I,B=Math.max(S,x,M)*O,q=Math.max(L,B),G=Math.max(_*I,x*O),re=Math.max(b*I,M*O);Hs.copy(lr),yc.copy(uh);let Y=.82;G>.001&&(Hs.lerp(cr,G),yc.lerp(hh,G),Y=Z.lerp(Y,Z.lerp(.66,.94,A),G)),re>.001&&(Hs.lerp(i,re),yc.lerp(r,re),Y=Z.lerp(Y,Z.lerp(.09,1,T),re));let ee=q*C*.72;for(let W=0;W<E.length;W++){let me=E[W];me.uniforms.uIntensity.value=ee,me.uniforms.uPulse.value=Y,me.uniforms.uFrontWeight.value=L,me.uniforms.uRearWeight.value=B,me.uniforms.uColorPrimary.value.copy(Hs),me.uniforms.uColorHot.value.copy(yc)}};return{group:n,hitProxies:[...u.hitProxies,...d.hitProxies],setVisible(E){n.visible=E,E||(g.intensity=0)},getLightSummary(){return g},setColors(E,y){i.set(E||Bf),r.set(y||kf);for(let _ of[u,d]){_.fanMat.uniforms.uColorRed.value.copy(i),_.fanMat.uniforms.uColorRedHot.value.copy(r),_.veilMat.uniforms.uColorRed.value.copy(i),_.veilMat.uniforms.uColorRedHot.value.copy(r);for(let b of _.arcMats)b.uniforms.uColorRed.value.copy(i),b.uniforms.uColorRedHot.value.copy(r)}},update(E,y,_,b,S=1,x=1){let M=WE(b),C=.5+.5*Math.sin(b*Math.PI*2*.5),T=p(u,E,_,M,C,S),A=p(d,y,_,M,C,x);m(h,E.green.x,E.orange.x,E.red.x,y.green.x,y.orange.x,y.red.x,_,M,C,S,x),m(f,E.green.z,E.orange.z,E.red.z,y.green.z,y.orange.z,y.red.z,_,M,C,S,x);let I=Math.max(T.orangePeak*S,A.orangePeak*x),O=Math.max(T.redPeak*S,A.redPeak*x),L=Math.max(T.intensity*S,A.intensity*x);Hs.copy(lr);let B=.84;I>.001&&(Hs.lerp(cr,I),B=Z.lerp(B,Z.lerp(.66,.96,C),I)),O>.001&&(Hs.lerp(i,O),B=Z.lerp(B,Z.lerp(.09,1,M),O)),g.color.copy(Hs),g.intensity=L*B*3.8,g.zOffset=(T.intensity*S-A.intensity*x)*2.35},dispose(){o.forEach(E=>E.dispose()),a.forEach(E=>E.dispose())}}}var dr=.06,fr=.785,va=.56,Sc=.64,Ai=.66,Zi=.365;function Qf(s,e,t,n=.006){let i=new Ht,r=new X(new Jt(s*.94,s*.96,n,36),t);r.rotation.x=Math.PI/2,r.position.z=-n*.5,i.add(r);let o=new hi;o.absarc(0,0,s,0,Math.PI*2,!1);let a=new Zs;a.absarc(0,0,s*.79,0,Math.PI*2,!0),o.holes.push(a);let l=new os(o,{depth:.008,bevelEnabled:!0,bevelThickness:.003,bevelSize:.0025,bevelSegments:3,curveSegments:40});i.add(new X(l,e));let c=s,u=new hi;u.moveTo(-c*1.24,c*.17),u.lineTo(c*.3,c*.2),u.lineTo(c*.02,-c*.02),u.lineTo(c*1.24,-c*.17),u.lineTo(-c*.3,-c*.2),u.lineTo(-c*.02,c*.02),u.closePath();let d=new os(u,{depth:.011,bevelEnabled:!0,bevelThickness:.003,bevelSize:.002,bevelSegments:2}),h=new X(d,e);return h.position.z=.001,i.add(h),i}function ep(s,e,t,n,i,r=.026){let o=new Ht,a=16,l=new It(s+.022,e+.016,r,a,1,1);l.translate(0,0,.008-r*.5);let c=l.attributes.position;for(let h=0;h<c.count;h++){let g=c.getX(h)/((s+.022)*.5);c.setZ(h,c.getZ(h)-t*g*g)}l.computeVertexNormals(),o.add(new X(l,n));let u=new wn(s,e,a,1),d=u.attributes.position;for(let h=0;h<d.count;h++){let g=d.getX(h)/((s+.022)*.5);d.setZ(h,.0098-t*g*g)}return u.computeVertexNormals(),o.add(new X(u,i)),o}function Wf(s=8,e="#0d1016"){let i=()=>{let x=document.createElement("canvas");return x.width=1024,x.height=1024,{canvas:x,ctx:x.getContext("2d")}},r=i(),o=i(),a=i(),l=i(),c=i(),u=r.ctx,d=o.ctx,h=a.ctx,f=l.ctx,g=c.ctx;u.fillStyle=e,u.fillRect(0,0,1024,1024),d.fillStyle="rgb(38, 38, 38)",d.fillRect(0,0,1024,1024),h.fillStyle="rgb(128, 128, 128)",h.fillRect(0,0,1024,1024),f.fillStyle="#ffffff",f.fillRect(0,0,1024,1024),g.fillStyle="#000000",g.fillRect(0,0,1024,1024);let v=x=>(1-x)*1024,p=x=>{x.beginPath(),x.moveTo(1024*.165,v(.545)),x.quadraticCurveTo(1024*.5,v(.505),1024*.835,v(.545)),x.quadraticCurveTo(1024*.865,v(.73),1024*.79,v(.905)),x.quadraticCurveTo(1024*.5,v(.94),1024*.21,v(.905)),x.quadraticCurveTo(1024*.135,v(.73),1024*.165,v(.545)),x.closePath()};u.save(),p(u),u.strokeStyle="#05070a",u.lineWidth=22,u.lineJoin="round",u.stroke(),u.restore(),d.save(),p(d),d.strokeStyle="rgb(140, 140, 140)",d.lineWidth=22,d.stroke(),d.restore(),f.save(),p(f),f.fillStyle="#000000",f.fill(),f.strokeStyle="#ffffff",f.lineWidth=10,f.lineJoin="round",f.stroke(),f.restore(),g.save(),p(g),g.fillStyle="#ffffff",g.fill(),g.restore(),u.fillStyle="#220407",u.fillRect(1024*.37,v(.968),1024*.26,14),u.strokeStyle="#07090d",u.lineWidth=3,u.strokeRect(1024*.37,v(.968),1024*.26,14),d.fillStyle="rgb(16, 16, 16)",d.fillRect(1024*.37,v(.968),1024*.26,14),u.fillStyle="rgba(5, 7, 10, 0.65)",u.beginPath(),u.moveTo(1024*.24,v(.28)),u.lineTo(1024*.76,v(.28)),u.lineTo(1024*.72,v(.06)),u.lineTo(1024*.28,v(.06)),u.closePath(),u.fill(),u.save(),u.fillStyle="#cfd8e4",u.font="600 22px sans-serif",u.textAlign="center",u.fillText("ASTRA",1024*.165,v(.285)),u.restore();let m=(x,M)=>{let C=new rn(x);return C.colorSpace=M?Gt:On,C.anisotropy=Math.max(1,s),C.needsUpdate=!0,C},E=m(r.canvas,!0),y=m(o.canvas,!1),_=m(a.canvas,!1),b=m(l.canvas,!1),S=m(c.canvas,!1);return{colorMap:E,roughnessMap:y,metalnessMap:_,opaqueAlphaMap:b,glassAlphaMap:S,dispose(){E.dispose(),y.dispose(),_.dispose(),b.dispose(),S.dispose()}}}function Xf(s,e=8){let i=document.createElement("canvas");i.width=1024,i.height=512;let r=i.getContext("2d"),o=r.createLinearGradient(0,0,0,512);if(o.addColorStop(0,"#5a050b"),o.addColorStop(.14,"#aa0d16"),o.addColorStop(.46,"#c8121b"),o.addColorStop(.76,"#8f0912"),o.addColorStop(1,"#440308"),r.fillStyle=o,r.fillRect(0,0,1024,512),s){let u=r.createRadialGradient(573.44,215.04,30.72,573.44,215.04,430.08);u.addColorStop(0,"rgba(255, 78, 38, 0.92)"),u.addColorStop(.38,"rgba(238, 28, 28, 0.78)"),u.addColorStop(.76,"rgba(186, 14, 22, 0.30)"),u.addColorStop(1,"rgba(140, 8, 16, 0.0)"),r.fillStyle=u,r.fillRect(0,0,1024,512*.76),r.fillStyle="rgba(42, 3, 7, 0.65)",r.fillRect(1024*.08,512*.67,1024*.88,512*.035);let d=r.createLinearGradient(0,512*.7,0,512*.88);d.addColorStop(0,"rgba(195, 118, 124, 0.58)"),d.addColorStop(.45,"rgba(225, 162, 168, 0.65)"),d.addColorStop(1,"rgba(130, 56, 64, 0.45)"),r.fillStyle=d,r.beginPath(),r.roundRect(1024*.14,512*.71,1024*.74,512*.14,14),r.fill()}else{let u=r.createLinearGradient(450.56,0,1024,0);u.addColorStop(0,"rgba(34, 2, 6, 0.0)"),u.addColorStop(.42,"rgba(44, 3, 8, 0.52)"),u.addColorStop(1,"rgba(30, 2, 5, 0.84)"),r.fillStyle=u,r.fillRect(1024*.44,0,1024*.56,512);let d=r.createRadialGradient(1024*.3,512*.4,1024*.03,1024*.3,512*.4,1024*.32);d.addColorStop(0,"rgba(255, 92, 42, 0.94)"),d.addColorStop(.32,"rgba(244, 34, 26, 0.82)"),d.addColorStop(.68,"rgba(196, 14, 22, 0.34)"),d.addColorStop(1,"rgba(140, 8, 16, 0.0)"),r.fillStyle=d,r.fillRect(0,0,1024,512*.76),r.fillStyle="rgba(38, 2, 6, 0.62)",r.fillRect(1024*.02,512*.65,1024*.62,512*.035);let h=r.createLinearGradient(0,512*.68,0,512*.84);h.addColorStop(0,"rgba(182, 88, 76, 0.52)"),h.addColorStop(.5,"rgba(212, 118, 96, 0.58)"),h.addColorStop(1,"rgba(110, 24, 28, 0.45)"),r.fillStyle=h,r.beginPath(),r.roundRect(1024*.06,512*.69,1024*.48,512*.13,14),r.fill()}let a=r.createLinearGradient(0,0,0,512*.14);a.addColorStop(0,"rgba(24, 2, 5, 0.82)"),a.addColorStop(1,"rgba(24, 2, 5, 0)"),r.fillStyle=a,r.fillRect(0,0,1024,512*.14);let l=r.createLinearGradient(0,512*.85,0,512);l.addColorStop(0,"rgba(24, 2, 5, 0)"),l.addColorStop(1,"rgba(24, 2, 5, 0.84)"),r.fillStyle=l,r.fillRect(0,512*.85,1024,512*.15);let c=new rn(i);return c.colorSpace=Gt,c.anisotropy=Math.max(1,e),c.needsUpdate=!0,c}function qf(s,e=8){let i=document.createElement("canvas");i.width=1024,i.height=512;let r=i.getContext("2d");r.fillStyle="#000000",r.fillRect(0,0,1024,512),r.globalCompositeOperation="lighter",r.save(),r.lineCap="round",r.lineJoin="round";let o=(f,g,v)=>{r.strokeStyle=`rgba(255, 0, 0, ${g})`,r.shadowColor=`rgba(255, 0, 0, ${g})`,r.shadowBlur=v,r.lineWidth=f,s?(r.beginPath(),r.moveTo(1024*.99,512*.25),r.quadraticCurveTo(1024*.56,512*.23,1024*.16,512*.44),r.quadraticCurveTo(1024*.28,512*.59,1024*.99,512*.57),r.stroke()):(r.beginPath(),r.moveTo(1024*.01,512*.25),r.quadraticCurveTo(1024*.34,512*.23,1024*.76,512*.37),r.quadraticCurveTo(1024*.44,512*.57,1024*.01,512*.57),r.stroke())};o(48,.3,26),o(20,.72,8),o(9,1,2);let a=s?r.createRadialGradient(1024*.58,512*.41,1024*.04,1024*.58,512*.41,1024*.42):r.createRadialGradient(1024*.28,512*.4,1024*.04,1024*.28,512*.4,1024*.36);a.addColorStop(0,"rgba(135, 0, 0, 0.58)"),a.addColorStop(.65,"rgba(95, 0, 0, 0.24)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=a,r.fillRect(0,512*.08,1024,512*.58),r.restore(),r.save();let l=s?1024*.58:1024*.29,c=512*.41,u=s?1024*.38:1024*.3,d=r.createRadialGradient(l,c,1024*.025,l,c,u);d.addColorStop(0,"rgba(0, 255, 0, 1.0)"),d.addColorStop(.36,"rgba(0, 238, 0, 0.84)"),d.addColorStop(.72,"rgba(0, 150, 0, 0.32)"),d.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=d,r.beginPath(),r.ellipse(l,c,u,512*.24,0,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(0, 255, 0, 0.28)",r.lineWidth=4;for(let f=.22;f<=.58;f+=.055)r.beginPath(),r.moveTo(s?1024*.2:1024*.04,512*f),r.lineTo(s?1024*.94:1024*.56,512*f),r.stroke();if(r.restore(),!s){r.save(),r.beginPath(),r.roundRect(1024*.055,512*.685,1024*.49,512*.142,16),r.clip();let f=r.createRadialGradient(1024*.29,512*.755,1024*.02,1024*.29,512*.755,1024*.28);f.addColorStop(0,"rgba(0, 0, 255, 1.0)"),f.addColorStop(.55,"rgba(0, 0, 240, 0.92)"),f.addColorStop(.88,"rgba(0, 0, 185, 0.68)"),f.addColorStop(1,"rgba(0, 0, 90, 0.30)"),r.fillStyle=f,r.fillRect(1024*.04,512*.67,1024*.52,512*.17),r.fillStyle="rgba(0, 0, 255, 0.26)";for(let g=.075;g<=.52;g+=.024)r.fillRect(1024*g,512*.69,1024*.009,512*.13);r.restore()}r.globalCompositeOperation="source-over";let h=new rn(i);return h.colorSpace=On,h.anisotropy=Math.max(1,e),h.needsUpdate=!0,h}function fh(s,e){let t={uTail:{value:.45},uBrake:{value:0},uTurn:{value:0}};return s.customProgramCacheKey=()=>"astra-taillight-optics-v1",s.onBeforeCompile=n=>{n.uniforms.uLampMask={value:e},n.uniforms.uTail=t.uTail,n.uniforms.uBrake=t.uBrake,n.uniforms.uTurn=t.uTurn,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uLampMask;
uniform float uTail;
uniform float uBrake;
uniform float uTurn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec3 lampMask = texture2D(uLampMask, vMapUv).rgb;
float turnCut = 1.0 - clamp(lampMask.b * uTurn * 0.88, 0.0, 0.88);
vec3 tailCol = vec3(1.00, 0.055, 0.035) * lampMask.r * uTail * 1.95 * turnCut;
vec3 brakeCol = vec3(1.12, 0.085, 0.025) * lampMask.g * uBrake * 3.10 * turnCut;
vec3 turnCol = vec3(1.00, 0.41, 0.015) * lampMask.b * uTurn * 3.40;
totalEmissiveRadiance += tailCol + brakeCol + turnCol;`)},t}function $n(s,e,t){let n=0,i=1;for(let r=0;r<16;r++){let o=.5*(n+i);zt(1,e,o).y<t?n=o:i=o}return zt(s,e,.5*(n+i))}var ph=null;function t_(){if(ph)return ph;let s=42,e=42,t=[];for(let i=0;i<=s;i++){let r=Z.lerp($t,tn+.03,i/s),o=[];for(let a=0;a<=e;a++){let l=Z.lerp(.18,1,a/e);o.push(zt(1,r,l))}t.push(o)}let n=[];for(let i=0;i<s;i++)for(let r=0;r<e;r++)n.push([t[i][r],t[i+1][r],t[i+1][r+1]]),n.push([t[i][r],t[i+1][r+1],t[i][r+1]]);return ph=n,n}var Yf=new Fr(new P,new P(0,0,1)),mh=new P;function Yi(s,e,t,n){let i=t_();Yf.origin.set(Math.max(5e-4,e),t,-3.5);let r=1/0,o=!1;for(let a=0;a<i.length;a++){let[l,c,u]=i[a];Yf.intersectTriangle(l,c,u,!1,mh)&&mh.z<r&&(r=mh.z,o=!0)}return o?new P(s*e,t,Math.min(n,r)):$n(s,n,t)}var tp=.714,np=.856;function Zf(s,e){let i=tn+.005,r=-1.84,o=new Float32Array(493*3),a=new Float32Array(493*2),l=[];for(let v=0;v<=28;v++){let p=v/28,m=Z.lerp(i,r,Math.pow(p,.92)),E=np+.03*Math.sin(Math.pow(p,.72)*Math.PI*.92)+.005*p,y=-.022*Math.sin(Math.min(1,p/.45)*Math.PI),_=.13*Math.pow(p,2.05),b=tp+y+_,S=1-.68*Math.pow(p,3.8),x=.5*(E+b),M=.5*Math.max(.016,E-b)*S,C=[];for(let T=0;T<=16;T++){let A=T/16,I=x+(A*2-1)*M;C.push($n(s,m,I))}l.push(C)}let c=new P,u=new P,d=new P;for(let v=0;v<=28;v++){let p=v/28,m=Math.max(0,v-1),E=Math.min(28,v+1);for(let y=0;y<=16;y++){let _=y/16,b=Math.max(0,y-1),S=Math.min(16,y+1);c.subVectors(l[E][y],l[m][y]),u.subVectors(l[v][S],l[v][b]),s===1?d.crossVectors(u,c).normalize():d.crossVectors(c,u).normalize();let x=Math.sin(Math.min(1,p*.92+.08)*Math.PI),M=Math.sin(_*Math.PI),C=.01+.012*Math.pow(Math.max(0,x*M),.65),T=l[v][y].clone().addScaledVector(d,C),A=v*17+y;o[A*3]=T.x,o[A*3+1]=T.y,o[A*3+2]=T.z,a[A*2]=p,a[A*2+1]=_}}let h=[];for(let v=0;v<28;v++)for(let p=0;p<16;p++){let m=v*17+p,E=(v+1)*17+p,y=v*17+(p+1),_=(v+1)*17+(p+1);s===1?h.push(m,y,_,m,_,E):h.push(m,_,y,m,E,_)}let f=new ut;f.setAttribute("position",new lt(o,3)),f.setAttribute("uv",new lt(a,2)),f.setIndex(h),f.computeVertexNormals();let g=new X(f,e);return g.castShadow=!0,g}function Jf(s,e,t){let r=tn-.002,o=new Float32Array(391*3),a=new Float32Array(391*2),l=[];for(let g=0;g<=22;g++){let v=g/22,p=Z.lerp(.72,tp,v),m=Z.lerp(.824,np,Math.pow(v,.88)),E=Math.pow(Math.sin(Math.min(1,v/.1)*Math.PI*.5),.45),y=.5*(p+m),_=.5*(m-p)*(.78+.22*E),b=y-_,S=y+_,x=[];for(let M=0;M<=16;M++){let C=M/16,T=Z.lerp(b,S,C),A=Z.lerp(.285,.325,C),I=$n(1,r,T),O=Z.lerp(A,I.x,v);x.push(Yi(s,O,T,r))}l.push(x)}for(let g=0;g<2;g++){let v=l.map(p=>p.map(m=>m.z));for(let p=1;p<22;p++)for(let m=1;m<16;m++)v[p][m]=.5*l[p][m].z+.125*(l[p-1][m].z+l[p+1][m].z+l[p][m-1].z+l[p][m+1].z);for(let p=1;p<22;p++)for(let m=1;m<16;m++)l[p][m].z=v[p][m]}let c=new P,u=new P,d=new P;for(let g=0;g<=22;g++){let v=g/22,p=Math.max(0,g-1),m=Math.min(22,g+1);for(let E=0;E<=16;E++){let y=E/16,_=Math.max(0,E-1),b=Math.min(16,E+1);c.subVectors(l[m][E],l[p][E]),u.subVectors(l[g][b],l[g][_]),s===1?d.crossVectors(u,c).normalize():d.crossVectors(c,u).normalize();let S=Math.sin(Math.min(1,v*.9+.08)*Math.PI*.92),x=Math.sin(y*Math.PI),M=.01+.011*Math.pow(Math.max(0,S*x),.65),C=l[g][E].clone().addScaledVector(d,M).sub(e),T=g*17+E;o[T*3]=C.x,o[T*3+1]=C.y,o[T*3+2]=C.z,a[T*2]=v,a[T*2+1]=y}}let h=[];for(let g=0;g<22;g++)for(let v=0;v<16;v++){let p=g*17+v,m=(g+1)*17+v,E=g*17+(v+1),y=(g+1)*17+(v+1);s===1?h.push(p,E,y,p,y,m):h.push(p,y,E,p,m,y)}let f=new ut;return f.setAttribute("position",new lt(o,3)),f.setAttribute("uv",new lt(a,2)),f.setIndex(h),f.computeVertexNormals(),new X(f,t)}function n_(s=8){let n=document.createElement("canvas");n.width=1024,n.height=512;let i=n.getContext("2d"),r=i.createLinearGradient(0,0,1024,512);r.addColorStop(0,"#10141c"),r.addColorStop(.28,"#232a36"),r.addColorStop(.65,"#191f2a"),r.addColorStop(1,"#0c0f15"),i.fillStyle=r,i.fillRect(0,0,1024,512);let o=i.createLinearGradient(1024*.04,512*.45,1024*.92,512*.88);o.addColorStop(0,"#c2ccd8"),o.addColorStop(.35,"#eef3f9"),o.addColorStop(.7,"#9ba6b5"),o.addColorStop(1,"#4a5566"),i.fillStyle=o,i.beginPath(),i.moveTo(1024*.04,512*.84),i.quadraticCurveTo(1024*.36,512*.94,1024*.88,512*.72),i.lineTo(1024*.94,512*.44),i.quadraticCurveTo(1024*.56,512*.62,1024*.08,512*.52),i.closePath(),i.fill();let a=i.createRadialGradient(1024*.21,512*.56,12,1024*.21,512*.56,115);a.addColorStop(0,"#ffffff"),a.addColorStop(.26,"#d9e3f0"),a.addColorStop(.58,"#8a96a8"),a.addColorStop(.85,"#3b4454"),a.addColorStop(1,"#141923"),i.fillStyle=a,i.beginPath(),i.ellipse(1024*.21,512*.56,118,96,-.08,0,Math.PI*2),i.fill(),i.fillStyle="#dfe7f2",i.beginPath(),i.arc(1024*.21,512*.56,20,0,Math.PI*2),i.fill(),i.strokeStyle="#536073",i.lineWidth=4,i.stroke();let l=i.createLinearGradient(1024*.34,512*.24,1024*.56,512*.78);l.addColorStop(0,"#f4f8ff"),l.addColorStop(.32,"#b9c5d4"),l.addColorStop(.68,"#536072"),l.addColorStop(1,"#d5dfec"),i.fillStyle=l,i.beginPath(),i.ellipse(1024*.45,512*.51,134,112,-.1,0,Math.PI*2),i.fill(),i.fillStyle="#0a0e16",i.beginPath(),i.ellipse(1024*.45,512*.51,90,78,-.1,0,Math.PI*2),i.fill(),i.strokeStyle="#e5eef8",i.lineWidth=10,i.beginPath(),i.ellipse(1024*.45,512*.51,78,68,-.1,0,Math.PI*2),i.stroke();let c=i.createRadialGradient(1024*.43,512*.46,8,1024*.45,512*.51,66);c.addColorStop(0,"#e8f5ff"),c.addColorStop(.28,"#84b4df"),c.addColorStop(.62,"#21344d"),c.addColorStop(1,"#090e18"),i.fillStyle=c,i.beginPath(),i.ellipse(1024*.45,512*.51,66,58,-.1,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255, 255, 255, 0.92)",i.beginPath(),i.ellipse(1024*.425,512*.44,16,10,-.35,0,Math.PI*2),i.fill();let u=i.createLinearGradient(1024*.62,512*.22,1024*.96,512*.66);u.addColorStop(0,"#ced8e6"),u.addColorStop(.45,"#9aa6b8"),u.addColorStop(.85,"#596578"),u.addColorStop(1,"#2a3240"),i.fillStyle=u,i.beginPath(),i.moveTo(1024*.61,512*.34),i.quadraticCurveTo(1024*.78,512*.22,1024*.96,512*.38),i.lineTo(1024*.92,512*.64),i.quadraticCurveTo(1024*.75,512*.72,1024*.6,512*.64),i.closePath(),i.fill(),i.strokeStyle="rgba(245, 250, 255, 0.48)",i.lineWidth=4;for(let f=.64;f<=.92;f+=.032)i.beginPath(),i.moveTo(1024*f,512*.28),i.lineTo(1024*(f-.025),512*.66),i.stroke();i.save(),i.shadowColor="rgba(220, 238, 255, 0.85)",i.shadowBlur=16,i.strokeStyle="#f4f9ff",i.lineCap="round",i.lineJoin="round",i.lineWidth=22,i.beginPath(),i.moveTo(1024*.05,512*.72),i.lineTo(1024*.14,512*.28),i.quadraticCurveTo(1024*.42,512*.15,1024*.88,512*.24),i.stroke(),i.shadowBlur=4,i.strokeStyle="#d8e3f0",i.lineWidth=10,i.beginPath(),i.moveTo(1024*.08,512*.84),i.quadraticCurveTo(1024*.48,512*.86,1024*.88,512*.66),i.stroke(),i.restore();let d=i.createLinearGradient(1024*.15,0,1024*.75,512*.55);d.addColorStop(0,"rgba(255,255,255,0.22)"),d.addColorStop(.4,"rgba(255,255,255,0.06)"),d.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=d,i.fillRect(0,0,1024,512*.55),i.strokeStyle="#07090d",i.lineWidth=16,i.strokeRect(0,0,1024,512);let h=new rn(n);return h.colorSpace=Gt,h.anisotropy=Math.max(1,s),h.needsUpdate=!0,h}function i_(s=8){let n=document.createElement("canvas");n.width=1024,n.height=512;let i=n.getContext("2d");i.fillStyle="#000000",i.fillRect(0,0,1024,512),i.globalCompositeOperation="lighter",i.save(),i.lineCap="round",i.lineJoin="round";let r=(u,d,h)=>{i.strokeStyle=`rgba(255, 0, 0, ${d})`,i.shadowColor=`rgba(255, 0, 0, ${d})`,i.shadowBlur=h,i.lineWidth=u,i.beginPath(),i.moveTo(1024*.05,512*.72),i.lineTo(1024*.14,512*.28),i.quadraticCurveTo(1024*.42,512*.15,1024*.88,512*.24),i.stroke()};r(42,.26,22),r(22,.82,8),r(11,1,2),i.restore(),i.save();let o=i.createRadialGradient(1024*.45,512*.51,6,1024*.45,512*.51,118);o.addColorStop(0,"rgba(0, 255, 0, 1.0)"),o.addColorStop(.4,"rgba(0, 250, 0, 0.94)"),o.addColorStop(.56,"rgba(0, 175, 0, 0.48)"),o.addColorStop(.84,"rgba(0, 85, 0, 0.18)"),o.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=o,i.beginPath(),i.ellipse(1024*.45,512*.51,128,106,-.1,0,Math.PI*2),i.fill();let a=i.createRadialGradient(1024*.21,512*.56,10,1024*.21,512*.56,110);a.addColorStop(0,"rgba(0, 255, 0, 1.0)"),a.addColorStop(.48,"rgba(0, 220, 0, 0.78)"),a.addColorStop(.82,"rgba(0, 110, 0, 0.28)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=a,i.beginPath(),i.ellipse(1024*.21,512*.56,112,92,-.08,0,Math.PI*2),i.fill(),i.restore(),i.save(),i.beginPath(),i.moveTo(1024*.615,512*.34),i.quadraticCurveTo(1024*.78,512*.225,1024*.955,512*.38),i.lineTo(1024*.915,512*.64),i.quadraticCurveTo(1024*.75,512*.715,1024*.605,512*.64),i.closePath(),i.clip();let l=i.createRadialGradient(1024*.76,512*.46,12,1024*.76,512*.46,1024*.2);l.addColorStop(0,"rgba(0, 0, 255, 1.0)"),l.addColorStop(.55,"rgba(0, 0, 235, 0.88)"),l.addColorStop(.88,"rgba(0, 0, 175, 0.58)"),l.addColorStop(1,"rgba(0, 0, 95, 0.24)"),i.fillStyle=l,i.fillRect(1024*.58,512*.2,1024*.4,512*.55),i.strokeStyle="rgba(0, 0, 255, 0.34)",i.lineWidth=6;for(let u=.64;u<=.92;u+=.032)i.beginPath(),i.moveTo(1024*u,512*.26),i.lineTo(1024*(u-.025),512*.68),i.stroke();i.restore(),i.globalCompositeOperation="source-over";let c=new rn(n);return c.colorSpace=On,c.anisotropy=Math.max(1,s),c.needsUpdate=!0,c}function Kf(s,e){let t={uDrl:{value:.7},uLowBeam:{value:.4},uHighBeam:{value:0},uTurn:{value:0}};return s.customProgramCacheKey=()=>"astra-headlight-optics-v1",s.onBeforeCompile=n=>{n.uniforms.uLampMask={value:e},n.uniforms.uDrl=t.uDrl,n.uniforms.uLowBeam=t.uLowBeam,n.uniforms.uHighBeam=t.uHighBeam,n.uniforms.uTurn=t.uTurn,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uLampMask;
uniform float uDrl;
uniform float uLowBeam;
uniform float uHighBeam;
uniform float uTurn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec3 lampMask = texture2D(uLampMask, vMapUv).rgb;
float hbZone = smoothstep(0.35, 0.29, vMapUv.x);
float projZone = 1.0 - hbZone;
vec3 drlCol = vec3(0.88, 0.95, 1.05) * lampMask.r * uDrl * 2.25;
vec3 lowCol = vec3(0.92, 0.97, 1.08) * lampMask.g * projZone * uLowBeam * 3.15;
vec3 highCol = vec3(1.02, 0.99, 0.93) * lampMask.g * hbZone * (uLowBeam * 0.36 + uHighBeam * 3.25);
vec3 turnCol = vec3(1.00, 0.43, 0.015) * lampMask.b * uTurn * 3.45;
totalEmissiveRadiance += drlCol + lowCol + highCol + turnCol;`)},t}function $f(s,e){let o=new Float32Array(1479),a=new Float32Array(493*2),l=[];for(let v=0;v<=28;v++){let p=v/28,m=Math.pow(p,.88),E=Z.lerp(2.255,1.66,m),y=.518+.03*Math.sin(p*Math.PI*.65)+.215*Math.pow(p,1.85),_=.618+.145*Math.sin(Math.pow(p,.72)*Math.PI*.58),b=1-.3*Math.pow(1-p,4.2),S=1-.86*Math.pow(p,3.8),x=.5*(_+y),M=.5*Math.max(.012,_-y)*b*S,C=[];for(let T=0;T<=16;T++){let A=T/16,I=x+(A*2-1)*M;C.push($n(s,E,I))}l.push(C)}let c=new P,u=new P,d=new P;for(let v=0;v<=28;v++){let p=v/28,m=Math.max(0,v-1),E=Math.min(28,v+1);for(let y=0;y<=16;y++){let _=y/16,b=Math.max(0,y-1),S=Math.min(16,y+1);c.subVectors(l[E][y],l[m][y]),u.subVectors(l[v][S],l[v][b]),s===1?d.crossVectors(c,u).normalize():d.crossVectors(u,c).normalize();let x=Math.sin(p*Math.PI),M=Math.sin(_*Math.PI),C=.006+.015*Math.pow(x*M,.65),T=l[v][y].clone().addScaledVector(d,C),A=v*17+y;o[A*3]=T.x,o[A*3+1]=T.y,o[A*3+2]=T.z,a[A*2]=p,a[A*2+1]=_}}let h=[];for(let v=0;v<28;v++)for(let p=0;p<16;p++){let m=v*17+p,E=(v+1)*17+p,y=v*17+(p+1),_=(v+1)*17+(p+1);s===1?h.push(m,E,_,m,_,y):h.push(m,_,E,m,y,_)}let f=new ut;f.setAttribute("position",new lt(o,3)),f.setAttribute("uv",new lt(a,2)),f.setIndex(h),f.computeVertexNormals();let g=new X(f,e);return g.castShadow=!0,g}function s_(s=8){let n=document.createElement("canvas");n.width=512,n.height=256;let i=n.getContext("2d");i.fillStyle="#050608",i.fillRect(0,0,512,256),i.strokeStyle="#252b36",i.lineWidth=3;let r=16,o=10;for(let l=-1;l<=Math.ceil(256/(o*1.5))+1;l++){let c=l*o*1.5,u=l%2===0?0:r;for(let d=-1;d<=Math.ceil(512/(r*2))+1;d++){let h=d*r*2+u;i.beginPath();for(let f=0;f<6;f++){let g=f/6*Math.PI*2+Math.PI/6,v=h+Math.cos(g)*(r*.92),p=c+Math.sin(g)*(o*.92);f===0?i.moveTo(v,p):i.lineTo(v,p)}i.closePath(),i.stroke()}}i.strokeStyle="#0b0e14",i.lineWidth=10,i.strokeRect(0,0,512,256);let a=new rn(n);return a.colorSpace=Gt,a.anisotropy=Math.max(1,s),a.needsUpdate=!0,a}function r_(s=8){let n=document.createElement("canvas");n.width=512,n.height=256;let i=n.getContext("2d");i.fillStyle="#050608",i.fillRect(0,0,512,256),i.strokeStyle="#151920",i.lineWidth=2;for(let a=0;a<=512;a+=14)i.beginPath(),i.moveTo(a,0),i.lineTo(a,256),i.stroke();let r=5;for(let a=1;a<r;a++){let l=a/r*256,c=i.createLinearGradient(0,l-11,0,l+11);c.addColorStop(0,"#090b0f"),c.addColorStop(.35,"#222731"),c.addColorStop(.55,"#191d26"),c.addColorStop(1,"#050608"),i.fillStyle=c,i.fillRect(0,l-10,512,20)}i.strokeStyle="#141820",i.lineWidth=14,i.strokeRect(0,0,512,256);let o=new rn(n);return o.colorSpace=Gt,o.anisotropy=Math.max(1,s),o.needsUpdate=!0,o}function o_(s=8){let n=document.createElement("canvas");n.width=256,n.height=256;let i=n.getContext("2d");i.fillStyle="#090b0f",i.fillRect(0,0,256,256),i.strokeStyle="#1c212b",i.lineWidth=6;for(let l=36;l<226;l+=28)i.beginPath(),i.moveTo(10,l),i.lineTo(256*.42,l),i.stroke();let r=i.createLinearGradient(256*.24,256*.2,256*.9,256*.84);r.addColorStop(0,"#a6b3c4"),r.addColorStop(.32,"#f2f6fc"),r.addColorStop(.58,"#c8d3e2"),r.addColorStop(.84,"#6d798b"),r.addColorStop(1,"#262d38"),i.fillStyle=r,i.beginPath(),i.moveTo(256*.26,256*.8),i.lineTo(256*.34,256*.34),i.quadraticCurveTo(256*.64,256*.14,256*.9,256*.22),i.lineTo(256*.84,256*.78),i.quadraticCurveTo(256*.56,256*.88,256*.26,256*.8),i.closePath(),i.fill();let o=i.createRadialGradient(256*.58,256*.5,6,256*.58,256*.5,56);o.addColorStop(0,"#ffffff"),o.addColorStop(.45,"#dfe7f2"),o.addColorStop(1,"rgba(130, 145, 165, 0)"),i.fillStyle=o,i.beginPath(),i.arc(256*.58,256*.5,56,0,Math.PI*2),i.fill(),i.strokeStyle="#06070a",i.lineWidth=14,i.strokeRect(0,0,256,256);let a=new rn(n);return a.colorSpace=Gt,a.anisotropy=Math.max(1,s),a.needsUpdate=!0,a}function jf(s=8,e=!1){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;let o=r.getContext("2d");if(e){i.fillStyle="#343a46",i.fillRect(0,0,512,512),o.fillStyle="rgb(112, 112, 112)",o.fillRect(0,0,512,512);let u=6;for(let d=0;d<512;d+=u)for(let h=0;h<512;h+=u){let g=Math.floor(h/(u*4))%2===0?(h+d)/u:(h-d+512)/u,v=Math.sin(g*1.25),p=(Math.sin(h*12.9898+d*78.233)*43758.5453%1+1)%1,m=h/u%2===0&&d/u%2===0,E=Math.round(46+(m?18:6)+v*5.5+p*7);i.fillStyle=`rgb(${E}, ${E+3}, ${E+8})`,i.fillRect(h,d,u-1,u-1);let y=Math.round(92+(m?98:26)+v*28+p*24);o.fillStyle=`rgb(${y}, ${y}, ${y})`,o.fillRect(h,d,u-1,u-1)}for(let d=1;d<=3;d++){let h=d/4*512,f=i.createLinearGradient(0,h-11,0,h+11);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(.5,"rgba(10,12,16,0.58)"),f.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=f,i.fillRect(0,h-11,512,22),o.fillStyle="rgb(30, 30, 30)",o.fillRect(0,h-2,512,4)}}else{i.fillStyle="#0d0f14",i.fillRect(0,0,512,512),o.fillStyle="rgb(120, 120, 120)",o.fillRect(0,0,512,512);let u=8;for(let d=0;d<512;d+=u)for(let h=0;h<512;h+=u){let f=(Math.sin(h*19.31+d*47.17)*43758.5453%1+1)%1,g=(Math.sin(h*37.7+d*13.9)*24634.6345%1+1)%1,v=h+(f-.5)*3+u*.5,p=d+(g-.5)*3+u*.5,m=2.6+f*1.4,E=Math.round(11+f*8);i.fillStyle=`rgb(${E}, ${E+1}, ${E+3})`,i.beginPath(),i.arc(v,p,m,0,Math.PI*2),i.fill();let y=Math.round(135+f*68);o.fillStyle=`rgb(${y}, ${y}, ${y})`,o.beginPath(),o.arc(v,p,m*.88,0,Math.PI*2),o.fill()}i.strokeStyle="rgba(0, 0, 0, 0.65)",i.lineWidth=3,i.beginPath(),i.moveTo(16,0),i.lineTo(16,512),i.moveTo(496,0),i.lineTo(496,512),i.stroke(),i.fillStyle="rgba(155, 165, 182, 0.34)";for(let d=6;d<512;d+=14)i.fillRect(10,d,2,7),i.fillRect(500,d,2,7)}let a=e?4:5,l=new rn(n);l.colorSpace=Gt,l.wrapS=Yn,l.wrapT=Yn,l.repeat.set(a,a),l.anisotropy=Math.max(1,s),l.needsUpdate=!0;let c=new rn(r);return c.colorSpace=On,c.wrapS=Yn,c.wrapT=Yn,c.repeat.set(a,a),c.anisotropy=Math.max(1,s),c.needsUpdate=!0,{colorMap:l,bumpMap:c,dispose(){l.dispose(),c.dispose()}}}function a_(s=8){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");n.fillStyle="#242832",n.fillRect(0,0,256,256);for(let r=0;r<256;r+=4)n.fillStyle=r%8===0?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.12)",n.fillRect(0,r,256,2);for(let r=0;r<256;r+=4)n.fillStyle=r%8===0?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.10)",n.fillRect(r,0,2,256);for(let r=0;r<256;r+=6)for(let o=0;o<256;o+=6){let a=(Math.sin(o*39.346+r*11.135)*24634.6345%1+1)%1;n.fillStyle=a>.5?"rgba(210, 218, 232, 0.035)":"rgba(8, 10, 14, 0.06)",n.fillRect(o,r,3,3)}let i=new rn(t);return i.colorSpace=Gt,i.wrapS=Yn,i.wrapT=Yn,i.repeat.set(6,6),i.anisotropy=Math.max(1,s),i.needsUpdate=!0,i}function l_(s){let n=bn-si-.015,i=new Float32Array(627*3);for(let l=0;l<=56;l++){let c=l/56*2-1,u=c>=0?1:-1,d=Math.abs(c),h=Z.lerp($t,n,Math.pow(d,1.55)),f=Z.lerp(.165,.075,Math.pow(d,1.4));for(let g=0;g<=10;g++){let v=g/10,p;if(v>=.3){let E=(v-.3)/.7,y=Z.lerp(0,f,E);p=zt(u,h,y);let _=new P(p.x*.9,-.08,h<-1.9?-.95:-.15).normalize();p.addScaledVector(_,.0045)}else{let E=1-v/.3,y=zt(u,h,0);p=new P(y.x*Z.lerp(1,.64,E),Z.lerp(y.y-.004,.174,E),Z.lerp(y.z,Math.min(n,y.z+.18),E))}let m=l*11+g;i[m*3]=p.x,i[m*3+1]=p.y,i[m*3+2]=p.z}}let r=[];for(let l=0;l<56;l++)for(let c=0;c<10;c++){let u=l*11+c,d=(l+1)*11+c,h=l*11+(c+1),f=(l+1)*11+(c+1);r.push(u,h,f,u,f,d)}let o=new ut;o.setAttribute("position",new lt(i,3)),o.setIndex(r),o.computeVertexNormals();let a=new X(o,s);return a.castShadow=!0,a.receiveShadow=!0,a}function c_(s,e,t){let n=new Ht,i=44,r=s*.648,o=.174,a=[],l=[];for(let v=0;v<=i;v++){let p=v/i*Math.PI,m=e-Math.cos(p)*(si-.001),E=Ec(m),y=zt(s,m,E),_=new P(y.x-s*.003,Math.max(o,y.y),y.z),b=new P(r,Math.max(o,y.y),y.z);a.push(_),l.push(b)}let c=new Float32Array((i+1)*2*3),u=[];for(let v=0;v<=i;v++){let p=a[v],m=l[v];if(c[v*6]=p.x,c[v*6+1]=p.y,c[v*6+2]=p.z,c[v*6+3]=m.x,c[v*6+4]=m.y,c[v*6+5]=m.z,v<i){let E=v*2,y=v*2+1,_=(v+1)*2,b=(v+1)*2+1;u.push(E,_,b,E,b,y)}}let d=new ut;d.setAttribute("position",new lt(c,3)),d.setIndex(u),d.computeVertexNormals(),n.add(new X(d,t));let h=[],f=new P(r,o,e);for(let v=0;v<i;v++){let p=l[v],m=l[v+1];h.push(f.x,f.y,f.z,p.x,p.y,p.z,m.x,m.y,m.z)}let g=new ut;return g.setAttribute("position",new ft(h,3)),g.computeVertexNormals(),n.add(new X(g,t)),n}function gh(s,e,t,n=.013,i=.042){let r=new mn(e,!0,"catmullrom",.14),o=new on(r,144,n,10,!0),a=new on(r,144,i,12,!0),l=new X(o,t.coreMaterial);l.renderOrder=12;let c=new X(a,t.haloMaterial);c.renderOrder=13,s.add(l,c)}var ga=-1.24,xa=.28,hr=.858;function u_(s,e,t,n,i){let r=new Ht,o=s.length,a=e.length,l=a*2-1,c=new Float32Array(o*l*3),u=new Float32Array(o*l*2);for(let x=0;x<o;x++){let M=s[x],C=Ec(M);for(let T=0;T<l;T++){let A,I;T<a-1?(A=-1,I=e[T]):T===a-1?(A=1,I=1):(A=1,I=e[2*(a-1)-T]);let O=C>0&&I<va?Z.lerp(C,va,I/va):I,L=zt(A,M,O),B=x*l+T;c[B*3]=L.x,c[B*3+1]=L.y,c[B*3+2]=L.z,u[B*2]=(M-$t)/(Bn-$t),u[B*2+1]=O}}let d=[],h=[],f=[];for(let x=0;x<o-1;x++){let M=.5*(s[x]+s[x+1]);for(let C=0;C<l-1;C++){let T=C<a-1,A=T?e[C]:e[2*(a-1)-C],I=T?e[C+1]:e[2*(a-1)-(C+1)],O=.5*(A+I),L=M>Xi&&M<cs&&O>dr&&O<fr,B=M>us&&M<qi&&O>dr&&O<fr,q=M>Kr&&M<vc&&O>Sc,G=M<Jn&&O>Ai||M<tn&&O>Zi;if(L||B||q||G)continue;let re=x*l+C,Y=(x+1)*l+C,ee=x*l+(C+1),W=(x+1)*l+(C+1);d.push(re,W,ee,re,Y,W),M>ga&&M<xa&&O>hr?f.push(re,W,ee,re,Y,W):h.push(re,W,ee,re,Y,W)}}let g=new lt(c,3),v=new lt(u,2),p=new ut;p.setAttribute("position",g),p.setAttribute("uv",v),p.setIndex(d),p.computeVertexNormals();let m=p.getAttribute("normal"),E=new ut;E.setAttribute("position",g),E.setAttribute("uv",v),E.setAttribute("normal",m),E.setIndex(h);let y=new ut;y.setAttribute("position",g),y.setAttribute("uv",v),y.setAttribute("normal",m),y.setIndex(f);let _=new X(E,t);_.castShadow=!0,_.receiveShadow=!0,r.add(_);let b=new X(y,n);b.castShadow=!0,b.receiveShadow=!0,r.add(b);let S=new X(p,i);return S.renderOrder=3,r.add(S),{group:r,roofCrownMesh:b}}function h_(s,e,t,n,i,r){let o=[],a=(c,u,d,h)=>{o.push(c.x,c.y,c.z,u.x,u.y,u.z,d.x,d.y,d.z,c.x,c.y,c.z,d.x,d.y,d.z,h.x,h.y,h.z)};for(let c=0;c<t;c++){let u=s[c][0],d=s[c+1][0],h=e[c][0],f=e[c+1][0];i===1?a(u,d,f,h):a(u,h,f,d)}for(let c=0;c<n;c++){let u=s[0][c],d=s[0][c+1],h=e[0][c],f=e[0][c+1];i===1?a(u,h,f,d):a(u,d,f,h)}for(let c=0;c<n;c++){let u=s[t][c],d=s[t][c+1],h=e[t][c],f=e[t][c+1];i===1?a(u,d,f,h):a(u,h,f,d)}for(let c=0;c<t;c++){let u=s[c][n],d=s[c+1][n],h=e[c][n],f=e[c+1][n];i===1?a(u,h,f,d):a(u,d,f,h)}let l=new ut;return l.setAttribute("position",new ft(o,3)),l.computeVertexNormals(),new X(l,r)}function Mc(s,e,t,n,i,r,o,a){let l=new Ht,c=zt(e,n,.28);l.position.set(c.x,c.y,n);let u=jr(o,a),d=24,h=26,f=.036,g=[],v=[];for(let ue=0;ue<=d;ue++){let V=Z.lerp(t,n,ue/d),ce=[],Te=[];for(let Se=0;Se<=h;Se++){let Ee=Z.lerp(dr,fr,Se/h),_t=zt(e,V,Ee).clone().sub(l.position);ce.push(_t),Te.push(new P(_t.x-e*f,_t.y,_t.z))}g.push(ce),v.push(Te)}let p=new Float32Array((d+1)*(h+1)*3),m=new Float32Array((d+1)*(h+1)*2),E=new Float32Array((d+1)*(h+1)*2);for(let ue=0;ue<=d;ue++){let V=Z.lerp(t,n,ue/d);for(let ce=0;ce<=h;ce++){let Te=Z.lerp(dr,fr,ce/h),Se=ue*(h+1)+ce,Ee=g[ue][ce];p[Se*3]=Ee.x,p[Se*3+1]=Ee.y,p[Se*3+2]=Ee.z,m[Se*2]=(V-$t)/(Bn-$t),m[Se*2+1]=Te,E[Se*2]=ue/d,E[Se*2+1]=ce/h}}let y=[],_=[],b=0;for(let ue=0;ue<h;ue++)Z.lerp(dr,fr,(ue+.5)/h)<.515&&(b=ue+1);for(let ue=0;ue<d;ue++)for(let V=0;V<h;V++){let ce=ue*(h+1)+V,Te=(ue+1)*(h+1)+V,Se=ue*(h+1)+(V+1),Ee=(ue+1)*(h+1)+(V+1);e===1?y.push(ce,Se,Ee,ce,Ee,Te):y.push(ce,Ee,Se,ce,Te,Ee),V<b&&(e===1?_.push(ce,Ee,Se,ce,Te,Ee):_.push(ce,Se,Ee,ce,Ee,Te))}let S=new ut;S.setAttribute("position",new lt(p,3)),S.setAttribute("uv",new lt(m,2)),S.setIndex(y),S.computeVertexNormals();let x=new X(S,r.body);x.castShadow=!0,x.receiveShadow=!0,l.add(x);let M=new X(S,r.glass);M.renderOrder=3,l.add(M);let C=new ut;C.setAttribute("position",new lt(p,3)),C.setAttribute("uv",new lt(E,2)),C.setIndex(y),C.computeVertexNormals();let T=new X(C,u.panelAuraMaterial);T.position.x=e*.005,T.renderOrder=11,l.add(T);let A=new Float32Array((d+1)*(h+1)*3);for(let ue=0;ue<=d;ue++)for(let V=0;V<=h;V++){let ce=ue*(h+1)+V,Te=v[ue][V];A[ce*3]=Te.x,A[ce*3+1]=Te.y,A[ce*3+2]=Te.z}let I=new ut;I.setAttribute("position",new lt(A,3)),I.setAttribute("uv",new lt(E,2)),I.setIndex(_),I.computeVertexNormals(),l.add(new X(I,r.interior)),l.add(h_(g,v,d,b,e,r.paint));let O=n-t,L=zt(e,.5*(t+n),.3).sub(l.position),B=new X(new qt(.024,O*.48,6,12),r.seatAccent);B.rotation.x=Math.PI/2,B.position.set(L.x-e*.064,L.y-.02,L.z),l.add(B);let q=new X(new qt(.007,O*.52,4,8),r.brushedSilver);q.rotation.x=Math.PI/2,q.position.set(L.x-e*.058,L.y+.075,L.z),l.add(q);let G=new X(new It(.004,.0045,O*.48),r.ambientLed);G.position.set(L.x-e*.062,L.y+.063,L.z),l.add(G);let re=zt(e,t+.17,.42).sub(l.position),Y=new X(new qt(.014,.115,6,12),r.paint);Y.rotation.x=Math.PI/2,Y.position.set(re.x+e*.015,re.y,re.z),l.add(Y);let ee=new X(new qt(.0045,.102,4,8),r.chrome);if(ee.rotation.x=Math.PI/2,ee.position.set(re.x+e*.025,re.y+.006,re.z),l.add(ee),i){let ue=zt(e,n-.13,.515).sub(l.position),V=new X(new Jt(.015,.022,.085,14),r.trim);V.rotation.z=-e*1.15,V.position.set(ue.x+e*.042,ue.y+.02,ue.z),l.add(V);let ce=new X(new Ks(.068,24,16),r.paint);ce.scale.set(1.42,.72,.7),ce.position.set(ue.x+e*.118,ue.y+.044,ue.z-.018),l.add(ce)}let W=[],me=e*.015;for(let ue=0;ue<=8;ue++){let V=g[Math.round(ue/8*d)][0];W.push(new P(V.x+me,V.y,V.z))}for(let ue=1;ue<=8;ue++){let V=g[d][Math.round(ue/8*h)];W.push(new P(V.x+me,V.y,V.z))}for(let ue=1;ue<=8;ue++){let V=g[Math.round((8-ue)/8*d)][h];W.push(new P(V.x+me,V.y,V.z))}for(let ue=1;ue<8;ue++){let V=g[0][Math.round((8-ue)/8*h)];W.push(new P(V.x+me,V.y,V.z))}return gh(l,W,u,.013,.042),{id:s,pivot:l,axis:"y",closedAngle:0,openAngle:e===1?-1.04:1.04,currentProgress:0,glow:u,baseLightIntensity:4.2}}function d_(s,e,t,n){let i=new Ht;i.position.set(0,Ls(Kr),Kr);let r=jr(t,n),o=32,a=24,l=[];for(let _=0;_<=o;_++){let b=_/o*2-1,S=b>=0?1:-1,x=Z.lerp(1,Sc,Math.abs(b)),M=[];for(let C=0;C<=a;C++){let T=Z.lerp(Kr,vc,C/a),A=zt(S,T,x);M.push(A.clone().sub(i.position))}l.push(M)}let c=new Float32Array((o+1)*(a+1)*3),u=new Float32Array((o+1)*(a+1)*3),d=new Float32Array((o+1)*(a+1)*2);for(let _=0;_<=o;_++)for(let b=0;b<=a;b++){let S=_*(a+1)+b,x=l[_][b];c[S*3]=x.x,c[S*3+1]=x.y,c[S*3+2]=x.z,u[S*3]=x.x,u[S*3+1]=x.y-.025,u[S*3+2]=x.z,d[S*2]=_/o,d[S*2+1]=b/a}let h=[],f=[];for(let _=0;_<o;_++)for(let b=0;b<a;b++){let S=_*(a+1)+b,x=(_+1)*(a+1)+b,M=_*(a+1)+(b+1),C=(_+1)*(a+1)+(b+1);h.push(S,M,C,S,C,x),f.push(S,C,M,S,x,C)}let g=new ut;g.setAttribute("position",new lt(c,3)),g.setAttribute("uv",new lt(d,2)),g.setIndex(h),g.computeVertexNormals();let v=new X(g,s);v.castShadow=!0,v.receiveShadow=!0,i.add(v);let p=new X(g,r.panelAuraMaterial);p.position.y=.006,p.renderOrder=11,i.add(p);let m=new ut;m.setAttribute("position",new lt(u,3)),m.setIndex(f),m.computeVertexNormals(),i.add(new X(m,e));let E=[],y=.012;for(let _=0;_<=10;_++){let b=l[Math.round(_/10*o)][0];E.push(new P(b.x,b.y+y,b.z))}for(let _=1;_<=8;_++){let b=l[o][Math.round(_/8*a)];E.push(new P(b.x,b.y+y,b.z))}for(let _=1;_<=10;_++){let b=l[Math.round((10-_)/10*o)][a];E.push(new P(b.x,b.y+y,b.z))}for(let _=1;_<8;_++){let b=l[0][Math.round((8-_)/8*a)];E.push(new P(b.x,b.y+y,b.z))}return gh(i,E,r,.014,.044),{id:"motorkap",pivot:i,axis:"x",closedAngle:0,openAngle:-.82,currentProgress:0,glow:r,baseLightIntensity:4.2}}function f_(s,e,t){let n=Ls(Jn),i=new Ht;i.position.set(0,n,Jn);let r=jr(e,t),o=[];for(let K=0;K<=14;K++){let z=K/14*(Math.PI*.5);o.push($t+(tn-$t)*(1-Math.cos(z)))}for(let K=1;K<=12;K++)o.push(Z.lerp(tn,Jn,K/12));let a=[];for(let K=0;K<=14;K++)a.push(Z.lerp(Zi,Ai,K/14));for(let K=1;K<=12;K++)a.push(Z.lerp(Ai,1,K/12));let l=o.length,c=a.length,u=c*2-1,d=new Float32Array(l*u*3),h=new Float32Array(l*u*3),f=new Float32Array(l*u*2),g=zt(1,$t,Zi).y,v=Math.max(.1,n-g),p=$r(tn)*.98;for(let K=0;K<l;K++){let z=o[K];for(let F=0;F<u;F++){let J,ge;F<c-1?(J=-1,ge=a[F]):F===c-1?(J=1,ge=1):(J=1,ge=a[2*(c-1)-F]);let ve=zt(J,z,ge),Ne=ve.clone().sub(i.position),Be=K*u+F;d[Be*3]=Ne.x,d[Be*3+1]=Ne.y,d[Be*3+2]=Ne.z,h[Be*3]=Ne.x*.96,h[Be*3+1]=Ne.y,h[Be*3+2]=Ne.z+.036;let ke=Z.clamp(.5-ve.x/(2*p),0,1),D=Z.clamp((ve.y-g)/v,0,1);f[Be*2]=ke,f[Be*2+1]=D}}let m=[],E=[];for(let K=0;K<l-1;K++){let z=.5*(o[K]+o[K+1]);for(let F=0;F<u-1;F++){let J=F<c-1,ge=J?a[F]:a[2*(c-1)-F],ve=J?a[F+1]:a[2*(c-1)-(F+1)],Ne=.5*(ge+ve);if(!(z<Jn&&Ne>Ai||z<tn&&Ne>Zi))continue;let ke=K*u+F,D=(K+1)*u+F,ot=K*u+(F+1),Ze=(K+1)*u+(F+1);m.push(ke,Ze,ot,ke,D,Ze),z<tn&&Ne<.72&&E.push(ke,ot,Ze,ke,Ze,D)}}let y=new ut;y.setAttribute("position",new lt(d,3)),y.setAttribute("uv",new lt(f,2)),y.setIndex(m),y.computeVertexNormals();let _=new X(y,s.tailgateOuter);_.castShadow=!0,_.receiveShadow=!0,i.add(_);let b=new X(y,s.tailgateGlass);b.renderOrder=3,i.add(b),i.add(Jf(1,i.position,s.innerTaillight)),i.add(Jf(-1,i.position,s.innerTaillight));let S=new X(y,r.panelAuraMaterial);S.position.z=-.008,S.renderOrder=11,i.add(S);let x=new ut;x.setAttribute("position",new lt(h,3)),x.setIndex(E),x.computeVertexNormals(),i.add(new X(x,s.interior));let M=.772,C=Yi(1,0,M,tn),T=Yi(1,0,M+.055,tn),A=Yi(1,0,M-.055,tn),I=new P().subVectors(T,A).normalize(),O=new P(0,I.z,-I.y).normalize(),L=new P(-1,0,0),B=new P().crossVectors(O,L).normalize(),q=new Wt().makeBasis(L,B,O),G=Qf(.052,s.chrome,s.trim,.024);G.quaternion.setFromRotationMatrix(q);let re=C.clone().addScaledVector(O,.011);G.position.copy(re).sub(i.position),i.add(G);let Y=.875,ee=Yi(1,0,Y,tn),W=[];for(let K=-6;K<=6;K++){let z=K/6,F=z>=0?1:-1,J=Yi(F,Math.abs(z)*.185,Y,tn);J.z-=.015,J.y+=.005,W.push(J.sub(i.position))}let me=new X(new on(new mn(W),20,.0075,8,!1),s.trim);i.add(me);let ue=new X(new Jt(.014,.016,.022,16),s.trim);ue.rotation.x=Math.PI/2-.35;let V=ee.clone().sub(i.position);ue.position.set(0,V.y+.004,V.z-.013),i.add(ue);let ce=.585,Te=Yi(1,0,ce,tn),Se=Yi(1,0,ce+.052,tn),Ee=Yi(1,0,ce-.052,tn),ze=Yi(1,.255,ce,tn),_t=Z.clamp(ze.z-Te.z,.008,.03),ye=Math.min(Te.z,Se.z,Ee.z)-.005,Ce=ep(.506,.104,_t,s.trim,s.plateFace,.068);Ce.rotation.y=Math.PI,Ce.rotation.x=0,Ce.position.set(0,ce-i.position.y,ye-i.position.z),i.add(Ce);let Ye=[],ie=(K,z,F)=>{let J=zt(K,z,F).sub(i.position);J.z-=.015,J.x+=K*.008,Ye.push(J)};for(let K=0;K<=8;K++){let z=K/8*2-1,F=z>=0?-1:1,J=Z.lerp(1,Ai,Math.abs(z));ie(F,Jn,J)}for(let K=1;K<=5;K++)ie(-1,Z.lerp(Jn,tn,K/5),Ai);for(let K=1;K<=4;K++)ie(-1,tn,Z.lerp(Ai,Zi,K/4));for(let K=1;K<=8;K++){let z=K/8*Math.PI,F=z<=Math.PI*.5?-1:1,J=tn+($t-tn)*Math.sin(z);ie(F,J,Zi)}for(let K=1;K<=4;K++)ie(1,tn,Z.lerp(Zi,Ai,K/4));for(let K=1;K<5;K++)ie(1,Z.lerp(tn,Jn,K/5),Ai);return gh(i,Ye,r,.014,.044),{id:"achterbak",pivot:i,axis:"x",closedAngle:0,openAngle:1.32,currentProgress:0,glow:r,baseLightIntensity:4.5}}function p_(s,e){let t=new Ht;t.name="AstraCabinInterior",s.add(t);let n=new X(new It(1.42,.04,1.94),e.carpet);n.position.set(0,.22,-.02),t.add(n);let i=(z,F,J,ge,ve,Ne)=>{let Be=$n(z,F,J),ke=$n(z,ge,ve),D=new P(z*Math.max(.2,Math.abs(Be.x)-.065),J,F),ot=new P(z*Math.max(.2,Math.abs(ke.x)-.065),Math.min(ve,Ls(ge)-.075),ge),Ze=new P().subVectors(ot,D),pt=Ze.length();if(pt<.05)return;let _e=new X(new It(.045,pt,Ne),e.dashDark);_e.position.copy(D).addScaledVector(Ze,.5),_e.quaternion.setFromUnitVectors(new P(0,1,0),Ze.clone().normalize()),t.add(_e)};for(let z of[1,-1]){let F=new X(new It(.07,.09,1.88),e.dashDark);F.position.set(z*.7,.255,-.02),t.add(F);let J=new X(new It(.06,.52,.42),e.dashDark);J.position.set(z*.63,.48,.78),t.add(J),i(z,-.04,.27,-.04,1.24,.095),i(z,-.94,.28,-.92,1.24,.105),i(z,-1.9,.78,-1.82,1.21,.11)}let r=new X(new It(1.32,.52,.08),e.dashDark);r.position.set(0,.47,.96),t.add(r);let o=new X(new It(1.4,.3,.08),e.carpet);o.position.set(0,.36,-.96),t.add(o);let a=24,l=10,c=new Float32Array((a+1)*(l+1)*3);for(let z=0;z<=l;z++){let F=z/l,J=Z.lerp(.56,.96,F),ge=$r(J)*.74,ve=Z.lerp(.775,.802,F);for(let Ne=0;Ne<=a;Ne++){let Be=Ne/a*2-1,ke=Be*ge,D=J-.048*(1-F)*(1-Be*Be),ot=ve-.022*Be*Be+.008*Math.sin(F*Math.PI),Ze=z*(a+1)+Ne;c[Ze*3]=ke,c[Ze*3+1]=ot,c[Ze*3+2]=D}}let u=[];for(let z=0;z<l;z++)for(let F=0;F<a;F++){let J=z*(a+1)+F,ge=(z+1)*(a+1)+F,ve=z*(a+1)+(F+1),Ne=(z+1)*(a+1)+(F+1);u.push(J,ve,Ne,J,Ne,ge)}let d=new ut;d.setAttribute("position",new lt(c,3)),d.setIndex(u),d.computeVertexNormals();let h=new X(d,e.dashDark);t.add(h);let f=new X(new It(1.32,.24,.3),e.dashDark);f.position.set(0,.64,.74),t.add(f);let g=new X(new qt(.064,1.16,10,18),e.dashDark);g.rotation.z=Math.PI/2,g.position.set(0,.73,.59),t.add(g);let v=16,p=14,m=new Float32Array((v+1)*(p+1)*3);for(let z=0;z<=p;z++){let F=Z.lerp(-1.9,.21,z/p);for(let J=0;J<=v;J++){let ge=J/v*2-1,ve=ge>=0?1:-1,Ne=Z.lerp(1,.84,Math.abs(ge)),Be=zt(ve,F,Ne),ke=z*(v+1)+J;m[ke*3]=Be.x*.94,m[ke*3+1]=Be.y-.028,m[ke*3+2]=Be.z}}let E=[];for(let z=0;z<p;z++)for(let F=0;F<v;F++){let J=z*(v+1)+F,ge=(z+1)*(v+1)+F,ve=z*(v+1)+(F+1),Ne=(z+1)*(v+1)+(F+1);E.push(J,Ne,ve,J,ge,Ne)}let y=new ut;y.setAttribute("position",new lt(m,3)),y.setIndex(E),y.computeVertexNormals();let _=new X(y,e.headliner);t.add(_);let b=new X(new qt(.11,1.56,8,16),e.dashDark);b.rotation.x=Math.PI/2,b.position.set(0,.33,.04),t.add(b);let S=new X(new qt(.085,.32,8,14),e.leatherDark);S.rotation.x=Math.PI/2,S.scale.set(1.25,.65,1),S.position.set(0,.54,-.04),t.add(S);for(let z of[.28,.39]){let F=new X(new Jt(.042,.046,.095,20,1,!0),e.dashDark);F.rotation.x=Math.PI/2,F.position.set(z,.805,.61),t.add(F);let J=new X(new Si(.038,.0045,8,24),e.chrome);J.position.set(z,.805,.565),t.add(J)}let x=new X(new It(.28,.38,.14),e.dashDark);x.rotation.x=-.34,x.position.set(0,.6,.54),t.add(x);let M=new X(new wn(.19,.105),e.screenMat);M.rotation.y=Math.PI,M.rotation.x=.34,M.position.set(0,.7,.495),t.add(M);for(let z of[1,-1]){let F=new X(new qt(.009,.33,4,8),e.brushedSilver);F.rotation.x=-.34,F.rotation.z=z*.08,F.position.set(z*.145,.6,.515),t.add(F)}for(let z of[-.07,0,.07]){let F=new X(new Jt(.018,.02,.02,16),e.brushedSilver);F.rotation.x=Math.PI/2-.34,F.position.set(z,.525,.5),t.add(F)}let C=new X(new Oo(.048,.11,14),e.leatherDark);C.position.set(0,.44,.34),t.add(C);let T=new X(new Ks(.028,16,12),e.brushedSilver);T.position.set(0,.515,.33),t.add(T);let A=new Ht;A.position.set(.34,.78,.43),A.rotation.x=.36,t.add(A),A.add(new X(new Si(.148,.017,12,36),e.leatherDark));let I=new X(new Jt(.052,.055,.036,20),e.dashDark);I.rotation.x=Math.PI/2,A.add(I);let O=new X(new Si(.022,.004,8,20),e.chrome);O.position.z=-.02,A.add(O);for(let z of[0,Math.PI,-Math.PI/2]){let F=new X(new qt(.012,.095,4,8),z<0?e.brushedSilver:e.dashDark);F.rotation.z=z+Math.PI/2,F.position.set(Math.cos(z)*.075,Math.sin(z)*.075,0),A.add(F)}let L=new X(new Jt(.026,.032,.24,14),e.dashDark);L.rotation.x=Math.PI/2+.32,L.position.set(.34,.74,.55),t.add(L);let B=new X(new Jt(.008,.008,.08,8),e.dashDark);B.position.set(0,1.2,.34),t.add(B);let q=new X(new qt(.025,.135,6,12),e.dashDark);q.rotation.z=Math.PI/2,q.position.set(0,1.155,.34),t.add(q);for(let z of[.35,-.35]){let F=new Ht;F.position.set(z,.33,.04),t.add(F);let J=new X(new It(.41,.095,.43),e.leatherDark);J.position.set(0,.045,.06),F.add(J);for(let D=0;D<4;D++){let ot=-.075+D*.095,Ze=new X(new qt(.036,.255,8,14),e.seatInsert);Ze.rotation.z=Math.PI/2,Ze.scale.set(1,.62,1.24),Ze.position.set(0,.088+(D===3?.008:0),ot),F.add(Ze)}let ge=new X(new qt(.042,.31,8,14),e.leatherDark);ge.rotation.z=Math.PI/2,ge.position.set(0,.072,.268),F.add(ge);for(let D of[1,-1]){let ot=new X(new qt(.052,.37,8,14),e.leatherDark);ot.rotation.x=Math.PI/2,ot.scale.set(.95,1,1.05),ot.position.set(D*.195,.092,.065),F.add(ot)}let ve=new Ht;ve.position.set(0,.1,-.14),ve.rotation.x=-.22,F.add(ve);let Ne=new X(new It(.36,.5,.092),e.leatherDark);Ne.position.set(0,.25,-.006),ve.add(Ne);for(let D=0;D<5;D++){let ot=.075+D*.088,Ze=D===4?.24:.255,pt=D===1?.008:0,_e=new X(new qt(.035,Ze,8,14),e.seatInsert);_e.rotation.z=Math.PI/2,_e.scale.set(1,1.18,.62),_e.position.set(0,ot,.036+pt),ve.add(_e)}let Be=new X(new qt(.046,.28,8,14),e.leatherDark);Be.rotation.z=Math.PI/2,Be.scale.set(1,.92,.92),Be.position.set(0,.49,.004),ve.add(Be);for(let D of[1,-1]){let ot=new X(new qt(.054,.41,8,14),e.leatherDark);ot.rotation.z=-D*.04,ot.position.set(D*.185,.255,.024),ve.add(ot)}for(let D of[-.055,.055]){let ot=new X(new Jt(.006,.006,.085,10),e.brushedSilver);ot.position.set(D,.535,0),ve.add(ot)}let ke=new X(new qt(.058,.115,10,16),e.leatherDark);ke.rotation.z=Math.PI/2,ke.scale.set(1,1,.78),ke.position.set(0,.618,.014),ve.add(ke)}let G=new X(new qt(.105,1.04,8,16),e.leatherDark);G.rotation.z=Math.PI/2,G.scale.set(1,.76,1.42),G.position.set(0,.382,-.68),t.add(G);let re=new X(new It(1.18,.46,.115),e.leatherDark);re.rotation.x=-.24,re.position.set(0,.65,-.955),t.add(re);let Y=[{cx:.385,ribLen:.25},{cx:0,ribLen:.22},{cx:-.385,ribLen:.25}],ee=Math.cos(-.24),W=Math.sin(-.24);for(let z of Y){for(let F=0;F<3;F++){let J=-.78+F*.095,ge=new X(new qt(.034,z.ribLen,8,12),e.seatInsert);ge.rotation.z=Math.PI/2,ge.scale.set(1,.56,1.25),ge.position.set(z.cx,.456,J),t.add(ge)}for(let F=0;F<4;F++){let J=-.135+F*.092,ge=.048,ve=new X(new qt(.032,z.ribLen,8,12),e.seatInsert);ve.rotation.z=Math.PI/2,ve.rotation.x=-.24,ve.scale.set(1,1.12,.56),ve.position.set(z.cx,.65+J*ee-ge*W,-.955+J*W+ge*ee),t.add(ve)}}for(let z of[1,-1]){let F=new X(new qt(.052,.36,8,12),e.leatherDark);F.rotation.x=-.24,F.position.set(z*.555,.655,-.92),t.add(F)}for(let z of[-.38,0,.38]){for(let J of[-.045,.045]){let ge=new X(new Jt(.0055,.0055,.07,8),e.brushedSilver);ge.rotation.x=-.22,ge.position.set(z+J,.89,-1.015),t.add(ge)}let F=new X(new qt(.048,z===0?.085:.11,8,14),e.leatherDark);F.rotation.z=Math.PI/2,F.scale.set(1,1,.74),F.position.set(z,z===0?.935:.962,-1.03),t.add(F)}let me=16,ue=[],V=[];for(let z=0;z<=me;z++){let F=Z.lerp(-.95,-2.02,z/me),J=Math.min(.61,$n(1,F,.48).x-.09);if(ue.push(-J,.495,F,J,.495,F),z<me){let ge=z*2;V.push(ge,ge+1,ge+3,ge,ge+3,ge+2)}}let ce=new ut;ce.setAttribute("position",new ft(ue,3)),ce.setIndex(V),ce.computeVertexNormals();let Te=e.carpet.clone();Te.side=Et,t.add(new X(ce,Te));let Se=new X(new It(1.12,.25,.06),e.dashDark);Se.position.set(0,.375,-2.01),t.add(Se);let Ee=new X(new Jt(.03,.03,1.16,14),e.dashDark);Ee.rotation.z=Math.PI/2,Ee.position.set(0,.75,-1.12),t.add(Ee);let ze=new X(new It(1.02,.016,.07),e.brushedSilver);ze.position.set(0,.506,-1.98),t.add(ze);let _t=e.dashDark.clone();_t.side=Et;for(let z of[1,-1]){let J=[],ge=[];for(let ke=0;ke<=16;ke++){let D=Z.lerp(-.94,-2.01,ke/16),ot=Math.min(.605,$n(1,D,.48).x-.09),Ze=Math.min(.615,$n(1,D,.72).x-.085),pt=Math.min(.6,$n(1,D,.85).x-.1),_e=Math.max(pt+.02,$n(1,D,.87).x-.055);if(J.push(z*ot,.47,D,z*Ze,.72,D,z*pt,.85,D,z*_e,.87,D),ke<16)for(let Rt=0;Rt<3;Rt++){let Ke=ke*4+Rt,Qe=Ke+1,H=(ke+1)*4+Rt,R=H+1;z===1?ge.push(Ke,Qe,R,Ke,R,H):ge.push(Ke,R,Qe,Ke,H,R)}}let ve=new ut;ve.setAttribute("position",new ft(J,3)),ve.setIndex(ge),ve.computeVertexNormals(),t.add(new X(ve,_t));let Ne=new X(new Jt(.26,.26,.12,24,1,!1,0,Math.PI),e.carpet);Ne.rotation.z=Math.PI/2,Ne.position.set(z*.54,.48,bn),t.add(Ne);let Be=new X(new It(.12,.48,.18),e.leatherDark);Be.rotation.x=-.22,Be.position.set(z*.61,.65,-.94),t.add(Be)}let ye=new It(.015,.006,.008),Ce=new It(.24,.007,.014),Ye=(z,F,J,ge)=>{let ve=new X(Ce,e.dashDark);ve.position.set(z,F,J),t.add(ve);for(let Be=-2;Be<=2;Be++){let ke=new X(ye,e.ambientLed);ke.position.set(z+Be*.046,F-.004,J),t.add(ke)}let Ne=new X(new wn(.46,.48),e.footwellWash);Ne.rotation.x=-Math.PI/2,Ne.position.set(z,.244,ge),Ne.renderOrder=2,t.add(Ne)};Ye(.35,.505,.69,.62),Ye(-.35,.505,.69,.62),Ye(.35,.325,-.18,-.34),Ye(-.35,.325,-.18,-.34);let ie=new X(new Si(.088,.0045,8,28),e.ambientLed);ie.rotation.x=Math.PI/2,ie.scale.set(1.05,1.38,1),ie.position.set(0,.402,.33),t.add(ie);for(let z of[1,-1]){let F=new X(new qt(.0036,.31,4,8),e.ambientLed);F.rotation.x=-.34,F.rotation.z=z*.08,F.position.set(z*.132,.6,.506),t.add(F)}let K=new X(new It(1.12,.005,.006),e.ambientLed);K.position.set(0,.684,.574),t.add(K);for(let z of[.28,.39]){let F=new X(new Si(.031,.0028,6,22),e.ambientLed);F.position.set(z,.805,.57),t.add(F)}return{headlinerMesh:_,steeringWheel:A}}function m_(s,e){let t=new Ht,n=ii,i=.238,r=s?1:-1,o=[new be(n*.72,-i*.43),new be(n*.85,-i*.49),new be(n*.94,-i*.46),new be(n*.99,-i*.34),new be(n,-i*.18),new be(n,i*.18),new be(n*.99,i*.34),new be(n*.94,i*.46),new be(n*.85,i*.49),new be(n*.72,i*.43),new be(n*.72,-i*.43)],a=new qo(o,64);a.rotateZ(Math.PI/2);let l=new X(a,e.tire);l.castShadow=!0,l.receiveShadow=!0,t.add(l);let c=new Jt(n*.72,n*.72,i*.82,48,1,!0);c.rotateZ(Math.PI/2),t.add(new X(c,e.darkAlloy));let u=new Si(n*.715,.015,16,56);u.rotateY(Math.PI/2);let d=new X(u,e.silverAlloy);d.position.x=r*(i*.425),t.add(d);let h=new Jt(.056,.068,.044,32);h.rotateZ(Math.PI/2);let f=new X(h,e.silverAlloy);f.position.x=r*(i*.36),t.add(f);let g=new Si(.028,.004,10,24);g.rotateY(Math.PI/2);let v=new X(g,e.darkAlloy);v.position.x=r*(i*.39),t.add(v);let p=new hi;p.moveTo(-.012,.042),p.lineTo(.012,.042),p.lineTo(.018,n*.705),p.lineTo(-.018,n*.705),p.closePath();let m=new os(p,{depth:.018,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:3});m.rotateY(Math.PI/2),m.translate(-.009,0,0);for(let C=0;C<10;C++){let T=C/10*Math.PI*2,A=new Ht;A.position.x=r*(i*.38),A.rotation.x=T;let I=new X(m,e.silverAlloy);I.rotation.z=-r*.08,A.add(I),t.add(A)}let E=new Jt(.185,.185,.016,36);E.rotateZ(Math.PI/2);let y=new X(E,e.brakeDisc);y.position.x=r*(i*.14),t.add(y);let _=new Jt(.195,.195,.014,32);_.rotateZ(Math.PI/2);let b=new X(_,e.darkAlloy);b.position.x=r*(i*.03),t.add(b);let S=new Jt(.072,.078,.16,20);S.rotateZ(Math.PI/2);let x=new X(S,e.darkAlloy);x.position.x=-r*.065,t.add(x);let M=new X(new qt(.028,.062,6,12),e.caliper);return M.position.set(r*(i*.16),.04,-.14),t.add(M),t}function g_(s){let e=new hi,t=64,n=o=>{let a=$r(o)*.68,l=0;for(let c of[kn,bn]){let u=Math.abs(o-c),d=si+.04;if(u<d){let h=Z.smoothstep(d-u,0,.09);l=Math.max(l,h)}}return Z.lerp(a,Math.min(a,.565),l)};for(let o=0;o<=t;o++){let a=Z.lerp(-2.27,2.15,o/t),l=n(a);o===0?e.moveTo(l,a):e.lineTo(l,a)}for(let o=t;o>=0;o--){let a=Z.lerp(-2.27,2.15,o/t),l=-n(a);e.lineTo(l,a)}e.closePath();let i=new Zo(e);i.rotateX(Math.PI/2);let r=new X(i,s);return r.position.y=.175,r}function x_(s,e,t,n,i=48){let r=e.map(([c,u,d])=>{let h=zt(s,c,u),f=new P(h.x*1.15,u>.72?.55:.05,Math.abs(c)>1.85?Math.sign(c)*.85:0).normalize();return h.addScaledVector(f,d)}),o=new mn(r),a=new on(o,i,t,12,!1),l=new X(a,n);return l.castShadow=!0,l}function ip(s=8,e="MAXIMUS",t="#0d1016"){let n=new Ht,i=new Ht;n.add(i);let r=ch(s,t),o=Wf(s,t),a=Xf(!1,s),l=Xf(!0,s),c=qf(!1,s),u=qf(!0,s),d=n_(s),h=i_(s),f=s_(s),g=r_(s),v=o_(s),p=jf(s,!1),m=jf(s,!0),E=a_(s),y=new an({color:16777215,map:r.colorMap,roughnessMap:r.roughnessMap,metalnessMap:r.metalnessMap,alphaMap:r.opaqueAlphaMap,alphaTest:.5,roughness:1,metalness:1,clearcoat:.6,clearcoatRoughness:.11,envMapIntensity:.35,side:Et}),_=y.clone(),b=new an({color:725532,alphaMap:r.glassAlphaMap,transparent:!0,opacity:.33,depthWrite:!1,roughness:.05,metalness:.08,clearcoat:.85,clearcoatRoughness:.05,envMapIntensity:1.15,side:Et}),S=new an({color:16777215,map:o.colorMap,roughnessMap:o.roughnessMap,metalnessMap:o.metalnessMap,alphaMap:o.opaqueAlphaMap,alphaTest:.5,roughness:1,metalness:1,clearcoat:.6,clearcoatRoughness:.11,envMapIntensity:.35,side:Et}),x=new an({color:725532,alphaMap:o.glassAlphaMap,transparent:!0,opacity:.36,depthWrite:!1,roughness:.05,metalness:.08,clearcoat:.85,clearcoatRoughness:.05,envMapIntensity:1.15,side:Et}),M=()=>new an({color:16777215,map:a,emissive:new De(0),emissiveIntensity:1,roughness:.045,metalness:.14,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:2.1}),C=M(),T=M(),A=fh(C,c),I=fh(T,c),O=new an({color:16777215,map:l,emissive:new De(0),emissiveIntensity:1,roughness:.045,metalness:.14,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:2.1}),L=fh(O,u),B=()=>new an({color:16777215,map:d,emissive:new De(0),emissiveIntensity:1,roughness:.045,metalness:.34,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.25}),q=B(),G=B(),re=Kf(q,h),Y=Kf(G,h),ee=new Vt({color:16777215,map:f,roughness:.56,metalness:.24,side:Et}),W=new Vt({color:16777215,map:g,roughness:.66,metalness:.16,side:Et}),me=new an({color:16777215,map:v,roughness:.08,metalness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:2,side:Et}),ue=new Vt({color:1448224,metalness:.08,roughness:.84,side:Et}),V=new an({color:new De(t),metalness:.44,roughness:.2,clearcoat:.6,clearcoatRoughness:.11,envMapIntensity:.35}),ce=new an({color:15660284,metalness:.95,roughness:.055,clearcoat:.85,clearcoatRoughness:.04,envMapIntensity:1.85}),Te=new an({color:16317439,emissive:new De(4938868),emissiveIntensity:.36,metalness:.95,roughness:.032,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.65}),Se=new an({color:12766424,metalness:.85,roughness:.25,clearcoat:.4,clearcoatRoughness:.16,envMapIntensity:1.2}),Ee=new Vt({color:1777705,metalness:.65,roughness:.36}),ze=new Vt({color:790035,metalness:.14,roughness:.78}),_t=new Vt({color:460811,metalness:.04,roughness:.95,side:Et}),ye=new Vt({color:13686239,map:E,metalness:.02,roughness:.93,side:Et}),Ce=new Vt({color:14870255,map:E,metalness:.02,roughness:.95,side:Et}),Ye=new an({color:16777215,map:p.colorMap,bumpMap:p.bumpMap,bumpScale:.0085,metalness:.04,roughness:.44,clearcoat:.18,clearcoatRoughness:.45,envMapIntensity:.82}),ie=new an({color:16777215,map:m.colorMap,bumpMap:m.bumpMap,bumpScale:.016,metalness:0,roughness:.94,clearcoat:0,sheen:.48,sheenRoughness:.78,sheenColor:new De(7174026),envMapIntensity:.48}),K=new Vt({color:7765128,map:E,metalness:.01,roughness:.97}),z=new an({color:1312004,emissive:16722708,emissiveIntensity:.9,roughness:.1,clearcoat:1}),F=new hn({color:new De(16722708),transparent:!0,opacity:.94}),J=document.createElement("canvas");J.width=128,J.height=128;let ge=J.getContext("2d"),ve=ge.createRadialGradient(64,52,4,64,64,60);ve.addColorStop(0,"rgba(255, 46, 20, 0.88)"),ve.addColorStop(.38,"rgba(225, 32, 12, 0.42)"),ve.addColorStop(.75,"rgba(130, 14, 4, 0.12)"),ve.addColorStop(1,"rgba(0, 0, 0, 0)"),ge.fillStyle=ve,ge.fillRect(0,0,128,128);let Ne=new rn(J);Ne.colorSpace=Gt,Ne.needsUpdate=!0;let Be=new hn({map:Ne,transparent:!0,opacity:.68,depthWrite:!1,blending:Pn,side:Et}),ke=new Vt({color:2501429,metalness:.64,roughness:.42}),D=new Vt({color:1119e3,metalness:.04,roughness:.86}),ot=new Vt({color:10134448,metalness:.84,roughness:.34}),Ze=new Vt({color:7370885,metalness:.65,roughness:.38}),pt=new an({color:13374498,metalness:.22,roughness:.1,clearcoat:1,clearcoatRoughness:.04}),_e=ah(e,s),Rt=new Vt({map:_e,emissiveMap:_e,emissive:new De(16777215),emissiveIntensity:.32,metalness:0,roughness:.82,envMapIntensity:.15,side:Et}),Ke=[y,_,b,S,x,C,T,O,q,G,ee,W,me,ue,V,ce,Te,Se,Ee,ze,_t,ye,Ce,Ye,ie,K,z,ke,D,ot,Ze,pt,Rt],Qe=new Set,H=(te,he,Fe)=>{for(let We=0;We<=Fe;We++)Qe.add(Number((te+(he-te)*We/Fe).toFixed(4)))};for(let te=0;te<=30;te++){let he=te/30*(Math.PI*.5);Qe.add(Number((rr+(Bn-rr)*Math.sin(he)).toFixed(4))),Qe.add(Number((or-(or-$t)*Math.sin(he)).toFixed(4)))}for(let te of[bn,kn])for(let he=0;he<=40;he++){let Fe=he/40*Math.PI,We=te-Math.cos(Fe)*si;Qe.add(Number(We.toFixed(4)))}H(us,qi,20),H(qi,Xi,4),H(Xi,cs,20),H(cs,kn-si,6);for(let te of[$t,tn,Jn,bn-si,ga,bn+si,us,qi,Xi,xa,cs,kn-si,Kr,kn+si,vc,Bn])Qe.add(Number(te.toFixed(4)));let R=Array.from(Qe).filter(te=>te>=$t&&te<=Bn).sort((te,he)=>te-he),$=new Set,Me=(te,he,Fe)=>{for(let We=0;We<=Fe;We++)$.add(Number((te+(he-te)*We/Fe).toFixed(4)))};Me(0,dr,4),Me(dr,Zi,16),Me(Zi,va,16),Me(va,Sc,6),Me(Sc,Ai,2),Me(Ai,fr,10),Me(fr,hr,5),Me(hr,1,10);let pe=Array.from($).sort((te,he)=>te-he),{group:Pe,roofCrownMesh:Le}=u_(R,pe,y,_,b);i.add(Pe);let le=[];for(let te=0;te<=12;te++){let he=Z.lerp(ga,xa,te/12);le.push(zt(1,he,hr))}for(let te=1;te<=10;te++){let he=Z.lerp(1,-1,te/10),Fe=he>=0?1:-1,We=Z.lerp(1,hr,Math.abs(he));le.push(zt(Fe,xa,We))}for(let te=1;te<=12;te++){let he=Z.lerp(xa,ga,te/12);le.push(zt(-1,he,hr))}for(let te=1;te<10;te++){let he=Z.lerp(-1,1,te/10),Fe=he>=0?1:-1,We=Z.lerp(1,hr,Math.abs(he));le.push(zt(Fe,ga,We))}let oe=new hn({color:9741240,transparent:!0,opacity:0,depthWrite:!1});Ke.push(oe);let Re=new X(new on(new mn(le,!0),84,.0055,8,!0),oe);Re.visible=!1,Re.renderOrder=6,i.add(Re),i.add(Zf(1,C)),i.add(Zf(-1,T)),i.add($f(1,q)),i.add($f(-1,G));for(let te of[1,-1])for(let he of[kn,bn]){let Fe=[];for(let At=0;At<=36;At++){let Pt=At/36*Math.PI,Ct=he-Math.cos(Pt)*(si-.002),en=Ec(Ct),jt=zt(te,Ct,en);jt.x+=te*.004,Fe.push(jt)}let We=new mn(Fe),at=new X(new on(We,48,.013,12,!1),V);at.castShadow=!0,i.add(at),i.add(c_(te,he,_t));let ht=[new P(te*.71,ii+.02,he),new P(te*.67,ii+.28,he)];i.add(new X(new on(new mn(ht),8,.022,10,!1),ke));for(let At of[-.11,.11]){let Pt=[new P(te*.72,ii-.055,he),new P(te*.44,.215,he+At)];i.add(new X(new on(new mn(Pt),6,.016,8,!1),ke))}}for(let te of[kn,bn]){let he=new Jt(.032,.032,1.54,16);he.rotateZ(Math.PI/2);let Fe=new X(he,ke);Fe.position.set(0,ii,te),i.add(Fe);let We=new X(new It(.76,.09,.22),ze);We.position.set(0,.245,te),i.add(We)}i.add(g_(_t)),i.add(l_(ue));let U=(te,he,Fe)=>{let at=1.82,ht=Bn;for(let jt=0;jt<12;jt++){let Ot=.5*(at+ht);Ls(Ot)>=Fe?at=Ot:ht=Ot}let At=at,Pt=jt=>{let Ot=0,Ut=1;for(let fn=0;fn<13;fn++){let Gn=.5*(Ot+Ut);zt(1,jt,Gn).y<Fe?Ot=Gn:Ut=Gn}return zt(te,jt,.5*(Ot+Ut))},Ct=1.82,en=At;for(let jt=0;jt<13;jt++){let Ot=.5*(Ct+en);Math.abs(Pt(Ot).x)>he?Ct=Ot:en=Ot}return Pt(.5*(Ct+en))},de=(te,he,Fe)=>{let at=$t,ht=-1.82;for(let At=0;At<14;At++){let Pt=.5*(at+ht);$n(1,Pt,Fe).x<he?at=Pt:ht=Pt}return $n(te,.5*(at+ht),Fe)},ae=(te,he,Fe,We,at,ht)=>{let Ct=new Float32Array(1023),en=new Float32Array(341*2);for(let Ut=0;Ut<=30;Ut++){let fn=Ut/30*2-1,Gn=fn>=0?1:-1,Tn=Math.abs(fn),Xn=Fe(Tn),oi=We(Tn);for(let Rn=0;Rn<=10;Rn++){let Di=Rn/10,pn=Z.lerp(Xn,oi,Di),qn=Z.lerp(te,he,Di),Ni=Tn*qn,ai=U(Gn,Ni,pn),Ln=new P(ai.x*.55,.04,1).normalize();ai.addScaledVector(Ln,at);let zn=Ut*11+Rn;Ct[zn*3]=ai.x,Ct[zn*3+1]=ai.y,Ct[zn*3+2]=ai.z,en[zn*2]=(fn+1)*.5,en[zn*2+1]=Di}}let jt=[];for(let Ut=0;Ut<30;Ut++)for(let fn=0;fn<10;fn++){let Gn=Ut*11+fn,Tn=(Ut+1)*11+fn,Xn=Ut*11+(fn+1),oi=(Ut+1)*11+(fn+1);jt.push(Gn,Tn,oi,Gn,oi,Xn)}let Ot=new ut;return Ot.setAttribute("position",new lt(Ct,3)),Ot.setAttribute("uv",new lt(en,2)),Ot.setIndex(jt),Ot.computeVertexNormals(),new X(Ot,ht)};i.add(ae(.305,.405,te=>.498+te*te*.022,te=>.62+te*te*.008,.006,ee));let He=()=>{let Fe=new Float32Array(891);for(let ht=0;ht<=32;ht++){let At=ht/32*2-1,Pt=At>=0?1:-1,Ct=Math.abs(At),en=.62+Ct*Ct*.008,jt=.568+Ct*Ct*.022;for(let Ot=0;Ot<=8;Ot++){let Ut=Ot/8,fn=Z.lerp(jt,en,Ut),Gn=Z.lerp(.382,.412,Ut),Tn=Ct*Gn,Xn=U(Pt,Tn,fn),oi=Math.sin(Ut*Math.PI)*.006,Rn=new P(Xn.x*.55,.08,1).normalize();Xn.addScaledVector(Rn,.011+oi);let Di=ht*9+Ot;Fe[Di*3]=Xn.x,Fe[Di*3+1]=Xn.y,Fe[Di*3+2]=Xn.z}}let We=[];for(let ht=0;ht<32;ht++)for(let At=0;At<8;At++){let Pt=ht*9+At,Ct=(ht+1)*9+At,en=ht*9+(At+1),jt=(ht+1)*9+(At+1);We.push(Pt,Ct,jt,Pt,jt,en)}let at=new ut;return at.setAttribute("position",new lt(Fe,3)),at.setIndex(We),at.computeVertexNormals(),new X(at,ce)};i.add(He());let Ae=[],Ie=(te,he,Fe)=>{let We=U(te,he,Fe),at=new P(We.x*.55,.04,1).normalize();We.addScaledVector(at,.012),Ae.push(We)};for(let te=0;te<=5;te++){let he=te/5;Ie(-1,Z.lerp(.405,.305,he),Z.lerp(.618,.52,he))}for(let te=-8;te<=8;te++){let he=te/8,Fe=he>=0?1:-1,We=Math.abs(he);Ie(Fe,We*.305,.498+We*We*.022)}for(let te=1;te<=5;te++){let he=te/5;Ie(1,Z.lerp(.305,.405,he),Z.lerp(.52,.618,he))}i.add(new X(new on(new mn(Ae),48,.0065,10,!1),ce));let tt=.588,wt=U(1,0,tt),we=U(1,0,tt+.045),it=U(1,0,tt-.045),yt=new P().subVectors(we,it).normalize(),Ve=new P(0,-yt.z,yt.y).normalize(),Nt=new P(1,0,0),dn=new P().crossVectors(Ve,Nt).normalize(),ri=new Wt().makeBasis(Nt,dn,Ve),Ji=Qf(.052,ce,ze,.028);Ji.quaternion.setFromRotationMatrix(ri),Ji.position.copy(wt).addScaledVector(Ve,.024),i.add(Ji),i.add(ae(.395,.525,te=>.214+te*te*.024,te=>.418-te*te*.012,.006,W));let Ci=te=>{let We=new Float32Array(495),at=new Float32Array(330);for(let Pt=0;Pt<=14;Pt++){let Ct=Pt/14,en=Z.lerp(.555,.77,Ct),jt=Z.lerp(.228,.258,Math.pow(Ct,1.1)),Ot=Z.lerp(.292,.362,Math.pow(Ct,.85));for(let Ut=0;Ut<=10;Ut++){let fn=Ut/10,Gn=Z.lerp(jt,Ot,fn),Tn=U(te,en,Gn),Xn=new P(te*.65,.04,.76).normalize(),oi=.006+.005*Math.sin(Ct*Math.PI)*Math.sin(fn*Math.PI);Tn.addScaledVector(Xn,oi);let Rn=Pt*11+Ut;We[Rn*3]=Tn.x,We[Rn*3+1]=Tn.y,We[Rn*3+2]=Tn.z,at[Rn*2]=Ct,at[Rn*2+1]=fn}}let ht=[];for(let Pt=0;Pt<14;Pt++)for(let Ct=0;Ct<10;Ct++){let en=Pt*11+Ct,jt=(Pt+1)*11+Ct,Ot=Pt*11+(Ct+1),Ut=(Pt+1)*11+(Ct+1);te===1?ht.push(en,jt,Ut,en,Ut,Ot):ht.push(en,Ut,jt,en,Ot,Ut)}let At=new ut;return At.setAttribute("position",new lt(We,3)),At.setAttribute("uv",new lt(at,2)),At.setIndex(ht),At.computeVertexNormals(),new X(At,me)};i.add(Ci(1)),i.add(Ci(-1));let Fs=[];for(let te=-14;te<=14;te++){let he=te/14,Fe=he>=0?1:-1,We=Z.lerp(Bn,1.84,Math.pow(Math.abs(he),1.65)),at=zt(Fe,We,.015);at.y-=.008,Fs.push(at)}i.add(new X(new on(new mn(Fs),44,.014,8,!1),ue));let hs=.368,Bs=U(1,0,hs),gi=U(1,.255,hs),ds=Z.clamp(Bs.z-gi.z,.014,.044),fs=ep(.506,.104,ds,ze,Rt,.04);fs.position.set(0,hs,Bs.z+.015),i.add(fs);let Ki=[];for(let te=-16;te<=16;te++){let he=te/16,Fe=he>=0?1:-1,We=Math.abs(he)*.745,at=de(Fe,We,.422),ht=new P(at.x*.45,.02,-1).normalize();at.addScaledVector(ht,.009),Ki.push(at)}i.add(new X(new on(new mn(Ki),52,.0075,10,!1),ce));for(let te of[1,-1]){let he=[];for(let Fe=0;Fe<=6;Fe++){let We=Fe/6,at=Z.lerp(.555,.765,We),ht=Z.lerp(.448,.458,We),At=de(te,at,ht),Pt=new P(At.x*.55,.02,-1).normalize();At.addScaledVector(Pt,.009),he.push(At)}i.add(new X(new on(new mn(he),18,.0095,8,!1),pt))}let Pi=new Jt(.036,.038,.14,24,1,!0);Pi.rotateX(Math.PI/2);let Ii=new X(Pi,ce);Ii.scale.set(1.42,.8,1),Ii.position.set(.51,.212,-2.23),i.add(Ii);for(let te of[1,-1]){let he=[];for(let Fe=0;Fe<=22;Fe++){let We=Z.lerp(-1.86,.22,Fe/22);he.push([We,.848,.009])}i.add(x_(te,he,.011,Se,44))}let Li=new hi;Li.moveTo(0,0),Li.lineTo(.12,0),Li.quadraticCurveTo(.046,.055,0,.058),Li.closePath();let Hi=new os(Li,{depth:.015,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:2});Hi.rotateY(-Math.PI/2);let mr=new X(Hi,V);mr.position.set(.0075,Ls(-1.6)-.008,-1.6),i.add(mr);let ks=(te,he)=>{let Fe=te>=0?1:-1,We=Math.abs(te),at=.76,ht=1;for(let Pt=0;Pt<14;Pt++){let Ct=.5*(at+ht);zt(1,he,Ct).x>We?at=Ct:ht=Ct}let At=zt(Fe,he,.5*(at+ht));return At.y+=.008,At.z+=.006,At},Gs=[{xStart:.62,xEnd:-.1,zStart:1.032,zEnd:.962},{xStart:-.62,xEnd:.06,zStart:1.044,zEnd:.996}];for(let te of Gs){let he=[];for(let We=0;We<=14;We++){let at=We/14,ht=Z.lerp(te.xStart,te.xEnd,at),At=Z.lerp(te.zStart,te.zEnd,Math.pow(at,.92));he.push(ks(ht,At))}i.add(new X(new on(new mn(he),24,.0065,8,!1),ze));let Fe=new X(new Jt(.012,.014,.018,12),ze);Fe.position.copy(he[0]),Fe.position.y-=.004,i.add(Fe)}let ps=p_(i,{dashDark:ye,headliner:Ce,leatherDark:Ye,seatInsert:ie,carpet:K,brushedSilver:Se,chrome:ce,screenMat:z,ambientLed:F,footwellWash:Be}),xi=new hi;xi.moveTo(-.34,-.25),xi.quadraticCurveTo(0,-.31,.34,-.25),xi.quadraticCurveTo(.39,0,.31,.27),xi.quadraticCurveTo(0,.31,-.31,.27),xi.quadraticCurveTo(-.39,0,-.34,-.25);let zs=new os(xi,{depth:.16,bevelEnabled:!0,bevelThickness:.036,bevelSize:.032,bevelSegments:4});zs.rotateX(Math.PI/2);let ms=new X(zs,ke);ms.position.set(0,.63,1.54),i.add(ms);let w=new X(new qt(.011,.34,4,8),Se);w.rotation.z=Math.PI/2,w.position.set(0,.665,1.54),i.add(w);for(let te=0;te<4;te++){let he=new X(new Jt(.024,.024,.25,12),ze);he.rotation.x=Math.PI/2,he.position.set(-.18+te*.12,.61,1.82),i.add(he)}let k=new X(new Ks(.078,18,14),ye);k.position.set(-.41,.58,1.3),i.add(k);let se={tire:D,silverAlloy:Se,darkAlloy:Ee,brakeDisc:ot,caliper:Ze},j=[[.808,kn,!0,!0],[-.808,kn,!1,!0],[.808,bn,!0,!1],[-.808,bn,!1,!1]],Q=[],Ue=[];for(let[te,he,Fe,We]of j){let at=m_(Fe,se);if(We){let ht=new Ht;ht.position.set(te,ii,he),ht.add(at),i.add(ht),Ue.push(ht)}else at.position.set(te,ii,he),i.add(at);Q.push(at)}let $e=Ls(Jn),Oe=zt(1,$t,Zi).y,qe=Oe+.961*Math.max(.1,$e-Oe),et=$t,mt=Jn;for(let te=0;te<18;te++){let he=.5*(et+mt);zt(1,he,1).y<qe?et=he:mt=he}let N=.5*(et+mt),ne=zt(1,N,1),fe=zt(1,Math.min(Jn,N+.025),1),Ge=Math.atan2(fe.y-ne.y,fe.z-ne.z),Xe=new hn({color:16720404,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),je=new X(new It(.3,.013,.012),Xe);je.position.set(0,ne.y-$e+.002,ne.z-Jn-.007),je.rotation.x=Math.PI*.5-Ge,je.visible=!1;let rt=(te,he,Fe,We,at,ht,At,Pt,Ct)=>{let Ot=[];for(let pn=0;pn<=12;pn++){let qn=pn/12,Ni=Z.lerp(he,Fe,qn),ai=We(qn),Ln=at(qn),zn=[];for(let uo=0;uo<=6;uo++){let Ic=uo/6;zn.push($n(te,Ni,Z.lerp(ai,Ln,Ic)))}Ot.push(zn)}let Ut=new Float32Array(273),fn=new P,Gn=new P,Tn=new P,Xn=new P;for(let pn=0;pn<=12;pn++){let qn=pn/12,Ni=Math.max(0,pn-1),ai=Math.min(12,pn+1);for(let Ln=0;Ln<=6;Ln++){let zn=Ln/6,uo=Math.max(0,Ln-1),Ic=Math.min(6,Ln+1);fn.subVectors(Ot[ai][Ln],Ot[Ni][Ln]),Gn.subVectors(Ot[pn][Ic],Ot[pn][uo]),Tn.crossVectors(fn,Gn).normalize();let wh=Ot[pn][Ln];Xn.set(te*Math.max(.25,Math.abs(wh.x)),.08,0),Tn.dot(Xn)<0&&Tn.negate();let yp=Math.sin(qn*Math.PI)*Math.sin(zn*Math.PI),Mp=ht+At*Math.pow(Math.max(0,yp),.55),Lc=wh.clone().addScaledVector(Tn,Mp),Hc=pn*7+Ln;Ut[Hc*3]=Lc.x,Ut[Hc*3+1]=Lc.y,Ut[Hc*3+2]=Lc.z}}let oi=[];for(let pn=0;pn<12;pn++)for(let qn=0;qn<6;qn++){let Ni=pn*7+qn,ai=(pn+1)*7+qn,Ln=pn*7+(qn+1),zn=(pn+1)*7+(qn+1);te===1?oi.push(Ni,ai,zn,Ni,zn,Ln):oi.push(Ni,zn,ai,Ni,Ln,zn)}let Rn=new ut;Rn.setAttribute("position",new lt(Ut,3)),Rn.setIndex(oi),Rn.computeVertexNormals();let Di=new X(Rn,Pt);return Di.renderOrder=Ct,Di},xe=()=>new an({color:2501686,emissive:new De(16741376),emissiveIntensity:0,roughness:.07,metalness:.18,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.9,side:Et}),Mt=xe(),nt=xe();for(let te of[1,-1]){let he=rt(te,1.015,.892,We=>.716+.004*Math.sin(We*Math.PI),We=>.744-.003*Math.sin(We*Math.PI),.0035,.004,ce,2);i.add(he);let Fe=rt(te,1.006,.9,()=>.72,()=>.74,.0065,.0045,te===1?Mt:nt,3);i.add(Fe)}let st=document.createElement("canvas");st.width=512,st.height=512;let St=st.getContext("2d");St.clearRect(0,0,512,512),St.save();for(let te=0;te<64;te++){let he=te/63,Fe=(1-he)*512,We=36+Math.pow(he,.85)*198,at=Math.pow(1-he,1.55)*Math.min(1,he*7.5),ht=St.createLinearGradient(256-We,Fe,256+We,Fe),At=.42*at,Pt=.16*at;ht.addColorStop(0,"rgba(185, 215, 255, 0)"),ht.addColorStop(.24,`rgba(210, 232, 255, ${Pt.toFixed(4)})`),ht.addColorStop(.5,`rgba(244, 250, 255, ${At.toFixed(4)})`),ht.addColorStop(.76,`rgba(210, 232, 255, ${Pt.toFixed(4)})`),ht.addColorStop(1,"rgba(185, 215, 255, 0)"),St.fillStyle=ht,St.fillRect(256-We,Fe-5,We*2,10)}St.restore();let Yt=new rn(st);Yt.colorSpace=Gt,Yt.anisotropy=Math.max(1,s),Yt.needsUpdate=!0;let nn=new hn({map:Yt,transparent:!0,opacity:.24,depthWrite:!1,blending:Pn,side:Et}),gn=new Ht;for(let te of[1,-1]){let he=new X(new wn(2.65,7.6),nn);he.rotation.set(-Math.PI/2,0,Math.PI),he.position.set(te*.62,.018,5.4),he.renderOrder=1,gn.add(he)}i.add(gn);let dt=document.createElement("canvas");dt.width=512,dt.height=512;let Zt=dt.getContext("2d");Zt.clearRect(0,0,512,512),Zt.globalCompositeOperation="lighter";for(let te of[168,344]){let he=Zt.createRadialGradient(te,88,12,te,175,195);he.addColorStop(0,"rgba(255, 42, 18, 0.72)"),he.addColorStop(.32,"rgba(220, 22, 10, 0.30)"),he.addColorStop(.7,"rgba(140, 10, 4, 0.07)"),he.addColorStop(1,"rgba(0, 0, 0, 0)"),Zt.fillStyle=he,Zt.fillRect(0,0,512,512)}Zt.globalCompositeOperation="source-over";let ln=new rn(dt);ln.colorSpace=Gt,ln.needsUpdate=!0;let Bt=new hn({map:ln,transparent:!0,opacity:.22,depthWrite:!1,blending:Pn,side:Et}),xt=new X(new wn(3.4,3.8),Bt);xt.rotation.set(-Math.PI/2,0,Math.PI),xt.position.set(0,.019,-3.55),xt.renderOrder=1,i.add(xt),Ke.push(Xe,Mt,nt,nn,Bt,F,Be);let bt=Df[0],Qt=Ff(i,bt.primaryHex,bt.secondaryHex,s),kt=Vf(i,bt.primaryHex,bt.secondaryHex),vi={body:y,glass:b,paint:V,chrome:ce,brushedSilver:Se,trim:ze,interior:ye,seatAccent:Ye,ambientLed:F},ao=Mc("linksvoor",1,Xi,cs,!0,vi,bt.primaryHex,bt.secondaryHex),lo=Mc("rechtsvoor",-1,Xi,cs,!0,vi,bt.primaryHex,bt.secondaryHex),gr=Mc("linksachter",1,us,qi,!1,vi,bt.primaryHex,bt.secondaryHex),Mh=Mc("rechtsachter",-1,us,qi,!1,vi,bt.primaryHex,bt.secondaryHex),Sh=d_(V,ye,bt.primaryHex,bt.secondaryHex),Cc=f_({tailgateOuter:S,tailgateGlass:x,innerTaillight:O,chrome:Te,trim:ze,plateFace:Rt,interior:ye},bt.primaryHex,bt.secondaryHex);Cc.pivot.add(je),i.add(ao.pivot,lo.pivot,gr.pivot,Mh.pivot,Sh.pivot,Cc.pivot);let bh=Nf(),Th=new hn({map:bh,transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),co=new X(new wn(3.35,5.85),Th);co.rotation.x=-Math.PI/2,co.position.y=.01,co.renderOrder=1,i.add(co);let Pc={achterbak:Cc,motorkap:Sh,linksvoor:ao,rechtsvoor:lo,linksachter:gr,rechtsachter:Mh},Rh=-1;return{root:n,turntable:i,parts:Pc,seatbelts:Qt,signals:kt,contactShadow:co,setCabinReveal(te){let he=Z.clamp(te,0,1);if(!(Math.abs(he-Rh)<.001)){if(Rh=he,he<=.01)_.transparent=!1,_.opacity=1,_.depthWrite=!0,Le.visible=!0,Le.castShadow=!0,Ce.transparent=!1,Ce.opacity=1,Ce.depthWrite=!0,ps.headlinerMesh.visible=!0,Re.visible=!1,oe.opacity=0;else{let Fe=Z.lerp(1,.04,Math.pow(he,.7));_.transparent=!0,_.opacity=Fe,_.depthWrite=!1,Le.visible=Fe>.055,Le.castShadow=!1;let We=Math.max(0,1-he*1.45);Ce.transparent=!0,Ce.opacity=We,Ce.depthWrite=!1,ps.headlinerMesh.visible=We>.02,Re.visible=!0,oe.opacity=he*.42}b.opacity=Z.lerp(.33,.11,he)}},setVehicleLights(te){var Ut;let he=Z.clamp(te.headlights,0,1.5),Fe=Z.clamp(te.taillights,0,1),We=Z.clamp(te.brakeLights,0,1),at=Z.clamp((Ut=te.interiorLeds)!=null?Ut:.85,0,1),ht=Z.clamp(te.turnLeft,0,1),At=Z.clamp(te.turnRight,0,1),Pt=Z.clamp(he/.32,0,1),Ct=Z.clamp((he-.34)/.5,0,1.15),en=Z.clamp((he-.92)/.48,0,1.15);re.uDrl.value=Pt,re.uLowBeam.value=Ct,re.uHighBeam.value=en,re.uTurn.value=ht,Y.uDrl.value=Pt,Y.uLowBeam.value=Ct,Y.uHighBeam.value=en,Y.uTurn.value=At;let jt=Ct*.72+en*.48+Pt*.08;nn.opacity=he>.04?Math.min(.38,jt*.32):0;let Ot=.68+Ct*.34+en*.42;gn.scale.set(1,1,Ot),gn.visible=nn.opacity>.01,A.uTail.value=Fe,A.uBrake.value=We,A.uTurn.value=ht,I.uTail.value=Fe,I.uBrake.value=We,I.uTurn.value=At,L.uTail.value=Fe,L.uBrake.value=We,L.uTurn.value=0,Mt.emissiveIntensity=ht*3.1,nt.emissiveIntensity=At*3.1,je.visible=We>.04,Xe.opacity=Math.min(.96,We*.96),Bt.opacity=Math.min(.46,Fe*.12+We*.36),xt.visible=Bt.opacity>.012,F.opacity=at*.96,F.color.setRGB(.28+at*.72,.04+at*.14,.015+at*.065),Be.opacity=at*.76,z.emissiveIntensity=.12+at*.85},setWheelMotion(te,he){for(let Fe=0;Fe<Q.length;Fe++)Q[Fe].rotation.x=te;for(let Fe=0;Fe<Ue.length;Fe++)Ue[Fe].rotation.y=he;ps.steeringWheel.rotation.z=he*2.2},updateGlowColors(te,he){Object.values(Pc).forEach(Fe=>{Fe.glow.setColors(te,he)}),Qt.setColors(te,he),kt.setColors(te,he)},updatePlateText(te){let he=ah(te,s);Rt.map=he,Rt.needsUpdate=!0,_e.dispose(),_e=he},updateCarColor(te){V.color.set(te);let he=ch(s,te);for(let We of[y,_])We.map=he.colorMap,We.roughnessMap=he.roughnessMap,We.metalnessMap=he.metalnessMap,We.alphaMap=he.opaqueAlphaMap,We.needsUpdate=!0;b.alphaMap=he.glassAlphaMap,b.needsUpdate=!0,r.dispose(),r=he;let Fe=Wf(s,te);S.map=Fe.colorMap,S.roughnessMap=Fe.roughnessMap,S.metalnessMap=Fe.metalnessMap,S.alphaMap=Fe.opaqueAlphaMap,S.needsUpdate=!0,x.alphaMap=Fe.glassAlphaMap,x.needsUpdate=!0,o.dispose(),o=Fe},materials:{plateFace:Rt},dispose(){n.traverse(te=>{te.isMesh&&te.geometry.dispose()}),Ke.forEach(te=>te.dispose()),Th.dispose(),bh.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),c.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose(),g.dispose(),v.dispose(),p.dispose(),m.dispose(),E.dispose(),Yt.dispose(),ln.dispose(),Ne.dispose(),_e.dispose(),Qt.dispose(),kt.dispose(),Object.values(Pc).forEach(te=>{te.glow.dispose()})}}}var v_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,E_=`
  uniform float uVisibility;
  uniform float uEnergy;
  uniform float uPulseRing;
  uniform float uMusicBeat;
  uniform float uMusicEnergy;
  uniform float uTime;
  uniform vec3 uAccent;
  uniform float uArrowMix;

  varying vec2 vUv;

  // Signed distance to a clean forward-pointing chevron arrow (tip pointing toward +y = +Z world)
  float sdChevron(vec2 p, float tipY, float halfW, float sweptBack, float thick) {
    vec2 q = vec2(abs(p.x), p.y);
    vec2 a = vec2(0.0, tipY);
    vec2 b = vec2(halfW, tipY - sweptBack);
    vec2 pa = q - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h) - thick;
  }

  void main() {
    if (uVisibility <= 0.005) discard;

    // Plane is rotated -PI/2 around X, so vUv.y = 0 is +Z (Front) and vUv.y = 1 is -Z (Rear)!
    // Flip y so p.y > 0 points straight FORWARD (+Z) ahead of the Astra J.
    vec2 p = vec2(vUv.x * 2.0 - 1.0, (1.0 - vUv.y) * 2.0 - 1.0);
    float r = length(p);
    if (r > 1.0) discard;

    // 1. Warm luminous radial ember halo under the car (inspired directly by reference photo)
    float breath = 1.0 + 0.06 * sin(uTime * 1.9) + uMusicBeat * uMusicEnergy * 0.42;
    float emberCore = exp(-r * r * 5.2) * 0.24 * uEnergy * breath;
    float emberOuter = exp(-r * r * 1.95) * 0.14 * uEnergy * breath;

    // 2. Primary crisp forward navigation arrow ahead of front bumper (p.y around +0.58) with fwidth AA
    float dMain = sdChevron(p, 0.72, 0.26, 0.22, 0.015);
    float aaMain = max(0.010, fwidth(dMain) * 1.4);
    float mainCore = 1.0 - smoothstep(-aaMain * 0.25, aaMain, dMain);
    float mainGlow = exp(-max(0.0, dMain) * 18.0) * 0.65;

    // Subtle secondary echo chevron tucked right behind the main arrow
    float dSub = sdChevron(p, 0.56, 0.17, 0.145, 0.009);
    float aaSub = max(0.009, fwidth(dSub) * 1.4);
    float subCore = (1.0 - smoothstep(-aaSub * 0.25, aaSub, dSub)) * 0.68;
    float subGlow = exp(-max(0.0, dSub) * 22.0) * 0.34;

    // Subtle forward guidance centerline tick behind the arrow tip
    float stemMask = (1.0 - smoothstep(0.006, max(0.016, fwidth(p.x) * 1.5), abs(p.x)))
      * smoothstep(0.32, 0.44, p.y)
      * (1.0 - smoothstep(0.62, 0.69, p.y)) * 0.36;

    // 3. Expanding launch pulse wave when starting navigation
    float pulseWave = 0.0;
    if (uPulseRing > 0.001 && uPulseRing < 0.999) {
      float pr = mix(0.20, 0.96, uPulseRing);
      float fade = (1.0 - uPulseRing) * smoothstep(0.0, 0.12, uPulseRing);
      float ringSharp = exp(-pow((r - pr) / 0.020, 2.0));
      float ringSoft = exp(-pow((r - pr) / 0.085, 2.0)) * 0.45;
      pulseWave = (ringSharp + ringSoft) * fade * 1.45;
    }

    float edgeFade = 1.0 - smoothstep(0.84, 1.0, r);
    float arrowTotal = (mainCore * 1.15 + mainGlow * 0.62 + subCore * 0.62 + subGlow * 0.38 + stemMask) * uEnergy * breath * uArrowMix;
    float intensity = (emberCore + emberOuter + arrowTotal + pulseWave) * edgeFade;

    vec3 hotCoreCol = mix(uAccent, vec3(1.0, 0.62, 0.44), clamp(mainCore * 0.42 + pulseWave * 0.35, 0.0, 0.50));
    vec3 outCol = hotCoreCol * (1.12 + 0.36 * uEnergy + 0.25 * uMusicBeat * uMusicEnergy);
    float outAlpha = clamp(intensity * uVisibility, 0.0, 0.96);

    gl_FragColor = vec4(outCol, outAlpha);
  }
`,__=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,y_=`
  uniform float uRoadVis;
  uniform float uParkingVis;
  uniform float uScroll;
  uniform float uTime;
  uniform float uStopVis;
  uniform float uStopGreen;
  uniform float uEmergency;
  uniform float uEmergencyPhase;
  uniform float uFxOnly;
  uniform float uCarX;
  uniform float uMusicEnergy;
  uniform float uMusicBeat;
  uniform float uMusicPhase;
  uniform vec3 uAccent;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  // Screen-space derivative anti-aliased line helper (eliminates ALL distant shimmer & blockiness!)
  float aaLine(float dist, float halfWidth) {
    float fw = max(fwidth(dist) * 1.15, 0.004);
    return 1.0 - smoothstep(max(0.0, halfWidth - fw * 0.5), halfWidth + fw, dist);
  }

  // Analytical anti-aliased repeating grid line (never aliases even at extreme zoomed-out GPS distance!)
  float aaGrid1D(float coord, float lineWidth) {
    float fw = max(fwidth(coord), 0.0005);
    float d = abs(fract(coord - 0.5) - 0.5) / fw;
    float line = 1.0 - smoothstep(lineWidth * 0.5, lineWidth * 0.5 + 1.35, d);
    // Smoothly attenuate moire when grid cells approach sub-pixel size
    float nyquist = 1.0 - smoothstep(0.22, 0.68, fw);
    return line * nyquist;
  }

  // Exact Euclidean signed distance to a line segment AB
  float sdSeg(vec2 p, vec2 a, vec2 b) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    return length(pa - ba * h);
  }

  // Sleek modern automotive HUD chevron pointing along +Y (forward +Z)
  float sdFwdChevron(vec2 p, float halfW, float sweep, float thick) {
    vec2 q = vec2(abs(p.x), p.y);
    return sdSeg(q, vec2(0.0, sweep * 0.5), vec2(halfW, -sweep * 0.5)) - thick;
  }

  // Sleek modern automotive HUD chevron pointing toward RIGHT lane (-X in world space!)
  float sdRightChevron(vec2 p, float halfH, float sweep, float thick) {
    vec2 q = vec2(p.x, abs(p.y));
    return sdSeg(q, vec2(-sweep * 0.5, 0.0), vec2(sweep * 0.5, halfH)) - thick;
  }

  void main() {
    float x = vWorldPos.x;
    float z = vWorldPos.z;

    // Smooth long-range horizon fade into pure OLED #000000 for tilted far-horizon GPS view
    float zFadeFwd = 1.0 - smoothstep(96.0, 192.0, z);
    float zFadeBack = smoothstep(-48.0, -16.0, z);
    float xFade = 1.0 - smoothstep(13.0, 21.5, abs(x));
    float mask = zFadeFwd * zFadeBack * xFade;
    if (mask <= 0.002) discard;

    float zMove = z + uScroll;

    // 1. UNIFORM DARK SATIN OBSIDIAN SURFACE (identical cohesive ground across every mode!)
    float roadMask = 1.0 - smoothstep(4.85, 5.18, abs(x));
    float asphaltMicro = 0.0024 * sin(zMove * 2.8 + x * 1.9) + 0.0014 * cos(zMove * 1.1 - x * 1.5);
    vec3 uniformBase = vec3(0.014, 0.015, 0.019) + asphaltMicro;
    vec3 outerBase = vec3(0.005, 0.005, 0.007);
    vec3 col = mix(uniformBase, mix(outerBase, uniformBase * 1.14, roadMask), uRoadVis);

    // Subtle analytical AA architectural reference grid when parked/idle/reversing (ZERO shimmer!)
    float parkGridZ = aaGrid1D(zMove * 0.42, 0.85);
    float parkGridX = aaGrid1D(x * 0.42, 0.85);
    float parkDistFade = exp(-(x * x + z * z) * 0.013);
    col += mix(vec3(0.15, 0.17, 0.22), uAccent, 0.22) * max(parkGridZ, parkGridX) * 0.058 * (1.0 - uRoadVis) * parkDistFade;

    // Crisp realistic parking stall bay lines visible in Parkeren mode (especially clear through Voor/Achter bumper cameras!)
    if (uParkingVis > 0.01) {
      float bayRail = aaLine(abs(abs(x) - 1.55), 0.036) * smoothstep(-14.0, -2.0, z) * (1.0 - smoothstep(2.0, 14.0, z));
      float bayAdjacent = aaLine(abs(abs(x) - 4.35), 0.030) * smoothstep(-14.0, -2.0, z) * (1.0 - smoothstep(2.0, 14.0, z));
      float bayTickZ = aaGrid1D(zMove * 0.5, 0.9) * (1.0 - smoothstep(1.30, 1.52, abs(x))) * 0.35;
      float bayStopLine = (aaLine(abs(z + 6.4), 0.045) + aaLine(abs(z - 6.4), 0.045)) * (1.0 - smoothstep(1.50, 1.62, abs(x)));
      float bayFade = exp(-(x * x + z * z) * 0.009);
      col += vec3(0.28, 0.32, 0.40) * (bayRail * 0.42 + bayAdjacent * 0.22 + bayStopLine * 0.45) * bayFade * uParkingVis;
      col += mix(vec3(0.22, 0.26, 0.34), uAccent, 0.32) * bayTickZ * bayFade * uParkingVis;
    }

    // 2. 3-LANE GPS HIGHWAY GRAPHICS (razor-smooth fwidth AA at EVERY zoom level!)
    if (uRoadVis > 0.005) {
      float outsideRoad = smoothstep(5.05, 5.75, abs(x));
      float gridX = aaGrid1D(x * 0.38, 0.9);
      float gridZ = aaGrid1D(zMove * 0.18, 0.9);
      float sideGrid = max(gridX, gridZ) * outsideRoad * (0.14 + 0.14 * uMusicBeat * uMusicEnergy);
      col += uAccent * sideGrid * 0.48 * uRoadVis;

      // Crisp luminous vermilion outer highway rails (x = +-4.95m) with analytical AA + smooth silky music wave!
      float edgeDist = abs(abs(x) - 4.95);
      float edgeCore = aaLine(edgeDist, 0.068);
      float edgeGlow = exp(-edgeDist * edgeDist * 4.2) * 0.42;
      float railWave = 0.5 + 0.5 * sin(z * 0.14 - uMusicPhase * 5.4);
      float musicRailBoost = 1.0 + uMusicEnergy * (0.10 + 0.36 * uMusicBeat * railWave);
      vec3 railCol = mix(uAccent, vec3(1.0, 0.92, 0.90), uMusicEnergy * railWave * 0.18);
      col += railCol * (edgeCore * 1.28 + edgeGlow) * musicRailBoost * uRoadVis;

      // Authentic 3-lane dashed lane dividers (x = +1.68m & x = -1.68m) with smooth AA dash ends
      float laneDivDist = abs(abs(x) - 1.68);
      float dashWave = sin(zMove * 0.78);
      float dashFw = max(fwidth(dashWave) * 1.2, 0.06);
      float dashPattern = smoothstep(0.32 - dashFw, 0.32 + dashFw, dashWave);
      float laneDash = aaLine(laneDivDist, 0.052) * dashPattern;
      col += vec3(0.46, 0.50, 0.58) * laneDash * 0.62 * uRoadVis;

      // CRISP LUMINOUS WHITE GPS ROUTE LINE & FORWARD CHEVRONS (>>>) following the Astra's active lane!
      float dxCar = x - uCarX;
      float routeVis = (1.0 - uStopVis * 0.72) * (1.0 - uEmergency * 0.95) * uRoadVis;
      float routeSpan = smoothstep(2.4, 5.2, z) * (1.0 - smoothstep(82.0, 168.0, z));

      // Subtle cool-white lane guidance ribbon + razor-sharp luminous white center route line to follow
      float routeLineCore = aaLine(abs(dxCar), 0.095);
      float routeLineHalo = exp(-dxCar * dxCar * 5.8) * 0.24;
      float carpetWidth = 1.0 - smoothstep(0.55, 1.35, abs(dxCar));
      float carpetGlow = carpetWidth * smoothstep(-1.5, 3.2, z) * 0.055;
      vec3 pureWhite = vec3(0.97, 0.985, 1.0);
      col += pureWhite * (routeLineCore * 0.92 + routeLineHalo + carpetGlow) * routeSpan * routeVis;

      // Sleek SDF anti-aliased WHITE forward-streaming GPS chevrons (>>>) gliding along the white route line
      float gpsCellLen = 5.8;
      float gpsPhase = z - uTime * 9.8;
      float gpsLocalZ = (fract(gpsPhase / gpsCellLen) - 0.5) * gpsCellLen;
      float dGpsChev = sdFwdChevron(vec2(dxCar, gpsLocalZ), 0.86, 0.90, 0.052);
      float gpsCore = aaLine(max(0.0, dGpsChev), 0.024);
      float gpsGlow = exp(-max(0.0, dGpsChev) * 4.8) * 0.26;
      col += pureWhite * (gpsCore * 0.96 + gpsGlow) * routeSpan * routeVis;

      // on the map the map's own street is the road: only the scene's light effects are drawn
      // (added onto it), not the stage's asphalt, rails and chevrons
      if (uFxOnly > 0.5) col = vec3(0.0);

      // 3. Stoplight luminous horizontal stop-bar ahead at z = +5.4m
      if (uStopVis > 0.01) {
        float barDist = abs(z - 5.4);
        float inRoad = 1.0 - smoothstep(4.55, 4.95, abs(x));
        float barCore = aaLine(barDist, 0.14) * inRoad;
        float barBloom = exp(-barDist * barDist * 0.38) * inRoad * 0.54;
        vec3 stopCol = mix(uAccent, vec3(0.07, 0.92, 0.42), uStopGreen);
        col += stopCol * (barCore * 1.65 + barBloom) * uStopVis * uRoadVis;
      }

      // 4. SLEEK AR-HUD EMERGENCY LANE OPTICS & RAZOR-SMOOTH CHEVRON ARROWS!
      if (uEmergency > 0.01) {
        float inLeftLane = smoothstep(1.66, 2.02, x) * (1.0 - smoothstep(4.62, 4.96, x));
        float inRightLane = smoothstep(-4.85, -4.52, x) * (1.0 - smoothstep(-2.02, -1.70, x));
        float st = fract(uEmergencyPhase * 3.4);
        float blueFlash = step(st, 0.14) + step(0.20, st) * step(st, 0.34);
        float redFlash = step(0.50, st) * step(st, 0.64) + step(0.70, st) * step(st, 0.84);
        vec3 blueEm = vec3(0.06, 0.56, 1.0);
        vec3 cyanHud = vec3(0.52, 0.88, 1.0);
        vec3 redEm = vec3(1.0, 0.14, 0.08);
        vec3 strobeCol = blueEm * max(0.16, blueFlash) + redEm * max(0.16, redFlash);

        // Sweeping overtaking light cone rushing forward down LEFT passing lane (x = +3.25m)
        float passZ = mix(-22.0, 74.0, fract(uEmergencyPhase * 0.27));
        float dPassZ = z - passZ;
        float dPassX = x - 3.25;
        float lightCone = exp(-(dPassX * dPassX) * 0.40 - (dPassZ * dPassZ) * (dPassZ > 0.0 ? 0.011 : 0.052));
        float beamWash = exp(-(dPassX * dPassX) * 0.14 - (dPassZ * dPassZ) * 0.0075) * 0.42;
        col += strobeCol * (lightCone * 1.32 + beamWash + inLeftLane * 0.09) * uEmergency * uRoadVis;

        // A. SLEEK DOUBLE-NESTED RUSHING AR-HUD CHEVRONS ON LEFT PASSING LANE (x = +3.25m)
        float emSpanZ = smoothstep(-10.0, -2.5, z) * (1.0 - smoothstep(44.0, 78.0, z));
        float emCell = 4.6;
        float emLocalZ = (fract((z - uEmergencyPhase * 16.5) / emCell) - 0.5) * emCell;
        vec2 emP = vec2(x - 3.25, emLocalZ);
        // Primary sleek wide chevron + crisp nested inner accent chevron
        float dEmMain = sdFwdChevron(emP, 1.02, 1.10, 0.058);
        float dEmSub = sdFwdChevron(emP + vec2(0.0, 0.58), 0.66, 0.72, 0.038);
        float emMainCore = aaLine(max(0.0, dEmMain), 0.022);
        float emMainGlow = exp(-max(0.0, dEmMain) * 4.2) * 0.48;
        float emSubCore = aaLine(max(0.0, dEmSub), 0.018) * 0.72;
        float emSubGlow = exp(-max(0.0, dEmSub) * 5.0) * 0.26;
        // Soft lane border accents framing the clear emergency corridor
        float leftCorridorRails = (aaLine(abs(x - 1.92), 0.028) + aaLine(abs(x - 4.58), 0.028)) * emSpanZ * 0.36;
        vec3 leftArrowCol = mix(blueEm, cyanHud, 0.52 + 0.28 * blueFlash);
        col += leftArrowCol * ((emMainCore + emMainGlow + emSubCore + emSubGlow) * inLeftLane * emSpanZ * 1.18 + leftCorridorRails) * uEmergency * uRoadVis;

        // Subtle crisp white headlight spill from the passing emergency vehicle
        float whiteHead = exp(-(dPassX * dPassX) * 0.9 - pow(max(0.0, dPassZ - 4.5), 2.0) * 0.024) * smoothstep(-1.5, 4.0, dPassZ);
        col += vec3(0.88, 0.94, 1.0) * whiteHead * 0.46 * uEmergency * uRoadVis;

        // B. SLEEK SEQUENTIALLY PULSING RIGHT-YIELD AR-HUD CHEVRONS (\u203A \u203A \u203A) guiding smoothly into RIGHT lane (-X)!
        float yieldSpanZ = smoothstep(2.2, 5.2, z) * (1.0 - smoothstep(28.0, 42.0, z));
        float yCellLen = 4.8;
        float yLocalZ = (fract((z - uTime * 4.2) / yCellLen) - 0.5) * yCellLen;
        float pulseSeq = fract(uTime * 1.45);
        float yieldSum = 0.0;
        // 3 graceful nested right-pointing chevrons sliding smoothly from x = +0.25 -> -0.75 -> -1.75 (into right lane!)
        for (int k = 0; k < 3; k++) {
          float fk = float(k);
          float cx = 0.28 - fk * 0.95;
          float wave = 0.32 + 0.68 * pow(max(0.0, sin((pulseSeq - fk * 0.24) * 6.28318) * 0.5 + 0.5), 1.6);
          float dR = sdRightChevron(vec2(x - cx, yLocalZ), 0.62, 0.56, 0.044);
          float cR = aaLine(max(0.0, dR), 0.018);
          float gR = exp(-max(0.0, dR) * 4.8) * 0.42;
          yieldSum += (cR + gR) * wave;
        }
        vec3 yieldAmber = vec3(1.0, 0.66, 0.14);
        vec3 yieldGold = vec3(1.0, 0.86, 0.48);
        col += mix(yieldAmber, yieldGold, 0.35) * min(1.5, yieldSum) * yieldSpanZ * 1.08 * uEmergency * uRoadVis;

        // C. Sleek steady forward safe-lane guide chevrons down the RIGHT lane (x = -3.25m)
        float rCellLen = 5.0;
        float rLocalZ = (fract((z - uTime * 7.6) / rCellLen) - 0.5) * rCellLen;
        float dRChev = sdFwdChevron(vec2(x + 3.25, rLocalZ), 0.82, 0.84, 0.048);
        float rCore = aaLine(max(0.0, dRChev), 0.020);
        float rGlow = exp(-max(0.0, dRChev) * 4.8) * 0.32;
        float rSpan = smoothstep(2.0, 5.2, z) * (1.0 - smoothstep(42.0, 74.0, z));
        col += mix(yieldAmber, yieldGold, 0.40) * (rCore * 0.88 + rGlow) * inRightLane * rSpan * uEmergency * uRoadVis;
        col += yieldAmber * inRightLane * 0.055 * uEmergency * uRoadVis;
      }
    }

    // 5. SUBTLE, REFINED AUTOMOTIVE MUSIC LIGHT REACTION (velvety underglow + silky rail/grid pulse, NO spiky shapes!)
    if (uMusicEnergy > 0.01 && uFxOnly < 0.5) {
      vec2 carRel = vec2((x - uCarX) * 0.85, z * 0.42);
      float distSq = dot(carRel, carRel);

      float softAura = exp(-distSq * 0.16) * (0.07 + 0.14 * uMusicBeat);
      float roadSideBand = smoothstep(4.2, 5.1, abs(x)) * (1.0 - smoothstep(6.2, 10.5, abs(x)));
      float travelingPulse = 0.5 + 0.5 * sin(z * 0.20 - uMusicPhase * 8.2);
      float railAura = roadSideBand * travelingPulse * (0.08 + 0.22 * uMusicBeat) * uRoadVis;
      float parkRipple = exp(-distSq * 0.05) * (0.04 + 0.09 * uMusicBeat) * (1.0 - uRoadVis);

      vec3 vizCol = mix(uAccent, vec3(1.0, 0.52, 0.28), uMusicBeat * 0.22);
      col += vizCol * (softAura + railAura + parkRipple) * uMusicEnergy;
    }

    gl_FragColor = vec4(col, mask);
  }
`;function M_(s){let e=new Ht;e.name="AstraTurningTrajectory",e.visible=!1;let t=kn-bn,n=.855,i=36,r=4.65,o=(S,x,M,C)=>{let T=(S+1)*2,A=new Float32Array(T*3),I=x?new Float32Array(T*3):null,O=[];for(let re=0;re<S;re++){let Y=re*2,ee=Y+1,W=Y+2,me=Y+3;O.push(Y,W,me,Y,me,ee)}let L=new ut,B=new lt(A,3);if(B.setUsage(ua),L.setAttribute("position",B),I){let re=new lt(I,3);L.setAttribute("color",re)}L.setIndex(O);let q=new hn({color:x?16777215:s.clone(),vertexColors:x,transparent:!0,opacity:M,depthWrite:!1,blending:Pn,side:Et}),G=new X(L,q);return G.frustumCulled=!1,G.renderOrder=C,e.add(G),{geo:L,mat:q,mesh:G,posAttr:B,positions:A,colors:I}},a=o(i,!0,.92,6),l=o(i,!0,.92,6),c=o(i,!0,.18,5),u=o(10,!1,.92,7),d=o(10,!1,.86,7),h=o(10,!1,.78,7),f=s.clone(),g=new De("#FF8C00"),v=new De("#10E868"),p=new De,m=()=>{for(let S of[a,l,c]){let x=S.colors;for(let M=0;M<=i;M++){let C=M/i;C<.3?p.copy(f).lerp(g,Z.smoothstep(C,.16,.3)):C<.62?p.copy(g).lerp(v,Z.smoothstep(C,.45,.62)):p.copy(v);let T=1-Z.smoothstep(C,.78,1),A=S===c?T*.75:T,I=M*2*3,O=(M*2+1)*3;x[I]=p.r*A,x[I+1]=p.g*A,x[I+2]=p.b*A,x[O]=p.r*A,x[O+1]=p.g*A,x[O+2]=p.b*A}S.geo.getAttribute("color").needsUpdate=!0}u.mat.color.copy(f),d.mat.color.copy(g),h.mat.color.copy(v)};m();let E=(S,x,M,C,T)=>{let A=M===-1?$t-.1:Bn+.1,I=bn;if(Math.abs(C)<.0025){T.x=x,T.z=A+M*S;return}let O=1/C,L=M*(S/O),B=A-I,q=x-O,G=Math.cos(L),re=Math.sin(L);T.x=O+q*G+B*re,T.z=I-q*re+B*G},y={x:0,z:0},_={x:0,z:0},b=(S,x,M,C,T)=>{for(let O=0;O<=10;O++){let L=O/10,B=Z.lerp(-n,n,L);E(x-T,B,M,C,y),E(x+T,B,M,C,_);let q=O*2*3,G=(O*2+1)*3;S.positions[q]=y.x,S.positions[q+1]=.044,S.positions[q+2]=y.z,S.positions[G]=_.x,S.positions[G+1]=.044,S.positions[G+2]=_.z}S.posAttr.needsUpdate=!0};return{group:e,setAccentColor(S){f.copy(S),m()},update(S,x,M){if(e.visible=S>.01,!e.visible)return;let C=Z.clamp(M,-.58,.58),T=Math.tan(C)/t,A=.046,I=.042,O=.036;for(let L=0;L<=i;L++){let B=L/i*r,q=L*2*3,G=(L*2+1)*3;E(B,n-A,x,T,y),E(B,n+A,x,T,_),a.positions[q]=y.x,a.positions[q+1]=I,a.positions[q+2]=y.z,a.positions[G]=_.x,a.positions[G+1]=I,a.positions[G+2]=_.z,E(B,-n-A,x,T,y),E(B,-n+A,x,T,_),l.positions[q]=y.x,l.positions[q+1]=I,l.positions[q+2]=y.z,l.positions[G]=_.x,l.positions[G+1]=I,l.positions[G+2]=_.z,E(B,-n+.04,x,T,y),E(B,n-.04,x,T,_),c.positions[q]=y.x,c.positions[q+1]=O,c.positions[q+2]=y.z,c.positions[G]=_.x,c.positions[G+1]=O,c.positions[G+2]=_.z}a.posAttr.needsUpdate=!0,l.posAttr.needsUpdate=!0,c.posAttr.needsUpdate=!0,b(u,.85,x,T,.032),b(d,1.95,x,T,.028),b(h,3.25,x,T,.025),a.mat.opacity=.92*S,l.mat.opacity=.92*S,c.mat.opacity=.16*S,u.mat.opacity=.9*S,d.mat.opacity=.82*S,h.mat.opacity=.72*S},dispose(){for(let S of[a,l,c,u,d,h])S.geo.dispose(),S.mat.dispose()}}}function sp(s,e="#FF2B14"){let t=new Ht;t.name="AstraHeadunitStage",s.add(t);let n=new De(e),i=new wn(7.8,7.8),r=new Kt({uniforms:{uVisibility:{value:1},uEnergy:{value:1},uPulseRing:{value:0},uMusicBeat:{value:0},uMusicEnergy:{value:0},uTime:{value:0},uAccent:{value:n.clone()},uArrowMix:{value:1}},vertexShader:v_,fragmentShader:E_,transparent:!0,depthWrite:!1,blending:Pn,side:Et}),o=new X(i,r);o.rotation.x=-Math.PI/2,o.position.set(0,.012,.45),o.renderOrder=2,t.add(o);let a=new wn(46,290,1,1),l=new Kt({uniforms:{uRoadVis:{value:0},uParkingVis:{value:0},uScroll:{value:0},uTime:{value:0},uStopVis:{value:0},uStopGreen:{value:0},uEmergency:{value:0},uEmergencyPhase:{value:0},uFxOnly:{value:0},uCarX:{value:0},uMusicEnergy:{value:0},uMusicBeat:{value:0},uMusicPhase:{value:0},uAccent:{value:n.clone()}},vertexShader:__,fragmentShader:y_,transparent:!0,depthWrite:!1,blending:Cn,side:Et}),c=new X(a,l);c.rotation.x=-Math.PI/2,c.position.set(0,.004,88),c.renderOrder=0,t.add(c);let u=24,d=u*2,h=8.5,f=u*h,g=new It(.11,3.6,.11),v=new Vt({color:723984,roughness:.52,metalness:.58,transparent:!0,opacity:0}),p=new bs(g,v,d);p.frustumCulled=!1,t.add(p);let m=new It(.32,.068,.18),E=new hn({color:16777215,transparent:!0,opacity:0}),y=new bs(m,E,d);y.frustumCulled=!1;for(let W=0;W<d;W++)y.setColorAt(W,n);y.instanceColor&&(y.instanceColor.needsUpdate=!0),t.add(y);let _=new Ht;_.position.set(0,0,8.8),_.visible=!1,t.add(_);let b=new Vt({color:855828,roughness:.45,metalness:.72,transparent:!0,opacity:0}),S=new It(.16,4.5,.16),x=new It(11.4,.16,.22),M=new X(S,b);M.position.set(5.6,2.25,0);let C=new X(S,b);C.position.set(-5.6,2.25,0);let T=new X(x,b);T.position.set(0,4.45,0),_.add(M,C,T);let A=new hn({color:n.clone(),transparent:!0,opacity:0}),I=new Jt(.14,.14,.08,24),O=new X(I,A);O.rotation.x=Math.PI/2,O.position.set(0,4.18,-.14),_.add(O);let L=M_(n);t.add(L.group);let B=new En,q=new De("#FF2B14"),G=new De("#10E868"),re=new De("#FFFFFF"),Y=new De,ee=!1;return{group:t,setOnMap(W){ee=W,l.uniforms.uFxOnly.value=W?1:0,l.blending=W?Pn:Cn,l.needsUpdate=!0,W?(o.visible=!1,c.visible=!1,p.visible=!1,y.visible=!1):c.visible=!0},setAccentColor(W){n.set(W||"#FF2B14"),q.copy(n),r.uniforms.uAccent.value.copy(n),l.uniforms.uAccent.value.copy(n),L.setAccentColor(n)},update(W){var ce;o.visible=!ee&&W.arrowVisibility>.005,o.position.x=W.carLateralX,r.uniforms.uVisibility.value=W.arrowVisibility,r.uniforms.uEnergy.value=W.arrowEnergy,r.uniforms.uPulseRing.value=W.pulseRingProgress,r.uniforms.uMusicBeat.value=W.musicBeat,r.uniforms.uMusicEnergy.value=W.musicEnergy,r.uniforms.uTime.value=W.timeSec;let me=W.roadVisibility;l.uniforms.uRoadVis.value=me,l.uniforms.uParkingVis.value=(ce=W.parkingVisibility)!=null?ce:0,l.uniforms.uScroll.value=W.scrollMeters,l.uniforms.uTime.value=W.timeSec,l.uniforms.uStopVis.value=W.stoplightVisibility,l.uniforms.uStopGreen.value=W.stoplightIsGreen,l.uniforms.uEmergency.value=W.emergencyIntensity,l.uniforms.uEmergencyPhase.value=W.emergencyPhase,ee&&(c.visible=me>.01&&(W.emergencyIntensity>.01||W.stoplightVisibility>.01)),l.uniforms.uCarX.value=W.carLateralX,l.uniforms.uMusicEnergy.value=W.musicEnergy,l.uniforms.uMusicBeat.value=W.musicBeat,l.uniforms.uMusicPhase.value=W.musicPhase;let ue=!ee&&me>.02;if(p.visible=ue,y.visible=ue,ue){v.opacity=me*.88,E.opacity=Math.min(1,me*(.85+.15*W.musicEnergy));let Te=(W.scrollMeters%h+h)%h,Se=0;for(let Ee=0;Ee<u;Ee++){let ze=Ee*h-Te-22,_t=1-Z.smoothstep(ze,74,f-20),ye=Math.max(.01,_t),Ce=.5+.5*Math.sin(W.musicPhase*3.8-ze*.11),Ye=Z.smoothstep(Ce,.12,.9),K=1+W.musicEnergy*Ye*(.58+.42*W.musicBeat)*.32;for(let z of[1,-1]){let F=z*6.05;B.position.set(F,1.8*ye,ze),B.scale.set(1,ye,1),B.rotation.set(0,0,0),B.updateMatrix(),p.setMatrixAt(Se,B.matrix),B.position.set(F-z*.12,3.56*ye,ze),B.scale.set(K,ye*K,1),B.updateMatrix(),y.setMatrixAt(Se,B.matrix);let J=z===1?0:.14,ge=.5+.5*Math.sin(W.musicPhase*3.8-ze*.11+J),ve=W.musicEnergy*Z.smoothstep(ge,.12,.9)*(.62+.38*W.musicBeat);Y.copy(n).lerp(re,ve),y.setColorAt(Se,Y),Se++}}p.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}let V=W.stoplightVisibility>.02;_.visible=V,V&&(b.opacity=W.stoplightVisibility*.94,A.opacity=W.stoplightVisibility*.98,A.color.copy(q).lerp(G,W.stoplightIsGreen)),L.group.position.x=W.carLateralX,L.update(W.trajectoryVisibility,W.trajectoryDir,W.steerRad)},dispose(){i.dispose(),r.dispose(),a.dispose(),l.dispose(),g.dispose(),v.dispose(),m.dispose(),E.dispose(),S.dispose(),x.dispose(),b.dispose(),I.dispose(),A.dispose(),L.dispose()}}}var S_=kn-bn,Ns=$t-.15,Ds=.9,b_=.62,T_=1.16,R_=1.98,w_=3.75,A_=3.75,Wn=72,rp=new De("#FF3846"),op=new De("#FF9F1C"),ap=new De("#2EE070"),C_=new De("#B392FF"),lp=new De("#FFE042"),P_=new De("#090C12"),I_=.016,Qr=.022,eo=.026,L_=.03,H_=.034,xh=.04,vh=.045,D_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,N_=`
  uniform float uOpacity;
  uniform float uPhase;
  uniform vec3 uColorNear;
  uniform vec3 uColorMid;
  uniform vec3 uColorFar;
  uniform vec3 uColorYellow;

  varying vec2 vUv;

  void main() {
    if (uOpacity <= 0.005) discard;

    // vUv.x: 0 = left edge, 1 = right edge; vUv.y: 0 = near bumper -> 1 = far end
    float edgeDist = min(vUv.x, 1.0 - vUv.x);
    float edgeHighlight = 1.0 - smoothstep(0.0, 0.14, edgeDist);
    float centerFill = smoothstep(0.0, 0.08, edgeDist) * 0.22;

    float fadeStart = smoothstep(0.0, 0.05, vUv.y);
    float fadeEnd = 1.0 - smoothstep(0.84, 1.0, vUv.y);

    // Subtle animated reversing directional chevron waves traveling rearward
    float xCentered = abs(vUv.x - 0.5) * 2.0;
    float chevronCoord = fract((vUv.y * 5.0 - xCentered * 0.42) - uPhase * 0.75);
    float chevronBand = smoothstep(0.0, 0.08, chevronCoord) * (1.0 - smoothstep(0.08, 0.24, chevronCoord));
    float chevronMask = smoothstep(0.88, 0.55, xCentered) * chevronBand * 0.42;

    // Distance tint blended smoothly with luminous yellow path
    vec3 zoneCol = vUv.y < 0.26
      ? mix(uColorNear, uColorYellow, 0.45)
      : vUv.y < 0.62
        ? mix(uColorMid, uColorYellow, 0.60)
        : mix(uColorFar, uColorYellow, 0.65);

    vec3 outCol = mix(zoneCol, uColorYellow * 1.25, clamp(edgeHighlight * 0.65 + chevronMask, 0.0, 1.0));
    float alpha = (centerFill + edgeHighlight * 0.28 + chevronMask * 0.55) * fadeStart * fadeEnd * uOpacity;

    gl_FragColor = vec4(outCol, clamp(alpha, 0.0, 0.65));
  }
`;function cp(s,e,t,n,i,r,o,a=0,l=0){let c=t-s,u=n-e,d=Math.hypot(c,u)||1,h=c/d,f=u/d,g=-f,v=h,p=s-h*a,m=e-f*a,E=t+h*l,y=n+f*l,_=new Float32Array([p-g*i,o,m-v*i,p+g*i,o,m+v*i,E-g*r,o,y-v*r,E+g*r,o,y+v*r]),b=new Uint16Array([0,2,3,0,3,1]),S=new ut;return S.setAttribute("position",new lt(_,3)),S.setIndex(new lt(b,1)),S.computeVertexNormals(),S}function Ea(s,e,t){let n=(s+1)*2,i=new Float32Array(n*3),r=new Float32Array(n*2),o=new Uint16Array(s*6);for(let u=0;u<=s;u++){let d=u/s;r[u*4+0]=0,r[u*4+1]=d,r[u*4+2]=1,r[u*4+3]=d}for(let u=0;u<s;u++){let d=u*2,h=d+1,f=d+2,g=d+3;o[u*6+0]=d,o[u*6+1]=f,o[u*6+2]=g,o[u*6+3]=d,o[u*6+4]=g,o[u*6+5]=h}let a=new ut,l=new lt(i,3);l.setUsage(ua),a.setAttribute("position",l),a.setAttribute("uv",new lt(r,2)),a.setIndex(new lt(o,1));let c=new X(a,e);return c.frustumCulled=!1,c.renderOrder=t,{geometry:a,positions:i,uvs:r,mesh:c}}function up(s,e,t,n){let i=Math.abs(e);if(i<.0015){n[0]=s,n[1]=Ns-t;return}let r=Math.sign(e),o=Math.max(Ds+.85,S_*1.1/Math.tan(i)),a=-r*o,l=s-a,c=Math.abs(l),u=l>=0?1:-1,d=t/c;n[0]=a+u*c*Math.cos(d),n[1]=Ns-c*Math.sin(d)}var to=new Float32Array(Wn+1),no=new Float32Array(Wn+1),io=new Float32Array(Wn+1),so=new Float32Array(Wn+1),ro=[0,0];function bc(s,e,t,n,i,r){let o=e.length-1,a=s.positions;for(let l=0;l<=o;l++){let c=Math.max(0,l-1),u=Math.min(o,l+1),d=e[u]-e[c],h=t[u]-t[c],f=Math.hypot(d,h)||1;d/=f,h/=f;let g=-h,v=d,p=l/o,m=Z.lerp(n,i,p),E=e[l],y=t[l],_=l*6;a[_+0]=E-g*m,a[_+1]=r,a[_+2]=y-v*m,a[_+3]=E+g*m,a[_+4]=r,a[_+5]=y+v*m}s.geometry.attributes.position.needsUpdate=!0}function U_(s,e,t,n,i,r){let o=e.length-1,a=s.positions;for(let l=0;l<=o;l++){let c=l*6;a[c+0]=e[l],a[c+1]=r,a[c+2]=t[l],a[c+3]=n[l],a[c+4]=r,a[c+5]=i[l]}s.geometry.attributes.position.needsUpdate=!0}function hp(s){let e=new Ht;e.name="AstraRearCamTrajectorySystem",s.add(e);let t=[],n=[],i=(ye,Ce=1)=>{let Ye=new hn({color:ye.clone(),transparent:Ce<1,opacity:Ce,depthWrite:!1,fog:!1,side:Et,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return n.push(Ye),Ye},r=i(P_,.96),o=i(rp,.98),a=i(op,.98),l=i(ap,.98),c=i(C_,.98),u=i(lp,1),d=new Uo(1,20);d.rotateX(-Math.PI/2),t.push(d);let h=new Ht;e.add(h);let f=(ye,Ce,Ye,ie,K,z,F,J,ge,ve,Ne,Be,ke,D=!1)=>{let ot=cp(Ce,Ye,ie,K,J,ge,ve,D?0:J-z+.006,D?0:ge-F+.006),Ze=cp(Ce,Ye,ie,K,z,F,Ne,D?0:.003,D?0:.003);t.push(ot,Ze);let pt=new X(ot,r);pt.renderOrder=ke;let _e=new X(Ze,Be);if(_e.renderOrder=ke+1,ye.add(pt,_e),D)for(let[Rt,Ke,Qe,H]of[[Ce,Ye,z,J],[ie,K,F,ge]]){let R=new X(d,r);R.position.set(Rt,ve,Ke),R.scale.set(H,1,H),R.renderOrder=ke;let $=new X(d,Be);$.position.set(Rt,Ne,Ke),$.scale.set(Qe,1,Qe),$.renderOrder=ke+1,ye.add(R,$)}},g=Ns,v=Ns-b_,p=Ns-R_,m=Ns-w_,E=.015,y=.028,_=.021,b=.036,S=.03,x=.05,M=.042,C=.068,T=.44,A=.4,I=.34;for(let ye of[1,-1]){let Ce=ye*Ds,Ye=ye*(Ds-T),ie=ye*(Ds-A),K=ye*(Ds-I);f(h,Ce,g,Ce,v,E,_,y,b,Qr,eo,o,2,!0),f(h,Ce,v,Ye,v,_,_,b,b,Qr,eo,o,2,!0),f(h,Ce,v,Ce,p,_,S,b,x,Qr,eo,a,2,!0),f(h,Ce,p,ie,p,S,S,x,x,Qr,eo,a,2,!0),f(h,Ce,p,Ce,m,S,M,x,C,Qr,eo,l,2,!0),f(h,Ce,m,K,m,M,M,C,C,Qr,eo,l,2,!0)}let O=new Ht;e.add(O);let L=Ns-T_,B=7,q=Ds*2-.06,G=q/B,re=G*.6;for(let ye=0;ye<B;ye++){let Ce=-q*.5+G*(ye+.5);f(O,Ce-re*.5,L,Ce+re*.5,L,.025,.025,.043,.043,L_,H_,c,5,!0)}let Y=Ea(Wn,r,8),ee=Ea(Wn,r,8),W=Ea(Wn,u,9),me=Ea(Wn,u,9);t.push(Y.geometry,ee.geometry,W.geometry,me.geometry),e.add(Y.mesh,ee.mesh,W.mesh,me.mesh);let ue=()=>{let ye=new X(d,r);ye.renderOrder=8;let Ce=new X(d,u);return Ce.renderOrder=9,e.add(ye,Ce),{out:ye,core:Ce}},V={leftStart:ue(),leftEnd:ue(),rightStart:ue(),rightEnd:ue()},ce=new Kt({uniforms:{uOpacity:{value:0},uPhase:{value:0},uColorNear:{value:rp.clone()},uColorMid:{value:op.clone()},uColorFar:{value:ap.clone()},uColorYellow:{value:lp.clone()}},vertexShader:D_,fragmentShader:N_,transparent:!0,depthWrite:!1,blending:Cn,side:Et,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});n.push(ce);let Te=Ea(Wn,ce,1);t.push(Te.geometry),e.add(Te.mesh);let Se=new $s("#FFE27A",0,5.5,1.8);Se.position.set(0,.55,Ns-1.45),e.add(Se);let Ee=Number.NaN,ze=(ye,Ce,Ye,ie,K)=>{ye.out.position.set(Ce,xh,Ye),ye.out.scale.set(K,1,K),ye.core.position.set(Ce,vh,Ye),ye.core.scale.set(ie,1,ie)},_t=ye=>{let Ce=Z.degToRad(ye);for(let F=0;F<=Wn;F++){let ge=F/Wn*A_;up(Ds,Ce,ge,ro),to[F]=ro[0],no[F]=ro[1],up(-Ds,Ce,ge,ro),io[F]=ro[0],so[F]=ro[1]}let Ye=.024,ie=.062,K=.038,z=.092;bc(Y,to,no,K,z,xh),bc(ee,io,so,K,z,xh),bc(W,to,no,Ye,ie,vh),bc(me,io,so,Ye,ie,vh),ze(V.leftStart,to[0],no[0],Ye,K),ze(V.leftEnd,to[Wn],no[Wn],ie,z),ze(V.rightStart,io[0],so[0],Ye,K),ze(V.rightEnd,io[Wn],so[Wn],ie,z),U_(Te,to,no,io,so,I_)};return _t(0),{group:e,setVisible(ye){e.visible=ye,ye||(Se.intensity=0)},update({steeringDeg:ye,mirrorHorizontal:Ce,showStaticGuides:Ye,showBootLine:ie,style:K,phase:z}){h.visible=Ye,O.visible=ie;let F=Ce?-ye:ye;(Number.isNaN(Ee)||Math.abs(F-Ee)>.02)&&(Ee=F,_t(F));let J=K==="studio-glow";Te.mesh.visible=J,ce.uniforms.uOpacity.value=J?.82:0,ce.uniforms.uPhase.value=z,Se.intensity=e.visible&&J?1.85:0},dispose(){t.forEach(ye=>ye.dispose()),n.forEach(ye=>ye.dispose())}}}var O_={carColor:"#0d1016",floorColor:"#040507",bgColor:"#000000",glowPrimary:"#FF2B14",glowSecondary:"#FF907E",plate:"MAXIMUS",angle:"hero",showPills:!0},_a={idle:{pos:[-3.55,1.32,3.85],target:[-.04,.56,.25],fov:35,portraitScale:.92,portraitTargetYShift:-.24},nav_drive:{pos:[0,8.4,-15.6],target:[0,.55,15.2],fov:42,portraitScale:.55,portraitTargetYShift:0},stoplight:{pos:[1.05,1.48,-5.25],target:[0,1.05,3.4],fov:38,portraitScale:.78,portraitTargetYShift:-.16},emergency:{pos:[-1.85,2.65,-6.85],target:[.35,.55,4.6],fov:42,portraitScale:.76,portraitTargetYShift:-.14},shutdown:{pos:[-3.65,1.34,3.95],target:[-.04,.54,.22],fov:35,portraitScale:.92,portraitTargetYShift:-.24},interieur:{pos:[-1.88,1.44,.92],target:[.08,.48,.02],fov:40,portraitScale:.72,portraitTargetYShift:-.14},showcase:{pos:[4.95,1.85,4.95],target:[0,.68,0],fov:34}},dp={low:{pos:[5.05,1.48,4.75],target:[0,.72,0],fov:34,portraitScale:.94},mid:{pos:[4.55,2.55,4.45],target:[0,.65,0],fov:34,portraitScale:.92},high:{pos:[4.35,3.35,4.45],target:[0,.62,0],fov:34,portraitScale:.9},hero:{pos:[4.85,2.15,4.95],target:[0,.72,0],fov:34,portraitScale:.92}},fp={low:{pos:[3.65,4.35,5.05],target:[0,.3,.4],fov:34},mid:{pos:[4.55,5.75,4.35],target:[0,.25,.05],fov:34},high:{pos:[.08,9.2,2.2],target:[0,.18,0],fov:34},hero:{pos:[4.55,5.75,4.35],target:[0,.25,.05],fov:34}},pp=[{pos:[0,.78,-1.6],target:[0,-.52,-4.25],fov:66,lockOrigin:!0},{pos:[0,5.25,-12.6],target:[0,-.75,-4.35],fov:38},{pos:[0,16.4,-4.35],target:[0,0,-4.15],fov:44},{pos:[-5.35,3.85,-10.25],target:[-.2,-.45,-3.65],fov:38}],pi=["bestuurder","bijrijder","linksachter","middenachter","rechtsachter"],F_={bestuurder:[.35,.62,-.02],bijrijder:[-.35,.62,-.02],linksachter:[.385,.64,-.78],middenachter:[0,.64,-.78],rechtsachter:[-.385,.64,-.78]};function oo(s){if(s==="rood"||s==="oranje"||s==="groen"||s==="uit")return s;let e=Number(s);return e>=3?"rood":e===2?"oranje":e===1?"groen":"uit"}function mp(s){return s.left==="rood"||s.center==="rood"||s.right==="rood"?"rood":s.left==="oranje"||s.center==="oranje"||s.right==="oranje"?"oranje":s.left==="groen"||s.center==="groen"||s.right==="groen"?"groen":"uit"}function B_(s){let e=s*1.4%1;return e<.08?Z.smoothstep(e/.08,0,1):e<.46?1:e<.56?1-Z.smoothstep((e-.46)/.1,0,1):0}var Tc=new P,gp=2.85,k_=1.55;function Eh(s,e,t,n,i){let r=Z.clamp(n,.55,2.5),o=Z.degToRad(t),l=Math.tan(o*.5)*r,c=l/Math.sqrt(1+l*l),u=Math.sin(o*.5),d=i*1.18/Math.max(.1,c),h=k_*1.15/Math.max(.1,u);Tc.copy(s).sub(e);let f=Math.max(.1,Tc.length()),g=Math.max(f,d,h);g>f&&(Tc.multiplyScalar(g/f),s.copy(e).add(Tc))}function Rc(s,e,t,n){return t.set(s.pos[0],s.pos[1],s.pos[2]),n.set(s.target[0],s.target[1],s.target[2]),s.lockOrigin||(e<.98&&s.portraitTargetYShift&&(n.y+=s.portraitTargetYShift*(1-e)*.5),Eh(t,n,s.fov,e,gp)),s.fov}function G_(s){let e=new Yr(s),t=new xc,n=e.fromScene(t,.04);return t.traverse(i=>{let r=i;r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),e.dispose(),n.texture}var wc={day:{exposure:1.3,env:1},dusk:{exposure:1.14,env:.7},night:{exposure:1,env:.42}};function z_(s,e="night"){let t=new $o(11189200,724242,.62);s.add(t);let n=new Cs(15988216,1.85);n.position.set(5.5,7.5,5.2),s.add(n);let i=new Cs(8693976,1.45);i.position.set(-5.8,4.2,-5.5),s.add(i);let r=new Cs(6583435,.58);r.position.set(-4.5,2.2,4.2),s.add(r);let o=new Cs(16722708,.42);o.position.set(0,1.8,-6.5),s.add(o);function a(l){l==="day"?(t.color.setHex(14412542),t.groundColor.setHex(3817290),t.intensity=1.3,n.color.setHex(16774370),n.intensity=2.9,i.color.setHex(12573694),i.intensity=1.2,r.color.setHex(11056326),r.intensity=1,o.intensity=.08):l==="dusk"?(t.color.setHex(12166896),t.groundColor.setHex(1710630),t.intensity=.7,n.color.setHex(16759178),n.intensity=1.9,i.color.setHex(8490232),i.intensity=1.35,r.color.setHex(5989496),r.intensity=.5,o.intensity=.4):(t.color.setHex(7307164),t.groundColor.setHex(329224),t.intensity=.3,n.color.setHex(13161215),n.intensity=.95,i.color.setHex(7312344),i.intensity=1.25,r.color.setHex(3818326),r.intensity=.25,o.intensity=.75)}return a(e),{hemi:t,key:n,rim:i,fill:r,accentRim:o,setAmbient:a}}var V_=`
  varying vec2 vPos;
  void main() {
    vPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,W_=`
  uniform vec3 uColor;
  uniform float uPulse;
  uniform float uTime;
  varying vec2 vPos;
  void main() {
    float r = length(vPos);
    float ring = smoothstep(1.75, 1.92, r) * (1.0 - smoothstep(2.05, 2.35, r));
    float inner = smoothstep(1.45, 1.72, r) * (1.0 - smoothstep(1.72, 1.82, r)) * 0.45;
    float sweep = 0.78 + 0.22 * sin(atan(vPos.y, vPos.x) * 2.0 - uTime * 3.0);
    float alpha = (ring * sweep + inner) * (0.55 + uPulse * 0.45);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(uColor * (1.0 + uPulse * 0.45), clamp(alpha, 0.0, 0.92));
  }
`,X_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,q_=`
  uniform sampler2D uCurrentTex;
  uniform sampler2D uPrevTex;
  uniform float uBlend;
  varying vec2 vUv;
  void main() {
    vec4 cur = texture2D(uCurrentTex, vUv);
    vec4 prev = texture2D(uPrevTex, vUv);
    gl_FragColor = mix(cur, prev, clamp(uBlend, 0.0, 0.82));
  }
`;function xp(s={}){var ps,xi,zs,ms,w,k,se,j,Q,Ue,$e,Oe,qe,et,mt;let e={...O_,...(ps=s.initialPrefs)!=null?ps:{}},t=(zs=(xi=s.initialQuality)==null?void 0:xi.qualityTier)!=null?zs:s.mobileOptimized===!1?"high":"balanced",n={dpr:(w=(ms=s.initialQuality)==null?void 0:ms.dpr)!=null?w:1,msaa:(se=(k=s.initialQuality)==null?void 0:k.msaa)!=null?se:!0,toneMappingExposure:(Q=(j=s.initialQuality)==null?void 0:j.toneMappingExposure)!=null?Q:1.24,motionBlurStrength:($e=(Ue=s.initialQuality)==null?void 0:Ue.motionBlurStrength)!=null?$e:0,qualityTier:t},i={speedKmh:0,steerDeg:0,gear:"P",ignition:!0,doors:{linksvoor:!1,rechtsvoor:!1,linksachter:!1,rechtsachter:!1,motorkap:!1,achterbak:!1},seats:{bestuurder:!1,bijrijder:!1,linksachter:!1,middenachter:!1,rechtsachter:!1},pdc:{front:{left:"uit",center:"uit",right:"uit"},rear:{left:"uit",center:"uit",right:"uit"},sidesActive:!1,frontFitted:!0,rearFitted:!0},headlightMode:"auto",brake:!1,turn:"off",interiorLeds:!0,musicBeat:0,musicEnergy:0,stoplightGreen:!1,ambientMode:(Oe=s.ambientMode)!=null?Oe:"night",rearCam:{viewIdx:1,showStaticGuides:!0,showBootLine:!0,transparent:!1,style:"studio-glow"}},r=new Ms,o=new De(e.bgColor);r.background=o;let a=new Nn(34,430/470,.1,140),l=z_(r,i.ambientMode),c=(qe=s.maxAnisotropy)!=null?qe:2,u=ip(c,e.plate,e.carColor),d=u.root;d.materials={plateFace:u.materials.plateFace},u.updateGlowColors(e.glowPrimary,e.glowSecondary),u.contactShadow.visible=!0,u.contactShadow.scale.set(1.12,1.12,1);let h=hp(u.turntable);h.setVisible(!1);let f=sp(u.turntable,e.glowPrimary);f.group.visible=!1;let g=s.showMapMarker!==!1,v=new Yo(1.45,2.35,48),p=new Kt({uniforms:{uColor:{value:new De(e.glowPrimary)},uPulse:{value:0},uTime:{value:0}},vertexShader:V_,fragmentShader:W_,transparent:!0,depthWrite:!1,side:Et}),m=new X(v,p);m.name="AstraMapMarker",m.rotation.x=-Math.PI/2,m.position.y=.015,m.visible=!1,u.root.add(m);let E=new Map;u.root.traverse(N=>{var fe,Ge,Xe;let ne=N;if(ne.isMesh&&ne.material){let je=Array.isArray(ne.material)?ne.material:[ne.material];for(let rt of je){let xe=rt;"clearcoat"in xe&&!E.has(rt)&&E.set(rt,{clearcoat:(fe=xe.clearcoat)!=null?fe:0,clearcoatRoughness:(Ge=xe.clearcoatRoughness)!=null?Ge:.08,sheen:(Xe=xe.sheen)!=null?Xe:0})}}});function y(N){E.forEach((ne,fe)=>{let Ge=fe;N==="high"?(Ge.clearcoat=ne.clearcoat,Ge.sheen=ne.sheen):(Ge.clearcoat=0,Ge.sheen=0)})}y(n.qualityTier);let _=(et=u.turntable.getObjectByName("AstraCabinInterior"))!=null?et:null,b=[],S=Object.keys(u.parts);for(let N=0;N<S.length;N++)u.parts[S[N]].pivot.traverse(ne=>{let fe=ne;fe.isMesh&&fe.material instanceof Kt&&(b.push(fe),fe.visible=!1)});let x=[],M=new Map;u.turntable.traverse(N=>{var Ge,Xe,je,rt,xe,Mt;let ne=N;if(!ne.isMesh||!ne.material)return;let fe=Array.isArray(ne.material)?ne.material:[ne.material];for(let nt=0;nt<fe.length;nt++){let st=fe[nt];if(st instanceof an&&((Ge=st.transmission)!=null?Ge:0)===0){let St=M.get(st);if(!St){let Yt=E.get(st),nn=(je=(Xe=Yt==null?void 0:Yt.clearcoat)!=null?Xe:st.clearcoat)!=null?je:0,gn=(xe=(rt=Yt==null?void 0:Yt.clearcoatRoughness)!=null?rt:st.clearcoatRoughness)!=null?xe:.08,dt=!!st.transparent&&!!st.alphaMap&&st.opacity<.5;St=new Vt({color:dt?new De(1977406):st.color,map:st.map,alphaMap:st.alphaMap,alphaTest:st.alphaTest,normalMap:st.normalMap,roughnessMap:st.roughnessMap,metalnessMap:st.metalnessMap,roughness:dt?.03:Z.lerp(st.roughness,gn,nn*.7),metalness:dt?.42:st.metalness,emissive:st.emissive,emissiveIntensity:st.emissiveIntensity,transparent:st.transparent,opacity:dt?.74:st.opacity,side:st.side,envMapIntensity:dt?2.3:((Mt=st.envMapIntensity)!=null?Mt:1)*(1+.5*nn),depthWrite:st.depthWrite}),M.set(st,St)}x.push({mesh:ne,index:Array.isArray(ne.material)?nt:-1,physical:st,standard:St})}}});let C=(mt=s.lod)!=null?mt:"studio",T=s.lod==="mapScene"?"mapScene":"map";function A(N){C=N;let ne=N==="map",fe=N==="map";if(_&&(_.visible=!ne),fe&&M.forEach((Ge,Xe)=>Ge.color.copy(Xe.color)),ne){for(let Ge=0;Ge<b.length;Ge++)b[Ge].visible=!1;u.contactShadow.visible=!1,m.visible=g}else{for(let Ge=0;Ge<b.length;Ge++)b[Ge].visible=!0;m.visible=!1}for(let Ge=0;Ge<x.length;Ge++){let Xe=x[Ge],je=fe?Xe.standard:Xe.physical;Xe.index<0?Xe.mesh.material=je:Xe.mesh.material[Xe.index]=je}}C!=="studio"&&A(C),r.add(u.root);let I="showcase",O=430/470,L=!1,B=Object.keys(u.parts),q=new be,G=new P,re=new P,Y=new ui,ee=0,W=0,me=0,ue=0,V=0,ce=0,Te=0,Se=0,Ee=0,ze=0,_t=0,ye=0,Ce=ma(i.pdc.front),Ye=ma(i.pdc.rear),ie=0,K=1,z=1,F=new P(..._a.showcase.pos),J=new P(..._a.showcase.target),ge=_a.showcase.fov,ve=new P,Ne=new P,Be=0,ke=new P().copy(F),D=new P().copy(J),ot=ge,Ze=new P().copy(F),pt=new P,_e=new P().copy(F),Rt=new P().copy(J),Ke=new P,Qe=new P().copy(J),H=ge,R=0,$=ge,Me=0,pe=0,Pe=!1,Le=null,le=!1,oe=null,Re=null,U=null,de=null,ae=null,He=null,Ae=!1,Ie=null,tt=!!s.envMap;s.envMap&&(r.environment=s.envMap);function wt(N){tt||(tt=!0,Ie=G_(N),r.environment=Ie,r.environmentIntensity=wc[i.ambientMode].env)}function we(){if(Le){let N=Le;Le=null,N()}}function it(N,ne,fe){if(N==="gordels"||N==="belt"){let Xe=0,je=1/0,rt=-1/0,xe=1/0,Mt=-1/0,nt=0,st=0,St=0;for(let ln=0;ln<pi.length;ln++){let Bt=pi[ln];if(!i.seats[Bt])continue;let[xt,bt,Qt]=F_[Bt];je=Math.min(je,xt),rt=Math.max(rt,xt),xe=Math.min(xe,Qt),Mt=Math.max(Mt,Qt),nt+=xt,st+=bt,St+=Qt,Xe++}if(Xe===0)return fe.set(0,.68,0),ne.set(4.8,1.95,5),Eh(ne,fe,34,O,gp),34;let Yt=nt/Xe,nn=st/Xe,gn=St/Xe,dt=Math.hypot((rt-je)*.95,(Mt-xe)*1.05),Zt=Math.abs(Yt)<.08?.42:Math.sign(Yt)*.48;return fe.set(Yt*.75,nn-.04,gn-.04),ne.set(Yt*.35+Zt,nn+1.38+dt*.62,gn+1.48+dt*.85),Eh(ne,fe,34,O,1.85),34}if(N==="deuren"||N==="door"){let Xe=dp[e.angle]||dp.hero;return Rc(Xe,O,ne,fe)}if(N==="signaal"||N==="pdc"){let Xe=fp[e.angle]||fp.hero;return Rc(Xe,O,ne,fe)}if(N==="rearcam"){let Xe=Z.clamp(i.rearCam.viewIdx,0,pp.length-1),je=pp[Xe];return Rc(je,O,ne,fe)}let Ge=_a[N]||_a.showcase;return Rc(Ge,O,ne,fe)}function yt(N,ne,fe,Ge,Xe,je=!1){if(Xe||Ge<=10){Pe=!1,le=!1,F.copy(N),J.copy(ne),ge=fe,ve.set(0,0,0),Ne.set(0,0,0),Be=0,Nt(),je&&(L=!0,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,we());return}let rt=Math.max(.05,Ge/1e3);Ze.copy(F),Rt.copy(J),H=ge,pt.copy(ve).multiplyScalar(rt);let xe=Ze.distanceTo(N)*1.5+1;pt.length()>xe&&pt.setLength(xe),Ke.copy(Ne).multiplyScalar(rt),R=Z.clamp(Be*rt,-20,20),_e.copy(N),Qe.copy(ne),$=fe,Me=rt,pe=0,Pe=!0,le=je}function Ve(N,ne){ot=it(I,ke,D),yt(ke,D,ot,N,ne,!1)}function Nt(){a.aspect=O,Math.abs(a.fov-ge)>.05?(a.fov=ge,a.updateProjectionMatrix()):Math.abs(a.aspect-O)>.001&&a.updateProjectionMatrix(),a.position.copy(F),a.lookAt(J)}function dn(){let N=ma(i.pdc.front);Ce.green.copy(N.green),Ce.orange.copy(N.orange),Ce.red.copy(N.red);let ne=ma(i.pdc.rear);Ye.green.copy(ne.green),Ye.orange.copy(ne.orange),Ye.red.copy(ne.red),ie=i.pdc.sidesActive?1:0}function ri(){let N=I==="rearcam"&&i.rearCam.transparent&&i.rearCam.viewIdx===0;for(let xe of u.turntable.children)xe===h.group||xe===u.signals.group||xe===u.seatbelts.group||xe===f.group||xe===u.contactShadow||(xe.visible=!N);let ne=I==="belt"||I==="gordels",fe=I==="door"||I==="deuren"||I==="showcase",Ge=I==="pdc"||I==="signaal",Xe=I==="rearcam",je=I==="idle"||I==="nav_drive"||I==="stoplight"||I==="emergency"||I==="shutdown"||I==="interieur";if(!fe)for(let xe=0;xe<B.length;xe++)i.doors[B[xe]]=!1;if(!ne)for(let xe=0;xe<pi.length;xe++)i.seats[pi[xe]]=!1;h.setVisible(Xe);let rt=mp(i.pdc.front)!=="uit"||mp(i.pdc.rear)!=="uit";u.signals.setVisible(Ge||Xe&&(rt||!N)),f.group.visible=je&&!L,u.contactShadow.visible=!ne&&!N,L&&(u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),ye=0,u.setCabinReveal(0))}function Ji(N){I==="rearcam"&&i.rearCam.transparent&&i.rearCam.viewIdx===0?(r.background=null,N.setClearColor(0,0)):(o.set(e.bgColor||"#000000"),r.background=o,N.setClearColor(o,1))}function Ci(N,ne){ne&&Ii(ne);let fe=Math.min(.05,Math.max(5e-4,N/1e3));ee+=fe;let Ge=Math.abs(i.speedKmh),Xe=Ge>.05?(i.gear==="R"?-1:1)*(Ge/3.6):i.gear==="R"&&I==="rearcam"?-3:L?0:I==="emergency"?8.5:0;V=Z.damp(V,Xe,5.5,fe),ce+=V*fe,W+=V*fe/ii;let je=Z.degToRad(Z.clamp(i.steerDeg,-34,34));me=Z.damp(me,je,8.5,fe),ue=Z.damp(ue,me,4.5,fe),u.setWheelMotion(W,me);let rt=I==="shutdown"||!i.ignition,xe=I==="stoplight",Mt=I==="emergency",nt=.42;i.headlightMode==="off"||rt?nt=0:i.headlightMode==="drl"?nt=.38:i.headlightMode==="low"?nt=.88:i.headlightMode==="high"?nt=1.45:(I==="nav_drive"||xe||Mt)&&(nt=.92);let st=Z.clamp(i.musicBeat,0,1)*Z.clamp(i.musicEnergy>0?i.musicEnergy:1,0,1);_t+=fe*(1.2+st*1.8);let St=rt?0:Math.min(1,(nt>.3?.82:.45)+st*.35),Yt=i.brake||xe&&!i.stoplightGreen?1:0,nn=B_(ee),gn=0,dt=0;if(i.turn==="hazard"?(gn=nn,dt=nn):i.turn==="left"?gn=nn:(i.turn==="right"||i.turn==="auto"&&Mt)&&(dt=nn),u.setVehicleLights({headlights:nt,taillights:St,brakeLights:Yt,turnLeft:gn,turnRight:dt,interiorLeds:i.interiorLeds&&!rt?Math.min(1,.88+st*.25):rt&&i.interiorLeds?.08:0}),m.visible&&(p.uniforms.uPulse.value=st,p.uniforms.uTime.value=ee),L){u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1;return}let Zt=Yt>.5&&V>.5?.025:0;u.turntable.rotation.x=Z.damp(u.turntable.rotation.x,Zt,7,fe);let ln=I==="door"||I==="deuren"||I==="showcase";{let xt=I==="showcase"?14:12;ln&&(u.turntable.rotation.y=(u.turntable.rotation.y+Math.PI*2/xt*fe)%(Math.PI*2)),ze+=3*fe/xt;for(let bt=0;bt<B.length;bt++){let Qt=B[bt],kt=u.parts[Qt],vi=ln&&i.doors[Qt]?1:0;if(vi===0&&kt.currentProgress<5e-4){kt.currentProgress!==0&&(kt.currentProgress=0,kt.axis==="x"?kt.pivot.rotation.x=kt.closedAngle:kt.pivot.rotation.y=kt.closedAngle,kt.glow.setIntensity(0));continue}kt.currentProgress=Z.damp(kt.currentProgress,vi,5.4,fe);let ao=Z.lerp(kt.closedAngle,kt.openAngle,kt.currentProgress);kt.axis==="x"?kt.pivot.rotation.x=ao:kt.pivot.rotation.y=ao;let lo=Z.smoothstep(kt.currentProgress,.04,.55);kt.glow.setIntensity(lo),kt.glow.setPhase(ze);let gr=C!=="map"&&lo>.01;kt.glow.coreMaterial.visible=gr,kt.glow.haloMaterial.visible=gr,kt.glow.panelAuraMaterial.visible=gr}}if(!ln&&I!=="pdc"&&I!=="signaal"){let xt=u.turntable.rotation.y,bt=Math.atan2(Math.sin(-xt),Math.cos(-xt));u.turntable.rotation.y=xt+bt*(1-Math.exp(-5.5*fe))}let Bt=0;if(I==="belt"||I==="gordels"){Se+=fe*.9;let xt=!1;for(let bt=0;bt<pi.length;bt++)if(i.seats[pi[bt]]){xt=!0;break}Bt=xt?1:0;for(let bt=0;bt<pi.length;bt++){let Qt=pi[bt],kt=u.seatbelts.seats[Qt],vi=i.seats[Qt]?1:0;kt.currentAlert=Z.damp(kt.currentAlert,vi,5.5,fe),u.seatbelts.updateSeat(Qt,kt.currentAlert,Se,xt?1:0)}}else{for(let xt=0;xt<pi.length;xt++){let bt=pi[xt],Qt=u.seatbelts.seats[bt];Qt.currentAlert<=.001||(Qt.currentAlert=Z.damp(Qt.currentAlert,0,5.5,fe),u.seatbelts.updateSeat(bt,Qt.currentAlert<.002?0:Qt.currentAlert,Se,0))}I==="interieur"&&(Bt=.85)}if(ye=Z.damp(ye,Bt,6,fe),u.setCabinReveal(ye),I==="pdc"||I==="signaal"||I==="rearcam"){if(K=Z.damp(K,i.pdc.frontFitted?1:0,4,fe),z=Z.damp(z,i.pdc.rearFitted?1:0,4,fe),I==="pdc"||I==="signaal"){let xt=u.turntable;if(i.pdc.frontFitted&&i.pdc.rearFitted)xt.rotation.y=(xt.rotation.y+Math.PI*2/26*fe)%(Math.PI*2);else{let Qt=(i.pdc.rearFitted&&!i.pdc.frontFitted?Math.PI:0)+.07*Math.sin(Ee*.35),kt=xt.rotation.y,vi=Math.atan2(Math.sin(Qt-kt),Math.cos(Qt-kt));xt.rotation.y=kt+vi*(1-Math.exp(-2.2*fe))}}Ee+=1.2*fe,dh(Ce,i.pdc.front,9.5,fe),dh(Ye,i.pdc.rear,9.5,fe),ie=Z.damp(ie,i.pdc.sidesActive?1:0,9,fe),u.signals.update(Ce,Ye,ie,Ee,K,z),I==="rearcam"&&h.update({steeringDeg:Z.radToDeg(ue),mirrorHorizontal:i.rearCam.viewIdx===0,showStaticGuides:i.rearCam.showStaticGuides,showBootLine:i.rearCam.showBootLine,style:i.rearCam.style,phase:Ee})}f.group.visible&&(Mt&&(Te+=fe),f.update({arrowVisibility:rt?.25:1,arrowEnergy:rt?.1:1,pulseRingProgress:0,roadVisibility:I==="nav_drive"||xe||Mt?1:0,scrollMeters:ce,stoplightVisibility:xe?1:0,stoplightIsGreen:i.stoplightGreen?1:0,emergencyIntensity:Mt?1:0,emergencyPhase:Te,carLateralX:Mt?-3.05:0,trajectoryVisibility:0,trajectoryDir:-1,steerRad:me,musicEnergy:i.musicEnergy,musicBeat:i.musicBeat,musicPhase:_t,timeSec:ee}))}function Fs(N){if(!L){if(Pe){pe+=N;let ne=Math.max(.05,Me),fe=Z.clamp(pe/ne,0,1),Ge=fe*fe,Xe=Ge*fe,je=2*Xe-3*Ge+1,rt=Xe-2*Ge+fe,xe=-2*Xe+3*Ge,Mt=6*Ge-6*fe,nt=3*Ge-4*fe+1,st=-6*Ge+6*fe,St=1/ne;if(F.set(je*Ze.x+rt*pt.x+xe*_e.x,je*Ze.y+rt*pt.y+xe*_e.y,je*Ze.z+rt*pt.z+xe*_e.z),ve.set((Mt*Ze.x+nt*pt.x+st*_e.x)*St,(Mt*Ze.y+nt*pt.y+st*_e.y)*St,(Mt*Ze.z+nt*pt.z+st*_e.z)*St),J.set(je*Rt.x+rt*Ke.x+xe*Qe.x,je*Rt.y+rt*Ke.y+xe*Qe.y,je*Rt.z+rt*Ke.z+xe*Qe.z),Ne.set((Mt*Rt.x+nt*Ke.x+st*Qe.x)*St,(Mt*Rt.y+nt*Ke.y+st*Qe.y)*St,(Mt*Rt.z+nt*Ke.z+st*Qe.z)*St),ge=je*H+rt*R+xe*$,Be=(Mt*H+nt*R+st*$)*St,fe>=1&&(Pe=!1,ve.set(0,0,0),Ne.set(0,0,0),Be=0,le)){le=!1,L=!0,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,we();return}}else if(I==="belt"||I==="gordels"){ot=it(I,ke,D);let ne=!1;for(let Ge=0;Ge<pi.length;Ge++)if(i.seats[pi[Ge]]){ne=!0;break}let fe=ne?Math.sin(Se*.7)*.08:0;F.x=Z.damp(F.x,ke.x+fe,6.2,N),F.y=Z.damp(F.y,ke.y,6.2,N),F.z=Z.damp(F.z,ke.z,6.2,N),J.x=Z.damp(J.x,D.x,6.5,N),J.y=Z.damp(J.y,D.y,6.5,N),J.z=Z.damp(J.z,D.z,6.5,N)}Nt()}}function hs(N,ne){let fe=Math.max(2,Math.floor(N*n.dpr)),Ge=Math.max(2,Math.floor(ne*n.dpr));if(!(oe&&oe.width===fe&&oe.height===Ge)&&(oe==null||oe.dispose(),Re==null||Re.dispose(),oe=new Un(fe,Ge,{minFilter:vn,magFilter:vn}),Re=new Un(fe,Ge,{minFilter:vn,magFilter:vn}),Ae=!1,!U)){U=new Ms,de=new js(-1,1,1,-1,0,1),ae=new Kt({uniforms:{uCurrentTex:{value:null},uPrevTex:{value:null},uBlend:{value:0}},vertexShader:X_,fragmentShader:q_,depthTest:!1,depthWrite:!1}),He=new wn(2,2);let Xe=new X(He,ae);U.add(Xe)}}function Bs(N){Ci(N),Fs(Math.min(.05,Math.max(5e-4,N/1e3)))}function gi(N,ne,fe,Ge){wt(N);let Xe=Math.min(.05,Math.max(5e-4,ne/1e3));Ci(ne),Fs(Xe),Ji(N);let je=Z.clamp(n.motionBlurStrength,0,1),rt=Z.clamp(Math.abs(V)/18,.2,1),xe=je*rt*.72;if(xe<=.01||I==="rearcam"&&i.rearCam.transparent){Ae=!1,N.render(r,a);return}N.getSize(q);let Mt=fe||q.x||430,nt=Ge||q.y||470;if(hs(Mt,nt),!oe||!Re||!U||!de||!ae){N.render(r,a);return}let st=N.getRenderTarget();N.setRenderTarget(oe),N.render(r,a),ae.uniforms.uCurrentTex.value=oe.texture,ae.uniforms.uPrevTex.value=Ae?Re.texture:oe.texture,ae.uniforms.uBlend.value=Ae?xe:0,N.setRenderTarget(st),N.render(U,de);let St=Re;Re=oe,oe=St,Ae=!0}function ds(N){i.doors.linksvoor=!!Number(N[0]),i.doors.rechtsvoor=!!Number(N[1]),i.doors.linksachter=!!Number(N[2]),i.doors.rechtsachter=!!Number(N[3]),i.doors.motorkap=!!Number(N[4]),i.doors.achterbak=!!Number(N[5])}function fs(N){i.seats.bestuurder=!!Number(N[0]),i.seats.bijrijder=!!Number(N[1]),i.seats.linksachter=!!Number(N[2]),i.seats.middenachter=!!Number(N[3]),i.seats.rechtsachter=!!Number(N[4])}function Ki(N){i.pdc.front={left:oo(N[0]),center:oo(N[1]),right:oo(N[2])},i.pdc.rear={left:oo(N[3]),center:oo(N[4]),right:oo(N[5])},i.pdc.sidesActive=!!Number(N[6]),N[7]!==void 0&&(i.pdc.frontFitted=!!Number(N[7])),N[8]!==void 0&&(i.pdc.rearFitted=!!Number(N[8]))}function Pi(N,ne=!1){var Ge,Xe,je,rt,xe,Mt,nt,st,St,Yt;let fe=Number((Ge=N[0])!=null?Ge:0);i.steerDeg=Z.clamp(fe/10,-34,34),ne&&(me=Z.degToRad(i.steerDeg),ue=me),Ki([(Xe=N[1])!=null?Xe:0,(je=N[2])!=null?je:0,(rt=N[3])!=null?rt:0,(xe=N[4])!=null?xe:0,(Mt=N[5])!=null?Mt:0,(nt=N[6])!=null?nt:0,(st=N[7])!=null?st:0,N[13],N[14]]),i.rearCam.viewIdx=Number((St=N[8])!=null?St:1),i.rearCam.showStaticGuides=N[9]===void 0?!0:!!Number(N[9]),i.rearCam.showBootLine=N[10]===void 0?!0:!!Number(N[10]),i.rearCam.transparent=!!Number((Yt=N[11])!=null?Yt:0),i.rearCam.style=N[12]===0?"oem":"studio-glow"}function Ii(N){N.speedKmh!==void 0&&(i.speedKmh=N.speedKmh),N.steerDeg!==void 0&&(i.steerDeg=N.steerDeg),N.gear!==void 0&&(i.gear=N.gear),N.ignition!==void 0&&(i.ignition=N.ignition),N.doors&&Object.assign(i.doors,N.doors),N.seats&&Object.assign(i.seats,N.seats),N.pdc&&(N.pdc.front&&Object.assign(i.pdc.front,N.pdc.front),N.pdc.rear&&Object.assign(i.pdc.rear,N.pdc.rear),N.pdc.sidesActive!==void 0&&(i.pdc.sidesActive=N.pdc.sidesActive)),N.headlightMode!==void 0&&(i.headlightMode=N.headlightMode),N.brake!==void 0&&(i.brake=N.brake),N.turn!==void 0&&(i.turn=N.turn),N.interiorLeds!==void 0&&(i.interiorLeds=N.interiorLeds),N.musicBeat!==void 0&&(i.musicBeat=N.musicBeat),N.musicEnergy!==void 0&&(i.musicEnergy=N.musicEnergy),N.stoplightGreen!==void 0&&(i.stoplightGreen=N.stoplightGreen),N.ambientMode!==void 0&&N.ambientMode!==i.ambientMode&&(i.ambientMode=N.ambientMode,l.setAmbient(i.ambientMode)),N.rearCam&&Object.assign(i.rearCam,N.rearCam)}function Li(N,ne,fe){var rt,xe;we();let Ge=I;I=N,ne&&(ne.state&&Ii(ne.state),Array.isArray(ne.doors)&&ds(ne.doors),Array.isArray(ne.seats)&&fs(ne.seats),Array.isArray(ne.pdc)&&Ki(ne.pdc),Array.isArray(ne.rearcam)&&Pi(ne.rearcam,!0)),ri(),(I==="pdc"||I==="signaal"||I==="rearcam")&&(dn(),Ge!=="pdc"&&Ge!=="signaal"&&Ge!=="rearcam"&&(K=i.pdc.frontFitted?1:0,z=i.pdc.rearFitted?1:0));let Xe=(rt=fe==null?void 0:fe.snapCamera)!=null?rt:!1,je=(xe=fe==null?void 0:fe.durationMs)!=null?xe:Xe?0:1600;Ve(je,!!Xe)}function Hi(N){Object.assign(e,N),u.updateCarColor(e.carColor),u.updateGlowColors(e.glowPrimary,e.glowSecondary),u.updatePlateText(e.plate),f.setAccentColor(e.glowPrimary),ot=it(I,ke,D),Pe||(F.copy(ke),J.copy(D),ge=ot,Nt())}function mr(N){N.dpr!==void 0&&(n.dpr=Z.clamp(N.dpr,.5,2)),N.msaa!==void 0&&(n.msaa=N.msaa),N.toneMappingExposure!==void 0&&(n.toneMappingExposure=Z.clamp(N.toneMappingExposure,.6,2)),N.motionBlurStrength!==void 0&&(n.motionBlurStrength=Z.clamp(N.motionBlurStrength,0,1),n.motionBlurStrength<=.01&&(Ae=!1)),N.qualityTier!==void 0&&N.qualityTier!==n.qualityTier&&(n.qualityTier=N.qualityTier,y(n.qualityTier))}function ks(N,ne,fe){if(Array.isArray(N.position)?ne.set(N.position[0],N.position[1],N.position[2]):ne.copy(N.position),N.target){Array.isArray(N.target)?fe.set(N.target[0],N.target[1],N.target[2]):fe.copy(N.target);return}Array.isArray(N.quaternion)?Y.set(N.quaternion[0],N.quaternion[1],N.quaternion[2],N.quaternion[3]):Y.copy(N.quaternion),G.set(0,0,-4.5).applyQuaternion(Y),fe.copy(ne).add(G)}function Gs(N){wt(N);let ne=h.group.visible,fe=u.signals.group.visible,Ge=u.seatbelts.group.visible,Xe=f.group.visible;h.setVisible(!0),u.signals.setVisible(!0),u.seatbelts.group.visible=!0,f.group.visible=!0,N.compile(r,a),h.setVisible(ne),u.signals.setVisible(fe),u.seatbelts.group.visible=Ge,f.group.visible=Xe}return{rig:d,station:u,rearCam:h,headunitStage:f,mapMarker:m,studioScene:r,studioCamera:a,state:i,prefs:e,quality:n,update:Ci,stepScene:Bs,getCameraTarget:()=>J,renderStudio:gi,mode:Li,getActiveMode:()=>I,setState:Ii,setStyle:Hi,setQuality:mr,setLod:A,setAmbientMode:N=>{i.ambientMode=N,l.setAmbient(N),r.environmentIntensity=wc[N].env},setMapMarkerVisible:N=>{g=N,m.visible=N&&C==="map"},setAspect:N=>{N>.1&&(O=N,ot=it(I,ke,D),Pe||(F.copy(ke),J.copy(D),ge=ot),Nt())},setDoorsArray:ds,setSeatsArray:fs,setPdcArray:Ki,setRearCamArray:Pi,handoverCamera:(N,ne)=>(we(),!ne||(N!=null?N:0)<=0?(L=!0,Pe=!1,le=!1,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,A(T),Promise.resolve()):(L=!1,ks(ne,G,re),new Promise(fe=>{Le=()=>{A(T),fe()},yt(G,re,ne.fov||ge,N!=null?N:1600,!1,!0)}))),takeBackCamera:(N=1600,ne)=>{we(),L=!1,A("studio"),ne&&(ks(ne,F,J),ge=ne.fov||ge,ve.set(0,0,0),Ne.set(0,0,0),Be=0,Nt()),Ve(N,N<=0)},applyClearState:Ji,warm:Gs,compileStudio:Gs,dispose:()=>{we(),M.forEach(N=>N.dispose()),v.dispose(),p.dispose(),oe==null||oe.dispose(),Re==null||Re.dispose(),ae==null||ae.dispose(),He==null||He.dispose(),Ie==null||Ie.dispose(),h.dispose(),f.dispose(),u.dispose()}}}var vp={linksvoor:"LV",rechtsvoor:"RV",linksachter:"LA",rechtsachter:"RA",motorkap:"KAP",achterbak:"KLEP"},Y_=["bestuurder","bijrijder","linksachter","middenachter","rechtsachter"],Z_={bestuurder:"LV",bijrijder:"RV",linksachter:"LA",middenachter:"MA",rechtsachter:"RA"};function Ep(s){return s.left==="rood"||s.center==="rood"||s.right==="rood"?"rood":s.left==="oranje"||s.center==="oranje"||s.right==="oranje"?"oranje":s.left==="groen"||s.center==="groen"||s.right==="groen"?"groen":"uit"}var ct=null,In=null,jn=!0,pr=0,_h=0;function Ac(){var t,n;if(!ct)return;let e=ct.getActiveMode()==="rearcam"&&ct.state.rearCam.transparent&&ct.state.rearCam.viewIdx===0;(t=document.getElementById("backdrop"))==null||t.classList.toggle("transparent",e),(n=document.getElementById("stage-card"))==null||n.classList.toggle("transparent",e)}function Us(){let s=document.getElementById("stage-pills");if(!s||!ct)return;let e=ct.getActiveMode(),t=e==="rearcam"&&ct.state.rearCam.transparent&&ct.state.rearCam.viewIdx===0,n=e==="showcase"||e==="idle"||e==="nav_drive"||e==="shutdown"||t||!ct.prefs.showPills;if(s.classList.toggle("hidden",n),!n){if(s.innerHTML="",e==="door"||e==="deuren")Object.keys(vp).forEach(i=>{let r=document.createElement("span");r.className=ct.state.doors[i]?"pill active":"pill",r.textContent=vp[i],s.appendChild(r)});else if(e==="belt"||e==="gordels")Y_.forEach(i=>{let r=document.createElement("span");r.className=ct.state.seats[i]?"pill active":"pill",r.textContent=Z_[i],s.appendChild(r)});else if(e==="pdc"||e==="signaal"||e==="rearcam"){let i=Ep(ct.state.pdc.front),r=Ep(ct.state.pdc.rear),o=ct.state.pdc.sidesActive&&(i!=="uit"||r!=="uit"),a=e==="rearcam"?[{label:`${Math.round(ct.state.steerDeg)}\xB0`,state:Math.abs(ct.state.steerDeg)>3?"warn":"uit"},{label:"ACHTER",state:r},{label:"VOOR",state:i}]:[{label:"VOOR",state:i},{label:"ACHTER",state:r},{label:"ZIJ",state:o?"on":"uit"}];for(let l of a){let c=document.createElement("span"),u="pill";l.state==="rood"||l.state==="on"?u+=" active":l.state==="oranje"||l.state==="warn"?u+=" warn":l.state==="groen"&&(u+=" ok"),c.className=u,c.textContent=l.label,s.appendChild(c)}}}}function Os(){jn||pr!==0||(_h=performance.now(),pr=requestAnimationFrame(_p))}function J_(){pr!==0&&(cancelAnimationFrame(pr),pr=0)}function yh(s=16){!ct||!In||ct.renderStudio(In,s)}function _p(){if(pr=0,jn||!ct||!In)return;let s=performance.now(),e=Math.min(33,Math.max(1,s-_h));_h=s,ct.renderStudio(In,e),pr=requestAnimationFrame(_p)}var mi=window;function K_(){var s,e;try{let t=(e=(s=mi.AstraStageBridge)==null?void 0:s.pullInitialState)==null?void 0:e.call(s);if(!t)return{};let n=JSON.parse(t),i={mode:n.mode,prefs:n.style,paused:n.paused};return Array.isArray(n.args)&&(n.mode==="door"||n.mode==="deuren"||n.mode==="showcase"?i.args={doors:n.args}:n.mode==="belt"||n.mode==="gordels"?i.args={seats:n.args}:n.mode==="pdc"||n.mode==="signaal"?i.args={pdc:n.args}:n.mode==="rearcam"&&(i.args={rearcam:n.args})),i}catch(t){return console.warn("[astra3d] bridge parse skipped",t),{}}}mi.__mode=(s,e,t)=>{ct&&(ct.mode(s,e,t),Ac(),Us(),yh(),jn||Os())};mi.__setState=s=>{ct&&(ct.setState(s),Us(),jn||Os())};mi.__setQuality=s=>{!ct||!In||(ct.setQuality(s),s.dpr!==void 0&&In.setPixelRatio(ct.quality.dpr),s.toneMappingExposure!==void 0&&(In.toneMappingExposure=ct.quality.toneMappingExposure))};mi.__setDoors=(s,e,t,n,i,r)=>{ct&&(ct.setDoorsArray([s,e,t,n,i,r]),jn=!1,Us(),Os())};mi.__setSeatbelts=(s,e,t,n,i)=>{ct&&(ct.setSeatsArray([s,e,t,n,i]),jn=!1,Us(),Os())};mi.__setPdc=(s,e,t,n,i,r,o)=>{ct&&(ct.setPdcArray([s,e,t,n,i,r,o]),jn=!1,Us(),Os())};mi.__setRearCam=(s,e,t,n,i,r,o,a,l,c,u,d,h)=>{if(!ct)return;let f=ct.state.rearCam.viewIdx,g=ct.state.rearCam.transparent;ct.setRearCamArray([s,e,t,n,i,r,o,a,l,c,u,d,h],!1),jn=!1,g!==ct.state.rearCam.transparent&&(Ac(),ct.applyClearState(In)),f!==ct.state.rearCam.viewIdx&&ct.mode("rearcam",void 0,{snapCamera:!0,durationMs:0}),Us(),Os()};mi.__setStyle=s=>{!ct||!In||(ct.setStyle(s),ct.applyClearState(In),Ac(),Us(),yh())};mi.__playEnter=()=>{let s=document.getElementById("backdrop");s&&(s.classList.remove("open"),s.offsetWidth,requestAnimationFrame(()=>s.classList.add("open")))};mi.__setPaused=s=>{jn=!!s;let e=document.getElementById("backdrop");jn?(J_(),e&&e.classList.remove("open")):(e&&!e.classList.contains("open")&&e.classList.add("open"),yh(),Os())};function $_(){let s=document.getElementById("canvas-wrap");if(!s)return;let e=K_();typeof e.paused=="boolean"&&(jn=e.paused);let t=new pc({antialias:!0,alpha:!0,powerPreference:"high-performance"});t.outputColorSpace=Gt,t.toneMapping=ta,t.toneMappingExposure=1.24,t.setPixelRatio(1),t.shadowMap.enabled=!1,In=t;let n=s.clientWidth||430,i=s.clientHeight||470;t.setSize(n,i,!1),t.domElement.style.width="100%",t.domElement.style.height="100%",t.domElement.style.display="block",s.appendChild(t.domElement);let r=Math.min(2,t.capabilities.getMaxAnisotropy());ct=xp({maxAnisotropy:r,initialPrefs:e.prefs,mobileOptimized:!0,lod:"mapScene"}),ct.setAspect(n/i),e.mode&&ct.mode(e.mode,e.args,{snapCamera:!0,durationMs:0}),Ac(),Us(),ct.compileStudio(t),ct.renderStudio(t,16,n,i),new ResizeObserver(()=>{let c=s.clientWidth,u=s.clientHeight;c>0&&u>0&&ct&&In&&(ct.setAspect(c/u),In.setSize(c,u,!1),jn||ct.renderStudio(In,16,c,u))}).observe(s);let a="",l=()=>{let c=null;try{c=localStorage.getItem("astra.ambient")}catch{}let u=c==="day"||c==="dusk"||c==="night"?c:"night";u===a||!ct||!In||(a=u,ct.setAmbientMode(u),In.toneMappingExposure=wc[u].exposure,jn||ct.renderStudio(In,16))};l(),window.addEventListener("storage",c=>{c.key==="astra.ambient"&&l()}),setInterval(l,1e4),mi.__stageReady=!0,console.log("[astra3d] stage ready"),jn||Os()}$_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
