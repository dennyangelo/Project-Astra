self.__ASTRA_POLY="(function(){\nfunction at(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return n<0||n>=this.length?undefined:this[n];}\n[Array,String,Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array].forEach(function(C){if(!C.prototype.at)Object.defineProperty(C.prototype,'at',{value:at,writable:true,configurable:true});});\nif(!Object.hasOwn)Object.hasOwn=function(o,k){return Object.prototype.hasOwnProperty.call(o,k);};\nif(!String.prototype.replaceAll)String.prototype.replaceAll=function(a,b){return typeof a==='string'?this.split(a).join(b):this.replace(a,b);};\nif(!Promise.allSettled)Promise.allSettled=function(ps){return Promise.all(Array.from(ps,function(p){return Promise.resolve(p).then(function(v){return{status:'fulfilled',value:v};},function(e){return{status:'rejected',reason:e};});}));};\nif(typeof globalThis.FinalizationRegistry!=='function')globalThis.FinalizationRegistry=function(){this.register=function(){};this.unregister=function(){return false;};};\nif(typeof globalThis.WeakRef!=='function')globalThis.WeakRef=function(t){this.deref=function(){return t;};};\n[typeof CanvasRenderingContext2D!=='undefined'&&CanvasRenderingContext2D,typeof OffscreenCanvasRenderingContext2D!=='undefined'&&OffscreenCanvasRenderingContext2D,typeof Path2D!=='undefined'&&Path2D].forEach(function(C){if(C&&!C.prototype.roundRect)C.prototype.roundRect=function(x,y,w,h,r){r=Array.isArray(r)?(r[0]||0):(r||0);r=Math.max(0,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+r,y);this.lineTo(x+w-r,y);this.quadraticCurveTo(x+w,y,x+w,y+r);this.lineTo(x+w,y+h-r);this.quadraticCurveTo(x+w,y+h,x+w-r,y+h);this.lineTo(x+r,y+h);this.quadraticCurveTo(x,y+h,x,y+h-r);this.lineTo(x,y+r);this.quadraticCurveTo(x,y,x+r,y);this.closePath();};});\nif(typeof Element!=='undefined'&&!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(){while(this.firstChild)this.removeChild(this.firstChild);this.append.apply(this,arguments);};\nif(typeof globalThis.structuredClone!=='function')globalThis.structuredClone=function(v){return JSON.parse(JSON.stringify(v));};\n})();";(0,eval)(self.__ASTRA_POLY);
(()=>{var od=0,hu=1,ad=2;var Ko=1,ld=2,Gr=3,ws=0,Tn=1,xt=2,Qs=0,Rn=1,wn=2,du=3,fu=4,cd=5;var er=100,ud=101,hd=102,dd=103,fd=104,pd=200,md=201,gd=202,xd=203,pu=204,mu=205,vd=206,Ed=207,_d=208,yd=209,Md=210,Sd=211,bd=212,Td=213,Rd=214,Va=0,Wa=1,Xa=2,Pr=3,qa=4,Ya=5,Za=6,Ja=7,Ml=0,wd=1,Ad=2,Ni=0,gu=1,xu=2,vu=3,$o=4,Eu=5,_u=6,yu=7;var Mu=300,tr=301,zr=302,Sl=303,bl=304,Xn=1e3,Pi=1001,Ka=1002,_n=1003,Cd=1004;var jo=1005;var pn=1006,Tl=1007;var rs=1008;var qn=1009,Su=1010,bu=1011,Vr=1012,Rl=1013,Mi=1014,hi=1015,Si=1016,wl=1017,Al=1018,nr=1020,Tu=35902,Ru=35899,wu=1021,Au=1022,bi=1023,ts=1026,os=1027,Cl=1028,Pl=1029,As=1030,Il=1031;var Ll=1033,Qo=33776,ea=33777,ta=33778,na=33779,Hl=35840,Dl=35841,Nl=35842,Ul=35843,Ol=36196,Fl=37492,Bl=37496,kl=37488,Gl=37489,ia=37490,zl=37491,Vl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,Jl=37814,Kl=37815,$l=37816,jl=37817,Ql=37818,ec=37819,tc=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,sa=36285,lc=36286;var Eo=2300,$a=2301,Ga=2302,eu=2303,tu=2400,nu=2401,iu=2402;var Pd=3200;var ra=0,Id=1,Dn="",Ft="srgb",_o="srgb-linear",yo="linear",zt="srgb";var za=7680;var Ld=519,Hd=512,Dd=513,Nd=514,Cu=515,Ud=516,Od=517,Pu=518,Iu=519,Fd=35044,oa=35048;var Lu="300 es",li=2e3,Ir=2001;function Sp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function bp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bd(){let s=Mo("canvas");return s.style.display="block",s}var Ah={},Lr=null;function Hu(...s){let e="THREE."+s.shift();Lr?Lr("log",e,...s):console.log(e,...s)}function kd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ft(...s){s=kd(s);let e="THREE."+s.shift();if(Lr)Lr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function gt(...s){s=kd(s);let e="THREE."+s.shift();if(Lr)Lr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ys(...s){let e=s.join(" ");e in Ah||(Ah[e]=!0,ft(...s))}function Gd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zd={[Va]:Va,[Xa]:Za,[qa]:qa,[Pr]:Ya,[Wa]:Wa,[Za]:Xa,[Ja]:Ja,[Ya]:Pr},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ch=1234567,mo=Math.PI/180,Hr=180/Math.PI;function ir(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[s&255]+Pn[s>>8&255]+Pn[s>>16&255]+Pn[s>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Ct(s,e,t){return Math.max(e,Math.min(t,s))}function Du(s,e){return(s%e+e)%e}function Tp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Rp(s,e,t){return s!==e?(t-s)/(e-s):0}function go(s,e,t){return(1-t)*s+t*e}function wp(s,e,t,n){return go(s,e,1-Math.exp(-t*n))}function Ap(s,e=1){return e-Math.abs(Du(s,e*2)-e)}function Cp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Pp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ip(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Lp(s,e){return s+Math.random()*(e-s)}function Hp(s){return s*(.5-Math.random())}function Dp(s){s!==void 0&&(Ch=s);let e=Ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Np(s){return s*mo}function Up(s){return s*Hr}function Op(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Fp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Nu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*d,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*u,a*c);break;default:ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Uu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(s,e){if(e.constructor===Float32Array)return s;let t=Uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Wd(s,e){if(e.constructor===Float32Array)return s;let t=Uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var J={DEG2RAD:mo,RAD2DEG:Hr,generateUUID:ir,clamp:Ct,euclideanModulo:Du,mapLinear:Tp,inverseLerp:Rp,lerp:go,damp:wp,pingpong:Ap,smoothstep:Cp,smootherstep:Pp,randInt:Ip,randFloat:Lp,randFloatSpread:Hp,seededRandom:Dp,degToRad:Np,radToDeg:Up,isPowerOfTwo:Op,ceilPowerOfTwo:Fp,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:Bp,normalize:Wd,denormalize:Vd},zu=class zu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;var be=zu,ci=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(d!==v||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*v;p<0&&(h=-h,f=-f,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let E=Math.acos(p),y=Math.sin(E);m=Math.sin(m*E)/y,a=Math.sin(a*E)/y,l=l*m+h*a,c=c*m+f*a,u=u*m+g*a,d=d*m+v*a}else{l=l*m+h*a,c=c*m+f*a,u=u*m+g*a,d=d*m+v*a;let E=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=E,c*=E,u*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-a*f,e[t+2]=c*g+u*f+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;var P=Vu,Ic=new P,Ph=new ci,Wu=class Wu{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],E=i[1],y=i[4],_=i[7],b=i[2],S=i[5],x=i[8];return r[0]=o*v+a*E+l*b,r[3]=o*p+a*y+l*S,r[6]=o*m+a*_+l*x,r[1]=c*v+u*E+d*b,r[4]=c*p+u*y+d*S,r[7]=c*m+u*_+d*x,r[2]=h*v+f*E+g*b,r[5]=h*p+f*y+g*S,r[8]=h*m+f*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,g=t*d+n*h+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=h*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Ys("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return Ys("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return Ys("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wu.prototype.isMatrix3=!0;var yt=Wu,Lc=new yt,Ih=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let s={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===zt&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(i.r=Cr(i.r),i.g=Cr(i.g),i.b=Cr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Dn?yo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_o]:{primaries:e,whitePoint:n,transfer:yo,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),s}var Ot=kp();function es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Cr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var mr,ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Mo("canvas")),mr.width=e.width,mr.height=e.height;let i=mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Mo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gp=0,Dr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ir(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Hc(i[o].image)):r.push(Hc(i[o]))}else r=Hc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var zp=0,Dc=new P,kn=class s extends Li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Pi,i=Pi,r=pn,o=rs,a=bi,l=qn,c=s.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=ir(),this.name="",this.source=new Dr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Mu;kn.DEFAULT_ANISOTROPY=1;var Xu=class Xu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,b=(m+1)/2,S=(u+h)/4,x=(d+v)/4,M=(g+p)/4;return y>_&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=x/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=M/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=x/r,i=M/r),this.set(n,i,r,t),this}let E=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(d-v)/E,this.z=(h-u)/E,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xu.prototype.isVector4=!0;var sn=Xu,Qa=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new kn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Dr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},So=class extends kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yl=class yl{constructor(e,t,n,i,r,o,a,l,c,u,d,h,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,d,h,f,g,v,p)}set(e,t,n,i,r,o,a,l,c,u,d,h,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Wp)}lookAt(e,t,n){let i=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),fs.crossVectors(n,$n),fs.lengthSq()===0&&(Math.abs(n.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),fs.crossVectors(n,$n)),fs.normalize(),va.crossVectors($n,fs),i[0]=fs.x,i[4]=va.x,i[8]=$n.x,i[1]=fs.y,i[5]=va.y,i[9]=$n.y,i[2]=fs.z,i[6]=va.z,i[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],E=n[3],y=n[7],_=n[11],b=n[15],S=i[0],x=i[4],M=i[8],C=i[12],T=i[1],w=i[5],D=i[9],O=i[13],L=i[2],F=i[6],q=i[10],z=i[14],re=i[3],Y=i[7],te=i[11],V=i[15];return r[0]=o*S+a*T+l*L+c*re,r[4]=o*x+a*w+l*F+c*Y,r[8]=o*M+a*D+l*q+c*te,r[12]=o*C+a*O+l*z+c*V,r[1]=u*S+d*T+h*L+f*re,r[5]=u*x+d*w+h*F+f*Y,r[9]=u*M+d*D+h*q+f*te,r[13]=u*C+d*O+h*z+f*V,r[2]=g*S+v*T+p*L+m*re,r[6]=g*x+v*w+p*F+m*Y,r[10]=g*M+v*D+p*q+m*te,r[14]=g*C+v*O+p*z+m*V,r[3]=E*S+y*T+_*L+b*re,r[7]=E*x+y*w+_*F+b*Y,r[11]=E*M+y*D+_*q+b*te,r[15]=E*C+y*O+_*z+b*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],E=l*f-c*h,y=a*f-c*d,_=a*h-l*d,b=o*f-c*u,S=o*h-l*u,x=o*d-a*u;return t*(v*E-p*y+m*_)-n*(g*E-p*b+m*S)+i*(g*y-v*b+m*x)-r*(g*_-v*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],E=t*a-n*o,y=t*l-i*o,_=t*c-r*o,b=n*l-i*a,S=n*c-r*a,x=i*c-r*l,M=u*v-d*g,C=u*p-h*g,T=u*m-f*g,w=d*p-h*v,D=d*m-f*v,O=h*m-f*p,L=E*O-y*D+_*w+b*T-S*C+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return e[0]=(a*O-l*D+c*w)*F,e[1]=(i*D-n*O-r*w)*F,e[2]=(v*x-p*S+m*b)*F,e[3]=(h*S-d*x-f*b)*F,e[4]=(l*T-o*O-c*C)*F,e[5]=(t*O-i*T+r*C)*F,e[6]=(p*_-g*x-m*y)*F,e[7]=(u*x-h*_+f*y)*F,e[8]=(o*D-a*T+c*M)*F,e[9]=(n*T-t*D-r*M)*F,e[10]=(g*S-v*_+m*E)*F,e[11]=(d*_-u*S-f*E)*F,e[12]=(a*C-o*w-l*M)*F,e[13]=(t*w-n*C+i*M)*F,e[14]=(v*y-g*b-p*E)*F,e[15]=(u*b-d*y+h*E)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,g=r*d,v=o*u,p=o*d,m=a*d,E=l*c,y=l*u,_=l*d,b=n.x,S=n.y,x=n.z;return i[0]=(1-(v+m))*b,i[1]=(f+_)*b,i[2]=(g-y)*b,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(h+m))*S,i[6]=(p+E)*S,i[7]=0,i[8]=(g+y)*x,i[9]=(p-E)*x,i[10]=(1-(h+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=gr.set(i[0],i[1],i[2]).length(),a=gr.set(i[4],i[5],i[6]).length(),l=gr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,u=1/a,d=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=li,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===li)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ir)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=li,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===li)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ir)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};yl.prototype.isMatrix4=!0;var Gt=yl,gr=new P,xi=new Gt,Vp=new P(0,0,0),Wp=new P(1,1,1),fs=new P,va=new P,$n=new P,Hh=new Gt,Dh=new ci,Hi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xp=0,Nh=new P,xr=new ci,Ji=new Gt,Ea=new P,ao=new P,qp=new P,Yp=new ci,Uh=new P(1,0,0),Oh=new P(0,1,0),Fh=new P(0,0,1),Bh={type:"added"},Zp={type:"removed"},vr={type:"childadded",child:null},Nc={type:"childremoved",child:null},mn=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Hi,n=new ci,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new yt}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Nh.copy(e).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(ao,Ea,this.up):Ji.lookAt(Ea,ao,this.up),this.quaternion.setFromRotationMatrix(Ji),i&&(Ji.extractRotation(i.matrixWorld),xr.setFromRotationMatrix(Ji),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bh),vr.child=e,this.dispatchEvent(vr),vr.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zp),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bh),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new P(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pt=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Uc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ot.workingColorSpace){if(e=Du(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Uc(o,r,e+1/3),this.g=Uc(o,r,e),this.b=Uc(o,r,e-1/3)}return Ot.colorSpaceToWorking(this,i),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Ot.workingToColorSpace(In.copy(this),e),Math.round(Ct(In.r*255,0,255))*65536+Math.round(Ct(In.g*255,0,255))*256+Math.round(Ct(In.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(In.copy(this),t);let n=In.r,i=In.g,r=In.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Ft){Ot.workingToColorSpace(In.copy(this),e);let t=In.r,n=In.g,i=In.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ps),this.setHSL(ps.h+e,ps.s+t,ps.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ps),e.getHSL(_a);let n=go(ps.h,_a.h,t),i=go(ps.s,_a.s,t),r=go(ps.l,_a.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Ne;Ne.NAMES=Xd;var Es=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new P,Ki=new P,Oc=new P,$i=new P,Er=new P,_r=new P,kh=new P,Fc=new P,Bc=new P,kc=new P,Gc=new sn,zc=new sn,Vc=new sn,vs=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vi.subVectors(e,t),i.cross(vi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){vi.subVectors(i,t),Ki.subVectors(n,t),Oc.subVectors(e,t);let o=vi.dot(vi),a=vi.dot(Ki),l=vi.dot(Oc),c=Ki.dot(Ki),u=Ki.dot(Oc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Gc.setScalar(0),zc.setScalar(0),Vc.setScalar(0),Gc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(zc,r.y),o.addScaledVector(Vc,r.z),o}static isFrontFacing(e,t,n,i){return vi.subVectors(n,t),Ki.subVectors(e,t),vi.cross(Ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),vi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Er.subVectors(i,n),_r.subVectors(r,n),Fc.subVectors(e,n);let l=Er.dot(Fc),c=_r.dot(Fc);if(l<=0&&c<=0)return t.copy(n);Bc.subVectors(e,i);let u=Er.dot(Bc),d=_r.dot(Bc);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(Er,o);kc.subVectors(e,r);let f=Er.dot(kc),g=_r.dot(kc);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(_r,a);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return kh.subVectors(r,i),a=(d-u)/(d-u+(f-g)),t.copy(i).addScaledVector(kh,a);let m=1/(p+v+h);return o=v*m,a=h*m,t.copy(n).addScaledVector(Er,o).addScaledVector(_r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(lo),Ma.subVectors(this.max,lo),yr.subVectors(e.a,lo),Mr.subVectors(e.b,lo),Sr.subVectors(e.c,lo),ms.subVectors(Mr,yr),gs.subVectors(Sr,Mr),Vs.subVectors(yr,Sr);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Vs.z,Vs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Vs.z,0,-Vs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Vs.y,Vs.x,0];return!Wc(t,yr,Mr,Sr,Ma)||(t=[1,0,0,0,1,0,0,0,1],!Wc(t,yr,Mr,Sr,Ma))?!1:(Sa.crossVectors(ms,gs),t=[Sa.x,Sa.y,Sa.z],Wc(t,yr,Mr,Sr,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new P,new P,new P,new P,new P,new P,new P,new P],Ei=new P,ya=new Di,yr=new P,Mr=new P,Sr=new P,ms=new P,gs=new P,Vs=new P,lo=new P,Ma=new P,Sa=new P,Ws=new P;function Wc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ws.fromArray(s,r);let a=i.x*Math.abs(Ws.x)+i.y*Math.abs(Ws.y)+i.z*Math.abs(Ws.z),l=e.dot(Ws),c=t.dot(Ws),u=n.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fn=new P,ba=new be,Kp=0,at=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fd,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?Uu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wd(e,this.array)}};var To=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ro=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},$p=new Di,co=new P,Xc=new P,_s=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$p.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(co,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(Xc)),this.expandByPoint(co.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jp=0,ai=new Gt,qc=new mn,br=new P,jn=new Di,uo=new Di,En=new P,ct=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sp(e)?Ro:To)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new yt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];jn.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(jn.min,uo.min),jn.expandByPoint(En),En.addVectors(jn.max,uo.max),jn.expandByPoint(En)):(jn.expandByPoint(uo.min),jn.expandByPoint(uo.max))}jn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)En.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(En));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)En.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(e,c),En.add(br)),i=Math.max(i,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new at(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;let u=new P,d=new P,h=new P,f=new be,g=new be,v=new be,p=new P,m=new P;function E(C,T,w){c[C]=c[T]=c[w]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,w),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,T),v.fromBufferAttribute(r,w),d.sub(u),h.sub(u),g.sub(f),v.sub(f);let D=1/(g.x*v.y-v.x*g.y);isFinite(D)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(D),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(D),a[C].add(p),a[T].add(p),a[w].add(p),l[C].add(m),l[T].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,T=y.length;C<T;++C){let w=y[C],D=w.start,O=w.count;for(let L=D,F=D+O;L<F;L+=3)E(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new P,b=new P,S=new P,x=new P;function M(C){S.fromBufferAttribute(i,C),x.copy(S);let T=a[C];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),b.crossVectors(x,T);let D=b.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,D)}for(let C=0,T=n.count;C<T;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,d=new P;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new at(h,u,d)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yc=new P,Qp=new P,e0=new yt,_i=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Yc.subVectors(n,t).cross(Qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Yc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e0.getNormalMatrix(e),i=this.coplanarPoint(Yc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},t0=0,ns=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=Rn,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Qi=new P,Zc=new P,Ta=new P,Ra=new P,Ur=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zc.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Ra.copy(this.origin).sub(Zc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ta),a=Ra.dot(this.direction),l=-Ra.dot(Ta),c=Ra.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Zc).addScaledVector(Ta,h),f}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=n.x-o.x,E=n.y-o.y,y=n.z-o.z,_=Math.abs(l),b=Math.abs(c),S=Math.abs(u),x,M,C,T,w,D,O,L,F,q,z,re;if(_>=b&&_>=S?(C=l,D=d,F=g,re=m,l>=0?(x=c,M=u,T=h,w=f,O=v,L=p,q=E,z=y):(x=u,M=c,T=f,w=h,O=p,L=v,q=y,z=E)):b>=S?(C=c,D=h,F=v,re=E,c>=0?(x=u,M=l,T=f,w=d,O=p,L=g,q=y,z=m):(x=l,M=u,T=d,w=f,O=g,L=p,q=m,z=y)):(C=u,D=f,F=p,re=y,u>=0?(x=l,M=c,T=d,w=h,O=g,L=v,q=m,z=E):(x=c,M=l,T=h,w=d,O=v,L=g,q=E,z=m)),C===0)return null;let Y=x/C,te=M/C,V=1/C,ge=T-Y*D,fe=w-te*D,W=O-Y*F,ae=L-te*F,Te=q-Y*re,Re=z-te*re,ve=Te*ae-Re*W,Ve=ge*Re-fe*Te,pt=W*fe-ae*ge;if(i){if(ve<0||Ve<0||pt<0)return null}else if((ve<0||Ve<0||pt<0)&&(ve>0||Ve>0||pt>0))return null;let _e=ve+Ve+pt;if(_e===0)return null;let Ie=V*(ve*D+Ve*F+pt*re);return(_e>0?Ie<0:Ie>0)?null:this.at(Ie/_e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gh=new Gt,Xs=new Ur,wa=new _s,zh=new P,Aa=new P,Ca=new P,Pa=new P,Jc=new P,Ia=new P,Vh=new P,La=new P,X=class extends mn{constructor(e=new ct,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Jc.fromBufferAttribute(d,e),o?Ia.addScaledVector(Jc,u):Ia.addScaledVector(Jc.sub(t),u))}t.add(Ia)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),!(wa.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(wa,zh)===null||Xs.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(Gh.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=o[p.materialIndex],E=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=E,b=y;_<b;_+=3){let S=a.getX(_),x=a.getX(_+1),M=a.getX(_+2);i=Ha(this,m,e,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let E=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);i=Ha(this,o,e,n,c,u,d,E,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=o[p.materialIndex],E=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=E,b=y;_<b;_+=3){let S=_,x=_+1,M=_+2;i=Ha(this,m,e,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let E=p,y=p+1,_=p+2;i=Ha(this,o,e,n,c,u,d,E,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function n0(s,e,t,n,i,r,o,a){let l;if(e.side===Tn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===ws,a),l===null)return null;La.copy(a),La.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(La);return c<t.near||c>t.far?null:{distance:c,point:La.clone(),object:s}}function Ha(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Aa),s.getVertexPosition(l,Ca),s.getVertexPosition(c,Pa);let u=n0(s,e,t,n,Aa,Ca,Pa,Vh);if(u){let d=new P;vs.getBarycoord(Vh,Aa,Ca,Pa,d),i&&(u.uv=vs.getInterpolatedAttribute(i,a,l,c,d,new be)),r&&(u.uv1=vs.getInterpolatedAttribute(r,a,l,c,d,new be)),o&&(u.normal=vs.getInterpolatedAttribute(o,a,l,c,d,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new P,materialIndex:0};vs.getNormal(Aa,Ca,Pa,h.normal),u.face=h,u.barycoord=d}return u}var wo=class extends kn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=_n,u=_n,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ao=class extends at{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new Gt,Wh=new Gt,Da=[],Xh=new Di,i0=new Gt,ho=new X,fo=new _s,ys=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,i0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Xh.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Xh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),fo.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(ho.geometry=this.geometry,ho.material=this.material,ho.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(n),e.ray.intersectsSphere(fo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Tr),Wh.multiplyMatrices(n,Tr),ho.matrixWorld=Wh,ho.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,t.push(l)}Da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wo(new Float32Array(i*this.count),i,this.count,Cl,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qs=new _s,s0=new be(.5,.5),Na=new P,Ms=class{constructor(e=new _i,t=new _i,n=new _i,i=new _i,r=new _i,o=new _i){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],E=r[12],y=r[13],_=r[14],b=r[15];if(i[0].setComponents(c-o,f-u,m-g,b-E).normalize(),i[1].setComponents(c+o,f+u,m+g,b+E).normalize(),i[2].setComponents(c+a,f+d,m+v,b+y).normalize(),i[3].setComponents(c-a,f-d,m-v,b-y).normalize(),n)i[4].setComponents(l,h,p,_).normalize(),i[5].setComponents(c-l,f-h,m-p,b-_).normalize();else if(i[4].setComponents(c-l,f-h,m-p,b-_).normalize(),t===li)i[5].setComponents(c+l,f+h,m+p,b+_).normalize();else if(t===Ir)i[5].setComponents(l,h,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);let t=s0.distanceTo(e.center);return qs.radius=.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Na.x=i.normal.x>0?e.max.x:e.min.x,Na.y=i.normal.y>0?e.max.y:e.min.y,Na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qh=new Gt,tl=class s{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ms),n[i].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ms),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Co=class extends kn{constructor(e=[],t=tr,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},en=class extends kn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends kn{constructor(e,t,n=Mi,i,r,o,a=_n,l=_n,c,u=ts,d=1){if(u!==ts&&u!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Po=class extends is{constructor(e,t=Mi,n=tr,i,r,o=_n,a=_n,l,c=ts){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Io=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rt=class s extends ct{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(d,2));function g(v,p,m,E,y,_,b,S,x,M,C){let T=_/x,w=b/M,D=_/2,O=b/2,L=S/2,F=x+1,q=M+1,z=0,re=0,Y=new P;for(let te=0;te<q;te++){let V=te*w-O;for(let ge=0;ge<F;ge++){let fe=ge*T-D;Y[v]=fe*E,Y[p]=V*y,Y[m]=L,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[p]=0,Y[m]=S>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(ge/x),d.push(1-te/M),z+=1}}for(let te=0;te<M;te++)for(let V=0;V<x;V++){let ge=h+V+F*te,fe=h+V+F*(te+1),W=h+(V+1)+F*(te+1),ae=h+(V+1)+F*te;l.push(ge,fe,ae),l.push(fe,W,ae),re+=6}a.addGroup(f,re,C),f+=re,h+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Wt=class s extends ct{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=n*2+r,v=i+1,p=new P,m=new P;for(let E=0;E<=g;E++){let y=0,_=0,b=0,S=0;if(E<=n){let C=E/n,T=C*Math.PI/2;_=-u-e*Math.cos(T),b=e*Math.sin(T),S=-e*Math.cos(T),y=C*d}else if(E<=n+r){let C=(E-n)/r;_=-u+C*t,b=e,S=0,y=d+C*h}else{let C=(E-n-r)/n,T=C*Math.PI/2;_=u+e*Math.sin(T),b=e*Math.cos(T),S=e*Math.sin(T),y=d+h+C*d}let x=Math.max(0,Math.min(1,y/f)),M=0;E===0?M=.5/i:E===g&&(M=-.5/i);for(let C=0;C<=i;C++){let T=C/i,w=T*Math.PI*2,D=Math.sin(w),O=Math.cos(w);m.x=-b*O,m.y=_,m.z=b*D,a.push(m.x,m.y,m.z),p.set(-b*O,S,b*D),p.normalize(),l.push(p.x,p.y,p.z),c.push(T+M,x)}if(E>0){let C=(E-1)*v;for(let T=0;T<i;T++){let w=C+T,D=C+T+1,O=E*v+T,L=E*v+T+1;o.push(w,D,O),o.push(D,L,O)}}}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Lo=class s extends ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,u=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},qt=class s extends ct{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,v=[],p=n/2,m=0;E(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2));function E(){let _=new P,b=new P,S=0,x=(t-e)/n;for(let M=0;M<=r;M++){let C=[],T=M/r,w=T*(t-e)+e;for(let D=0;D<=i;D++){let O=D/i,L=O*l+a,F=Math.sin(L),q=Math.cos(L);b.x=w*F,b.y=-T*n+p,b.z=w*q,d.push(b.x,b.y,b.z),_.set(F,x,q).normalize(),h.push(_.x,_.y,_.z),f.push(O,1-T),C.push(g++)}v.push(C)}for(let M=0;M<i;M++)for(let C=0;C<r;C++){let T=v[C][M],w=v[C+1][M],D=v[C+1][M+1],O=v[C][M+1];(e>0||C!==0)&&(u.push(T,w,O),S+=3),(t>0||C!==r-1)&&(u.push(w,D,O),S+=3)}c.addGroup(m,S,0),m+=S}function y(_){let b=g,S=new be,x=new P,M=0,C=_===!0?e:t,T=_===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,p*T,0),h.push(0,T,0),f.push(.5,.5),g++;let w=g;for(let D=0;D<=i;D++){let L=D/i*l+a,F=Math.cos(L),q=Math.sin(L);x.x=C*q,x.y=p*T,x.z=C*F,d.push(x.x,x.y,x.z),h.push(0,T,0),S.x=F*.5+.5,S.y=q*.5*T+.5,f.push(S.x,S.y),g++}for(let D=0;D<i;D++){let O=b+D,L=w+D;_===!0?u.push(L,L+1,O):u.push(L+1,L,O),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ho=class s extends qt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new be:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new Gt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ct(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ct(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends Qn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nl=class extends Or{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Yh=new P,Zh=new P,Kc=new Ou,$c=new Ou,jc=new Ou,un=class extends Qn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Zh.subVectors(i[0],i[1]).add(i[0]),c=Zh);let d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Yh.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Yh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Kc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,v,p),$c.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,v,p),jc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),$c.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),jc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Kc.calc(l),$c.calc(l),jc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function r0(s,e){let t=1-s;return t*t*e}function o0(s,e){return 2*(1-s)*s*e}function a0(s,e){return s*s*e}function xo(s,e,t,n){return r0(s,e)+o0(s,t)+a0(s,n)}function l0(s,e){let t=1-s;return t*t*t*e}function c0(s,e){let t=1-s;return 3*t*t*s*e}function u0(s,e){return 3*(1-s)*s*s*e}function h0(s,e){return s*s*s*e}function vo(s,e,t,n,i){return l0(s,e)+c0(s,t)+u0(s,n)+h0(s,i)}var Do=class extends Qn{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(e,i.x,r.x,o.x,a.x),vo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},il=class extends Qn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(e,i.x,r.x,o.x,a.x),vo(e,i.y,r.y,o.y,a.y),vo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},No=class extends Qn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends Qn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Qn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,i.x,r.x,o.x),xo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends Qn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,i.x,r.x,o.x),xo(e,i.y,r.y,o.y),xo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Jh(a,l.x,c.x,u.x,d.x),Jh(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:un,CubicBezierCurve:Do,CubicBezierCurve3:il,EllipseCurve:Or,LineCurve:No,LineCurve3:sl,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:Oo,SplineCurve:Fo}),ol=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new rl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Zs=class extends ol{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new No(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Uo(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Do(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Or(e,t,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ui=class extends Zs{constructor(e){super(e),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Zs().fromJSON(i))}return this}};function d0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=qd(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=x0(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,d=l;for(let h=t;h<i;h+=t){let f=s[h],g=s[h+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Bo(r,o,t,a,l,c,0),o}function qd(s,e,t,n,i){let r;if(i===A0(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Kh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Kh(o/n|0,s[o],s[o+1],r);return r&&Fr(r,r.next)&&(Go(r),r=r.next),r}function Js(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||on(t.prev,t,t.next)===0)){if(Go(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Bo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&M0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?p0(s,n,i,r):f0(s)){e.push(l.i,s.i,c.i),Go(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=m0(Js(s),e),Bo(s,e,t,n,i,r,2)):o===2&&g0(s,e,t,n,i,r):Bo(Js(s),e,t,n,i,r,1);break}}}function f0(s){let e=s.prev,t=s,n=s.next;if(on(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),d=Math.min(a,l,c),h=Math.max(i,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&po(i,a,r,l,o,c,g.x,g.y)&&on(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p0(s,e,t,n){let i=s.prev,r=s,o=s.next;if(on(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,h=o.y,f=Math.min(a,l,c),g=Math.min(u,d,h),v=Math.max(a,l,c),p=Math.max(u,d,h),m=su(f,g,e,t,n),E=su(v,p,e,t,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=E;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&po(a,u,l,d,c,h,y.x,y.y)&&on(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&po(a,u,l,d,c,h,_.x,_.y)&&on(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&po(a,u,l,d,c,h,y.x,y.y)&&on(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=E;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&po(a,u,l,d,c,h,_.x,_.y)&&on(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function m0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Fr(n,i)&&Zd(n,t,t.next,i)&&ko(n,i)&&ko(i,n)&&(e.push(n.i,t.i,i.i),Go(t),Go(t.next),t=s=i),t=t.next}while(t!==s);return Js(t)}function g0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T0(o,a)){let l=Jd(o,a);o=Js(o,o.next),l=Js(l,l.next),Bo(o,e,t,n,i,r,0),Bo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function x0(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=qd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(b0(c))}i.sort(v0);for(let r=0;r<i.length;r++)t=E0(i[r],t);return t}function v0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function E0(s,e){let t=_0(s,e);if(!t)return e;let n=Jd(t,s);return Js(n,n.next),Js(t,t.next)}function _0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Fr(s,t))return t;do{if(Fr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yd(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);ko(t,s)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&y0(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function y0(s,e){return on(s.prev,s,e.prev)<0&&on(e.next,s,s.next)<0}function M0(s,e,t,n){let i=s;do i.z===0&&(i.z=su(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,S0(i)}function S0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function su(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function b0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Yd(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function po(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Yd(s,e,t,n,i,r,o,a)}function T0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!R0(s,e)&&(ko(s,e)&&ko(e,s)&&w0(s,e)&&(on(s.prev,s,e.prev)||on(s,e.prev,e))||Fr(s,e)&&on(s.prev,s,s.next)>0&&on(e.prev,e,e.next)>0)}function on(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Fr(s,e){return s.x===e.x&&s.y===e.y}function Zd(s,e,t,n){let i=Oa(on(s,e,t)),r=Oa(on(s,e,n)),o=Oa(on(t,n,s)),a=Oa(on(t,n,e));return!!(i!==r&&o!==a||i===0&&Ua(s,t,e)||r===0&&Ua(s,n,e)||o===0&&Ua(t,s,n)||a===0&&Ua(t,e,n))}function Ua(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Oa(s){return s>0?1:s<0?-1:0}function R0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Zd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ko(s,e){return on(s.prev,s,s.next)<0?on(s,e,s.next)>=0&&on(s,s.prev,e)>=0:on(s,e,s.prev)<0||on(s,s.next,e)<0}function w0(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Jd(s,e){let t=ru(s.i,s.x,s.y),n=ru(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kh(s,e,t,n){let i=ru(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Go(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ru(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ou=class{static triangulate(e,t,n=2){return d0(e,t,n)}},Ii=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];$h(e),jh(n,e);let o=e.length;t.forEach($h);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,jh(n,t[l]);let a=ou.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function $h(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function jh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ss=class s extends ct{constructor(e=new ui([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new dt(i,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:C0,y,_=!1,b,S,x,M;if(m){y=m.getSpacedPoints(u),_=!0,h=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,Q),S=new P,x=new P,M=new P}h||(p=0,f=0,g=0,v=0);let C=a.extractPoints(c),T=C.shape,w=C.holes;if(!Ii.isClockWise(T)){T=T.reverse();for(let Q=0,Z=w.length;Q<Z;Q++){let B=w[Q];Ii.isClockWise(B)&&(w[Q]=B.reverse())}}function O(Q){let B=10000000000000001e-36,G=Q[0];for(let ee=1;ee<=Q.length;ee++){let xe=ee%Q.length,me=Q[xe],De=me.x-G.x,ze=me.y-G.y,We=De*De+ze*ze,N=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(G.x),Math.abs(G.y)),st=B*N*N;if(We<=st){Q.splice(xe,1),ee--;continue}G=me}}O(T),w.forEach(O);let L=w.length,F=T;for(let Q=0;Q<L;Q++){let Z=w[Q];T=T.concat(Z)}function q(Q,Z,B){return Z||gt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(Z,B)}let z=T.length;function re(Q,Z,B){let G,ee,xe,me=Q.x-Z.x,De=Q.y-Z.y,ze=B.x-Q.x,We=B.y-Q.y,N=me*me+De*De,st=me*We-De*ze;if(Math.abs(st)>Number.EPSILON){let Je=Math.sqrt(N),mt=Math.sqrt(ze*ze+We*We),Me=Z.x-De/Je,wt=Z.y+me/Je,$e=B.x-We/mt,it=B.y+ze/mt,I=(($e-Me)*We-(it-wt)*ze)/(me*We-De*ze);G=Me+me*I-Q.x,ee=wt+De*I-Q.y;let R=G*G+ee*ee;if(R<=2)return new be(G,ee);xe=Math.sqrt(R/2)}else{let Je=!1;me>Number.EPSILON?ze>Number.EPSILON&&(Je=!0):me<-Number.EPSILON?ze<-Number.EPSILON&&(Je=!0):Math.sign(De)===Math.sign(We)&&(Je=!0),Je?(G=-De,ee=me,xe=Math.sqrt(N)):(G=me,ee=De,xe=Math.sqrt(N/2))}return new be(G/xe,ee/xe)}let Y=[];for(let Q=0,Z=F.length,B=Z-1,G=Q+1;Q<Z;Q++,B++,G++)B===Z&&(B=0),G===Z&&(G=0),Y[Q]=re(F[Q],F[B],F[G]);let te=[],V,ge=Y.concat();for(let Q=0,Z=L;Q<Z;Q++){let B=w[Q];V=[];for(let G=0,ee=B.length,xe=ee-1,me=G+1;G<ee;G++,xe++,me++)xe===ee&&(xe=0),me===ee&&(me=0),V[G]=re(B[G],B[xe],B[me]);te.push(V),ge=ge.concat(V)}let fe;if(p===0)fe=Ii.triangulateShape(F,w);else{let Q=[],Z=[];for(let B=0;B<p;B++){let G=B/p,ee=f*Math.cos(G*Math.PI/2),xe=g*Math.sin(G*Math.PI/2)+v;for(let me=0,De=F.length;me<De;me++){let ze=q(F[me],Y[me],xe);Ve(ze.x,ze.y,-ee),G===0&&Q.push(ze)}for(let me=0,De=L;me<De;me++){let ze=w[me];V=te[me];let We=[];for(let N=0,st=ze.length;N<st;N++){let Je=q(ze[N],V[N],xe);Ve(Je.x,Je.y,-ee),G===0&&We.push(Je)}G===0&&Z.push(We)}}fe=Ii.triangulateShape(Q,Z)}let W=fe.length,ae=g+v;for(let Q=0;Q<z;Q++){let Z=h?q(T[Q],ge[Q],ae):T[Q];_?(x.copy(b.normals[0]).multiplyScalar(Z.x),S.copy(b.binormals[0]).multiplyScalar(Z.y),M.copy(y[0]).add(x).add(S),Ve(M.x,M.y,M.z)):Ve(Z.x,Z.y,0)}for(let Q=1;Q<=u;Q++)for(let Z=0;Z<z;Z++){let B=h?q(T[Z],ge[Z],ae):T[Z];_?(x.copy(b.normals[Q]).multiplyScalar(B.x),S.copy(b.binormals[Q]).multiplyScalar(B.y),M.copy(y[Q]).add(x).add(S),Ve(M.x,M.y,M.z)):Ve(B.x,B.y,d/u*Q)}for(let Q=p-1;Q>=0;Q--){let Z=Q/p,B=f*Math.cos(Z*Math.PI/2),G=g*Math.sin(Z*Math.PI/2)+v;for(let ee=0,xe=F.length;ee<xe;ee++){let me=q(F[ee],Y[ee],G);Ve(me.x,me.y,d+B)}for(let ee=0,xe=w.length;ee<xe;ee++){let me=w[ee];V=te[ee];for(let De=0,ze=me.length;De<ze;De++){let We=q(me[De],V[De],G);_?Ve(We.x,We.y+y[u-1].y,y[u-1].x+B):Ve(We.x,We.y,d+B)}}}Te(),Re();function Te(){let Q=i.length/3;if(h){let Z=0,B=z*Z;for(let G=0;G<W;G++){let ee=fe[G];pt(ee[2]+B,ee[1]+B,ee[0]+B)}Z=u+p*2,B=z*Z;for(let G=0;G<W;G++){let ee=fe[G];pt(ee[0]+B,ee[1]+B,ee[2]+B)}}else{for(let Z=0;Z<W;Z++){let B=fe[Z];pt(B[2],B[1],B[0])}for(let Z=0;Z<W;Z++){let B=fe[Z];pt(B[0]+z*u,B[1]+z*u,B[2]+z*u)}}n.addGroup(Q,i.length/3-Q,0)}function Re(){let Q=i.length/3,Z=0;ve(F,Z),Z+=F.length;for(let B=0,G=w.length;B<G;B++){let ee=w[B];ve(ee,Z),Z+=ee.length}n.addGroup(Q,i.length/3-Q,1)}function ve(Q,Z){let B=Q.length;for(;--B>=0;){let G=B,ee=B-1;ee<0&&(ee=Q.length-1);for(let xe=0,me=u+p*2;xe<me;xe++){let De=z*xe,ze=z*(xe+1),We=Z+G+De,N=Z+ee+De,st=Z+ee+ze,Je=Z+G+ze;_e(We,N,st,Je)}}}function Ve(Q,Z,B){l.push(Q),l.push(Z),l.push(B)}function pt(Q,Z,B){Ie(Q),Ie(Z),Ie(B);let G=i.length/3,ee=E.generateTopUV(n,i,G-3,G-2,G-1);Ge(ee[0]),Ge(ee[1]),Ge(ee[2])}function _e(Q,Z,B,G){Ie(Q),Ie(Z),Ie(G),Ie(Z),Ie(B),Ie(G);let ee=i.length/3,xe=E.generateSideWallUV(n,i,ee-6,ee-3,ee-2,ee-1);Ge(xe[0]),Ge(xe[1]),Ge(xe[3]),Ge(xe[1]),Ge(xe[2]),Ge(xe[3])}function Ie(Q){i.push(l[Q*3+0]),i.push(l[Q*3+1]),i.push(l[Q*3+2])}function Ge(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return P0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new rl[i.type]().fromJSON(i)),new s(n,e.options)}},C0={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new be(r,o),new be(a,l),new be(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-d),new be(h,1-g),new be(v,1-m)]:[new be(a,1-l),new be(u,1-d),new be(f,1-g),new be(p,1-m)]}};function P0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var zo=class s extends ct{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ct(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,d=new P,h=new be,f=new P,g=new P,v=new P,p=0,m=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:p=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let E=0;E<=t;E++){let y=n+E*u*i,_=Math.sin(y),b=Math.cos(y);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*_,d.y=e[S].y,d.z=e[S].x*b,o.push(d.x,d.y,d.z),h.x=E/t,h.y=S/(e.length-1),a.push(h.x,h.y);let x=l[3*S+0]*_,M=l[3*S+1],C=l[3*S+0]*b;c.push(x,M,C)}}for(let E=0;E<t;E++)for(let y=0;y<e.length-1;y++){let _=y+E*e.length,b=_,S=_+e.length,x=_+e.length+1,M=_+1;r.push(b,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var bn=class s extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){let E=m*h-o;for(let y=0;y<c;y++){let _=y*d-r;g.push(_,-E,0),v.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let y=E+c*m,_=E+c*(m+1),b=E+1+c*(m+1),S=E+1+c*m;f.push(y,_,S),f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Vo=class s extends ct{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/i,f=new P,g=new be;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let v=0;v<i;v++){let p=v*(n+1);for(let m=0;m<n;m++){let E=m+p,y=E,_=E+n+1,b=E+n+2,S=E+1;a.push(y,_,S),a.push(_,b,S)}}this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Wo=class s extends ct{constructor(e=new ui([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new dt(i,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(o,2));function c(u){let d=i.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;Ii.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let E=g[p];Ii.isClockWise(E)===!0&&(g[p]=E.reverse())}let v=Ii.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let E=g[p];f=f.concat(E)}for(let p=0,m=f.length;p<m;p++){let E=f[p];i.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let p=0,m=v.length;p<m;p++){let E=v[p],y=E[0]+d,_=E[1]+d,b=E[2]+d;n.push(y,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return I0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function I0(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ks=class s extends ct{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new P,h=new P,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let E=[],y=m/n,_=o+y*a,b=e*Math.cos(_),S=Math.sqrt(e*e-b*b),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let C=M/t,T=i+C*r;d.x=-S*Math.cos(T),d.y=b,d.z=S*Math.sin(T),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(C+x,1-y),E.push(c++)}u.push(E)}for(let m=0;m<n;m++)for(let E=0;E<t;E++){let y=u[m][E+1],_=u[m][E],b=u[m+1][E],S=u[m+1][E+1];(m!==0||o>0)&&f.push(y,_,S),(m!==n-1||l<Math.PI)&&f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yi=class s extends ct{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],h=new P,f=new P,g=new P;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let m=0;m<=i;m++){let E=m/i*r;f.x=(e+t*Math.cos(p))*Math.cos(E),f.y=(e+t*Math.cos(p))*Math.sin(E),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=i;p++){let m=(i+1)*v+p-1,E=(i+1)*(v-1)+p-1,y=(i+1)*(v-1)+p,_=(i+1)*v+p;l.push(m,E,_),l.push(E,y,_)}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var tn=class s extends ct{constructor(e=new Oo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new be,u=new P,d=[],h=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2));function v(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),E(),m()}function p(y){u=e.getPointAt(y/t,u);let _=o.normals[y],b=o.binormals[y];for(let S=0;S<=i;S++){let x=S/i*Math.PI*2,M=Math.sin(x),C=-Math.cos(x);l.x=C*_.x+M*b.x,l.y=C*_.y+M*b.y,l.z=C*_.z+M*b.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){let b=(i+1)*(y-1)+(_-1),S=(i+1)*y+(_-1),x=(i+1)*y+_,M=(i+1)*(y-1)+_;g.push(b,S,M),g.push(S,x,M)}}function E(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new rl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function sr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Qh(i))i.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Qh(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Nn(s){let e={};for(let t=0;t<s.length;t++){let n=sr(s[t]);for(let i in n)e[i]=n[i]}return e}function Qh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function L0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Fu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var Kd={clone:sr,merge:Nn},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(i.value);break;case"v2":this.uniforms[n].value=new be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new sn().fromArray(i.value);break;case"m3":this.uniforms[n].value=new yt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},al=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ys('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xo=class extends ns{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ra,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ll=class extends ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Fa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ss=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends Ss{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=e,a=2*t-n;break;case iu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:o=e,l=2*n-t;break;case iu:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,E=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,y=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+E*o[c+b]+y*o[l+b]+_*o[d+b];return r}},hl=class extends Ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},dl=class extends Ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},fl=class extends Ss{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(i-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*g;return r}let h=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[c+g],p=o[l+g],m=f*h+g*2,E=d[m],y=d[m+1],_=e*h+g*2,b=u[_],S=u[_+1],x=U0(n,t,E,b,i);r[g]=$d(x,v,y,S,p)}return r}};function $d(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function N0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function U0(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=$d(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=N0(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ei=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Fa(e.settings)&&(n.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Eo:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break;case eu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Fa(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Fa(this.settings)&&(td(this.settings.inTangents,e),td(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){gt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){gt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&bp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){gt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ga,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ed(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function td(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=$a;var bs=class extends ei{constructor(e,t,n){super(e,t,n)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Eo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};pl.prototype.ValueTypeName="color";var ml=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};ml.prototype.ValueTypeName="number";var gl=class extends Ss{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)ci.slerpFlat(r,0,o,c-a,o,c,l);return r}},qo=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends ei{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=Eo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends ei{constructor(e,t,n,i){super(e,t,n,i)}};xl.prototype.ValueTypeName="vector";var vl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jd=new vl,El=class{constructor(e){this.manager=e!==void 0?e:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Yo=class extends Br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qc=new Gt,nd=new P,id=new P,Zo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(nd),id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(id),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ir||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ba=new P,ka=new ci,Ci=new P,Jo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,ka,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ba,ka,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},xs=new P,sd=new be,rd=new be,Ln=class extends Jo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,sd,rd),t.subVectors(rd,sd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var au=class extends Zo{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0}},$s=class extends Br{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},js=class extends Jo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lu=class extends Zo{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new lu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var wr=-90,Ar=1,kr=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ln(wr,Ar,e,t);i.layers=this.layers,this.add(i);let r=new Ln(wr,Ar,e,t);r.layers=this.layers,this.add(r);let o=new Ln(wr,Ar,e,t);o.layers=this.layers,this.add(o);let a=new Ln(wr,Ar,e,t);a.layers=this.layers,this.add(a);let l=new Ln(wr,Ar,e,t);l.layers=this.layers,this.add(l);let c=new Ln(wr,Ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_l=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bu="\\[\\]\\.:\\/",O0=new RegExp("["+Bu+"]","g"),ku="[^"+Bu+"]",F0="[^"+Bu.replace("\\.","")+"]",B0=/((?:WC+[\/:])*)/.source.replace("WC",ku),k0=/(WCOD+)?/.source.replace("WCOD",F0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),V0=new RegExp("^"+B0+k0+G0+z0+"$"),W0=["material","materials","bones","map"],cu=class{constructor(e,t,n){let i=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){let t=V0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=cu;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var qu=class qu{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};qu.prototype.isMatrix2=!0;var uu=qu;function Gu(s,e,t,n){let i=X0(n);switch(t){case wu:return s*e;case Cl:return s*e/i.components*i.byteLength;case Pl:return s*e/i.components*i.byteLength;case As:return s*e*2/i.components*i.byteLength;case Il:return s*e*2/i.components*i.byteLength;case Au:return s*e*3/i.components*i.byteLength;case bi:return s*e*4/i.components*i.byteLength;case Ll:return s*e*4/i.components*i.byteLength;case Qo:case ea:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Ul:return Math.max(s,16)*Math.max(e,8)/4;case Hl:case Nl:return Math.max(s,8)*Math.max(e,8)/2;case Ol:case Fl:case kl:case Gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Bl:case ia:case zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case rc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case oc:case ac:return Math.ceil(s/4)*Math.ceil(e/4)*8;case sa:case lc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X0(s){switch(s){case qn:case Su:return{byteLength:1,components:1};case Vr:case bu:case Si:return{byteLength:2,components:1};case wl:case Al:return{byteLength:2,components:4};case Mi:case Rl:case hi:return{byteLength:4,components:1};case Tu:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yf(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Y0(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];s.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Z0=`#ifdef USE_ALPHAHASH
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
}`,It={alphahash_fragment:Z0,alphahash_pars_fragment:J0,alphamap_fragment:K0,alphamap_pars_fragment:$0,alphatest_fragment:j0,alphatest_pars_fragment:Q0,aomap_fragment:em,aomap_pars_fragment:tm,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:am,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:hm,clipping_planes_vertex:dm,color_fragment:fm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:xm,defaultnormal_vertex:vm,displacementmap_pars_vertex:Em,displacementmap_vertex:_m,emissivemap_fragment:ym,emissivemap_pars_fragment:Mm,colorspace_fragment:Sm,colorspace_pars_fragment:bm,envmap_fragment:Tm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:wm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Bm,envmap_vertex:Cm,fog_vertex:Pm,fog_pars_vertex:Im,fog_fragment:Lm,fog_pars_fragment:Hm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Om,lights_pars_begin:Fm,lights_toon_fragment:km,lights_toon_pars_fragment:Gm,lights_phong_fragment:zm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Wm,lights_physical_pars_fragment:Xm,lights_fragment_begin:qm,lights_fragment_maps:Ym,lights_fragment_end:Zm,lightprobes_pars_fragment:Jm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:Qm,map_fragment:eg,map_pars_fragment:tg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:ug,normal_fragment_begin:hg,normal_fragment_maps:dg,normal_pars_fragment:fg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:_g,opaque_fragment:yg,packing:Mg,premultiplied_alpha_fragment:Sg,project_vertex:bg,dithering_fragment:Tg,dithering_pars_fragment:Rg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Hg,skinning_pars_vertex:Dg,skinning_vertex:Ng,skinnormal_vertex:Ug,specularmap_fragment:Og,specularmap_pars_fragment:Fg,tonemapping_fragment:Bg,tonemapping_pars_fragment:kg,transmission_fragment:Gg,transmission_pars_fragment:zg,uv_pars_fragment:Vg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:Kg,cube_vert:$g,cube_frag:jg,depth_vert:Qg,depth_frag:ex,distance_vert:tx,distance_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:ux,meshmatcap_vert:hx,meshmatcap_frag:dx,meshnormal_vert:fx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:vx,meshtoon_vert:Ex,meshtoon_frag:_x,points_vert:yx,points_frag:Mx,shadow_vert:Sx,shadow_frag:bx,sprite_vert:Tx,sprite_frag:Rx},Ze={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Oi={basic:{uniforms:Nn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Nn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Nn([Ze.common,Ze.specularmap,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,Ze.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Nn([Ze.common,Ze.envmap,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.roughnessmap,Ze.metalnessmap,Ze.fog,Ze.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Nn([Ze.common,Ze.aomap,Ze.lightmap,Ze.emissivemap,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.gradientmap,Ze.fog,Ze.lights,{emissive:{value:new Ne(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Nn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,Ze.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Nn([Ze.points,Ze.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Nn([Ze.common,Ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Nn([Ze.common,Ze.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Nn([Ze.common,Ze.bumpmap,Ze.normalmap,Ze.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Nn([Ze.sprite,Ze.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:Nn([Ze.common,Ze.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:Nn([Ze.lights,Ze.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Oi.physical={uniforms:Nn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var cc={r:0,b:0,g:0},wx=new Gt,Mf=new yt;Mf.set(-1,0,0,0,1,0,0,0,1);function Ax(s,e,t,n,i,r){let o=new Ne(0),a=i===!0?0:1,l,c,u=null,d=0,h=null;function f(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let _=E.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(E){let y=!1,_=f(E);_===null?p(o,a):_&&_.isColor&&(p(_,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,y){let _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new X(new Rt(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:sr(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mf),c.material.toneMapped=Ot.getTransfer(_.colorSpace)!==zt,(u!==_||d!==_.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new X(new bn(2,2),new Yt({name:"BackgroundMaterial",uniforms:sr(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(_.colorSpace)!==zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,y){E.getRGB(cc,Fu(s)),t.buffers.color.setClear(cc.r,cc.g,cc.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,p(o,a)},render:g,addToRenderList:v,dispose:m}}function Cx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(w,D,O,L,F){let q=!1,z=d(w,L,O,D);r!==z&&(r=z,c(r.object)),q=f(w,L,O,F),q&&g(w,L,O,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(w,D,O,L),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(w){return s.bindVertexArray(w)}function u(w){return s.deleteVertexArray(w)}function d(w,D,O,L){let F=L.wireframe===!0,q=n[D.id];q===void 0&&(q={},n[D.id]=q);let z=w.isInstancedMesh===!0?w.id:0,re=q[z];re===void 0&&(re={},q[z]=re);let Y=re[O.id];Y===void 0&&(Y={},re[O.id]=Y);let te=Y[F];return te===void 0&&(te=h(l()),Y[F]=te),te}function h(w){let D=[],O=[],L=[];for(let F=0;F<t;F++)D[F]=0,O[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:L,object:w,attributes:{},index:null}}function f(w,D,O,L){let F=r.attributes,q=D.attributes,z=0,re=O.getAttributes();for(let Y in re)if(re[Y].location>=0){let V=F[Y],ge=q[Y];if(ge===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(ge=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(ge=w.instanceColor)),V===void 0||V.attribute!==ge||ge&&V.data!==ge.data)return!0;z++}return r.attributesNum!==z||r.index!==L}function g(w,D,O,L){let F={},q=D.attributes,z=0,re=O.getAttributes();for(let Y in re)if(re[Y].location>=0){let V=q[Y];V===void 0&&(Y==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),Y==="instanceColor"&&w.instanceColor&&(V=w.instanceColor));let ge={};ge.attribute=V,V&&V.data&&(ge.data=V.data),F[Y]=ge,z++}r.attributes=F,r.attributesNum=z,r.index=L}function v(){let w=r.newAttributes;for(let D=0,O=w.length;D<O;D++)w[D]=0}function p(w){m(w,0)}function m(w,D){let O=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;O[w]=1,L[w]===0&&(s.enableVertexAttribArray(w),L[w]=1),F[w]!==D&&(s.vertexAttribDivisor(w,D),F[w]=D)}function E(){let w=r.newAttributes,D=r.enabledAttributes;for(let O=0,L=D.length;O<L;O++)D[O]!==w[O]&&(s.disableVertexAttribArray(O),D[O]=0)}function y(w,D,O,L,F,q,z){z===!0?s.vertexAttribIPointer(w,D,O,F,q):s.vertexAttribPointer(w,D,O,L,F,q)}function _(w,D,O,L){v();let F=L.attributes,q=O.getAttributes(),z=D.defaultAttributeValues;for(let re in q){let Y=q[re];if(Y.location>=0){let te=F[re];if(te===void 0&&(re==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),re==="instanceColor"&&w.instanceColor&&(te=w.instanceColor)),te!==void 0){let V=te.normalized,ge=te.itemSize,fe=e.get(te);if(fe===void 0)continue;let W=fe.buffer,ae=fe.type,Te=fe.bytesPerElement,Re=ae===s.INT||ae===s.UNSIGNED_INT||te.gpuType===Rl;if(te.isInterleavedBufferAttribute){let ve=te.data,Ve=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,pt=te.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)m(Y.location+_e,ve.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let _e=0;_e<Y.locationSize;_e++)p(Y.location+_e);s.bindBuffer(s.ARRAY_BUFFER,W);for(let _e=0;_e<Y.locationSize;_e++)y(Y.location+_e,ge/Y.locationSize,ae,V,Ve*Te,(pt+ge/Y.locationSize*_e)*Te,Re)}else{if(te.isInstancedBufferAttribute){for(let ve=0;ve<Y.locationSize;ve++)m(Y.location+ve,te.meshPerAttribute);w.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<Y.locationSize;ve++)p(Y.location+ve);s.bindBuffer(s.ARRAY_BUFFER,W);for(let ve=0;ve<Y.locationSize;ve++)y(Y.location+ve,ge/Y.locationSize,ae,V,ge*Te,ge/Y.locationSize*ve*Te,Re)}}else if(z!==void 0){let V=z[re];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(Y.location,V);break;case 3:s.vertexAttrib3fv(Y.location,V);break;case 4:s.vertexAttrib4fv(Y.location,V);break;default:s.vertexAttrib1fv(Y.location,V)}}}}E()}function b(){C();for(let w in n){let D=n[w];for(let O in D){let L=D[O];for(let F in L){let q=L[F];for(let z in q)u(q[z].object),delete q[z];delete L[F]}}delete n[w]}}function S(w){if(n[w.id]===void 0)return;let D=n[w.id];for(let O in D){let L=D[O];for(let F in L){let q=L[F];for(let z in q)u(q[z].object),delete q[z];delete L[F]}}delete n[w.id]}function x(w){for(let D in n){let O=n[D];for(let L in O){let F=O[L];if(F[w.id]===void 0)continue;let q=F[w.id];for(let z in q)u(q[z].object),delete q[z];delete F[w.id]}}}function M(w){for(let D in n){let O=n[D],L=w.isInstancedMesh===!0?w.id:0,F=O[L];if(F!==void 0){for(let q in F){let z=F[q];for(let re in z)u(z[re].object),delete z[re];delete F[q]}delete O[L],Object.keys(O).length===0&&delete n[D]}}}function C(){T(),o=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:E}}function Px(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ix(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==bi&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==qn&&x!==hi&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ft("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:_,maxSamples:b,samples:S}}function Lx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new _i,a=new yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?u(null):c();else{let E=r?0:n,y=E*4,_=m.clippingState||null;l.value=_,_=u(g,h,y,f);for(let b=0;b!==y;++b)_[b]=t[b];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(d[y]).applyMatrix4(E,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var ca=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Co(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rt(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Qs});r.uniforms.tEquirect.value=t;let o=new X(i,r),a=t.minFilter;return t.minFilter===rs&&(t.minFilter=pn),new kr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Qd=256,Hx=3,Dx=20,Sf=256,bf=16,Nx=3,Ux=new P,Ox=new Ne,Xr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kr(1,10,null),this._boxMesh=new X(new Rt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ux}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Ox));let p=new kr(n,i,u);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qd,Nu(e))}_fromTexture(e,t){e.mapping===tr||e.mapping===zr?this._setSize(e.image.length===0?Qd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ef(e,!1,!1),n=Math.log2(e)-Hx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ef(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===tr||e.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fx(),this._integrationMaterial=Bx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bf);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Nx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Sf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function ef(s,e,t){return new ca(s,{minFilter:rs,generateMipmaps:e,type:Si,colorSpace:_o,depthBuffer:t})}function ua(s,e,t){return new Yt({name:s,uniforms:e,vertexShader:It.cube_vert,fragmentShader:t,side:Tn,blending:Qs,depthTest:!1,depthWrite:!1})}function Fx(){return ua("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Bx(){return ua("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bf}},`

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
	`)}function kx(){return ua("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function tf(){return ua("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nf(){return ua("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Sl||f===bl)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new ca(g.height);return v.fromEquirectangularTexture(s,h),e.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Sl||f===bl,v=f===tr||f===zr;if(g||v){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Xr(s)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let E=h.image;return g&&E&&E.height>0||v&&E&&l(E)?(n===null&&(n=new Xr(s)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===Sl?h.mapping=tr:f===bl&&(h.mapping=zr),h}function l(h){let f=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function zx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ys("WebGLRenderer: "+n+" extension not supported."),i}}}function Vx(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let p in v)e.update(v[p],s.ARRAY_BUFFER)}function d(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let E=v!==null?v.array.length:p.array.length/3-1,y=p.count>=65535?Ro:To,_=new y(Math.ceil(E/3)*6,1),b=_.array;if(v!==null){let x=v.array;m=v.version;for(let M=0,C=0;M<E;M+=3){let T=x[M+0],w=x[M+1],D=x[M+2];b[C++]=T,b[C++]=w,b[C++]=w,b[C++]=D,b[C++]=D,b[C++]=T}}else{m=p.version;for(let x=0,M=0;x<E;x+=3){let C=x+0,T=x+1,w=x+2;b[M++]=C,b[M++]=T,b[M++]=T,b[M++]=w,b[M++]=w,b[M++]=C}}_.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function h(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in i){let v=i[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Wx(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=h[p];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function qx(s,e,t){let n=new WeakMap,i=new sn;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*b*4*d),x=new So(S,_,b,d);x.type=hi,x.needsUpdate=!0;let M=y*4;for(let T=0;T<d;T++){let w=p[T],D=m[T],O=E[T],L=_*b*4*T;for(let F=0;F<w.count;F++){let q=F*M;f===!0&&(i.fromBufferAttribute(w,F),S[L+q+0]=i.x,S[L+q+1]=i.y,S[L+q+2]=i.z,S[L+q+3]=0),g===!0&&(i.fromBufferAttribute(D,F),S[L+q+4]=i.x,S[L+q+5]=i.y,S[L+q+6]=i.z,S[L+q+7]=0),v===!0&&(i.fromBufferAttribute(O,F),S[L+q+8]=i.x,S[L+q+9]=i.y,S[L+q+10]=i.z,S[L+q+11]=O.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new be(_,b)},n.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Yx(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Zx={[gu]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[$o]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[yu]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"};function Jx(s,e,t,n,i,r){let o=new Hn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ct;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));let d=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new X(u,d),f=new js(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,E=null,y=[],_=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let x=0;x<y.length;x++){let M=y[x];M.setSize&&M.setSize(b,S)}},this.setEffects=function(b){y=b,_=y.length>0&&y[0].isRenderPass===!0;let S=o.width,x=o.height;y.length>0&&a===null&&(a=new Hn(S,x,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new Hn(S,x,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&y.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new is(S,x),r===!0&&(c.format=os,c.type=nr)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<y.length;C++){let T=y[C];T.setSize&&T.setSize(S,x),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,S){if(p||b.toneMapping===Ni&&y.length===0)return!1;if(E=S,S!==null){let x=S.width,M=S.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return _===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Ni,!0},this.hasRenderPass=function(){return _},this.end=function(b,S){b.toneMapping=m,p=!0;let x=o,M=a;for(let C=0;C<y.length;C++){let T=y[C];T.enabled!==!1&&(T.render(b,M,x,S),T.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,d.defines={},Ot.getTransfer(g)===zt&&(d.defines.SRGB_TRANSFER="");let C=Zx[v];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(E),b.render(h,f),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Tf=new kn,Rf=new is(1,1),wf=new Po(1),Af=new So,Cf=new el,Pf=new Co,sf=[],rf=[],of=new Float32Array(16),af=new Float32Array(9),lf=new Float32Array(4);function qr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=sf[i];if(r===void 0&&(r=new Float32Array(i),sf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function xn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function vn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function dc(s,e){let t=rf[e];t===void 0&&(t=new Int32Array(e),rf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Kx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function $x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2fv(this.addr,e),vn(t,e)}}function jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;s.uniform3fv(this.addr,e),vn(t,e)}}function Qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4fv(this.addr,e),vn(t,e)}}function ev(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;lf.set(n),s.uniformMatrix2fv(this.addr,!1,lf),vn(t,n)}}function tv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;af.set(n),s.uniformMatrix3fv(this.addr,!1,af),vn(t,n)}}function nv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;of.set(n),s.uniformMatrix4fv(this.addr,!1,of),vn(t,n)}}function iv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function sv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2iv(this.addr,e),vn(t,e)}}function rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;s.uniform3iv(this.addr,e),vn(t,e)}}function ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4iv(this.addr,e),vn(t,e)}}function av(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function lv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2uiv(this.addr,e),vn(t,e)}}function cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;s.uniform3uiv(this.addr,e),vn(t,e)}}function uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4uiv(this.addr,e),vn(t,e)}}function fc(s){return s.version===0&&(s.compareFunction=Iu,s.needsUpdate=!0),s}function hv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=fc(Rf):r=Tf,t.setTexture2D(e||r,i)}function dv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cf,i)}function fv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=fc(wf):r=Pf,t.setTextureCube(e||r,i)}function pv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Af,i)}function mv(s){switch(s){case 5126:return Kx;case 35664:return $x;case 35665:return jx;case 35666:return Qx;case 35674:return ev;case 35675:return tv;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}function gv(s,e){s.uniform1fv(this.addr,e)}function xv(s,e){let t=qr(e,this.size,2);s.uniform2fv(this.addr,t)}function vv(s,e){let t=qr(e,this.size,3);s.uniform3fv(this.addr,t)}function Ev(s,e){let t=qr(e,this.size,4);s.uniform4fv(this.addr,t)}function _v(s,e){let t=qr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function yv(s,e){let t=qr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Mv(s,e){let t=qr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Sv(s,e){s.uniform1iv(this.addr,e)}function bv(s,e){s.uniform2iv(this.addr,e)}function Tv(s,e){s.uniform3iv(this.addr,e)}function Rv(s,e){s.uniform4iv(this.addr,e)}function wv(s,e){s.uniform1uiv(this.addr,e)}function Av(s,e){s.uniform2uiv(this.addr,e)}function Cv(s,e){s.uniform3uiv(this.addr,e)}function Pv(s,e){s.uniform4uiv(this.addr,e)}function Iv(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=fc(Rf):o=Tf;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Lv(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cf,r[o])}function Hv(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=fc(wf):o=Pf;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Dv(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Af,r[o])}function Nv(s){switch(s){case 5126:return gv;case 35664:return xv;case 35665:return vv;case 35666:return Ev;case 35674:return _v;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return bv;case 35668:case 35672:return Tv;case 35669:case 35673:return Rv;case 5125:return wv;case 36294:return Av;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Dv}}var Ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mv(t.type)}},Ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nv(t.type)}},$u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function cf(s,e){s.seq.push(e),s.map[e.id]=e}function Uv(s,e,t){let n=s.name,i=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),o=Yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){cf(t,c===void 0?new Ju(a,s,e):new Ku(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new $u(a),cf(t,d)),t=d}}}var Wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Uv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function uf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ov=37297,Fv=0;function Bv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var hf=new yt;function kv(s){Ot._getMatrix(hf,Ot.workingColorSpace,s);let e=`mat3( ${hf.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(s)){case yo:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function df(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Bv(s.getShaderSource(e),a)}else return r}function Gv(s,e){let t=kv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zv={[gu]:"Linear",[xu]:"Reinhard",[vu]:"Cineon",[$o]:"ACESFilmic",[_u]:"AgX",[yu]:"Neutral",[Eu]:"Custom"};function Vv(s,e){let t=zv[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new P;function Wv(){Ot.getLuminanceCoefficients(uc);let s=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function qv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function la(s){return s!==""}function ff(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(s){return s.replace(Zv,Jv)}function Jv(s,e){let t=It[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ju(t)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(s){return s.replace(Kv,$v)}function $v(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var jv={[Ko]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function Qv(s){return jv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eE={[zr]:"ENVMAP_MODE_REFRACTION"};function tE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":eE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nE={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[wd]:"ENVMAP_BLENDING_MIX",[Ad]:"ENVMAP_BLENDING_ADD"};function iE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":nE[s.combine]||"ENVMAP_BLENDING_NONE"}function sE(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Qv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=tE(t),d=iE(t),h=Xv(t),f=qv(r),g=i.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(la).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(la).join(`
`),p.length>0&&(p+=`
`)):(v=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?It.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,Gv("linearToOutputTexel",t.outputColorSpace),Wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),o=ju(o),o=ff(o,t),o=pf(o,t),a=ju(a),a=ff(a,t),a=pf(a,t),o=mf(o),a=mf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=m+v+o,y=m+p+a,_=uf(i,i.VERTEX_SHADER,E),b=uf(i,i.FRAGMENT_SHADER,y);i.attachShader(g,_),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(T){if(s.debug.checkShaderErrors){let w=i.getProgramInfoLog(g)||"",D=i.getShaderInfoLog(_)||"",O=i.getShaderInfoLog(b)||"",L=w.trim(),F=D.trim(),q=O.trim(),z=!0,re=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,b);else{let Y=df(i,_,"vertex"),te=df(i,b,"fragment");gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+Y+`
`+te)}else L!==""?ft("WebGLProgram: Program Info Log:",L):(F===""||q==="")&&(re=!1);re&&(T.diagnostics={runnable:z,programLog:L,vertexShader:{log:F,prefix:v},fragmentShader:{log:q,prefix:p}})}i.deleteShader(_),i.deleteShader(b),x=new Wr(i,g),M=Yv(i,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,Ov)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=b,this}var rE=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eh(e),t.set(e,n)),n}},eh=class{constructor(e){this.id=rE++,this.code=e,this.usedTimes=0}};function oE(s){return s===As||s===ia||s===sa}function aE(s,e,t,n,i,r){let o=new bo,a=new Qu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,C,T,w,D){let O=T.fog,L=w.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=e.get(x.envMap||F,q),re=h[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&ft("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let te=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,V=te!==void 0?te.length:0,ge=0;L.morphAttributes.position!==void 0&&(ge=1),L.morphAttributes.normal!==void 0&&(ge=2),L.morphAttributes.color!==void 0&&(ge=3);let fe,W,ae,Te;if(re){let Xe=Oi[re];fe=Xe.vertexShader,W=Xe.fragmentShader}else{fe=x.vertexShader,W=x.fragmentShader;let Xe=a.getVertexShaderStage(x),Nt=a.getFragmentShaderStage(x);a.update(x,Xe,Nt),ae=Xe.id,Te=Nt.id}let Re=s.getRenderTarget(),ve=s.state.buffers.depth.getReversed(),Ve=w.isInstancedMesh===!0,pt=w.isBatchedMesh===!0,_e=!!x.map,Ie=!!x.matcap,Ge=!!z,Q=Ge&&z.isPMREMTexture===!0,Z=!!x.aoMap,B=!!x.lightMap,G=!!x.bumpMap&&x.wireframe===!1,ee=!!x.normalMap,xe=!!x.displacementMap,me=!!x.emissiveMap,De=!!x.metalnessMap,ze=!!x.roughnessMap,We=x.anisotropy>0,N=x.clearcoat>0,st=x.diffuseRoughness>0,Je=x.dispersion>0,mt=x.retroreflectivity>0,Me=x.iridescence>0,wt=x.sheen>0,$e=x.transmission>0,it=We&&!!x.anisotropyMap,I=N&&!!x.clearcoatMap,R=N&&!!x.clearcoatNormalMap,K=N&&!!x.clearcoatRoughnessMap,Ee=st&&!!x.diffuseRoughnessMap,he=Me&&!!x.iridescenceMap,Ae=Me&&!!x.iridescenceThicknessMap,He=wt&&!!x.sheenColorMap,ue=wt&&!!x.sheenRoughnessMap,le=!!x.specularMap,Pe=!!x.specularColorMap,U=!!x.specularIntensityMap,pe=$e&&!!x.transmissionMap,ce=$e&&!!x.thicknessMap,Fe=!!x.gradientMap,Ce=!!x.alphaMap,Le=x.alphaTest>0,tt=!!x.alphaHash,Mt=!!x.extensions,we=Ni;x.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(we=s.toneMapping);let rt=Q?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,_t={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:fe,fragmentShader:W,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:Te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:pt,batchingColor:pt&&w._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&w.instanceColor!==null,instancingMorph:Ve&&w.morphTexture!==null,outputColorSpace:Re===null?s.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:_e,matcap:Ie,envMap:Ge,envMapMode:Ge&&z.mapping,envMapPMREM:Q,envMapMaxLod:Q?rt.length-1:null,envMapSize:Q?rt[0].width:null,aoMap:Z,lightMap:B,bumpMap:G,normalMap:ee,displacementMap:xe,emissiveMap:me,normalMapObjectSpace:ee&&x.normalMapType===Id,normalMapTangentSpace:ee&&x.normalMapType===ra,packedNormalMap:ee&&x.normalMapType===ra&&oE(x.normalMap.format),metalnessMap:De,roughnessMap:ze,anisotropy:We,anisotropyMap:it,clearcoat:N,clearcoatMap:I,clearcoatNormalMap:R,clearcoatRoughnessMap:K,diffuseRoughness:st,diffuseRoughnessMap:Ee,dispersion:Je,retroreflection:mt,iridescence:Me,iridescenceMap:he,iridescenceThicknessMap:Ae,sheen:wt,sheenColorMap:He,sheenRoughnessMap:ue,specularMap:le,specularColorMap:Pe,specularIntensityMap:U,transmission:$e,transmissionMap:pe,thicknessMap:ce,gradientMap:Fe,opaque:x.transparent===!1&&x.blending===Rn&&x.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Le,alphaHash:tt,combine:x.combine,mapUv:_e&&f(x.map.channel),aoMapUv:Z&&f(x.aoMap.channel),lightMapUv:B&&f(x.lightMap.channel),bumpMapUv:G&&f(x.bumpMap.channel),normalMapUv:ee&&f(x.normalMap.channel),displacementMapUv:xe&&f(x.displacementMap.channel),emissiveMapUv:me&&f(x.emissiveMap.channel),metalnessMapUv:De&&f(x.metalnessMap.channel),roughnessMapUv:ze&&f(x.roughnessMap.channel),anisotropyMapUv:it&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:He&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ue&&f(x.sheenRoughnessMap.channel),specularMapUv:le&&f(x.specularMap.channel),specularColorMapUv:Pe&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:pe&&f(x.transmissionMap.channel),thicknessMapUv:ce&&f(x.thicknessMap.channel),alphaMapUv:Ce&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ee||We),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!L.attributes.uv&&(_e||Ce),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ee===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:D.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:we,decodeVideoTexture:_e&&x.map.isVideoTexture===!0&&Ot.getTransfer(x.map.colorSpace)===zt,decodeVideoTextureEmissive:me&&x.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(x.emissiveMap.colorSpace)===zt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Mt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&x.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return _t.vertexUv1s=l.has(1),_t.vertexUv2s=l.has(2),_t.vertexUv3s=l.has(3),l.clear(),_t}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(M,x),m(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function E(x){let M=h[x.type],C;if(M){let T=Oi[M];C=Kd.clone(T.uniforms)}else C=x.uniforms;return C}function y(x,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new sE(s,M,x,i),c.push(C),u.set(M,C)),C}function _(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:E,acquireProgram:y,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:S}}function lE(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function cE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function xf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,v,p,m){let E=s[e];return E===void 0?(E={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},s[e]=E):(E.id=h.id,E.object=h,E.geometry=f,E.material=g,E.materialVariant=o(h),E.groupOrder=v,E.renderOrder=h.renderOrder,E.z=p,E.group=m),e++,E}function l(h,f,g,v,p,m,E){E.reversedDepth===!0&&(p=-p);let y=a(h,f,g,v,p,m);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function c(h,f,g,v,p,m){let E=a(h,f,g,v,p,m);g.transmission>0?n.unshift(E):g.transparent===!0?i.unshift(E):t.unshift(E)}function u(h,f){t.length>1&&t.sort(h||cE),n.length>1&&n.sort(f||xf),i.length>1&&i.sort(f||xf)}function d(){for(let h=e,f=s.length;h<f;h++){let g=s[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function uE(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new vf,s.set(n,[o])):i>=r.length?(o=new vf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function hE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ne};break;case"SpotLight":t={position:new P,direction:new P,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function dE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var fE=0;function pE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function mE(s){let e=new hE,t=dE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new Gt,o=new Gt;function a(c){let u=0,d=0,h=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,E=0,y=0,_=0,b=0,S=0,x=0,M=0,C=0,T=0;c.sort(pE);for(let D=0,O=c.length;D<O;D++){let L=c[D],F=L.color,q=L.intensity,z=L.distance,re=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===As?re=L.shadow.map.texture:re=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*q,d+=F.g*q,h+=F.b*q;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(L.sh.coefficients[Y],q);T++}else if(L.isSunLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,V=t.get(L);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=re;let ge=te.getViewportCount();for(let fe=0;fe<ge;fe++)n.sunShadowMatrix[v+fe]=te.getMatrix(fe),n.sunShadowCascade[v+fe]=te._cascadeData[fe];v+=ge,g++}n.sun[f]=Y,f++}else if(L.isDirectionalLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,V=t.get(L);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=re,n.directionalShadowMatrix[p]=L.shadow.matrix,b++}n.directional[p]=Y,p++}else if(L.isSpotLight){let Y=e.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(F).multiplyScalar(q),Y.distance=z,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[E]=Y;let te=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,te.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[E]=te.matrix,L.castShadow){let V=t.get(L);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.spotShadow[E]=V,n.spotShadowMap[E]=re,x++}E++}else if(L.isRectAreaLight){let Y=e.get(L);Y.color.copy(F).multiplyScalar(q),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=Y,y++}else if(L.isPointLight){let Y=e.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let te=L.shadow,V=t.get(L);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=re,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=Y,m++}else if(L.isHemisphereLight){let Y=e.get(L);Y.skyColor.copy(L.color).multiplyScalar(q),Y.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[_]=Y,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ze.LTC_FLOAT_1,n.rectAreaLTC2=Ze.LTC_FLOAT_2):(n.rectAreaLTC1=Ze.LTC_HALF_1,n.rectAreaLTC2=Ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let w=n.hash;(w.sunLength!==f||w.directionalLength!==p||w.pointLength!==m||w.spotLength!==E||w.rectAreaLength!==y||w.hemiLength!==_||w.numSunShadows!==g||w.numDirectionalShadows!==b||w.numPointShadows!==S||w.numSpotShadows!==x||w.numSpotMaps!==M||w.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=p,n.spot.length=E,n.rectArea.length=y,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,w.sunLength=f,w.directionalLength=p,w.pointLength=m,w.spotLength=E,w.rectAreaLength=y,w.hemiLength=_,w.numSunShadows=g,w.numDirectionalShadows=b,w.numPointShadows=S,w.numSpotShadows=x,w.numSpotMaps=M,w.numLightProbes=T,n.version=fE++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,p=0,m=u.matrixWorldInverse;for(let E=0,y=c.length;E<y;E++){let _=c[E];if(_.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(_.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Ef(s){let e=new mE(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gE(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Ef(s),e.set(i,[a])):r>=o.length?(a=new Ef(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xE=`void main() {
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
}`,EE=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],_E=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],_f=new Gt,aa=new P,Zu=new P;function yE(s,e,t){let n=new Ms,i=new be,r=new be,o=new sn,a=new ll,l=new cl,c={},u=t.maxTextureSize,d={[ws]:Tn,[Tn]:ws,[xt]:xt},h=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:xE,fragmentShader:vE}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new X(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ko;let m=this.type;this.render=function(S,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ld&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ko);let C=s.getRenderTarget(),T=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Qs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let O=m!==this.type;O&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=S.length;L<F;L++){let q=S[L],z=q.shadow;if(z===void 0){ft("WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let re=z.getFrameExtents();i.multiply(re),r.copy(z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/re.x),i.x=r.x*re.x,z.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/re.y),i.y=r.y*re.y,z.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||O===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Gr){if(q.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Hn(i.x,i.y,{format:As,type:Si,minFilter:pn,magFilter:pn,generateMipmaps:!1}),z.map.texture.name=q.name+".shadowMap",z.map.depthTexture=new is(i.x,i.y,hi),z.map.depthTexture.name=q.name+".shadowMapDepth",z.map.depthTexture.format=ts,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n}else q.isPointLight?(z.map=new ca(i.x),z.map.depthTexture=new Po(i.x,Mi)):(z.map=new Hn(i.x,i.y),z.map.depthTexture=new is(i.x,i.y,Mi)),z.map.depthTexture.name=q.name+".shadowMap",z.map.depthTexture.format=ts,this.type===Ko?(z.map.depthTexture.compareFunction=Y?Pu:Cu,z.map.depthTexture.minFilter=pn,z.map.depthTexture.magFilter=pn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let te=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();q.isPointLight!==!0&&z.updateMatrices(q,M);let V=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let ge=0;ge<te;ge++){let fe=z.getCamera(ge);if(q.isPointLight){let W=z.camera,ae=z.matrix,Te=q.distance||W.far;Te!==W.far&&(W.far=Te,W.updateProjectionMatrix()),aa.setFromMatrixPosition(q.matrixWorld),W.position.copy(aa),Zu.copy(W.position),Zu.add(EE[ge]),W.up.copy(_E[ge]),W.lookAt(Zu),W.updateMatrixWorld(),ae.makeTranslation(-aa.x,-aa.y,-aa.z),_f.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),z._frustum.setFromProjectionMatrix(_f,W.coordinateSystem,W.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,ge),s.clear();else{ge===0&&(s.setRenderTarget(z.map),s.clear());let W=z.getViewport(ge);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),D.viewport(o)}n=z.getFrustum(ge),_(x,M,fe,q,V,this.type)}z.isPointLightShadow!==!0&&this.type===Gr&&E(z,M),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(C,T,w)};function E(S,x){let M=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Hn(i.x,i.y,{format:As,type:Si}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,M,h,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,M,f,v,null)}function y(S,x,M,C){let T=null,w=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)T=w;else if(T=M.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=T.uuid,O=x.uuid,L=c[D];L===void 0&&(L={},c[D]=L);let F=L[O];F===void 0&&(F=T.clone(),L[O]=F,x.addEventListener("dispose",b)),T=F}if(T.visible=x.visible,T.wireframe=x.wireframe,C===Gr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=s.properties.get(T);D.light=M}return T}function _(S,x,M,C,T,w){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Gr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let L=e.update(S),F=S.material;if(Array.isArray(F)){let q=L.groups;for(let z=0,re=q.length;z<re;z++){let Y=q[z],te=F[Y.materialIndex];if(te&&te.visible){let V=y(S,te,C,w);S.onBeforeShadow(s,S,x,M,L,V,Y),s.renderBufferDirect(M,null,L,V,S,Y),S.onAfterShadow(s,S,x,M,L,V,Y)}}}else if(F.visible){let q=y(S,F,C,w);S.onBeforeShadow(s,S,x,M,L,q,null),s.renderBufferDirect(M,null,L,q,S,null),S.onAfterShadow(s,S,x,M,L,q,null)}}let O=S.children;for(let L=0,F=O.length;L<F;L++)_(O[L],x,M,C,T,w)}function b(S){S.target.removeEventListener("dispose",b);for(let M in c){let C=c[M],T=S.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function ME(s,e){function t(){let U=!1,pe=new sn,ce=null,Fe=new sn(0,0,0,0);return{setMask:function(Ce){ce!==Ce&&!U&&(s.colorMask(Ce,Ce,Ce,Ce),ce=Ce)},setLocked:function(Ce){U=Ce},setClear:function(Ce,Le,tt,Mt,we){we===!0&&(Ce*=Mt,Le*=Mt,tt*=Mt),pe.set(Ce,Le,tt,Mt),Fe.equals(pe)===!1&&(s.clearColor(Ce,Le,tt,Mt),Fe.copy(pe))},reset:function(){U=!1,ce=null,Fe.set(-1,0,0,0)}}}function n(){let U=!1,pe=!1,ce=null,Fe=null,Ce=null;return{setReversed:function(Le){if(pe!==Le){let tt=e.get("EXT_clip_control");Le?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),pe=Le;let Mt=Ce;Ce=null,this.setClear(Mt)}},getReversed:function(){return pe},setTest:function(Le){Le?ve(s.DEPTH_TEST):Ve(s.DEPTH_TEST)},setMask:function(Le){ce!==Le&&!U&&(s.depthMask(Le),ce=Le)},setFunc:function(Le){if(pe&&(Le=zd[Le]),Fe!==Le){switch(Le){case Va:s.depthFunc(s.NEVER);break;case Wa:s.depthFunc(s.ALWAYS);break;case Xa:s.depthFunc(s.LESS);break;case Pr:s.depthFunc(s.LEQUAL);break;case qa:s.depthFunc(s.EQUAL);break;case Ya:s.depthFunc(s.GEQUAL);break;case Za:s.depthFunc(s.GREATER);break;case Ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Fe=Le}},setLocked:function(Le){U=Le},setClear:function(Le){Ce!==Le&&(Ce=Le,pe&&(Le=1-Le),s.clearDepth(Le))},reset:function(){U=!1,ce=null,Fe=null,Ce=null,pe=!1}}}function i(){let U=!1,pe=null,ce=null,Fe=null,Ce=null,Le=null,tt=null,Mt=null,we=null;return{setTest:function(rt){U||(rt?ve(s.STENCIL_TEST):Ve(s.STENCIL_TEST))},setMask:function(rt){pe!==rt&&!U&&(s.stencilMask(rt),pe=rt)},setFunc:function(rt,_t,Xe){(ce!==rt||Fe!==_t||Ce!==Xe)&&(s.stencilFunc(rt,_t,Xe),ce=rt,Fe=_t,Ce=Xe)},setOp:function(rt,_t,Xe){(Le!==rt||tt!==_t||Mt!==Xe)&&(s.stencilOp(rt,_t,Xe),Le=rt,tt=_t,Mt=Xe)},setLocked:function(rt){U=rt},setClear:function(rt){we!==rt&&(s.clearStencil(rt),we=rt)},reset:function(){U=!1,pe=null,ce=null,Fe=null,Ce=null,Le=null,tt=null,Mt=null,we=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],v=null,p=!1,m=null,E=null,y=null,_=null,b=null,S=null,x=null,M=new Ne(0,0,0),C=0,T=!1,w=null,D=null,O=null,L=null,F=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,re=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),z=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),z=re>=2);let te=null,V={},ge=s.getParameter(s.SCISSOR_BOX),fe=s.getParameter(s.VIEWPORT),W=new sn().fromArray(ge),ae=new sn().fromArray(fe);function Te(U,pe,ce,Fe){let Ce=new Uint8Array(4),Le=s.createTexture();s.bindTexture(U,Le),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tt=0;tt<ce;tt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(pe,0,s.RGBA,1,1,Fe,0,s.RGBA,s.UNSIGNED_BYTE,Ce):s.texImage2D(pe+tt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ce);return Le}let Re={};Re[s.TEXTURE_2D]=Te(s.TEXTURE_2D,s.TEXTURE_2D,1),Re[s.TEXTURE_CUBE_MAP]=Te(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[s.TEXTURE_2D_ARRAY]=Te(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Re[s.TEXTURE_3D]=Te(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(s.DEPTH_TEST),o.setFunc(Pr),G(!1),ee(hu),ve(s.CULL_FACE),Z(Qs);function ve(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function Ve(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function pt(U,pe){return h[U]!==pe?(s.bindFramebuffer(U,pe),h[U]=pe,U===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=pe),U===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=pe),!0):!1}function _e(U,pe){let ce=g,Fe=!1;if(U){ce=f.get(pe),ce===void 0&&(ce=[],f.set(pe,ce));let Ce=U.textures;if(ce.length!==Ce.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,tt=Ce.length;Le<tt;Le++)ce[Le]=s.COLOR_ATTACHMENT0+Le;ce.length=Ce.length,Fe=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,Fe=!0);Fe&&s.drawBuffers(ce)}function Ie(U){return v!==U?(s.useProgram(U),v=U,!0):!1}let Ge={[er]:s.FUNC_ADD,[ud]:s.FUNC_SUBTRACT,[hd]:s.FUNC_REVERSE_SUBTRACT};Ge[dd]=s.MIN,Ge[fd]=s.MAX;let Q={[pd]:s.ZERO,[md]:s.ONE,[gd]:s.SRC_COLOR,[pu]:s.SRC_ALPHA,[Md]:s.SRC_ALPHA_SATURATE,[_d]:s.DST_COLOR,[vd]:s.DST_ALPHA,[xd]:s.ONE_MINUS_SRC_COLOR,[mu]:s.ONE_MINUS_SRC_ALPHA,[yd]:s.ONE_MINUS_DST_COLOR,[Ed]:s.ONE_MINUS_DST_ALPHA,[Sd]:s.CONSTANT_COLOR,[bd]:s.ONE_MINUS_CONSTANT_COLOR,[Td]:s.CONSTANT_ALPHA,[Rd]:s.ONE_MINUS_CONSTANT_ALPHA};function Z(U,pe,ce,Fe,Ce,Le,tt,Mt,we,rt){if(U===Qs){p===!0&&(Ve(s.BLEND),p=!1);return}if(p===!1&&(ve(s.BLEND),p=!0),U!==cd){if(U!==m||rt!==T){if((E!==er||b!==er)&&(s.blendEquation(s.FUNC_ADD),E=er,b=er),rt)switch(U){case Rn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wn:s.blendFunc(s.ONE,s.ONE);break;case du:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:gt("WebGLState: Invalid blending: ",U);break}else switch(U){case Rn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case du:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",U);break}y=null,_=null,S=null,x=null,M.set(0,0,0),C=0,m=U,T=rt}return}Ce=Ce||pe,Le=Le||ce,tt=tt||Fe,(pe!==E||Ce!==b)&&(s.blendEquationSeparate(Ge[pe],Ge[Ce]),E=pe,b=Ce),(ce!==y||Fe!==_||Le!==S||tt!==x)&&(s.blendFuncSeparate(Q[ce],Q[Fe],Q[Le],Q[tt]),y=ce,_=Fe,S=Le,x=tt),(Mt.equals(M)===!1||we!==C)&&(s.blendColor(Mt.r,Mt.g,Mt.b,we),M.copy(Mt),C=we),m=U,T=!1}function B(U,pe){U.side===xt?Ve(s.CULL_FACE):ve(s.CULL_FACE);let ce=U.side===Tn;pe&&(ce=!ce),G(ce),U.blending===Rn&&U.transparent===!1?Z(Qs):Z(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Fe=U.stencilWrite;a.setTest(Fe),Fe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),me(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(s.SAMPLE_ALPHA_TO_COVERAGE):Ve(s.SAMPLE_ALPHA_TO_COVERAGE)}function G(U){w!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),w=U)}function ee(U){U!==od?(ve(s.CULL_FACE),U!==D&&(U===hu?s.cullFace(s.BACK):U===ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ve(s.CULL_FACE),D=U}function xe(U){U!==O&&(z&&s.lineWidth(U),O=U)}function me(U,pe,ce){U?(ve(s.POLYGON_OFFSET_FILL),(L!==pe||F!==ce)&&(L=pe,F=ce,o.getReversed()&&(pe=-pe,ce=-ce),s.polygonOffset(pe,ce))):Ve(s.POLYGON_OFFSET_FILL)}function De(U){U?ve(s.SCISSOR_TEST):Ve(s.SCISSOR_TEST)}function ze(U){U===void 0&&(U=s.TEXTURE0+q-1),te!==U&&(s.activeTexture(U),te=U)}function We(U,pe,ce){ce===void 0&&(te===null?ce=s.TEXTURE0+q-1:ce=te);let Fe=V[ce];Fe===void 0&&(Fe={type:void 0,texture:void 0},V[ce]=Fe),(Fe.type!==U||Fe.texture!==pe)&&(te!==ce&&(s.activeTexture(ce),te=ce),s.bindTexture(U,pe||Re[U]),Fe.type=U,Fe.texture=pe)}function N(){let U=V[te];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function st(){try{s.compressedTexImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function Je(){try{s.compressedTexImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function mt(){try{s.texSubImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function Me(){try{s.texSubImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function wt(){try{s.compressedTexSubImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function $e(){try{s.compressedTexSubImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function it(){try{s.texStorage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function I(){try{s.texStorage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function R(){try{s.texImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function K(){try{s.texImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function Ee(U){return d[U]!==void 0?d[U]:s.getParameter(U)}function he(U,pe){d[U]!==pe&&(s.pixelStorei(U,pe),d[U]=pe)}function Ae(U){W.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),W.copy(U))}function He(U){ae.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ae.copy(U))}function ue(U,pe){let ce=c.get(pe);ce===void 0&&(ce=new WeakMap,c.set(pe,ce));let Fe=ce.get(U);Fe===void 0&&(Fe=s.getUniformBlockIndex(pe,U.name),s.uniformBlockBinding(pe,Fe,Fe),ce.set(U,Fe))}function le(U,pe,ce){let Ce=c.get(pe).get(U);l[Ce]!==ce&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ce,ce),l[Ce]=ce)}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,V={},h={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,E=null,y=null,_=null,b=null,S=null,x=null,M=new Ne(0,0,0),C=0,T=!1,w=null,D=null,O=null,L=null,F=null,W.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ve,disable:Ve,bindFramebuffer:pt,drawBuffers:_e,useProgram:Ie,setBlending:Z,setMaterial:B,setFlipSided:G,setCullFace:ee,setLineWidth:xe,setPolygonOffset:me,setScissorTest:De,activeTexture:ze,bindTexture:We,unbindTexture:N,compressedTexImage2D:st,compressedTexImage3D:Je,texImage2D:R,texImage3D:K,pixelStorei:he,getParameter:Ee,updateUBOMapping:ue,uniformBlockBinding:le,texStorage2D:it,texStorage3D:I,texSubImage2D:mt,texSubImage3D:Me,compressedTexSubImage2D:wt,compressedTexSubImage3D:$e,scissor:Ae,viewport:He,reset:Pe}}function SE(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,v=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,R){return p?new OffscreenCanvas(I,R):Mo("canvas")}function E(I,R,K){let Ee=1,he=it(I);if((he.width>K||he.height>K)&&(Ee=K/Math.max(he.width,he.height)),Ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ae=Math.floor(Ee*he.width),He=Math.floor(Ee*he.height);h===void 0&&(h=m(Ae,He));let ue=R?m(Ae,He):h;return ue.width=Ae,ue.height=He,ue.getContext("2d").drawImage(I,0,0,Ae,He),ft("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ae+"x"+He+")."),ue}else return"data"in I&&ft("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function y(I){return I.generateMipmaps}function _(I){s.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(I,R,K,Ee,he,Ae=!1){if(I!==null){if(s[I]!==void 0)return s[I];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let He;Ee&&(He=e.get("EXT_texture_norm16"),He||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=R;if(R===s.RED&&(K===s.FLOAT&&(ue=s.R32F),K===s.HALF_FLOAT&&(ue=s.R16F),K===s.UNSIGNED_BYTE&&(ue=s.R8),K===s.UNSIGNED_SHORT&&He&&(ue=He.R16_EXT),K===s.SHORT&&He&&(ue=He.R16_SNORM_EXT)),R===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(ue=s.R8UI),K===s.UNSIGNED_SHORT&&(ue=s.R16UI),K===s.UNSIGNED_INT&&(ue=s.R32UI),K===s.BYTE&&(ue=s.R8I),K===s.SHORT&&(ue=s.R16I),K===s.INT&&(ue=s.R32I)),R===s.RG&&(K===s.FLOAT&&(ue=s.RG32F),K===s.HALF_FLOAT&&(ue=s.RG16F),K===s.UNSIGNED_BYTE&&(ue=s.RG8),K===s.UNSIGNED_SHORT&&He&&(ue=He.RG16_EXT),K===s.SHORT&&He&&(ue=He.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(ue=s.RG8UI),K===s.UNSIGNED_SHORT&&(ue=s.RG16UI),K===s.UNSIGNED_INT&&(ue=s.RG32UI),K===s.BYTE&&(ue=s.RG8I),K===s.SHORT&&(ue=s.RG16I),K===s.INT&&(ue=s.RG32I)),R===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(ue=s.RGB8UI),K===s.UNSIGNED_SHORT&&(ue=s.RGB16UI),K===s.UNSIGNED_INT&&(ue=s.RGB32UI),K===s.BYTE&&(ue=s.RGB8I),K===s.SHORT&&(ue=s.RGB16I),K===s.INT&&(ue=s.RGB32I)),R===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(ue=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(ue=s.RGBA16UI),K===s.UNSIGNED_INT&&(ue=s.RGBA32UI),K===s.BYTE&&(ue=s.RGBA8I),K===s.SHORT&&(ue=s.RGBA16I),K===s.INT&&(ue=s.RGBA32I)),R===s.RGB&&(K===s.UNSIGNED_SHORT&&He&&(ue=He.RGB16_EXT),K===s.SHORT&&He&&(ue=He.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(ue=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(ue=s.R11F_G11F_B10F)),R===s.RGBA){let le=Ae?yo:Ot.getTransfer(he);K===s.FLOAT&&(ue=s.RGBA32F),K===s.HALF_FLOAT&&(ue=s.RGBA16F),K===s.UNSIGNED_BYTE&&(ue=le===zt?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&He&&(ue=He.RGBA16_EXT),K===s.SHORT&&He&&(ue=He.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(ue=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(ue=s.RGB5_A1)}return(ue===s.R16F||ue===s.R32F||ue===s.RG16F||ue===s.RG32F||ue===s.RGBA16F||ue===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function x(I,R){let K;return I?R===null||R===Mi||R===nr?K=s.DEPTH24_STENCIL8:R===hi?K=s.DEPTH32F_STENCIL8:R===Vr&&(K=s.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Mi||R===nr?K=s.DEPTH_COMPONENT24:R===hi?K=s.DEPTH_COMPONENT32F:R===Vr&&(K=s.DEPTH_COMPONENT16),K}function M(I,R){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==_n&&I.minFilter!==pn?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function C(I){let R=new WeakRef(I);n.get(I).__ref=R,g.add(R),v.register(I,R,R)}function T(I){let R=n.get(I).__ref;R!==void 0&&(g.delete(R),v.unregister(R))}function w(I){O(I.target)}function D(I){L(I.target)}function O(I){I.removeEventListener("dispose",w),T(I),q(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function L(I){I.removeEventListener("dispose",D),T(I),re(I)}function F(){for(let I of g){let R=I.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):O(R))}g.clear(),d.clear()}function q(I){let R=n.get(I);if(R.__webglInit===void 0)return;let K=I.source,Ee=f.get(K);if(Ee){let he=Ee[R.__cacheKey];he.usedTimes--,he.usedTimes===0&&z(I),Object.keys(Ee).length===0&&f.delete(K)}n.remove(I)}function z(I){let R=n.get(I);s.deleteTexture(R.__webglTexture);let K=I.source,Ee=f.get(K);delete Ee[R.__cacheKey],o.memory.textures--}function re(I){let R=n.get(I);R.__depthDisposeCallback&&R.__depthDisposeCallback();let K=I.depthTexture;if(K&&K.renderTarget===I&&O(K),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(R.__webglFramebuffer[he]))for(let Ae=0;Ae<R.__webglFramebuffer[he].length;Ae++)s.deleteFramebuffer(R.__webglFramebuffer[he][Ae]);else s.deleteFramebuffer(R.__webglFramebuffer[he]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[he])}else{if(Array.isArray(R.__webglFramebuffer))for(let he=0;he<R.__webglFramebuffer.length;he++)s.deleteFramebuffer(R.__webglFramebuffer[he]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let he=0;he<R.__webglColorRenderbuffer.length;he++)R.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[he]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Ee=I.textures;for(let he=0,Ae=Ee.length;he<Ae;he++){let He=n.get(Ee[he]);He.__webglTexture&&(s.deleteTexture(He.__webglTexture),o.memory.textures--),n.remove(Ee[he])}n.remove(I)}let Y=0;function te(){Y=0}function V(){return Y}function ge(I){Y=I}function fe(){let I=Y;return I>=i.maxTextures&&ft("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,I}function W(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.mipmapsAutoUpdate),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function ae(I,R){let K=n.get(I);if(I.isVideoTexture&&wt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&K.__version!==I.version){let Ee=I.image;if(Ee===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Ee.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{B(K,I,R);return}}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+R)}function Te(I,R){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){B(K,I,R);return}else I.isExternalTexture&&(K.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+R)}function Re(I,R){let K=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){B(K,I,R);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+R)}function ve(I,R){let K=n.get(I);if(I.version>0&&K.__version!==I.version){G(K,I,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+R)}let Ve={[Xn]:s.REPEAT,[Pi]:s.CLAMP_TO_EDGE,[Ka]:s.MIRRORED_REPEAT},pt={[_n]:s.NEAREST,[Cd]:s.NEAREST_MIPMAP_NEAREST,[jo]:s.NEAREST_MIPMAP_LINEAR,[pn]:s.LINEAR,[Tl]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},_e={[Hd]:s.NEVER,[Iu]:s.ALWAYS,[Dd]:s.LESS,[Cu]:s.LEQUAL,[Nd]:s.EQUAL,[Pu]:s.GEQUAL,[Ud]:s.GREATER,[Od]:s.NOTEQUAL};function Ie(I,R){if(R.type===hi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===pn||R.magFilter===Tl||R.magFilter===jo||R.magFilter===rs||R.minFilter===pn||R.minFilter===Tl||R.minFilter===jo||R.minFilter===rs)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Ve[R.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Ve[R.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Ve[R.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,pt[R.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,pt[R.minFilter]),R.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,_e[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===_n||R.minFilter!==jo&&R.minFilter!==rs||R.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ge(I,R){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",w),C(R));let Ee=R.source,he=f.get(Ee);he===void 0&&(he={},f.set(Ee,he));let Ae=W(R);if(Ae!==I.__cacheKey){he[Ae]===void 0&&(he[Ae]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,K=!0),he[Ae].usedTimes++;let He=he[I.__cacheKey];He!==void 0&&(he[I.__cacheKey].usedTimes--,He.usedTimes===0&&z(R)),I.__cacheKey=Ae,I.__webglTexture=he[Ae].texture}return K}function Q(I,R,K){return Math.floor(Math.floor(I/K)/R)}function Z(I,R,K,Ee){let Ae=I.updateRanges;if(Ae.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,K,Ee,R.data);else{Ae.sort((U,pe)=>U.start-pe.start);let He=0;for(let U=1;U<Ae.length;U++){let pe=Ae[He],ce=Ae[U],Fe=pe.start+pe.count,Ce=Q(ce.start,R.width,4),Le=Q(pe.start,R.width,4);ce.start<=Fe+1&&Ce===Le&&Q(ce.start+ce.count-1,R.width,4)===Ce?pe.count=Math.max(pe.count,ce.start+ce.count-pe.start):(++He,Ae[He]=ce)}Ae.length=He+1;let ue=t.getParameter(s.UNPACK_ROW_LENGTH),le=t.getParameter(s.UNPACK_SKIP_PIXELS),Pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let U=0,pe=Ae.length;U<pe;U++){let ce=Ae[U],Fe=Math.floor(ce.start/4),Ce=Math.ceil(ce.count/4),Le=Fe%R.width,tt=Math.floor(Fe/R.width),Mt=Ce,we=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(s.UNPACK_SKIP_ROWS,tt),t.texSubImage2D(s.TEXTURE_2D,0,Le,tt,Mt,we,K,Ee,R.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ue),t.pixelStorei(s.UNPACK_SKIP_PIXELS,le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function B(I,R,K){let Ee=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Ee=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Ee=s.TEXTURE_3D);let he=Ge(I,R),Ae=R.source;t.bindTexture(Ee,I.__webglTexture,s.TEXTURE0+K);let He=n.get(Ae);if(Ae.version!==He.__version||he===!0){if(t.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let we=Ot.getPrimaries(Ot.workingColorSpace),rt=R.colorSpace===Dn?null:Ot.getPrimaries(R.colorSpace),_t=R.colorSpace===Dn||we===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t)}t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let le=E(R.image,!1,i.maxTextureSize);le=$e(R,le);let Pe=r.convert(R.format,R.colorSpace),U=r.convert(R.type),pe=S(R.internalFormat,Pe,U,R.normalized,R.colorSpace,R.isVideoTexture);Ie(Ee,R);let ce,Fe=R.mipmaps,Ce=R.isVideoTexture!==!0,Le=He.__version===void 0||he===!0,tt=Ae.dataReady,Mt=M(R,le);if(R.isDepthTexture)pe=x(R.format===os,R.type),Le&&(Ce?t.texStorage2D(s.TEXTURE_2D,1,pe,le.width,le.height):t.texImage2D(s.TEXTURE_2D,0,pe,le.width,le.height,0,Pe,U,null));else if(R.isDataTexture)if(Fe.length>0){Ce&&Le&&t.texStorage2D(s.TEXTURE_2D,Mt,pe,Fe[0].width,Fe[0].height);for(let we=0,rt=Fe.length;we<rt;we++)ce=Fe[we],Ce?tt&&t.texSubImage2D(s.TEXTURE_2D,we,0,0,ce.width,ce.height,Pe,U,ce.data):t.texImage2D(s.TEXTURE_2D,we,pe,ce.width,ce.height,0,Pe,U,ce.data);R.generateMipmaps=!1}else Ce?(Le&&t.texStorage2D(s.TEXTURE_2D,Mt,pe,le.width,le.height),tt&&Z(R,le,Pe,U)):t.texImage2D(s.TEXTURE_2D,0,pe,le.width,le.height,0,Pe,U,le.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ce&&Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,pe,Fe[0].width,Fe[0].height,le.depth);for(let we=0,rt=Fe.length;we<rt;we++)if(ce=Fe[we],R.format!==bi)if(Pe!==null)if(Ce){if(tt)if(R.layerUpdates.size>0){let _t=Gu(ce.width,ce.height,R.format,R.type);for(let Xe of R.layerUpdates){let Nt=ce.data.subarray(Xe*_t/ce.data.BYTES_PER_ELEMENT,(Xe+1)*_t/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,Xe,ce.width,ce.height,1,Pe,Nt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,0,ce.width,ce.height,le.depth,Pe,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,we,pe,ce.width,ce.height,le.depth,0,ce.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?tt&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,we,0,0,0,ce.width,ce.height,le.depth,Pe,U,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,we,pe,ce.width,ce.height,le.depth,0,Pe,U,ce.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ce&&Le&&t.texStorage2D(s.TEXTURE_2D,Mt,pe,Fe[0].width,Fe[0].height);for(let we=0,rt=Fe.length;we<rt;we++)ce=Fe[we],R.format!==bi?Pe!==null?Ce?tt&&t.compressedTexSubImage2D(s.TEXTURE_2D,we,0,0,ce.width,ce.height,Pe,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,we,pe,ce.width,ce.height,0,ce.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?tt&&t.texSubImage2D(s.TEXTURE_2D,we,0,0,ce.width,ce.height,Pe,U,ce.data):t.texImage2D(s.TEXTURE_2D,we,pe,ce.width,ce.height,0,Pe,U,ce.data)}else if(R.isDataArrayTexture)if(Ce){if(Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,pe,le.width,le.height,le.depth),tt)if(R.layerUpdates.size>0){let we=Gu(le.width,le.height,R.format,R.type);for(let rt of R.layerUpdates){let _t=le.data.subarray(rt*we/le.data.BYTES_PER_ELEMENT,(rt+1)*we/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,rt,le.width,le.height,1,Pe,U,_t)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Pe,U,le.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,pe,le.width,le.height,le.depth,0,Pe,U,le.data);else if(R.isData3DTexture)Ce?(Le&&t.texStorage3D(s.TEXTURE_3D,Mt,pe,le.width,le.height,le.depth),tt&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Pe,U,le.data)):t.texImage3D(s.TEXTURE_3D,0,pe,le.width,le.height,le.depth,0,Pe,U,le.data);else if(R.isFramebufferTexture){if(Le)if(Ce)t.texStorage2D(s.TEXTURE_2D,Mt,pe,le.width,le.height);else{let we=le.width,rt=le.height;for(let _t=0;_t<Mt;_t++)t.texImage2D(s.TEXTURE_2D,_t,pe,we,rt,0,Pe,U,null),we>>=1,rt>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in s){let we=s.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),le.parentNode!==we){we.appendChild(le),d.add(R),we.onpaint=rt=>{let _t=rt.changedElements;for(let Xe of d)_t.includes(Xe.image)&&(Xe.needsUpdate=!0)},we.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,le);else{let _t=s.RGBA,Xe=s.RGBA,Nt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,_t,Xe,Nt,le)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Fe.length>0){if(Ce&&Le){let we=it(Fe[0]);t.texStorage2D(s.TEXTURE_2D,Mt,pe,we.width,we.height)}for(let we=0,rt=Fe.length;we<rt;we++)ce=Fe[we],Ce?tt&&t.texSubImage2D(s.TEXTURE_2D,we,0,0,Pe,U,ce):t.texImage2D(s.TEXTURE_2D,we,pe,Pe,U,ce);R.generateMipmaps=!1}else if(Ce){if(Le){let we=it(le);t.texStorage2D(s.TEXTURE_2D,Mt,pe,we.width,we.height)}tt&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,U,le)}else t.texImage2D(s.TEXTURE_2D,0,pe,Pe,U,le);y(R)&&R.mipmapsAutoUpdate===!0&&_(Ee),He.__version=Ae.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function G(I,R,K){if(R.image.length!==6)return;let Ee=Ge(I,R),he=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+K);let Ae=n.get(he);if(he.version!==Ae.__version||Ee===!0){t.activeTexture(s.TEXTURE0+K);let He=Ot.getPrimaries(Ot.workingColorSpace),ue=R.colorSpace===Dn?null:Ot.getPrimaries(R.colorSpace),le=R.colorSpace===Dn||He===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Pe=R.isCompressedTexture||R.image[0].isCompressedTexture,U=R.image[0]&&R.image[0].isDataTexture,pe=[];for(let Xe=0;Xe<6;Xe++)!Pe&&!U?pe[Xe]=E(R.image[Xe],!0,i.maxCubemapSize):pe[Xe]=U?R.image[Xe].image:R.image[Xe],pe[Xe]=$e(R,pe[Xe]);let ce=pe[0],Fe=r.convert(R.format,R.colorSpace),Ce=r.convert(R.type),Le=S(R.internalFormat,Fe,Ce,R.normalized,R.colorSpace),tt=R.isVideoTexture!==!0,Mt=Ae.__version===void 0||Ee===!0,we=he.dataReady,rt=M(R,ce);Ie(s.TEXTURE_CUBE_MAP,R);let _t;if(R.isDepthTexture){if(Le=x(R.format===os,R.type),Mt)if(tt)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Le,ce.width,ce.height);else for(let Xe=0;Xe<6;Xe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Le,ce.width,ce.height,0,Fe,Ce,null)}else if(Pe){tt&&Mt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Le,ce.width,ce.height);for(let Xe=0;Xe<6;Xe++){_t=pe[Xe].mipmaps;for(let Nt=0;Nt<_t.length;Nt++){let rn=_t[Nt];R.format!==bi?Fe!==null?tt?we&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Nt,0,0,rn.width,rn.height,Fe,rn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Nt,Le,rn.width,rn.height,0,rn.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Nt,0,0,rn.width,rn.height,Fe,Ce,rn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Nt,Le,rn.width,rn.height,0,Fe,Ce,rn.data)}}}else{if(_t=R.mipmaps,tt&&Mt){_t.length>0&&rt++;let Xe=it(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Le,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(U){tt?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,pe[Xe].width,pe[Xe].height,Fe,Ce,pe[Xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Le,pe[Xe].width,pe[Xe].height,0,Fe,Ce,pe[Xe].data);for(let Nt=0;Nt<_t.length;Nt++){let ii=_t[Nt].image[Xe].image;tt?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Nt+1,0,0,ii.width,ii.height,Fe,Ce,ii.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Nt+1,Le,ii.width,ii.height,0,Fe,Ce,ii.data)}}else{tt?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Fe,Ce,pe[Xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Le,Fe,Ce,pe[Xe]);for(let Nt=0;Nt<_t.length;Nt++){let rn=_t[Nt];tt?we&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Nt+1,0,0,Fe,Ce,rn.image[Xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Nt+1,Le,Fe,Ce,rn.image[Xe])}}}y(R)&&R.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Ae.__version=he.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function ee(I,R,K,Ee,he,Ae){let He=r.convert(K.format,K.colorSpace),ue=r.convert(K.type),le=S(K.internalFormat,He,ue,K.normalized,K.colorSpace),Pe=n.get(R),U=n.get(K);if(U.__renderTarget=R,!Pe.__hasExternalTextures){let pe=Math.max(1,R.width>>Ae),ce=Math.max(1,R.height>>Ae);he===s.TEXTURE_3D||he===s.TEXTURE_2D_ARRAY?t.texImage3D(he,Ae,le,pe,ce,R.depth,0,He,ue,null):t.texImage2D(he,Ae,le,pe,ce,0,He,ue,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Me(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ee,he,U.__webglTexture,0,mt(R)):(he===s.TEXTURE_2D||he>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Ee,he,U.__webglTexture,Ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function xe(I,R,K){if(s.bindRenderbuffer(s.RENDERBUFFER,I),R.depthBuffer){let Ee=R.depthTexture,he=Ee&&Ee.isDepthTexture?Ee.type:null,Ae=x(R.stencilBuffer,he),He=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Me(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(R),Ae,R.width,R.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(R),Ae,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,Ae,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,He,s.RENDERBUFFER,I)}else{let Ee=R.textures;for(let he=0;he<Ee.length;he++){let Ae=Ee[he],He=r.convert(Ae.format,Ae.colorSpace),ue=r.convert(Ae.type),le=S(Ae.internalFormat,He,ue,Ae.normalized,Ae.colorSpace);Me(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(R),le,R.width,R.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(R),le,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,le,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function me(I,R,K){let Ee=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(R.depthTexture);he.__renderTarget=R;let Ae=Ee?R.depthTexture.image[0]:R.depthTexture.image;(!he.__webglTexture||Ae.width!==R.width||Ae.height!==R.height)&&(Ae.width=R.width,Ae.height=R.height,R.depthTexture.needsUpdate=!0),Ee?ve(R.depthTexture,0):ae(R.depthTexture,0);let He=he.__webglTexture,ue=mt(R),le=Ee?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,Pe=R.depthTexture.format===os?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===ts)Me(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,le,He,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,le,He,0);else if(R.depthTexture.format===os)Me(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,le,He,0,ue):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,le,He,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(I){let R=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let Ee=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Ee){let he=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Ee.removeEventListener("dispose",he)};Ee.addEventListener("dispose",he),R.__depthDisposeCallback=he}R.__boundDepthTexture=Ee}if(I.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let Ee=0;Ee<6;Ee++)me(R.__webglFramebuffer[Ee],I,Ee);else I.texture.mipmaps.length>0?me(R.__webglFramebuffer[0],I,0):me(R.__webglFramebuffer,I,0);else if(K){R.__webglDepthbuffer=[];for(let Ee=0;Ee<6;Ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[Ee]),R.__webglDepthbuffer[Ee]===void 0)R.__webglDepthbuffer[Ee]=s.createRenderbuffer(),xe(R.__webglDepthbuffer[Ee],I,!1);else{let he=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer[Ee];s.bindRenderbuffer(s.RENDERBUFFER,Ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,Ae)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),xe(R.__webglDepthbuffer,I,!1);else{let he=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,Ae)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(I,R,K){let Ee=n.get(I);R!==void 0&&ee(Ee.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&De(I)}function We(I){let R=I.texture,K=n.get(I),Ee=n.get(R);I.addEventListener("dispose",D),C(I);let he=I.textures,Ae=I.isWebGLCubeRenderTarget===!0,He=he.length>1;if(He||(Ee.__webglTexture===void 0&&(Ee.__webglTexture=s.createTexture()),Ee.__version=R.version,o.memory.textures++),Ae){K.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(R.mipmaps.length>0){K.__webglFramebuffer[ue]=[];for(let le=0;le<R.mipmaps.length;le++)K.__webglFramebuffer[ue][le]=s.createFramebuffer()}else K.__webglFramebuffer[ue]=s.createFramebuffer()}else{if(R.mipmaps.length>0){K.__webglFramebuffer=[];for(let ue=0;ue<R.mipmaps.length;ue++)K.__webglFramebuffer[ue]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(He)for(let ue=0,le=he.length;ue<le;ue++){let Pe=n.get(he[ue]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&Me(I)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ue=0;ue<he.length;ue++){let le=he[ue];K.__webglColorRenderbuffer[ue]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[ue]);let Pe=r.convert(le.format,le.colorSpace),U=r.convert(le.type),pe=S(le.internalFormat,Pe,U,le.normalized,le.colorSpace,I.isXRRenderTarget===!0),ce=mt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,pe,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ue,s.RENDERBUFFER,K.__webglColorRenderbuffer[ue])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),xe(K.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(s.TEXTURE_CUBE_MAP,Ee.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,R);for(let ue=0;ue<6;ue++)if(R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)ee(K.__webglFramebuffer[ue][le],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,le);else ee(K.__webglFramebuffer[ue],I,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);y(R)?_(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(He){for(let ue=0,le=he.length;ue<le;ue++){let Pe=he[ue],U=n.get(Pe),pe=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,U.__webglTexture),Ie(pe,Pe),ee(K.__webglFramebuffer,I,Pe,s.COLOR_ATTACHMENT0+ue,pe,0),y(Pe)&&_(pe)}t.unbindTexture()}else{let ue=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ue,Ee.__webglTexture),Ie(ue,R),R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)ee(K.__webglFramebuffer[le],I,R,s.COLOR_ATTACHMENT0,ue,le);else ee(K.__webglFramebuffer,I,R,s.COLOR_ATTACHMENT0,ue,0);y(R)?_(ue):R.mipmaps.length>0&&s.texParameteri(ue,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&De(I)}function N(I){let R=I.textures;for(let K=0,Ee=R.length;K<Ee;K++){let he=R[K];if(y(he)&&he.mipmapsAutoUpdate===!0){let Ae=b(I),He=n.get(he).__webglTexture;t.bindTexture(Ae,He),_(Ae),t.unbindTexture()}}}let st=[];function Je(I){if(I.samples>0){if(Me(I)===!1){let R=I.textures,K=I.width,Ee=I.height,he=s.COLOR_BUFFER_BIT,Ae=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=n.get(I),ue=R.length>1;if(ue)for(let Pe=0;Pe<R.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Pe=0;Pe<R.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=s.STENCIL_BUFFER_BIT)),ue){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,He.__webglColorRenderbuffer[Pe]);let U=n.get(R[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,K,Ee,0,0,K,Ee,he,s.NEAREST),l===!0&&(st.length=0,st.push(s.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&st.push(Ae),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ue)for(let Pe=0;Pe<R.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,He.__webglColorRenderbuffer[Pe]);let U=n.get(R[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,U,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let R=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function mt(I){return Math.min(i.maxSamples,I.samples)}function Me(I){let R=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function wt(I){let R=o.render.frame;u.get(I)!==R&&(u.set(I,R),I.update())}function $e(I,R){let K=I.colorSpace,Ee=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==_o&&K!==Dn&&(Ot.getTransfer(K)===zt?(Ee!==bi||he!==qn)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",K)),R}function it(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=fe,this.resetTextureUnits=te,this.getTextureUnits=V,this.setTextureUnits=ge,this.setTexture2D=ae,this.setTexture2DArray=Te,this.setTexture3D=Re,this.setTextureCube=ve,this.rebindTextures=ze,this.setupRenderTarget=We,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Je,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Me,this.dispose=F}function bE(s,e){function t(n,i=Dn){let r,o=Ot.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===wl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Su)return s.BYTE;if(n===bu)return s.SHORT;if(n===Vr)return s.UNSIGNED_SHORT;if(n===Rl)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===hi)return s.FLOAT;if(n===Si)return s.HALF_FLOAT;if(n===wu)return s.ALPHA;if(n===Au)return s.RGB;if(n===bi)return s.RGBA;if(n===ts)return s.DEPTH_COMPONENT;if(n===os)return s.DEPTH_STENCIL;if(n===Cl)return s.RED;if(n===Pl)return s.RED_INTEGER;if(n===As)return s.RG;if(n===Il)return s.RG_INTEGER;if(n===Ll)return s.RGBA_INTEGER;if(n===Qo||n===ea||n===ta||n===na)if(o===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Dl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Fl||n===Bl||n===kl||n===Gl||n===ia||n===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Fl)return o===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return o===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===sa||n===lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var TE=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Io(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:TE,fragmentShader:RE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends Li{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new th,m={},E=t.getContextAttributes(),y=null,_=null,b=[],S=[],x=new be,M=null,C=null,T=new Ln;T.viewport=new sn;let w=new Ln;w.viewport=new sn;let D=[T,w],O=new _l,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ae=b[W];return ae===void 0&&(ae=new Nr,b[W]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(W){let ae=b[W];return ae===void 0&&(ae=new Nr,b[W]=ae),ae.getGripSpace()},this.getHand=function(W){let ae=b[W];return ae===void 0&&(ae=new Nr,b[W]=ae),ae.getHandSpace()};function q(W){let ae=S.indexOf(W.inputSource);if(ae===-1)return;let Te=b[ae];Te!==void 0&&(Te.update(W.inputSource,W.frame,c||o),Te.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",re);for(let W=0;W<b.length;W++){let ae=S[W];ae!==null&&(S[W]=null,b[W].disconnect(ae))}L=null,F=null,p.reset();for(let W in m)delete m[W];if(e.setRenderTarget(y),f=null,h=null,d=null,i=null,_=null,fe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",z),i.addEventListener("inputsourceschange",re),E.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Re=null,ve=null;E.depth&&(ve=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=E.stencil?os:ts,Re=E.stencil?nr:Mi);let Ve={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ve),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Hn(h.textureWidth,h.textureHeight,{format:bi,type:qn,depthTexture:new is(h.textureWidth,h.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Te={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Te),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Hn(f.framebufferWidth,f.framebufferHeight,{format:bi,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),fe.setContext(i),fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(W){for(let ae=0;ae<W.removed.length;ae++){let Te=W.removed[ae],Re=S.indexOf(Te);Re>=0&&(S[Re]=null,b[Re].disconnect(Te))}for(let ae=0;ae<W.added.length;ae++){let Te=W.added[ae],Re=S.indexOf(Te);if(Re===-1){for(let Ve=0;Ve<b.length;Ve++)if(Ve>=S.length){S.push(Te),Re=Ve;break}else if(S[Ve]===null){S[Ve]=Te,Re=Ve;break}if(Re===-1)break}let ve=b[Re];ve&&ve.connect(Te)}}function Y(W,ae){ae===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ae.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let ae=W.near,Te=W.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(Te=p.depthFar)),O.near=w.near=T.near=ae,O.far=w.far=T.far=Te,(L!==O.near||F!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,F=O.far),O.layers.mask=W.layers.mask|6,T.layers.mask=O.layers.mask&-5,w.layers.mask=O.layers.mask&-3;let Re=W.parent,ve=O.cameras;Y(O,Re);for(let Ve=0;Ve<ve.length;Ve++)Y(ve[Ve],Re);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),te(W,O,Re)};function te(W,ae,Te){Te===null?W.matrix.copy(ae.matrixWorld):(W.matrix.copy(Te.matrixWorld),W.matrix.invert(),W.matrix.multiply(ae.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Hr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(W){return m[W]};let V=null;function ge(W,ae){if(u=ae.getViewerPose(c||o),g=ae,u!==null){let Te=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Re=!1;Te.length!==O.cameras.length&&(O.cameras.length=0,Re=!0);for(let _e=0;_e<Te.length;_e++){let Ie=Te[_e],Ge=null;if(f!==null)Ge=f.getViewport(Ie);else{let Z=d.getViewSubImage(h,Ie);Ge=Z.viewport,_e===0&&(e.setRenderTargetTextures(_,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(_))}let Q=D[_e];Q===void 0&&(Q=new Ln,Q.layers.enable(_e),Q.viewport=new sn,D[_e]=Q),Q.matrix.fromArray(Ie.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ie.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),_e===0&&(O.matrix.copy(Q.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Re===!0&&O.cameras.push(Q)}let ve=i.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let _e=d.getDepthInformation(Te[0]);_e&&_e.isValid&&_e.texture&&p.init(_e,i.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let _e=0;_e<Te.length;_e++){let Ie=Te[_e].camera;if(Ie){let Ge=m[Ie];Ge||(Ge=new Io,m[Ie]=Ge);let Q=d.getCameraImage(Ie);Ge.sourceTexture=Q}}}}for(let Te=0;Te<b.length;Te++){let Re=S[Te],ve=b[Te];Re!==null&&ve!==void 0&&ve.update(Re,ae,c||o)}V&&V(W,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),g=null}let fe=new yf;fe.setAnimationLoop(ge),this.setAnimationLoop=function(W){V=W},this.dispose=function(){}}},wE=new Gt,If=new yt;If.set(-1,0,0,0,1,0,0,0,1);function AE(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Fu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,E,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,E,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=e.get(m),y=E.envMap,_=E.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(wE.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(If),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,E,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,E){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let E=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function CE(s,e,t,n){let i={},r={};function o(E,y){let _=y.program;n.uniformBlockBinding(E,_,i[E.id])}function a(E,y){let _=i[E.id];_===void 0&&(g(E),_=l(E),i[E.id]=_,E.addEventListener("dispose",p));let b=y.program;n.updateUBOMapping(E,b);let S=e.render.frame;r[E.id]!==S&&(c(E),r[E.id]=S)}function l(E){let y=s.createBuffer(),_=E.__size,b=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,b),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(E){let y=i[E.id],_=E.uniforms,b=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,x=_.length;S<x;S++){let M=_[S];if(Array.isArray(M))for(let C=0,T=M.length;C<T;C++)u(M[C],S,C,b);else u(M,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(E,y,_,b){if(h(E,y,_,b)===!0){let S=E.__offset,x=E.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let T=x[C],w=v(T,!0);d(T,E.__data,M),M+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,E.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,E.__data)}}function d(E,y,_){typeof E=="number"||typeof E=="boolean"?y[_]=E:E.isMatrix3?(y[_]=E.elements[0],y[_+1]=E.elements[1],y[_+2]=E.elements[2],y[_+3]=0,y[_+4]=E.elements[3],y[_+5]=E.elements[4],y[_+6]=E.elements[5],y[_+7]=0,y[_+8]=E.elements[6],y[_+9]=E.elements[7],y[_+10]=E.elements[8],y[_+11]=0):ArrayBuffer.isView(E)?y.set(E.subarray(0,y.length-_),_):E.toArray(y,_)}function h(E,y,_,b){let S=E.value,x=y+"_"+_;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let M=b[x],C=!1;for(let T=0;T<S.length;T++)f(S[T],M,T)===!0&&(C=!0);return C}return f(S,b,x)}function f(E,y,_){if(y[_]===void 0)return typeof E=="number"||typeof E=="boolean"?y[_]=E:ArrayBuffer.isView(E)?y[_]=E.slice():y[_]=E.clone(),!0;{let b=y[_];if(typeof E=="number"||typeof E=="boolean"){if(b!==E)return y[_]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(b.equals(E)===!1)return b.copy(E),!0}}return!1}function g(E){let y=E.uniforms,_=0,b=16;for(let x=0,M=y.length;x<M;x++){let C=Array.isArray(y[x])?y[x]:[y[x]];for(let T=0,w=C.length;T<w;T++){let D=C[T],O=Array.isArray(D.value)?D.value:[D.value],L=Array.isArray(y[x])||Array.isArray(D.value),F=_;for(let z=0,re=O.length;z<re;z++){let Y=O[z],te=v(Y,L),V=_%b,ge=V%te.boundary,fe=V+ge;_+=ge,fe!==0&&b-fe<te.storage&&(_+=b-fe),z===0&&(F=_),_+=te.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((_-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}let S=_%b;return S>0&&(_+=b-S),E.__size=_,E.__cache={},this}function v(E,y){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=16,_.storage=48):E.isMatrix4?(_.boundary=16,_.storage=64):E.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(_.boundary=16,_.storage=E.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",E),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(E){let y=E.target;y.removeEventListener("dispose",p),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let E in i)s.deleteBuffer(i[E]);i={},r={}}return{bind:o,update:a,dispose:m}}var PE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function IE(){return Ui===null&&(Ui=new wo(PE,16,16,As,Si),Ui.name="DFG_LUT",Ui.minFilter=pn,Ui.magFilter=pn,Ui.wrapS=Pi,Ui.wrapT=Pi,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var hc=class{constructor(e={}){let{canvas:t=Bd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=qn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,p=new Set([Ll,Il,Pl]),m=new Set([qn,Mi,Vr,nr,wl,Al]),E=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,S=null,x=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,w=!1,D=null,O=null,L=null,F=null;this._outputColorSpace=Ft;let q=0,z=0,re=null,Y=-1,te=null,V=new sn,ge=new sn,fe=null,W=new Ne(0),ae=0,Te=t.width,Re=t.height,ve=1,Ve=null,pt=null,_e=new sn(0,0,Te,Re),Ie=new sn(0,0,Te,Re),Ge=!1,Q=new Ms,Z=new tl,B=!1,G=!1,ee=new Gt,xe=new P,me=new sn,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function We(){return re===null?ve:1}let N=n;function st(A,k){return t.getContext(A,k)}let Je,mt,Me,wt,$e,it,I,R,K,Ee,he,Ae,He,ue,le,Pe,U,pe,ce,Fe,Ce,Le,tt;try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",rt,!1),t.addEventListener("webglcontextrestored",_t,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),N===null){let k="webgl2";if(N=st(k,A),N===null)throw st(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Mt()}catch(A){throw t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),gt("WebGLRenderer: "+A.message),A}function Mt(){Je=new zx(N),Je.init(),Ce=new bE(N,Je),mt=new Ix(N,Je,e,Ce),Me=new ME(N,Je),mt.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),O=N.createFramebuffer(),L=N.createFramebuffer(),F=N.createFramebuffer(),wt=new Xx(N),$e=new lE,it=new SE(N,Je,Me,$e,mt,Ce,wt),I=new Gx(T),R=new Y0(N),Le=new Cx(N,R),K=new Vx(N,R,wt,Le),Ee=new Yx(N,K,R,Le,wt),pe=new qx(N,mt,it),le=new Lx($e),he=new aE(T,I,Je,mt,Le,le),Ae=new AE(T,$e),He=new uE,ue=new gE(Je),U=new Ax(T,I,Me,Ee,g,l),Pe=new yE(T,Ee,mt),tt=new CE(N,wt,mt,Me),ce=new Px(N,Je,wt),Fe=new Wx(N,Je,wt),wt.programs=he.programs,T.capabilities=mt,T.extensions=Je,T.properties=$e,T.renderLists=He,T.shadowMap=Pe,T.state=Me,T.info=wt}v!==qn&&(C=new Jx(v,t.width,t.height,a,i,r));let we=new nh(T,N);this.xr=we,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let A=Je.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Je.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A!==void 0&&(ve=A,this.setSize(Te,Re,!1))},this.getSize=function(A){return A.set(Te,Re)},this.setSize=function(A,k,se=!0){if(we.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=A,Re=k,t.width=Math.floor(A*ve),t.height=Math.floor(k*ve),se===!0&&(t.style.width=A+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(Te*ve,Re*ve).floor()},this.setDrawingBufferSize=function(A,k,se){Te=A,Re=k,ve=se,t.width=Math.floor(A*se),t.height=Math.floor(k*se),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(v===qn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(_e)},this.setViewport=function(A,k,se,$){A.isVector4?_e.set(A.x,A.y,A.z,A.w):_e.set(A,k,se,$),Me.viewport(V.copy(_e).multiplyScalar(We()).round())},this.getScissor=function(A){return A.copy(Ie)},this.setScissor=function(A,k,se,$){A.isVector4?Ie.set(A.x,A.y,A.z,A.w):Ie.set(A,k,se,$),Me.scissor(ge.copy(Ie).multiplyScalar(We()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(A){Me.setScissorTest(Ge=A)},this.setOpaqueSort=function(A){Ve=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,se=!0){let $=0;if(A){let j=!1;if(re!==null){let Be=re.texture.format;j=p.has(Be)}if(j){let Be=re.texture.type,je=m.has(Be),H=U.getClearColor(),ne=U.getClearAlpha(),oe=H.r,ye=H.g,Ue=H.b;je?(E[0]=oe,E[1]=ye,E[2]=Ue,E[3]=ne,N.clearBufferuiv(N.COLOR,0,E)):(y[0]=oe,y[1]=ye,y[2]=Ue,y[3]=ne,N.clearBufferiv(N.COLOR,0,y))}else $|=N.COLOR_BUFFER_BIT}k&&($|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){t.removeEventListener("webglcontextlost",rt,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),U.dispose(),He.dispose(),ue.dispose(),it.dispose(),$e.dispose(),I.dispose(),Ee.dispose(),K.dispose(),Le.dispose(),tt.dispose(),he.dispose(),we.dispose(),we.removeEventListener("sessionstart",Vi),we.removeEventListener("sessionend",Wi),si.stop()};function rt(A){A.preventDefault(),Hu("WebGLRenderer: Context Lost."),w=!0}function _t(){Hu("WebGLRenderer: Context Restored."),w=!1;let A=wt.autoReset,k=Pe.enabled,se=Pe.autoUpdate,$=Pe.needsUpdate,j=Pe.type;Mt(),wt.autoReset=A,Pe.enabled=k,Pe.autoUpdate=se,Pe.needsUpdate=$,Pe.type=j}function Xe(A){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Nt(A){let k=A.target;k.removeEventListener("dispose",Nt),rn(k)}function rn(A){ii(A),$e.remove(A)}function ii(A){let k=$e.get(A).programs;k!==void 0&&(k.forEach(function(se){he.releaseProgram(se)}),A.isShaderMaterial&&he.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,se,$,j,Be){k===null&&(k=De);let je=j.isMesh&&j.matrixWorld.determinantAffine()<0,H=hs(A,k,se,$,j);Me.setMaterial($,je);let ne=se.index,oe=1;if($.wireframe===!0){if(ne=K.getWireframeAttribute(se),ne===void 0)return;oe=2}let ye=se.drawRange,Ue=se.attributes.position,Se=ye.start*oe,Ye=(ye.start+ye.count)*oe;Be!==null&&(Se=Math.max(Se,Be.start*oe),Ye=Math.min(Ye,(Be.start+Be.count)*oe)),ne!==null?(Se=Math.max(Se,0),Ye=Math.min(Ye,ne.count)):Ue!=null&&(Se=Math.max(Se,0),Ye=Math.min(Ye,Ue.count));let Ke=Ye-Se;if(Ke<0||Ke===1/0)return;Le.setup(j,$,H,se,ne);let nt,Qe=ce;if(ne!==null&&(nt=R.get(ne),Qe=Fe,Qe.setIndex(nt)),j.isMesh)$.wireframe===!0?(Me.setLineWidth($.wireframeLinewidth*We()),Qe.setMode(N.LINES)):Qe.setMode(N.TRIANGLES);else if(j.isLine){let et=$.linewidth;et===void 0&&(et=1),Me.setLineWidth(et*We()),j.isLineSegments?Qe.setMode(N.LINES):j.isLineLoop?Qe.setMode(N.LINE_LOOP):Qe.setMode(N.LINE_STRIP)}else j.isPoints?Qe.setMode(N.POINTS):j.isSprite&&Qe.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(Je.get("WEBGL_multi_draw"))Qe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let et=j._multiDrawStarts,Oe=j._multiDrawCounts,Lt=j._multiDrawCount,vt=ne?R.get(ne).bytesPerElement:1,hn=$e.get($).currentProgram.getUniforms();for(let Ht=0;Ht<Lt;Ht++)hn.setValue(N,"_gl_DrawID",Ht),Qe.render(et[Ht]/vt,Oe[Ht])}else if(j.isInstancedMesh)Qe.renderInstances(Se,Ke,j.count);else if(se.isInstancedBufferGeometry){let et=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Oe=Math.min(se.instanceCount,et);Qe.renderInstances(Se,Ke,Oe)}else Qe.render(Se,Ke)};function cs(A,k,se,$){D!==null&&A.isNodeMaterial&&D.setObject($,A),B===!0&&le.setState(A,se,!1),A.transparent===!0&&A.side===xt&&A.forceSinglePass===!1?(A.side=Tn,A.needsUpdate=!0,mi(A,k,$),A.side=ws,A.needsUpdate=!0,mi(A,k,$),A.side=xt):mi(A,k,$)}this.compile=function(A,k,se=null){se===null&&(se=A),D!==null&&D.renderStart(A,k,se),S=ue.get(se),S.init(k),M.push(S),se.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),A!==se&&A.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),G=this.localClippingEnabled,B=le.init(this.clippingPlanes,G),B===!0&&le.setGlobalState(this.clippingPlanes,k),D!==null&&Pe.render(S.state.shadowsArray,se,k);let $=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Be=j.material;if(Be)if(Array.isArray(Be))for(let je=0;je<Be.length;je++){let H=Be[je];cs(H,se,k,j),$.add(H)}else cs(Be,se,k,j),$.add(Be)}),S=M.pop(),D!==null&&D.renderEnd(),$},this.compileAsync=function(A,k,se=null){let $=this.compile(A,k,se);return new Promise(j=>{function Be(){if($.forEach(function(je){let ne=$e.get(je).currentProgram;(ne===void 0||ne.isReady())&&$.delete(je)}),$.size===0){j(A);return}setTimeout(Be,10)}Je.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let us=null;function Ns(A){us&&us(A)}function Vi(){si.stop()}function Wi(){si.start()}let si=new yf;si.setAnimationLoop(Ns),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(A){us=A,we.setAnimationLoop(A),A===null?si.stop():si.start()},we.addEventListener("sessionstart",Vi),we.addEventListener("sessionend",Wi),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;D!==null&&D.renderStart(A,k);let se=we.enabled===!0&&we.isPresenting===!0,$=C!==null&&(re===null||se)&&C.begin(T,re);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(k),k=we.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,k,re),S=ue.get(A,M.length),S.init(k),S.state.textureUnits=it.getTextureUnits(),M.push(S),ee.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Z.setFromArrayCamera(k):Q.setFromProjectionMatrix(ee,li,k.reversedDepth),G=this.localClippingEnabled,B=le.init(this.clippingPlanes,G),b=He.get(A,x.length),b.init(),x.push(b),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let je=T.xr.getDepthSensingMesh();je!==null&&Xi(je,k,-1/0,T.sortObjects)}Xi(A,k,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(S.state.lightsArray),T.sortObjects===!0&&b.sort(Ve,pt),ze=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,ze&&U.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),B===!0&&le.beginShadows();let j=S.state.shadowsArray;if(Pe.render(j,A,k),B===!0&&le.endShadows(),($&&C.hasRenderPass())===!1){let je=b.opaque,H=b.transmissive;if(S.setupLights(),k.isArrayCamera){let ne=k.cameras;if(H.length>0)for(let oe=0,ye=ne.length;oe<ye;oe++){let Ue=ne[oe];Os(je,H,A,Ue)}ze&&U.render(A);for(let oe=0,ye=ne.length;oe<ye;oe++){let Ue=ne[oe];Us(b,A,Ue,Ue.viewport)}}else H.length>0&&Os(je,H,A,k),ze&&U.render(A),Us(b,A,k)}re!==null&&z===0&&(it.updateMultisampleRenderTarget(re),it.updateRenderTargetMipmap(re)),$&&C.end(T),A.isScene===!0&&A.onAfterRender(T,A,k),Le.resetDefaultState(),Y=-1,te=null,M.pop(),M.length>0?(S=M[M.length-1],it.setTextureUnits(S.state.textureUnits),B===!0&&le.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,D!==null&&D.renderEnd()};function Xi(A,k,se,$){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let je=k.isArrayCamera?Z:Q;if(!A.frustumCulled||A.intersectsFrustum(je)){$&&me.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ee);let H=Ee.update(A),ne=A.material;ne.visible&&b.push(A,H,ne,se,me.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){let je=k.isArrayCamera?Z:Q;if(!A.frustumCulled||A.intersectsFrustum(je)){let H=Ee.update(A),ne=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),me.copy(A.boundingSphere.center)):(H.boundingSphere===null&&H.computeBoundingSphere(),me.copy(H.boundingSphere.center)),me.applyMatrix4(A.matrixWorld).applyMatrix4(ee)),Array.isArray(ne)){let oe=H.groups;for(let ye=0,Ue=oe.length;ye<Ue;ye++){let Se=oe[ye],Ye=ne[Se.materialIndex];Ye&&Ye.visible&&b.push(A,H,Ye,se,me.z,Se,k)}}else ne.visible&&b.push(A,H,ne,se,me.z,null,k)}}}let Be=A.children;for(let je=0,H=Be.length;je<H;je++)Xi(Be[je],k,se,$)}function Us(A,k,se,$){let{opaque:j,transmissive:Be,transparent:je}=A;S.setupLightsView(se),B===!0&&le.setGlobalState(T.clippingPlanes,se),$&&Me.viewport(V.copy($)),j.length>0&&qi(j,k,se),Be.length>0&&qi(Be,k,se),je.length>0&&qi(je,k,se),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Os(A,k,se,$){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let Se=Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new Hn(1,1,{generateMipmaps:!0,type:Se?Si:qn,minFilter:rs,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let Be=S.state.transmissionRenderTarget[$.id],je=$.viewport||V;Be.setSize(je.z*T.transmissionResolutionScale,je.w*T.transmissionResolutionScale);let H=T.getRenderTarget(),ne=T.getActiveCubeFace(),oe=T.getActiveMipmapLevel();T.setRenderTarget(Be),T.getClearColor(W),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),ze&&U.render(se);let ye=T.toneMapping;T.toneMapping=Ni;let Ue=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),B===!0&&le.setGlobalState(T.clippingPlanes,$),qi(A,se,$),it.updateMultisampleRenderTarget(Be),it.updateRenderTargetMipmap(Be),Je.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let Ye=0,Ke=k.length;Ye<Ke;Ye++){let nt=k[Ye],{object:Qe,geometry:et,material:Oe,group:Lt}=nt;if(Oe.side===xt&&Qe.layers.test($.layers)){let vt=Oe.side;Oe.side=Tn,Oe.needsUpdate=!0,Yi(Qe,se,$,et,Oe,Lt),Oe.side=vt,Oe.needsUpdate=!0,Se=!0}}Se===!0&&(it.updateMultisampleRenderTarget(Be),it.updateRenderTargetMipmap(Be))}T.setRenderTarget(H,ne,oe),T.setClearColor(W,ae),Ue!==void 0&&($.viewport=Ue),T.toneMapping=ye}function qi(A,k,se){let $=k.isScene===!0?k.overrideMaterial:null;for(let j=0,Be=A.length;j<Be;j++){let je=A[j],{object:H,geometry:ne,group:oe}=je,ye=je.material;ye.allowOverride===!0&&$!==null&&(ye=$),H.layers.test(se.layers)&&Yi(H,k,se,ne,ye,oe)}}function Yi(A,k,se,$,j,Be){D!==null&&j.isNodeMaterial&&D.setObject(A,j),A.onBeforeRender(T,k,se,$,j,Be),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(T,k,se,$,A,Be),j.transparent===!0&&j.side===xt&&j.forceSinglePass===!1?(j.side=Tn,j.needsUpdate=!0,T.renderBufferDirect(se,k,$,j,A,Be),j.side=ws,j.needsUpdate=!0,T.renderBufferDirect(se,k,$,j,A,Be),j.side=xt):T.renderBufferDirect(se,k,$,j,A,Be),A.onAfterRender(T,k,se,$,j,Be)}function pi(A){let k=0;for(let se of A)se.texture!==null&&k++;return k}function mi(A,k,se){k.isScene!==!0&&(k=De);let $=$e.get(A),j=S.state.lights,Be=S.state.shadowsArray,je=j.state.version,H=he.getParameters(A,j.state,Be,k,se,S.state.lightProbeGridArray),ne=he.getProgramCacheKey(H),oe=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let ye=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=I.get(A.envMap||$.environment,ye),$.envMapRotation=$.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,oe===void 0&&(A.addEventListener("dispose",Nt),oe=new Map,$.programs=oe,$.programVariants=new Map);let Ue=oe.get(ne);if(Ue!==void 0){if($.currentProgram===Ue&&$.lightsStateVersion===je)return ks(A,H),Ue}else H.uniforms=he.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,se,H),A.onBeforeCompile(H,T),Ue=he.acquireProgram(H,ne),oe.set(ne,Ue),$.uniforms=H.uniforms;let Se=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Se.clippingPlanes=le.uniform),ks(A,H),$.needsLights=Gs(A),$.lightsStateVersion=je,$.needsLights&&(Se.ambientLightColor.value=j.state.ambient,Se.lightProbe.value=j.state.probe,Se.sunLights.value=j.state.sun,Se.sunLightShadows.value=j.state.sunShadow,Se.directionalLights.value=j.state.directional,Se.directionalLightShadows.value=j.state.directionalShadow,Se.spotLights.value=j.state.spot,Se.spotLightShadows.value=j.state.spotShadow,Se.rectAreaLights.value=j.state.rectArea,Se.ltc_1.value=j.state.rectAreaLTC1,Se.ltc_2.value=j.state.rectAreaLTC2,Se.pointLights.value=j.state.point,Se.pointLightShadows.value=j.state.pointShadow,Se.hemisphereLights.value=j.state.hemi,Se.sunShadowMatrix.value=j.state.sunShadowMatrix,Se.sunShadowCascade.value=j.state.sunShadowCascade,Se.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Se.spotLightMatrix.value=j.state.spotLightMatrix,Se.spotLightMap.value=j.state.spotLightMap,Se.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=pi(S.state.lightProbeGridArray),$.currentProgram=Ue,$.uniformsList=null,Ue}function Fs(A,k,se,$,j){let Be=$e.get(A),je=Be.currentProgram.id+","+$+","+j,H=Be.programVariants.get(je);return H===void 0?(H=mi(A,k,se),Be.programVariants.set(je,H)):(Be.currentProgram=H,Be.uniformsList=null,Be.outputColorSpace=$,Be.toneMapping=j),H}function Bs(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=Wr.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function ks(A,k){let se=$e.get(A);se.outputColorSpace=k.outputColorSpace,se.batching=k.batching,se.batchingColor=k.batchingColor,se.instancing=k.instancing,se.instancingColor=k.instancingColor,se.instancingMorph=k.instancingMorph,se.skinning=k.skinning,se.morphTargets=k.morphTargets,se.morphNormals=k.morphNormals,se.morphColors=k.morphColors,se.morphTargetsCount=k.morphTargetsCount,se.numClippingPlanes=k.numClippingPlanes,se.numIntersection=k.numClipIntersection,se.vertexAlphas=k.vertexAlphas,se.vertexTangents=k.vertexTangents,se.toneMapping=k.toneMapping}function hs(A,k,se,$,j){k.isScene!==!0&&(k=De),it.resetTextureUnits();let Be=k.fog,je=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,H=re===null?T.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ot.workingColorSpace,ne=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,oe=I.get($.envMap||je,ne),ye=$.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ue=!!se.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Se=!!se.morphAttributes.position,Ye=!!se.morphAttributes.normal,Ke=!!se.morphAttributes.color,nt=Ni;$.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(nt=T.toneMapping);let Qe=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,et=Qe!==void 0?Qe.length:0,Oe=$e.get($),Lt=S.state.lights;if(B===!0&&(G===!0||A!==te)){let Et=A===te&&$.id===Y;le.setState($,A,Et)}let vt=!1,hn=!1;$.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Lt.state.version||j.isBatchedMesh&&Oe.batching===!1||!j.isBatchedMesh&&Oe.batching===!0||j.isBatchedMesh&&Oe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Oe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Oe.instancing===!1||!j.isInstancedMesh&&Oe.instancing===!0||j.isSkinnedMesh&&Oe.skinning===!1||!j.isSkinnedMesh&&Oe.skinning===!0||j.isInstancedMesh&&Oe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Oe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Oe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Oe.instancingMorph===!1&&j.morphTexture!==null||Oe.envMap!==oe||$.fog===!0&&Oe.fog!==Be||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==le.numPlanes||Oe.numIntersection!==le.numIntersection)||Oe.vertexAlphas!==ye||Oe.vertexTangents!==Ue||Oe.morphTargets!==Se||Oe.morphNormals!==Ye||Oe.morphColors!==Ke||Oe.morphTargetsCount!==et||Oe.numLightProbeGrids!==pi(S.state.lightProbeGridArray)?vt=!0:(Oe.outputColorSpace!==H||Oe.toneMapping!==nt)&&(hn=!0):(vt=!0,Oe.__version=$.version);let Ht=Oe.currentProgram;(vt===!0||hn===!0)&&(Ht=hn===!0?Fs($,k,j,H,nt):mi($,k,j),D&&$.isNodeMaterial&&D.onUpdateProgram($,Ht,Oe));let zn=!1,dn=!1,gn=!1,ht=Ht.getUniforms(),At=Oe.uniforms;if(Me.useProgram(Ht.program)&&(zn=!0,dn=!0,gn=!0),$.id!==Y&&(Y=$.id,dn=!0),zn||te!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ht.setValue(N,"projectionMatrix",A.projectionMatrix),ht.setValue(N,"viewMatrix",A.matrixWorldInverse);let Xt=ht.map.cameraPosition;Xt!==void 0&&Xt.setValue(N,xe.setFromMatrixPosition(A.matrixWorld)),mt.logarithmicDepthBuffer&&ht.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ht.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),te!==A&&(te=A,dn=!0,gn=!0)}if(Oe.needsLights&&(Lt.state.sunShadowMap.length>0&&ht.setValue(N,"sunShadowMap",Lt.state.sunShadowMap,it),Lt.state.directionalShadowMap.length>0&&ht.setValue(N,"directionalShadowMap",Lt.state.directionalShadowMap,it),Lt.state.spotShadowMap.length>0&&ht.setValue(N,"spotShadowMap",Lt.state.spotShadowMap,it),Lt.state.pointShadowMap.length>0&&ht.setValue(N,"pointShadowMap",Lt.state.pointShadowMap,it)),j.isSkinnedMesh){ht.setOptional(N,j,"bindMatrix"),ht.setOptional(N,j,"bindMatrixInverse");let Et=j.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),ht.setValue(N,"boneTexture",Et.boneTexture,it))}j.isBatchedMesh&&(ht.setOptional(N,j,"batchingTexture"),ht.setValue(N,"batchingTexture",j._matricesTexture,it),ht.setOptional(N,j,"batchingIdTexture"),ht.setValue(N,"batchingIdTexture",j._indirectTexture,it),ht.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&ht.setValue(N,"batchingColorTexture",j._colorsTexture,it));let Jt=se.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&pe.update(j,se,Ht),(dn||Oe.receiveShadow!==j.receiveShadow)&&(Oe.receiveShadow=j.receiveShadow,ht.setValue(N,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(At.envMapIntensity.value=k.environmentIntensity),At.dfgLUT!==void 0&&(At.dfgLUT.value=IE()),dn){if(ht.setValue(N,"toneMappingExposure",T.toneMappingExposure),Oe.needsLights&&gi(At,gn),Be&&$.fog===!0&&Ae.refreshFogUniforms(At,Be),Ae.refreshMaterialUniforms(At,$,ve,Re,S.state.transmissionRenderTarget[A.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Et=_,Xt=0;for(let Vt of S.state.lightProbeGridArray)Vt.texture!==null&&(Et.textures[Xt]=Vt.texture,Et.min[Xt]=Vt.boundingBox.min,Et.max[Xt]=Vt.boundingBox.max,Et.resolution[Xt]=Vt.resolution,Xt++);for(let Vt in Et)Et[Vt].length=Xt;At.probesSH.value=Et.textures,At.probesMin.value=Et.min,At.probesMax.value=Et.max,At.probesResolution.value=Et.resolution}Wr.upload(N,Bs(Oe),At,it)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Wr.upload(N,Bs(Oe),At,it),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ht.setValue(N,"center",j.center),ht.setValue(N,"modelViewMatrix",j.modelViewMatrix),ht.setValue(N,"normalMatrix",j.normalMatrix),ht.setValue(N,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let Et=$.uniformsGroups;for(let Xt=0,Vt=Et.length;Xt<Vt;Xt++){let Zi=Et[Xt];tt.update(Zi,Ht),tt.bind(Zi,Ht)}}return Ht}function gi(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Gs(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(A,k,se){let $=$e.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),$e.get(A.texture).__webglTexture=k,$e.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:se,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){let se=$e.get(A);se.__webglFramebuffer=k,se.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,se=0){re=A,q=k,z=se;let $=null,j=!1,Be=!1;if(A){let H=$e.get(A);if(H.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(N.FRAMEBUFFER,H.__webglFramebuffer),V.copy(A.viewport),ge.copy(A.scissor),fe=A.scissorTest,Me.viewport(V),Me.scissor(ge),Me.setScissorTest(fe),Y=-1;return}else if(H.__webglFramebuffer===void 0)it.setupRenderTarget(A);else if(H.__hasExternalTextures)it.rebindTextures(A,$e.get(A.texture).__webglTexture,$e.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ye=A.depthTexture;if(H.__boundDepthTexture!==ye){if(ye!==null&&$e.has(ye)&&(A.width!==ye.image.width||A.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(A)}}let ne=A.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Be=!0);let oe=$e.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(oe[k])?$=oe[k][se]:$=oe[k],j=!0):A.samples>0&&it.useMultisampledRTT(A)===!1?$=$e.get(A).__webglMultisampledFramebuffer:Array.isArray(oe)?$=oe[se]:$=oe,V.copy(A.viewport),ge.copy(A.scissor),fe=A.scissorTest}else V.copy(_e).multiplyScalar(ve).floor(),ge.copy(Ie).multiplyScalar(ve).floor(),fe=Ge;if(se!==0&&($=O),Me.bindFramebuffer(N.FRAMEBUFFER,$)&&Me.drawBuffers(A,$),Me.viewport(V),Me.scissor(ge),Me.setScissorTest(fe),j){let H=$e.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,H.__webglTexture,se)}else if(Be){let H=k;for(let ne=0;ne<A.textures.length;ne++){let oe=$e.get(A.textures[ne]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ne,oe.__webglTexture,se,H)}}else if(A!==null&&se!==0){let H=$e.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,H.__webglTexture,se)}Y=-1};function ds(A){let k=$e.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=mt.textureFormatReadable(A.format),k.__typeReadable=mt.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,se,$,j,Be,je,H=0){if(!(A&&A.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ne=$e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&je!==void 0&&(ne=ne[je],Array.isArray(ne)&&(ne=ne[0])),ne){Me.bindFramebuffer(N.FRAMEBUFFER,ne);try{let oe=A.textures[H],ye=oe.format,Ue=oe.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+H);let Se=ds(oe);if(Se.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-$&&se>=0&&se<=A.height-j&&N.readPixels(k,se,$,j,Ce.convert(ye),Ce.convert(Ue),Be)}finally{let oe=re!==null?$e.get(re).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(A,k,se,$,j,Be,je,H=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ne=$e.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&je!==void 0&&(ne=ne[je],Array.isArray(ne)&&(ne=ne[0])),ne)if(k>=0&&k<=A.width-$&&se>=0&&se<=A.height-j){Me.bindFramebuffer(N.FRAMEBUFFER,ne);let oe=A.textures[H],ye=oe.format,Ue=oe.type;A.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+H);let Se=ds(oe);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ye),N.bufferData(N.PIXEL_PACK_BUFFER,Be.byteLength,N.STREAM_READ),N.readPixels(k,se,$,j,Ce.convert(ye),Ce.convert(Ue),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let Ke=re!==null?$e.get(re).__webglFramebuffer:null;Me.bindFramebuffer(N.FRAMEBUFFER,Ke);let nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Gd(N,nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ye),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Be),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ye),N.deleteSync(nt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,se=0){let $=Math.pow(2,-se),j=Math.floor(A.image.width*$),Be=Math.floor(A.image.height*$),je=k!==null?k.x:0,H=k!==null?k.y:0;it.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,se,0,0,je,H,j,Be),Me.unbindTexture()},this.copyTextureToTexture=function(A,k,se=null,$=null,j=0,Be=0){let je,H,ne,oe,ye,Ue,Se,Ye,Ke,nt=A.isCompressedTexture?A.mipmaps[Be]:A.image;if(se!==null)je=se.max.x-se.min.x,H=se.max.y-se.min.y,ne=se.isBox3?se.max.z-se.min.z:1,oe=se.min.x,ye=se.min.y,Ue=se.isBox3?se.min.z:0;else{let ht=Math.pow(2,-j);je=Math.floor(nt.width*ht),H=Math.floor(nt.height*ht),A.isDataArrayTexture?ne=nt.depth:A.isData3DTexture?ne=Math.floor(nt.depth*ht):ne=1,oe=0,ye=0,Ue=0}$!==null?(Se=$.x,Ye=$.y,Ke=$.z):(Se=0,Ye=0,Ke=0);let Qe=Ce.convert(k.format),et=Ce.convert(k.type),Oe;k.isData3DTexture?(it.setTexture3D(k,0),Oe=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(it.setTexture2DArray(k,0),Oe=N.TEXTURE_2D_ARRAY):(it.setTexture2D(k,0),Oe=N.TEXTURE_2D),Me.activeTexture(N.TEXTURE0),Me.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),Me.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Me.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Lt=Me.getParameter(N.UNPACK_ROW_LENGTH),vt=Me.getParameter(N.UNPACK_IMAGE_HEIGHT),hn=Me.getParameter(N.UNPACK_SKIP_PIXELS),Ht=Me.getParameter(N.UNPACK_SKIP_ROWS),zn=Me.getParameter(N.UNPACK_SKIP_IMAGES);Me.pixelStorei(N.UNPACK_ROW_LENGTH,nt.width),Me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,nt.height),Me.pixelStorei(N.UNPACK_SKIP_PIXELS,oe),Me.pixelStorei(N.UNPACK_SKIP_ROWS,ye),Me.pixelStorei(N.UNPACK_SKIP_IMAGES,Ue);let dn=A.isDataArrayTexture||A.isData3DTexture,gn=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){let ht=$e.get(A),At=$e.get(k),Jt=$e.get(ht.__renderTarget),Et=$e.get(At.__renderTarget);Me.bindFramebuffer(N.READ_FRAMEBUFFER,Jt.__webglFramebuffer),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Xt=0;Xt<ne;Xt++)dn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$e.get(A).__webglTexture,j,Ue+Xt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$e.get(k).__webglTexture,Be,Ke+Xt)),N.blitFramebuffer(oe,ye,oe+je,ye+H,Se,Ye,Se+je,Ye+H,N.DEPTH_BUFFER_BIT,N.NEAREST);Me.bindFramebuffer(N.READ_FRAMEBUFFER,null),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||$e.has(A)){let ht=$e.get(A),At=$e.get(k);Me.bindFramebuffer(N.READ_FRAMEBUFFER,L),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let Jt=0;Jt<ne;Jt++)dn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ht.__webglTexture,j,Ue+Jt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ht.__webglTexture,j),gn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,At.__webglTexture,Be,Ke+Jt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,At.__webglTexture,Be),j!==0?N.blitFramebuffer(oe,ye,oe+je,ye+H,Se,Ye,Se+je,Ye+H,N.COLOR_BUFFER_BIT,N.NEAREST):gn?N.copyTexSubImage3D(Oe,Be,Se,Ye,Ke+Jt,oe,ye,je,H):N.copyTexSubImage2D(Oe,Be,Se,Ye,oe,ye,je,H);Me.bindFramebuffer(N.READ_FRAMEBUFFER,null),Me.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else gn?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Oe,Be,Se,Ye,Ke,je,H,ne,Qe,et,nt.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Oe,Be,Se,Ye,Ke,je,H,ne,Qe,nt.data):N.texSubImage3D(Oe,Be,Se,Ye,Ke,je,H,ne,Qe,et,nt):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Be,Se,Ye,je,H,Qe,et,nt.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Be,Se,Ye,nt.width,nt.height,Qe,nt.data):N.texSubImage2D(N.TEXTURE_2D,Be,Se,Ye,je,H,Qe,et,nt);Me.pixelStorei(N.UNPACK_ROW_LENGTH,Lt),Me.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt),Me.pixelStorei(N.UNPACK_SKIP_PIXELS,hn),Me.pixelStorei(N.UNPACK_SKIP_ROWS,Ht),Me.pixelStorei(N.UNPACK_SKIP_IMAGES,zn),Be===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&N.generateMipmap(Oe),Me.unbindTexture()},this.initRenderTarget=function(A){$e.get(A).__webglFramebuffer===void 0&&it.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?it.setTextureCube(A,0):A.isData3DTexture?it.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?it.setTexture2DArray(A,0):it.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){q=0,z=0,re=null,Me.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var pc=class extends Es{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Rt;e.deleteAttribute("uv");let t=new kt({side:Tn}),n=new kt,i=new $s(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new X(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new ys(e,n,6),a=new mn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new X(e,Yr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new X(e,Yr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new X(e,Yr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new X(e,Yr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new X(e,Yr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new X(e,Yr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Yr(s){return new Xo({color:0,emissive:16777215,emissiveIntensity:s})}function ar(s,e){let t=s.length;if(e<=s[0][0])return s[0][1];if(e>=s[t-1][0])return s[t-1][1];let n=0;for(let b=0;b<t-1;b++)if(e>=s[b][0]&&e<=s[b+1][0]){n=b;break}let i=s[Math.max(0,n-1)],r=s[n],o=s[n+1],a=s[Math.min(t-1,n+2)],l=o[0]-r[0],c=l>1e-6?(e-r[0])/l:0,u=(r[1]-i[1])/Math.max(1e-6,r[0]-i[0]),d=(o[1]-r[1])/Math.max(1e-6,l),h=(a[1]-o[1])/Math.max(1e-6,a[0]-o[0]),f=n===0?d:u*d<=0?0:.5*(u+d),g=n+1===t-1?d:d*h<=0?0:.5*(d+h),v=c*c,p=v*c,m=2*p-3*v+1,E=p-2*v+c,y=-2*p+3*v,_=p-v;return m*r[1]+E*l*f+y*o[1]+_*l*g}function LE(s,e){let t=s.length-3,n=J.clamp(e,0,1)*t,i=Math.min(t-1,Math.floor(n)),r=n-i,o=s[i],a=s[i+1],l=s[i+2],c=s[i+3],u=r*r,d=u*r,h=.5*(2*a[0]+(-o[0]+l[0])*r+(2*o[0]-5*a[0]+4*l[0]-c[0])*u+(-o[0]+3*a[0]-3*l[0]+c[0])*d),f=.5*(2*a[1]+(-o[1]+l[1])*r+(2*o[1]-5*a[1]+4*l[1]-c[1])*u+(-o[1]+3*a[1]-3*l[1]+c[1])*d);return[h,f]}var Zt=-2.35,Un=2.35,rr=1.7,or=-1.72,On=1.39,yn=-1.32,ti=.336,Lf=.362,ni=.368,Fi=-.02,as=.88,ls=-.9,Bi=-.06,Zr=1.05,mc=2.16,Yn=-1.96,jt=-2.18,HE=[[-2.35,.215],[-2.2,.195],[-1.82,.174],[-1.32,.165],[0,.165],[1.39,.165],[1.88,.17],[2.18,.178],[2.35,.188]],DE=[[-2.35,.675],[-2.22,.842],[-1.98,.915],[-1.66,.93],[-1.32,.918],[-.5,.888],[.25,.858],[1.02,.832],[1.48,.805],[1.86,.758],[2.12,.708],[2.26,.665],[2.35,.625]],NE=[[-2.35,.675],[-2.25,.882],[-2.11,1.118],[-1.96,1.268],[-1.66,1.32],[-1,1.335],[-.22,1.338],[.22,1.318],[.64,1.125],[1.04,.87],[1.48,.845],[1.86,.788],[2.12,.728],[2.26,.678],[2.35,.625]],ih=[[-1.72,.914],[-1.52,.926],[-1.32,.936],[-.6,.914],[.18,.908],[.88,.914],[1.39,.932],[1.7,.908]],UE=[[-2.35,0],[-2.22,.34],[-2.02,.495],[-1.74,.555],[-1.08,.582],[-.22,.586],[.22,.568],[.68,.588],[1.04,.658],[1.52,.648],[1.88,.578],[2.16,.39],[2.35,0]];function Hf(s){return ar(HE,s)}function OE(s){return ar(DE,s)}function Cs(s){return ar(NE,s)}function Jr(s){if(s>rr){let e=ar(ih,rr),t=J.clamp((s-rr)/(Un-rr),0,1);return e*Math.pow(Math.max(0,1-Math.pow(t,2.38)),.44)}if(s<or){let e=ar(ih,or),t=J.clamp((or-s)/(or-Zt),0,1);return e*Math.pow(Math.max(0,1-Math.pow(t,2.68)),.43)}return ar(ih,s)}function FE(s){let e=Jr(s),t=ar(UE,s);return Math.min(t,e*.78)}function BE(s){for(let e of[On,yn]){let t=Math.abs(s-e);if(t<ni-1e-5){let n=Hf(s),i=Lf,r=i*.985;if(t<=r)return Math.max(n,ti+Math.sqrt(Math.max(0,i*i-t*t)));let o=J.clamp((t-r)/(ni-r),0,1),a=ti+Math.sqrt(i*i-r*r);return J.lerp(a,n,Math.pow(o,.72))}}return null}function gc(s){let e=BE(s);if(e===null)return 0;let t=0,n=.55;for(let i=0;i<14;i++){let r=.5*(t+n);Bt(1,s,r).y<e?t=r:n=r}return .5*(t+n)}function Bt(s,e,t){let n=Hf(e),i=OE(e),r=Cs(e),o=Jr(e),a=FE(e),l=Math.max(0,r-i),c=Math.max(.06,i-n),u=J.smoothstep(l,.03,.16),d=[o*.71,n-.014],h=[o*.945,n+c*.19],f=[o*1,n+c*.54],g=[o*.895,i],v=J.lerp(o*.64,J.lerp(o*.895,a,.52)+.036,u),p=i+l*.5,m=J.lerp(o*.34,a,u),E=i+l*J.lerp(.84,.955,u),y=[0,r],_=[o*.46,n-.034],b=[-m,E],[S,x]=LE([_,d,h,f,g,[v,p],[m,E],y,b],t),M=Math.max(0,S),C=e;if(e>1.88){let T=J.smoothstep(e,1.88,Un),w=Math.sin(Math.pow(J.clamp(t,0,1),.72)*Math.PI),D=.018*J.smoothstep(t,0,.24)*(1-J.smoothstep(t,.35,.65));C+=(.052*w+D)*T}else if(e<-1.86){let T=J.smoothstep(-e,1.86,-Zt),w=Math.sin(J.clamp((t-.02)/.42,0,1)*Math.PI),D=Math.sin(Math.pow(J.clamp(t,0,1),.85)*Math.PI);C-=(.026*D+.044*w)*T}if(e>-.94&&e<.86&&t>.1&&t<.45){let T=.24+.12*J.smoothstep(e,.82,-.9),w=Math.abs(t-T);if(w<.075){let D=Math.cos(w/.075*Math.PI*.5);M-=.01*D*D}}for(let T of[On,yn]){let w=Math.hypot(e-T,x-ti),D=Lf+.045,O=.085,L=Math.abs(w-D);if(L<O){let F=.5*(1+Math.cos(L/O*Math.PI));M+=F*F*.018}}if(e>1.1&&e<2.2&&t>.72){let T=J.smoothstep(t,.72,.96),w=Math.sin(J.clamp((e-1.1)/(2.2-1.1),0,1)*Math.PI);return new P(s*M,x+.014*T*w,C)}return new P(s*M,x,C)}var Df=[{id:"red",label:"Rood",primaryHex:"#FF2B14",secondaryHex:"#FF8A65",swatch:"#FF2B14"},{id:"amber",label:"Amber",primaryHex:"#FF9D00",secondaryHex:"#FFF1B8",swatch:"#F59E0B"},{id:"cyan",label:"Cyaan",primaryHex:"#00D9FF",secondaryHex:"#D6FAFF",swatch:"#06B6D4"},{id:"white",label:"Wit",primaryHex:"#DCEBFF",secondaryHex:"#FFFFFF",swatch:"#E2E8F0"},{id:"emerald",label:"Groen",primaryHex:"#10E88A",secondaryHex:"#D1FFE9",swatch:"#10B981"}];function sh(s="MAXIMUS",e=8){let i=document.createElement("canvas");i.width=1040,i.height=220;let r=i.getContext("2d");if(r){let a=r.createLinearGradient(0,0,0,220);a.addColorStop(0,"#FAD018"),a.addColorStop(.5,"#F3BE08"),a.addColorStop(1,"#E2AA04"),r.fillStyle=a,r.fillRect(0,0,1040,220),r.fillStyle="rgba(255, 255, 255, 0.04)";for(let y=0;y<220;y+=6)r.fillRect(0,y,1040,2);let l=114,c=r.createLinearGradient(0,0,0,220);c.addColorStop(0,"#0E42A8"),c.addColorStop(1,"#082E7A"),r.fillStyle=c,r.fillRect(0,0,l,220);let u=l/2,d=66,h=31;r.fillStyle="#FFCC00";for(let y=0;y<12;y++){let _=y/12*Math.PI*2-Math.PI/2,b=u+Math.cos(_)*h,S=d+Math.sin(_)*h;kE(r,b,S,5,5.2,2.3)}r.fillStyle="#FFFFFF",r.font='700 54px "Outfit", "Arial Narrow", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText("NL",l/2,162),r.strokeStyle="#111318",r.lineWidth=10,r.strokeRect(5,5,1030,210),r.strokeStyle="rgba(255, 255, 255, 0.35)",r.lineWidth=2,r.strokeRect(12,12,1016,196);let f=(s.trim()||"MAXIMUS").toUpperCase().slice(0,10),g=l+(1040-l)/2,v=220/2+5,p=136;r.font=`700 ${p}px "Outfit", "Arial Black", "Helvetica Neue", sans-serif`;let m=1040-l-64,E=r.measureText(f).width;E>m&&(p=Math.floor(p*(m/E)),r.font=`700 ${p}px "Outfit", "Arial Black", "Helvetica Neue", sans-serif`),r.textAlign="center",r.textBaseline="middle",r.fillStyle="rgba(255, 240, 150, 0.55)",r.fillText(f,g+2,v+3),r.fillStyle="#0D1014",r.fillText(f,g,v),r.strokeStyle="rgba(255, 255, 255, 0.14)",r.lineWidth=1.5,r.strokeText(f,g-.5,v-.5)}let o=new en(i);return o.colorSpace=Ft,o.anisotropy=Math.max(1,e),o.needsUpdate=!0,o}function kE(s,e,t,n,i,r){let o=Math.PI/2*3,a=Math.PI/n;s.beginPath(),s.moveTo(e,t-i);for(let l=0;l<n;l++)s.lineTo(e+Math.cos(o)*i,t+Math.sin(o)*i),o+=a,s.lineTo(e+Math.cos(o)*r,t+Math.sin(o)*r),o+=a;s.lineTo(e,t-i),s.closePath(),s.fill()}function Nf(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");if(t){t.clearRect(0,0,512,512);let i=t.createRadialGradient(512/2,512/2,512*.08,512/2,512/2,512*.48);i.addColorStop(0,"rgba(0, 0, 0, 0.85)"),i.addColorStop(.55,"rgba(0, 0, 0, 0.52)"),i.addColorStop(.82,"rgba(0, 0, 0, 0.16)"),i.addColorStop(1,"rgba(0, 0, 0, 0.0)"),t.fillStyle=i,t.fillRect(0,0,512,512)}let n=new en(e);return n.colorSpace=Ft,n.needsUpdate=!0,n}var rh=`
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
`;function Kr(s,e){let t=new Ne(s),n=new Ne(e),i=new Yt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uIsHalo:{value:0},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:rh,fragmentShader:Uf,transparent:!0,depthWrite:!1,blending:Rn,side:xt}),r=new Yt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uIsHalo:{value:1},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:rh,fragmentShader:Uf,transparent:!0,depthWrite:!1,blending:wn,side:xt}),o=new Yt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:rh,fragmentShader:GE,transparent:!0,depthWrite:!1,blending:wn,side:xt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return{coreMaterial:i,haloMaterial:r,panelAuraMaterial:o,setIntensity(a){i.uniforms.uIntensity.value=a,r.uniforms.uIntensity.value=a,o.uniforms.uIntensity.value=a},setPhase(a){i.uniforms.uPhase.value=a,r.uniforms.uPhase.value=a,o.uniforms.uPhase.value=a},setColors(a,l){i.uniforms.uColorPrimary.value.set(a),i.uniforms.uColorHot.value.set(l),r.uniforms.uColorPrimary.value.set(a),r.uniforms.uColorHot.value.set(l),o.uniforms.uColorPrimary.value.set(a),o.uniforms.uColorHot.value.set(l)},dispose(){i.dispose(),r.dispose(),o.dispose()}}}function oh(s=8,e="#0d1016"){let i=T=>(T-Zt)/(Un-Zt)*2048,r=T=>(1-T)*1024,o=()=>{let T=document.createElement("canvas");return T.width=2048,T.height=1024,{canvas:T,ctx:T.getContext("2d")}},a=o(),l=o(),c=o(),u=o(),d=o(),h=a.ctx,f=l.ctx,g=c.ctx,v=u.ctx,p=d.ctx;h.fillStyle=e,h.fillRect(0,0,2048,1024),f.fillStyle="rgb(38, 38, 38)",f.fillRect(0,0,2048,1024),g.fillStyle="rgb(128, 128, 128)",g.fillRect(0,0,2048,1024),v.fillStyle="#ffffff",v.fillRect(0,0,2048,1024),p.fillStyle="#000000",p.fillRect(0,0,2048,1024),h.fillStyle="#090b0f",h.fillRect(0,r(.08),2048,1024-r(.08)),f.fillStyle="rgb(148, 148, 148)",f.fillRect(0,r(.08),2048,1024-r(.08)),g.fillStyle="rgb(28, 28, 28)",g.fillRect(0,r(.08),2048,1024-r(.08));let m=(T,w=10)=>{h.save(),T(h),h.lineJoin="round",h.lineCap="round",h.strokeStyle="#05070a",h.lineWidth=w*2,h.stroke(),h.restore(),f.save(),T(f),f.lineJoin="round",f.lineCap="round",f.strokeStyle="rgb(140, 140, 140)",f.lineWidth=w*2,f.stroke(),f.restore(),v.save(),T(v),v.fillStyle="#000000",v.fill(),v.strokeStyle="#ffffff",v.lineWidth=Math.max(4,w*.85),v.lineJoin="round",v.stroke(),v.restore(),p.save(),T(p),p.fillStyle="#ffffff",p.fill(),p.restore()};m(T=>{T.beginPath(),T.moveTo(i(.28),r(1.08)),T.lineTo(i(1.03),r(1.08)),T.lineTo(i(1.01),r(.808)),T.bezierCurveTo(i(.76),r(.808),i(.48),r(.818),i(.26),r(.835)),T.closePath()},10);let E=T=>{T.beginPath(),T.moveTo(i(1),r(.515)),T.bezierCurveTo(i(.76),r(.665),i(.42),r(.768),i(0),r(.772)),T.bezierCurveTo(i(-.62),r(.772),i(-1.3),r(.755),i(-1.72),r(.715)),T.quadraticCurveTo(i(-1.89),r(.648),i(-1.78),r(.582)),T.bezierCurveTo(i(-1.26),r(.552),i(-.2),r(.525),i(1),r(.515)),T.closePath()};m(E,6);let y=(T,w,D=0)=>{let O=L=>{L.beginPath(),L.moveTo(i(T),r(.51)),L.lineTo(i(w),r(.51)),L.lineTo(i(w+D),r(.785)),L.lineTo(i(T+D),r(.785)),L.closePath()};h.save(),E(h),h.clip(),O(h),h.fillStyle="#07090d",h.fill(),h.restore(),f.save(),E(f),f.clip(),O(f),f.fillStyle="rgb(20, 20, 20)",f.fill(),f.restore(),v.save(),E(v),v.clip(),O(v),v.fillStyle="#ffffff",v.fill(),v.restore(),p.save(),E(p),p.clip(),O(p),p.fillStyle="#000000",p.fill(),p.restore()};y(.855,.895,-.04),y(Bi-.015,Fi+.035,0),y(-.965,ls+.025,.025),h.save(),E(h),h.lineJoin="round",h.lineCap="round",h.strokeStyle="#e4ebf4",h.lineWidth=10,h.stroke(),h.restore(),f.save(),E(f),f.lineJoin="round",f.lineCap="round",f.strokeStyle="rgb(18, 18, 18)",f.lineWidth=10,f.stroke(),f.restore(),g.save(),E(g),g.lineJoin="round",g.lineCap="round",g.strokeStyle="rgb(250, 250, 250)",g.lineWidth=10,g.stroke(),g.restore(),v.save(),E(v),v.lineJoin="round",v.lineCap="round",v.strokeStyle="#ffffff",v.lineWidth=13,v.stroke(),v.restore(),h.strokeStyle="#040507",h.lineWidth=3;for(let T of[as,Fi,Bi,ls])h.beginPath(),h.moveTo(i(T),r(.05)),h.lineTo(i(T),r(.51)),h.stroke();h.beginPath(),h.arc(i(-1.66),r(.38),21,0,Math.PI*2),h.stroke(),h.fillStyle="#dce4ee",h.beginPath(),h.ellipse(i(1.02),r(.335),14,6,-.08,0,Math.PI*2),h.fill(),h.strokeStyle="#1b2029",h.lineWidth=2,h.stroke();let _=(T,w)=>{let D=new en(T);return D.colorSpace=w?Ft:Dn,D.anisotropy=Math.max(1,s),D.needsUpdate=!0,D},b=_(a.canvas,!0),S=_(l.canvas,!1),x=_(c.canvas,!1),M=_(u.canvas,!1),C=_(d.canvas,!1);return{colorMap:b,roughnessMap:S,metalnessMap:x,opaqueAlphaMap:M,glassAlphaMap:C,dispose(){b.dispose(),S.dispose(),x.dispose(),M.dispose(),C.dispose()}}}function Of(s,e,t,n,i){let r=s.getSpacedPoints(n),o=[];for(let v=0;v<=n;v++)o.push(s.getTangent(v/n).normalize());let a=[],l=[],c=[],u=new P,d=new P,h=e*.5,f=t*.5;for(let v=0;v<=n;v++){let p=o[v];d.copy(i).addScaledVector(p,-i.dot(p)),d.lengthSq()<1e-4?d.set(0,1,0):d.normalize(),u.crossVectors(d,p).normalize();let m=r[v],E=v/n,y=m.clone().addScaledVector(u,-h).addScaledVector(d,f),_=m.clone().addScaledVector(u,h).addScaledVector(d,f),b=m.clone().addScaledVector(u,h).addScaledVector(d,-f),S=m.clone().addScaledVector(u,-h).addScaledVector(d,-f);if(a.push(y.x,y.y,y.z,_.x,_.y,_.z,b.x,b.y,b.z,S.x,S.y,S.z),l.push(E,0,E,1,E,1,E,0),v<n){let x=v*4,M=(v+1)*4;c.push(x+0,M+0,M+1,x+0,M+1,x+1),c.push(x+1,M+1,M+2,x+1,M+2,x+2),c.push(x+2,M+2,M+3,x+2,M+3,x+3),c.push(x+3,M+3,M+0,x+3,M+0,x+0)}}let g=new ct;return g.setAttribute("position",new dt(a,3)),g.setAttribute("uv",new dt(l,2)),g.setIndex(c),g.computeVertexNormals(),g}function di(s,e,t,n){let i=Math.cos(-.22),r=Math.sin(-.22);return new P(s+e,.43+t*i-n*r,-.1+t*r+n*i)}function Zn(s,e,t){let n=Math.cos(-.24),i=Math.sin(-.24);return new P(s,.65+e*n-t*i,-.955+e*i+t*n)}function zE(){let s=[],e=[{id:"bestuurder",sx:.35,side:1},{id:"bijrijder",sx:-.35,side:-1}];for(let n of e){let i=n.side,r=n.sx,o=[di(r,i*.19,.49,.054),di(r,i*.14,.42,.075),di(r,i*.05,.3,.078),di(r,-i*.045,.17,.078),di(r,-i*.14,.06,.072),new P(r-i*.195,.468,-.012)],a=[new P(r-i*.195,.468,-.012),new P(r-i*.1,.468,.068),new P(r,.467,.092),new P(r+i*.11,.468,.066),new P(r+i*.205,.458,-.008)],l=[di(r,-.185,.495,.064),di(r,0,.518,.062),di(r,.185,.495,.064),di(r,.218,.27,.068),di(r,.215,.04,.064),new P(r+.218,.462,.105),new P(r+.195,.462,.295),new P(r,.462,.312),new P(r-.195,.462,.295),new P(r-.218,.462,.105),di(r,-.215,.04,.064),di(r,-.218,.27,.068)];s.push({id:n.id,center:new P(r,.62,-.02),hitBoxSize:[.48,.72,.62],hitBoxPos:new P(r,.66,.02),lightPos:new P(r,.72,.16),shoulderBeltPts:o,lapBeltPts:a,outlineLoopPts:l,bucklePos:new P(r-i*.202,.468,-.012),unlatchOffset:new P(i*.048,.048,-.024)})}let t=[{id:"linksachter",cx:.385,halfW:.172,shoulderDir:1},{id:"middenachter",cx:0,halfW:.156,shoulderDir:1},{id:"rechtsachter",cx:-.385,halfW:.172,shoulderDir:-1}];for(let n of t){let i=n.cx,r=n.halfW,o=n.shoulderDir,a=[Zn(i+o*(r-.025),.225,.072),Zn(i+o*(r-.045),.155,.088),Zn(i+o*.02,.035,.09),Zn(i-o*.065,-.08,.088),Zn(i-o*(r-.03),-.175,.082),new P(i-o*(r-.015),.492,-.78)],l=[new P(i-o*(r-.015),.492,-.78),new P(i-o*(r*.45),.492,-.688),new P(i,.492,-.662),new P(i+o*(r*.45),.492,-.688),new P(i+o*(r-.015),.488,-.78)],c=[Zn(i-r,.215,.078),Zn(i,.228,.078),Zn(i+r,.215,.078),Zn(i+r,.015,.08),Zn(i+r,-.175,.078),new P(i+r,.488,-.7),new P(i+r*.92,.484,-.54),new P(i,.486,-.532),new P(i-r*.92,.484,-.54),new P(i-r,.488,-.7),Zn(i-r,-.175,.078),Zn(i-r,.015,.08)];s.push({id:n.id,center:new P(i,.64,-.78),hitBoxSize:[r*2.05,.66,.56],hitBoxPos:new P(i,.65,-.76),lightPos:new P(i,.76,-.62),shoulderBeltPts:a,lapBeltPts:l,outlineLoopPts:c,bucklePos:new P(i-o*(r-.015),.492,-.78),unlatchOffset:new P(o*.042,.048,-.022)})}return s}function VE(s=8){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle="#181c24",t.fillRect(0,0,128,128),t.strokeStyle="rgba(255,255,255,0.08)",t.lineWidth=3;for(let i=-128;i<256;i+=10)t.beginPath(),t.moveTo(i,0),t.lineTo(i+128,128),t.stroke();let n=new en(e);return n.colorSpace=Ft,n.wrapS=Xn,n.wrapT=Xn,n.repeat.set(16,2),n.anisotropy=Math.max(1,s),n.needsUpdate=!0,n}function Ff(s,e,t,n=8){let i=new Pt;s.add(i);let r=VE(n),o=new kt({color:2238258,map:r,roughness:.84,metalness:.06}),a=new kt({color:921879,roughness:.45,metalness:.22}),l=new kt({color:14427686,emissive:4523526,emissiveIntensity:.35,roughness:.3,metalness:.08}),c=new nn({color:14870768,metalness:.94,roughness:.16,clearcoat:.5}),u=new kt({color:2304051,roughness:.72,metalness:.08}),d=new an({visible:!1});for(let y of[-.19,.19]){let _=[Zn(y,.22,.074),Zn(y,-.18,.074),new P(y,.482,-.68),new P(y,.472,-.525)],b=new X(new tn(new un(_),24,.0055,8,!1),u);i.add(b)}let h=zE(),f={},g=[],v=[o,a,l,c,u,d],p=[];for(let y of h){let _=new Pt;i.add(_);let b=Kr(e,t),S=new un(y.shoulderBeltPts),x=new un(y.lapBeltPts),M=Of(S,.044,.005,28,new P(0,.24,.97)),C=Of(x,.042,.005,20,new P(0,.96,.25));_.add(new X(M,o)),_.add(new X(C,o));let T=new X(new tn(S,44,.012,10,!1),b.coreMaterial);T.renderOrder=14;let w=new X(new tn(S,44,.026,10,!1),b.haloMaterial);w.renderOrder=15,_.add(T,w);let D=new X(new tn(x,32,.01,10,!1),b.coreMaterial);D.renderOrder=14;let O=new X(new tn(x,32,.022,10,!1),b.haloMaterial);O.renderOrder=15,_.add(D,O);let L=new un(y.outlineLoopPts,!0),F=new X(new tn(L,64,.0052,8,!0),b.coreMaterial);F.renderOrder=14;let q=new X(new tn(L,64,.014,8,!0),b.haloMaterial);q.renderOrder=15,_.add(F,q);let z=new Pt;z.position.copy(y.bucklePos),_.add(z);let re=new X(new Rt(.036,.056,.028),a);z.add(re);let Y=new X(new Rt(.024,.016,.022),l);Y.position.set(0,.026,.002),z.add(Y);let te=new kt({color:1096065,emissive:1096065,emissiveIntensity:.45,roughness:.25});p.push(te);let V=new X(new Rt(.022,.007,.03),te);V.position.set(0,.006,0),z.add(V);let ge=y.bucklePos.clone().add(new P(0,.036,.005)),fe=ge.clone().add(y.unlatchOffset),W=new Pt;W.position.copy(ge),_.add(W);let ae=new X(new Rt(.022,.028,.006),c);W.add(ae);let Te=new X(new Rt(.034,.016,.012),a);Te.position.y=.018,W.add(Te);let Re=new X(new Rt(...y.hitBoxSize),d);Re.position.copy(y.hitBoxPos),Re.userData.seatId=y.id,_.add(Re),g.push(Re),f[y.id]={id:y.id,center:y.center.clone(),group:_,hitProxy:Re,glow:b,buckleLatchGroup:W,buckleStatusMat:te,currentAlert:0,latchedPos:ge,unlatchedPos:fe}}let m=new Ne(e),E=new Ne(1096065);return{group:i,seats:f,hitProxies:g,setColors(y,_){m.set(y),Object.values(f).forEach(b=>{b.glow.setColors(y,_)})},updateSeat(y,_,b,S){let x=f[y];if(!x)return;x.currentAlert=_;let M=J.clamp(_*(.62+.36*S),0,1);x.glow.setIntensity(M),x.glow.setPhase(b);let C=.78+.22*Math.sin(b*Math.PI*2);x.buckleLatchGroup.position.lerpVectors(x.latchedPos,x.unlatchedPos,_),x.buckleLatchGroup.rotation.z=_*.24,x.buckleStatusMat.color.copy(E).lerp(m,_),x.buckleStatusMat.emissive.copy(E).lerp(m,_),x.buckleStatusMat.emissiveIntensity=.35+_*(1.1*C)},dispose(){r.dispose(),v.forEach(y=>y.dispose()),p.forEach(y=>y.dispose()),Object.values(f).forEach(y=>{y.glow.dispose()})}}}function ha(s){let e=t=>{let n=i=>i==="rood"?3:i==="oranje"?2:i==="groen"?1:0;return new P(n(s.left)>=t?1:0,n(s.center)>=t?1:0,n(s.right)>=t?1:0)};return{green:e(1),orange:e(2),red:e(3)}}function ch(s,e,t,n){let i=l=>l==="rood"?3:l==="oranje"?2:l==="groen"?1:0,r=i(e.left),o=i(e.center),a=i(e.right);s.green.x=J.damp(s.green.x,r>=1?1:0,t,n),s.green.y=J.damp(s.green.y,o>=1?1:0,t,n),s.green.z=J.damp(s.green.z,a>=1?1:0,t,n),s.orange.x=J.damp(s.orange.x,r>=2?1:0,t,n),s.orange.y=J.damp(s.orange.y,o>=2?1:0,t,n),s.orange.z=J.damp(s.orange.z,a>=2?1:0,t,n),s.red.x=J.damp(s.red.x,r>=3?1:0,t,n),s.red.y=J.damp(s.red.y,o>=3?1:0,t,n),s.red.z=J.damp(s.red.z,a>=3?1:0,t,n)}function WE(s){let e=(s%1+1)%1;if(e<.07){let t=e/.07;return t*t*(3-2*t)}if(e<.44){let t=(e-.07)/.37;return .94+.06*Math.sin(t*Math.PI)}if(e<.58){let t=(e-.44)/.14,n=t*t*(3-2*t);return J.lerp(.94,.07,n)}return .07}var lr=new Ne("#12E064"),ah=new Ne("#B8FFD4"),cr=new Ne("#FF8C00"),lh=new Ne("#FFE2A8"),Bf=new Ne("#FF2B14"),kf=new Ne("#FF9470"),xc=.36,Gf=`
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
`;function ur(s,e,t,n,i){let r=s===1?Un:Zt,o=.89,a=Math.abs(e),l=e*o,c=.06+.5*Math.pow(a,2.35),u=r+s*(.07-c),d=e*.74,h=t*n,f=e*t*.32,g=l+Math.sin(d)*h+f,v=u+s*Math.cos(d)*h;return new P(g,i,v)}function zf(s,e,t,n=-1,i=1){let r=n===-1&&i===1?64:22,o=24,a=new Float32Array((r+1)*(o+1)*3),l=new Float32Array((r+1)*(o+1)*2);for(let d=0;d<=o;d++){let h=d/o;for(let f=0;f<=r;f++){let g=f/r,v=J.lerp(n,i,g),p=(v+1)*.5,m=ur(s,v,h,e,t),E=d*(r+1)+f;a[E*3]=m.x,a[E*3+1]=m.y,a[E*3+2]=m.z,l[E*2]=p,l[E*2+1]=h}}let c=[];for(let d=0;d<o;d++)for(let h=0;h<r;h++){let f=d*(r+1)+h,g=f+1,v=(d+1)*(r+1)+h,p=v+1;s===1?c.push(f,v,p,f,p,g):c.push(f,p,v,f,g,p)}let u=new ct;return u.setAttribute("position",new at(a,3)),u.setAttribute("uv",new at(l,2)),u.setIndex(c),u.computeVertexNormals(),u}function $E(s,e,t,n,i,r,o){let l=Math.max(.01,e-t*.5),c=e+t*.5,u=r,d=r+n,h=[],f=[],g=[];for(let p=0;p<=76;p++){let m=p/76,E=(m*2-1)*o,y=ur(s,E,l,i,u),_=ur(s,E,c,i,u),b=ur(s,E,c-t*.08,i,d),S=ur(s,E,l+t*.08,i,d);if(h.push(y.x,y.y,y.z,_.x,_.y,_.z,b.x,b.y,b.z,S.x,S.y,S.z),f.push(m,0,m,.33,m,.66,m,1),p<76){let x=p*4,M=(p+1)*4;g.push(x+3,x+2,M+2,x+3,M+2,M+3),g.push(x+2,x+1,M+1,x+2,M+1,M+2),g.push(x+0,x+3,M+3,x+0,M+3,M+0)}}let v=new ct;return v.setAttribute("position",new dt(h,3)),v.setAttribute("uv",new dt(f,2)),v.setIndex(g),v.computeVertexNormals(),v}function jE(s,e,t,n,i){let o=new Float32Array(294),a=new Float32Array(196);for(let u=0;u<=48;u++){let d=u/48,h=(d*2-1)*.95,f=ur(s,h,e,t,n),g=ur(s,h,e*.72,t,i),v=u*2,p=u*2+1;o[v*3]=f.x,o[v*3+1]=f.y,o[v*3+2]=f.z,a[v*2]=d,a[v*2+1]=0,o[p*3]=g.x,o[p*3+1]=g.y,o[p*3+2]=g.z,a[p*2]=d,a[p*2+1]=1}let l=[];for(let u=0;u<48;u++){let d=u*2,h=d+1,f=(u+1)*2,g=f+1;l.push(d,f,g,d,g,h)}let c=new ct;return c.setAttribute("position",new at(o,3)),c.setAttribute("uv",new at(a,2)),c.setIndex(l),c.computeVertexNormals(),c}var QE=new Ne,e_=new Ne,Ps=new Ne,vc=new Ne;function Vf(s,e,t){let n=new Pt;n.name="AstraParkingSensorSystem",s.add(n);let i=new Ne(e||Bf),r=new Ne(t||kf),o=[],a=[],l=(E,y)=>{let _=new Yt({uniforms:{uIntensity:{value:0},uPulse:{value:1},uIsHalo:{value:E?1:0},uFrontWeight:{value:0},uRearWeight:{value:0},uUseLongitudinalGradient:{value:y?1:0},uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uColorGreen:{value:lr.clone()},uColorOrange:{value:cr.clone()},uColorPrimary:{value:i.clone()},uColorHot:{value:r.clone()}},vertexShader:JE,fragmentShader:KE,transparent:!0,depthWrite:!1,blending:E?wn:Rn,side:xt});return a.push(_),_},c=(E,y)=>{let b=zf(E,2.18,.026);o.push(b);let S=new Yt({uniforms:{uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uColorGreen:{value:lr.clone()},uColorOrange:{value:cr.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:Gf,fragmentShader:XE,transparent:!0,depthWrite:!1,blending:Rn,side:xt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});a.push(S);let x=new X(b,S);x.renderOrder=2,n.add(x);let M=[{r:.11,thick:.068,h:.032,span:.94,tier:0,sub:0},{r:.25,thick:.068,h:.03,span:.95,tier:0,sub:1},{r:.42,thick:.072,h:.027,span:.96,tier:1,sub:0},{r:.58,thick:.072,h:.025,span:.97,tier:1,sub:1},{r:.75,thick:.074,h:.022,span:.98,tier:2,sub:0},{r:.91,thick:.07,h:.019,span:.99,tier:2,sub:1}],C=[];M.forEach((te,V)=>{let ge=$E(E,te.r,te.thick,te.h,2.18,.032,te.span);o.push(ge);let fe=new Yt({uniforms:{uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uTier:{value:te.tier},uRingSub:{value:te.sub},uColorGreen:{value:lr.clone()},uColorGreenHot:{value:ah.clone()},uColorOrange:{value:cr.clone()},uColorOrangeHot:{value:lh.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:qE,fragmentShader:YE,transparent:!0,depthWrite:!1,blending:Rn,side:xt});a.push(fe),C.push(fe);let W=new X(ge,fe);W.renderOrder=3+V,n.add(W)});let T=jE(E,.1,2.18,.03,.32);o.push(T);let w=new Yt({uniforms:{uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uColorGreen:{value:lr.clone()},uColorOrange:{value:cr.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:Gf,fragmentShader:ZE,transparent:!0,depthWrite:!1,blending:wn,side:xt});a.push(w);let D=new X(T,w);D.renderOrder=10,n.add(D);let O=l(!1,!1),L=l(!0,!1),F=l(!1,!1),q=l(!0,!1),z=[{zoneKey:`${y}-right`,uMin:-1,uMax:-xc},{zoneKey:`${y}-center`,uMin:-xc,uMax:xc},{zoneKey:`${y}-left`,uMin:xc,uMax:1}],re=[],Y=new an({visible:!1,side:xt});a.push(Y);for(let te of z){let V=zf(E,2.18,.06,te.uMin,te.uMax);o.push(V);let ge=new X(V,Y);ge.userData.pdcZone=te.zoneKey,n.add(ge),re.push(ge)}return{fanMat:S,arcMats:C,veilMat:w,bumperCoreMat:O,bumperHaloMat:L,upperBumperCoreMat:F,upperBumperHaloMat:q,hitProxies:re}},u=c(1,"front"),d=c(-1,"rear"),h=[],f=[],g={intensity:0,color:i.clone(),zOffset:0},v=(E,y,_,b,S)=>{let x=Math.max(E.green.x,E.green.y,E.green.z),M=Math.max(E.orange.x,E.orange.y,E.orange.z),C=Math.max(E.red.x,E.red.y,E.red.z),T=Math.max(x,Math.max(M,C));b.copy(lr),S.copy(ah);let w=.85;return M>.001&&(b.lerp(cr,M),S.lerp(lh,M),w=J.lerp(w,J.lerp(.66,.96,_),M)),C>.001&&(b.lerp(i,C),S.lerp(r,C),w=J.lerp(w,J.lerp(.09,1,y),C)),{intensity:T,pulse:w,redPeak:C,orangePeak:M,greenPeak:x}},p=(E,y,_,b,S,x)=>{E.fanMat.uniforms.uGreen.value.copy(y.green),E.fanMat.uniforms.uOrange.value.copy(y.orange),E.fanMat.uniforms.uRed.value.copy(y.red),E.fanMat.uniforms.uBlink.value=b,E.fanMat.uniforms.uOrangePulse.value=S,E.fanMat.uniforms.uEndOpacity.value=x;for(let T=0;T<E.arcMats.length;T++){let w=E.arcMats[T];w.uniforms.uGreen.value.copy(y.green),w.uniforms.uOrange.value.copy(y.orange),w.uniforms.uRed.value.copy(y.red),w.uniforms.uBlink.value=b,w.uniforms.uOrangePulse.value=S,w.uniforms.uEndOpacity.value=x}E.veilMat.uniforms.uGreen.value.copy(y.green),E.veilMat.uniforms.uOrange.value.copy(y.orange),E.veilMat.uniforms.uRed.value.copy(y.red),E.veilMat.uniforms.uBlink.value=b,E.veilMat.uniforms.uOrangePulse.value=S,E.veilMat.uniforms.uEndOpacity.value=x;let M=v(y,b,S,QE,e_),C=(.35+.65*_)*x;for(let T of[E.bumperCoreMat,E.bumperHaloMat,E.upperBumperCoreMat,E.upperBumperHaloMat]){let w=T===E.upperBumperCoreMat||T===E.upperBumperHaloMat;T.uniforms.uIntensity.value=w?C*.55:C*.85,T.uniforms.uPulse.value=M.pulse,T.uniforms.uGreen.value.copy(y.green),T.uniforms.uOrange.value.copy(y.orange),T.uniforms.uRed.value.copy(y.red),T.uniforms.uBlink.value=b,T.uniforms.uOrangePulse.value=S,T.uniforms.uColorPrimary.value.copy(i),T.uniforms.uColorHot.value.copy(r)}return M},m=(E,y,_,b,S,x,M,C,T,w,D,O)=>{let L=Math.max(y,_,b)*D,F=Math.max(S,x,M)*O,q=Math.max(L,F),z=Math.max(_*D,x*O),re=Math.max(b*D,M*O);Ps.copy(lr),vc.copy(ah);let Y=.82;z>.001&&(Ps.lerp(cr,z),vc.lerp(lh,z),Y=J.lerp(Y,J.lerp(.66,.94,w),z)),re>.001&&(Ps.lerp(i,re),vc.lerp(r,re),Y=J.lerp(Y,J.lerp(.09,1,T),re));let te=q*C*.72;for(let V=0;V<E.length;V++){let ge=E[V];ge.uniforms.uIntensity.value=te,ge.uniforms.uPulse.value=Y,ge.uniforms.uFrontWeight.value=L,ge.uniforms.uRearWeight.value=F,ge.uniforms.uColorPrimary.value.copy(Ps),ge.uniforms.uColorHot.value.copy(vc)}};return{group:n,hitProxies:[...u.hitProxies,...d.hitProxies],setVisible(E){n.visible=E,E||(g.intensity=0)},getLightSummary(){return g},setColors(E,y){i.set(E||Bf),r.set(y||kf);for(let _ of[u,d]){_.fanMat.uniforms.uColorRed.value.copy(i),_.fanMat.uniforms.uColorRedHot.value.copy(r),_.veilMat.uniforms.uColorRed.value.copy(i),_.veilMat.uniforms.uColorRedHot.value.copy(r);for(let b of _.arcMats)b.uniforms.uColorRed.value.copy(i),b.uniforms.uColorRedHot.value.copy(r)}},update(E,y,_,b,S=1,x=1){let M=WE(b),C=.5+.5*Math.sin(b*Math.PI*2*.5),T=p(u,E,_,M,C,S),w=p(d,y,_,M,C,x);m(h,E.green.x,E.orange.x,E.red.x,y.green.x,y.orange.x,y.red.x,_,M,C,S,x),m(f,E.green.z,E.orange.z,E.red.z,y.green.z,y.orange.z,y.red.z,_,M,C,S,x);let D=Math.max(T.orangePeak*S,w.orangePeak*x),O=Math.max(T.redPeak*S,w.redPeak*x),L=Math.max(T.intensity*S,w.intensity*x);Ps.copy(lr);let F=.84;D>.001&&(Ps.lerp(cr,D),F=J.lerp(F,J.lerp(.66,.96,C),D)),O>.001&&(Ps.lerp(i,O),F=J.lerp(F,J.lerp(.09,1,M),O)),g.color.copy(Ps),g.intensity=L*F*3.8,g.zOffset=(T.intensity*S-w.intensity*x)*2.35},dispose(){o.forEach(E=>E.dispose()),a.forEach(E=>E.dispose())}}}var dr=.06,fr=.785,pa=.56,_c=.64,Ri=.66,Gi=.365;function Qf(s,e,t,n=.006){let i=new Pt,r=new X(new qt(s*.94,s*.96,n,36),t);r.rotation.x=Math.PI/2,r.position.z=-n*.5,i.add(r);let o=new ui;o.absarc(0,0,s,0,Math.PI*2,!1);let a=new Zs;a.absarc(0,0,s*.79,0,Math.PI*2,!0),o.holes.push(a);let l=new ss(o,{depth:.008,bevelEnabled:!0,bevelThickness:.003,bevelSize:.0025,bevelSegments:3,curveSegments:40});i.add(new X(l,e));let c=s,u=new ui;u.moveTo(-c*1.24,c*.17),u.lineTo(c*.3,c*.2),u.lineTo(c*.02,-c*.02),u.lineTo(c*1.24,-c*.17),u.lineTo(-c*.3,-c*.2),u.lineTo(-c*.02,c*.02),u.closePath();let d=new ss(u,{depth:.011,bevelEnabled:!0,bevelThickness:.003,bevelSize:.002,bevelSegments:2}),h=new X(d,e);return h.position.z=.001,i.add(h),i}function ep(s,e,t,n,i,r=.026){let o=new Pt,a=16,l=new Rt(s+.022,e+.016,r,a,1,1);l.translate(0,0,.008-r*.5);let c=l.attributes.position;for(let h=0;h<c.count;h++){let g=c.getX(h)/((s+.022)*.5);c.setZ(h,c.getZ(h)-t*g*g)}l.computeVertexNormals(),o.add(new X(l,n));let u=new bn(s,e,a,1),d=u.attributes.position;for(let h=0;h<d.count;h++){let g=d.getX(h)/((s+.022)*.5);d.setZ(h,.0098-t*g*g)}return u.computeVertexNormals(),o.add(new X(u,i)),o}function Wf(s=8,e="#0d1016"){let i=()=>{let x=document.createElement("canvas");return x.width=1024,x.height=1024,{canvas:x,ctx:x.getContext("2d")}},r=i(),o=i(),a=i(),l=i(),c=i(),u=r.ctx,d=o.ctx,h=a.ctx,f=l.ctx,g=c.ctx;u.fillStyle=e,u.fillRect(0,0,1024,1024),d.fillStyle="rgb(38, 38, 38)",d.fillRect(0,0,1024,1024),h.fillStyle="rgb(128, 128, 128)",h.fillRect(0,0,1024,1024),f.fillStyle="#ffffff",f.fillRect(0,0,1024,1024),g.fillStyle="#000000",g.fillRect(0,0,1024,1024);let v=x=>(1-x)*1024,p=x=>{x.beginPath(),x.moveTo(1024*.165,v(.545)),x.quadraticCurveTo(1024*.5,v(.505),1024*.835,v(.545)),x.quadraticCurveTo(1024*.865,v(.73),1024*.79,v(.905)),x.quadraticCurveTo(1024*.5,v(.94),1024*.21,v(.905)),x.quadraticCurveTo(1024*.135,v(.73),1024*.165,v(.545)),x.closePath()};u.save(),p(u),u.strokeStyle="#05070a",u.lineWidth=22,u.lineJoin="round",u.stroke(),u.restore(),d.save(),p(d),d.strokeStyle="rgb(140, 140, 140)",d.lineWidth=22,d.stroke(),d.restore(),f.save(),p(f),f.fillStyle="#000000",f.fill(),f.strokeStyle="#ffffff",f.lineWidth=10,f.lineJoin="round",f.stroke(),f.restore(),g.save(),p(g),g.fillStyle="#ffffff",g.fill(),g.restore(),u.fillStyle="#220407",u.fillRect(1024*.37,v(.968),1024*.26,14),u.strokeStyle="#07090d",u.lineWidth=3,u.strokeRect(1024*.37,v(.968),1024*.26,14),d.fillStyle="rgb(16, 16, 16)",d.fillRect(1024*.37,v(.968),1024*.26,14),u.fillStyle="rgba(5, 7, 10, 0.65)",u.beginPath(),u.moveTo(1024*.24,v(.28)),u.lineTo(1024*.76,v(.28)),u.lineTo(1024*.72,v(.06)),u.lineTo(1024*.28,v(.06)),u.closePath(),u.fill(),u.save(),u.fillStyle="#cfd8e4",u.font="600 22px sans-serif",u.textAlign="center",u.fillText("ASTRA",1024*.165,v(.285)),u.restore();let m=(x,M)=>{let C=new en(x);return C.colorSpace=M?Ft:Dn,C.anisotropy=Math.max(1,s),C.needsUpdate=!0,C},E=m(r.canvas,!0),y=m(o.canvas,!1),_=m(a.canvas,!1),b=m(l.canvas,!1),S=m(c.canvas,!1);return{colorMap:E,roughnessMap:y,metalnessMap:_,opaqueAlphaMap:b,glassAlphaMap:S,dispose(){E.dispose(),y.dispose(),_.dispose(),b.dispose(),S.dispose()}}}function Xf(s,e=8){let i=document.createElement("canvas");i.width=1024,i.height=512;let r=i.getContext("2d"),o=r.createLinearGradient(0,0,0,512);if(o.addColorStop(0,"#5a050b"),o.addColorStop(.14,"#aa0d16"),o.addColorStop(.46,"#c8121b"),o.addColorStop(.76,"#8f0912"),o.addColorStop(1,"#440308"),r.fillStyle=o,r.fillRect(0,0,1024,512),s){let u=r.createRadialGradient(573.44,215.04,30.72,573.44,215.04,430.08);u.addColorStop(0,"rgba(255, 78, 38, 0.92)"),u.addColorStop(.38,"rgba(238, 28, 28, 0.78)"),u.addColorStop(.76,"rgba(186, 14, 22, 0.30)"),u.addColorStop(1,"rgba(140, 8, 16, 0.0)"),r.fillStyle=u,r.fillRect(0,0,1024,512*.76),r.fillStyle="rgba(42, 3, 7, 0.65)",r.fillRect(1024*.08,512*.67,1024*.88,512*.035);let d=r.createLinearGradient(0,512*.7,0,512*.88);d.addColorStop(0,"rgba(195, 118, 124, 0.58)"),d.addColorStop(.45,"rgba(225, 162, 168, 0.65)"),d.addColorStop(1,"rgba(130, 56, 64, 0.45)"),r.fillStyle=d,r.beginPath(),r.roundRect(1024*.14,512*.71,1024*.74,512*.14,14),r.fill()}else{let u=r.createLinearGradient(450.56,0,1024,0);u.addColorStop(0,"rgba(34, 2, 6, 0.0)"),u.addColorStop(.42,"rgba(44, 3, 8, 0.52)"),u.addColorStop(1,"rgba(30, 2, 5, 0.84)"),r.fillStyle=u,r.fillRect(1024*.44,0,1024*.56,512);let d=r.createRadialGradient(1024*.3,512*.4,1024*.03,1024*.3,512*.4,1024*.32);d.addColorStop(0,"rgba(255, 92, 42, 0.94)"),d.addColorStop(.32,"rgba(244, 34, 26, 0.82)"),d.addColorStop(.68,"rgba(196, 14, 22, 0.34)"),d.addColorStop(1,"rgba(140, 8, 16, 0.0)"),r.fillStyle=d,r.fillRect(0,0,1024,512*.76),r.fillStyle="rgba(38, 2, 6, 0.62)",r.fillRect(1024*.02,512*.65,1024*.62,512*.035);let h=r.createLinearGradient(0,512*.68,0,512*.84);h.addColorStop(0,"rgba(182, 88, 76, 0.52)"),h.addColorStop(.5,"rgba(212, 118, 96, 0.58)"),h.addColorStop(1,"rgba(110, 24, 28, 0.45)"),r.fillStyle=h,r.beginPath(),r.roundRect(1024*.06,512*.69,1024*.48,512*.13,14),r.fill()}let a=r.createLinearGradient(0,0,0,512*.14);a.addColorStop(0,"rgba(24, 2, 5, 0.82)"),a.addColorStop(1,"rgba(24, 2, 5, 0)"),r.fillStyle=a,r.fillRect(0,0,1024,512*.14);let l=r.createLinearGradient(0,512*.85,0,512);l.addColorStop(0,"rgba(24, 2, 5, 0)"),l.addColorStop(1,"rgba(24, 2, 5, 0.84)"),r.fillStyle=l,r.fillRect(0,512*.85,1024,512*.15);let c=new en(i);return c.colorSpace=Ft,c.anisotropy=Math.max(1,e),c.needsUpdate=!0,c}function qf(s,e=8){let i=document.createElement("canvas");i.width=1024,i.height=512;let r=i.getContext("2d");r.fillStyle="#000000",r.fillRect(0,0,1024,512),r.globalCompositeOperation="lighter",r.save(),r.lineCap="round",r.lineJoin="round";let o=(f,g,v)=>{r.strokeStyle=`rgba(255, 0, 0, ${g})`,r.shadowColor=`rgba(255, 0, 0, ${g})`,r.shadowBlur=v,r.lineWidth=f,s?(r.beginPath(),r.moveTo(1024*.99,512*.25),r.quadraticCurveTo(1024*.56,512*.23,1024*.16,512*.44),r.quadraticCurveTo(1024*.28,512*.59,1024*.99,512*.57),r.stroke()):(r.beginPath(),r.moveTo(1024*.01,512*.25),r.quadraticCurveTo(1024*.34,512*.23,1024*.76,512*.37),r.quadraticCurveTo(1024*.44,512*.57,1024*.01,512*.57),r.stroke())};o(48,.3,26),o(20,.72,8),o(9,1,2);let a=s?r.createRadialGradient(1024*.58,512*.41,1024*.04,1024*.58,512*.41,1024*.42):r.createRadialGradient(1024*.28,512*.4,1024*.04,1024*.28,512*.4,1024*.36);a.addColorStop(0,"rgba(135, 0, 0, 0.58)"),a.addColorStop(.65,"rgba(95, 0, 0, 0.24)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=a,r.fillRect(0,512*.08,1024,512*.58),r.restore(),r.save();let l=s?1024*.58:1024*.29,c=512*.41,u=s?1024*.38:1024*.3,d=r.createRadialGradient(l,c,1024*.025,l,c,u);d.addColorStop(0,"rgba(0, 255, 0, 1.0)"),d.addColorStop(.36,"rgba(0, 238, 0, 0.84)"),d.addColorStop(.72,"rgba(0, 150, 0, 0.32)"),d.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=d,r.beginPath(),r.ellipse(l,c,u,512*.24,0,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(0, 255, 0, 0.28)",r.lineWidth=4;for(let f=.22;f<=.58;f+=.055)r.beginPath(),r.moveTo(s?1024*.2:1024*.04,512*f),r.lineTo(s?1024*.94:1024*.56,512*f),r.stroke();if(r.restore(),!s){r.save(),r.beginPath(),r.roundRect(1024*.055,512*.685,1024*.49,512*.142,16),r.clip();let f=r.createRadialGradient(1024*.29,512*.755,1024*.02,1024*.29,512*.755,1024*.28);f.addColorStop(0,"rgba(0, 0, 255, 1.0)"),f.addColorStop(.55,"rgba(0, 0, 240, 0.92)"),f.addColorStop(.88,"rgba(0, 0, 185, 0.68)"),f.addColorStop(1,"rgba(0, 0, 90, 0.30)"),r.fillStyle=f,r.fillRect(1024*.04,512*.67,1024*.52,512*.17),r.fillStyle="rgba(0, 0, 255, 0.26)";for(let g=.075;g<=.52;g+=.024)r.fillRect(1024*g,512*.69,1024*.009,512*.13);r.restore()}r.globalCompositeOperation="source-over";let h=new en(i);return h.colorSpace=Dn,h.anisotropy=Math.max(1,e),h.needsUpdate=!0,h}function uh(s,e){let t={uTail:{value:.45},uBrake:{value:0},uTurn:{value:0}};return s.customProgramCacheKey=()=>"astra-taillight-optics-v1",s.onBeforeCompile=n=>{n.uniforms.uLampMask={value:e},n.uniforms.uTail=t.uTail,n.uniforms.uBrake=t.uBrake,n.uniforms.uTurn=t.uTurn,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uLampMask;
uniform float uTail;
uniform float uBrake;
uniform float uTurn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec3 lampMask = texture2D(uLampMask, vMapUv).rgb;
float turnCut = 1.0 - clamp(lampMask.b * uTurn * 0.88, 0.0, 0.88);
vec3 tailCol = vec3(1.00, 0.055, 0.035) * lampMask.r * uTail * 1.95 * turnCut;
vec3 brakeCol = vec3(1.12, 0.085, 0.025) * lampMask.g * uBrake * 3.10 * turnCut;
vec3 turnCol = vec3(1.00, 0.41, 0.015) * lampMask.b * uTurn * 3.40;
totalEmissiveRadiance += tailCol + brakeCol + turnCol;`)},t}function Jn(s,e,t){let n=0,i=1;for(let r=0;r<16;r++){let o=.5*(n+i);Bt(1,e,o).y<t?n=o:i=o}return Bt(s,e,.5*(n+i))}var hh=null;function t_(){if(hh)return hh;let s=42,e=42,t=[];for(let i=0;i<=s;i++){let r=J.lerp(Zt,jt+.03,i/s),o=[];for(let a=0;a<=e;a++){let l=J.lerp(.18,1,a/e);o.push(Bt(1,r,l))}t.push(o)}let n=[];for(let i=0;i<s;i++)for(let r=0;r<e;r++)n.push([t[i][r],t[i+1][r],t[i+1][r+1]]),n.push([t[i][r],t[i+1][r+1],t[i][r+1]]);return hh=n,n}var Yf=new Ur(new P,new P(0,0,1)),dh=new P;function ki(s,e,t,n){let i=t_();Yf.origin.set(Math.max(5e-4,e),t,-3.5);let r=1/0,o=!1;for(let a=0;a<i.length;a++){let[l,c,u]=i[a];Yf.intersectTriangle(l,c,u,!1,dh)&&dh.z<r&&(r=dh.z,o=!0)}return o?new P(s*e,t,Math.min(n,r)):Jn(s,n,t)}var tp=.714,np=.856;function Zf(s,e){let i=jt+.005,r=-1.84,o=new Float32Array(493*3),a=new Float32Array(493*2),l=[];for(let v=0;v<=28;v++){let p=v/28,m=J.lerp(i,r,Math.pow(p,.92)),E=np+.03*Math.sin(Math.pow(p,.72)*Math.PI*.92)+.005*p,y=-.022*Math.sin(Math.min(1,p/.45)*Math.PI),_=.13*Math.pow(p,2.05),b=tp+y+_,S=1-.68*Math.pow(p,3.8),x=.5*(E+b),M=.5*Math.max(.016,E-b)*S,C=[];for(let T=0;T<=16;T++){let w=T/16,D=x+(w*2-1)*M;C.push(Jn(s,m,D))}l.push(C)}let c=new P,u=new P,d=new P;for(let v=0;v<=28;v++){let p=v/28,m=Math.max(0,v-1),E=Math.min(28,v+1);for(let y=0;y<=16;y++){let _=y/16,b=Math.max(0,y-1),S=Math.min(16,y+1);c.subVectors(l[E][y],l[m][y]),u.subVectors(l[v][S],l[v][b]),s===1?d.crossVectors(u,c).normalize():d.crossVectors(c,u).normalize();let x=Math.sin(Math.min(1,p*.92+.08)*Math.PI),M=Math.sin(_*Math.PI),C=.01+.012*Math.pow(Math.max(0,x*M),.65),T=l[v][y].clone().addScaledVector(d,C),w=v*17+y;o[w*3]=T.x,o[w*3+1]=T.y,o[w*3+2]=T.z,a[w*2]=p,a[w*2+1]=_}}let h=[];for(let v=0;v<28;v++)for(let p=0;p<16;p++){let m=v*17+p,E=(v+1)*17+p,y=v*17+(p+1),_=(v+1)*17+(p+1);s===1?h.push(m,y,_,m,_,E):h.push(m,_,y,m,E,_)}let f=new ct;f.setAttribute("position",new at(o,3)),f.setAttribute("uv",new at(a,2)),f.setIndex(h),f.computeVertexNormals();let g=new X(f,e);return g.castShadow=!0,g}function Jf(s,e,t){let r=jt-.002,o=new Float32Array(391*3),a=new Float32Array(391*2),l=[];for(let g=0;g<=22;g++){let v=g/22,p=J.lerp(.72,tp,v),m=J.lerp(.824,np,Math.pow(v,.88)),E=Math.pow(Math.sin(Math.min(1,v/.1)*Math.PI*.5),.45),y=.5*(p+m),_=.5*(m-p)*(.78+.22*E),b=y-_,S=y+_,x=[];for(let M=0;M<=16;M++){let C=M/16,T=J.lerp(b,S,C),w=J.lerp(.285,.325,C),D=Jn(1,r,T),O=J.lerp(w,D.x,v);x.push(ki(s,O,T,r))}l.push(x)}for(let g=0;g<2;g++){let v=l.map(p=>p.map(m=>m.z));for(let p=1;p<22;p++)for(let m=1;m<16;m++)v[p][m]=.5*l[p][m].z+.125*(l[p-1][m].z+l[p+1][m].z+l[p][m-1].z+l[p][m+1].z);for(let p=1;p<22;p++)for(let m=1;m<16;m++)l[p][m].z=v[p][m]}let c=new P,u=new P,d=new P;for(let g=0;g<=22;g++){let v=g/22,p=Math.max(0,g-1),m=Math.min(22,g+1);for(let E=0;E<=16;E++){let y=E/16,_=Math.max(0,E-1),b=Math.min(16,E+1);c.subVectors(l[m][E],l[p][E]),u.subVectors(l[g][b],l[g][_]),s===1?d.crossVectors(u,c).normalize():d.crossVectors(c,u).normalize();let S=Math.sin(Math.min(1,v*.9+.08)*Math.PI*.92),x=Math.sin(y*Math.PI),M=.01+.011*Math.pow(Math.max(0,S*x),.65),C=l[g][E].clone().addScaledVector(d,M).sub(e),T=g*17+E;o[T*3]=C.x,o[T*3+1]=C.y,o[T*3+2]=C.z,a[T*2]=v,a[T*2+1]=y}}let h=[];for(let g=0;g<22;g++)for(let v=0;v<16;v++){let p=g*17+v,m=(g+1)*17+v,E=g*17+(v+1),y=(g+1)*17+(v+1);s===1?h.push(p,E,y,p,y,m):h.push(p,y,E,p,m,y)}let f=new ct;return f.setAttribute("position",new at(o,3)),f.setAttribute("uv",new at(a,2)),f.setIndex(h),f.computeVertexNormals(),new X(f,t)}function n_(s=8){let n=document.createElement("canvas");n.width=1024,n.height=512;let i=n.getContext("2d"),r=i.createLinearGradient(0,0,1024,512);r.addColorStop(0,"#10141c"),r.addColorStop(.28,"#232a36"),r.addColorStop(.65,"#191f2a"),r.addColorStop(1,"#0c0f15"),i.fillStyle=r,i.fillRect(0,0,1024,512);let o=i.createLinearGradient(1024*.04,512*.45,1024*.92,512*.88);o.addColorStop(0,"#c2ccd8"),o.addColorStop(.35,"#eef3f9"),o.addColorStop(.7,"#9ba6b5"),o.addColorStop(1,"#4a5566"),i.fillStyle=o,i.beginPath(),i.moveTo(1024*.04,512*.84),i.quadraticCurveTo(1024*.36,512*.94,1024*.88,512*.72),i.lineTo(1024*.94,512*.44),i.quadraticCurveTo(1024*.56,512*.62,1024*.08,512*.52),i.closePath(),i.fill();let a=i.createRadialGradient(1024*.21,512*.56,12,1024*.21,512*.56,115);a.addColorStop(0,"#ffffff"),a.addColorStop(.26,"#d9e3f0"),a.addColorStop(.58,"#8a96a8"),a.addColorStop(.85,"#3b4454"),a.addColorStop(1,"#141923"),i.fillStyle=a,i.beginPath(),i.ellipse(1024*.21,512*.56,118,96,-.08,0,Math.PI*2),i.fill(),i.fillStyle="#dfe7f2",i.beginPath(),i.arc(1024*.21,512*.56,20,0,Math.PI*2),i.fill(),i.strokeStyle="#536073",i.lineWidth=4,i.stroke();let l=i.createLinearGradient(1024*.34,512*.24,1024*.56,512*.78);l.addColorStop(0,"#f4f8ff"),l.addColorStop(.32,"#b9c5d4"),l.addColorStop(.68,"#536072"),l.addColorStop(1,"#d5dfec"),i.fillStyle=l,i.beginPath(),i.ellipse(1024*.45,512*.51,134,112,-.1,0,Math.PI*2),i.fill(),i.fillStyle="#0a0e16",i.beginPath(),i.ellipse(1024*.45,512*.51,90,78,-.1,0,Math.PI*2),i.fill(),i.strokeStyle="#e5eef8",i.lineWidth=10,i.beginPath(),i.ellipse(1024*.45,512*.51,78,68,-.1,0,Math.PI*2),i.stroke();let c=i.createRadialGradient(1024*.43,512*.46,8,1024*.45,512*.51,66);c.addColorStop(0,"#e8f5ff"),c.addColorStop(.28,"#84b4df"),c.addColorStop(.62,"#21344d"),c.addColorStop(1,"#090e18"),i.fillStyle=c,i.beginPath(),i.ellipse(1024*.45,512*.51,66,58,-.1,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255, 255, 255, 0.92)",i.beginPath(),i.ellipse(1024*.425,512*.44,16,10,-.35,0,Math.PI*2),i.fill();let u=i.createLinearGradient(1024*.62,512*.22,1024*.96,512*.66);u.addColorStop(0,"#ced8e6"),u.addColorStop(.45,"#9aa6b8"),u.addColorStop(.85,"#596578"),u.addColorStop(1,"#2a3240"),i.fillStyle=u,i.beginPath(),i.moveTo(1024*.61,512*.34),i.quadraticCurveTo(1024*.78,512*.22,1024*.96,512*.38),i.lineTo(1024*.92,512*.64),i.quadraticCurveTo(1024*.75,512*.72,1024*.6,512*.64),i.closePath(),i.fill(),i.strokeStyle="rgba(245, 250, 255, 0.48)",i.lineWidth=4;for(let f=.64;f<=.92;f+=.032)i.beginPath(),i.moveTo(1024*f,512*.28),i.lineTo(1024*(f-.025),512*.66),i.stroke();i.save(),i.shadowColor="rgba(220, 238, 255, 0.85)",i.shadowBlur=16,i.strokeStyle="#f4f9ff",i.lineCap="round",i.lineJoin="round",i.lineWidth=22,i.beginPath(),i.moveTo(1024*.05,512*.72),i.lineTo(1024*.14,512*.28),i.quadraticCurveTo(1024*.42,512*.15,1024*.88,512*.24),i.stroke(),i.shadowBlur=4,i.strokeStyle="#d8e3f0",i.lineWidth=10,i.beginPath(),i.moveTo(1024*.08,512*.84),i.quadraticCurveTo(1024*.48,512*.86,1024*.88,512*.66),i.stroke(),i.restore();let d=i.createLinearGradient(1024*.15,0,1024*.75,512*.55);d.addColorStop(0,"rgba(255,255,255,0.22)"),d.addColorStop(.4,"rgba(255,255,255,0.06)"),d.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=d,i.fillRect(0,0,1024,512*.55),i.strokeStyle="#07090d",i.lineWidth=16,i.strokeRect(0,0,1024,512);let h=new en(n);return h.colorSpace=Ft,h.anisotropy=Math.max(1,s),h.needsUpdate=!0,h}function i_(s=8){let n=document.createElement("canvas");n.width=1024,n.height=512;let i=n.getContext("2d");i.fillStyle="#000000",i.fillRect(0,0,1024,512),i.globalCompositeOperation="lighter",i.save(),i.lineCap="round",i.lineJoin="round";let r=(u,d,h)=>{i.strokeStyle=`rgba(255, 0, 0, ${d})`,i.shadowColor=`rgba(255, 0, 0, ${d})`,i.shadowBlur=h,i.lineWidth=u,i.beginPath(),i.moveTo(1024*.05,512*.72),i.lineTo(1024*.14,512*.28),i.quadraticCurveTo(1024*.42,512*.15,1024*.88,512*.24),i.stroke()};r(42,.26,22),r(22,.82,8),r(11,1,2),i.restore(),i.save();let o=i.createRadialGradient(1024*.45,512*.51,6,1024*.45,512*.51,118);o.addColorStop(0,"rgba(0, 255, 0, 1.0)"),o.addColorStop(.4,"rgba(0, 250, 0, 0.94)"),o.addColorStop(.56,"rgba(0, 175, 0, 0.48)"),o.addColorStop(.84,"rgba(0, 85, 0, 0.18)"),o.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=o,i.beginPath(),i.ellipse(1024*.45,512*.51,128,106,-.1,0,Math.PI*2),i.fill();let a=i.createRadialGradient(1024*.21,512*.56,10,1024*.21,512*.56,110);a.addColorStop(0,"rgba(0, 255, 0, 1.0)"),a.addColorStop(.48,"rgba(0, 220, 0, 0.78)"),a.addColorStop(.82,"rgba(0, 110, 0, 0.28)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=a,i.beginPath(),i.ellipse(1024*.21,512*.56,112,92,-.08,0,Math.PI*2),i.fill(),i.restore(),i.save(),i.beginPath(),i.moveTo(1024*.615,512*.34),i.quadraticCurveTo(1024*.78,512*.225,1024*.955,512*.38),i.lineTo(1024*.915,512*.64),i.quadraticCurveTo(1024*.75,512*.715,1024*.605,512*.64),i.closePath(),i.clip();let l=i.createRadialGradient(1024*.76,512*.46,12,1024*.76,512*.46,1024*.2);l.addColorStop(0,"rgba(0, 0, 255, 1.0)"),l.addColorStop(.55,"rgba(0, 0, 235, 0.88)"),l.addColorStop(.88,"rgba(0, 0, 175, 0.58)"),l.addColorStop(1,"rgba(0, 0, 95, 0.24)"),i.fillStyle=l,i.fillRect(1024*.58,512*.2,1024*.4,512*.55),i.strokeStyle="rgba(0, 0, 255, 0.34)",i.lineWidth=6;for(let u=.64;u<=.92;u+=.032)i.beginPath(),i.moveTo(1024*u,512*.26),i.lineTo(1024*(u-.025),512*.68),i.stroke();i.restore(),i.globalCompositeOperation="source-over";let c=new en(n);return c.colorSpace=Dn,c.anisotropy=Math.max(1,s),c.needsUpdate=!0,c}function Kf(s,e){let t={uDrl:{value:.7},uLowBeam:{value:.4},uHighBeam:{value:0},uTurn:{value:0}};return s.customProgramCacheKey=()=>"astra-headlight-optics-v1",s.onBeforeCompile=n=>{n.uniforms.uLampMask={value:e},n.uniforms.uDrl=t.uDrl,n.uniforms.uLowBeam=t.uLowBeam,n.uniforms.uHighBeam=t.uHighBeam,n.uniforms.uTurn=t.uTurn,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += drlCol + lowCol + highCol + turnCol;`)},t}function $f(s,e){let o=new Float32Array(1479),a=new Float32Array(493*2),l=[];for(let v=0;v<=28;v++){let p=v/28,m=Math.pow(p,.88),E=J.lerp(2.255,1.66,m),y=.518+.03*Math.sin(p*Math.PI*.65)+.215*Math.pow(p,1.85),_=.618+.145*Math.sin(Math.pow(p,.72)*Math.PI*.58),b=1-.3*Math.pow(1-p,4.2),S=1-.86*Math.pow(p,3.8),x=.5*(_+y),M=.5*Math.max(.012,_-y)*b*S,C=[];for(let T=0;T<=16;T++){let w=T/16,D=x+(w*2-1)*M;C.push(Jn(s,E,D))}l.push(C)}let c=new P,u=new P,d=new P;for(let v=0;v<=28;v++){let p=v/28,m=Math.max(0,v-1),E=Math.min(28,v+1);for(let y=0;y<=16;y++){let _=y/16,b=Math.max(0,y-1),S=Math.min(16,y+1);c.subVectors(l[E][y],l[m][y]),u.subVectors(l[v][S],l[v][b]),s===1?d.crossVectors(c,u).normalize():d.crossVectors(u,c).normalize();let x=Math.sin(p*Math.PI),M=Math.sin(_*Math.PI),C=.006+.015*Math.pow(x*M,.65),T=l[v][y].clone().addScaledVector(d,C),w=v*17+y;o[w*3]=T.x,o[w*3+1]=T.y,o[w*3+2]=T.z,a[w*2]=p,a[w*2+1]=_}}let h=[];for(let v=0;v<28;v++)for(let p=0;p<16;p++){let m=v*17+p,E=(v+1)*17+p,y=v*17+(p+1),_=(v+1)*17+(p+1);s===1?h.push(m,E,_,m,_,y):h.push(m,_,E,m,y,_)}let f=new ct;f.setAttribute("position",new at(o,3)),f.setAttribute("uv",new at(a,2)),f.setIndex(h),f.computeVertexNormals();let g=new X(f,e);return g.castShadow=!0,g}function s_(s=8){let n=document.createElement("canvas");n.width=512,n.height=256;let i=n.getContext("2d");i.fillStyle="#050608",i.fillRect(0,0,512,256),i.strokeStyle="#252b36",i.lineWidth=3;let r=16,o=10;for(let l=-1;l<=Math.ceil(256/(o*1.5))+1;l++){let c=l*o*1.5,u=l%2===0?0:r;for(let d=-1;d<=Math.ceil(512/(r*2))+1;d++){let h=d*r*2+u;i.beginPath();for(let f=0;f<6;f++){let g=f/6*Math.PI*2+Math.PI/6,v=h+Math.cos(g)*(r*.92),p=c+Math.sin(g)*(o*.92);f===0?i.moveTo(v,p):i.lineTo(v,p)}i.closePath(),i.stroke()}}i.strokeStyle="#0b0e14",i.lineWidth=10,i.strokeRect(0,0,512,256);let a=new en(n);return a.colorSpace=Ft,a.anisotropy=Math.max(1,s),a.needsUpdate=!0,a}function r_(s=8){let n=document.createElement("canvas");n.width=512,n.height=256;let i=n.getContext("2d");i.fillStyle="#050608",i.fillRect(0,0,512,256),i.strokeStyle="#151920",i.lineWidth=2;for(let a=0;a<=512;a+=14)i.beginPath(),i.moveTo(a,0),i.lineTo(a,256),i.stroke();let r=5;for(let a=1;a<r;a++){let l=a/r*256,c=i.createLinearGradient(0,l-11,0,l+11);c.addColorStop(0,"#090b0f"),c.addColorStop(.35,"#222731"),c.addColorStop(.55,"#191d26"),c.addColorStop(1,"#050608"),i.fillStyle=c,i.fillRect(0,l-10,512,20)}i.strokeStyle="#141820",i.lineWidth=14,i.strokeRect(0,0,512,256);let o=new en(n);return o.colorSpace=Ft,o.anisotropy=Math.max(1,s),o.needsUpdate=!0,o}function o_(s=8){let n=document.createElement("canvas");n.width=256,n.height=256;let i=n.getContext("2d");i.fillStyle="#090b0f",i.fillRect(0,0,256,256),i.strokeStyle="#1c212b",i.lineWidth=6;for(let l=36;l<226;l+=28)i.beginPath(),i.moveTo(10,l),i.lineTo(256*.42,l),i.stroke();let r=i.createLinearGradient(256*.24,256*.2,256*.9,256*.84);r.addColorStop(0,"#a6b3c4"),r.addColorStop(.32,"#f2f6fc"),r.addColorStop(.58,"#c8d3e2"),r.addColorStop(.84,"#6d798b"),r.addColorStop(1,"#262d38"),i.fillStyle=r,i.beginPath(),i.moveTo(256*.26,256*.8),i.lineTo(256*.34,256*.34),i.quadraticCurveTo(256*.64,256*.14,256*.9,256*.22),i.lineTo(256*.84,256*.78),i.quadraticCurveTo(256*.56,256*.88,256*.26,256*.8),i.closePath(),i.fill();let o=i.createRadialGradient(256*.58,256*.5,6,256*.58,256*.5,56);o.addColorStop(0,"#ffffff"),o.addColorStop(.45,"#dfe7f2"),o.addColorStop(1,"rgba(130, 145, 165, 0)"),i.fillStyle=o,i.beginPath(),i.arc(256*.58,256*.5,56,0,Math.PI*2),i.fill(),i.strokeStyle="#06070a",i.lineWidth=14,i.strokeRect(0,0,256,256);let a=new en(n);return a.colorSpace=Ft,a.anisotropy=Math.max(1,s),a.needsUpdate=!0,a}function jf(s=8,e=!1){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;let o=r.getContext("2d");if(e){i.fillStyle="#343a46",i.fillRect(0,0,512,512),o.fillStyle="rgb(112, 112, 112)",o.fillRect(0,0,512,512);let u=6;for(let d=0;d<512;d+=u)for(let h=0;h<512;h+=u){let g=Math.floor(h/(u*4))%2===0?(h+d)/u:(h-d+512)/u,v=Math.sin(g*1.25),p=(Math.sin(h*12.9898+d*78.233)*43758.5453%1+1)%1,m=h/u%2===0&&d/u%2===0,E=Math.round(46+(m?18:6)+v*5.5+p*7);i.fillStyle=`rgb(${E}, ${E+3}, ${E+8})`,i.fillRect(h,d,u-1,u-1);let y=Math.round(92+(m?98:26)+v*28+p*24);o.fillStyle=`rgb(${y}, ${y}, ${y})`,o.fillRect(h,d,u-1,u-1)}for(let d=1;d<=3;d++){let h=d/4*512,f=i.createLinearGradient(0,h-11,0,h+11);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(.5,"rgba(10,12,16,0.58)"),f.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=f,i.fillRect(0,h-11,512,22),o.fillStyle="rgb(30, 30, 30)",o.fillRect(0,h-2,512,4)}}else{i.fillStyle="#0d0f14",i.fillRect(0,0,512,512),o.fillStyle="rgb(120, 120, 120)",o.fillRect(0,0,512,512);let u=8;for(let d=0;d<512;d+=u)for(let h=0;h<512;h+=u){let f=(Math.sin(h*19.31+d*47.17)*43758.5453%1+1)%1,g=(Math.sin(h*37.7+d*13.9)*24634.6345%1+1)%1,v=h+(f-.5)*3+u*.5,p=d+(g-.5)*3+u*.5,m=2.6+f*1.4,E=Math.round(11+f*8);i.fillStyle=`rgb(${E}, ${E+1}, ${E+3})`,i.beginPath(),i.arc(v,p,m,0,Math.PI*2),i.fill();let y=Math.round(135+f*68);o.fillStyle=`rgb(${y}, ${y}, ${y})`,o.beginPath(),o.arc(v,p,m*.88,0,Math.PI*2),o.fill()}i.strokeStyle="rgba(0, 0, 0, 0.65)",i.lineWidth=3,i.beginPath(),i.moveTo(16,0),i.lineTo(16,512),i.moveTo(496,0),i.lineTo(496,512),i.stroke(),i.fillStyle="rgba(155, 165, 182, 0.34)";for(let d=6;d<512;d+=14)i.fillRect(10,d,2,7),i.fillRect(500,d,2,7)}let a=e?4:5,l=new en(n);l.colorSpace=Ft,l.wrapS=Xn,l.wrapT=Xn,l.repeat.set(a,a),l.anisotropy=Math.max(1,s),l.needsUpdate=!0;let c=new en(r);return c.colorSpace=Dn,c.wrapS=Xn,c.wrapT=Xn,c.repeat.set(a,a),c.anisotropy=Math.max(1,s),c.needsUpdate=!0,{colorMap:l,bumpMap:c,dispose(){l.dispose(),c.dispose()}}}function a_(s=8){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");n.fillStyle="#242832",n.fillRect(0,0,256,256);for(let r=0;r<256;r+=4)n.fillStyle=r%8===0?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.12)",n.fillRect(0,r,256,2);for(let r=0;r<256;r+=4)n.fillStyle=r%8===0?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.10)",n.fillRect(r,0,2,256);for(let r=0;r<256;r+=6)for(let o=0;o<256;o+=6){let a=(Math.sin(o*39.346+r*11.135)*24634.6345%1+1)%1;n.fillStyle=a>.5?"rgba(210, 218, 232, 0.035)":"rgba(8, 10, 14, 0.06)",n.fillRect(o,r,3,3)}let i=new en(t);return i.colorSpace=Ft,i.wrapS=Xn,i.wrapT=Xn,i.repeat.set(6,6),i.anisotropy=Math.max(1,s),i.needsUpdate=!0,i}function l_(s){let n=yn-ni-.015,i=new Float32Array(627*3);for(let l=0;l<=56;l++){let c=l/56*2-1,u=c>=0?1:-1,d=Math.abs(c),h=J.lerp(Zt,n,Math.pow(d,1.55)),f=J.lerp(.165,.075,Math.pow(d,1.4));for(let g=0;g<=10;g++){let v=g/10,p;if(v>=.3){let E=(v-.3)/.7,y=J.lerp(0,f,E);p=Bt(u,h,y);let _=new P(p.x*.9,-.08,h<-1.9?-.95:-.15).normalize();p.addScaledVector(_,.0045)}else{let E=1-v/.3,y=Bt(u,h,0);p=new P(y.x*J.lerp(1,.64,E),J.lerp(y.y-.004,.174,E),J.lerp(y.z,Math.min(n,y.z+.18),E))}let m=l*11+g;i[m*3]=p.x,i[m*3+1]=p.y,i[m*3+2]=p.z}}let r=[];for(let l=0;l<56;l++)for(let c=0;c<10;c++){let u=l*11+c,d=(l+1)*11+c,h=l*11+(c+1),f=(l+1)*11+(c+1);r.push(u,h,f,u,f,d)}let o=new ct;o.setAttribute("position",new at(i,3)),o.setIndex(r),o.computeVertexNormals();let a=new X(o,s);return a.castShadow=!0,a.receiveShadow=!0,a}function c_(s,e,t){let n=new Pt,i=44,r=s*.648,o=.174,a=[],l=[];for(let v=0;v<=i;v++){let p=v/i*Math.PI,m=e-Math.cos(p)*(ni-.001),E=gc(m),y=Bt(s,m,E),_=new P(y.x-s*.003,Math.max(o,y.y),y.z),b=new P(r,Math.max(o,y.y),y.z);a.push(_),l.push(b)}let c=new Float32Array((i+1)*2*3),u=[];for(let v=0;v<=i;v++){let p=a[v],m=l[v];if(c[v*6]=p.x,c[v*6+1]=p.y,c[v*6+2]=p.z,c[v*6+3]=m.x,c[v*6+4]=m.y,c[v*6+5]=m.z,v<i){let E=v*2,y=v*2+1,_=(v+1)*2,b=(v+1)*2+1;u.push(E,_,b,E,b,y)}}let d=new ct;d.setAttribute("position",new at(c,3)),d.setIndex(u),d.computeVertexNormals(),n.add(new X(d,t));let h=[],f=new P(r,o,e);for(let v=0;v<i;v++){let p=l[v],m=l[v+1];h.push(f.x,f.y,f.z,p.x,p.y,p.z,m.x,m.y,m.z)}let g=new ct;return g.setAttribute("position",new dt(h,3)),g.computeVertexNormals(),n.add(new X(g,t)),n}function fh(s,e,t,n=.013,i=.042){let r=new un(e,!0,"catmullrom",.14),o=new tn(r,144,n,10,!0),a=new tn(r,144,i,12,!0),l=new X(o,t.coreMaterial);l.renderOrder=12;let c=new X(a,t.haloMaterial);c.renderOrder=13,s.add(l,c)}var da=-1.24,fa=.28,hr=.858;function u_(s,e,t,n,i){let r=new Pt,o=s.length,a=e.length,l=a*2-1,c=new Float32Array(o*l*3),u=new Float32Array(o*l*2);for(let x=0;x<o;x++){let M=s[x],C=gc(M);for(let T=0;T<l;T++){let w,D;T<a-1?(w=-1,D=e[T]):T===a-1?(w=1,D=1):(w=1,D=e[2*(a-1)-T]);let O=C>0&&D<pa?J.lerp(C,pa,D/pa):D,L=Bt(w,M,O),F=x*l+T;c[F*3]=L.x,c[F*3+1]=L.y,c[F*3+2]=L.z,u[F*2]=(M-Zt)/(Un-Zt),u[F*2+1]=O}}let d=[],h=[],f=[];for(let x=0;x<o-1;x++){let M=.5*(s[x]+s[x+1]);for(let C=0;C<l-1;C++){let T=C<a-1,w=T?e[C]:e[2*(a-1)-C],D=T?e[C+1]:e[2*(a-1)-(C+1)],O=.5*(w+D),L=M>Fi&&M<as&&O>dr&&O<fr,F=M>ls&&M<Bi&&O>dr&&O<fr,q=M>Zr&&M<mc&&O>_c,z=M<Yn&&O>Ri||M<jt&&O>Gi;if(L||F||q||z)continue;let re=x*l+C,Y=(x+1)*l+C,te=x*l+(C+1),V=(x+1)*l+(C+1);d.push(re,V,te,re,Y,V),M>da&&M<fa&&O>hr?f.push(re,V,te,re,Y,V):h.push(re,V,te,re,Y,V)}}let g=new at(c,3),v=new at(u,2),p=new ct;p.setAttribute("position",g),p.setAttribute("uv",v),p.setIndex(d),p.computeVertexNormals();let m=p.getAttribute("normal"),E=new ct;E.setAttribute("position",g),E.setAttribute("uv",v),E.setAttribute("normal",m),E.setIndex(h);let y=new ct;y.setAttribute("position",g),y.setAttribute("uv",v),y.setAttribute("normal",m),y.setIndex(f);let _=new X(E,t);_.castShadow=!0,_.receiveShadow=!0,r.add(_);let b=new X(y,n);b.castShadow=!0,b.receiveShadow=!0,r.add(b);let S=new X(p,i);return S.renderOrder=3,r.add(S),{group:r,roofCrownMesh:b}}function h_(s,e,t,n,i,r){let o=[],a=(c,u,d,h)=>{o.push(c.x,c.y,c.z,u.x,u.y,u.z,d.x,d.y,d.z,c.x,c.y,c.z,d.x,d.y,d.z,h.x,h.y,h.z)};for(let c=0;c<t;c++){let u=s[c][0],d=s[c+1][0],h=e[c][0],f=e[c+1][0];i===1?a(u,d,f,h):a(u,h,f,d)}for(let c=0;c<n;c++){let u=s[0][c],d=s[0][c+1],h=e[0][c],f=e[0][c+1];i===1?a(u,h,f,d):a(u,d,f,h)}for(let c=0;c<n;c++){let u=s[t][c],d=s[t][c+1],h=e[t][c],f=e[t][c+1];i===1?a(u,d,f,h):a(u,h,f,d)}for(let c=0;c<t;c++){let u=s[c][n],d=s[c+1][n],h=e[c][n],f=e[c+1][n];i===1?a(u,h,f,d):a(u,d,f,h)}let l=new ct;return l.setAttribute("position",new dt(o,3)),l.computeVertexNormals(),new X(l,r)}function Ec(s,e,t,n,i,r,o,a){let l=new Pt,c=Bt(e,n,.28);l.position.set(c.x,c.y,n);let u=Kr(o,a),d=24,h=26,f=.036,g=[],v=[];for(let fe=0;fe<=d;fe++){let W=J.lerp(t,n,fe/d),ae=[],Te=[];for(let Re=0;Re<=h;Re++){let ve=J.lerp(dr,fr,Re/h),pt=Bt(e,W,ve).clone().sub(l.position);ae.push(pt),Te.push(new P(pt.x-e*f,pt.y,pt.z))}g.push(ae),v.push(Te)}let p=new Float32Array((d+1)*(h+1)*3),m=new Float32Array((d+1)*(h+1)*2),E=new Float32Array((d+1)*(h+1)*2);for(let fe=0;fe<=d;fe++){let W=J.lerp(t,n,fe/d);for(let ae=0;ae<=h;ae++){let Te=J.lerp(dr,fr,ae/h),Re=fe*(h+1)+ae,ve=g[fe][ae];p[Re*3]=ve.x,p[Re*3+1]=ve.y,p[Re*3+2]=ve.z,m[Re*2]=(W-Zt)/(Un-Zt),m[Re*2+1]=Te,E[Re*2]=fe/d,E[Re*2+1]=ae/h}}let y=[],_=[],b=0;for(let fe=0;fe<h;fe++)J.lerp(dr,fr,(fe+.5)/h)<.515&&(b=fe+1);for(let fe=0;fe<d;fe++)for(let W=0;W<h;W++){let ae=fe*(h+1)+W,Te=(fe+1)*(h+1)+W,Re=fe*(h+1)+(W+1),ve=(fe+1)*(h+1)+(W+1);e===1?y.push(ae,Re,ve,ae,ve,Te):y.push(ae,ve,Re,ae,Te,ve),W<b&&(e===1?_.push(ae,ve,Re,ae,Te,ve):_.push(ae,Re,ve,ae,ve,Te))}let S=new ct;S.setAttribute("position",new at(p,3)),S.setAttribute("uv",new at(m,2)),S.setIndex(y),S.computeVertexNormals();let x=new X(S,r.body);x.castShadow=!0,x.receiveShadow=!0,l.add(x);let M=new X(S,r.glass);M.renderOrder=3,l.add(M);let C=new ct;C.setAttribute("position",new at(p,3)),C.setAttribute("uv",new at(E,2)),C.setIndex(y),C.computeVertexNormals();let T=new X(C,u.panelAuraMaterial);T.position.x=e*.005,T.renderOrder=11,l.add(T);let w=new Float32Array((d+1)*(h+1)*3);for(let fe=0;fe<=d;fe++)for(let W=0;W<=h;W++){let ae=fe*(h+1)+W,Te=v[fe][W];w[ae*3]=Te.x,w[ae*3+1]=Te.y,w[ae*3+2]=Te.z}let D=new ct;D.setAttribute("position",new at(w,3)),D.setAttribute("uv",new at(E,2)),D.setIndex(_),D.computeVertexNormals(),l.add(new X(D,r.interior)),l.add(h_(g,v,d,b,e,r.paint));let O=n-t,L=Bt(e,.5*(t+n),.3).sub(l.position),F=new X(new Wt(.024,O*.48,6,12),r.seatAccent);F.rotation.x=Math.PI/2,F.position.set(L.x-e*.064,L.y-.02,L.z),l.add(F);let q=new X(new Wt(.007,O*.52,4,8),r.brushedSilver);q.rotation.x=Math.PI/2,q.position.set(L.x-e*.058,L.y+.075,L.z),l.add(q);let z=new X(new Rt(.004,.0045,O*.48),r.ambientLed);z.position.set(L.x-e*.062,L.y+.063,L.z),l.add(z);let re=Bt(e,t+.17,.42).sub(l.position),Y=new X(new Wt(.014,.115,6,12),r.paint);Y.rotation.x=Math.PI/2,Y.position.set(re.x+e*.015,re.y,re.z),l.add(Y);let te=new X(new Wt(.0045,.102,4,8),r.chrome);if(te.rotation.x=Math.PI/2,te.position.set(re.x+e*.025,re.y+.006,re.z),l.add(te),i){let fe=Bt(e,n-.13,.515).sub(l.position),W=new X(new qt(.015,.022,.085,14),r.trim);W.rotation.z=-e*1.15,W.position.set(fe.x+e*.042,fe.y+.02,fe.z),l.add(W);let ae=new X(new Ks(.068,24,16),r.paint);ae.scale.set(1.42,.72,.7),ae.position.set(fe.x+e*.118,fe.y+.044,fe.z-.018),l.add(ae)}let V=[],ge=e*.015;for(let fe=0;fe<=8;fe++){let W=g[Math.round(fe/8*d)][0];V.push(new P(W.x+ge,W.y,W.z))}for(let fe=1;fe<=8;fe++){let W=g[d][Math.round(fe/8*h)];V.push(new P(W.x+ge,W.y,W.z))}for(let fe=1;fe<=8;fe++){let W=g[Math.round((8-fe)/8*d)][h];V.push(new P(W.x+ge,W.y,W.z))}for(let fe=1;fe<8;fe++){let W=g[0][Math.round((8-fe)/8*h)];V.push(new P(W.x+ge,W.y,W.z))}return fh(l,V,u,.013,.042),{id:s,pivot:l,axis:"y",closedAngle:0,openAngle:e===1?-1.04:1.04,currentProgress:0,glow:u,baseLightIntensity:4.2}}function d_(s,e,t,n){let i=new Pt;i.position.set(0,Cs(Zr),Zr);let r=Kr(t,n),o=32,a=24,l=[];for(let _=0;_<=o;_++){let b=_/o*2-1,S=b>=0?1:-1,x=J.lerp(1,_c,Math.abs(b)),M=[];for(let C=0;C<=a;C++){let T=J.lerp(Zr,mc,C/a),w=Bt(S,T,x);M.push(w.clone().sub(i.position))}l.push(M)}let c=new Float32Array((o+1)*(a+1)*3),u=new Float32Array((o+1)*(a+1)*3),d=new Float32Array((o+1)*(a+1)*2);for(let _=0;_<=o;_++)for(let b=0;b<=a;b++){let S=_*(a+1)+b,x=l[_][b];c[S*3]=x.x,c[S*3+1]=x.y,c[S*3+2]=x.z,u[S*3]=x.x,u[S*3+1]=x.y-.025,u[S*3+2]=x.z,d[S*2]=_/o,d[S*2+1]=b/a}let h=[],f=[];for(let _=0;_<o;_++)for(let b=0;b<a;b++){let S=_*(a+1)+b,x=(_+1)*(a+1)+b,M=_*(a+1)+(b+1),C=(_+1)*(a+1)+(b+1);h.push(S,M,C,S,C,x),f.push(S,C,M,S,x,C)}let g=new ct;g.setAttribute("position",new at(c,3)),g.setAttribute("uv",new at(d,2)),g.setIndex(h),g.computeVertexNormals();let v=new X(g,s);v.castShadow=!0,v.receiveShadow=!0,i.add(v);let p=new X(g,r.panelAuraMaterial);p.position.y=.006,p.renderOrder=11,i.add(p);let m=new ct;m.setAttribute("position",new at(u,3)),m.setIndex(f),m.computeVertexNormals(),i.add(new X(m,e));let E=[],y=.012;for(let _=0;_<=10;_++){let b=l[Math.round(_/10*o)][0];E.push(new P(b.x,b.y+y,b.z))}for(let _=1;_<=8;_++){let b=l[o][Math.round(_/8*a)];E.push(new P(b.x,b.y+y,b.z))}for(let _=1;_<=10;_++){let b=l[Math.round((10-_)/10*o)][a];E.push(new P(b.x,b.y+y,b.z))}for(let _=1;_<8;_++){let b=l[0][Math.round((8-_)/8*a)];E.push(new P(b.x,b.y+y,b.z))}return fh(i,E,r,.014,.044),{id:"motorkap",pivot:i,axis:"x",closedAngle:0,openAngle:-.82,currentProgress:0,glow:r,baseLightIntensity:4.2}}function f_(s,e,t){let n=Cs(Yn),i=new Pt;i.position.set(0,n,Yn);let r=Kr(e,t),o=[];for(let Z=0;Z<=14;Z++){let B=Z/14*(Math.PI*.5);o.push(Zt+(jt-Zt)*(1-Math.cos(B)))}for(let Z=1;Z<=12;Z++)o.push(J.lerp(jt,Yn,Z/12));let a=[];for(let Z=0;Z<=14;Z++)a.push(J.lerp(Gi,Ri,Z/14));for(let Z=1;Z<=12;Z++)a.push(J.lerp(Ri,1,Z/12));let l=o.length,c=a.length,u=c*2-1,d=new Float32Array(l*u*3),h=new Float32Array(l*u*3),f=new Float32Array(l*u*2),g=Bt(1,Zt,Gi).y,v=Math.max(.1,n-g),p=Jr(jt)*.98;for(let Z=0;Z<l;Z++){let B=o[Z];for(let G=0;G<u;G++){let ee,xe;G<c-1?(ee=-1,xe=a[G]):G===c-1?(ee=1,xe=1):(ee=1,xe=a[2*(c-1)-G]);let me=Bt(ee,B,xe),De=me.clone().sub(i.position),ze=Z*u+G;d[ze*3]=De.x,d[ze*3+1]=De.y,d[ze*3+2]=De.z,h[ze*3]=De.x*.96,h[ze*3+1]=De.y,h[ze*3+2]=De.z+.036;let We=J.clamp(.5-me.x/(2*p),0,1),N=J.clamp((me.y-g)/v,0,1);f[ze*2]=We,f[ze*2+1]=N}}let m=[],E=[];for(let Z=0;Z<l-1;Z++){let B=.5*(o[Z]+o[Z+1]);for(let G=0;G<u-1;G++){let ee=G<c-1,xe=ee?a[G]:a[2*(c-1)-G],me=ee?a[G+1]:a[2*(c-1)-(G+1)],De=.5*(xe+me);if(!(B<Yn&&De>Ri||B<jt&&De>Gi))continue;let We=Z*u+G,N=(Z+1)*u+G,st=Z*u+(G+1),Je=(Z+1)*u+(G+1);m.push(We,Je,st,We,N,Je),B<jt&&De<.72&&E.push(We,st,Je,We,Je,N)}}let y=new ct;y.setAttribute("position",new at(d,3)),y.setAttribute("uv",new at(f,2)),y.setIndex(m),y.computeVertexNormals();let _=new X(y,s.tailgateOuter);_.castShadow=!0,_.receiveShadow=!0,i.add(_);let b=new X(y,s.tailgateGlass);b.renderOrder=3,i.add(b),i.add(Jf(1,i.position,s.innerTaillight)),i.add(Jf(-1,i.position,s.innerTaillight));let S=new X(y,r.panelAuraMaterial);S.position.z=-.008,S.renderOrder=11,i.add(S);let x=new ct;x.setAttribute("position",new at(h,3)),x.setIndex(E),x.computeVertexNormals(),i.add(new X(x,s.interior));let M=.772,C=ki(1,0,M,jt),T=ki(1,0,M+.055,jt),w=ki(1,0,M-.055,jt),D=new P().subVectors(T,w).normalize(),O=new P(0,D.z,-D.y).normalize(),L=new P(-1,0,0),F=new P().crossVectors(O,L).normalize(),q=new Gt().makeBasis(L,F,O),z=Qf(.052,s.chrome,s.trim,.024);z.quaternion.setFromRotationMatrix(q);let re=C.clone().addScaledVector(O,.011);z.position.copy(re).sub(i.position),i.add(z);let Y=.875,te=ki(1,0,Y,jt),V=[];for(let Z=-6;Z<=6;Z++){let B=Z/6,G=B>=0?1:-1,ee=ki(G,Math.abs(B)*.185,Y,jt);ee.z-=.015,ee.y+=.005,V.push(ee.sub(i.position))}let ge=new X(new tn(new un(V),20,.0075,8,!1),s.trim);i.add(ge);let fe=new X(new qt(.014,.016,.022,16),s.trim);fe.rotation.x=Math.PI/2-.35;let W=te.clone().sub(i.position);fe.position.set(0,W.y+.004,W.z-.013),i.add(fe);let ae=.585,Te=ki(1,0,ae,jt),Re=ki(1,0,ae+.052,jt),ve=ki(1,0,ae-.052,jt),Ve=ki(1,.255,ae,jt),pt=J.clamp(Ve.z-Te.z,.008,.03),_e=Math.min(Te.z,Re.z,ve.z)-.005,Ie=ep(.506,.104,pt,s.trim,s.plateFace,.068);Ie.rotation.y=Math.PI,Ie.rotation.x=0,Ie.position.set(0,ae-i.position.y,_e-i.position.z),i.add(Ie);let Ge=[],Q=(Z,B,G)=>{let ee=Bt(Z,B,G).sub(i.position);ee.z-=.015,ee.x+=Z*.008,Ge.push(ee)};for(let Z=0;Z<=8;Z++){let B=Z/8*2-1,G=B>=0?-1:1,ee=J.lerp(1,Ri,Math.abs(B));Q(G,Yn,ee)}for(let Z=1;Z<=5;Z++)Q(-1,J.lerp(Yn,jt,Z/5),Ri);for(let Z=1;Z<=4;Z++)Q(-1,jt,J.lerp(Ri,Gi,Z/4));for(let Z=1;Z<=8;Z++){let B=Z/8*Math.PI,G=B<=Math.PI*.5?-1:1,ee=jt+(Zt-jt)*Math.sin(B);Q(G,ee,Gi)}for(let Z=1;Z<=4;Z++)Q(1,jt,J.lerp(Gi,Ri,Z/4));for(let Z=1;Z<5;Z++)Q(1,J.lerp(jt,Yn,Z/5),Ri);return fh(i,Ge,r,.014,.044),{id:"achterbak",pivot:i,axis:"x",closedAngle:0,openAngle:1.32,currentProgress:0,glow:r,baseLightIntensity:4.5}}function p_(s,e){let t=new Pt;t.name="AstraCabinInterior",s.add(t);let n=new X(new Rt(1.42,.04,1.94),e.carpet);n.position.set(0,.22,-.02),t.add(n);let i=(B,G,ee,xe,me,De)=>{let ze=Jn(B,G,ee),We=Jn(B,xe,me),N=new P(B*Math.max(.2,Math.abs(ze.x)-.065),ee,G),st=new P(B*Math.max(.2,Math.abs(We.x)-.065),Math.min(me,Cs(xe)-.075),xe),Je=new P().subVectors(st,N),mt=Je.length();if(mt<.05)return;let Me=new X(new Rt(.045,mt,De),e.dashDark);Me.position.copy(N).addScaledVector(Je,.5),Me.quaternion.setFromUnitVectors(new P(0,1,0),Je.clone().normalize()),t.add(Me)};for(let B of[1,-1]){let G=new X(new Rt(.07,.09,1.88),e.dashDark);G.position.set(B*.7,.255,-.02),t.add(G);let ee=new X(new Rt(.06,.52,.42),e.dashDark);ee.position.set(B*.63,.48,.78),t.add(ee),i(B,-.04,.27,-.04,1.24,.095),i(B,-.94,.28,-.92,1.24,.105),i(B,-1.9,.78,-1.82,1.21,.11)}let r=new X(new Rt(1.32,.52,.08),e.dashDark);r.position.set(0,.47,.96),t.add(r);let o=new X(new Rt(1.4,.3,.08),e.carpet);o.position.set(0,.36,-.96),t.add(o);let a=24,l=10,c=new Float32Array((a+1)*(l+1)*3);for(let B=0;B<=l;B++){let G=B/l,ee=J.lerp(.56,.96,G),xe=Jr(ee)*.74,me=J.lerp(.775,.802,G);for(let De=0;De<=a;De++){let ze=De/a*2-1,We=ze*xe,N=ee-.048*(1-G)*(1-ze*ze),st=me-.022*ze*ze+.008*Math.sin(G*Math.PI),Je=B*(a+1)+De;c[Je*3]=We,c[Je*3+1]=st,c[Je*3+2]=N}}let u=[];for(let B=0;B<l;B++)for(let G=0;G<a;G++){let ee=B*(a+1)+G,xe=(B+1)*(a+1)+G,me=B*(a+1)+(G+1),De=(B+1)*(a+1)+(G+1);u.push(ee,me,De,ee,De,xe)}let d=new ct;d.setAttribute("position",new at(c,3)),d.setIndex(u),d.computeVertexNormals();let h=new X(d,e.dashDark);t.add(h);let f=new X(new Rt(1.32,.24,.3),e.dashDark);f.position.set(0,.64,.74),t.add(f);let g=new X(new Wt(.064,1.16,10,18),e.dashDark);g.rotation.z=Math.PI/2,g.position.set(0,.73,.59),t.add(g);let v=16,p=14,m=new Float32Array((v+1)*(p+1)*3);for(let B=0;B<=p;B++){let G=J.lerp(-1.9,.21,B/p);for(let ee=0;ee<=v;ee++){let xe=ee/v*2-1,me=xe>=0?1:-1,De=J.lerp(1,.84,Math.abs(xe)),ze=Bt(me,G,De),We=B*(v+1)+ee;m[We*3]=ze.x*.94,m[We*3+1]=ze.y-.028,m[We*3+2]=ze.z}}let E=[];for(let B=0;B<p;B++)for(let G=0;G<v;G++){let ee=B*(v+1)+G,xe=(B+1)*(v+1)+G,me=B*(v+1)+(G+1),De=(B+1)*(v+1)+(G+1);E.push(ee,De,me,ee,xe,De)}let y=new ct;y.setAttribute("position",new at(m,3)),y.setIndex(E),y.computeVertexNormals();let _=new X(y,e.headliner);t.add(_);let b=new X(new Wt(.11,1.56,8,16),e.dashDark);b.rotation.x=Math.PI/2,b.position.set(0,.33,.04),t.add(b);let S=new X(new Wt(.085,.32,8,14),e.leatherDark);S.rotation.x=Math.PI/2,S.scale.set(1.25,.65,1),S.position.set(0,.54,-.04),t.add(S);for(let B of[.28,.39]){let G=new X(new qt(.042,.046,.095,20,1,!0),e.dashDark);G.rotation.x=Math.PI/2,G.position.set(B,.805,.61),t.add(G);let ee=new X(new yi(.038,.0045,8,24),e.chrome);ee.position.set(B,.805,.565),t.add(ee)}let x=new X(new Rt(.28,.38,.14),e.dashDark);x.rotation.x=-.34,x.position.set(0,.6,.54),t.add(x);let M=new X(new bn(.19,.105),e.screenMat);M.rotation.y=Math.PI,M.rotation.x=.34,M.position.set(0,.7,.495),t.add(M);for(let B of[1,-1]){let G=new X(new Wt(.009,.33,4,8),e.brushedSilver);G.rotation.x=-.34,G.rotation.z=B*.08,G.position.set(B*.145,.6,.515),t.add(G)}for(let B of[-.07,0,.07]){let G=new X(new qt(.018,.02,.02,16),e.brushedSilver);G.rotation.x=Math.PI/2-.34,G.position.set(B,.525,.5),t.add(G)}let C=new X(new Ho(.048,.11,14),e.leatherDark);C.position.set(0,.44,.34),t.add(C);let T=new X(new Ks(.028,16,12),e.brushedSilver);T.position.set(0,.515,.33),t.add(T);let w=new Pt;w.position.set(.34,.78,.43),w.rotation.x=.36,t.add(w),w.add(new X(new yi(.148,.017,12,36),e.leatherDark));let D=new X(new qt(.052,.055,.036,20),e.dashDark);D.rotation.x=Math.PI/2,w.add(D);let O=new X(new yi(.022,.004,8,20),e.chrome);O.position.z=-.02,w.add(O);for(let B of[0,Math.PI,-Math.PI/2]){let G=new X(new Wt(.012,.095,4,8),B<0?e.brushedSilver:e.dashDark);G.rotation.z=B+Math.PI/2,G.position.set(Math.cos(B)*.075,Math.sin(B)*.075,0),w.add(G)}let L=new X(new qt(.026,.032,.24,14),e.dashDark);L.rotation.x=Math.PI/2+.32,L.position.set(.34,.74,.55),t.add(L);let F=new X(new qt(.008,.008,.08,8),e.dashDark);F.position.set(0,1.2,.34),t.add(F);let q=new X(new Wt(.025,.135,6,12),e.dashDark);q.rotation.z=Math.PI/2,q.position.set(0,1.155,.34),t.add(q);for(let B of[.35,-.35]){let G=new Pt;G.position.set(B,.33,.04),t.add(G);let ee=new X(new Rt(.41,.095,.43),e.leatherDark);ee.position.set(0,.045,.06),G.add(ee);for(let N=0;N<4;N++){let st=-.075+N*.095,Je=new X(new Wt(.036,.255,8,14),e.seatInsert);Je.rotation.z=Math.PI/2,Je.scale.set(1,.62,1.24),Je.position.set(0,.088+(N===3?.008:0),st),G.add(Je)}let xe=new X(new Wt(.042,.31,8,14),e.leatherDark);xe.rotation.z=Math.PI/2,xe.position.set(0,.072,.268),G.add(xe);for(let N of[1,-1]){let st=new X(new Wt(.052,.37,8,14),e.leatherDark);st.rotation.x=Math.PI/2,st.scale.set(.95,1,1.05),st.position.set(N*.195,.092,.065),G.add(st)}let me=new Pt;me.position.set(0,.1,-.14),me.rotation.x=-.22,G.add(me);let De=new X(new Rt(.36,.5,.092),e.leatherDark);De.position.set(0,.25,-.006),me.add(De);for(let N=0;N<5;N++){let st=.075+N*.088,Je=N===4?.24:.255,mt=N===1?.008:0,Me=new X(new Wt(.035,Je,8,14),e.seatInsert);Me.rotation.z=Math.PI/2,Me.scale.set(1,1.18,.62),Me.position.set(0,st,.036+mt),me.add(Me)}let ze=new X(new Wt(.046,.28,8,14),e.leatherDark);ze.rotation.z=Math.PI/2,ze.scale.set(1,.92,.92),ze.position.set(0,.49,.004),me.add(ze);for(let N of[1,-1]){let st=new X(new Wt(.054,.41,8,14),e.leatherDark);st.rotation.z=-N*.04,st.position.set(N*.185,.255,.024),me.add(st)}for(let N of[-.055,.055]){let st=new X(new qt(.006,.006,.085,10),e.brushedSilver);st.position.set(N,.535,0),me.add(st)}let We=new X(new Wt(.058,.115,10,16),e.leatherDark);We.rotation.z=Math.PI/2,We.scale.set(1,1,.78),We.position.set(0,.618,.014),me.add(We)}let z=new X(new Wt(.105,1.04,8,16),e.leatherDark);z.rotation.z=Math.PI/2,z.scale.set(1,.76,1.42),z.position.set(0,.382,-.68),t.add(z);let re=new X(new Rt(1.18,.46,.115),e.leatherDark);re.rotation.x=-.24,re.position.set(0,.65,-.955),t.add(re);let Y=[{cx:.385,ribLen:.25},{cx:0,ribLen:.22},{cx:-.385,ribLen:.25}],te=Math.cos(-.24),V=Math.sin(-.24);for(let B of Y){for(let G=0;G<3;G++){let ee=-.78+G*.095,xe=new X(new Wt(.034,B.ribLen,8,12),e.seatInsert);xe.rotation.z=Math.PI/2,xe.scale.set(1,.56,1.25),xe.position.set(B.cx,.456,ee),t.add(xe)}for(let G=0;G<4;G++){let ee=-.135+G*.092,xe=.048,me=new X(new Wt(.032,B.ribLen,8,12),e.seatInsert);me.rotation.z=Math.PI/2,me.rotation.x=-.24,me.scale.set(1,1.12,.56),me.position.set(B.cx,.65+ee*te-xe*V,-.955+ee*V+xe*te),t.add(me)}}for(let B of[1,-1]){let G=new X(new Wt(.052,.36,8,12),e.leatherDark);G.rotation.x=-.24,G.position.set(B*.555,.655,-.92),t.add(G)}for(let B of[-.38,0,.38]){for(let ee of[-.045,.045]){let xe=new X(new qt(.0055,.0055,.07,8),e.brushedSilver);xe.rotation.x=-.22,xe.position.set(B+ee,.89,-1.015),t.add(xe)}let G=new X(new Wt(.048,B===0?.085:.11,8,14),e.leatherDark);G.rotation.z=Math.PI/2,G.scale.set(1,1,.74),G.position.set(B,B===0?.935:.962,-1.03),t.add(G)}let ge=16,fe=[],W=[];for(let B=0;B<=ge;B++){let G=J.lerp(-.95,-2.02,B/ge),ee=Math.min(.61,Jn(1,G,.48).x-.09);if(fe.push(-ee,.495,G,ee,.495,G),B<ge){let xe=B*2;W.push(xe,xe+1,xe+3,xe,xe+3,xe+2)}}let ae=new ct;ae.setAttribute("position",new dt(fe,3)),ae.setIndex(W),ae.computeVertexNormals();let Te=e.carpet.clone();Te.side=xt,t.add(new X(ae,Te));let Re=new X(new Rt(1.12,.25,.06),e.dashDark);Re.position.set(0,.375,-2.01),t.add(Re);let ve=new X(new qt(.03,.03,1.16,14),e.dashDark);ve.rotation.z=Math.PI/2,ve.position.set(0,.75,-1.12),t.add(ve);let Ve=new X(new Rt(1.02,.016,.07),e.brushedSilver);Ve.position.set(0,.506,-1.98),t.add(Ve);let pt=e.dashDark.clone();pt.side=xt;for(let B of[1,-1]){let ee=[],xe=[];for(let We=0;We<=16;We++){let N=J.lerp(-.94,-2.01,We/16),st=Math.min(.605,Jn(1,N,.48).x-.09),Je=Math.min(.615,Jn(1,N,.72).x-.085),mt=Math.min(.6,Jn(1,N,.85).x-.1),Me=Math.max(mt+.02,Jn(1,N,.87).x-.055);if(ee.push(B*st,.47,N,B*Je,.72,N,B*mt,.85,N,B*Me,.87,N),We<16)for(let wt=0;wt<3;wt++){let $e=We*4+wt,it=$e+1,I=(We+1)*4+wt,R=I+1;B===1?xe.push($e,it,R,$e,R,I):xe.push($e,R,it,$e,I,R)}}let me=new ct;me.setAttribute("position",new dt(ee,3)),me.setIndex(xe),me.computeVertexNormals(),t.add(new X(me,pt));let De=new X(new qt(.26,.26,.12,24,1,!1,0,Math.PI),e.carpet);De.rotation.z=Math.PI/2,De.position.set(B*.54,.48,yn),t.add(De);let ze=new X(new Rt(.12,.48,.18),e.leatherDark);ze.rotation.x=-.22,ze.position.set(B*.61,.65,-.94),t.add(ze)}let _e=new Rt(.015,.006,.008),Ie=new Rt(.24,.007,.014),Ge=(B,G,ee,xe)=>{let me=new X(Ie,e.dashDark);me.position.set(B,G,ee),t.add(me);for(let ze=-2;ze<=2;ze++){let We=new X(_e,e.ambientLed);We.position.set(B+ze*.046,G-.004,ee),t.add(We)}let De=new X(new bn(.46,.48),e.footwellWash);De.rotation.x=-Math.PI/2,De.position.set(B,.244,xe),De.renderOrder=2,t.add(De)};Ge(.35,.505,.69,.62),Ge(-.35,.505,.69,.62),Ge(.35,.325,-.18,-.34),Ge(-.35,.325,-.18,-.34);let Q=new X(new yi(.088,.0045,8,28),e.ambientLed);Q.rotation.x=Math.PI/2,Q.scale.set(1.05,1.38,1),Q.position.set(0,.402,.33),t.add(Q);for(let B of[1,-1]){let G=new X(new Wt(.0036,.31,4,8),e.ambientLed);G.rotation.x=-.34,G.rotation.z=B*.08,G.position.set(B*.132,.6,.506),t.add(G)}let Z=new X(new Rt(1.12,.005,.006),e.ambientLed);Z.position.set(0,.684,.574),t.add(Z);for(let B of[.28,.39]){let G=new X(new yi(.031,.0028,6,22),e.ambientLed);G.position.set(B,.805,.57),t.add(G)}return{headlinerMesh:_,steeringWheel:w}}function m_(s,e){let t=new Pt,n=ti,i=.238,r=s?1:-1,o=[new be(n*.72,-i*.43),new be(n*.85,-i*.49),new be(n*.94,-i*.46),new be(n*.99,-i*.34),new be(n,-i*.18),new be(n,i*.18),new be(n*.99,i*.34),new be(n*.94,i*.46),new be(n*.85,i*.49),new be(n*.72,i*.43),new be(n*.72,-i*.43)],a=new zo(o,64);a.rotateZ(Math.PI/2);let l=new X(a,e.tire);l.castShadow=!0,l.receiveShadow=!0,t.add(l);let c=new qt(n*.72,n*.72,i*.82,48,1,!0);c.rotateZ(Math.PI/2),t.add(new X(c,e.darkAlloy));let u=new yi(n*.715,.015,16,56);u.rotateY(Math.PI/2);let d=new X(u,e.silverAlloy);d.position.x=r*(i*.425),t.add(d);let h=new qt(.056,.068,.044,32);h.rotateZ(Math.PI/2);let f=new X(h,e.silverAlloy);f.position.x=r*(i*.36),t.add(f);let g=new yi(.028,.004,10,24);g.rotateY(Math.PI/2);let v=new X(g,e.darkAlloy);v.position.x=r*(i*.39),t.add(v);let p=new ui;p.moveTo(-.012,.042),p.lineTo(.012,.042),p.lineTo(.018,n*.705),p.lineTo(-.018,n*.705),p.closePath();let m=new ss(p,{depth:.018,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:3});m.rotateY(Math.PI/2),m.translate(-.009,0,0);for(let C=0;C<10;C++){let T=C/10*Math.PI*2,w=new Pt;w.position.x=r*(i*.38),w.rotation.x=T;let D=new X(m,e.silverAlloy);D.rotation.z=-r*.08,w.add(D),t.add(w)}let E=new qt(.185,.185,.016,36);E.rotateZ(Math.PI/2);let y=new X(E,e.brakeDisc);y.position.x=r*(i*.14),t.add(y);let _=new qt(.195,.195,.014,32);_.rotateZ(Math.PI/2);let b=new X(_,e.darkAlloy);b.position.x=r*(i*.03),t.add(b);let S=new qt(.072,.078,.16,20);S.rotateZ(Math.PI/2);let x=new X(S,e.darkAlloy);x.position.x=-r*.065,t.add(x);let M=new X(new Wt(.028,.062,6,12),e.caliper);return M.position.set(r*(i*.16),.04,-.14),t.add(M),t}function g_(s){let e=new ui,t=64,n=o=>{let a=Jr(o)*.68,l=0;for(let c of[On,yn]){let u=Math.abs(o-c),d=ni+.04;if(u<d){let h=J.smoothstep(d-u,0,.09);l=Math.max(l,h)}}return J.lerp(a,Math.min(a,.565),l)};for(let o=0;o<=t;o++){let a=J.lerp(-2.27,2.15,o/t),l=n(a);o===0?e.moveTo(l,a):e.lineTo(l,a)}for(let o=t;o>=0;o--){let a=J.lerp(-2.27,2.15,o/t),l=-n(a);e.lineTo(l,a)}e.closePath();let i=new Wo(e);i.rotateX(Math.PI/2);let r=new X(i,s);return r.position.y=.175,r}function x_(s,e,t,n,i=48){let r=e.map(([c,u,d])=>{let h=Bt(s,c,u),f=new P(h.x*1.15,u>.72?.55:.05,Math.abs(c)>1.85?Math.sign(c)*.85:0).normalize();return h.addScaledVector(f,d)}),o=new un(r),a=new tn(o,i,t,12,!1),l=new X(a,n);return l.castShadow=!0,l}function ip(s=8,e="MAXIMUS",t="#0d1016"){let n=new Pt,i=new Pt;n.add(i);let r=oh(s,t),o=Wf(s,t),a=Xf(!1,s),l=Xf(!0,s),c=qf(!1,s),u=qf(!0,s),d=n_(s),h=i_(s),f=s_(s),g=r_(s),v=o_(s),p=jf(s,!1),m=jf(s,!0),E=a_(s),y=new nn({color:16777215,map:r.colorMap,roughnessMap:r.roughnessMap,metalnessMap:r.metalnessMap,alphaMap:r.opaqueAlphaMap,alphaTest:.5,roughness:1,metalness:1,clearcoat:.6,clearcoatRoughness:.11,envMapIntensity:.35,side:xt}),_=y.clone(),b=new nn({color:725532,alphaMap:r.glassAlphaMap,transparent:!0,opacity:.33,depthWrite:!1,roughness:.05,metalness:.08,clearcoat:.85,clearcoatRoughness:.05,envMapIntensity:1.15,side:xt}),S=new nn({color:16777215,map:o.colorMap,roughnessMap:o.roughnessMap,metalnessMap:o.metalnessMap,alphaMap:o.opaqueAlphaMap,alphaTest:.5,roughness:1,metalness:1,clearcoat:.6,clearcoatRoughness:.11,envMapIntensity:.35,side:xt}),x=new nn({color:725532,alphaMap:o.glassAlphaMap,transparent:!0,opacity:.36,depthWrite:!1,roughness:.05,metalness:.08,clearcoat:.85,clearcoatRoughness:.05,envMapIntensity:1.15,side:xt}),M=()=>new nn({color:16777215,map:a,emissive:new Ne(0),emissiveIntensity:1,roughness:.045,metalness:.14,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:2.1}),C=M(),T=M(),w=uh(C,c),D=uh(T,c),O=new nn({color:16777215,map:l,emissive:new Ne(0),emissiveIntensity:1,roughness:.045,metalness:.14,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:2.1}),L=uh(O,u),F=()=>new nn({color:16777215,map:d,emissive:new Ne(0),emissiveIntensity:1,roughness:.045,metalness:.34,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.25}),q=F(),z=F(),re=Kf(q,h),Y=Kf(z,h),te=new kt({color:16777215,map:f,roughness:.56,metalness:.24,side:xt}),V=new kt({color:16777215,map:g,roughness:.66,metalness:.16,side:xt}),ge=new nn({color:16777215,map:v,roughness:.08,metalness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:2,side:xt}),fe=new kt({color:1448224,metalness:.08,roughness:.84,side:xt}),W=new nn({color:new Ne(t),metalness:.44,roughness:.2,clearcoat:.6,clearcoatRoughness:.11,envMapIntensity:.35}),ae=new nn({color:15660284,metalness:.95,roughness:.055,clearcoat:.85,clearcoatRoughness:.04,envMapIntensity:1.85}),Te=new nn({color:16317439,emissive:new Ne(4938868),emissiveIntensity:.36,metalness:.95,roughness:.032,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.65}),Re=new nn({color:12766424,metalness:.85,roughness:.25,clearcoat:.4,clearcoatRoughness:.16,envMapIntensity:1.2}),ve=new kt({color:1777705,metalness:.65,roughness:.36}),Ve=new kt({color:790035,metalness:.14,roughness:.78}),pt=new kt({color:460811,metalness:.04,roughness:.95,side:xt}),_e=new kt({color:13686239,map:E,metalness:.02,roughness:.93,side:xt}),Ie=new kt({color:14870255,map:E,metalness:.02,roughness:.95,side:xt}),Ge=new nn({color:16777215,map:p.colorMap,bumpMap:p.bumpMap,bumpScale:.0085,metalness:.04,roughness:.44,clearcoat:.18,clearcoatRoughness:.45,envMapIntensity:.82}),Q=new nn({color:16777215,map:m.colorMap,bumpMap:m.bumpMap,bumpScale:.016,metalness:0,roughness:.94,clearcoat:0,sheen:.48,sheenRoughness:.78,sheenColor:new Ne(7174026),envMapIntensity:.48}),Z=new kt({color:7765128,map:E,metalness:.01,roughness:.97}),B=new nn({color:1312004,emissive:16722708,emissiveIntensity:.9,roughness:.1,clearcoat:1}),G=new an({color:new Ne(16722708),transparent:!0,opacity:.94}),ee=document.createElement("canvas");ee.width=128,ee.height=128;let xe=ee.getContext("2d"),me=xe.createRadialGradient(64,52,4,64,64,60);me.addColorStop(0,"rgba(255, 46, 20, 0.88)"),me.addColorStop(.38,"rgba(225, 32, 12, 0.42)"),me.addColorStop(.75,"rgba(130, 14, 4, 0.12)"),me.addColorStop(1,"rgba(0, 0, 0, 0)"),xe.fillStyle=me,xe.fillRect(0,0,128,128);let De=new en(ee);De.colorSpace=Ft,De.needsUpdate=!0;let ze=new an({map:De,transparent:!0,opacity:.68,depthWrite:!1,blending:wn,side:xt}),We=new kt({color:2501429,metalness:.64,roughness:.42}),N=new kt({color:1119e3,metalness:.04,roughness:.86}),st=new kt({color:10134448,metalness:.84,roughness:.34}),Je=new kt({color:7370885,metalness:.65,roughness:.38}),mt=new nn({color:13374498,metalness:.22,roughness:.1,clearcoat:1,clearcoatRoughness:.04}),Me=sh(e,s),wt=new kt({map:Me,emissiveMap:Me,emissive:new Ne(16777215),emissiveIntensity:.32,metalness:0,roughness:.82,envMapIntensity:.15,side:xt}),$e=[y,_,b,S,x,C,T,O,q,z,te,V,ge,fe,W,ae,Te,Re,ve,Ve,pt,_e,Ie,Ge,Q,Z,B,We,N,st,Je,mt,wt],it=new Set,I=(ie,de,ke)=>{for(let qe=0;qe<=ke;qe++)it.add(Number((ie+(de-ie)*qe/ke).toFixed(4)))};for(let ie=0;ie<=30;ie++){let de=ie/30*(Math.PI*.5);it.add(Number((rr+(Un-rr)*Math.sin(de)).toFixed(4))),it.add(Number((or-(or-Zt)*Math.sin(de)).toFixed(4)))}for(let ie of[yn,On])for(let de=0;de<=40;de++){let ke=de/40*Math.PI,qe=ie-Math.cos(ke)*ni;it.add(Number(qe.toFixed(4)))}I(ls,Bi,20),I(Bi,Fi,4),I(Fi,as,20),I(as,On-ni,6);for(let ie of[Zt,jt,Yn,yn-ni,da,yn+ni,ls,Bi,Fi,fa,as,On-ni,Zr,On+ni,mc,Un])it.add(Number(ie.toFixed(4)));let R=Array.from(it).filter(ie=>ie>=Zt&&ie<=Un).sort((ie,de)=>ie-de),K=new Set,Ee=(ie,de,ke)=>{for(let qe=0;qe<=ke;qe++)K.add(Number((ie+(de-ie)*qe/ke).toFixed(4)))};Ee(0,dr,4),Ee(dr,Gi,16),Ee(Gi,pa,16),Ee(pa,_c,6),Ee(_c,Ri,2),Ee(Ri,fr,10),Ee(fr,hr,5),Ee(hr,1,10);let he=Array.from(K).sort((ie,de)=>ie-de),{group:Ae,roofCrownMesh:He}=u_(R,he,y,_,b);i.add(Ae);let ue=[];for(let ie=0;ie<=12;ie++){let de=J.lerp(da,fa,ie/12);ue.push(Bt(1,de,hr))}for(let ie=1;ie<=10;ie++){let de=J.lerp(1,-1,ie/10),ke=de>=0?1:-1,qe=J.lerp(1,hr,Math.abs(de));ue.push(Bt(ke,fa,qe))}for(let ie=1;ie<=12;ie++){let de=J.lerp(fa,da,ie/12);ue.push(Bt(-1,de,hr))}for(let ie=1;ie<10;ie++){let de=J.lerp(-1,1,ie/10),ke=de>=0?1:-1,qe=J.lerp(1,hr,Math.abs(de));ue.push(Bt(ke,da,qe))}let le=new an({color:9741240,transparent:!0,opacity:0,depthWrite:!1});$e.push(le);let Pe=new X(new tn(new un(ue,!0),84,.0055,8,!0),le);Pe.visible=!1,Pe.renderOrder=6,i.add(Pe),i.add(Zf(1,C)),i.add(Zf(-1,T)),i.add($f(1,q)),i.add($f(-1,z));for(let ie of[1,-1])for(let de of[On,yn]){let ke=[];for(let St=0;St<=36;St++){let Tt=St/36*Math.PI,bt=de-Math.cos(Tt)*(ni-.002),$t=gc(bt),Kt=Bt(ie,bt,$t);Kt.x+=ie*.004,ke.push(Kt)}let qe=new un(ke),ot=new X(new tn(qe,48,.013,12,!1),W);ot.castShadow=!0,i.add(ot),i.add(c_(ie,de,pt));let ut=[new P(ie*.71,ti+.02,de),new P(ie*.67,ti+.28,de)];i.add(new X(new tn(new un(ut),8,.022,10,!1),We));for(let St of[-.11,.11]){let Tt=[new P(ie*.72,ti-.055,de),new P(ie*.44,.215,de+St)];i.add(new X(new tn(new un(Tt),6,.016,8,!1),We))}}for(let ie of[On,yn]){let de=new qt(.032,.032,1.54,16);de.rotateZ(Math.PI/2);let ke=new X(de,We);ke.position.set(0,ti,ie),i.add(ke);let qe=new X(new Rt(.76,.09,.22),Ve);qe.position.set(0,.245,ie),i.add(qe)}i.add(g_(pt)),i.add(l_(fe));let U=(ie,de,ke)=>{let ot=1.82,ut=Un;for(let Kt=0;Kt<12;Kt++){let Ut=.5*(ot+ut);Cs(Ut)>=ke?ot=Ut:ut=Ut}let St=ot,Tt=Kt=>{let Ut=0,Dt=1;for(let ln=0;ln<13;ln++){let Fn=.5*(Ut+Dt);Bt(1,Kt,Fn).y<ke?Ut=Fn:Dt=Fn}return Bt(ie,Kt,.5*(Ut+Dt))},bt=1.82,$t=St;for(let Kt=0;Kt<13;Kt++){let Ut=.5*(bt+$t);Math.abs(Tt(Ut).x)>de?bt=Ut:$t=Ut}return Tt(.5*(bt+$t))},pe=(ie,de,ke)=>{let ot=Zt,ut=-1.82;for(let St=0;St<14;St++){let Tt=.5*(ot+ut);Jn(1,Tt,ke).x<de?ot=Tt:ut=Tt}return Jn(ie,.5*(ot+ut),ke)},ce=(ie,de,ke,qe,ot,ut)=>{let bt=new Float32Array(1023),$t=new Float32Array(341*2);for(let Dt=0;Dt<=30;Dt++){let ln=Dt/30*2-1,Fn=ln>=0?1:-1,Mn=Math.abs(ln),Vn=ke(Mn),ri=qe(Mn);for(let Sn=0;Sn<=10;Sn++){let wi=Sn/10,cn=J.lerp(Vn,ri,wi),Wn=J.lerp(ie,de,wi),Ai=Mn*Wn,oi=U(Fn,Ai,cn),Cn=new P(oi.x*.55,.04,1).normalize();oi.addScaledVector(Cn,ot);let Bn=Dt*11+Sn;bt[Bn*3]=oi.x,bt[Bn*3+1]=oi.y,bt[Bn*3+2]=oi.z,$t[Bn*2]=(ln+1)*.5,$t[Bn*2+1]=wi}}let Kt=[];for(let Dt=0;Dt<30;Dt++)for(let ln=0;ln<10;ln++){let Fn=Dt*11+ln,Mn=(Dt+1)*11+ln,Vn=Dt*11+(ln+1),ri=(Dt+1)*11+(ln+1);Kt.push(Fn,Mn,ri,Fn,ri,Vn)}let Ut=new ct;return Ut.setAttribute("position",new at(bt,3)),Ut.setAttribute("uv",new at($t,2)),Ut.setIndex(Kt),Ut.computeVertexNormals(),new X(Ut,ut)};i.add(ce(.305,.405,ie=>.498+ie*ie*.022,ie=>.62+ie*ie*.008,.006,te));let Fe=()=>{let ke=new Float32Array(891);for(let ut=0;ut<=32;ut++){let St=ut/32*2-1,Tt=St>=0?1:-1,bt=Math.abs(St),$t=.62+bt*bt*.008,Kt=.568+bt*bt*.022;for(let Ut=0;Ut<=8;Ut++){let Dt=Ut/8,ln=J.lerp(Kt,$t,Dt),Fn=J.lerp(.382,.412,Dt),Mn=bt*Fn,Vn=U(Tt,Mn,ln),ri=Math.sin(Dt*Math.PI)*.006,Sn=new P(Vn.x*.55,.08,1).normalize();Vn.addScaledVector(Sn,.011+ri);let wi=ut*9+Ut;ke[wi*3]=Vn.x,ke[wi*3+1]=Vn.y,ke[wi*3+2]=Vn.z}}let qe=[];for(let ut=0;ut<32;ut++)for(let St=0;St<8;St++){let Tt=ut*9+St,bt=(ut+1)*9+St,$t=ut*9+(St+1),Kt=(ut+1)*9+(St+1);qe.push(Tt,bt,Kt,Tt,Kt,$t)}let ot=new ct;return ot.setAttribute("position",new at(ke,3)),ot.setIndex(qe),ot.computeVertexNormals(),new X(ot,ae)};i.add(Fe());let Ce=[],Le=(ie,de,ke)=>{let qe=U(ie,de,ke),ot=new P(qe.x*.55,.04,1).normalize();qe.addScaledVector(ot,.012),Ce.push(qe)};for(let ie=0;ie<=5;ie++){let de=ie/5;Le(-1,J.lerp(.405,.305,de),J.lerp(.618,.52,de))}for(let ie=-8;ie<=8;ie++){let de=ie/8,ke=de>=0?1:-1,qe=Math.abs(de);Le(ke,qe*.305,.498+qe*qe*.022)}for(let ie=1;ie<=5;ie++){let de=ie/5;Le(1,J.lerp(.305,.405,de),J.lerp(.52,.618,de))}i.add(new X(new tn(new un(Ce),48,.0065,10,!1),ae));let tt=.588,Mt=U(1,0,tt),we=U(1,0,tt+.045),rt=U(1,0,tt-.045),_t=new P().subVectors(we,rt).normalize(),Xe=new P(0,-_t.z,_t.y).normalize(),Nt=new P(1,0,0),rn=new P().crossVectors(Xe,Nt).normalize(),ii=new Gt().makeBasis(Nt,rn,Xe),cs=Qf(.052,ae,Ve,.028);cs.quaternion.setFromRotationMatrix(ii),cs.position.copy(Mt).addScaledVector(Xe,.024),i.add(cs),i.add(ce(.395,.525,ie=>.214+ie*ie*.024,ie=>.418-ie*ie*.012,.006,V));let us=ie=>{let qe=new Float32Array(495),ot=new Float32Array(330);for(let Tt=0;Tt<=14;Tt++){let bt=Tt/14,$t=J.lerp(.555,.77,bt),Kt=J.lerp(.228,.258,Math.pow(bt,1.1)),Ut=J.lerp(.292,.362,Math.pow(bt,.85));for(let Dt=0;Dt<=10;Dt++){let ln=Dt/10,Fn=J.lerp(Kt,Ut,ln),Mn=U(ie,$t,Fn),Vn=new P(ie*.65,.04,.76).normalize(),ri=.006+.005*Math.sin(bt*Math.PI)*Math.sin(ln*Math.PI);Mn.addScaledVector(Vn,ri);let Sn=Tt*11+Dt;qe[Sn*3]=Mn.x,qe[Sn*3+1]=Mn.y,qe[Sn*3+2]=Mn.z,ot[Sn*2]=bt,ot[Sn*2+1]=ln}}let ut=[];for(let Tt=0;Tt<14;Tt++)for(let bt=0;bt<10;bt++){let $t=Tt*11+bt,Kt=(Tt+1)*11+bt,Ut=Tt*11+(bt+1),Dt=(Tt+1)*11+(bt+1);ie===1?ut.push($t,Kt,Dt,$t,Dt,Ut):ut.push($t,Dt,Kt,$t,Ut,Dt)}let St=new ct;return St.setAttribute("position",new at(qe,3)),St.setAttribute("uv",new at(ot,2)),St.setIndex(ut),St.computeVertexNormals(),new X(St,ge)};i.add(us(1)),i.add(us(-1));let Ns=[];for(let ie=-14;ie<=14;ie++){let de=ie/14,ke=de>=0?1:-1,qe=J.lerp(Un,1.84,Math.pow(Math.abs(de),1.65)),ot=Bt(ke,qe,.015);ot.y-=.008,Ns.push(ot)}i.add(new X(new tn(new un(Ns),44,.014,8,!1),fe));let Vi=.368,Wi=U(1,0,Vi),si=U(1,.255,Vi),Xi=J.clamp(Wi.z-si.z,.014,.044),Us=ep(.506,.104,Xi,Ve,wt,.04);Us.position.set(0,Vi,Wi.z+.015),i.add(Us);let Os=[];for(let ie=-16;ie<=16;ie++){let de=ie/16,ke=de>=0?1:-1,qe=Math.abs(de)*.745,ot=pe(ke,qe,.422),ut=new P(ot.x*.45,.02,-1).normalize();ot.addScaledVector(ut,.009),Os.push(ot)}i.add(new X(new tn(new un(Os),52,.0075,10,!1),ae));for(let ie of[1,-1]){let de=[];for(let ke=0;ke<=6;ke++){let qe=ke/6,ot=J.lerp(.555,.765,qe),ut=J.lerp(.448,.458,qe),St=pe(ie,ot,ut),Tt=new P(St.x*.55,.02,-1).normalize();St.addScaledVector(Tt,.009),de.push(St)}i.add(new X(new tn(new un(de),18,.0095,8,!1),mt))}let qi=new qt(.036,.038,.14,24,1,!0);qi.rotateX(Math.PI/2);let Yi=new X(qi,ae);Yi.scale.set(1.42,.8,1),Yi.position.set(.51,.212,-2.23),i.add(Yi);for(let ie of[1,-1]){let de=[];for(let ke=0;ke<=22;ke++){let qe=J.lerp(-1.86,.22,ke/22);de.push([qe,.848,.009])}i.add(x_(ie,de,.011,Re,44))}let pi=new ui;pi.moveTo(0,0),pi.lineTo(.12,0),pi.quadraticCurveTo(.046,.055,0,.058),pi.closePath();let mi=new ss(pi,{depth:.015,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:2});mi.rotateY(-Math.PI/2);let Fs=new X(mi,W);Fs.position.set(.0075,Cs(-1.6)-.008,-1.6),i.add(Fs);let Bs=(ie,de)=>{let ke=ie>=0?1:-1,qe=Math.abs(ie),ot=.76,ut=1;for(let Tt=0;Tt<14;Tt++){let bt=.5*(ot+ut);Bt(1,de,bt).x>qe?ot=bt:ut=bt}let St=Bt(ke,de,.5*(ot+ut));return St.y+=.008,St.z+=.006,St},ks=[{xStart:.62,xEnd:-.1,zStart:1.032,zEnd:.962},{xStart:-.62,xEnd:.06,zStart:1.044,zEnd:.996}];for(let ie of ks){let de=[];for(let qe=0;qe<=14;qe++){let ot=qe/14,ut=J.lerp(ie.xStart,ie.xEnd,ot),St=J.lerp(ie.zStart,ie.zEnd,Math.pow(ot,.92));de.push(Bs(ut,St))}i.add(new X(new tn(new un(de),24,.0065,8,!1),Ve));let ke=new X(new qt(.012,.014,.018,12),Ve);ke.position.copy(de[0]),ke.position.y-=.004,i.add(ke)}let hs=p_(i,{dashDark:_e,headliner:Ie,leatherDark:Ge,seatInsert:Q,carpet:Z,brushedSilver:Re,chrome:ae,screenMat:B,ambientLed:G,footwellWash:ze}),gi=new ui;gi.moveTo(-.34,-.25),gi.quadraticCurveTo(0,-.31,.34,-.25),gi.quadraticCurveTo(.39,0,.31,.27),gi.quadraticCurveTo(0,.31,-.31,.27),gi.quadraticCurveTo(-.39,0,-.34,-.25);let Gs=new ss(gi,{depth:.16,bevelEnabled:!0,bevelThickness:.036,bevelSize:.032,bevelSegments:4});Gs.rotateX(Math.PI/2);let ds=new X(Gs,We);ds.position.set(0,.63,1.54),i.add(ds);let A=new X(new Wt(.011,.34,4,8),Re);A.rotation.z=Math.PI/2,A.position.set(0,.665,1.54),i.add(A);for(let ie=0;ie<4;ie++){let de=new X(new qt(.024,.024,.25,12),Ve);de.rotation.x=Math.PI/2,de.position.set(-.18+ie*.12,.61,1.82),i.add(de)}let k=new X(new Ks(.078,18,14),_e);k.position.set(-.41,.58,1.3),i.add(k);let se={tire:N,silverAlloy:Re,darkAlloy:ve,brakeDisc:st,caliper:Je},$=[[.808,On,!0,!0],[-.808,On,!1,!0],[.808,yn,!0,!1],[-.808,yn,!1,!1]],j=[],Be=[];for(let[ie,de,ke,qe]of $){let ot=m_(ke,se);if(qe){let ut=new Pt;ut.position.set(ie,ti,de),ut.add(ot),i.add(ut),Be.push(ut)}else ot.position.set(ie,ti,de),i.add(ot);j.push(ot)}let je=Cs(Yn),H=Bt(1,Zt,Gi).y,ne=H+.961*Math.max(.1,je-H),oe=Zt,ye=Yn;for(let ie=0;ie<18;ie++){let de=.5*(oe+ye);Bt(1,de,1).y<ne?oe=de:ye=de}let Ue=.5*(oe+ye),Se=Bt(1,Ue,1),Ye=Bt(1,Math.min(Yn,Ue+.025),1),Ke=Math.atan2(Ye.y-Se.y,Ye.z-Se.z),nt=new an({color:16720404,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Qe=new X(new Rt(.3,.013,.012),nt);Qe.position.set(0,Se.y-je+.002,Se.z-Yn-.007),Qe.rotation.x=Math.PI*.5-Ke,Qe.visible=!1;let et=(ie,de,ke,qe,ot,ut,St,Tt,bt)=>{let Ut=[];for(let cn=0;cn<=12;cn++){let Wn=cn/12,Ai=J.lerp(de,ke,Wn),oi=qe(Wn),Cn=ot(Wn),Bn=[];for(let oo=0;oo<=6;oo++){let Ac=oo/6;Bn.push(Jn(ie,Ai,J.lerp(oi,Cn,Ac)))}Ut.push(Bn)}let Dt=new Float32Array(273),ln=new P,Fn=new P,Mn=new P,Vn=new P;for(let cn=0;cn<=12;cn++){let Wn=cn/12,Ai=Math.max(0,cn-1),oi=Math.min(12,cn+1);for(let Cn=0;Cn<=6;Cn++){let Bn=Cn/6,oo=Math.max(0,Cn-1),Ac=Math.min(6,Cn+1);ln.subVectors(Ut[oi][Cn],Ut[Ai][Cn]),Fn.subVectors(Ut[cn][Ac],Ut[cn][oo]),Mn.crossVectors(ln,Fn).normalize();let wh=Ut[cn][Cn];Vn.set(ie*Math.max(.25,Math.abs(wh.x)),.08,0),Mn.dot(Vn)<0&&Mn.negate();let yp=Math.sin(Wn*Math.PI)*Math.sin(Bn*Math.PI),Mp=ut+St*Math.pow(Math.max(0,yp),.55),Cc=wh.clone().addScaledVector(Mn,Mp),Pc=cn*7+Cn;Dt[Pc*3]=Cc.x,Dt[Pc*3+1]=Cc.y,Dt[Pc*3+2]=Cc.z}}let ri=[];for(let cn=0;cn<12;cn++)for(let Wn=0;Wn<6;Wn++){let Ai=cn*7+Wn,oi=(cn+1)*7+Wn,Cn=cn*7+(Wn+1),Bn=(cn+1)*7+(Wn+1);ie===1?ri.push(Ai,oi,Bn,Ai,Bn,Cn):ri.push(Ai,Bn,oi,Ai,Cn,Bn)}let Sn=new ct;Sn.setAttribute("position",new at(Dt,3)),Sn.setIndex(ri),Sn.computeVertexNormals();let wi=new X(Sn,Tt);return wi.renderOrder=bt,wi},Oe=()=>new nn({color:2501686,emissive:new Ne(16741376),emissiveIntensity:0,roughness:.07,metalness:.18,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.9,side:xt}),Lt=Oe(),vt=Oe();for(let ie of[1,-1]){let de=et(ie,1.015,.892,qe=>.716+.004*Math.sin(qe*Math.PI),qe=>.744-.003*Math.sin(qe*Math.PI),.0035,.004,ae,2);i.add(de);let ke=et(ie,1.006,.9,()=>.72,()=>.74,.0065,.0045,ie===1?Lt:vt,3);i.add(ke)}let hn=document.createElement("canvas");hn.width=512,hn.height=512;let Ht=hn.getContext("2d");Ht.clearRect(0,0,512,512),Ht.save();for(let ie=0;ie<64;ie++){let de=ie/63,ke=(1-de)*512,qe=36+Math.pow(de,.85)*198,ot=Math.pow(1-de,1.55)*Math.min(1,de*7.5),ut=Ht.createLinearGradient(256-qe,ke,256+qe,ke),St=.42*ot,Tt=.16*ot;ut.addColorStop(0,"rgba(185, 215, 255, 0)"),ut.addColorStop(.24,`rgba(210, 232, 255, ${Tt.toFixed(4)})`),ut.addColorStop(.5,`rgba(244, 250, 255, ${St.toFixed(4)})`),ut.addColorStop(.76,`rgba(210, 232, 255, ${Tt.toFixed(4)})`),ut.addColorStop(1,"rgba(185, 215, 255, 0)"),Ht.fillStyle=ut,Ht.fillRect(256-qe,ke-5,qe*2,10)}Ht.restore();let zn=new en(hn);zn.colorSpace=Ft,zn.anisotropy=Math.max(1,s),zn.needsUpdate=!0;let dn=new an({map:zn,transparent:!0,opacity:.24,depthWrite:!1,blending:wn,side:xt}),gn=new Pt;for(let ie of[1,-1]){let de=new X(new bn(2.65,7.6),dn);de.rotation.set(-Math.PI/2,0,Math.PI),de.position.set(ie*.62,.018,5.4),de.renderOrder=1,gn.add(de)}i.add(gn);let ht=document.createElement("canvas");ht.width=512,ht.height=512;let At=ht.getContext("2d");At.clearRect(0,0,512,512),At.globalCompositeOperation="lighter";for(let ie of[168,344]){let de=At.createRadialGradient(ie,88,12,ie,175,195);de.addColorStop(0,"rgba(255, 42, 18, 0.72)"),de.addColorStop(.32,"rgba(220, 22, 10, 0.30)"),de.addColorStop(.7,"rgba(140, 10, 4, 0.07)"),de.addColorStop(1,"rgba(0, 0, 0, 0)"),At.fillStyle=de,At.fillRect(0,0,512,512)}At.globalCompositeOperation="source-over";let Jt=new en(ht);Jt.colorSpace=Ft,Jt.needsUpdate=!0;let Et=new an({map:Jt,transparent:!0,opacity:.22,depthWrite:!1,blending:wn,side:xt}),Xt=new X(new bn(3.4,3.8),Et);Xt.rotation.set(-Math.PI/2,0,Math.PI),Xt.position.set(0,.019,-3.55),Xt.renderOrder=1,i.add(Xt),$e.push(nt,Lt,vt,dn,Et,G,ze);let Vt=Df[0],Zi=Ff(i,Vt.primaryHex,Vt.secondaryHex,s),zs=Vf(i,Vt.primaryHex,Vt.secondaryHex),xa={body:y,glass:b,paint:W,chrome:ae,brushedSilver:Re,trim:Ve,interior:_e,seatAccent:Ge,ambientLed:G},Eh=Ec("linksvoor",1,Fi,as,!0,xa,Vt.primaryHex,Vt.secondaryHex),_h=Ec("rechtsvoor",-1,Fi,as,!0,xa,Vt.primaryHex,Vt.secondaryHex),yh=Ec("linksachter",1,ls,Bi,!1,xa,Vt.primaryHex,Vt.secondaryHex),Mh=Ec("rechtsachter",-1,ls,Bi,!1,xa,Vt.primaryHex,Vt.secondaryHex),Sh=d_(W,_e,Vt.primaryHex,Vt.secondaryHex),Rc=f_({tailgateOuter:S,tailgateGlass:x,innerTaillight:O,chrome:Te,trim:Ve,plateFace:wt,interior:_e},Vt.primaryHex,Vt.secondaryHex);Rc.pivot.add(Qe),i.add(Eh.pivot,_h.pivot,yh.pivot,Mh.pivot,Sh.pivot,Rc.pivot);let bh=Nf(),Th=new an({map:bh,transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),ro=new X(new bn(3.35,5.85),Th);ro.rotation.x=-Math.PI/2,ro.position.y=.01,ro.renderOrder=1,i.add(ro);let wc={achterbak:Rc,motorkap:Sh,linksvoor:Eh,rechtsvoor:_h,linksachter:yh,rechtsachter:Mh},Rh=-1;return{root:n,turntable:i,parts:wc,seatbelts:Zi,signals:zs,contactShadow:ro,setCabinReveal(ie){let de=J.clamp(ie,0,1);if(!(Math.abs(de-Rh)<.001)){if(Rh=de,de<=.01)_.transparent=!1,_.opacity=1,_.depthWrite=!0,He.visible=!0,He.castShadow=!0,Ie.transparent=!1,Ie.opacity=1,Ie.depthWrite=!0,hs.headlinerMesh.visible=!0,Pe.visible=!1,le.opacity=0;else{let ke=J.lerp(1,.04,Math.pow(de,.7));_.transparent=!0,_.opacity=ke,_.depthWrite=!1,He.visible=ke>.055,He.castShadow=!1;let qe=Math.max(0,1-de*1.45);Ie.transparent=!0,Ie.opacity=qe,Ie.depthWrite=!1,hs.headlinerMesh.visible=qe>.02,Pe.visible=!0,le.opacity=de*.42}b.opacity=J.lerp(.33,.11,de)}},setVehicleLights(ie){var Dt;let de=J.clamp(ie.headlights,0,1.5),ke=J.clamp(ie.taillights,0,1),qe=J.clamp(ie.brakeLights,0,1),ot=J.clamp((Dt=ie.interiorLeds)!=null?Dt:.85,0,1),ut=J.clamp(ie.turnLeft,0,1),St=J.clamp(ie.turnRight,0,1),Tt=J.clamp(de/.32,0,1),bt=J.clamp((de-.34)/.5,0,1.15),$t=J.clamp((de-.92)/.48,0,1.15);re.uDrl.value=Tt,re.uLowBeam.value=bt,re.uHighBeam.value=$t,re.uTurn.value=ut,Y.uDrl.value=Tt,Y.uLowBeam.value=bt,Y.uHighBeam.value=$t,Y.uTurn.value=St;let Kt=bt*.72+$t*.48+Tt*.08;dn.opacity=de>.04?Math.min(.38,Kt*.32):0;let Ut=.68+bt*.34+$t*.42;gn.scale.set(1,1,Ut),gn.visible=dn.opacity>.01,w.uTail.value=ke,w.uBrake.value=qe,w.uTurn.value=ut,D.uTail.value=ke,D.uBrake.value=qe,D.uTurn.value=St,L.uTail.value=ke,L.uBrake.value=qe,L.uTurn.value=0,Lt.emissiveIntensity=ut*3.1,vt.emissiveIntensity=St*3.1,Qe.visible=qe>.04,nt.opacity=Math.min(.96,qe*.96),Et.opacity=Math.min(.46,ke*.12+qe*.36),Xt.visible=Et.opacity>.012,G.opacity=ot*.96,G.color.setRGB(.28+ot*.72,.04+ot*.14,.015+ot*.065),ze.opacity=ot*.76,B.emissiveIntensity=.12+ot*.85},setWheelMotion(ie,de){for(let ke=0;ke<j.length;ke++)j[ke].rotation.x=ie;for(let ke=0;ke<Be.length;ke++)Be[ke].rotation.y=de;hs.steeringWheel.rotation.z=de*2.2},updateGlowColors(ie,de){Object.values(wc).forEach(ke=>{ke.glow.setColors(ie,de)}),Zi.setColors(ie,de),zs.setColors(ie,de)},updatePlateText(ie){let de=sh(ie,s);wt.map=de,wt.needsUpdate=!0,Me.dispose(),Me=de},updateCarColor(ie){W.color.set(ie);let de=oh(s,ie);for(let qe of[y,_])qe.map=de.colorMap,qe.roughnessMap=de.roughnessMap,qe.metalnessMap=de.metalnessMap,qe.alphaMap=de.opaqueAlphaMap,qe.needsUpdate=!0;b.alphaMap=de.glassAlphaMap,b.needsUpdate=!0,r.dispose(),r=de;let ke=Wf(s,ie);S.map=ke.colorMap,S.roughnessMap=ke.roughnessMap,S.metalnessMap=ke.metalnessMap,S.alphaMap=ke.opaqueAlphaMap,S.needsUpdate=!0,x.alphaMap=ke.glassAlphaMap,x.needsUpdate=!0,o.dispose(),o=ke},materials:{plateFace:wt},dispose(){n.traverse(ie=>{ie.isMesh&&ie.geometry.dispose()}),$e.forEach(ie=>ie.dispose()),Th.dispose(),bh.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),c.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose(),g.dispose(),v.dispose(),p.dispose(),m.dispose(),E.dispose(),zn.dispose(),Jt.dispose(),De.dispose(),Me.dispose(),Zi.dispose(),zs.dispose(),Object.values(wc).forEach(ie=>{ie.glow.dispose()})}}}var v_=`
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
`;function M_(s){let e=new Pt;e.name="AstraTurningTrajectory",e.visible=!1;let t=On-yn,n=.855,i=36,r=4.65,o=(S,x,M,C)=>{let T=(S+1)*2,w=new Float32Array(T*3),D=x?new Float32Array(T*3):null,O=[];for(let re=0;re<S;re++){let Y=re*2,te=Y+1,V=Y+2,ge=Y+3;O.push(Y,V,ge,Y,ge,te)}let L=new ct,F=new at(w,3);if(F.setUsage(oa),L.setAttribute("position",F),D){let re=new at(D,3);L.setAttribute("color",re)}L.setIndex(O);let q=new an({color:x?16777215:s.clone(),vertexColors:x,transparent:!0,opacity:M,depthWrite:!1,blending:wn,side:xt}),z=new X(L,q);return z.frustumCulled=!1,z.renderOrder=C,e.add(z),{geo:L,mat:q,mesh:z,posAttr:F,positions:w,colors:D}},a=o(i,!0,.92,6),l=o(i,!0,.92,6),c=o(i,!0,.18,5),u=o(10,!1,.92,7),d=o(10,!1,.86,7),h=o(10,!1,.78,7),f=s.clone(),g=new Ne("#FF8C00"),v=new Ne("#10E868"),p=new Ne,m=()=>{for(let S of[a,l,c]){let x=S.colors;for(let M=0;M<=i;M++){let C=M/i;C<.3?p.copy(f).lerp(g,J.smoothstep(C,.16,.3)):C<.62?p.copy(g).lerp(v,J.smoothstep(C,.45,.62)):p.copy(v);let T=1-J.smoothstep(C,.78,1),w=S===c?T*.75:T,D=M*2*3,O=(M*2+1)*3;x[D]=p.r*w,x[D+1]=p.g*w,x[D+2]=p.b*w,x[O]=p.r*w,x[O+1]=p.g*w,x[O+2]=p.b*w}S.geo.getAttribute("color").needsUpdate=!0}u.mat.color.copy(f),d.mat.color.copy(g),h.mat.color.copy(v)};m();let E=(S,x,M,C,T)=>{let w=M===-1?Zt-.1:Un+.1,D=yn;if(Math.abs(C)<.0025){T.x=x,T.z=w+M*S;return}let O=1/C,L=M*(S/O),F=w-D,q=x-O,z=Math.cos(L),re=Math.sin(L);T.x=O+q*z+F*re,T.z=D-q*re+F*z},y={x:0,z:0},_={x:0,z:0},b=(S,x,M,C,T)=>{for(let O=0;O<=10;O++){let L=O/10,F=J.lerp(-n,n,L);E(x-T,F,M,C,y),E(x+T,F,M,C,_);let q=O*2*3,z=(O*2+1)*3;S.positions[q]=y.x,S.positions[q+1]=.044,S.positions[q+2]=y.z,S.positions[z]=_.x,S.positions[z+1]=.044,S.positions[z+2]=_.z}S.posAttr.needsUpdate=!0};return{group:e,setAccentColor(S){f.copy(S),m()},update(S,x,M){if(e.visible=S>.01,!e.visible)return;let C=J.clamp(M,-.58,.58),T=Math.tan(C)/t,w=.046,D=.042,O=.036;for(let L=0;L<=i;L++){let F=L/i*r,q=L*2*3,z=(L*2+1)*3;E(F,n-w,x,T,y),E(F,n+w,x,T,_),a.positions[q]=y.x,a.positions[q+1]=D,a.positions[q+2]=y.z,a.positions[z]=_.x,a.positions[z+1]=D,a.positions[z+2]=_.z,E(F,-n-w,x,T,y),E(F,-n+w,x,T,_),l.positions[q]=y.x,l.positions[q+1]=D,l.positions[q+2]=y.z,l.positions[z]=_.x,l.positions[z+1]=D,l.positions[z+2]=_.z,E(F,-n+.04,x,T,y),E(F,n-.04,x,T,_),c.positions[q]=y.x,c.positions[q+1]=O,c.positions[q+2]=y.z,c.positions[z]=_.x,c.positions[z+1]=O,c.positions[z+2]=_.z}a.posAttr.needsUpdate=!0,l.posAttr.needsUpdate=!0,c.posAttr.needsUpdate=!0,b(u,.85,x,T,.032),b(d,1.95,x,T,.028),b(h,3.25,x,T,.025),a.mat.opacity=.92*S,l.mat.opacity=.92*S,c.mat.opacity=.16*S,u.mat.opacity=.9*S,d.mat.opacity=.82*S,h.mat.opacity=.72*S},dispose(){for(let S of[a,l,c,u,d,h])S.geo.dispose(),S.mat.dispose()}}}function sp(s,e="#FF2B14"){let t=new Pt;t.name="AstraHeadunitStage",s.add(t);let n=new Ne(e),i=new bn(7.8,7.8),r=new Yt({uniforms:{uVisibility:{value:1},uEnergy:{value:1},uPulseRing:{value:0},uMusicBeat:{value:0},uMusicEnergy:{value:0},uTime:{value:0},uAccent:{value:n.clone()},uArrowMix:{value:1}},vertexShader:v_,fragmentShader:E_,transparent:!0,depthWrite:!1,blending:wn,side:xt}),o=new X(i,r);o.rotation.x=-Math.PI/2,o.position.set(0,.012,.45),o.renderOrder=2,t.add(o);let a=new bn(46,290,1,1),l=new Yt({uniforms:{uRoadVis:{value:0},uParkingVis:{value:0},uScroll:{value:0},uTime:{value:0},uStopVis:{value:0},uStopGreen:{value:0},uEmergency:{value:0},uEmergencyPhase:{value:0},uFxOnly:{value:0},uCarX:{value:0},uMusicEnergy:{value:0},uMusicBeat:{value:0},uMusicPhase:{value:0},uAccent:{value:n.clone()}},vertexShader:__,fragmentShader:y_,transparent:!0,depthWrite:!1,blending:Rn,side:xt}),c=new X(a,l);c.rotation.x=-Math.PI/2,c.position.set(0,.004,88),c.renderOrder=0,t.add(c);let u=24,d=u*2,h=8.5,f=u*h,g=new Rt(.11,3.6,.11),v=new kt({color:723984,roughness:.52,metalness:.58,transparent:!0,opacity:0}),p=new ys(g,v,d);p.frustumCulled=!1,t.add(p);let m=new Rt(.32,.068,.18),E=new an({color:16777215,transparent:!0,opacity:0}),y=new ys(m,E,d);y.frustumCulled=!1;for(let V=0;V<d;V++)y.setColorAt(V,n);y.instanceColor&&(y.instanceColor.needsUpdate=!0),t.add(y);let _=new Pt;_.position.set(0,0,8.8),_.visible=!1,t.add(_);let b=new kt({color:855828,roughness:.45,metalness:.72,transparent:!0,opacity:0}),S=new Rt(.16,4.5,.16),x=new Rt(11.4,.16,.22),M=new X(S,b);M.position.set(5.6,2.25,0);let C=new X(S,b);C.position.set(-5.6,2.25,0);let T=new X(x,b);T.position.set(0,4.45,0),_.add(M,C,T);let w=new an({color:n.clone(),transparent:!0,opacity:0}),D=new qt(.14,.14,.08,24),O=new X(D,w);O.rotation.x=Math.PI/2,O.position.set(0,4.18,-.14),_.add(O);let L=M_(n);t.add(L.group);let F=new mn,q=new Ne("#FF2B14"),z=new Ne("#10E868"),re=new Ne("#FFFFFF"),Y=new Ne,te=!1;return{group:t,setOnMap(V){te=V,l.uniforms.uFxOnly.value=V?1:0,l.blending=V?wn:Rn,l.needsUpdate=!0,V?(o.visible=!1,c.visible=!1,p.visible=!1,y.visible=!1):c.visible=!0},setAccentColor(V){n.set(V||"#FF2B14"),q.copy(n),r.uniforms.uAccent.value.copy(n),l.uniforms.uAccent.value.copy(n),L.setAccentColor(n)},update(V){var ae;o.visible=!te&&V.arrowVisibility>.005,o.position.x=V.carLateralX,r.uniforms.uVisibility.value=V.arrowVisibility,r.uniforms.uEnergy.value=V.arrowEnergy,r.uniforms.uPulseRing.value=V.pulseRingProgress,r.uniforms.uMusicBeat.value=V.musicBeat,r.uniforms.uMusicEnergy.value=V.musicEnergy,r.uniforms.uTime.value=V.timeSec;let ge=V.roadVisibility;l.uniforms.uRoadVis.value=ge,l.uniforms.uParkingVis.value=(ae=V.parkingVisibility)!=null?ae:0,l.uniforms.uScroll.value=V.scrollMeters,l.uniforms.uTime.value=V.timeSec,l.uniforms.uStopVis.value=V.stoplightVisibility,l.uniforms.uStopGreen.value=V.stoplightIsGreen,l.uniforms.uEmergency.value=V.emergencyIntensity,l.uniforms.uEmergencyPhase.value=V.emergencyPhase,te&&(c.visible=ge>.01&&(V.emergencyIntensity>.01||V.stoplightVisibility>.01)),l.uniforms.uCarX.value=V.carLateralX,l.uniforms.uMusicEnergy.value=V.musicEnergy,l.uniforms.uMusicBeat.value=V.musicBeat,l.uniforms.uMusicPhase.value=V.musicPhase;let fe=!te&&ge>.02;if(p.visible=fe,y.visible=fe,fe){v.opacity=ge*.88,E.opacity=Math.min(1,ge*(.85+.15*V.musicEnergy));let Te=(V.scrollMeters%h+h)%h,Re=0;for(let ve=0;ve<u;ve++){let Ve=ve*h-Te-22,pt=1-J.smoothstep(Ve,74,f-20),_e=Math.max(.01,pt),Ie=.5+.5*Math.sin(V.musicPhase*3.8-Ve*.11),Ge=J.smoothstep(Ie,.12,.9),Z=1+V.musicEnergy*Ge*(.58+.42*V.musicBeat)*.32;for(let B of[1,-1]){let G=B*6.05;F.position.set(G,1.8*_e,Ve),F.scale.set(1,_e,1),F.rotation.set(0,0,0),F.updateMatrix(),p.setMatrixAt(Re,F.matrix),F.position.set(G-B*.12,3.56*_e,Ve),F.scale.set(Z,_e*Z,1),F.updateMatrix(),y.setMatrixAt(Re,F.matrix);let ee=B===1?0:.14,xe=.5+.5*Math.sin(V.musicPhase*3.8-Ve*.11+ee),me=V.musicEnergy*J.smoothstep(xe,.12,.9)*(.62+.38*V.musicBeat);Y.copy(n).lerp(re,me),y.setColorAt(Re,Y),Re++}}p.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}let W=V.stoplightVisibility>.02;_.visible=W,W&&(b.opacity=V.stoplightVisibility*.94,w.opacity=V.stoplightVisibility*.98,w.color.copy(q).lerp(z,V.stoplightIsGreen)),L.group.position.x=V.carLateralX,L.update(V.trajectoryVisibility,V.trajectoryDir,V.steerRad)},dispose(){i.dispose(),r.dispose(),a.dispose(),l.dispose(),g.dispose(),v.dispose(),m.dispose(),E.dispose(),S.dispose(),x.dispose(),b.dispose(),D.dispose(),w.dispose(),L.dispose()}}}var S_=On-yn,Ls=Zt-.15,Is=.9,b_=.62,T_=1.16,R_=1.98,w_=3.75,A_=3.75,Gn=72,rp=new Ne("#FF3846"),op=new Ne("#FF9F1C"),ap=new Ne("#2EE070"),C_=new Ne("#B392FF"),lp=new Ne("#FFE042"),P_=new Ne("#090C12"),I_=.016,$r=.022,jr=.026,L_=.03,H_=.034,ph=.04,mh=.045,D_=`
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
`;function cp(s,e,t,n,i,r,o,a=0,l=0){let c=t-s,u=n-e,d=Math.hypot(c,u)||1,h=c/d,f=u/d,g=-f,v=h,p=s-h*a,m=e-f*a,E=t+h*l,y=n+f*l,_=new Float32Array([p-g*i,o,m-v*i,p+g*i,o,m+v*i,E-g*r,o,y-v*r,E+g*r,o,y+v*r]),b=new Uint16Array([0,2,3,0,3,1]),S=new ct;return S.setAttribute("position",new at(_,3)),S.setIndex(new at(b,1)),S.computeVertexNormals(),S}function ma(s,e,t){let n=(s+1)*2,i=new Float32Array(n*3),r=new Float32Array(n*2),o=new Uint16Array(s*6);for(let u=0;u<=s;u++){let d=u/s;r[u*4+0]=0,r[u*4+1]=d,r[u*4+2]=1,r[u*4+3]=d}for(let u=0;u<s;u++){let d=u*2,h=d+1,f=d+2,g=d+3;o[u*6+0]=d,o[u*6+1]=f,o[u*6+2]=g,o[u*6+3]=d,o[u*6+4]=g,o[u*6+5]=h}let a=new ct,l=new at(i,3);l.setUsage(oa),a.setAttribute("position",l),a.setAttribute("uv",new at(r,2)),a.setIndex(new at(o,1));let c=new X(a,e);return c.frustumCulled=!1,c.renderOrder=t,{geometry:a,positions:i,uvs:r,mesh:c}}function up(s,e,t,n){let i=Math.abs(e);if(i<.0015){n[0]=s,n[1]=Ls-t;return}let r=Math.sign(e),o=Math.max(Is+.85,S_*1.1/Math.tan(i)),a=-r*o,l=s-a,c=Math.abs(l),u=l>=0?1:-1,d=t/c;n[0]=a+u*c*Math.cos(d),n[1]=Ls-c*Math.sin(d)}var Qr=new Float32Array(Gn+1),eo=new Float32Array(Gn+1),to=new Float32Array(Gn+1),no=new Float32Array(Gn+1),io=[0,0];function yc(s,e,t,n,i,r){let o=e.length-1,a=s.positions;for(let l=0;l<=o;l++){let c=Math.max(0,l-1),u=Math.min(o,l+1),d=e[u]-e[c],h=t[u]-t[c],f=Math.hypot(d,h)||1;d/=f,h/=f;let g=-h,v=d,p=l/o,m=J.lerp(n,i,p),E=e[l],y=t[l],_=l*6;a[_+0]=E-g*m,a[_+1]=r,a[_+2]=y-v*m,a[_+3]=E+g*m,a[_+4]=r,a[_+5]=y+v*m}s.geometry.attributes.position.needsUpdate=!0}function U_(s,e,t,n,i,r){let o=e.length-1,a=s.positions;for(let l=0;l<=o;l++){let c=l*6;a[c+0]=e[l],a[c+1]=r,a[c+2]=t[l],a[c+3]=n[l],a[c+4]=r,a[c+5]=i[l]}s.geometry.attributes.position.needsUpdate=!0}function hp(s){let e=new Pt;e.name="AstraRearCamTrajectorySystem",s.add(e);let t=[],n=[],i=(_e,Ie=1)=>{let Ge=new an({color:_e.clone(),transparent:Ie<1,opacity:Ie,depthWrite:!1,fog:!1,side:xt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return n.push(Ge),Ge},r=i(P_,.96),o=i(rp,.98),a=i(op,.98),l=i(ap,.98),c=i(C_,.98),u=i(lp,1),d=new Lo(1,20);d.rotateX(-Math.PI/2),t.push(d);let h=new Pt;e.add(h);let f=(_e,Ie,Ge,Q,Z,B,G,ee,xe,me,De,ze,We,N=!1)=>{let st=cp(Ie,Ge,Q,Z,ee,xe,me,N?0:ee-B+.006,N?0:xe-G+.006),Je=cp(Ie,Ge,Q,Z,B,G,De,N?0:.003,N?0:.003);t.push(st,Je);let mt=new X(st,r);mt.renderOrder=We;let Me=new X(Je,ze);if(Me.renderOrder=We+1,_e.add(mt,Me),N)for(let[wt,$e,it,I]of[[Ie,Ge,B,ee],[Q,Z,G,xe]]){let R=new X(d,r);R.position.set(wt,me,$e),R.scale.set(I,1,I),R.renderOrder=We;let K=new X(d,ze);K.position.set(wt,De,$e),K.scale.set(it,1,it),K.renderOrder=We+1,_e.add(R,K)}},g=Ls,v=Ls-b_,p=Ls-R_,m=Ls-w_,E=.015,y=.028,_=.021,b=.036,S=.03,x=.05,M=.042,C=.068,T=.44,w=.4,D=.34;for(let _e of[1,-1]){let Ie=_e*Is,Ge=_e*(Is-T),Q=_e*(Is-w),Z=_e*(Is-D);f(h,Ie,g,Ie,v,E,_,y,b,$r,jr,o,2,!0),f(h,Ie,v,Ge,v,_,_,b,b,$r,jr,o,2,!0),f(h,Ie,v,Ie,p,_,S,b,x,$r,jr,a,2,!0),f(h,Ie,p,Q,p,S,S,x,x,$r,jr,a,2,!0),f(h,Ie,p,Ie,m,S,M,x,C,$r,jr,l,2,!0),f(h,Ie,m,Z,m,M,M,C,C,$r,jr,l,2,!0)}let O=new Pt;e.add(O);let L=Ls-T_,F=7,q=Is*2-.06,z=q/F,re=z*.6;for(let _e=0;_e<F;_e++){let Ie=-q*.5+z*(_e+.5);f(O,Ie-re*.5,L,Ie+re*.5,L,.025,.025,.043,.043,L_,H_,c,5,!0)}let Y=ma(Gn,r,8),te=ma(Gn,r,8),V=ma(Gn,u,9),ge=ma(Gn,u,9);t.push(Y.geometry,te.geometry,V.geometry,ge.geometry),e.add(Y.mesh,te.mesh,V.mesh,ge.mesh);let fe=()=>{let _e=new X(d,r);_e.renderOrder=8;let Ie=new X(d,u);return Ie.renderOrder=9,e.add(_e,Ie),{out:_e,core:Ie}},W={leftStart:fe(),leftEnd:fe(),rightStart:fe(),rightEnd:fe()},ae=new Yt({uniforms:{uOpacity:{value:0},uPhase:{value:0},uColorNear:{value:rp.clone()},uColorMid:{value:op.clone()},uColorFar:{value:ap.clone()},uColorYellow:{value:lp.clone()}},vertexShader:D_,fragmentShader:N_,transparent:!0,depthWrite:!1,blending:Rn,side:xt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});n.push(ae);let Te=ma(Gn,ae,1);t.push(Te.geometry),e.add(Te.mesh);let Re=new $s("#FFE27A",0,5.5,1.8);Re.position.set(0,.55,Ls-1.45),e.add(Re);let ve=Number.NaN,Ve=(_e,Ie,Ge,Q,Z)=>{_e.out.position.set(Ie,ph,Ge),_e.out.scale.set(Z,1,Z),_e.core.position.set(Ie,mh,Ge),_e.core.scale.set(Q,1,Q)},pt=_e=>{let Ie=J.degToRad(_e);for(let G=0;G<=Gn;G++){let xe=G/Gn*A_;up(Is,Ie,xe,io),Qr[G]=io[0],eo[G]=io[1],up(-Is,Ie,xe,io),to[G]=io[0],no[G]=io[1]}let Ge=.024,Q=.062,Z=.038,B=.092;yc(Y,Qr,eo,Z,B,ph),yc(te,to,no,Z,B,ph),yc(V,Qr,eo,Ge,Q,mh),yc(ge,to,no,Ge,Q,mh),Ve(W.leftStart,Qr[0],eo[0],Ge,Z),Ve(W.leftEnd,Qr[Gn],eo[Gn],Q,B),Ve(W.rightStart,to[0],no[0],Ge,Z),Ve(W.rightEnd,to[Gn],no[Gn],Q,B),U_(Te,Qr,eo,to,no,I_)};return pt(0),{group:e,setVisible(_e){e.visible=_e,_e||(Re.intensity=0)},update({steeringDeg:_e,mirrorHorizontal:Ie,showStaticGuides:Ge,showBootLine:Q,style:Z,phase:B}){h.visible=Ge,O.visible=Q;let G=Ie?-_e:_e;(Number.isNaN(ve)||Math.abs(G-ve)>.02)&&(ve=G,pt(G));let ee=Z==="studio-glow";Te.mesh.visible=ee,ae.uniforms.uOpacity.value=ee?.82:0,ae.uniforms.uPhase.value=B,Re.intensity=e.visible&&ee?1.85:0},dispose(){t.forEach(_e=>_e.dispose()),n.forEach(_e=>_e.dispose())}}}var O_={carColor:"#0d1016",floorColor:"#040507",bgColor:"#000000",glowPrimary:"#FF2B14",glowSecondary:"#FF907E",plate:"MAXIMUS",angle:"hero",showPills:!0},ga={idle:{pos:[-3.55,1.32,3.85],target:[-.04,.56,.25],fov:35,portraitScale:.92,portraitTargetYShift:-.24},nav_drive:{pos:[0,8.4,-15.6],target:[0,.55,15.2],fov:42,portraitScale:.55,portraitTargetYShift:0},stoplight:{pos:[1.05,1.48,-5.25],target:[0,1.05,3.4],fov:38,portraitScale:.78,portraitTargetYShift:-.16},emergency:{pos:[-1.85,2.65,-6.85],target:[.35,.55,4.6],fov:42,portraitScale:.76,portraitTargetYShift:-.14},shutdown:{pos:[-3.65,1.34,3.95],target:[-.04,.54,.22],fov:35,portraitScale:.92,portraitTargetYShift:-.24},interieur:{pos:[-1.88,1.44,.92],target:[.08,.48,.02],fov:40,portraitScale:.72,portraitTargetYShift:-.14},showcase:{pos:[4.95,1.85,4.95],target:[0,.68,0],fov:34}},dp={low:{pos:[5.05,1.48,4.75],target:[0,.72,0],fov:34,portraitScale:.94},mid:{pos:[4.55,2.55,4.45],target:[0,.65,0],fov:34,portraitScale:.92},high:{pos:[4.35,3.35,4.45],target:[0,.62,0],fov:34,portraitScale:.9},hero:{pos:[4.85,2.15,4.95],target:[0,.72,0],fov:34,portraitScale:.92}},fp={low:{pos:[3.65,4.35,5.05],target:[0,.3,.4],fov:34},mid:{pos:[4.55,5.75,4.35],target:[0,.25,.05],fov:34},high:{pos:[.08,9.2,2.2],target:[0,.18,0],fov:34},hero:{pos:[4.55,5.75,4.35],target:[0,.25,.05],fov:34}},pp=[{pos:[0,.78,-1.6],target:[0,-.52,-4.25],fov:66,lockOrigin:!0},{pos:[0,5.25,-12.6],target:[0,-.75,-4.35],fov:38},{pos:[0,16.4,-4.35],target:[0,0,-4.15],fov:44},{pos:[-5.35,3.85,-10.25],target:[-.2,-.45,-3.65],fov:38}],zi=["bestuurder","bijrijder","linksachter","middenachter","rechtsachter"],F_={bestuurder:[.35,.62,-.02],bijrijder:[-.35,.62,-.02],linksachter:[.385,.64,-.78],middenachter:[0,.64,-.78],rechtsachter:[-.385,.64,-.78]};function so(s){if(s==="rood"||s==="oranje"||s==="groen"||s==="uit")return s;let e=Number(s);return e>=3?"rood":e===2?"oranje":e===1?"groen":"uit"}function mp(s){return s.left==="rood"||s.center==="rood"||s.right==="rood"?"rood":s.left==="oranje"||s.center==="oranje"||s.right==="oranje"?"oranje":s.left==="groen"||s.center==="groen"||s.right==="groen"?"groen":"uit"}function B_(s){let e=s*1.4%1;return e<.08?J.smoothstep(e/.08,0,1):e<.46?1:e<.56?1-J.smoothstep((e-.46)/.1,0,1):0}var Mc=new P,gp=2.85,k_=1.55;function gh(s,e,t,n,i){let r=J.clamp(n,.55,2.5),o=J.degToRad(t),l=Math.tan(o*.5)*r,c=l/Math.sqrt(1+l*l),u=Math.sin(o*.5),d=i*1.18/Math.max(.1,c),h=k_*1.15/Math.max(.1,u);Mc.copy(s).sub(e);let f=Math.max(.1,Mc.length()),g=Math.max(f,d,h);g>f&&(Mc.multiplyScalar(g/f),s.copy(e).add(Mc))}function Sc(s,e,t,n){return t.set(s.pos[0],s.pos[1],s.pos[2]),n.set(s.target[0],s.target[1],s.target[2]),s.lockOrigin||(e<.98&&s.portraitTargetYShift&&(n.y+=s.portraitTargetYShift*(1-e)*.5),gh(t,n,s.fov,e,gp)),s.fov}function G_(s){let e=new Xr(s),t=new pc,n=e.fromScene(t,.04);return t.traverse(i=>{let r=i;r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),e.dispose(),n.texture}var bc={day:{exposure:1.3,env:1},dusk:{exposure:1.14,env:.7},night:{exposure:1,env:.42}};function z_(s,e="night"){let t=new Yo(11189200,724242,.62);s.add(t);let n=new Rs(15988216,1.85);n.position.set(5.5,7.5,5.2),s.add(n);let i=new Rs(8693976,1.45);i.position.set(-5.8,4.2,-5.5),s.add(i);let r=new Rs(6583435,.58);r.position.set(-4.5,2.2,4.2),s.add(r);let o=new Rs(16722708,.42);o.position.set(0,1.8,-6.5),s.add(o);function a(l){l==="day"?(t.color.setHex(14412542),t.groundColor.setHex(3817290),t.intensity=1.3,n.color.setHex(16774370),n.intensity=2.9,i.color.setHex(12573694),i.intensity=1.2,r.color.setHex(11056326),r.intensity=1,o.intensity=.08):l==="dusk"?(t.color.setHex(12166896),t.groundColor.setHex(1710630),t.intensity=.7,n.color.setHex(16759178),n.intensity=1.9,i.color.setHex(8490232),i.intensity=1.35,r.color.setHex(5989496),r.intensity=.5,o.intensity=.4):(t.color.setHex(7307164),t.groundColor.setHex(329224),t.intensity=.3,n.color.setHex(13161215),n.intensity=.95,i.color.setHex(7312344),i.intensity=1.25,r.color.setHex(3818326),r.intensity=.25,o.intensity=.75)}return a(e),{hemi:t,key:n,rim:i,fill:r,accentRim:o,setAmbient:a}}var V_=`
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
`;function xp(s={}){var mi,Fs,Bs,ks,hs,gi,Gs,ds,A,k,se,$,j,Be,je;let e={...O_,...(mi=s.initialPrefs)!=null?mi:{}},t=(Bs=(Fs=s.initialQuality)==null?void 0:Fs.qualityTier)!=null?Bs:s.mobileOptimized===!1?"high":"balanced",n={dpr:(hs=(ks=s.initialQuality)==null?void 0:ks.dpr)!=null?hs:1,msaa:(Gs=(gi=s.initialQuality)==null?void 0:gi.msaa)!=null?Gs:!0,toneMappingExposure:(A=(ds=s.initialQuality)==null?void 0:ds.toneMappingExposure)!=null?A:1.24,motionBlurStrength:(se=(k=s.initialQuality)==null?void 0:k.motionBlurStrength)!=null?se:0,qualityTier:t},i={speedKmh:0,steerDeg:0,gear:"P",ignition:!0,doors:{linksvoor:!1,rechtsvoor:!1,linksachter:!1,rechtsachter:!1,motorkap:!1,achterbak:!1},seats:{bestuurder:!1,bijrijder:!1,linksachter:!1,middenachter:!1,rechtsachter:!1},pdc:{front:{left:"uit",center:"uit",right:"uit"},rear:{left:"uit",center:"uit",right:"uit"},sidesActive:!1},headlightMode:"auto",brake:!1,turn:"off",interiorLeds:!0,musicBeat:0,musicEnergy:0,stoplightGreen:!1,ambientMode:($=s.ambientMode)!=null?$:"night",rearCam:{viewIdx:1,showStaticGuides:!0,showBootLine:!0,transparent:!1,style:"studio-glow"}},r=new Es,o=new Ne(e.bgColor);r.background=o;let a=new Ln(34,430/470,.1,140),l=z_(r,i.ambientMode),c=(j=s.maxAnisotropy)!=null?j:2,u=ip(c,e.plate,e.carColor),d=u.root;d.materials={plateFace:u.materials.plateFace},u.updateGlowColors(e.glowPrimary,e.glowSecondary),u.contactShadow.visible=!0,u.contactShadow.scale.set(1.12,1.12,1);let h=hp(u.turntable);h.setVisible(!1);let f=sp(u.turntable,e.glowPrimary);f.group.visible=!1;let g=s.showMapMarker!==!1,v=new Vo(1.45,2.35,48),p=new Yt({uniforms:{uColor:{value:new Ne(e.glowPrimary)},uPulse:{value:0},uTime:{value:0}},vertexShader:V_,fragmentShader:W_,transparent:!0,depthWrite:!1,side:xt}),m=new X(v,p);m.name="AstraMapMarker",m.rotation.x=-Math.PI/2,m.position.y=.015,m.visible=!1,u.root.add(m);let E=new Map;u.root.traverse(H=>{var oe,ye,Ue;let ne=H;if(ne.isMesh&&ne.material){let Se=Array.isArray(ne.material)?ne.material:[ne.material];for(let Ye of Se){let Ke=Ye;"clearcoat"in Ke&&!E.has(Ye)&&E.set(Ye,{clearcoat:(oe=Ke.clearcoat)!=null?oe:0,clearcoatRoughness:(ye=Ke.clearcoatRoughness)!=null?ye:.08,sheen:(Ue=Ke.sheen)!=null?Ue:0})}}});function y(H){E.forEach((ne,oe)=>{let ye=oe;H==="high"?(ye.clearcoat=ne.clearcoat,ye.sheen=ne.sheen):(ye.clearcoat=0,ye.sheen=0)})}y(n.qualityTier);let _=(Be=u.turntable.getObjectByName("AstraCabinInterior"))!=null?Be:null,b=[],S=Object.keys(u.parts);for(let H=0;H<S.length;H++)u.parts[S[H]].pivot.traverse(ne=>{let oe=ne;oe.isMesh&&oe.material instanceof Yt&&(b.push(oe),oe.visible=!1)});let x=[],M=new Map;u.turntable.traverse(H=>{var ye,Ue,Se,Ye,Ke,nt;let ne=H;if(!ne.isMesh||!ne.material)return;let oe=Array.isArray(ne.material)?ne.material:[ne.material];for(let Qe=0;Qe<oe.length;Qe++){let et=oe[Qe];if(et instanceof nn&&((ye=et.transmission)!=null?ye:0)===0){let Oe=M.get(et);if(!Oe){let Lt=E.get(et),vt=(Se=(Ue=Lt==null?void 0:Lt.clearcoat)!=null?Ue:et.clearcoat)!=null?Se:0,hn=(Ke=(Ye=Lt==null?void 0:Lt.clearcoatRoughness)!=null?Ye:et.clearcoatRoughness)!=null?Ke:.08,Ht=!!et.transparent&&!!et.alphaMap&&et.opacity<.5;Oe=new kt({color:Ht?new Ne(1977406):et.color,map:et.map,alphaMap:et.alphaMap,alphaTest:et.alphaTest,normalMap:et.normalMap,roughnessMap:et.roughnessMap,metalnessMap:et.metalnessMap,roughness:Ht?.03:J.lerp(et.roughness,hn,vt*.7),metalness:Ht?.42:et.metalness,emissive:et.emissive,emissiveIntensity:et.emissiveIntensity,transparent:et.transparent,opacity:Ht?.74:et.opacity,side:et.side,envMapIntensity:Ht?2.3:((nt=et.envMapIntensity)!=null?nt:1)*(1+.5*vt),depthWrite:et.depthWrite}),M.set(et,Oe)}x.push({mesh:ne,index:Array.isArray(ne.material)?Qe:-1,physical:et,standard:Oe})}}});let C=(je=s.lod)!=null?je:"studio";function T(H){C=H;let ne=H==="map",oe=H!=="studio";if(_&&(_.visible=!ne),oe&&M.forEach((ye,Ue)=>ye.color.copy(Ue.color)),ne){for(let ye=0;ye<b.length;ye++)b[ye].visible=!1;u.contactShadow.visible=!1,m.visible=g}else{for(let ye=0;ye<b.length;ye++)b[ye].visible=!0;m.visible=!1}for(let ye=0;ye<x.length;ye++){let Ue=x[ye],Se=oe?Ue.standard:Ue.physical;Ue.index<0?Ue.mesh.material=Se:Ue.mesh.material[Ue.index]=Se}}C!=="studio"&&T(C),r.add(u.root);let w="showcase",D=430/470,O=!1,L=Object.keys(u.parts),F=new be,q=new P,z=new P,re=new ci,Y=0,te=0,V=0,ge=0,fe=0,W=0,ae=0,Te=0,Re=0,ve=0,Ve=0,pt=ha(i.pdc.front),_e=ha(i.pdc.rear),Ie=0,Ge=new P(...ga.showcase.pos),Q=new P(...ga.showcase.target),Z=ga.showcase.fov,B=new P,G=new P,ee=0,xe=new P().copy(Ge),me=new P().copy(Q),De=Z,ze=new P().copy(Ge),We=new P,N=new P().copy(Ge),st=new P().copy(Q),Je=new P,mt=new P().copy(Q),Me=Z,wt=0,$e=Z,it=0,I=0,R=!1,K=null,Ee=!1,he=null,Ae=null,He=null,ue=null,le=null,Pe=null,U=!1,pe=null,ce=!!s.envMap;s.envMap&&(r.environment=s.envMap);function Fe(H){ce||(ce=!0,pe=G_(H),r.environment=pe,r.environmentIntensity=bc[i.ambientMode].env)}function Ce(){if(K){let H=K;K=null,H()}}function Le(H,ne,oe){if(H==="gordels"||H==="belt"){let Ue=0,Se=1/0,Ye=-1/0,Ke=1/0,nt=-1/0,Qe=0,et=0,Oe=0;for(let dn=0;dn<zi.length;dn++){let gn=zi[dn];if(!i.seats[gn])continue;let[ht,At,Jt]=F_[gn];Se=Math.min(Se,ht),Ye=Math.max(Ye,ht),Ke=Math.min(Ke,Jt),nt=Math.max(nt,Jt),Qe+=ht,et+=At,Oe+=Jt,Ue++}if(Ue===0)return oe.set(0,.68,0),ne.set(4.8,1.95,5),gh(ne,oe,34,D,gp),34;let Lt=Qe/Ue,vt=et/Ue,hn=Oe/Ue,Ht=Math.hypot((Ye-Se)*.95,(nt-Ke)*1.05),zn=Math.abs(Lt)<.08?.42:Math.sign(Lt)*.48;return oe.set(Lt*.75,vt-.04,hn-.04),ne.set(Lt*.35+zn,vt+1.38+Ht*.62,hn+1.48+Ht*.85),gh(ne,oe,34,D,1.85),34}if(H==="deuren"||H==="door"){let Ue=dp[e.angle]||dp.hero;return Sc(Ue,D,ne,oe)}if(H==="signaal"||H==="pdc"){let Ue=fp[e.angle]||fp.hero;return Sc(Ue,D,ne,oe)}if(H==="rearcam"){let Ue=J.clamp(i.rearCam.viewIdx,0,pp.length-1),Se=pp[Ue];return Sc(Se,D,ne,oe)}let ye=ga[H]||ga.showcase;return Sc(ye,D,ne,oe)}function tt(H,ne,oe,ye,Ue,Se=!1){if(Ue||ye<=10){R=!1,Ee=!1,Ge.copy(H),Q.copy(ne),Z=oe,B.set(0,0,0),G.set(0,0,0),ee=0,we(),Se&&(O=!0,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,Ce());return}let Ye=Math.max(.05,ye/1e3);ze.copy(Ge),st.copy(Q),Me=Z,We.copy(B).multiplyScalar(Ye);let Ke=ze.distanceTo(H)*1.5+1;We.length()>Ke&&We.setLength(Ke),Je.copy(G).multiplyScalar(Ye),wt=J.clamp(ee*Ye,-20,20),N.copy(H),mt.copy(ne),$e=oe,it=Ye,I=0,R=!0,Ee=Se}function Mt(H,ne){De=Le(w,xe,me),tt(xe,me,De,H,ne,!1)}function we(){a.aspect=D,Math.abs(a.fov-Z)>.05?(a.fov=Z,a.updateProjectionMatrix()):Math.abs(a.aspect-D)>.001&&a.updateProjectionMatrix(),a.position.copy(Ge),a.lookAt(Q)}function rt(){let H=ha(i.pdc.front);pt.green.copy(H.green),pt.orange.copy(H.orange),pt.red.copy(H.red);let ne=ha(i.pdc.rear);_e.green.copy(ne.green),_e.orange.copy(ne.orange),_e.red.copy(ne.red),Ie=i.pdc.sidesActive?1:0}function _t(){let H=w==="rearcam"&&i.rearCam.transparent&&i.rearCam.viewIdx===0;for(let Ke of u.turntable.children)Ke===h.group||Ke===u.signals.group||Ke===u.seatbelts.group||Ke===f.group||Ke===u.contactShadow||(Ke.visible=!H);let ne=w==="belt"||w==="gordels",oe=w==="door"||w==="deuren"||w==="showcase",ye=w==="pdc"||w==="signaal",Ue=w==="rearcam",Se=w==="idle"||w==="nav_drive"||w==="stoplight"||w==="emergency"||w==="shutdown"||w==="interieur";if(!oe)for(let Ke=0;Ke<L.length;Ke++){let nt=L[Ke];i.doors[nt]=!1;let Qe=u.parts[nt];Qe.currentProgress=0,Qe.axis==="x"?Qe.pivot.rotation.x=Qe.closedAngle:Qe.pivot.rotation.y=Qe.closedAngle,Qe.glow.setIntensity(0)}if(!ne)for(let Ke=0;Ke<zi.length;Ke++){let nt=zi[Ke];i.seats[nt]=!1,u.seatbelts.seats[nt].currentAlert=0,u.seatbelts.updateSeat(nt,0,0,0)}h.setVisible(Ue);let Ye=mp(i.pdc.front)!=="uit"||mp(i.pdc.rear)!=="uit";u.signals.setVisible(ye||Ue&&(Ye||!H)),f.group.visible=Se&&!O,u.contactShadow.visible=!ne&&!H,O&&(u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),Ve=0,u.setCabinReveal(0))}function Xe(H){w==="rearcam"&&i.rearCam.transparent&&i.rearCam.viewIdx===0?(r.background=null,H.setClearColor(0,0)):(o.set(e.bgColor||"#000000"),r.background=o,H.setClearColor(o,1))}function Nt(H,ne){ne&&Xi(ne);let oe=Math.min(.05,Math.max(5e-4,H/1e3));Y+=oe;let ye=Math.abs(i.speedKmh),Ue=ye>.05?(i.gear==="R"?-1:1)*(ye/3.6):i.gear==="R"&&w==="rearcam"?-3:O?0:w==="emergency"?8.5:0;ge=J.damp(ge,Ue,5.5,oe),fe+=ge*oe,te+=ge*oe/ti;let Se=J.degToRad(J.clamp(i.steerDeg,-34,34));V=J.damp(V,Se,8.5,oe),u.setWheelMotion(te,V);let Ye=w==="shutdown"||!i.ignition,Ke=w==="stoplight",nt=w==="emergency",Qe=.42;i.headlightMode==="off"||Ye?Qe=0:i.headlightMode==="drl"?Qe=.38:i.headlightMode==="low"?Qe=.88:i.headlightMode==="high"?Qe=1.45:(w==="nav_drive"||Ke||nt)&&(Qe=.92);let et=J.clamp(i.musicBeat,0,1)*J.clamp(i.musicEnergy>0?i.musicEnergy:1,0,1);ve+=oe*(1.2+et*1.8);let Oe=Ye?0:Math.min(1,(Qe>.3?.82:.45)+et*.35),Lt=i.brake||Ke&&!i.stoplightGreen?1:0,vt=B_(Y),hn=0,Ht=0;if(i.turn==="hazard"?(hn=vt,Ht=vt):i.turn==="left"?hn=vt:(i.turn==="right"||i.turn==="auto"&&nt)&&(Ht=vt),u.setVehicleLights({headlights:Qe,taillights:Oe,brakeLights:Lt,turnLeft:hn,turnRight:Ht,interiorLeds:i.interiorLeds&&!Ye?Math.min(1,.88+et*.25):Ye&&i.interiorLeds?.08:0}),m.visible&&(p.uniforms.uPulse.value=et,p.uniforms.uTime.value=Y),O){u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1;return}let zn=Lt>.5&&ge>.5?.025:0;u.turntable.rotation.x=J.damp(u.turntable.rotation.x,zn,7,oe);let dn=w==="door"||w==="deuren"||w==="showcase";if(dn){let ht=w==="showcase"?14:12;u.turntable.rotation.y=(u.turntable.rotation.y+Math.PI*2/ht*oe)%(Math.PI*2),Re+=3*oe/ht;for(let At=0;At<L.length;At++){let Jt=L[At],Et=u.parts[Jt],Xt=i.doors[Jt]?1:0;Et.currentProgress=J.damp(Et.currentProgress,Xt,5.4,oe);let Vt=J.lerp(Et.closedAngle,Et.openAngle,Et.currentProgress);Et.axis==="x"?Et.pivot.rotation.x=Vt:Et.pivot.rotation.y=Vt;let Zi=J.smoothstep(Et.currentProgress,.04,.55);Et.glow.setIntensity(Zi),Et.glow.setPhase(Re);let zs=C!=="map"&&Zi>.01;Et.glow.coreMaterial.visible=zs,Et.glow.haloMaterial.visible=zs,Et.glow.panelAuraMaterial.visible=zs}}if(!dn&&w!=="pdc"&&w!=="signaal"){let ht=u.turntable.rotation.y,At=Math.atan2(Math.sin(-ht),Math.cos(-ht));u.turntable.rotation.y=ht+At*(1-Math.exp(-5.5*oe))}let gn=0;if(w==="belt"||w==="gordels"){ae+=oe*.9;let ht=!1;for(let At=0;At<zi.length;At++)if(i.seats[zi[At]]){ht=!0;break}gn=ht?1:0;for(let At=0;At<zi.length;At++){let Jt=zi[At],Et=u.seatbelts.seats[Jt],Xt=i.seats[Jt]?1:0;Et.currentAlert=J.damp(Et.currentAlert,Xt,5.5,oe),u.seatbelts.updateSeat(Jt,Et.currentAlert,ae,ht?1:0)}}else w==="interieur"&&(gn=.85);Ve=J.damp(Ve,gn,6,oe),u.setCabinReveal(Ve),(w==="pdc"||w==="signaal"||w==="rearcam")&&((w==="pdc"||w==="signaal")&&(u.turntable.rotation.y=(u.turntable.rotation.y+Math.PI*2/14*oe)%(Math.PI*2)),Te+=1.2*oe,ch(pt,i.pdc.front,9.5,oe),ch(_e,i.pdc.rear,9.5,oe),Ie=J.damp(Ie,i.pdc.sidesActive?1:0,9,oe),u.signals.update(pt,_e,Ie,Te),w==="rearcam"&&h.update({steeringDeg:J.radToDeg(V),mirrorHorizontal:i.rearCam.viewIdx===0,showStaticGuides:i.rearCam.showStaticGuides,showBootLine:i.rearCam.showBootLine,style:i.rearCam.style,phase:Te})),f.group.visible&&(nt&&(W+=oe),f.update({arrowVisibility:Ye?.25:1,arrowEnergy:Ye?.1:1,pulseRingProgress:0,roadVisibility:w==="nav_drive"||Ke||nt?1:0,scrollMeters:fe,stoplightVisibility:Ke?1:0,stoplightIsGreen:i.stoplightGreen?1:0,emergencyIntensity:nt?1:0,emergencyPhase:W,carLateralX:nt?-3.05:0,trajectoryVisibility:0,trajectoryDir:-1,steerRad:V,musicEnergy:i.musicEnergy,musicBeat:i.musicBeat,musicPhase:ve,timeSec:Y}))}function rn(H){if(!O){if(R){I+=H;let ne=Math.max(.05,it),oe=J.clamp(I/ne,0,1),ye=oe*oe,Ue=ye*oe,Se=2*Ue-3*ye+1,Ye=Ue-2*ye+oe,Ke=-2*Ue+3*ye,nt=6*ye-6*oe,Qe=3*ye-4*oe+1,et=-6*ye+6*oe,Oe=1/ne;if(Ge.set(Se*ze.x+Ye*We.x+Ke*N.x,Se*ze.y+Ye*We.y+Ke*N.y,Se*ze.z+Ye*We.z+Ke*N.z),B.set((nt*ze.x+Qe*We.x+et*N.x)*Oe,(nt*ze.y+Qe*We.y+et*N.y)*Oe,(nt*ze.z+Qe*We.z+et*N.z)*Oe),Q.set(Se*st.x+Ye*Je.x+Ke*mt.x,Se*st.y+Ye*Je.y+Ke*mt.y,Se*st.z+Ye*Je.z+Ke*mt.z),G.set((nt*st.x+Qe*Je.x+et*mt.x)*Oe,(nt*st.y+Qe*Je.y+et*mt.y)*Oe,(nt*st.z+Qe*Je.z+et*mt.z)*Oe),Z=Se*Me+Ye*wt+Ke*$e,ee=(nt*Me+Qe*wt+et*$e)*Oe,oe>=1&&(R=!1,B.set(0,0,0),G.set(0,0,0),ee=0,Ee)){Ee=!1,O=!0,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,Ce();return}}else if(w==="belt"||w==="gordels"){De=Le(w,xe,me);let ne=!1;for(let ye=0;ye<zi.length;ye++)if(i.seats[zi[ye]]){ne=!0;break}let oe=ne?Math.sin(ae*.7)*.08:0;Ge.x=J.damp(Ge.x,xe.x+oe,6.2,H),Ge.y=J.damp(Ge.y,xe.y,6.2,H),Ge.z=J.damp(Ge.z,xe.z,6.2,H),Q.x=J.damp(Q.x,me.x,6.5,H),Q.y=J.damp(Q.y,me.y,6.5,H),Q.z=J.damp(Q.z,me.z,6.5,H)}we()}}function ii(H,ne){let oe=Math.max(2,Math.floor(H*n.dpr)),ye=Math.max(2,Math.floor(ne*n.dpr));if(!(he&&he.width===oe&&he.height===ye)&&(he==null||he.dispose(),Ae==null||Ae.dispose(),he=new Hn(oe,ye,{minFilter:pn,magFilter:pn}),Ae=new Hn(oe,ye,{minFilter:pn,magFilter:pn}),U=!1,!He)){He=new Es,ue=new js(-1,1,1,-1,0,1),le=new Yt({uniforms:{uCurrentTex:{value:null},uPrevTex:{value:null},uBlend:{value:0}},vertexShader:X_,fragmentShader:q_,depthTest:!1,depthWrite:!1}),Pe=new bn(2,2);let Ue=new X(Pe,le);He.add(Ue)}}function cs(H){Nt(H),rn(Math.min(.05,Math.max(5e-4,H/1e3)))}function us(H,ne,oe,ye){Fe(H);let Ue=Math.min(.05,Math.max(5e-4,ne/1e3));Nt(ne),rn(Ue),Xe(H);let Se=J.clamp(n.motionBlurStrength,0,1),Ye=J.clamp(Math.abs(ge)/18,.2,1),Ke=Se*Ye*.72;if(Ke<=.01||w==="rearcam"&&i.rearCam.transparent){U=!1,H.render(r,a);return}H.getSize(F);let nt=oe||F.x||430,Qe=ye||F.y||470;if(ii(nt,Qe),!he||!Ae||!He||!ue||!le){H.render(r,a);return}let et=H.getRenderTarget();H.setRenderTarget(he),H.render(r,a),le.uniforms.uCurrentTex.value=he.texture,le.uniforms.uPrevTex.value=U?Ae.texture:he.texture,le.uniforms.uBlend.value=U?Ke:0,H.setRenderTarget(et),H.render(He,ue);let Oe=Ae;Ae=he,he=Oe,U=!0}function Ns(H){i.doors.linksvoor=!!Number(H[0]),i.doors.rechtsvoor=!!Number(H[1]),i.doors.linksachter=!!Number(H[2]),i.doors.rechtsachter=!!Number(H[3]),i.doors.motorkap=!!Number(H[4]),i.doors.achterbak=!!Number(H[5])}function Vi(H){i.seats.bestuurder=!!Number(H[0]),i.seats.bijrijder=!!Number(H[1]),i.seats.linksachter=!!Number(H[2]),i.seats.middenachter=!!Number(H[3]),i.seats.rechtsachter=!!Number(H[4])}function Wi(H){i.pdc.front={left:so(H[0]),center:so(H[1]),right:so(H[2])},i.pdc.rear={left:so(H[3]),center:so(H[4]),right:so(H[5])},i.pdc.sidesActive=!!Number(H[6])}function si(H,ne=!1){var ye,Ue,Se,Ye,Ke,nt,Qe,et,Oe,Lt;let oe=Number((ye=H[0])!=null?ye:0);i.steerDeg=J.clamp(oe/10,-34,34),ne&&(V=J.degToRad(i.steerDeg)),Wi([(Ue=H[1])!=null?Ue:0,(Se=H[2])!=null?Se:0,(Ye=H[3])!=null?Ye:0,(Ke=H[4])!=null?Ke:0,(nt=H[5])!=null?nt:0,(Qe=H[6])!=null?Qe:0,(et=H[7])!=null?et:0]),i.rearCam.viewIdx=Number((Oe=H[8])!=null?Oe:1),i.rearCam.showStaticGuides=H[9]===void 0?!0:!!Number(H[9]),i.rearCam.showBootLine=H[10]===void 0?!0:!!Number(H[10]),i.rearCam.transparent=!!Number((Lt=H[11])!=null?Lt:0),i.rearCam.style=H[12]===0?"oem":"studio-glow"}function Xi(H){H.speedKmh!==void 0&&(i.speedKmh=H.speedKmh),H.steerDeg!==void 0&&(i.steerDeg=H.steerDeg),H.gear!==void 0&&(i.gear=H.gear),H.ignition!==void 0&&(i.ignition=H.ignition),H.doors&&Object.assign(i.doors,H.doors),H.seats&&Object.assign(i.seats,H.seats),H.pdc&&(H.pdc.front&&Object.assign(i.pdc.front,H.pdc.front),H.pdc.rear&&Object.assign(i.pdc.rear,H.pdc.rear),H.pdc.sidesActive!==void 0&&(i.pdc.sidesActive=H.pdc.sidesActive)),H.headlightMode!==void 0&&(i.headlightMode=H.headlightMode),H.brake!==void 0&&(i.brake=H.brake),H.turn!==void 0&&(i.turn=H.turn),H.interiorLeds!==void 0&&(i.interiorLeds=H.interiorLeds),H.musicBeat!==void 0&&(i.musicBeat=H.musicBeat),H.musicEnergy!==void 0&&(i.musicEnergy=H.musicEnergy),H.stoplightGreen!==void 0&&(i.stoplightGreen=H.stoplightGreen),H.ambientMode!==void 0&&H.ambientMode!==i.ambientMode&&(i.ambientMode=H.ambientMode,l.setAmbient(i.ambientMode)),H.rearCam&&Object.assign(i.rearCam,H.rearCam)}function Us(H,ne,oe){var Ye,Ke;Ce();let ye=w;w=H,ne&&(ne.state&&Xi(ne.state),Array.isArray(ne.doors)&&Ns(ne.doors),Array.isArray(ne.seats)&&Vi(ne.seats),Array.isArray(ne.pdc)&&Wi(ne.pdc),Array.isArray(ne.rearcam)&&si(ne.rearcam,!0)),_t(),(w==="pdc"||w==="signaal"||w==="rearcam")&&rt();let Ue=(Ye=oe==null?void 0:oe.snapCamera)!=null?Ye:!1,Se=(Ke=oe==null?void 0:oe.durationMs)!=null?Ke:Ue?0:1600;Mt(Se,!!Ue)}function Os(H){Object.assign(e,H),u.updateCarColor(e.carColor),u.updateGlowColors(e.glowPrimary,e.glowSecondary),u.updatePlateText(e.plate),f.setAccentColor(e.glowPrimary),De=Le(w,xe,me),R||(Ge.copy(xe),Q.copy(me),Z=De,we())}function qi(H){H.dpr!==void 0&&(n.dpr=J.clamp(H.dpr,.5,2)),H.msaa!==void 0&&(n.msaa=H.msaa),H.toneMappingExposure!==void 0&&(n.toneMappingExposure=J.clamp(H.toneMappingExposure,.6,2)),H.motionBlurStrength!==void 0&&(n.motionBlurStrength=J.clamp(H.motionBlurStrength,0,1),n.motionBlurStrength<=.01&&(U=!1)),H.qualityTier!==void 0&&H.qualityTier!==n.qualityTier&&(n.qualityTier=H.qualityTier,y(n.qualityTier))}function Yi(H,ne,oe){if(Array.isArray(H.position)?ne.set(H.position[0],H.position[1],H.position[2]):ne.copy(H.position),H.target){Array.isArray(H.target)?oe.set(H.target[0],H.target[1],H.target[2]):oe.copy(H.target);return}Array.isArray(H.quaternion)?re.set(H.quaternion[0],H.quaternion[1],H.quaternion[2],H.quaternion[3]):re.copy(H.quaternion),q.set(0,0,-4.5).applyQuaternion(re),oe.copy(ne).add(q)}function pi(H){Fe(H);let ne=h.group.visible,oe=u.signals.group.visible,ye=u.seatbelts.group.visible,Ue=f.group.visible;h.setVisible(!0),u.signals.setVisible(!0),u.seatbelts.group.visible=!0,f.group.visible=!0,H.compile(r,a),h.setVisible(ne),u.signals.setVisible(oe),u.seatbelts.group.visible=ye,f.group.visible=Ue}return{rig:d,station:u,rearCam:h,headunitStage:f,mapMarker:m,studioScene:r,studioCamera:a,state:i,prefs:e,quality:n,update:Nt,stepScene:cs,getCameraTarget:()=>Q,renderStudio:us,mode:Us,getActiveMode:()=>w,setState:Xi,setStyle:Os,setQuality:qi,setLod:T,setAmbientMode:H=>{i.ambientMode=H,l.setAmbient(H),r.environmentIntensity=bc[H].env},setMapMarkerVisible:H=>{g=H,m.visible=H&&C==="map"},setAspect:H=>{H>.1&&(D=H,De=Le(w,xe,me),R||(Ge.copy(xe),Q.copy(me),Z=De),we())},setDoorsArray:Ns,setSeatsArray:Vi,setPdcArray:Wi,setRearCamArray:si,handoverCamera:(H,ne)=>(Ce(),!ne||(H!=null?H:0)<=0?(O=!0,R=!1,Ee=!1,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,T("map"),Promise.resolve()):(O=!1,Yi(ne,q,z),new Promise(oe=>{K=()=>{T("map"),oe()},tt(q,z,ne.fov||Z,H!=null?H:1600,!1,!0)}))),takeBackCamera:(H=1600,ne)=>{Ce(),O=!1,T("studio"),ne&&(Yi(ne,Ge,Q),Z=ne.fov||Z,B.set(0,0,0),G.set(0,0,0),ee=0,we()),Mt(H,H<=0)},applyClearState:Xe,warm:pi,compileStudio:pi,dispose:()=>{Ce(),M.forEach(H=>H.dispose()),v.dispose(),p.dispose(),he==null||he.dispose(),Ae==null||Ae.dispose(),le==null||le.dispose(),Pe==null||Pe.dispose(),pe==null||pe.dispose(),h.dispose(),f.dispose(),u.dispose()}}}var vp={linksvoor:"LV",rechtsvoor:"RV",linksachter:"LA",rechtsachter:"RA",motorkap:"KAP",achterbak:"KLEP"},Y_=["bestuurder","bijrijder","linksachter","middenachter","rechtsachter"],Z_={bestuurder:"LV",bijrijder:"RV",linksachter:"LA",middenachter:"MA",rechtsachter:"RA"};function Ep(s){return s.left==="rood"||s.center==="rood"||s.right==="rood"?"rood":s.left==="oranje"||s.center==="oranje"||s.right==="oranje"?"oranje":s.left==="groen"||s.center==="groen"||s.right==="groen"?"groen":"uit"}var lt=null,An=null,Kn=!0,pr=0,xh=0;function Tc(){var t,n;if(!lt)return;let e=lt.getActiveMode()==="rearcam"&&lt.state.rearCam.transparent&&lt.state.rearCam.viewIdx===0;(t=document.getElementById("backdrop"))==null||t.classList.toggle("transparent",e),(n=document.getElementById("stage-card"))==null||n.classList.toggle("transparent",e)}function Hs(){let s=document.getElementById("stage-pills");if(!s||!lt)return;let e=lt.getActiveMode(),t=e==="rearcam"&&lt.state.rearCam.transparent&&lt.state.rearCam.viewIdx===0,n=e==="showcase"||e==="idle"||e==="nav_drive"||e==="shutdown"||t||!lt.prefs.showPills;if(s.classList.toggle("hidden",n),!n){if(s.innerHTML="",e==="door"||e==="deuren")Object.keys(vp).forEach(i=>{let r=document.createElement("span");r.className=lt.state.doors[i]?"pill active":"pill",r.textContent=vp[i],s.appendChild(r)});else if(e==="belt"||e==="gordels")Y_.forEach(i=>{let r=document.createElement("span");r.className=lt.state.seats[i]?"pill active":"pill",r.textContent=Z_[i],s.appendChild(r)});else if(e==="pdc"||e==="signaal"||e==="rearcam"){let i=Ep(lt.state.pdc.front),r=Ep(lt.state.pdc.rear),o=lt.state.pdc.sidesActive&&(i!=="uit"||r!=="uit"),a=e==="rearcam"?[{label:`${Math.round(lt.state.steerDeg)}\xB0`,state:Math.abs(lt.state.steerDeg)>3?"warn":"uit"},{label:"ACHTER",state:r},{label:"VOOR",state:i}]:[{label:"VOOR",state:i},{label:"ACHTER",state:r},{label:"ZIJ",state:o?"on":"uit"}];for(let l of a){let c=document.createElement("span"),u="pill";l.state==="rood"||l.state==="on"?u+=" active":l.state==="oranje"||l.state==="warn"?u+=" warn":l.state==="groen"&&(u+=" ok"),c.className=u,c.textContent=l.label,s.appendChild(c)}}}}function Ds(){Kn||pr!==0||(xh=performance.now(),pr=requestAnimationFrame(_p))}function J_(){pr!==0&&(cancelAnimationFrame(pr),pr=0)}function vh(s=16){!lt||!An||lt.renderStudio(An,s)}function _p(){if(pr=0,Kn||!lt||!An)return;let s=performance.now(),e=Math.min(33,Math.max(1,s-xh));xh=s,lt.renderStudio(An,e),pr=requestAnimationFrame(_p)}var fi=window;function K_(){var s,e;try{let t=(e=(s=fi.AstraStageBridge)==null?void 0:s.pullInitialState)==null?void 0:e.call(s);if(!t)return{};let n=JSON.parse(t),i={mode:n.mode,prefs:n.style,paused:n.paused};return Array.isArray(n.args)&&(n.mode==="door"||n.mode==="deuren"||n.mode==="showcase"?i.args={doors:n.args}:n.mode==="belt"||n.mode==="gordels"?i.args={seats:n.args}:n.mode==="pdc"||n.mode==="signaal"?i.args={pdc:n.args}:n.mode==="rearcam"&&(i.args={rearcam:n.args})),i}catch(t){return console.warn("[astra3d] bridge parse skipped",t),{}}}fi.__mode=(s,e,t)=>{lt&&(lt.mode(s,e,t),Tc(),Hs(),vh(),Kn||Ds())};fi.__setState=s=>{lt&&(lt.setState(s),Hs(),Kn||Ds())};fi.__setQuality=s=>{!lt||!An||(lt.setQuality(s),s.dpr!==void 0&&An.setPixelRatio(lt.quality.dpr),s.toneMappingExposure!==void 0&&(An.toneMappingExposure=lt.quality.toneMappingExposure))};fi.__setDoors=(s,e,t,n,i,r)=>{lt&&(lt.setDoorsArray([s,e,t,n,i,r]),Kn=!1,Hs(),Ds())};fi.__setSeatbelts=(s,e,t,n,i)=>{lt&&(lt.setSeatsArray([s,e,t,n,i]),Kn=!1,Hs(),Ds())};fi.__setPdc=(s,e,t,n,i,r,o)=>{lt&&(lt.setPdcArray([s,e,t,n,i,r,o]),Kn=!1,Hs(),Ds())};fi.__setRearCam=(s,e,t,n,i,r,o,a,l,c,u,d,h)=>{if(!lt)return;let f=lt.state.rearCam.viewIdx,g=lt.state.rearCam.transparent;lt.setRearCamArray([s,e,t,n,i,r,o,a,l,c,u,d,h],!1),Kn=!1,g!==lt.state.rearCam.transparent&&(Tc(),lt.applyClearState(An)),f!==lt.state.rearCam.viewIdx&&lt.mode("rearcam",void 0,{snapCamera:!0,durationMs:0}),Hs(),Ds()};fi.__setStyle=s=>{!lt||!An||(lt.setStyle(s),lt.applyClearState(An),Tc(),Hs(),vh())};fi.__playEnter=()=>{let s=document.getElementById("backdrop");s&&(s.classList.remove("open"),s.offsetWidth,requestAnimationFrame(()=>s.classList.add("open")))};fi.__setPaused=s=>{Kn=!!s;let e=document.getElementById("backdrop");Kn?(J_(),e&&e.classList.remove("open")):(e&&!e.classList.contains("open")&&e.classList.add("open"),vh(),Ds())};function $_(){let s=document.getElementById("canvas-wrap");if(!s)return;let e=K_();typeof e.paused=="boolean"&&(Kn=e.paused);let t=new hc({antialias:!0,alpha:!0,powerPreference:"high-performance"});t.outputColorSpace=Ft,t.toneMapping=$o,t.toneMappingExposure=1.24,t.setPixelRatio(1),t.shadowMap.enabled=!1,An=t;let n=s.clientWidth||430,i=s.clientHeight||470;t.setSize(n,i,!1),t.domElement.style.width="100%",t.domElement.style.height="100%",t.domElement.style.display="block",s.appendChild(t.domElement);let r=Math.min(2,t.capabilities.getMaxAnisotropy());lt=xp({maxAnisotropy:r,initialPrefs:e.prefs,mobileOptimized:!0,lod:"mapScene"}),lt.setAspect(n/i),e.mode&&lt.mode(e.mode,e.args,{snapCamera:!0,durationMs:0}),Tc(),Hs(),lt.compileStudio(t),lt.renderStudio(t,16,n,i),new ResizeObserver(()=>{let c=s.clientWidth,u=s.clientHeight;c>0&&u>0&&lt&&An&&(lt.setAspect(c/u),An.setSize(c,u,!1),Kn||lt.renderStudio(An,16,c,u))}).observe(s);let a="",l=()=>{let c=null;try{c=localStorage.getItem("astra.ambient")}catch{}let u=c==="day"||c==="dusk"||c==="night"?c:"night";u===a||!lt||!An||(a=u,lt.setAmbientMode(u),An.toneMappingExposure=bc[u].exposure,Kn||lt.renderStudio(An,16))};l(),window.addEventListener("storage",c=>{c.key==="astra.ambient"&&l()}),setInterval(l,1e4),fi.__stageReady=!0,console.log("[astra3d] stage ready"),Kn||Ds()}$_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
