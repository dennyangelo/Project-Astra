self.__ASTRA_POLY="(function(){\nfunction at(n){n=Math.trunc(n)||0;if(n<0)n+=this.length;return n<0||n>=this.length?undefined:this[n];}\n[Array,String,Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array].forEach(function(C){if(!C.prototype.at)Object.defineProperty(C.prototype,'at',{value:at,writable:true,configurable:true});});\nif(!Object.hasOwn)Object.hasOwn=function(o,k){return Object.prototype.hasOwnProperty.call(o,k);};\nif(!String.prototype.replaceAll)String.prototype.replaceAll=function(a,b){return typeof a==='string'?this.split(a).join(b):this.replace(a,b);};\nif(!Promise.allSettled)Promise.allSettled=function(ps){return Promise.all(Array.from(ps,function(p){return Promise.resolve(p).then(function(v){return{status:'fulfilled',value:v};},function(e){return{status:'rejected',reason:e};});}));};\nif(typeof globalThis.FinalizationRegistry!=='function')globalThis.FinalizationRegistry=function(){this.register=function(){};this.unregister=function(){return false;};};\nif(typeof globalThis.WeakRef!=='function')globalThis.WeakRef=function(t){this.deref=function(){return t;};};\n[typeof CanvasRenderingContext2D!=='undefined'&&CanvasRenderingContext2D,typeof OffscreenCanvasRenderingContext2D!=='undefined'&&OffscreenCanvasRenderingContext2D,typeof Path2D!=='undefined'&&Path2D].forEach(function(C){if(C&&!C.prototype.roundRect)C.prototype.roundRect=function(x,y,w,h,r){r=Array.isArray(r)?(r[0]||0):(r||0);r=Math.max(0,Math.min(r,Math.abs(w)/2,Math.abs(h)/2));this.moveTo(x+r,y);this.lineTo(x+w-r,y);this.quadraticCurveTo(x+w,y,x+w,y+r);this.lineTo(x+w,y+h-r);this.quadraticCurveTo(x+w,y+h,x+w-r,y+h);this.lineTo(x+r,y+h);this.quadraticCurveTo(x,y+h,x,y+h-r);this.lineTo(x,y+r);this.quadraticCurveTo(x,y,x+r,y);this.closePath();};});\nif(typeof Element!=='undefined'&&!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(){while(this.firstChild)this.removeChild(this.firstChild);this.append.apply(this,arguments);};\nif(typeof globalThis.structuredClone!=='function')globalThis.structuredClone=function(v){return JSON.parse(JSON.stringify(v));};\n})();";(0,eval)(self.__ASTRA_POLY);
(()=>{var od=0,hu=1,ad=2;var $o=1,ld=2,zr=3,Cs=0,Rn=1,xt=2,js=0,wn=1,An=2,du=3,fu=4,cd=5;var Qs=100,ud=101,hd=102,dd=103,fd=104,pd=200,md=201,gd=202,xd=203,pu=204,mu=205,vd=206,Ed=207,_d=208,yd=209,Md=210,Sd=211,bd=212,Td=213,Rd=214,Va=0,Wa=1,Xa=2,Ir=3,qa=4,Ya=5,Za=6,Ja=7,Ml=0,wd=1,Ad=2,Ni=0,gu=1,xu=2,vu=3,jo=4,Eu=5,_u=6,yu=7;var Mu=300,er=301,Vr=302,Sl=303,bl=304,Xn=1e3,Pi=1001,Ka=1002,_n=1003,Cd=1004;var Qo=1005;var pn=1006,Tl=1007;var is=1008;var qn=1009,Su=1010,bu=1011,Wr=1012,Rl=1013,Mi=1014,hi=1015,Si=1016,wl=1017,Al=1018,tr=1020,Tu=35902,Ru=35899,wu=1021,Au=1022,bi=1023,Qi=1026,ss=1027,Cl=1028,Pl=1029,Ps=1030,Il=1031;var Ll=1033,ea=33776,ta=33777,na=33778,ia=33779,Hl=35840,Dl=35841,Nl=35842,Ul=35843,Ol=36196,Fl=37492,Bl=37496,kl=37488,Gl=37489,sa=37490,zl=37491,Vl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,Zl=37813,Jl=37814,Kl=37815,$l=37816,jl=37817,Ql=37818,ec=37819,tc=37820,nc=37821,ic=36492,sc=36494,rc=36495,oc=36283,ac=36284,ra=36285,lc=36286;var _o=2300,$a=2301,Ga=2302,eu=2303,tu=2400,nu=2401,iu=2402;var Pd=3200;var oa=0,Id=1,Nn="",Ft="srgb",yo="srgb-linear",Mo="linear",Xt="srgb";var za=7680;var Ld=519,Hd=512,Dd=513,Nd=514,Cu=515,Ud=516,Od=517,Pu=518,Iu=519,Fd=35044,aa=35048;var Lu="300 es",li=2e3,Lr=2001;function Sp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function bp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function So(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bd(){let s=So("canvas");return s.style.display="block",s}var Ah={},Hr=null;function Hu(...s){let e="THREE."+s.shift();Hr?Hr("log",e,...s):console.log(e,...s)}function kd(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ft(...s){s=kd(s);let e="THREE."+s.shift();if(Hr)Hr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function gt(...s){s=kd(s);let e="THREE."+s.shift();if(Hr)Hr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function qs(...s){let e=s.join(" ");e in Ah||(Ah[e]=!0,ft(...s))}function Gd(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zd={[Va]:Va,[Xa]:Za,[qa]:qa,[Ir]:Ya,[Wa]:Wa,[Za]:Xa,[Ja]:Ja,[Ya]:Ir},Li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ch=1234567,go=Math.PI/180,Dr=180/Math.PI;function nr(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Ct(s,e,t){return Math.max(e,Math.min(t,s))}function Du(s,e){return(s%e+e)%e}function Tp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Rp(s,e,t){return s!==e?(t-s)/(e-s):0}function xo(s,e,t){return(1-t)*s+t*e}function wp(s,e,t,n){return xo(s,e,1-Math.exp(-t*n))}function Ap(s,e=1){return e-Math.abs(Du(s,e*2)-e)}function Cp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Pp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ip(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Lp(s,e){return s+Math.random()*(e-s)}function Hp(s){return s*(.5-Math.random())}function Dp(s){s!==void 0&&(Ch=s);let e=Ch+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Np(s){return s*go}function Up(s){return s*Dr}function Op(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Fp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Nu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bp(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*d,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*u,a*c);break;default:ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Uu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(s,e){if(e.constructor===Float32Array)return s;let t=Uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Wd(s,e){if(e.constructor===Float32Array)return s;let t=Uu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var J={DEG2RAD:go,RAD2DEG:Dr,generateUUID:nr,clamp:Ct,euclideanModulo:Du,mapLinear:Tp,inverseLerp:Rp,lerp:xo,damp:wp,pingpong:Ap,smoothstep:Cp,smootherstep:Pp,randInt:Ip,randFloat:Lp,randFloatSpread:Hp,seededRandom:Dp,degToRad:Np,radToDeg:Up,isPowerOfTwo:Op,ceilPowerOfTwo:Fp,floorPowerOfTwo:Nu,setQuaternionFromProperEuler:Bp,normalize:Wd,denormalize:Vd},zu=class zu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zu.prototype.isVector2=!0;var Te=zu,ci=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(d!==v||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*v;p<0&&(h=-h,f=-f,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let E=Math.acos(p),y=Math.sin(E);m=Math.sin(m*E)/y,a=Math.sin(a*E)/y,l=l*m+h*a,c=c*m+f*a,u=u*m+g*a,d=d*m+v*a}else{l=l*m+h*a,c=c*m+f*a,u=u*m+g*a,d=d*m+v*a;let E=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=E,c*=E,u*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-a*f,e[t+2]=c*g+u*f+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vu=class Vu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ph.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vu.prototype.isVector3=!0;var P=Vu,Ic=new P,Ph=new ci,Wu=class Wu{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],v=i[0],p=i[3],m=i[6],E=i[1],y=i[4],_=i[7],b=i[2],S=i[5],x=i[8];return r[0]=o*v+a*E+l*b,r[3]=o*p+a*y+l*S,r[6]=o*m+a*_+l*x,r[1]=c*v+u*E+d*b,r[4]=c*p+u*y+d*S,r[7]=c*m+u*_+d*x,r[2]=h*v+f*E+g*b,r[5]=h*p+f*y+g*S,r[8]=h*m+f*_+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,g=t*d+n*h+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=h*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return qs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return qs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return qs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Wu.prototype.isMatrix3=!0;var Et=Wu,Lc=new Et,Ih=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let s={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xt&&(i.r=ji(i.r),i.g=ji(i.g),i.b=ji(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xt&&(i.r=Pr(i.r),i.g=Pr(i.g),i.b=Pr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Nn?Mo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yo]:{primaries:e,whitePoint:n,transfer:Mo,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:Xt,toXYZ:Ih,fromXYZ:Lh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),s}var Ut=kp();function ji(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var gr,ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=So("canvas")),gr.width=e.width,gr.height=e.height;let i=gr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=So("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ji(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ji(t[n]/255)*255):t[n]=ji(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gp=0,Nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Hc(i[o].image)):r.push(Hc(i[o]))}else r=Hc(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ja.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var zp=0,Dc=new P,Gn=class s extends Li{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Pi,i=Pi,r=pn,o=is,a=bi,l=qn,c=s.DEFAULT_ANISOTROPY,u=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=nr(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case Pi:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case Pi:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Mu;Gn.DEFAULT_ANISOTROPY=1;var Xu=class Xu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,b=(m+1)/2,S=(u+h)/4,x=(d+v)/4,M=(g+p)/4;return y>_&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=x/n):_>b?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=M/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=x/r,i=M/r),this.set(n,i,r,t),this}let E=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(d-v)/E,this.z=(h-u)/E,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xu.prototype.isVector4=!0;var an=Xu,Qa=class extends Li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Qa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bo=class extends Gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends Gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var yl=class yl{constructor(e,t,n,i,r,o,a,l,c,u,d,h,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,d,h,f,g,v,p)}set(e,t,n,i,r,o,a,l,c,u,d,h,f,g,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,v=c*d;t[0]=h-v*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,v=a*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+v,t[1]=l*d,t[5]=v*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-v*d}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+v,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=v*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Wp)}lookAt(e,t,n){let i=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ms.crossVectors(n,Qn),ms.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ms.crossVectors(n,Qn)),ms.normalize(),va.crossVectors(Qn,ms),i[0]=ms.x,i[4]=va.x,i[8]=Qn.x,i[1]=ms.y,i[5]=va.y,i[9]=Qn.y,i[2]=ms.z,i[6]=va.z,i[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],E=n[3],y=n[7],_=n[11],b=n[15],S=i[0],x=i[4],M=i[8],C=i[12],T=i[1],A=i[5],I=i[9],O=i[13],L=i[2],F=i[6],q=i[10],G=i[14],re=i[3],Z=i[7],Q=i[11],V=i[15];return r[0]=o*S+a*T+l*L+c*re,r[4]=o*x+a*A+l*F+c*Z,r[8]=o*M+a*I+l*q+c*Q,r[12]=o*C+a*O+l*G+c*V,r[1]=u*S+d*T+h*L+f*re,r[5]=u*x+d*A+h*F+f*Z,r[9]=u*M+d*I+h*q+f*Q,r[13]=u*C+d*O+h*G+f*V,r[2]=g*S+v*T+p*L+m*re,r[6]=g*x+v*A+p*F+m*Z,r[10]=g*M+v*I+p*q+m*Q,r[14]=g*C+v*O+p*G+m*V,r[3]=E*S+y*T+_*L+b*re,r[7]=E*x+y*A+_*F+b*Z,r[11]=E*M+y*I+_*q+b*Q,r[15]=E*C+y*O+_*G+b*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],E=l*f-c*h,y=a*f-c*d,_=a*h-l*d,b=o*f-c*u,S=o*h-l*u,x=o*d-a*u;return t*(v*E-p*y+m*_)-n*(g*E-p*b+m*S)+i*(g*y-v*b+m*x)-r*(g*_-v*S+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],E=t*a-n*o,y=t*l-i*o,_=t*c-r*o,b=n*l-i*a,S=n*c-r*a,x=i*c-r*l,M=u*v-d*g,C=u*p-h*g,T=u*m-f*g,A=d*p-h*v,I=d*m-f*v,O=h*m-f*p,L=E*O-y*I+_*A+b*T-S*C+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return e[0]=(a*O-l*I+c*A)*F,e[1]=(i*I-n*O-r*A)*F,e[2]=(v*x-p*S+m*b)*F,e[3]=(h*S-d*x-f*b)*F,e[4]=(l*T-o*O-c*C)*F,e[5]=(t*O-i*T+r*C)*F,e[6]=(p*_-g*x-m*y)*F,e[7]=(u*x-h*_+f*y)*F,e[8]=(o*I-a*T+c*M)*F,e[9]=(n*T-t*I-r*M)*F,e[10]=(g*S-v*_+m*E)*F,e[11]=(d*_-u*S-f*E)*F,e[12]=(a*C-o*A-l*M)*F,e[13]=(t*A-n*C+i*M)*F,e[14]=(v*y-g*b-p*E)*F,e[15]=(u*b-d*y+h*E)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,g=r*d,v=o*u,p=o*d,m=a*d,E=l*c,y=l*u,_=l*d,b=n.x,S=n.y,x=n.z;return i[0]=(1-(v+m))*b,i[1]=(f+_)*b,i[2]=(g-y)*b,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(h+m))*S,i[6]=(p+E)*S,i[7]=0,i[8]=(g+y)*x,i[9]=(p-E)*x,i[10]=(1-(h+v))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(i[0],i[1],i[2]).length(),a=xr.set(i[4],i[5],i[6]).length(),l=xr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),xi.copy(this);let c=1/o,u=1/a,d=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=u,xi.elements[5]*=u,xi.elements[6]*=u,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=li,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===li)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Lr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=li,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===li)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===Lr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};yl.prototype.isMatrix4=!0;var Vt=yl,xr=new P,xi=new Vt,Vp=new P(0,0,0),Wp=new P(1,1,1),ms=new P,va=new P,Qn=new P,Hh=new Vt,Dh=new ci,Hi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var To=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xp=0,Nh=new P,vr=new ci,Yi=new Vt,Ea=new P,lo=new P,qp=new P,Yp=new ci,Uh=new P(1,0,0),Oh=new P(0,1,0),Fh=new P(0,0,1),Bh={type:"added"},Zp={type:"removed"},Er={type:"childadded",child:null},Nc={type:"childremoved",child:null},mn=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Hi,n=new ci,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Et}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(Uh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Nh.copy(e).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(lo,Ea,this.up):Yi.lookAt(Ea,lo,this.up),this.quaternion.setFromRotationMatrix(Yi),i&&(Yi.extractRotation(i.matrixWorld),vr.setFromRotationMatrix(Yi),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bh),Er.child=e,this.dispatchEvent(Er),Er.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zp),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bh),Er.child=e,this.dispatchEvent(Er),Er.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,e,qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lo,Yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new P(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pt=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},_a={h:0,s:0,l:0};function Uc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ut.workingColorSpace){if(e=Du(e,1),t=Ct(t,0,1),n=Ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Uc(o,r,e+1/3),this.g=Uc(o,r,e),this.b=Uc(o,r,e-1/3)}return Ut.colorSpaceToWorking(this,i),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=Xd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return Ut.workingToColorSpace(Ln.copy(this),e),Math.round(Ct(Ln.r*255,0,255))*65536+Math.round(Ct(Ln.g*255,0,255))*256+Math.round(Ct(Ln.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,i=Ln.g,r=Ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Ft){Ut.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,i=Ln.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(_a);let n=xo(gs.h,_a.h,t),i=xo(gs.s,_a.s,t),r=xo(gs.l,_a.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Ue;Ue.NAMES=Xd;var ys=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},vi=new P,Zi=new P,Oc=new P,Ji=new P,_r=new P,yr=new P,kh=new P,Fc=new P,Bc=new P,kc=new P,Gc=new an,zc=new an,Vc=new an,_s=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vi.subVectors(e,t),i.cross(vi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){vi.subVectors(i,t),Zi.subVectors(n,t),Oc.subVectors(e,t);let o=vi.dot(vi),a=vi.dot(Zi),l=vi.dot(Oc),c=Zi.dot(Zi),u=Zi.dot(Oc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Gc.setScalar(0),zc.setScalar(0),Vc.setScalar(0),Gc.fromBufferAttribute(e,t),zc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(zc,r.y),o.addScaledVector(Vc,r.z),o}static isFrontFacing(e,t,n,i){return vi.subVectors(n,t),Zi.subVectors(e,t),vi.cross(Zi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),vi.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;_r.subVectors(i,n),yr.subVectors(r,n),Fc.subVectors(e,n);let l=_r.dot(Fc),c=yr.dot(Fc);if(l<=0&&c<=0)return t.copy(n);Bc.subVectors(e,i);let u=_r.dot(Bc),d=yr.dot(Bc);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(_r,o);kc.subVectors(e,r);let f=_r.dot(kc),g=yr.dot(kc);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(yr,a);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return kh.subVectors(r,i),a=(d-u)/(d-u+(f-g)),t.copy(i).addScaledVector(kh,a);let m=1/(p+v+h);return o=v*m,a=h*m,t.copy(n).addScaledVector(_r,o).addScaledVector(yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(co),Ma.subVectors(this.max,co),Mr.subVectors(e.a,co),Sr.subVectors(e.b,co),br.subVectors(e.c,co),xs.subVectors(Sr,Mr),vs.subVectors(br,Sr),zs.subVectors(Mr,br);let t=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-zs.z,zs.y,xs.z,0,-xs.x,vs.z,0,-vs.x,zs.z,0,-zs.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-zs.y,zs.x,0];return!Wc(t,Mr,Sr,br,Ma)||(t=[1,0,0,0,1,0,0,0,1],!Wc(t,Mr,Sr,br,Ma))?!1:(Sa.crossVectors(xs,vs),t=[Sa.x,Sa.y,Sa.z],Wc(t,Mr,Sr,br,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ki=[new P,new P,new P,new P,new P,new P,new P,new P],Ei=new P,ya=new Di,Mr=new P,Sr=new P,br=new P,xs=new P,vs=new P,zs=new P,co=new P,Ma=new P,Sa=new P,Vs=new P;function Wc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Vs.fromArray(s,r);let a=i.x*Math.abs(Vs.x)+i.y*Math.abs(Vs.y)+i.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),u=n.dot(Vs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var fn=new P,ba=new Te,Kp=0,at=class extends Li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fd,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=e!==void 0?Uu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wd(e,this.array)}};var Ro=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wo=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},$p=new Di,uo=new P,Xc=new P,Ms=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):$p.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(uo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(Xc)),this.expandByPoint(uo.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jp=0,ai=new Vt,qc=new mn,Tr=new P,ei=new Di,ho=new Di,En=new P,ct=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sp(e)?wo:Ro)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ho.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(ei.min,ho.min),ei.expandByPoint(En),En.addVectors(ei.max,ho.max),ei.expandByPoint(En)):(ei.expandByPoint(ho.min),ei.expandByPoint(ho.max))}ei.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)En.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(En));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)En.fromBufferAttribute(a,c),l&&(Tr.fromBufferAttribute(e,c),En.add(Tr)),i=Math.max(i,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new at(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new P,l[C]=new P;let u=new P,d=new P,h=new P,f=new Te,g=new Te,v=new Te,p=new P,m=new P;function E(C,T,A){c[C]=c[T]=c[A]=1,u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,T),v.fromBufferAttribute(r,A),d.sub(u),h.sub(u),g.sub(f),v.sub(f);let I=1/(g.x*v.y-v.x*g.y);isFinite(I)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(h,-g.y).multiplyScalar(I),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-v.x).multiplyScalar(I),a[C].add(p),a[T].add(p),a[A].add(p),l[C].add(m),l[T].add(m),l[A].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let C=0,T=y.length;C<T;++C){let A=y[C],I=A.start,O=A.count;for(let L=I,F=I+O;L<F;L+=3)E(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new P,b=new P,S=new P,x=new P;function M(C){S.fromBufferAttribute(i,C),x.copy(S);let T=a[C];_.copy(T),_.sub(S.multiplyScalar(S.dot(T))).normalize(),b.crossVectors(x,T);let I=b.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,I)}for(let C=0,T=n.count;C<T;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,d=new P;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new at(h,u,d)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Yc=new P,Qp=new P,e0=new Et,_i=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Yc.subVectors(n,t).cross(Qp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Yc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||e0.getNormalMatrix(e),i=this.coplanarPoint(Yc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},t0=0,es=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=wn,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=za,this.stencilZFail=za,this.stencilZPass=za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var $i=new P,Zc=new P,Ta=new P,Ra=new P,Or=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zc.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),Ra.copy(this.origin).sub(Zc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ta),a=Ra.dot(this.direction),l=-Ra.dot(Ta),c=Ra.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Zc).addScaledVector(Ta,h),f}intersectSphere(e,t){if(e.radius<0)return null;$i.subVectors(e.center,this.origin);let n=$i.dot(this.direction),i=$i.dot($i)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,g=t.x-o.x,v=t.y-o.y,p=t.z-o.z,m=n.x-o.x,E=n.y-o.y,y=n.z-o.z,_=Math.abs(l),b=Math.abs(c),S=Math.abs(u),x,M,C,T,A,I,O,L,F,q,G,re;if(_>=b&&_>=S?(C=l,I=d,F=g,re=m,l>=0?(x=c,M=u,T=h,A=f,O=v,L=p,q=E,G=y):(x=u,M=c,T=f,A=h,O=p,L=v,q=y,G=E)):b>=S?(C=c,I=h,F=v,re=E,c>=0?(x=u,M=l,T=f,A=d,O=p,L=g,q=y,G=m):(x=l,M=u,T=d,A=f,O=g,L=p,q=m,G=y)):(C=u,I=f,F=p,re=y,u>=0?(x=l,M=c,T=d,A=h,O=g,L=v,q=m,G=E):(x=c,M=l,T=h,A=d,O=v,L=g,q=E,G=m)),C===0)return null;let Z=x/C,Q=M/C,V=1/C,ge=T-Z*I,ce=A-Q*I,W=O-Z*F,le=L-Q*F,Re=q-Z*re,we=G-Q*re,Ee=Re*le-we*W,ze=ge*we-ce*Re,pt=W*ce-le*ge;if(i){if(Ee<0||ze<0||pt<0)return null}else if((Ee<0||ze<0||pt<0)&&(Ee>0||ze>0||pt>0))return null;let Se=Ee+ze+pt;if(Se===0)return null;let Le=V*(Ee*I+ze*F+pt*re);return(Se>0?Le<0:Le>0)?null:this.at(Le/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Ml,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gh=new Vt,Ws=new Or,wa=new Ms,zh=new P,Aa=new P,Ca=new P,Pa=new P,Jc=new P,Ia=new P,Vh=new P,La=new P,X=class extends mn{constructor(e=new ct,t=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Ia.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Jc.fromBufferAttribute(d,e),o?Ia.addScaledVector(Jc,u):Ia.addScaledVector(Jc.sub(t),u))}t.add(Ia)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(wa.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(wa,zh)===null||Ws.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(Gh.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=o[p.materialIndex],E=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=E,b=y;_<b;_+=3){let S=a.getX(_),x=a.getX(_+1),M=a.getX(_+2);i=Ha(this,m,e,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let E=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);i=Ha(this,o,e,n,c,u,d,E,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){let p=h[g],m=o[p.materialIndex],E=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=E,b=y;_<b;_+=3){let S=_,x=_+1,M=_+2;i=Ha(this,m,e,n,c,u,d,S,x,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){let E=p,y=p+1,_=p+2;i=Ha(this,o,e,n,c,u,d,E,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function n0(s,e,t,n,i,r,o,a){let l;if(e.side===Rn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Cs,a),l===null)return null;La.copy(a),La.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(La);return c<t.near||c>t.far?null:{distance:c,point:La.clone(),object:s}}function Ha(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Aa),s.getVertexPosition(l,Ca),s.getVertexPosition(c,Pa);let u=n0(s,e,t,n,Aa,Ca,Pa,Vh);if(u){let d=new P;_s.getBarycoord(Vh,Aa,Ca,Pa,d),i&&(u.uv=_s.getInterpolatedAttribute(i,a,l,c,d,new Te)),r&&(u.uv1=_s.getInterpolatedAttribute(r,a,l,c,d,new Te)),o&&(u.normal=_s.getInterpolatedAttribute(o,a,l,c,d,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new P,materialIndex:0};_s.getNormal(Aa,Ca,Pa,h.normal),u.face=h,u.barycoord=d}return u}var Ao=class extends Gn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=_n,u=_n,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Co=class extends at{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new Vt,Wh=new Vt,Da=[],Xh=new Di,i0=new Vt,fo=new X,po=new Ms,Ss=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Co(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,i0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Xh.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Xh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),po.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(n),e.ray.intersectsSphere(po)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Rr),Wh.multiplyMatrices(n,Rr),fo.matrixWorld=Wh,fo.raycast(e,Da);for(let o=0,a=Da.length;o<a;o++){let l=Da[o];l.instanceId=r,l.object=this,t.push(l)}Da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Co(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ao(new Float32Array(i*this.count),i,this.count,Cl,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new Ms,s0=new Te(.5,.5),Na=new P,bs=class{constructor(e=new _i,t=new _i,n=new _i,i=new _i,r=new _i,o=new _i){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],E=r[12],y=r[13],_=r[14],b=r[15];if(i[0].setComponents(c-o,f-u,m-g,b-E).normalize(),i[1].setComponents(c+o,f+u,m+g,b+E).normalize(),i[2].setComponents(c+a,f+d,m+v,b+y).normalize(),i[3].setComponents(c-a,f-d,m-v,b-y).normalize(),n)i[4].setComponents(l,h,p,_).normalize(),i[5].setComponents(c-l,f-h,m-p,b-_).normalize();else if(i[4].setComponents(c-l,f-h,m-p,b-_).normalize(),t===li)i[5].setComponents(c+l,f+h,m+p,b+_).normalize();else if(t===Lr)i[5].setComponents(l,h,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=s0.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Na.x=i.normal.x>0?e.max.x:e.min.x,Na.y=i.normal.y>0?e.max.y:e.min.y,Na.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qh=new Vt,tl=class s{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];qh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new bs),n[i].setFromProjectionMatrix(qh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new bs),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Po=class extends Gn{constructor(e=[],t=er,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},en=class extends Gn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends Gn{constructor(e,t,n=Mi,i,r,o,a=_n,l=_n,c,u=Qi,d=1){if(u!==Qi&&u!==ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Io=class extends ts{constructor(e,t=Mi,n=er,i,r,o=_n,a=_n,l,c=Qi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Lo=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wt=class s extends ct{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(d,2));function g(v,p,m,E,y,_,b,S,x,M,C){let T=_/x,A=b/M,I=_/2,O=b/2,L=S/2,F=x+1,q=M+1,G=0,re=0,Z=new P;for(let Q=0;Q<q;Q++){let V=Q*A-O;for(let ge=0;ge<F;ge++){let ce=ge*T-I;Z[v]=ce*E,Z[p]=V*y,Z[m]=L,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[p]=0,Z[m]=S>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(ge/x),d.push(1-Q/M),G+=1}}for(let Q=0;Q<M;Q++)for(let V=0;V<x;V++){let ge=h+V+F*Q,ce=h+V+F*(Q+1),W=h+(V+1)+F*(Q+1),le=h+(V+1)+F*Q;l.push(ge,ce,le),l.push(ce,W,le),re+=6}a.addGroup(f,re,C),f+=re,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qt=class s extends ct{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=n*2+r,v=i+1,p=new P,m=new P;for(let E=0;E<=g;E++){let y=0,_=0,b=0,S=0;if(E<=n){let C=E/n,T=C*Math.PI/2;_=-u-e*Math.cos(T),b=e*Math.sin(T),S=-e*Math.cos(T),y=C*d}else if(E<=n+r){let C=(E-n)/r;_=-u+C*t,b=e,S=0,y=d+C*h}else{let C=(E-n-r)/n,T=C*Math.PI/2;_=u+e*Math.sin(T),b=e*Math.cos(T),S=e*Math.sin(T),y=d+h+C*d}let x=Math.max(0,Math.min(1,y/f)),M=0;E===0?M=.5/i:E===g&&(M=-.5/i);for(let C=0;C<=i;C++){let T=C/i,A=T*Math.PI*2,I=Math.sin(A),O=Math.cos(A);m.x=-b*O,m.y=_,m.z=b*I,a.push(m.x,m.y,m.z),p.set(-b*O,S,b*I),p.normalize(),l.push(p.x,p.y,p.z),c.push(T+M,x)}if(E>0){let C=(E-1)*v;for(let T=0;T<i;T++){let A=C+T,I=C+T+1,O=E*v+T,L=E*v+T+1;o.push(A,I,O),o.push(I,L,O)}}}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ho=class s extends ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,u=new Te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Yt=class s extends ct{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,v=[],p=n/2,m=0;E(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2));function E(){let _=new P,b=new P,S=0,x=(t-e)/n;for(let M=0;M<=r;M++){let C=[],T=M/r,A=T*(t-e)+e;for(let I=0;I<=i;I++){let O=I/i,L=O*l+a,F=Math.sin(L),q=Math.cos(L);b.x=A*F,b.y=-T*n+p,b.z=A*q,d.push(b.x,b.y,b.z),_.set(F,x,q).normalize(),h.push(_.x,_.y,_.z),f.push(O,1-T),C.push(g++)}v.push(C)}for(let M=0;M<i;M++)for(let C=0;C<r;C++){let T=v[C][M],A=v[C+1][M],I=v[C+1][M+1],O=v[C][M+1];(e>0||C!==0)&&(u.push(T,A,O),S+=3),(t>0||C!==r-1)&&(u.push(A,I,O),S+=3)}c.addGroup(m,S,0),m+=S}function y(_){let b=g,S=new Te,x=new P,M=0,C=_===!0?e:t,T=_===!0?1:-1;for(let I=1;I<=i;I++)d.push(0,p*T,0),h.push(0,T,0),f.push(.5,.5),g++;let A=g;for(let I=0;I<=i;I++){let L=I/i*l+a,F=Math.cos(L),q=Math.sin(L);x.x=C*q,x.y=p*T,x.z=C*F,d.push(x.x,x.y,x.z),h.push(0,T,0),S.x=F*.5+.5,S.y=q*.5*T+.5,f.push(S.x,S.y),g++}for(let I=0;I<i;I++){let O=b+I,L=A+I;_===!0?u.push(L,L+1,O):u.push(L+1,L,O),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Do=class s extends Yt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new Te:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],o=[],a=new P,l=new Vt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ct(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ct(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fr=class extends ti{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nl=class extends Fr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ou(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Yh=new P,Zh=new P,Kc=new Ou,$c=new Ou,jc=new Ou,dn=class extends ti{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Zh.subVectors(i[0],i[1]).add(i[0]),c=Zh);let d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Yh.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Yh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Kc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,v,p),$c.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,v,p),jc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,v,p)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),$c.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),jc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Kc.calc(l),$c.calc(l),jc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function r0(s,e){let t=1-s;return t*t*e}function o0(s,e){return 2*(1-s)*s*e}function a0(s,e){return s*s*e}function vo(s,e,t,n){return r0(s,e)+o0(s,t)+a0(s,n)}function l0(s,e){let t=1-s;return t*t*t*e}function c0(s,e){let t=1-s;return 3*t*t*s*e}function u0(s,e){return 3*(1-s)*s*s*e}function h0(s,e){return s*s*s*e}function Eo(s,e,t,n,i){return l0(s,e)+c0(s,t)+u0(s,n)+h0(s,i)}var No=class extends ti{constructor(e=new Te,t=new Te,n=new Te,i=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Te){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(e,i.x,r.x,o.x,a.x),Eo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},il=class extends ti{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Eo(e,i.x,r.x,o.x,a.x),Eo(e,i.y,r.y,o.y,a.y),Eo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uo=class extends ti{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sl=class extends ti{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oo=class extends ti{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(vo(e,i.x,r.x,o.x),vo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends ti{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(vo(e,i.x,r.x,o.x),vo(e,i.y,r.y,o.y),vo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Jh(a,l.x,c.x,u.x,d.x),Jh(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Te().fromArray(i))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:dn,CubicBezierCurve:No,CubicBezierCurve3:il,EllipseCurve:Fr,LineCurve:Uo,LineCurve3:sl,QuadraticBezierCurve:Oo,QuadraticBezierCurve3:Fo,SplineCurve:Bo}),ol=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new rl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ys=class extends ol{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Uo(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Oo(this.currentPoint.clone(),new Te(e,t),new Te(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new No(this.currentPoint.clone(),new Te(e,t),new Te(n,i),new Te(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Bo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Fr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ui=class extends Ys{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ys().fromJSON(i))}return this}};function d0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=qd(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=x0(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,d=l;for(let h=t;h<i;h+=t){let f=s[h],g=s[h+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return ko(r,o,t,a,l,c,0),o}function qd(s,e,t,n,i){let r;if(i===A0(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Kh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Kh(o/n|0,s[o],s[o+1],r);return r&&Br(r,r.next)&&(zo(r),r=r.next),r}function Zs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Br(t,t.next)||ln(t.prev,t,t.next)===0)){if(zo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ko(s,e,t,n,i,r,o){if(!s)return;!o&&r&&M0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?p0(s,n,i,r):f0(s)){e.push(l.i,s.i,c.i),zo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=m0(Zs(s),e),ko(s,e,t,n,i,r,2)):o===2&&g0(s,e,t,n,i,r):ko(Zs(s),e,t,n,i,r,1);break}}}function f0(s){let e=s.prev,t=s,n=s.next;if(ln(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),d=Math.min(a,l,c),h=Math.max(i,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&mo(i,a,r,l,o,c,g.x,g.y)&&ln(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function p0(s,e,t,n){let i=s.prev,r=s,o=s.next;if(ln(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,h=o.y,f=Math.min(a,l,c),g=Math.min(u,d,h),v=Math.max(a,l,c),p=Math.max(u,d,h),m=su(f,g,e,t,n),E=su(v,p,e,t,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=E;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&mo(a,u,l,d,c,h,y.x,y.y)&&ln(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&mo(a,u,l,d,c,h,_.x,_.y)&&ln(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&mo(a,u,l,d,c,h,y.x,y.y)&&ln(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=E;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&mo(a,u,l,d,c,h,_.x,_.y)&&ln(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function m0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Br(n,i)&&Zd(n,t,t.next,i)&&Go(n,i)&&Go(i,n)&&(e.push(n.i,t.i,i.i),zo(t),zo(t.next),t=s=i),t=t.next}while(t!==s);return Zs(t)}function g0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&T0(o,a)){let l=Jd(o,a);o=Zs(o,o.next),l=Zs(l,l.next),ko(o,e,t,n,i,r,0),ko(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function x0(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=qd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(b0(c))}i.sort(v0);for(let r=0;r<i.length;r++)t=E0(i[r],t);return t}function v0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function E0(s,e){let t=_0(s,e);if(!t)return e;let n=Jd(t,s);return Zs(n,n.next),Zs(t,t.next)}function _0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Br(s,t))return t;do{if(Br(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Yd(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);Go(t,s)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&y0(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function y0(s,e){return ln(s.prev,s,e.prev)<0&&ln(e.next,s,s.next)<0}function M0(s,e,t,n){let i=s;do i.z===0&&(i.z=su(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,S0(i)}function S0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function su(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function b0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Yd(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function mo(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Yd(s,e,t,n,i,r,o,a)}function T0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!R0(s,e)&&(Go(s,e)&&Go(e,s)&&w0(s,e)&&(ln(s.prev,s,e.prev)||ln(s,e.prev,e))||Br(s,e)&&ln(s.prev,s,s.next)>0&&ln(e.prev,e,e.next)>0)}function ln(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Br(s,e){return s.x===e.x&&s.y===e.y}function Zd(s,e,t,n){let i=Oa(ln(s,e,t)),r=Oa(ln(s,e,n)),o=Oa(ln(t,n,s)),a=Oa(ln(t,n,e));return!!(i!==r&&o!==a||i===0&&Ua(s,t,e)||r===0&&Ua(s,n,e)||o===0&&Ua(t,s,n)||a===0&&Ua(t,e,n))}function Ua(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Oa(s){return s>0?1:s<0?-1:0}function R0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Zd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Go(s,e){return ln(s.prev,s,s.next)<0?ln(s,e,s.next)>=0&&ln(s,s.prev,e)>=0:ln(s,e,s.prev)<0||ln(s,s.next,e)<0}function w0(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Jd(s,e){let t=ru(s.i,s.x,s.y),n=ru(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Kh(s,e,t,n){let i=ru(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function zo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ru(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function A0(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ou=class{static triangulate(e,t,n=2){return d0(e,t,n)}},Ii=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];$h(e),jh(n,e);let o=e.length;t.forEach($h);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,jh(n,t[l]);let a=ou.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function $h(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function jh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ns=class s extends ct{constructor(e=new ui([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new dt(i,3)),this.setAttribute("uv",new dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:C0,y,_=!1,b,S,x,M;if(m){y=m.getSpacedPoints(u),_=!0,h=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;b=m.computeFrenetFrames(u,ee),S=new P,x=new P,M=new P}h||(p=0,f=0,g=0,v=0);let C=a.extractPoints(c),T=C.shape,A=C.holes;if(!Ii.isClockWise(T)){T=T.reverse();for(let ee=0,Y=A.length;ee<Y;ee++){let B=A[ee];Ii.isClockWise(B)&&(A[ee]=B.reverse())}}function O(ee){let B=10000000000000001e-36,z=ee[0];for(let te=1;te<=ee.length;te++){let _e=te%ee.length,me=ee[_e],De=me.x-z.x,Ge=me.y-z.y,Ve=De*De+Ge*Ge,N=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(z.x),Math.abs(z.y)),st=B*N*N;if(Ve<=st){ee.splice(_e,1),te--;continue}z=me}}O(T),A.forEach(O);let L=A.length,F=T;for(let ee=0;ee<L;ee++){let Y=A[ee];T=T.concat(Y)}function q(ee,Y,B){return Y||gt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(Y,B)}let G=T.length;function re(ee,Y,B){let z,te,_e,me=ee.x-Y.x,De=ee.y-Y.y,Ge=B.x-ee.x,Ve=B.y-ee.y,N=me*me+De*De,st=me*Ve-De*Ge;if(Math.abs(st)>Number.EPSILON){let Ke=Math.sqrt(N),mt=Math.sqrt(Ge*Ge+Ve*Ve),ye=Y.x-De/Ke,At=Y.y+me/Ke,$e=B.x-Ve/mt,tt=B.y+Ge/mt,H=(($e-ye)*Ve-(tt-At)*Ge)/(me*Ve-De*Ge);z=ye+me*H-ee.x,te=At+De*H-ee.y;let R=z*z+te*te;if(R<=2)return new Te(z,te);_e=Math.sqrt(R/2)}else{let Ke=!1;me>Number.EPSILON?Ge>Number.EPSILON&&(Ke=!0):me<-Number.EPSILON?Ge<-Number.EPSILON&&(Ke=!0):Math.sign(De)===Math.sign(Ve)&&(Ke=!0),Ke?(z=-De,te=me,_e=Math.sqrt(N)):(z=me,te=De,_e=Math.sqrt(N/2))}return new Te(z/_e,te/_e)}let Z=[];for(let ee=0,Y=F.length,B=Y-1,z=ee+1;ee<Y;ee++,B++,z++)B===Y&&(B=0),z===Y&&(z=0),Z[ee]=re(F[ee],F[B],F[z]);let Q=[],V,ge=Z.concat();for(let ee=0,Y=L;ee<Y;ee++){let B=A[ee];V=[];for(let z=0,te=B.length,_e=te-1,me=z+1;z<te;z++,_e++,me++)_e===te&&(_e=0),me===te&&(me=0),V[z]=re(B[z],B[_e],B[me]);Q.push(V),ge=ge.concat(V)}let ce;if(p===0)ce=Ii.triangulateShape(F,A);else{let ee=[],Y=[];for(let B=0;B<p;B++){let z=B/p,te=f*Math.cos(z*Math.PI/2),_e=g*Math.sin(z*Math.PI/2)+v;for(let me=0,De=F.length;me<De;me++){let Ge=q(F[me],Z[me],_e);ze(Ge.x,Ge.y,-te),z===0&&ee.push(Ge)}for(let me=0,De=L;me<De;me++){let Ge=A[me];V=Q[me];let Ve=[];for(let N=0,st=Ge.length;N<st;N++){let Ke=q(Ge[N],V[N],_e);ze(Ke.x,Ke.y,-te),z===0&&Ve.push(Ke)}z===0&&Y.push(Ve)}}ce=Ii.triangulateShape(ee,Y)}let W=ce.length,le=g+v;for(let ee=0;ee<G;ee++){let Y=h?q(T[ee],ge[ee],le):T[ee];_?(x.copy(b.normals[0]).multiplyScalar(Y.x),S.copy(b.binormals[0]).multiplyScalar(Y.y),M.copy(y[0]).add(x).add(S),ze(M.x,M.y,M.z)):ze(Y.x,Y.y,0)}for(let ee=1;ee<=u;ee++)for(let Y=0;Y<G;Y++){let B=h?q(T[Y],ge[Y],le):T[Y];_?(x.copy(b.normals[ee]).multiplyScalar(B.x),S.copy(b.binormals[ee]).multiplyScalar(B.y),M.copy(y[ee]).add(x).add(S),ze(M.x,M.y,M.z)):ze(B.x,B.y,d/u*ee)}for(let ee=p-1;ee>=0;ee--){let Y=ee/p,B=f*Math.cos(Y*Math.PI/2),z=g*Math.sin(Y*Math.PI/2)+v;for(let te=0,_e=F.length;te<_e;te++){let me=q(F[te],Z[te],z);ze(me.x,me.y,d+B)}for(let te=0,_e=A.length;te<_e;te++){let me=A[te];V=Q[te];for(let De=0,Ge=me.length;De<Ge;De++){let Ve=q(me[De],V[De],z);_?ze(Ve.x,Ve.y+y[u-1].y,y[u-1].x+B):ze(Ve.x,Ve.y,d+B)}}}Re(),we();function Re(){let ee=i.length/3;if(h){let Y=0,B=G*Y;for(let z=0;z<W;z++){let te=ce[z];pt(te[2]+B,te[1]+B,te[0]+B)}Y=u+p*2,B=G*Y;for(let z=0;z<W;z++){let te=ce[z];pt(te[0]+B,te[1]+B,te[2]+B)}}else{for(let Y=0;Y<W;Y++){let B=ce[Y];pt(B[2],B[1],B[0])}for(let Y=0;Y<W;Y++){let B=ce[Y];pt(B[0]+G*u,B[1]+G*u,B[2]+G*u)}}n.addGroup(ee,i.length/3-ee,0)}function we(){let ee=i.length/3,Y=0;Ee(F,Y),Y+=F.length;for(let B=0,z=A.length;B<z;B++){let te=A[B];Ee(te,Y),Y+=te.length}n.addGroup(ee,i.length/3-ee,1)}function Ee(ee,Y){let B=ee.length;for(;--B>=0;){let z=B,te=B-1;te<0&&(te=ee.length-1);for(let _e=0,me=u+p*2;_e<me;_e++){let De=G*_e,Ge=G*(_e+1),Ve=Y+z+De,N=Y+te+De,st=Y+te+Ge,Ke=Y+z+Ge;Se(Ve,N,st,Ke)}}}function ze(ee,Y,B){l.push(ee),l.push(Y),l.push(B)}function pt(ee,Y,B){Le(ee),Le(Y),Le(B);let z=i.length/3,te=E.generateTopUV(n,i,z-3,z-2,z-1);Ye(te[0]),Ye(te[1]),Ye(te[2])}function Se(ee,Y,B,z){Le(ee),Le(Y),Le(z),Le(Y),Le(B),Le(z);let te=i.length/3,_e=E.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);Ye(_e[0]),Ye(_e[1]),Ye(_e[3]),Ye(_e[1]),Ye(_e[2]),Ye(_e[3])}function Le(ee){i.push(l[ee*3+0]),i.push(l[ee*3+1]),i.push(l[ee*3+2])}function Ye(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return P0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new rl[i.type]().fromJSON(i)),new s(n,e.options)}},C0={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new Te(r,o),new Te(a,l),new Te(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new Te(o,1-l),new Te(c,1-d),new Te(h,1-g),new Te(v,1-m)]:[new Te(a,1-l),new Te(u,1-d),new Te(f,1-g),new Te(p,1-m)]}};function P0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vo=class s extends ct{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ct(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,d=new P,h=new Te,f=new P,g=new P,v=new P,p=0,m=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:p=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let E=0;E<=t;E++){let y=n+E*u*i,_=Math.sin(y),b=Math.cos(y);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*_,d.y=e[S].y,d.z=e[S].x*b,o.push(d.x,d.y,d.z),h.x=E/t,h.y=S/(e.length-1),a.push(h.x,h.y);let x=l[3*S+0]*_,M=l[3*S+1],C=l[3*S+0]*b;c.push(x,M,C)}}for(let E=0;E<t;E++)for(let y=0;y<e.length-1;y++){let _=y+E*e.length,b=_,S=_+e.length,x=_+e.length+1,M=_+1;r.push(b,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Tn=class s extends ct{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,f=[],g=[],v=[],p=[];for(let m=0;m<u;m++){let E=m*h-o;for(let y=0;y<c;y++){let _=y*d-r;g.push(_,-E,0),v.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let y=E+c*m,_=E+c*(m+1),b=E+1+c*(m+1),S=E+1+c*m;f.push(y,_,S),f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Wo=class s extends ct{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/i,f=new P,g=new Te;for(let v=0;v<=i;v++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let v=0;v<i;v++){let p=v*(n+1);for(let m=0;m<n;m++){let E=m+p,y=E,_=E+n+1,b=E+n+2,S=E+1;a.push(y,_,S),a.push(_,b,S)}}this.setIndex(a),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Xo=class s extends ct{constructor(e=new ui([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new dt(i,3)),this.setAttribute("normal",new dt(r,3)),this.setAttribute("uv",new dt(o,2));function c(u){let d=i.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;Ii.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let E=g[p];Ii.isClockWise(E)===!0&&(g[p]=E.reverse())}let v=Ii.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let E=g[p];f=f.concat(E)}for(let p=0,m=f.length;p<m;p++){let E=f[p];i.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let p=0,m=v.length;p<m;p++){let E=v[p],y=E[0]+d,_=E[1]+d,b=E[2]+d;n.push(y,_,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return I0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function I0(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Js=class s extends ct{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new P,h=new P,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){let E=[],y=m/n,_=o+y*a,b=e*Math.cos(_),S=Math.sqrt(e*e-b*b),x=0;m===0&&o===0?x=.5/t:m===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let C=M/t,T=i+C*r;d.x=-S*Math.cos(T),d.y=b,d.z=S*Math.sin(T),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),p.push(C+x,1-y),E.push(c++)}u.push(E)}for(let m=0;m<n;m++)for(let E=0;E<t;E++){let y=u[m][E+1],_=u[m][E],b=u[m+1][E],S=u[m+1][E+1];(m!==0||o>0)&&f.push(y,_,S),(m!==n-1||l<Math.PI)&&f.push(_,b,S)}this.setIndex(f),this.setAttribute("position",new dt(g,3)),this.setAttribute("normal",new dt(v,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yi=class s extends ct{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],h=new P,f=new P,g=new P;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let m=0;m<=i;m++){let E=m/i*r;f.x=(e+t*Math.cos(p))*Math.cos(E),f.y=(e+t*Math.cos(p))*Math.sin(E),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(m/i),d.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=i;p++){let m=(i+1)*v+p-1,E=(i+1)*(v-1)+p-1,y=(i+1)*(v-1)+p,_=(i+1)*v+p;l.push(m,E,_),l.push(E,y,_)}this.setIndex(l),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var tn=class s extends ct{constructor(e=new Fo(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new Te,u=new P,d=[],h=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new dt(d,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(f,2));function v(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),E(),m()}function p(y){u=e.getPointAt(y/t,u);let _=o.normals[y],b=o.binormals[y];for(let S=0;S<=i;S++){let x=S/i*Math.PI*2,M=Math.sin(x),C=-Math.cos(x);l.x=C*_.x+M*b.x,l.y=C*_.y+M*b.y,l.z=C*_.z+M*b.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){let b=(i+1)*(y-1)+(_-1),S=(i+1)*y+(_-1),x=(i+1)*y+_,M=(i+1)*(y-1)+_;g.push(b,S,M),g.push(S,x,M)}}function E(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new rl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ir(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Qh(i))i.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Qh(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Un(s){let e={};for(let t=0;t<s.length;t++){let n=ir(s[t]);for(let i in n)e[i]=n[i]}return e}function Qh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function L0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Fu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var Kd={clone:ir,merge:Un},H0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=H0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=L0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ue().setHex(i.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new an().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Et().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},al=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var qo=class extends es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oa,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Ml,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ll=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Fa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ts=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends Ts{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tu,endingEnd:tu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case nu:r=e,a=2*t-n;break;case iu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nu:o=e,l=2*n-t;break;case iu:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,E=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,y=(-1-f)*p+(1.5+f)*v+.5*g,_=f*p-f*v;for(let b=0;b!==a;++b)r[b]=m*o[u+b]+E*o[c+b]+y*o[l+b]+_*o[d+b];return r}},hl=class extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},dl=class extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},fl=class extends Ts{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(i-t),v=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*g;return r}let h=a*2,f=e-1;for(let g=0;g!==a;++g){let v=o[c+g],p=o[l+g],m=f*h+g*2,E=d[m],y=d[m+1],_=e*h+g*2,b=u[_],S=u[_+1],x=U0(n,t,E,b,i);r[g]=$d(x,v,y,S,p)}return r}};function $d(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function N0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function U0(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=$d(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=N0(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ni=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=wr(t,this.TimeBufferType),this.values=wr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wr(e.times,Array),values:wr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Fa(e.settings)&&(n.settings={inTangents:wr(e.settings.inTangents,Array),outTangents:wr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ul(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _o:t=this.InterpolantFactoryMethodDiscrete;break;case $a:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break;case eu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Fa(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Fa(this.settings)&&(td(this.settings.inTangents,e),td(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){gt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){gt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&bp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){gt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ga,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let v=t[d+g];if(v!==t[h+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Fa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function ed(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function td(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=$a;var Rs=class extends ni{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=_o;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};pl.prototype.ValueTypeName="color";var ml=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};ml.prototype.ValueTypeName="number";var gl=class extends Ts{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)ci.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yo=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends ni{constructor(e,t,n){super(e,t,n)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=_o;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};xl.prototype.ValueTypeName="vector";var vl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jd=new vl,El=class{constructor(e){this.manager=e!==void 0?e:jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};El.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=class extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Zo=class extends kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qc=new Vt,nd=new P,id=new P,Jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bs,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nd.setFromMatrixPosition(e.matrixWorld),t.position.copy(nd),id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(id),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ba=new P,ka=new ci,Ci=new P,Ko=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,ka,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ba,ka,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,ka,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Es=new P,sd=new Te,rd=new Te,Hn=class extends Ko{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,sd,rd),t.subVectors(rd,sd)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(go*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var au=class extends Jo{constructor(){super(new Hn(90,1,.5,500)),this.isPointLightShadow=!0}},Ks=class extends kr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new au}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$s=class extends Ko{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lu=class extends Jo{constructor(){super(new $s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},As=class extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new lu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ar=-90,Cr=1,Gr=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Hn(Ar,Cr,e,t);i.layers=this.layers,this.add(i);let r=new Hn(Ar,Cr,e,t);r.layers=this.layers,this.add(r);let o=new Hn(Ar,Cr,e,t);o.layers=this.layers,this.add(o);let a=new Hn(Ar,Cr,e,t);a.layers=this.layers,this.add(a);let l=new Hn(Ar,Cr,e,t);l.layers=this.layers,this.add(l);let c=new Hn(Ar,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_l=class extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Bu="\\[\\]\\.:\\/",O0=new RegExp("["+Bu+"]","g"),ku="[^"+Bu+"]",F0="[^"+Bu.replace("\\.","")+"]",B0=/((?:WC+[\/:])*)/.source.replace("WC",ku),k0=/(WCOD+)?/.source.replace("WCOD",F0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),z0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),V0=new RegExp("^"+B0+k0+G0+z0+"$"),W0=["material","materials","bones","map"],cu=class{constructor(e,t,n){let i=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(e){let t=V0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);W0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=cu;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var qu=class qu{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};qu.prototype.isMatrix2=!0;var uu=qu;function Gu(s,e,t,n){let i=X0(n);switch(t){case wu:return s*e;case Cl:return s*e/i.components*i.byteLength;case Pl:return s*e/i.components*i.byteLength;case Ps:return s*e*2/i.components*i.byteLength;case Il:return s*e*2/i.components*i.byteLength;case Au:return s*e*3/i.components*i.byteLength;case bi:return s*e*4/i.components*i.byteLength;case Ll:return s*e*4/i.components*i.byteLength;case ea:case ta:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Ul:return Math.max(s,16)*Math.max(e,8)/4;case Hl:case Nl:return Math.max(s,8)*Math.max(e,8)/2;case Ol:case Fl:case kl:case Gl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Bl:case sa:case zl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ic:case sc:case rc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case oc:case ac:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ra:case lc:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X0(s){switch(s){case qn:case Su:return{byteLength:1,components:1};case Wr:case bu:case Si:return{byteLength:2,components:1};case wl:case Al:return{byteLength:2,components:4};case Mi:case Rl:case hi:return{byteLength:4,components:1};case Tu:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yf(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Y0(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let v=d[f];s.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Z0=`#ifdef USE_ALPHAHASH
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
}`,It={alphahash_fragment:Z0,alphahash_pars_fragment:J0,alphamap_fragment:K0,alphamap_pars_fragment:$0,alphatest_fragment:j0,alphatest_pars_fragment:Q0,aomap_fragment:em,aomap_pars_fragment:tm,batching_pars_vertex:nm,batching_vertex:im,begin_vertex:sm,beginnormal_vertex:rm,bsdfs:om,iridescence_fragment:am,bumpmap_pars_fragment:lm,clipping_planes_fragment:cm,clipping_planes_pars_fragment:um,clipping_planes_pars_vertex:hm,clipping_planes_vertex:dm,color_fragment:fm,color_pars_fragment:pm,color_pars_vertex:mm,color_vertex:gm,common:xm,defaultnormal_vertex:vm,displacementmap_pars_vertex:Em,displacementmap_vertex:_m,emissivemap_fragment:ym,emissivemap_pars_fragment:Mm,colorspace_fragment:Sm,colorspace_pars_fragment:bm,envmap_fragment:Tm,envmap_common_pars_fragment:Rm,envmap_pars_fragment:wm,envmap_pars_vertex:Am,envmap_physical_pars_fragment:Bm,envmap_vertex:Cm,fog_vertex:Pm,fog_pars_vertex:Im,fog_fragment:Lm,fog_pars_fragment:Hm,gradientmap_pars_fragment:Dm,lightmap_pars_fragment:Nm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Om,lights_pars_begin:Fm,lights_toon_fragment:km,lights_toon_pars_fragment:Gm,lights_phong_fragment:zm,lights_phong_pars_fragment:Vm,lights_physical_fragment:Wm,lights_physical_pars_fragment:Xm,lights_fragment_begin:qm,lights_fragment_maps:Ym,lights_fragment_end:Zm,lightprobes_pars_fragment:Jm,logdepthbuf_fragment:Km,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:jm,logdepthbuf_vertex:Qm,map_fragment:eg,map_pars_fragment:tg,map_particle_fragment:ng,map_particle_pars_fragment:ig,metalnessmap_fragment:sg,metalnessmap_pars_fragment:rg,morphinstance_vertex:og,morphcolor_vertex:ag,morphnormal_vertex:lg,morphtarget_pars_vertex:cg,morphtarget_vertex:ug,normal_fragment_begin:hg,normal_fragment_maps:dg,normal_pars_fragment:fg,normal_pars_vertex:pg,normal_vertex:mg,normalmap_pars_fragment:gg,clearcoat_normal_fragment_begin:xg,clearcoat_normal_fragment_maps:vg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:_g,opaque_fragment:yg,packing:Mg,premultiplied_alpha_fragment:Sg,project_vertex:bg,dithering_fragment:Tg,dithering_pars_fragment:Rg,roughnessmap_fragment:wg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Cg,shadowmap_pars_vertex:Pg,shadowmap_vertex:Ig,shadowmask_pars_fragment:Lg,skinbase_vertex:Hg,skinning_pars_vertex:Dg,skinning_vertex:Ng,skinnormal_vertex:Ug,specularmap_fragment:Og,specularmap_pars_fragment:Fg,tonemapping_fragment:Bg,tonemapping_pars_fragment:kg,transmission_fragment:Gg,transmission_pars_fragment:zg,uv_pars_fragment:Vg,uv_pars_vertex:Wg,uv_vertex:Xg,worldpos_vertex:qg,background_vert:Yg,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:Kg,cube_vert:$g,cube_frag:jg,depth_vert:Qg,depth_frag:ex,distance_vert:tx,distance_frag:nx,equirect_vert:ix,equirect_frag:sx,linedashed_vert:rx,linedashed_frag:ox,meshbasic_vert:ax,meshbasic_frag:lx,meshlambert_vert:cx,meshlambert_frag:ux,meshmatcap_vert:hx,meshmatcap_frag:dx,meshnormal_vert:fx,meshnormal_frag:px,meshphong_vert:mx,meshphong_frag:gx,meshphysical_vert:xx,meshphysical_frag:vx,meshtoon_vert:Ex,meshtoon_frag:_x,points_vert:yx,points_frag:Mx,shadow_vert:Sx,shadow_frag:bx,sprite_vert:Tx,sprite_frag:Rx},Je={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Oi={basic:{uniforms:Un([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:Un([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:Un([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:Un([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:Un([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new Ue(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:Un([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:Un([Je.points,Je.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:Un([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:Un([Je.common,Je.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:Un([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:Un([Je.sprite,Je.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distance:{uniforms:Un([Je.common,Je.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distance_vert,fragmentShader:It.distance_frag},shadow:{uniforms:Un([Je.lights,Je.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};Oi.physical={uniforms:Un([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var cc={r:0,b:0,g:0},wx=new Vt,Mf=new Et;Mf.set(-1,0,0,0,1,0,0,0,1);function Ax(s,e,t,n,i,r){let o=new Ue(0),a=i===!0?0:1,l,c,u=null,d=0,h=null;function f(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let _=E.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(E){let y=!1,_=f(E);_===null?p(o,a):_&&_.isColor&&(p(_,1),y=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,y){let _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new X(new wt(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:ir(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,S,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mf),c.material.toneMapped=Ut.getTransfer(_.colorSpace)!==Xt,(u!==_||d!==_.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new X(new Tn(2,2),new Zt({name:"BackgroundMaterial",uniforms:ir(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(_.colorSpace)!==Xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,y){E.getRGB(cc,Fu(s)),t.buffers.color.setClear(cc.r,cc.g,cc.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,p(o,a)},render:g,addToRenderList:v,dispose:m}}function Cx(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(A,I,O,L,F){let q=!1,G=d(A,L,O,I);r!==G&&(r=G,c(r.object)),q=f(A,L,O,F),q&&g(A,L,O,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,_(A,I,O,L),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function d(A,I,O,L){let F=L.wireframe===!0,q=n[I.id];q===void 0&&(q={},n[I.id]=q);let G=A.isInstancedMesh===!0?A.id:0,re=q[G];re===void 0&&(re={},q[G]=re);let Z=re[O.id];Z===void 0&&(Z={},re[O.id]=Z);let Q=Z[F];return Q===void 0&&(Q=h(l()),Z[F]=Q),Q}function h(A){let I=[],O=[],L=[];for(let F=0;F<t;F++)I[F]=0,O[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:L,object:A,attributes:{},index:null}}function f(A,I,O,L){let F=r.attributes,q=I.attributes,G=0,re=O.getAttributes();for(let Z in re)if(re[Z].location>=0){let V=F[Z],ge=q[Z];if(ge===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(ge=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(ge=A.instanceColor)),V===void 0||V.attribute!==ge||ge&&V.data!==ge.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function g(A,I,O,L){let F={},q=I.attributes,G=0,re=O.getAttributes();for(let Z in re)if(re[Z].location>=0){let V=q[Z];V===void 0&&(Z==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),Z==="instanceColor"&&A.instanceColor&&(V=A.instanceColor));let ge={};ge.attribute=V,V&&V.data&&(ge.data=V.data),F[Z]=ge,G++}r.attributes=F,r.attributesNum=G,r.index=L}function v(){let A=r.newAttributes;for(let I=0,O=A.length;I<O;I++)A[I]=0}function p(A){m(A,0)}function m(A,I){let O=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;O[A]=1,L[A]===0&&(s.enableVertexAttribArray(A),L[A]=1),F[A]!==I&&(s.vertexAttribDivisor(A,I),F[A]=I)}function E(){let A=r.newAttributes,I=r.enabledAttributes;for(let O=0,L=I.length;O<L;O++)I[O]!==A[O]&&(s.disableVertexAttribArray(O),I[O]=0)}function y(A,I,O,L,F,q,G){G===!0?s.vertexAttribIPointer(A,I,O,F,q):s.vertexAttribPointer(A,I,O,L,F,q)}function _(A,I,O,L){v();let F=L.attributes,q=O.getAttributes(),G=I.defaultAttributeValues;for(let re in q){let Z=q[re];if(Z.location>=0){let Q=F[re];if(Q===void 0&&(re==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),re==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor)),Q!==void 0){let V=Q.normalized,ge=Q.itemSize,ce=e.get(Q);if(ce===void 0)continue;let W=ce.buffer,le=ce.type,Re=ce.bytesPerElement,we=le===s.INT||le===s.UNSIGNED_INT||Q.gpuType===Rl;if(Q.isInterleavedBufferAttribute){let Ee=Q.data,ze=Ee.isInterleavedBuffer===!0?Ee.stride:Ee.itemSize,pt=Q.offset;if(Ee.isInstancedInterleavedBuffer||Ee.isInstancedBufferAttribute){for(let Se=0;Se<Z.locationSize;Se++)m(Z.location+Se,Ee.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Se=0;Se<Z.locationSize;Se++)p(Z.location+Se);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Se=0;Se<Z.locationSize;Se++)y(Z.location+Se,ge/Z.locationSize,le,V,ze*Re,(pt+ge/Z.locationSize*Se)*Re,we)}else{if(Q.isInstancedBufferAttribute){for(let Ee=0;Ee<Z.locationSize;Ee++)m(Z.location+Ee,Q.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ee=0;Ee<Z.locationSize;Ee++)p(Z.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Ee=0;Ee<Z.locationSize;Ee++)y(Z.location+Ee,ge/Z.locationSize,le,V,ge*Re,ge/Z.locationSize*Ee*Re,we)}}else if(G!==void 0){let V=G[re];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(Z.location,V);break;case 3:s.vertexAttrib3fv(Z.location,V);break;case 4:s.vertexAttrib4fv(Z.location,V);break;default:s.vertexAttrib1fv(Z.location,V)}}}}E()}function b(){C();for(let A in n){let I=n[A];for(let O in I){let L=I[O];for(let F in L){let q=L[F];for(let G in q)u(q[G].object),delete q[G];delete L[F]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let I=n[A.id];for(let O in I){let L=I[O];for(let F in L){let q=L[F];for(let G in q)u(q[G].object),delete q[G];delete L[F]}}delete n[A.id]}function x(A){for(let I in n){let O=n[I];for(let L in O){let F=O[L];if(F[A.id]===void 0)continue;let q=F[A.id];for(let G in q)u(q[G].object),delete q[G];delete F[A.id]}}}function M(A){for(let I in n){let O=n[I],L=A.isInstancedMesh===!0?A.id:0,F=O[L];if(F!==void 0){for(let q in F){let G=F[q];for(let re in G)u(G[re].object),delete G[re];delete F[q]}delete O[L],Object.keys(O).length===0&&delete n[I]}}}function C(){T(),o=!0,r!==i&&(r=i,c(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:E}}function Px(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Ix(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==bi&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==qn&&x!==hi&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ft("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:_,maxSamples:b,samples:S}}function Lx(s){let e=this,t=null,n=0,i=!1,r=!1,o=new _i,a=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?u(null):c();else{let E=r?0:n,y=E*4,_=m.clippingState||null;l.value=_,_=u(g,h,y,f);for(let b=0;b!==y;++b)_[b]=t[b];m.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=f+v*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=f;y!==v;++y,_+=4)o.copy(d[y]).applyMatrix4(E,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var ua=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Po(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wt(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:js});r.uniforms.tEquirect.value=t;let o=new X(i,r),a=t.minFilter;return t.minFilter===is&&(t.minFilter=pn),new Gr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Qd=256,Hx=3,Dx=20,Sf=256,bf=16,Nx=3,Ux=new P,Ox=new Ue,qr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new X(new wt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ux}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Ox));let p=new Gr(n,i,u);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qd,Nu(e))}_fromTexture(e,t){e.mapping===er||e.mapping===Vr?this._setSize(e.image.length===0?Qd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ef(e,!1,!1),n=Math.log2(e)-Hx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ef(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===er||e.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=nf()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=tf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fx(),this._integrationMaterial=Bx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bf);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Nx)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Sf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=kx());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function ef(s,e,t){return new ua(s,{minFilter:is,generateMipmaps:e,type:Si,colorSpace:yo,depthBuffer:t})}function ha(s,e,t){return new Zt({name:s,uniforms:e,vertexShader:It.cube_vert,fragmentShader:t,side:Rn,blending:js,depthTest:!1,depthWrite:!1})}function Fx(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Bx(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bf}},`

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
	`)}function kx(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function tf(){return ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nf(){return ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gx(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Sl||f===bl)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let v=new ua(g.height);return v.fromEquirectangularTexture(s,h),e.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===Sl||f===bl,v=f===er||f===Vr;if(g||v){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new qr(s)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let E=h.image;return g&&E&&E.height>0||v&&E&&l(E)?(n===null&&(n=new qr(s)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===Sl?h.mapping=er:f===bl&&(h.mapping=Vr),h}function l(h){let f=0,g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function zx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&qs("WebGLRenderer: "+n+" extension not supported."),i}}}function Vx(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function u(g){let v=g.attributes;for(let p in v)e.update(v[p],s.ARRAY_BUFFER)}function d(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let E=v!==null?v.array.length:p.array.length/3-1,y=p.count>=65535?wo:Ro,_=new y(Math.ceil(E/3)*6,1),b=_.array;if(v!==null){let x=v.array;m=v.version;for(let M=0,C=0;M<E;M+=3){let T=x[M+0],A=x[M+1],I=x[M+2];b[C++]=T,b[C++]=A,b[C++]=A,b[C++]=I,b[C++]=I,b[C++]=T}}else{m=p.version;for(let x=0,M=0;x<E;x+=3){let C=x+0,T=x+1,A=x+2;b[M++]=C,b[M++]=T,b[M++]=T,b[M++]=A,b[M++]=A,b[M++]=C}}_.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function h(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in i){let v=i[g].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function Wx(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=h[p];t.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function qx(s,e,t){let n=new WeakMap,i=new an;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let C=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*b*4*d),x=new bo(S,_,b,d);x.type=hi,x.needsUpdate=!0;let M=y*4;for(let T=0;T<d;T++){let A=p[T],I=m[T],O=E[T],L=_*b*4*T;for(let F=0;F<A.count;F++){let q=F*M;f===!0&&(i.fromBufferAttribute(A,F),S[L+q+0]=i.x,S[L+q+1]=i.y,S[L+q+2]=i.z,S[L+q+3]=0),g===!0&&(i.fromBufferAttribute(I,F),S[L+q+4]=i.x,S[L+q+5]=i.y,S[L+q+6]=i.z,S[L+q+7]=0),v===!0&&(i.fromBufferAttribute(O,F),S[L+q+8]=i.x,S[L+q+9]=i.y,S[L+q+10]=i.z,S[L+q+11]=O.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new Te(_,b)},n.set(a,h),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Yx(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Zx={[gu]:"LINEAR_TONE_MAPPING",[xu]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[jo]:"ACES_FILMIC_TONE_MAPPING",[_u]:"AGX_TONE_MAPPING",[yu]:"NEUTRAL_TONE_MAPPING",[Eu]:"CUSTOM_TONE_MAPPING"};function Jx(s,e,t,n,i,r){let o=new Dn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ct;u.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dt([0,2,0,0,2,0],2));let d=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new X(u,d),f=new $s(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,E=null,y=[],_=!1;this.setSize=function(b,S){o.setSize(b,S),a!==null&&a.setSize(b,S),l!==null&&l.setSize(b,S);for(let x=0;x<y.length;x++){let M=y[x];M.setSize&&M.setSize(b,S)}},this.setEffects=function(b){y=b,_=y.length>0&&y[0].isRenderPass===!0;let S=o.width,x=o.height;y.length>0&&a===null&&(a=new Dn(S,x,{type:Si,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(S,x,{type:Si,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&y.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new ts(S,x),r===!0&&(c.format=ss,c.type=tr)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<y.length;C++){let T=y[C];T.setSize&&T.setSize(S,x),M&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,S){if(p||b.toneMapping===Ni&&y.length===0)return!1;if(E=S,S!==null){let x=S.width,M=S.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return _===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Ni,!0},this.hasRenderPass=function(){return _},this.end=function(b,S){b.toneMapping=m,p=!0;let x=o,M=a;for(let C=0;C<y.length;C++){let T=y[C];T.enabled!==!1&&(T.render(b,M,x,S),T.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(g!==b.outputColorSpace||v!==b.toneMapping){g=b.outputColorSpace,v=b.toneMapping,d.defines={},Ut.getTransfer(g)===Xt&&(d.defines.SRGB_TRANSFER="");let C=Zx[v];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(E),b.render(h,f),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Tf=new Gn,Rf=new ts(1,1),wf=new Io(1),Af=new bo,Cf=new el,Pf=new Po,sf=[],rf=[],of=new Float32Array(16),af=new Float32Array(9),lf=new Float32Array(4);function Yr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=sf[i];if(r===void 0&&(r=new Float32Array(i),sf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function xn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function vn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function dc(s,e){let t=rf[e];t===void 0&&(t=new Int32Array(e),rf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Kx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function $x(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2fv(this.addr,e),vn(t,e)}}function jx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;s.uniform3fv(this.addr,e),vn(t,e)}}function Qx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4fv(this.addr,e),vn(t,e)}}function ev(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;lf.set(n),s.uniformMatrix2fv(this.addr,!1,lf),vn(t,n)}}function tv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;af.set(n),s.uniformMatrix3fv(this.addr,!1,af),vn(t,n)}}function nv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(xn(t,n))return;of.set(n),s.uniformMatrix4fv(this.addr,!1,of),vn(t,n)}}function iv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function sv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2iv(this.addr,e),vn(t,e)}}function rv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;s.uniform3iv(this.addr,e),vn(t,e)}}function ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4iv(this.addr,e),vn(t,e)}}function av(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function lv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;s.uniform2uiv(this.addr,e),vn(t,e)}}function cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;s.uniform3uiv(this.addr,e),vn(t,e)}}function uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;s.uniform4uiv(this.addr,e),vn(t,e)}}function fc(s){return s.version===0&&(s.compareFunction=Iu,s.needsUpdate=!0),s}function hv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=fc(Rf):r=Tf,t.setTexture2D(e||r,i)}function dv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cf,i)}function fv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=fc(wf):r=Pf,t.setTextureCube(e||r,i)}function pv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Af,i)}function mv(s){switch(s){case 5126:return Kx;case 35664:return $x;case 35665:return jx;case 35666:return Qx;case 35674:return ev;case 35675:return tv;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}function gv(s,e){s.uniform1fv(this.addr,e)}function xv(s,e){let t=Yr(e,this.size,2);s.uniform2fv(this.addr,t)}function vv(s,e){let t=Yr(e,this.size,3);s.uniform3fv(this.addr,t)}function Ev(s,e){let t=Yr(e,this.size,4);s.uniform4fv(this.addr,t)}function _v(s,e){let t=Yr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function yv(s,e){let t=Yr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Mv(s,e){let t=Yr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Sv(s,e){s.uniform1iv(this.addr,e)}function bv(s,e){s.uniform2iv(this.addr,e)}function Tv(s,e){s.uniform3iv(this.addr,e)}function Rv(s,e){s.uniform4iv(this.addr,e)}function wv(s,e){s.uniform1uiv(this.addr,e)}function Av(s,e){s.uniform2uiv(this.addr,e)}function Cv(s,e){s.uniform3uiv(this.addr,e)}function Pv(s,e){s.uniform4uiv(this.addr,e)}function Iv(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=fc(Rf):o=Tf;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Lv(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cf,r[o])}function Hv(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=fc(wf):o=Pf;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Dv(s,e,t){let n=this.cache,i=e.length,r=dc(t,i);xn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Af,r[o])}function Nv(s){switch(s){case 5126:return gv;case 35664:return xv;case 35665:return vv;case 35666:return Ev;case 35674:return _v;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return bv;case 35668:case 35672:return Tv;case 35669:case 35673:return Rv;case 5125:return wv;case 36294:return Av;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Lv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return Dv}}var Ju=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mv(t.type)}},Ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nv(t.type)}},$u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function cf(s,e){s.seq.push(e),s.map[e.id]=e}function Uv(s,e,t){let n=s.name,i=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),o=Yu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){cf(t,c===void 0?new Ju(a,s,e):new Ku(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new $u(a),cf(t,d)),t=d}}}var Xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Uv(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function uf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Ov=37297,Fv=0;function Bv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var hf=new Et;function kv(s){Ut._getMatrix(hf,Ut.workingColorSpace,s);let e=`mat3( ${hf.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(s)){case Mo:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function df(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Bv(s.getShaderSource(e),a)}else return r}function Gv(s,e){let t=kv(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zv={[gu]:"Linear",[xu]:"Reinhard",[vu]:"Cineon",[jo]:"ACESFilmic",[_u]:"AgX",[yu]:"Neutral",[Eu]:"Custom"};function Vv(s,e){let t=zv[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uc=new P;function Wv(){Ut.getLuminanceCoefficients(uc);let s=uc.x.toFixed(4),e=uc.y.toFixed(4),t=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function qv(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yv(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function ca(s){return s!==""}function ff(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ju(s){return s.replace(Zv,Jv)}function Jv(s,e){let t=It[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ju(t)}var Kv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mf(s){return s.replace(Kv,$v)}function $v(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function gf(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var jv={[$o]:"SHADOWMAP_TYPE_PCF",[zr]:"SHADOWMAP_TYPE_VSM"};function Qv(s){return jv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var eE={[Vr]:"ENVMAP_MODE_REFRACTION"};function tE(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":eE[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nE={[Ml]:"ENVMAP_BLENDING_MULTIPLY",[wd]:"ENVMAP_BLENDING_MIX",[Ad]:"ENVMAP_BLENDING_ADD"};function iE(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":nE[s.combine]||"ENVMAP_BLENDING_NONE"}function sE(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Qv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=tE(t),d=iE(t),h=Xv(t),f=qv(r),g=i.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ca).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(v=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[gf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ni?"#define TONE_MAPPING":"",t.toneMapping!==Ni?It.tonemapping_pars_fragment:"",t.toneMapping!==Ni?Vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,Gv("linearToOutputTexel",t.outputColorSpace),Wv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),o=ju(o),o=ff(o,t),o=pf(o,t),a=ju(a),a=ff(a,t),a=pf(a,t),o=mf(o),a=mf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=m+v+o,y=m+p+a,_=uf(i,i.VERTEX_SHADER,E),b=uf(i,i.FRAGMENT_SHADER,y);i.attachShader(g,_),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(T){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(g)||"",I=i.getShaderInfoLog(_)||"",O=i.getShaderInfoLog(b)||"",L=A.trim(),F=I.trim(),q=O.trim(),G=!0,re=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,b);else{let Z=df(i,_,"vertex"),Q=df(i,b,"fragment");gt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+Z+`
`+Q)}else L!==""?ft("WebGLProgram: Program Info Log:",L):(F===""||q==="")&&(re=!1);re&&(T.diagnostics={runnable:G,programLog:L,vertexShader:{log:F,prefix:v},fragmentShader:{log:q,prefix:p}})}i.deleteShader(_),i.deleteShader(b),x=new Xr(i,g),M=Yv(i,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,Ov)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=b,this}var rE=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eh(e),t.set(e,n)),n}},eh=class{constructor(e){this.id=rE++,this.code=e,this.usedTimes=0}};function oE(s){return s===Ps||s===sa||s===ra}function aE(s,e,t,n,i,r){let o=new To,a=new Qu,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,M,C,T,A,I){let O=T.fog,L=A.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||F,q),re=h[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&ft("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,V=Q!==void 0?Q.length:0,ge=0;L.morphAttributes.position!==void 0&&(ge=1),L.morphAttributes.normal!==void 0&&(ge=2),L.morphAttributes.color!==void 0&&(ge=3);let ce,W,le,Re;if(re){let qe=Oi[re];ce=qe.vertexShader,W=qe.fragmentShader}else{ce=x.vertexShader,W=x.fragmentShader;let qe=a.getVertexShaderStage(x),Ot=a.getFragmentShaderStage(x);a.update(x,qe,Ot),le=qe.id,Re=Ot.id}let we=s.getRenderTarget(),Ee=s.state.buffers.depth.getReversed(),ze=A.isInstancedMesh===!0,pt=A.isBatchedMesh===!0,Se=!!x.map,Le=!!x.matcap,Ye=!!G,ee=Ye&&G.isPMREMTexture===!0,Y=!!x.aoMap,B=!!x.lightMap,z=!!x.bumpMap&&x.wireframe===!1,te=!!x.normalMap,_e=!!x.displacementMap,me=!!x.emissiveMap,De=!!x.metalnessMap,Ge=!!x.roughnessMap,Ve=x.anisotropy>0,N=x.clearcoat>0,st=x.diffuseRoughness>0,Ke=x.dispersion>0,mt=x.retroreflectivity>0,ye=x.iridescence>0,At=x.sheen>0,$e=x.transmission>0,tt=Ve&&!!x.anisotropyMap,H=N&&!!x.clearcoatMap,R=N&&!!x.clearcoatNormalMap,K=N&&!!x.clearcoatRoughnessMap,Me=st&&!!x.diffuseRoughnessMap,pe=ye&&!!x.iridescenceMap,be=ye&&!!x.iridescenceThicknessMap,Ce=At&&!!x.sheenColorMap,ae=At&&!!x.sheenRoughnessMap,ue=!!x.specularMap,Ae=!!x.specularColorMap,U=!!x.specularIntensityMap,fe=$e&&!!x.transmissionMap,oe=$e&&!!x.thicknessMap,Oe=!!x.gradientMap,Ne=!!x.alphaMap,He=x.alphaTest>0,et=!!x.alphaHash,_t=!!x.extensions,Ie=Ni;x.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Ie=s.toneMapping);let it=ee?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,vt={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:W,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:Re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:pt,batchingColor:pt&&A._colorsTexture!==null,instancing:ze,instancingColor:ze&&A.instanceColor!==null,instancingMorph:ze&&A.morphTexture!==null,outputColorSpace:we===null?s.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Se,matcap:Le,envMap:Ye,envMapMode:Ye&&G.mapping,envMapPMREM:ee,envMapMaxLod:ee?it.length-1:null,envMapSize:ee?it[0].width:null,aoMap:Y,lightMap:B,bumpMap:z,normalMap:te,displacementMap:_e,emissiveMap:me,normalMapObjectSpace:te&&x.normalMapType===Id,normalMapTangentSpace:te&&x.normalMapType===oa,packedNormalMap:te&&x.normalMapType===oa&&oE(x.normalMap.format),metalnessMap:De,roughnessMap:Ge,anisotropy:Ve,anisotropyMap:tt,clearcoat:N,clearcoatMap:H,clearcoatNormalMap:R,clearcoatRoughnessMap:K,diffuseRoughness:st,diffuseRoughnessMap:Me,dispersion:Ke,retroreflection:mt,iridescence:ye,iridescenceMap:pe,iridescenceThicknessMap:be,sheen:At,sheenColorMap:Ce,sheenRoughnessMap:ae,specularMap:ue,specularColorMap:Ae,specularIntensityMap:U,transmission:$e,transmissionMap:fe,thicknessMap:oe,gradientMap:Oe,opaque:x.transparent===!1&&x.blending===wn&&x.alphaToCoverage===!1,alphaMap:Ne,alphaTest:He,alphaHash:et,combine:x.combine,mapUv:Se&&f(x.map.channel),aoMapUv:Y&&f(x.aoMap.channel),lightMapUv:B&&f(x.lightMap.channel),bumpMapUv:z&&f(x.bumpMap.channel),normalMapUv:te&&f(x.normalMap.channel),displacementMapUv:_e&&f(x.displacementMap.channel),emissiveMapUv:me&&f(x.emissiveMap.channel),metalnessMapUv:De&&f(x.metalnessMap.channel),roughnessMapUv:Ge&&f(x.roughnessMap.channel),anisotropyMapUv:tt&&f(x.anisotropyMap.channel),clearcoatMapUv:H&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ae&&f(x.sheenRoughnessMap.channel),specularMapUv:ue&&f(x.specularMap.channel),specularColorMapUv:Ae&&f(x.specularColorMap.channel),specularIntensityMapUv:U&&f(x.specularIntensityMap.channel),transmissionMapUv:fe&&f(x.transmissionMap.channel),thicknessMapUv:oe&&f(x.thicknessMap.channel),alphaMapUv:Ne&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(te||Ve),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(Se||Ne),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ee,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(qe=>qe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ie,decodeVideoTexture:Se&&x.map.isVideoTexture===!0&&Ut.getTransfer(x.map.colorSpace)===Xt,decodeVideoTextureEmissive:me&&x.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(x.emissiveMap.colorSpace)===Xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:_t&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&x.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(M,x),m(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function p(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function m(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function E(x){let M=h[x.type],C;if(M){let T=Oi[M];C=Kd.clone(T.uniforms)}else C=x.uniforms;return C}function y(x,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new sE(s,M,x,i),c.push(C),u.set(M,C)),C}function _(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:E,acquireProgram:y,releaseProgram:_,releaseShaderCache:b,programs:c,dispose:S}}function lE(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function cE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function xf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,v,p,m){let E=s[e];return E===void 0?(E={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},s[e]=E):(E.id=h.id,E.object=h,E.geometry=f,E.material=g,E.materialVariant=o(h),E.groupOrder=v,E.renderOrder=h.renderOrder,E.z=p,E.group=m),e++,E}function l(h,f,g,v,p,m,E){E.reversedDepth===!0&&(p=-p);let y=a(h,f,g,v,p,m);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function c(h,f,g,v,p,m){let E=a(h,f,g,v,p,m);g.transmission>0?n.unshift(E):g.transparent===!0?i.unshift(E):t.unshift(E)}function u(h,f){t.length>1&&t.sort(h||cE),n.length>1&&n.sort(f||xf),i.length>1&&i.sort(f||xf)}function d(){for(let h=e,f=s.length;h<f;h++){let g=s[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function uE(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new vf,s.set(n,[o])):i>=r.length?(o=new vf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function hE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Ue};break;case"SpotLight":t={position:new P,direction:new P,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function dE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var fE=0;function pE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function mE(s){let e=new hE,t=dE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);let i=new P,r=new Vt,o=new Vt;function a(c){let u=0,d=0,h=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,E=0,y=0,_=0,b=0,S=0,x=0,M=0,C=0,T=0;c.sort(pE);for(let I=0,O=c.length;I<O;I++){let L=c[I],F=L.color,q=L.intensity,G=L.distance,re=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ps?re=L.shadow.map.texture:re=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*q,d+=F.g*q,h+=F.b*q;else if(L.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(L.sh.coefficients[Z],q);T++}else if(L.isSunLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,V=t.get(L);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=V,n.sunShadowMap[g]=re;let ge=Q.getViewportCount();for(let ce=0;ce<ge;ce++)n.sunShadowMatrix[v+ce]=Q.getMatrix(ce),n.sunShadowCascade[v+ce]=Q._cascadeData[ce];v+=ge,g++}n.sun[f]=Z,f++}else if(L.isDirectionalLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Q=L.shadow,V=t.get(L);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=re,n.directionalShadowMatrix[p]=L.shadow.matrix,b++}n.directional[p]=Z,p++}else if(L.isSpotLight){let Z=e.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(F).multiplyScalar(q),Z.distance=G,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[E]=Z;let Q=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,Q.updateMatrices(L),L.castShadow&&C++),n.spotLightMatrix[E]=Q.matrix,L.castShadow){let V=t.get(L);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,n.spotShadow[E]=V,n.spotShadowMap[E]=re,x++}E++}else if(L.isRectAreaLight){let Z=e.get(L);Z.color.copy(F).multiplyScalar(q),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=Z,y++}else if(L.isPointLight){let Z=e.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let Q=L.shadow,V=t.get(L);V.shadowIntensity=Q.intensity,V.shadowBias=Q.bias,V.shadowNormalBias=Q.normalBias,V.shadowRadius=Q.radius,V.shadowMapSize=Q.mapSize,V.shadowCameraNear=Q.camera.near,V.shadowCameraFar=Q.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=re,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=Z,m++}else if(L.isHemisphereLight){let Z=e.get(L);Z.skyColor.copy(L.color).multiplyScalar(q),Z.groundColor.copy(L.groundColor).multiplyScalar(q),n.hemi[_]=Z,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Je.LTC_FLOAT_1,n.rectAreaLTC2=Je.LTC_FLOAT_2):(n.rectAreaLTC1=Je.LTC_HALF_1,n.rectAreaLTC2=Je.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==E||A.rectAreaLength!==y||A.hemiLength!==_||A.numSunShadows!==g||A.numDirectionalShadows!==b||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==M||A.numLightProbes!==T)&&(n.sun.length=f,n.directional.length=p,n.spot.length=E,n.rectArea.length=y,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,A.sunLength=f,A.directionalLength=p,A.pointLength=m,A.spotLength=E,A.rectAreaLength=y,A.hemiLength=_,A.numSunShadows=g,A.numDirectionalShadows=b,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=M,A.numLightProbes=T,n.version=fE++)}function l(c,u){let d=0,h=0,f=0,g=0,v=0,p=0,m=u.matrixWorldInverse;for(let E=0,y=c.length;E<y;E++){let _=c[E];if(_.isSunLight){let b=n.sun[d];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),h++}else if(_.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(_.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function Ef(s){let e=new mE(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gE(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Ef(s),e.set(i,[a])):r>=o.length?(a=new Ef(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var xE=`void main() {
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
}`,EE=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],_E=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],_f=new Vt,la=new P,Zu=new P;function yE(s,e,t){let n=new bs,i=new Te,r=new Te,o=new an,a=new ll,l=new cl,c={},u=t.maxTextureSize,d={[Cs]:Rn,[Rn]:Cs,[xt]:xt},h=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:xE,fragmentShader:vE}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new ct;g.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new X(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$o;let m=this.type;this.render=function(S,x,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ld&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$o);let C=s.getRenderTarget(),T=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),I=s.state;I.setBlending(js),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let O=m!==this.type;O&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=S.length;L<F;L++){let q=S[L],G=q.shadow;if(G===void 0){ft("WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let re=G.getFrameExtents();i.multiply(re),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/re.x),i.x=r.x*re.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/re.y),i.y=r.y*re.y,G.mapSize.y=r.y));let Z=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Z,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===zr){if(q.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Dn(i.x,i.y,{format:Ps,type:Si,minFilter:pn,magFilter:pn,generateMipmaps:!1}),G.map.texture.name=q.name+".shadowMap",G.map.depthTexture=new ts(i.x,i.y,hi),G.map.depthTexture.name=q.name+".shadowMapDepth",G.map.depthTexture.format=Qi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n}else q.isPointLight?(G.map=new ua(i.x),G.map.depthTexture=new Io(i.x,Mi)):(G.map=new Dn(i.x,i.y),G.map.depthTexture=new ts(i.x,i.y,Mi)),G.map.depthTexture.name=q.name+".shadowMap",G.map.depthTexture.format=Qi,this.type===$o?(G.map.depthTexture.compareFunction=Z?Pu:Cu,G.map.depthTexture.minFilter=pn,G.map.depthTexture.magFilter=pn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=_n,G.map.depthTexture.magFilter=_n);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();q.isPointLight!==!0&&G.updateMatrices(q,M);let V=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let ge=0;ge<Q;ge++){let ce=G.getCamera(ge);if(q.isPointLight){let W=G.camera,le=G.matrix,Re=q.distance||W.far;Re!==W.far&&(W.far=Re,W.updateProjectionMatrix()),la.setFromMatrixPosition(q.matrixWorld),W.position.copy(la),Zu.copy(W.position),Zu.add(EE[ge]),W.up.copy(_E[ge]),W.lookAt(Zu),W.updateMatrixWorld(),le.makeTranslation(-la.x,-la.y,-la.z),_f.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),G._frustum.setFromProjectionMatrix(_f,W.coordinateSystem,W.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,ge),s.clear();else{ge===0&&(s.setRenderTarget(G.map),s.clear());let W=G.getViewport(ge);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),I.viewport(o)}n=G.getFrustum(ge),_(x,M,ce,q,V,this.type)}G.isPointLightShadow!==!0&&this.type===zr&&E(G,M),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(C,T,A)};function E(S,x){let M=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Dn(i.x,i.y,{format:Ps,type:Si}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,M,h,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,M,f,v,null)}function y(S,x,M,C){let T=null,A=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)T=A;else if(T=M.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=T.uuid,O=x.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let F=L[O];F===void 0&&(F=T.clone(),L[O]=F,x.addEventListener("dispose",b)),T=F}if(T.visible=x.visible,T.wireframe=x.wireframe,C===zr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:d[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let I=s.properties.get(T);I.light=M}return T}function _(S,x,M,C,T,A){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===zr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let L=e.update(S),F=S.material;if(Array.isArray(F)){let q=L.groups;for(let G=0,re=q.length;G<re;G++){let Z=q[G],Q=F[Z.materialIndex];if(Q&&Q.visible){let V=y(S,Q,C,A);S.onBeforeShadow(s,S,x,M,L,V,Z),s.renderBufferDirect(M,null,L,V,S,Z),S.onAfterShadow(s,S,x,M,L,V,Z)}}}else if(F.visible){let q=y(S,F,C,A);S.onBeforeShadow(s,S,x,M,L,q,null),s.renderBufferDirect(M,null,L,q,S,null),S.onAfterShadow(s,S,x,M,L,q,null)}}let O=S.children;for(let L=0,F=O.length;L<F;L++)_(O[L],x,M,C,T,A)}function b(S){S.target.removeEventListener("dispose",b);for(let M in c){let C=c[M],T=S.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function ME(s,e){function t(){let U=!1,fe=new an,oe=null,Oe=new an(0,0,0,0);return{setMask:function(Ne){oe!==Ne&&!U&&(s.colorMask(Ne,Ne,Ne,Ne),oe=Ne)},setLocked:function(Ne){U=Ne},setClear:function(Ne,He,et,_t,Ie){Ie===!0&&(Ne*=_t,He*=_t,et*=_t),fe.set(Ne,He,et,_t),Oe.equals(fe)===!1&&(s.clearColor(Ne,He,et,_t),Oe.copy(fe))},reset:function(){U=!1,oe=null,Oe.set(-1,0,0,0)}}}function n(){let U=!1,fe=!1,oe=null,Oe=null,Ne=null;return{setReversed:function(He){if(fe!==He){let et=e.get("EXT_clip_control");He?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),fe=He;let _t=Ne;Ne=null,this.setClear(_t)}},getReversed:function(){return fe},setTest:function(He){He?Ee(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(He){oe!==He&&!U&&(s.depthMask(He),oe=He)},setFunc:function(He){if(fe&&(He=zd[He]),Oe!==He){switch(He){case Va:s.depthFunc(s.NEVER);break;case Wa:s.depthFunc(s.ALWAYS);break;case Xa:s.depthFunc(s.LESS);break;case Ir:s.depthFunc(s.LEQUAL);break;case qa:s.depthFunc(s.EQUAL);break;case Ya:s.depthFunc(s.GEQUAL);break;case Za:s.depthFunc(s.GREATER);break;case Ja:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Oe=He}},setLocked:function(He){U=He},setClear:function(He){Ne!==He&&(Ne=He,fe&&(He=1-He),s.clearDepth(He))},reset:function(){U=!1,oe=null,Oe=null,Ne=null,fe=!1}}}function i(){let U=!1,fe=null,oe=null,Oe=null,Ne=null,He=null,et=null,_t=null,Ie=null;return{setTest:function(it){U||(it?Ee(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(it){fe!==it&&!U&&(s.stencilMask(it),fe=it)},setFunc:function(it,vt,qe){(oe!==it||Oe!==vt||Ne!==qe)&&(s.stencilFunc(it,vt,qe),oe=it,Oe=vt,Ne=qe)},setOp:function(it,vt,qe){(He!==it||et!==vt||_t!==qe)&&(s.stencilOp(it,vt,qe),He=it,et=vt,_t=qe)},setLocked:function(it){U=it},setClear:function(it){Ie!==it&&(s.clearStencil(it),Ie=it)},reset:function(){U=!1,fe=null,oe=null,Oe=null,Ne=null,He=null,et=null,_t=null,Ie=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],v=null,p=!1,m=null,E=null,y=null,_=null,b=null,S=null,x=null,M=new Ue(0,0,0),C=0,T=!1,A=null,I=null,O=null,L=null,F=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,re=0,Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Z)[1]),G=re>=1):Z.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),G=re>=2);let Q=null,V={},ge=s.getParameter(s.SCISSOR_BOX),ce=s.getParameter(s.VIEWPORT),W=new an().fromArray(ge),le=new an().fromArray(ce);function Re(U,fe,oe,Oe){let Ne=new Uint8Array(4),He=s.createTexture();s.bindTexture(U,He),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let et=0;et<oe;et++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,Oe,0,s.RGBA,s.UNSIGNED_BYTE,Ne):s.texImage2D(fe+et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ne);return He}let we={};we[s.TEXTURE_2D]=Re(s.TEXTURE_2D,s.TEXTURE_2D,1),we[s.TEXTURE_CUBE_MAP]=Re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[s.TEXTURE_2D_ARRAY]=Re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),we[s.TEXTURE_3D]=Re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ee(s.DEPTH_TEST),o.setFunc(Ir),z(!1),te(hu),Ee(s.CULL_FACE),Y(js);function Ee(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function ze(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function pt(U,fe){return h[U]!==fe?(s.bindFramebuffer(U,fe),h[U]=fe,U===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=fe),U===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=fe),!0):!1}function Se(U,fe){let oe=g,Oe=!1;if(U){oe=f.get(fe),oe===void 0&&(oe=[],f.set(fe,oe));let Ne=U.textures;if(oe.length!==Ne.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let He=0,et=Ne.length;He<et;He++)oe[He]=s.COLOR_ATTACHMENT0+He;oe.length=Ne.length,Oe=!0}}else oe[0]!==s.BACK&&(oe[0]=s.BACK,Oe=!0);Oe&&s.drawBuffers(oe)}function Le(U){return v!==U?(s.useProgram(U),v=U,!0):!1}let Ye={[Qs]:s.FUNC_ADD,[ud]:s.FUNC_SUBTRACT,[hd]:s.FUNC_REVERSE_SUBTRACT};Ye[dd]=s.MIN,Ye[fd]=s.MAX;let ee={[pd]:s.ZERO,[md]:s.ONE,[gd]:s.SRC_COLOR,[pu]:s.SRC_ALPHA,[Md]:s.SRC_ALPHA_SATURATE,[_d]:s.DST_COLOR,[vd]:s.DST_ALPHA,[xd]:s.ONE_MINUS_SRC_COLOR,[mu]:s.ONE_MINUS_SRC_ALPHA,[yd]:s.ONE_MINUS_DST_COLOR,[Ed]:s.ONE_MINUS_DST_ALPHA,[Sd]:s.CONSTANT_COLOR,[bd]:s.ONE_MINUS_CONSTANT_COLOR,[Td]:s.CONSTANT_ALPHA,[Rd]:s.ONE_MINUS_CONSTANT_ALPHA};function Y(U,fe,oe,Oe,Ne,He,et,_t,Ie,it){if(U===js){p===!0&&(ze(s.BLEND),p=!1);return}if(p===!1&&(Ee(s.BLEND),p=!0),U!==cd){if(U!==m||it!==T){if((E!==Qs||b!==Qs)&&(s.blendEquation(s.FUNC_ADD),E=Qs,b=Qs),it)switch(U){case wn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case An:s.blendFunc(s.ONE,s.ONE);break;case du:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:gt("WebGLState: Invalid blending: ",U);break}else switch(U){case wn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case An:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case du:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",U);break}y=null,_=null,S=null,x=null,M.set(0,0,0),C=0,m=U,T=it}return}Ne=Ne||fe,He=He||oe,et=et||Oe,(fe!==E||Ne!==b)&&(s.blendEquationSeparate(Ye[fe],Ye[Ne]),E=fe,b=Ne),(oe!==y||Oe!==_||He!==S||et!==x)&&(s.blendFuncSeparate(ee[oe],ee[Oe],ee[He],ee[et]),y=oe,_=Oe,S=He,x=et),(_t.equals(M)===!1||Ie!==C)&&(s.blendColor(_t.r,_t.g,_t.b,Ie),M.copy(_t),C=Ie),m=U,T=!1}function B(U,fe){U.side===xt?ze(s.CULL_FACE):Ee(s.CULL_FACE);let oe=U.side===Rn;fe&&(oe=!oe),z(oe),U.blending===wn&&U.transparent===!1?Y(js):Y(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Oe=U.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),me(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ee(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function z(U){A!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),A=U)}function te(U){U!==od?(Ee(s.CULL_FACE),U!==I&&(U===hu?s.cullFace(s.BACK):U===ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),I=U}function _e(U){U!==O&&(G&&s.lineWidth(U),O=U)}function me(U,fe,oe){U?(Ee(s.POLYGON_OFFSET_FILL),(L!==fe||F!==oe)&&(L=fe,F=oe,o.getReversed()&&(fe=-fe,oe=-oe),s.polygonOffset(fe,oe))):ze(s.POLYGON_OFFSET_FILL)}function De(U){U?Ee(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function Ge(U){U===void 0&&(U=s.TEXTURE0+q-1),Q!==U&&(s.activeTexture(U),Q=U)}function Ve(U,fe,oe){oe===void 0&&(Q===null?oe=s.TEXTURE0+q-1:oe=Q);let Oe=V[oe];Oe===void 0&&(Oe={type:void 0,texture:void 0},V[oe]=Oe),(Oe.type!==U||Oe.texture!==fe)&&(Q!==oe&&(s.activeTexture(oe),Q=oe),s.bindTexture(U,fe||we[U]),Oe.type=U,Oe.texture=fe)}function N(){let U=V[Q];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function st(){try{s.compressedTexImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function Ke(){try{s.compressedTexImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function mt(){try{s.texSubImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function ye(){try{s.texSubImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function At(){try{s.compressedTexSubImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function $e(){try{s.compressedTexSubImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function tt(){try{s.texStorage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function H(){try{s.texStorage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function R(){try{s.texImage2D(...arguments)}catch(U){gt("WebGLState:",U)}}function K(){try{s.texImage3D(...arguments)}catch(U){gt("WebGLState:",U)}}function Me(U){return d[U]!==void 0?d[U]:s.getParameter(U)}function pe(U,fe){d[U]!==fe&&(s.pixelStorei(U,fe),d[U]=fe)}function be(U){W.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),W.copy(U))}function Ce(U){le.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),le.copy(U))}function ae(U,fe){let oe=c.get(fe);oe===void 0&&(oe=new WeakMap,c.set(fe,oe));let Oe=oe.get(U);Oe===void 0&&(Oe=s.getUniformBlockIndex(fe,U.name),s.uniformBlockBinding(fe,Oe,Oe),oe.set(U,Oe))}function ue(U,fe,oe){let Ne=c.get(fe).get(U);l[Ne]!==oe&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ne,oe),l[Ne]=oe)}function Ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},Q=null,V={},h={},l={},f=new WeakMap,g=[],v=null,p=!1,m=null,E=null,y=null,_=null,b=null,S=null,x=null,M=new Ue(0,0,0),C=0,T=!1,A=null,I=null,O=null,L=null,F=null,W.set(0,0,s.canvas.width,s.canvas.height),le.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ee,disable:ze,bindFramebuffer:pt,drawBuffers:Se,useProgram:Le,setBlending:Y,setMaterial:B,setFlipSided:z,setCullFace:te,setLineWidth:_e,setPolygonOffset:me,setScissorTest:De,activeTexture:Ge,bindTexture:Ve,unbindTexture:N,compressedTexImage2D:st,compressedTexImage3D:Ke,texImage2D:R,texImage3D:K,pixelStorei:pe,getParameter:Me,updateUBOMapping:ae,uniformBlockBinding:ue,texStorage2D:tt,texStorage3D:H,texSubImage2D:mt,texSubImage3D:ye,compressedTexSubImage2D:At,compressedTexSubImage3D:$e,scissor:be,viewport:Ce,reset:Ae}}function SE(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,v=new FinalizationRegistry(H=>g.delete(H)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(H,R){return p?new OffscreenCanvas(H,R):So("canvas")}function E(H,R,K){let Me=1,pe=tt(H);if((pe.width>K||pe.height>K)&&(Me=K/Math.max(pe.width,pe.height)),Me<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let be=Math.floor(Me*pe.width),Ce=Math.floor(Me*pe.height);h===void 0&&(h=m(be,Ce));let ae=R?m(be,Ce):h;return ae.width=be,ae.height=Ce,ae.getContext("2d").drawImage(H,0,0,be,Ce),ft("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+be+"x"+Ce+")."),ae}else return"data"in H&&ft("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),H;return H}function y(H){return H.generateMipmaps}function _(H){s.generateMipmap(H)}function b(H){return H.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?s.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(H,R,K,Me,pe,be=!1){if(H!==null){if(s[H]!==void 0)return s[H];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let Ce;Me&&(Ce=e.get("EXT_texture_norm16"),Ce||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=R;if(R===s.RED&&(K===s.FLOAT&&(ae=s.R32F),K===s.HALF_FLOAT&&(ae=s.R16F),K===s.UNSIGNED_BYTE&&(ae=s.R8),K===s.UNSIGNED_SHORT&&Ce&&(ae=Ce.R16_EXT),K===s.SHORT&&Ce&&(ae=Ce.R16_SNORM_EXT)),R===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(ae=s.R8UI),K===s.UNSIGNED_SHORT&&(ae=s.R16UI),K===s.UNSIGNED_INT&&(ae=s.R32UI),K===s.BYTE&&(ae=s.R8I),K===s.SHORT&&(ae=s.R16I),K===s.INT&&(ae=s.R32I)),R===s.RG&&(K===s.FLOAT&&(ae=s.RG32F),K===s.HALF_FLOAT&&(ae=s.RG16F),K===s.UNSIGNED_BYTE&&(ae=s.RG8),K===s.UNSIGNED_SHORT&&Ce&&(ae=Ce.RG16_EXT),K===s.SHORT&&Ce&&(ae=Ce.RG16_SNORM_EXT)),R===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(ae=s.RG8UI),K===s.UNSIGNED_SHORT&&(ae=s.RG16UI),K===s.UNSIGNED_INT&&(ae=s.RG32UI),K===s.BYTE&&(ae=s.RG8I),K===s.SHORT&&(ae=s.RG16I),K===s.INT&&(ae=s.RG32I)),R===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),K===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),K===s.UNSIGNED_INT&&(ae=s.RGB32UI),K===s.BYTE&&(ae=s.RGB8I),K===s.SHORT&&(ae=s.RGB16I),K===s.INT&&(ae=s.RGB32I)),R===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),K===s.UNSIGNED_INT&&(ae=s.RGBA32UI),K===s.BYTE&&(ae=s.RGBA8I),K===s.SHORT&&(ae=s.RGBA16I),K===s.INT&&(ae=s.RGBA32I)),R===s.RGB&&(K===s.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGB16_EXT),K===s.SHORT&&Ce&&(ae=Ce.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(ae=s.R11F_G11F_B10F)),R===s.RGBA){let ue=be?Mo:Ut.getTransfer(pe);K===s.FLOAT&&(ae=s.RGBA32F),K===s.HALF_FLOAT&&(ae=s.RGBA16F),K===s.UNSIGNED_BYTE&&(ae=ue===Xt?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&Ce&&(ae=Ce.RGBA16_EXT),K===s.SHORT&&Ce&&(ae=Ce.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function x(H,R){let K;return H?R===null||R===Mi||R===tr?K=s.DEPTH24_STENCIL8:R===hi?K=s.DEPTH32F_STENCIL8:R===Wr&&(K=s.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Mi||R===tr?K=s.DEPTH_COMPONENT24:R===hi?K=s.DEPTH_COMPONENT32F:R===Wr&&(K=s.DEPTH_COMPONENT16),K}function M(H,R){return y(H)===!0||H.isFramebufferTexture&&H.minFilter!==_n&&H.minFilter!==pn?Math.log2(Math.max(R.width,R.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?R.mipmaps.length:1}function C(H){let R=new WeakRef(H);n.get(H).__ref=R,g.add(R),v.register(H,R,R)}function T(H){let R=n.get(H).__ref;R!==void 0&&(g.delete(R),v.unregister(R))}function A(H){O(H.target)}function I(H){L(H.target)}function O(H){H.removeEventListener("dispose",A),T(H),q(H),H.isVideoTexture&&u.delete(H),H.isHTMLTexture&&d.delete(H)}function L(H){H.removeEventListener("dispose",I),T(H),re(H)}function F(){for(let H of g){let R=H.deref();R!==void 0&&(R.isRenderTarget===!0?L(R):O(R))}g.clear(),d.clear()}function q(H){let R=n.get(H);if(R.__webglInit===void 0)return;let K=H.source,Me=f.get(K);if(Me){let pe=Me[R.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&G(H),Object.keys(Me).length===0&&f.delete(K)}n.remove(H)}function G(H){let R=n.get(H);s.deleteTexture(R.__webglTexture);let K=H.source,Me=f.get(K);delete Me[R.__cacheKey],o.memory.textures--}function re(H){let R=n.get(H);R.__depthDisposeCallback&&R.__depthDisposeCallback();let K=H.depthTexture;if(K&&K.renderTarget===H&&O(K),H.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(R.__webglFramebuffer[pe]))for(let be=0;be<R.__webglFramebuffer[pe].length;be++)s.deleteFramebuffer(R.__webglFramebuffer[pe][be]);else s.deleteFramebuffer(R.__webglFramebuffer[pe]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[pe])}else{if(Array.isArray(R.__webglFramebuffer))for(let pe=0;pe<R.__webglFramebuffer.length;pe++)s.deleteFramebuffer(R.__webglFramebuffer[pe]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let pe=0;pe<R.__webglColorRenderbuffer.length;pe++)R.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[pe]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Me=H.textures;for(let pe=0,be=Me.length;pe<be;pe++){let Ce=n.get(Me[pe]);Ce.__webglTexture&&(s.deleteTexture(Ce.__webglTexture),o.memory.textures--),n.remove(Me[pe])}n.remove(H)}let Z=0;function Q(){Z=0}function V(){return Z}function ge(H){Z=H}function ce(){let H=Z;return H>=i.maxTextures&&ft("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+i.maxTextures),Z+=1,H}function W(H){let R=[];return R.push(H.wrapS),R.push(H.wrapT),R.push(H.wrapR||0),R.push(H.magFilter),R.push(H.minFilter),R.push(H.anisotropy),R.push(H.internalFormat),R.push(H.format),R.push(H.type),R.push(H.generateMipmaps),R.push(H.mipmapsAutoUpdate),R.push(H.premultiplyAlpha),R.push(H.flipY),R.push(H.unpackAlignment),R.push(H.colorSpace),R.join()}function le(H,R){let K=n.get(H);if(H.isVideoTexture&&At(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&K.__version!==H.version){let Me=H.image;if(Me===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{B(K,H,R);return}}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+R)}function Re(H,R){let K=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){B(K,H,R);return}else H.isExternalTexture&&(K.__webglTexture=H.sourceTexture?H.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+R)}function we(H,R){let K=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&K.__version!==H.version){B(K,H,R);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+R)}function Ee(H,R){let K=n.get(H);if(H.version>0&&K.__version!==H.version){z(K,H,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+R)}let ze={[Xn]:s.REPEAT,[Pi]:s.CLAMP_TO_EDGE,[Ka]:s.MIRRORED_REPEAT},pt={[_n]:s.NEAREST,[Cd]:s.NEAREST_MIPMAP_NEAREST,[Qo]:s.NEAREST_MIPMAP_LINEAR,[pn]:s.LINEAR,[Tl]:s.LINEAR_MIPMAP_NEAREST,[is]:s.LINEAR_MIPMAP_LINEAR},Se={[Hd]:s.NEVER,[Iu]:s.ALWAYS,[Dd]:s.LESS,[Cu]:s.LEQUAL,[Nd]:s.EQUAL,[Pu]:s.GEQUAL,[Ud]:s.GREATER,[Od]:s.NOTEQUAL};function Le(H,R){if(R.type===hi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===pn||R.magFilter===Tl||R.magFilter===Qo||R.magFilter===is||R.minFilter===pn||R.minFilter===Tl||R.minFilter===Qo||R.minFilter===is)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(H,s.TEXTURE_WRAP_S,ze[R.wrapS]),s.texParameteri(H,s.TEXTURE_WRAP_T,ze[R.wrapT]),(H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY)&&s.texParameteri(H,s.TEXTURE_WRAP_R,ze[R.wrapR]),s.texParameteri(H,s.TEXTURE_MAG_FILTER,pt[R.magFilter]),s.texParameteri(H,s.TEXTURE_MIN_FILTER,pt[R.minFilter]),R.compareFunction&&(s.texParameteri(H,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(H,s.TEXTURE_COMPARE_FUNC,Se[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===_n||R.minFilter!==Qo&&R.minFilter!==is||R.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(H,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,i.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ye(H,R){let K=!1;H.__webglInit===void 0&&(H.__webglInit=!0,R.addEventListener("dispose",A),C(R));let Me=R.source,pe=f.get(Me);pe===void 0&&(pe={},f.set(Me,pe));let be=W(R);if(be!==H.__cacheKey){pe[be]===void 0&&(pe[be]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,K=!0),pe[be].usedTimes++;let Ce=pe[H.__cacheKey];Ce!==void 0&&(pe[H.__cacheKey].usedTimes--,Ce.usedTimes===0&&G(R)),H.__cacheKey=be,H.__webglTexture=pe[be].texture}return K}function ee(H,R,K){return Math.floor(Math.floor(H/K)/R)}function Y(H,R,K,Me){let be=H.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,R.width,R.height,K,Me,R.data);else{be.sort((U,fe)=>U.start-fe.start);let Ce=0;for(let U=1;U<be.length;U++){let fe=be[Ce],oe=be[U],Oe=fe.start+fe.count,Ne=ee(oe.start,R.width,4),He=ee(fe.start,R.width,4);oe.start<=Oe+1&&Ne===He&&ee(oe.start+oe.count-1,R.width,4)===Ne?fe.count=Math.max(fe.count,oe.start+oe.count-fe.start):(++Ce,be[Ce]=oe)}be.length=Ce+1;let ae=t.getParameter(s.UNPACK_ROW_LENGTH),ue=t.getParameter(s.UNPACK_SKIP_PIXELS),Ae=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,R.width);for(let U=0,fe=be.length;U<fe;U++){let oe=be[U],Oe=Math.floor(oe.start/4),Ne=Math.ceil(oe.count/4),He=Oe%R.width,et=Math.floor(Oe/R.width),_t=Ne,Ie=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,He),t.pixelStorei(s.UNPACK_SKIP_ROWS,et),t.texSubImage2D(s.TEXTURE_2D,0,He,et,_t,Ie,K,Me,R.data)}H.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ae),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ae)}}function B(H,R,K){let Me=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Me=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Me=s.TEXTURE_3D);let pe=Ye(H,R),be=R.source;t.bindTexture(Me,H.__webglTexture,s.TEXTURE0+K);let Ce=n.get(be);if(be.version!==Ce.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ie=Ut.getPrimaries(Ut.workingColorSpace),it=R.colorSpace===Nn?null:Ut.getPrimaries(R.colorSpace),vt=R.colorSpace===Nn||Ie===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment);let ue=E(R.image,!1,i.maxTextureSize);ue=$e(R,ue);let Ae=r.convert(R.format,R.colorSpace),U=r.convert(R.type),fe=S(R.internalFormat,Ae,U,R.normalized,R.colorSpace,R.isVideoTexture);Le(Me,R);let oe,Oe=R.mipmaps,Ne=R.isVideoTexture!==!0,He=Ce.__version===void 0||pe===!0,et=be.dataReady,_t=M(R,ue);if(R.isDepthTexture)fe=x(R.format===ss,R.type),He&&(Ne?t.texStorage2D(s.TEXTURE_2D,1,fe,ue.width,ue.height):t.texImage2D(s.TEXTURE_2D,0,fe,ue.width,ue.height,0,Ae,U,null));else if(R.isDataTexture)if(Oe.length>0){Ne&&He&&t.texStorage2D(s.TEXTURE_2D,_t,fe,Oe[0].width,Oe[0].height);for(let Ie=0,it=Oe.length;Ie<it;Ie++)oe=Oe[Ie],Ne?et&&t.texSubImage2D(s.TEXTURE_2D,Ie,0,0,oe.width,oe.height,Ae,U,oe.data):t.texImage2D(s.TEXTURE_2D,Ie,fe,oe.width,oe.height,0,Ae,U,oe.data);R.generateMipmaps=!1}else Ne?(He&&t.texStorage2D(s.TEXTURE_2D,_t,fe,ue.width,ue.height),et&&Y(R,ue,Ae,U)):t.texImage2D(s.TEXTURE_2D,0,fe,ue.width,ue.height,0,Ae,U,ue.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ne&&He&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_t,fe,Oe[0].width,Oe[0].height,ue.depth);for(let Ie=0,it=Oe.length;Ie<it;Ie++)if(oe=Oe[Ie],R.format!==bi)if(Ae!==null)if(Ne){if(et)if(R.layerUpdates.size>0){let vt=Gu(oe.width,oe.height,R.format,R.type);for(let qe of R.layerUpdates){let Ot=oe.data.subarray(qe*vt/oe.data.BYTES_PER_ELEMENT,(qe+1)*vt/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ie,0,0,qe,oe.width,oe.height,1,Ae,Ot)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ie,0,0,0,oe.width,oe.height,ue.depth,Ae,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ie,fe,oe.width,oe.height,ue.depth,0,oe.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?et&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ie,0,0,0,oe.width,oe.height,ue.depth,Ae,U,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ie,fe,oe.width,oe.height,ue.depth,0,Ae,U,oe.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ne&&He&&t.texStorage2D(s.TEXTURE_2D,_t,fe,Oe[0].width,Oe[0].height);for(let Ie=0,it=Oe.length;Ie<it;Ie++)oe=Oe[Ie],R.format!==bi?Ae!==null?Ne?et&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ie,0,0,oe.width,oe.height,Ae,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,Ie,fe,oe.width,oe.height,0,oe.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?et&&t.texSubImage2D(s.TEXTURE_2D,Ie,0,0,oe.width,oe.height,Ae,U,oe.data):t.texImage2D(s.TEXTURE_2D,Ie,fe,oe.width,oe.height,0,Ae,U,oe.data)}else if(R.isDataArrayTexture)if(Ne){if(He&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_t,fe,ue.width,ue.height,ue.depth),et)if(R.layerUpdates.size>0){let Ie=Gu(ue.width,ue.height,R.format,R.type);for(let it of R.layerUpdates){let vt=ue.data.subarray(it*Ie/ue.data.BYTES_PER_ELEMENT,(it+1)*Ie/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,ue.width,ue.height,1,Ae,U,vt)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ae,U,ue.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,fe,ue.width,ue.height,ue.depth,0,Ae,U,ue.data);else if(R.isData3DTexture)Ne?(He&&t.texStorage3D(s.TEXTURE_3D,_t,fe,ue.width,ue.height,ue.depth),et&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ae,U,ue.data)):t.texImage3D(s.TEXTURE_3D,0,fe,ue.width,ue.height,ue.depth,0,Ae,U,ue.data);else if(R.isFramebufferTexture){if(He)if(Ne)t.texStorage2D(s.TEXTURE_2D,_t,fe,ue.width,ue.height);else{let Ie=ue.width,it=ue.height;for(let vt=0;vt<_t;vt++)t.texImage2D(s.TEXTURE_2D,vt,fe,Ie,it,0,Ae,U,null),Ie>>=1,it>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in s){let Ie=s.canvas;if(Ie.hasAttribute("layoutsubtree")||Ie.setAttribute("layoutsubtree","true"),ue.parentNode!==Ie){Ie.appendChild(ue),d.add(R),Ie.onpaint=it=>{let vt=it.changedElements;for(let qe of d)vt.includes(qe.image)&&(qe.needsUpdate=!0)},Ie.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ue);else{let vt=s.RGBA,qe=s.RGBA,Ot=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,vt,qe,Ot,ue)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Ne&&He){let Ie=tt(Oe[0]);t.texStorage2D(s.TEXTURE_2D,_t,fe,Ie.width,Ie.height)}for(let Ie=0,it=Oe.length;Ie<it;Ie++)oe=Oe[Ie],Ne?et&&t.texSubImage2D(s.TEXTURE_2D,Ie,0,0,Ae,U,oe):t.texImage2D(s.TEXTURE_2D,Ie,fe,Ae,U,oe);R.generateMipmaps=!1}else if(Ne){if(He){let Ie=tt(ue);t.texStorage2D(s.TEXTURE_2D,_t,fe,Ie.width,Ie.height)}et&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,U,ue)}else t.texImage2D(s.TEXTURE_2D,0,fe,Ae,U,ue);y(R)&&R.mipmapsAutoUpdate===!0&&_(Me),Ce.__version=be.version,R.onUpdate&&R.onUpdate(R)}H.__version=R.version}function z(H,R,K){if(R.image.length!==6)return;let Me=Ye(H,R),pe=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+K);let be=n.get(pe);if(pe.version!==be.__version||Me===!0){t.activeTexture(s.TEXTURE0+K);let Ce=Ut.getPrimaries(Ut.workingColorSpace),ae=R.colorSpace===Nn?null:Ut.getPrimaries(R.colorSpace),ue=R.colorSpace===Nn||Ce===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ae=R.isCompressedTexture||R.image[0].isCompressedTexture,U=R.image[0]&&R.image[0].isDataTexture,fe=[];for(let qe=0;qe<6;qe++)!Ae&&!U?fe[qe]=E(R.image[qe],!0,i.maxCubemapSize):fe[qe]=U?R.image[qe].image:R.image[qe],fe[qe]=$e(R,fe[qe]);let oe=fe[0],Oe=r.convert(R.format,R.colorSpace),Ne=r.convert(R.type),He=S(R.internalFormat,Oe,Ne,R.normalized,R.colorSpace),et=R.isVideoTexture!==!0,_t=be.__version===void 0||Me===!0,Ie=pe.dataReady,it=M(R,oe);Le(s.TEXTURE_CUBE_MAP,R);let vt;if(R.isDepthTexture){if(He=x(R.format===ss,R.type),_t)if(et)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,He,oe.width,oe.height);else for(let qe=0;qe<6;qe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,He,oe.width,oe.height,0,Oe,Ne,null)}else if(Ae){et&&_t&&t.texStorage2D(s.TEXTURE_CUBE_MAP,it,He,oe.width,oe.height);for(let qe=0;qe<6;qe++){vt=fe[qe].mipmaps;for(let Ot=0;Ot<vt.length;Ot++){let sn=vt[Ot];R.format!==bi?Oe!==null?et?Ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Ot,0,0,sn.width,sn.height,Oe,sn.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Ot,He,sn.width,sn.height,0,sn.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Ot,0,0,sn.width,sn.height,Oe,Ne,sn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Ot,He,sn.width,sn.height,0,Oe,Ne,sn.data)}}}else{if(vt=R.mipmaps,et&&_t){vt.length>0&&it++;let qe=tt(fe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,it,He,qe.width,qe.height)}for(let qe=0;qe<6;qe++)if(U){et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,fe[qe].width,fe[qe].height,Oe,Ne,fe[qe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,He,fe[qe].width,fe[qe].height,0,Oe,Ne,fe[qe].data);for(let Ot=0;Ot<vt.length;Ot++){let $n=vt[Ot].image[qe].image;et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Ot+1,0,0,$n.width,$n.height,Oe,Ne,$n.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Ot+1,He,$n.width,$n.height,0,Oe,Ne,$n.data)}}else{et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,0,0,Oe,Ne,fe[qe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,0,He,Oe,Ne,fe[qe]);for(let Ot=0;Ot<vt.length;Ot++){let sn=vt[Ot];et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Ot+1,0,0,Oe,Ne,sn.image[qe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+qe,Ot+1,He,Oe,Ne,sn.image[qe])}}}y(R)&&R.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),be.__version=pe.version,R.onUpdate&&R.onUpdate(R)}H.__version=R.version}function te(H,R,K,Me,pe,be){let Ce=r.convert(K.format,K.colorSpace),ae=r.convert(K.type),ue=S(K.internalFormat,Ce,ae,K.normalized,K.colorSpace),Ae=n.get(R),U=n.get(K);if(U.__renderTarget=R,!Ae.__hasExternalTextures){let fe=Math.max(1,R.width>>be),oe=Math.max(1,R.height>>be);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,be,ue,fe,oe,R.depth,0,Ce,ae,null):t.texImage2D(pe,be,ue,fe,oe,0,Ce,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,H),ye(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Me,pe,U.__webglTexture,0,mt(R)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Me,pe,U.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(H,R,K){if(s.bindRenderbuffer(s.RENDERBUFFER,H),R.depthBuffer){let Me=R.depthTexture,pe=Me&&Me.isDepthTexture?Me.type:null,be=x(R.stencilBuffer,pe),Ce=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ye(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(R),be,R.width,R.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(R),be,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,be,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ce,s.RENDERBUFFER,H)}else{let Me=R.textures;for(let pe=0;pe<Me.length;pe++){let be=Me[pe],Ce=r.convert(be.format,be.colorSpace),ae=r.convert(be.type),ue=S(be.internalFormat,Ce,ae,be.normalized,be.colorSpace);ye(R)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,mt(R),ue,R.width,R.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,mt(R),ue,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,ue,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function me(H,R,K){let Me=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,H),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(R.depthTexture);pe.__renderTarget=R;let be=Me?R.depthTexture.image[0]:R.depthTexture.image;(!pe.__webglTexture||be.width!==R.width||be.height!==R.height)&&(be.width=R.width,be.height=R.height,R.depthTexture.needsUpdate=!0),Me?Ee(R.depthTexture,0):le(R.depthTexture,0);let Ce=pe.__webglTexture,ae=mt(R),ue=Me?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,Ae=R.depthTexture.format===ss?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(R.depthTexture.format===Qi)ye(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ae,ue,Ce,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,Ae,ue,Ce,0);else if(R.depthTexture.format===ss)ye(R)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ae,ue,Ce,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,Ae,ue,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(H){let R=n.get(H),K=H.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==H.depthTexture){let Me=H.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Me){let pe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Me.removeEventListener("dispose",pe)};Me.addEventListener("dispose",pe),R.__depthDisposeCallback=pe}R.__boundDepthTexture=Me}if(H.depthTexture&&!R.__autoAllocateDepthBuffer)if(K)for(let Me=0;Me<6;Me++)me(R.__webglFramebuffer[Me],H,Me);else H.texture.mipmaps.length>0?me(R.__webglFramebuffer[0],H,0):me(R.__webglFramebuffer,H,0);else if(K){R.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[Me]),R.__webglDepthbuffer[Me]===void 0)R.__webglDepthbuffer[Me]=s.createRenderbuffer(),_e(R.__webglDepthbuffer[Me],H,!1);else{let pe=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=R.__webglDepthbuffer[Me];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,be)}}else if(H.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),_e(R.__webglDepthbuffer,H,!1);else{let pe=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,be)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(H,R,K){let Me=n.get(H);R!==void 0&&te(Me.__webglFramebuffer,H,H.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&De(H)}function Ve(H){let R=H.texture,K=n.get(H),Me=n.get(R);H.addEventListener("dispose",I),C(H);let pe=H.textures,be=H.isWebGLCubeRenderTarget===!0,Ce=pe.length>1;if(Ce||(Me.__webglTexture===void 0&&(Me.__webglTexture=s.createTexture()),Me.__version=R.version,o.memory.textures++),be){K.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(R.mipmaps.length>0){K.__webglFramebuffer[ae]=[];for(let ue=0;ue<R.mipmaps.length;ue++)K.__webglFramebuffer[ae][ue]=s.createFramebuffer()}else K.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(R.mipmaps.length>0){K.__webglFramebuffer=[];for(let ae=0;ae<R.mipmaps.length;ae++)K.__webglFramebuffer[ae]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Ce)for(let ae=0,ue=pe.length;ae<ue;ae++){let Ae=n.get(pe[ae]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=s.createTexture(),o.memory.textures++)}if(H.samples>0&&ye(H)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ae=0;ae<pe.length;ae++){let ue=pe[ae];K.__webglColorRenderbuffer[ae]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[ae]);let Ae=r.convert(ue.format,ue.colorSpace),U=r.convert(ue.type),fe=S(ue.internalFormat,Ae,U,ue.normalized,ue.colorSpace,H.isXRRenderTarget===!0),oe=mt(H);s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,fe,H.width,H.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ae,s.RENDERBUFFER,K.__webglColorRenderbuffer[ae])}s.bindRenderbuffer(s.RENDERBUFFER,null),H.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(K.__webglDepthRenderbuffer,H,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,Me.__webglTexture),Le(s.TEXTURE_CUBE_MAP,R);for(let ae=0;ae<6;ae++)if(R.mipmaps.length>0)for(let ue=0;ue<R.mipmaps.length;ue++)te(K.__webglFramebuffer[ae][ue],H,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ue);else te(K.__webglFramebuffer[ae],H,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);y(R)?_(s.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let ae=0,ue=pe.length;ae<ue;ae++){let Ae=pe[ae],U=n.get(Ae),fe=s.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(fe=H.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(fe,U.__webglTexture),Le(fe,Ae),te(K.__webglFramebuffer,H,Ae,s.COLOR_ATTACHMENT0+ae,fe,0),y(Ae)&&_(fe)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(ae=H.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ae,Me.__webglTexture),Le(ae,R),R.mipmaps.length>0)for(let ue=0;ue<R.mipmaps.length;ue++)te(K.__webglFramebuffer[ue],H,R,s.COLOR_ATTACHMENT0,ae,ue);else te(K.__webglFramebuffer,H,R,s.COLOR_ATTACHMENT0,ae,0);y(R)?_(ae):R.mipmaps.length>0&&s.texParameteri(ae,s.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}H.depthBuffer&&De(H)}function N(H){let R=H.textures;for(let K=0,Me=R.length;K<Me;K++){let pe=R[K];if(y(pe)&&pe.mipmapsAutoUpdate===!0){let be=b(H),Ce=n.get(pe).__webglTexture;t.bindTexture(be,Ce),_(be),t.unbindTexture()}}}let st=[];function Ke(H){if(H.samples>0){if(ye(H)===!1){let R=H.textures,K=H.width,Me=H.height,pe=s.COLOR_BUFFER_BIT,be=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=n.get(H),ae=R.length>1;if(ae)for(let Ae=0;Ae<R.length;Ae++)t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<R.length;Ae++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),ae){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let U=n.get(R[Ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,U,0)}s.blitFramebuffer(0,0,K,Me,0,0,K,Me,pe,s.NEAREST),l===!0&&(st.length=0,st.push(s.COLOR_ATTACHMENT0+Ae),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&st.push(be),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,st))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ae)for(let Ae=0;Ae<R.length;Ae++){t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let U=n.get(R[Ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ce.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,U,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&l){let R=H.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function mt(H){return Math.min(i.maxSamples,H.samples)}function ye(H){let R=n.get(H);return H.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function At(H){let R=o.render.frame;u.get(H)!==R&&(u.set(H,R),H.update())}function $e(H,R){let K=H.colorSpace,Me=H.format,pe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||K!==yo&&K!==Nn&&(Ut.getTransfer(K)===Xt?(Me!==bi||pe!==qn)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",K)),R}function tt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=Q,this.getTextureUnits=V,this.setTextureUnits=ge,this.setTexture2D=le,this.setTexture2DArray=Re,this.setTexture3D=we,this.setTextureCube=Ee,this.rebindTextures=Ge,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ye,this.dispose=F}function bE(s,e){function t(n,i=Nn){let r,o=Ut.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===wl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Su)return s.BYTE;if(n===bu)return s.SHORT;if(n===Wr)return s.UNSIGNED_SHORT;if(n===Rl)return s.INT;if(n===Mi)return s.UNSIGNED_INT;if(n===hi)return s.FLOAT;if(n===Si)return s.HALF_FLOAT;if(n===wu)return s.ALPHA;if(n===Au)return s.RGB;if(n===bi)return s.RGBA;if(n===Qi)return s.DEPTH_COMPONENT;if(n===ss)return s.DEPTH_STENCIL;if(n===Cl)return s.RED;if(n===Pl)return s.RED_INTEGER;if(n===Ps)return s.RG;if(n===Il)return s.RG_INTEGER;if(n===Ll)return s.RGBA_INTEGER;if(n===ea||n===ta||n===na||n===ia)if(o===Xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hl||n===Dl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ol||n===Fl||n===Bl||n===kl||n===Gl||n===sa||n===zl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ol||n===Fl)return o===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kl)return r.COMPRESSED_R11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sa)return r.COMPRESSED_RG11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===$l||n===jl||n===Ql||n===ec||n===tc||n===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ql)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ec)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===nc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ic||n===sc||n===rc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ic)return o===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oc||n===ac||n===ra||n===lc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===oc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var TE=`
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

}`,th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:TE,fragmentShader:RE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends Li{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,v=typeof XRWebGLBinding<"u",p=new th,m={},E=t.getContextAttributes(),y=null,_=null,b=[],S=[],x=new Te,M=null,C=null,T=new Hn;T.viewport=new an;let A=new Hn;A.viewport=new an;let I=[T,A],O=new _l,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let le=b[W];return le===void 0&&(le=new Ur,b[W]=le),le.getTargetRaySpace()},this.getControllerGrip=function(W){let le=b[W];return le===void 0&&(le=new Ur,b[W]=le),le.getGripSpace()},this.getHand=function(W){let le=b[W];return le===void 0&&(le=new Ur,b[W]=le),le.getHandSpace()};function q(W){let le=S.indexOf(W.inputSource);if(le===-1)return;let Re=b[le];Re!==void 0&&(Re.update(W.inputSource,W.frame,c||o),Re.dispatchEvent({type:W.type,data:W.inputSource}))}function G(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",re);for(let W=0;W<b.length;W++){let le=S[W];le!==null&&(S[W]=null,b[W].disconnect(le))}L=null,F=null,p.reset();for(let W in m)delete m[W];if(e.setRenderTarget(y),f=null,h=null,d=null,i=null,_=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),C!==null){let W=C.camera;W.fov=C.fov,W.zoom=C.zoom,W.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",G),i.addEventListener("inputsourceschange",re),E.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,we=null,Ee=null;E.depth&&(Ee=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=E.stencil?ss:Qi,we=E.stencil?tr:Mi);let ze={colorFormat:t.RGBA8,depthFormat:Ee,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ze),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Dn(h.textureWidth,h.textureHeight,{format:bi,type:qn,depthTexture:new ts(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Re={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Dn(f.framebufferWidth,f.framebufferHeight,{format:bi,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function re(W){for(let le=0;le<W.removed.length;le++){let Re=W.removed[le],we=S.indexOf(Re);we>=0&&(S[we]=null,b[we].disconnect(Re))}for(let le=0;le<W.added.length;le++){let Re=W.added[le],we=S.indexOf(Re);if(we===-1){for(let ze=0;ze<b.length;ze++)if(ze>=S.length){S.push(Re),we=ze;break}else if(S[ze]===null){S[ze]=Re,we=ze;break}if(we===-1)break}let Ee=b[we];Ee&&Ee.connect(Re)}}function Z(W,le){le===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(le.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let le=W.near,Re=W.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(Re=p.depthFar)),O.near=A.near=T.near=le,O.far=A.far=T.far=Re,(L!==O.near||F!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,F=O.far),O.layers.mask=W.layers.mask|6,T.layers.mask=O.layers.mask&-5,A.layers.mask=O.layers.mask&-3;let we=W.parent,Ee=O.cameras;Z(O,we);for(let ze=0;ze<Ee.length;ze++)Z(Ee[ze],we);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&W.isPerspectiveCamera&&(C={camera:W,fov:W.fov,zoom:W.zoom}),Q(W,O,we)};function Q(W,le,Re){Re===null?W.matrix.copy(le.matrixWorld):(W.matrix.copy(Re.matrixWorld),W.matrix.invert(),W.matrix.multiply(le.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(le.projectionMatrix),W.projectionMatrixInverse.copy(le.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Dr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(W){l=W,h!==null&&(h.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(W){return m[W]};let V=null;function ge(W,le){if(u=le.getViewerPose(c||o),g=le,u!==null){let Re=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let we=!1;Re.length!==O.cameras.length&&(O.cameras.length=0,we=!0);for(let Se=0;Se<Re.length;Se++){let Le=Re[Se],Ye=null;if(f!==null)Ye=f.getViewport(Le);else{let Y=d.getViewSubImage(h,Le);Ye=Y.viewport,Se===0&&(e.setRenderTargetTextures(_,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(_))}let ee=I[Se];ee===void 0&&(ee=new Hn,ee.layers.enable(Se),ee.viewport=new an,I[Se]=ee),ee.matrix.fromArray(Le.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Le.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),Se===0&&(O.matrix.copy(ee.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),we===!0&&O.cameras.push(ee)}let Ee=i.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Se=d.getDepthInformation(Re[0]);Se&&Se.isValid&&Se.texture&&p.init(Se,i.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Se=0;Se<Re.length;Se++){let Le=Re[Se].camera;if(Le){let Ye=m[Le];Ye||(Ye=new Lo,m[Le]=Ye);let ee=d.getCameraImage(Le);Ye.sourceTexture=ee}}}}for(let Re=0;Re<b.length;Re++){let we=S[Re],Ee=b[Re];we!==null&&Ee!==void 0&&Ee.update(we,le,c||o)}V&&V(W,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}let ce=new yf;ce.setAnimationLoop(ge),this.setAnimationLoop=function(W){V=W},this.dispose=function(){}}},wE=new Vt,If=new Et;If.set(-1,0,0,0,1,0,0,0,1);function AE(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Fu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,E,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,E,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Rn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Rn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=e.get(m),y=E.envMap,_=E.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(wE.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(If),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,E,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,E){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Rn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let E=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function CE(s,e,t,n){let i={},r={};function o(E,y){let _=y.program;n.uniformBlockBinding(E,_,i[E.id])}function a(E,y){let _=i[E.id];_===void 0&&(g(E),_=l(E),i[E.id]=_,E.addEventListener("dispose",p));let b=y.program;n.updateUBOMapping(E,b);let S=e.render.frame;r[E.id]!==S&&(c(E),r[E.id]=S)}function l(E){let y=s.createBuffer(),_=E.__size,b=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,b),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(E){let y=i[E.id],_=E.uniforms,b=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,x=_.length;S<x;S++){let M=_[S];if(Array.isArray(M))for(let C=0,T=M.length;C<T;C++)u(M[C],S,C,b);else u(M,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(E,y,_,b){if(h(E,y,_,b)===!0){let S=E.__offset,x=E.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let T=x[C],A=v(T,!0);d(T,E.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,E.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,E.__data)}}function d(E,y,_){typeof E=="number"||typeof E=="boolean"?y[_]=E:E.isMatrix3?(y[_]=E.elements[0],y[_+1]=E.elements[1],y[_+2]=E.elements[2],y[_+3]=0,y[_+4]=E.elements[3],y[_+5]=E.elements[4],y[_+6]=E.elements[5],y[_+7]=0,y[_+8]=E.elements[6],y[_+9]=E.elements[7],y[_+10]=E.elements[8],y[_+11]=0):ArrayBuffer.isView(E)?y.set(E.subarray(0,y.length-_),_):E.toArray(y,_)}function h(E,y,_,b){let S=E.value,x=y+"_"+_;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let M=b[x],C=!1;for(let T=0;T<S.length;T++)f(S[T],M,T)===!0&&(C=!0);return C}return f(S,b,x)}function f(E,y,_){if(y[_]===void 0)return typeof E=="number"||typeof E=="boolean"?y[_]=E:ArrayBuffer.isView(E)?y[_]=E.slice():y[_]=E.clone(),!0;{let b=y[_];if(typeof E=="number"||typeof E=="boolean"){if(b!==E)return y[_]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(b.equals(E)===!1)return b.copy(E),!0}}return!1}function g(E){let y=E.uniforms,_=0,b=16;for(let x=0,M=y.length;x<M;x++){let C=Array.isArray(y[x])?y[x]:[y[x]];for(let T=0,A=C.length;T<A;T++){let I=C[T],O=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(y[x])||Array.isArray(I.value),F=_;for(let G=0,re=O.length;G<re;G++){let Z=O[G],Q=v(Z,L),V=_%b,ge=V%Q.boundary,ce=V+ge;_+=ge,ce!==0&&b-ce<Q.storage&&(_+=b-ce),G===0&&(F=_),_+=Q.storage}let q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new q((_-F)/Float32Array.BYTES_PER_ELEMENT),I.__offset=F}}let S=_%b;return S>0&&(_+=b-S),E.__size=_,E.__cache={},this}function v(E,y){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=16,_.storage=48):E.isMatrix4?(_.boundary=16,_.storage=64):E.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(_.boundary=16,_.storage=E.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",E),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(E){let y=E.target;y.removeEventListener("dispose",p),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let E in i)s.deleteBuffer(i[E]);i={},r={}}return{bind:o,update:a,dispose:m}}var PE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function IE(){return Ui===null&&(Ui=new Ao(PE,16,16,Ps,Si),Ui.name="DFG_LUT",Ui.minFilter=pn,Ui.magFilter=pn,Ui.wrapS=Pi,Ui.wrapT=Pi,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var hc=class{constructor(e={}){let{canvas:t=Bd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=qn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=f,p=new Set([Ll,Il,Pl]),m=new Set([qn,Mi,Wr,tr,wl,Al]),E=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},b=null,S=null,x=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,I=null,O=null,L=null,F=null;this._outputColorSpace=Ft;let q=0,G=0,re=null,Z=-1,Q=null,V=new an,ge=new an,ce=null,W=new Ue(0),le=0,Re=t.width,we=t.height,Ee=1,ze=null,pt=null,Se=new an(0,0,Re,we),Le=new an(0,0,Re,we),Ye=!1,ee=new bs,Y=new tl,B=!1,z=!1,te=new Vt,_e=new P,me=new an,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Ve(){return re===null?Ee:1}let N=n;function st(w,k){return t.getContext(w,k)}let Ke,mt,ye,At,$e,tt,H,R,K,Me,pe,be,Ce,ae,ue,Ae,U,fe,oe,Oe,Ne,He,et;try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",qe,!1),N===null){let k="webgl2";if(N=st(k,w),N===null)throw st(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(w){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),gt("WebGLRenderer: "+w.message),w}function _t(){Ke=new zx(N),Ke.init(),Ne=new bE(N,Ke),mt=new Ix(N,Ke,e,Ne),ye=new ME(N,Ke),mt.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),O=N.createFramebuffer(),L=N.createFramebuffer(),F=N.createFramebuffer(),At=new Xx(N),$e=new lE,tt=new SE(N,Ke,ye,$e,mt,Ne,At),H=new Gx(T),R=new Y0(N),He=new Cx(N,R),K=new Vx(N,R,At,He),Me=new Yx(N,K,R,He,At),fe=new qx(N,mt,tt),ue=new Lx($e),pe=new aE(T,H,Ke,mt,He,ue),be=new AE(T,$e),Ce=new uE,ae=new gE(Ke),U=new Ax(T,H,ye,Me,g,l),Ae=new yE(T,Me,mt),et=new CE(N,At,mt,ye),oe=new Px(N,Ke,At),Oe=new Wx(N,Ke,At),At.programs=pe.programs,T.capabilities=mt,T.extensions=Ke,T.properties=$e,T.renderLists=Ce,T.shadowMap=Ae,T.state=ye,T.info=At}v!==qn&&(C=new Jx(v,t.width,t.height,a,i,r));let Ie=new nh(T,N);this.xr=Ie,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=Ke.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ke.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ee},this.setPixelRatio=function(w){w!==void 0&&(Ee=w,this.setSize(Re,we,!1))},this.getSize=function(w){return w.set(Re,we)},this.setSize=function(w,k,ie=!0){if(Ie.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=w,we=k,t.width=Math.floor(w*Ee),t.height=Math.floor(k*Ee),ie===!0&&(t.style.width=w+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(Re*Ee,we*Ee).floor()},this.setDrawingBufferSize=function(w,k,ie){Re=w,we=k,Ee=ie,t.width=Math.floor(w*ie),t.height=Math.floor(k*ie),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(v===qn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(V)},this.getViewport=function(w){return w.copy(Se)},this.setViewport=function(w,k,ie,$){w.isVector4?Se.set(w.x,w.y,w.z,w.w):Se.set(w,k,ie,$),ye.viewport(V.copy(Se).multiplyScalar(Ve()).round())},this.getScissor=function(w){return w.copy(Le)},this.setScissor=function(w,k,ie,$){w.isVector4?Le.set(w.x,w.y,w.z,w.w):Le.set(w,k,ie,$),ye.scissor(ge.copy(Le).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(w){ye.setScissorTest(Ye=w)},this.setOpaqueSort=function(w){ze=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,ie=!0){let $=0;if(w){let j=!1;if(re!==null){let Fe=re.texture.format;j=p.has(Fe)}if(j){let Fe=re.texture.type,je=m.has(Fe),Be=U.getClearColor(),D=U.getClearAlpha(),se=Be.r,he=Be.g,Pe=Be.b;je?(E[0]=se,E[1]=he,E[2]=Pe,E[3]=D,N.clearBufferuiv(N.COLOR,0,E)):(y[0]=se,y[1]=he,y[2]=Pe,y[3]=D,N.clearBufferiv(N.COLOR,0,y))}else $|=N.COLOR_BUFFER_BIT}k&&($|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),U.dispose(),Ce.dispose(),ae.dispose(),tt.dispose(),$e.dispose(),H.dispose(),Me.dispose(),K.dispose(),He.dispose(),et.dispose(),pe.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Vi),Ie.removeEventListener("sessionend",cs),jn.stop()};function it(w){w.preventDefault(),Hu("WebGLRenderer: Context Lost."),A=!0}function vt(){Hu("WebGLRenderer: Context Restored."),A=!1;let w=At.autoReset,k=Ae.enabled,ie=Ae.autoUpdate,$=Ae.needsUpdate,j=Ae.type;_t(),At.autoReset=w,Ae.enabled=k,Ae.autoUpdate=ie,Ae.needsUpdate=$,Ae.type=j}function qe(w){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ot(w){let k=w.target;k.removeEventListener("dispose",Ot),sn(k)}function sn(w){$n(w),$e.remove(w)}function $n(w){let k=$e.get(w).programs;k!==void 0&&(k.forEach(function(ie){pe.releaseProgram(ie)}),w.isShaderMaterial&&pe.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,ie,$,j,Fe){k===null&&(k=De);let je=j.isMesh&&j.matrixWorld.determinantAffine()<0,Be=ds(w,k,ie,$,j);ye.setMaterial($,je);let D=ie.index,se=1;if($.wireframe===!0){if(D=K.getWireframeAttribute(ie),D===void 0)return;se=2}let he=ie.drawRange,Pe=ie.attributes.position,xe=he.start*se,Ze=(he.start+he.count)*se;Fe!==null&&(xe=Math.max(xe,Fe.start*se),Ze=Math.min(Ze,(Fe.start+Fe.count)*se)),D!==null?(xe=Math.max(xe,0),Ze=Math.min(Ze,D.count)):Pe!=null&&(xe=Math.max(xe,0),Ze=Math.min(Ze,Pe.count));let nt=Ze-xe;if(nt<0||nt===1/0)return;He.setup(j,$,Be,ie,D);let We,Qe=oe;if(D!==null&&(We=R.get(D),Qe=Oe,Qe.setIndex(We)),j.isMesh)$.wireframe===!0?(ye.setLineWidth($.wireframeLinewidth*Ve()),Qe.setMode(N.LINES)):Qe.setMode(N.TRIANGLES);else if(j.isLine){let rt=$.linewidth;rt===void 0&&(rt=1),ye.setLineWidth(rt*Ve()),j.isLineSegments?Qe.setMode(N.LINES):j.isLineLoop?Qe.setMode(N.LINE_LOOP):Qe.setMode(N.LINE_STRIP)}else j.isPoints?Qe.setMode(N.POINTS):j.isSprite&&Qe.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))Qe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let rt=j._multiDrawStarts,ve=j._multiDrawCounts,Tt=j._multiDrawCount,ht=D?R.get(D).bytesPerElement:1,rn=$e.get($).currentProgram.getUniforms();for(let Gt=0;Gt<Tt;Gt++)rn.setValue(N,"_gl_DrawID",Gt),Qe.render(rt[Gt]/ht,ve[Gt])}else if(j.isInstancedMesh)Qe.renderInstances(xe,nt,j.count);else if(ie.isInstancedBufferGeometry){let rt=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,ve=Math.min(ie.instanceCount,rt);Qe.renderInstances(xe,nt,ve)}else Qe.render(xe,nt)};function as(w,k,ie,$){I!==null&&w.isNodeMaterial&&I.setObject($,w),B===!0&&ue.setState(w,ie,!1),w.transparent===!0&&w.side===xt&&w.forceSinglePass===!1?(w.side=Rn,w.needsUpdate=!0,mi(w,k,$),w.side=Cs,w.needsUpdate=!0,mi(w,k,$),w.side=xt):mi(w,k,$)}this.compile=function(w,k,ie=null){ie===null&&(ie=w),I!==null&&I.renderStart(w,k,ie),S=ae.get(ie),S.init(k),M.push(S),ie.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),w!==ie&&w.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),z=this.localClippingEnabled,B=ue.init(this.clippingPlanes,z),B===!0&&ue.setGlobalState(this.clippingPlanes,k),I!==null&&Ae.render(S.state.shadowsArray,ie,k);let $=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Fe=j.material;if(Fe)if(Array.isArray(Fe))for(let je=0;je<Fe.length;je++){let Be=Fe[je];as(Be,ie,k,j),$.add(Be)}else as(Fe,ie,k,j),$.add(Fe)}),S=M.pop(),I!==null&&I.renderEnd(),$},this.compileAsync=function(w,k,ie=null){let $=this.compile(w,k,ie);return new Promise(j=>{function Fe(){if($.forEach(function(je){let D=$e.get(je).currentProgram;(D===void 0||D.isReady())&&$.delete(je)}),$.size===0){j(w);return}setTimeout(Fe,10)}Ke.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let ls=null;function pr(w){ls&&ls(w)}function Vi(){jn.stop()}function cs(){jn.start()}let jn=new yf;jn.setAnimationLoop(pr),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(w){ls=w,Ie.setAnimationLoop(w),w===null?jn.stop():jn.start()},Ie.addEventListener("sessionstart",Vi),Ie.addEventListener("sessionend",cs),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;I!==null&&I.renderStart(w,k);let ie=Ie.enabled===!0&&Ie.isPresenting===!0,$=C!==null&&(re===null||ie)&&C.begin(T,re);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(k),k=Ie.getCamera()),w.isScene===!0&&w.onBeforeRender(T,w,k,re),S=ae.get(w,M.length),S.init(k),S.state.textureUnits=tt.getTextureUnits(),M.push(S),te.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Y.setFromArrayCamera(k):ee.setFromProjectionMatrix(te,li,k.reversedDepth),z=this.localClippingEnabled,B=ue.init(this.clippingPlanes,z),b=Ce.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,Ie.enabled===!0&&Ie.isPresenting===!0){let je=T.xr.getDepthSensingMesh();je!==null&&us(je,k,-1/0,T.sortObjects)}us(w,k,0,T.sortObjects),b.finish(),I!==null&&I.updateLights(S.state.lightsArray),T.sortObjects===!0&&b.sort(ze,pt),Ge=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Ge&&U.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),B===!0&&ue.beginShadows();let j=S.state.shadowsArray;if(Ae.render(j,w,k),B===!0&&ue.endShadows(),($&&C.hasRenderPass())===!1){let je=b.opaque,Be=b.transmissive;if(S.setupLights(),k.isArrayCamera){let D=k.cameras;if(Be.length>0)for(let se=0,he=D.length;se<he;se++){let Pe=D[se];Os(je,Be,w,Pe)}Ge&&U.render(w);for(let se=0,he=D.length;se<he;se++){let Pe=D[se];Wi(b,w,Pe,Pe.viewport)}}else Be.length>0&&Os(je,Be,w,k),Ge&&U.render(w),Wi(b,w,k)}re!==null&&G===0&&(tt.updateMultisampleRenderTarget(re),tt.updateRenderTargetMipmap(re)),$&&C.end(T),w.isScene===!0&&w.onAfterRender(T,w,k),He.resetDefaultState(),Z=-1,Q=null,M.pop(),M.length>0?(S=M[M.length-1],tt.setTextureUnits(S.state.textureUnits),B===!0&&ue.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,I!==null&&I.renderEnd()};function us(w,k,ie,$){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)ie=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)S.pushLight(w),w.castShadow&&S.pushShadow(w);else if(w.isSprite){let je=k.isArrayCamera?Y:ee;if(!w.frustumCulled||w.intersectsFrustum(je)){$&&me.setFromMatrixPosition(w.matrixWorld).applyMatrix4(te);let Be=Me.update(w),D=w.material;D.visible&&b.push(w,Be,D,ie,me.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let je=k.isArrayCamera?Y:ee;if(!w.frustumCulled||w.intersectsFrustum(je)){let Be=Me.update(w),D=w.material;if($&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),me.copy(w.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),me.copy(Be.boundingSphere.center)),me.applyMatrix4(w.matrixWorld).applyMatrix4(te)),Array.isArray(D)){let se=Be.groups;for(let he=0,Pe=se.length;he<Pe;he++){let xe=se[he],Ze=D[xe.materialIndex];Ze&&Ze.visible&&b.push(w,Be,Ze,ie,me.z,xe,k)}}else D.visible&&b.push(w,Be,D,ie,me.z,null,k)}}}let Fe=w.children;for(let je=0,Be=Fe.length;je<Be;je++)us(Fe[je],k,ie,$)}function Wi(w,k,ie,$){let{opaque:j,transmissive:Fe,transparent:je}=w;S.setupLightsView(ie),B===!0&&ue.setGlobalState(T.clippingPlanes,ie),$&&ye.viewport(V.copy($)),j.length>0&&Xi(j,k,ie),Fe.length>0&&Xi(Fe,k,ie),je.length>0&&Xi(je,k,ie),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Os(w,k,ie,$){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[$.id]===void 0){let xe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[$.id]=new Dn(1,1,{generateMipmaps:!0,type:xe?Si:qn,minFilter:is,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let Fe=S.state.transmissionRenderTarget[$.id],je=$.viewport||V;Fe.setSize(je.z*T.transmissionResolutionScale,je.w*T.transmissionResolutionScale);let Be=T.getRenderTarget(),D=T.getActiveCubeFace(),se=T.getActiveMipmapLevel();T.setRenderTarget(Fe),T.getClearColor(W),le=T.getClearAlpha(),le<1&&T.setClearColor(16777215,.5),T.clear(),Ge&&U.render(ie);let he=T.toneMapping;T.toneMapping=Ni;let Pe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),S.setupLightsView($),B===!0&&ue.setGlobalState(T.clippingPlanes,$),Xi(w,ie,$),tt.updateMultisampleRenderTarget(Fe),tt.updateRenderTargetMipmap(Fe),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let Ze=0,nt=k.length;Ze<nt;Ze++){let We=k[Ze],{object:Qe,geometry:rt,material:ve,group:Tt}=We;if(ve.side===xt&&Qe.layers.test($.layers)){let ht=ve.side;ve.side=Rn,ve.needsUpdate=!0,hs(Qe,ie,$,rt,ve,Tt),ve.side=ht,ve.needsUpdate=!0,xe=!0}}xe===!0&&(tt.updateMultisampleRenderTarget(Fe),tt.updateRenderTargetMipmap(Fe))}T.setRenderTarget(Be,D,se),T.setClearColor(W,le),Pe!==void 0&&($.viewport=Pe),T.toneMapping=he}function Xi(w,k,ie){let $=k.isScene===!0?k.overrideMaterial:null;for(let j=0,Fe=w.length;j<Fe;j++){let je=w[j],{object:Be,geometry:D,group:se}=je,he=je.material;he.allowOverride===!0&&$!==null&&(he=$),Be.layers.test(ie.layers)&&hs(Be,k,ie,D,he,se)}}function hs(w,k,ie,$,j,Fe){I!==null&&j.isNodeMaterial&&I.setObject(w,j),w.onBeforeRender(T,k,ie,$,j,Fe),w.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(T,k,ie,$,w,Fe),j.transparent===!0&&j.side===xt&&j.forceSinglePass===!1?(j.side=Rn,j.needsUpdate=!0,T.renderBufferDirect(ie,k,$,j,w,Fe),j.side=Cs,j.needsUpdate=!0,T.renderBufferDirect(ie,k,$,j,w,Fe),j.side=xt):T.renderBufferDirect(ie,k,$,j,w,Fe),w.onAfterRender(T,k,ie,$,j,Fe)}function pi(w){let k=0;for(let ie of w)ie.texture!==null&&k++;return k}function mi(w,k,ie){k.isScene!==!0&&(k=De);let $=$e.get(w),j=S.state.lights,Fe=S.state.shadowsArray,je=j.state.version,Be=pe.getParameters(w,j.state,Fe,k,ie,S.state.lightProbeGridArray),D=pe.getProgramCacheKey(Be),se=$.programs;$.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let he=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;$.envMap=H.get(w.envMap||$.environment,he),$.envMapRotation=$.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,se===void 0&&(w.addEventListener("dispose",Ot),se=new Map,$.programs=se,$.programVariants=new Map);let Pe=se.get(D);if(Pe!==void 0){if($.currentProgram===Pe&&$.lightsStateVersion===je)return ks(w,Be),Pe}else Be.uniforms=pe.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,ie,Be),w.onBeforeCompile(Be,T),Pe=pe.acquireProgram(Be,D),se.set(D,Pe),$.uniforms=Be.uniforms;let xe=$.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(xe.clippingPlanes=ue.uniform),ks(w,Be),$.needsLights=Gs(w),$.lightsStateVersion=je,$.needsLights&&(xe.ambientLightColor.value=j.state.ambient,xe.lightProbe.value=j.state.probe,xe.sunLights.value=j.state.sun,xe.sunLightShadows.value=j.state.sunShadow,xe.directionalLights.value=j.state.directional,xe.directionalLightShadows.value=j.state.directionalShadow,xe.spotLights.value=j.state.spot,xe.spotLightShadows.value=j.state.spotShadow,xe.rectAreaLights.value=j.state.rectArea,xe.ltc_1.value=j.state.rectAreaLTC1,xe.ltc_2.value=j.state.rectAreaLTC2,xe.pointLights.value=j.state.point,xe.pointLightShadows.value=j.state.pointShadow,xe.hemisphereLights.value=j.state.hemi,xe.sunShadowMatrix.value=j.state.sunShadowMatrix,xe.sunShadowCascade.value=j.state.sunShadowCascade,xe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,xe.spotLightMatrix.value=j.state.spotLightMatrix,xe.spotLightMap.value=j.state.spotLightMap,xe.pointShadowMatrix.value=j.state.pointShadowMatrix),$.numLightProbeGrids=pi(S.state.lightProbeGridArray),$.currentProgram=Pe,$.uniformsList=null,Pe}function Fs(w,k,ie,$,j){let Fe=$e.get(w),je=Fe.currentProgram.id+","+$+","+j,Be=Fe.programVariants.get(je);return Be===void 0?(Be=mi(w,k,ie),Fe.programVariants.set(je,Be)):(Fe.currentProgram=Be,Fe.uniformsList=null,Fe.outputColorSpace=$,Fe.toneMapping=j),Be}function Bs(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Xr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function ks(w,k){let ie=$e.get(w);ie.outputColorSpace=k.outputColorSpace,ie.batching=k.batching,ie.batchingColor=k.batchingColor,ie.instancing=k.instancing,ie.instancingColor=k.instancingColor,ie.instancingMorph=k.instancingMorph,ie.skinning=k.skinning,ie.morphTargets=k.morphTargets,ie.morphNormals=k.morphNormals,ie.morphColors=k.morphColors,ie.morphTargetsCount=k.morphTargetsCount,ie.numClippingPlanes=k.numClippingPlanes,ie.numIntersection=k.numClipIntersection,ie.vertexAlphas=k.vertexAlphas,ie.vertexTangents=k.vertexTangents,ie.toneMapping=k.toneMapping}function ds(w,k,ie,$,j){k.isScene!==!0&&(k=De),tt.resetTextureUnits();let Fe=k.fog,je=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,Be=re===null?T.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ut.workingColorSpace,D=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,se=H.get($.envMap||je,D),he=$.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Pe=!!ie.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),xe=!!ie.morphAttributes.position,Ze=!!ie.morphAttributes.normal,nt=!!ie.morphAttributes.color,We=Ni;$.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(We=T.toneMapping);let Qe=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,rt=Qe!==void 0?Qe.length:0,ve=$e.get($),Tt=S.state.lights;if(B===!0&&(z===!0||w!==Q)){let Ht=w===Q&&$.id===Z;ue.setState($,w,Ht)}let ht=!1,rn=!1;$.version===ve.__version?ve.needsLights&&ve.lightsStateVersion!==Tt.state.version||j.isBatchedMesh&&ve.batching===!1||!j.isBatchedMesh&&ve.batching===!0||j.isBatchedMesh&&ve.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ve.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ve.instancing===!1||!j.isInstancedMesh&&ve.instancing===!0||j.isSkinnedMesh&&ve.skinning===!1||!j.isSkinnedMesh&&ve.skinning===!0||j.isInstancedMesh&&ve.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ve.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ve.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ve.instancingMorph===!1&&j.morphTexture!==null||ve.envMap!==se||$.fog===!0&&ve.fog!==Fe||ve.numClippingPlanes!==void 0&&(ve.numClippingPlanes!==ue.numPlanes||ve.numIntersection!==ue.numIntersection)||ve.vertexAlphas!==he||ve.vertexTangents!==Pe||ve.morphTargets!==xe||ve.morphNormals!==Ze||ve.morphColors!==nt||ve.morphTargetsCount!==rt||ve.numLightProbeGrids!==pi(S.state.lightProbeGridArray)?ht=!0:(ve.outputColorSpace!==Be||ve.toneMapping!==We)&&(rn=!0):(ht=!0,ve.__version=$.version);let Gt=ve.currentProgram;(ht===!0||rn===!0)&&(Gt=rn===!0?Fs($,k,j,Be,We):mi($,k,j),I&&$.isNodeMaterial&&I.onUpdateProgram($,Gt,ve));let on=!1,Mn=!1,gn=!1,yt=Gt.getUniforms(),Lt=ve.uniforms;if(ye.useProgram(Gt.program)&&(on=!0,Mn=!0,gn=!0),$.id!==Z&&(Z=$.id,Mn=!0),on||Q!==w){ye.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),yt.setValue(N,"projectionMatrix",w.projectionMatrix),yt.setValue(N,"viewMatrix",w.matrixWorldInverse);let St=yt.map.cameraPosition;St!==void 0&&St.setValue(N,_e.setFromMatrixPosition(w.matrixWorld)),mt.logarithmicDepthBuffer&&yt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&yt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,Mn=!0,gn=!0)}if(ve.needsLights&&(Tt.state.sunShadowMap.length>0&&yt.setValue(N,"sunShadowMap",Tt.state.sunShadowMap,tt),Tt.state.directionalShadowMap.length>0&&yt.setValue(N,"directionalShadowMap",Tt.state.directionalShadowMap,tt),Tt.state.spotShadowMap.length>0&&yt.setValue(N,"spotShadowMap",Tt.state.spotShadowMap,tt),Tt.state.pointShadowMap.length>0&&yt.setValue(N,"pointShadowMap",Tt.state.pointShadowMap,tt)),j.isSkinnedMesh){yt.setOptional(N,j,"bindMatrix"),yt.setOptional(N,j,"bindMatrixInverse");let Ht=j.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),yt.setValue(N,"boneTexture",Ht.boneTexture,tt))}j.isBatchedMesh&&(yt.setOptional(N,j,"batchingTexture"),yt.setValue(N,"batchingTexture",j._matricesTexture,tt),yt.setOptional(N,j,"batchingIdTexture"),yt.setValue(N,"batchingIdTexture",j._indirectTexture,tt),yt.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&yt.setValue(N,"batchingColorTexture",j._colorsTexture,tt));let zt=ie.morphAttributes;if((zt.position!==void 0||zt.normal!==void 0||zt.color!==void 0)&&fe.update(j,ie,Gt),(Mn||ve.receiveShadow!==j.receiveShadow)&&(ve.receiveShadow=j.receiveShadow,yt.setValue(N,"receiveShadow",j.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(Lt.envMapIntensity.value=k.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=IE()),Mn){if(yt.setValue(N,"toneMappingExposure",T.toneMappingExposure),ve.needsLights&&gi(Lt,gn),Fe&&$.fog===!0&&be.refreshFogUniforms(Lt,Fe),be.refreshMaterialUniforms(Lt,$,Ee,we,S.state.transmissionRenderTarget[w.id]),ve.needsLights&&ve.numLightProbeGrids>0){let Ht=_,St=0;for(let Wt of S.state.lightProbeGridArray)Wt.texture!==null&&(Ht.textures[St]=Wt.texture,Ht.min[St]=Wt.boundingBox.min,Ht.max[St]=Wt.boundingBox.max,Ht.resolution[St]=Wt.resolution,St++);for(let Wt in Ht)Ht[Wt].length=St;Lt.probesSH.value=Ht.textures,Lt.probesMin.value=Ht.min,Lt.probesMax.value=Ht.max,Lt.probesResolution.value=Ht.resolution}Xr.upload(N,Bs(ve),Lt,tt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Xr.upload(N,Bs(ve),Lt,tt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&yt.setValue(N,"center",j.center),yt.setValue(N,"modelViewMatrix",j.modelViewMatrix),yt.setValue(N,"normalMatrix",j.normalMatrix),yt.setValue(N,"modelMatrix",j.matrixWorld),$.uniformsGroups!==void 0){let Ht=$.uniformsGroups;for(let St=0,Wt=Ht.length;St<Wt;St++){let qi=Ht[St];et.update(qi,Gt),et.bind(qi,Gt)}}return Gt}function gi(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Gs(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(w,k,ie){let $=$e.get(w);$.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),$e.get(w.texture).__webglTexture=k,$e.get(w.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:ie,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let ie=$e.get(w);ie.__webglFramebuffer=k,ie.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,ie=0){re=w,q=k,G=ie;let $=null,j=!1,Fe=!1;if(w){let Be=$e.get(w);if(Be.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(N.FRAMEBUFFER,Be.__webglFramebuffer),V.copy(w.viewport),ge.copy(w.scissor),ce=w.scissorTest,ye.viewport(V),ye.scissor(ge),ye.setScissorTest(ce),Z=-1;return}else if(Be.__webglFramebuffer===void 0)tt.setupRenderTarget(w);else if(Be.__hasExternalTextures)tt.rebindTextures(w,$e.get(w.texture).__webglTexture,$e.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let he=w.depthTexture;if(Be.__boundDepthTexture!==he){if(he!==null&&$e.has(he)&&(w.width!==he.image.width||w.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(w)}}let D=w.texture;(D.isData3DTexture||D.isDataArrayTexture||D.isCompressedArrayTexture)&&(Fe=!0);let se=$e.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(se[k])?$=se[k][ie]:$=se[k],j=!0):w.samples>0&&tt.useMultisampledRTT(w)===!1?$=$e.get(w).__webglMultisampledFramebuffer:Array.isArray(se)?$=se[ie]:$=se,V.copy(w.viewport),ge.copy(w.scissor),ce=w.scissorTest}else V.copy(Se).multiplyScalar(Ee).floor(),ge.copy(Le).multiplyScalar(Ee).floor(),ce=Ye;if(ie!==0&&($=O),ye.bindFramebuffer(N.FRAMEBUFFER,$)&&ye.drawBuffers(w,$),ye.viewport(V),ye.scissor(ge),ye.setScissorTest(ce),j){let Be=$e.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,Be.__webglTexture,ie)}else if(Fe){let Be=k;for(let D=0;D<w.textures.length;D++){let se=$e.get(w.textures[D]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+D,se.__webglTexture,ie,Be)}}else if(w!==null&&ie!==0){let Be=$e.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Be.__webglTexture,ie)}Z=-1};function fs(w){let k=$e.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=mt.textureFormatReadable(w.format),k.__typeReadable=mt.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,ie,$,j,Fe,je,Be=0){if(!(w&&w.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let D=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&je!==void 0&&(D=D[je],Array.isArray(D)&&(D=D[0])),D){ye.bindFramebuffer(N.FRAMEBUFFER,D);try{let se=w.textures[Be],he=se.format,Pe=se.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Be);let xe=fs(se);if(xe.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-$&&ie>=0&&ie<=w.height-j&&N.readPixels(k,ie,$,j,Ne.convert(he),Ne.convert(Pe),Fe)}finally{let se=re!==null?$e.get(re).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(w,k,ie,$,j,Fe,je,Be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let D=$e.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&je!==void 0&&(D=D[je],Array.isArray(D)&&(D=D[0])),D)if(k>=0&&k<=w.width-$&&ie>=0&&ie<=w.height-j){ye.bindFramebuffer(N.FRAMEBUFFER,D);let se=w.textures[Be],he=se.format,Pe=se.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Be);let xe=fs(se);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ze=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ze),N.bufferData(N.PIXEL_PACK_BUFFER,Fe.byteLength,N.STREAM_READ),N.readPixels(k,ie,$,j,Ne.convert(he),Ne.convert(Pe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);let nt=re!==null?$e.get(re).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,nt);let We=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Gd(N,We,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ze),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Fe),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ze),N.deleteSync(We),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,ie=0){let $=Math.pow(2,-ie),j=Math.floor(w.image.width*$),Fe=Math.floor(w.image.height*$),je=k!==null?k.x:0,Be=k!==null?k.y:0;tt.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,ie,0,0,je,Be,j,Fe),ye.unbindTexture()},this.copyTextureToTexture=function(w,k,ie=null,$=null,j=0,Fe=0){let je,Be,D,se,he,Pe,xe,Ze,nt,We=w.isCompressedTexture?w.mipmaps[Fe]:w.image;if(ie!==null)je=ie.max.x-ie.min.x,Be=ie.max.y-ie.min.y,D=ie.isBox3?ie.max.z-ie.min.z:1,se=ie.min.x,he=ie.min.y,Pe=ie.isBox3?ie.min.z:0;else{let yt=Math.pow(2,-j);je=Math.floor(We.width*yt),Be=Math.floor(We.height*yt),w.isDataArrayTexture?D=We.depth:w.isData3DTexture?D=Math.floor(We.depth*yt):D=1,se=0,he=0,Pe=0}$!==null?(xe=$.x,Ze=$.y,nt=$.z):(xe=0,Ze=0,nt=0);let Qe=Ne.convert(k.format),rt=Ne.convert(k.type),ve;k.isData3DTexture?(tt.setTexture3D(k,0),ve=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(tt.setTexture2DArray(k,0),ve=N.TEXTURE_2D_ARRAY):(tt.setTexture2D(k,0),ve=N.TEXTURE_2D),ye.activeTexture(N.TEXTURE0),ye.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),ye.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ye.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);let Tt=ye.getParameter(N.UNPACK_ROW_LENGTH),ht=ye.getParameter(N.UNPACK_IMAGE_HEIGHT),rn=ye.getParameter(N.UNPACK_SKIP_PIXELS),Gt=ye.getParameter(N.UNPACK_SKIP_ROWS),on=ye.getParameter(N.UNPACK_SKIP_IMAGES);ye.pixelStorei(N.UNPACK_ROW_LENGTH,We.width),ye.pixelStorei(N.UNPACK_IMAGE_HEIGHT,We.height),ye.pixelStorei(N.UNPACK_SKIP_PIXELS,se),ye.pixelStorei(N.UNPACK_SKIP_ROWS,he),ye.pixelStorei(N.UNPACK_SKIP_IMAGES,Pe);let Mn=w.isDataArrayTexture||w.isData3DTexture,gn=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let yt=$e.get(w),Lt=$e.get(k),zt=$e.get(yt.__renderTarget),Ht=$e.get(Lt.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,zt.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let St=0;St<D;St++)Mn&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$e.get(w).__webglTexture,j,Pe+St),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$e.get(k).__webglTexture,Fe,nt+St)),N.blitFramebuffer(se,he,se+je,he+Be,xe,Ze,xe+je,Ze+Be,N.DEPTH_BUFFER_BIT,N.NEAREST);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||w.isRenderTargetTexture||$e.has(w)){let yt=$e.get(w),Lt=$e.get(k);ye.bindFramebuffer(N.READ_FRAMEBUFFER,L),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let zt=0;zt<D;zt++)Mn?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yt.__webglTexture,j,Pe+zt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yt.__webglTexture,j),gn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.__webglTexture,Fe,nt+zt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Lt.__webglTexture,Fe),j!==0?N.blitFramebuffer(se,he,se+je,he+Be,xe,Ze,xe+je,Ze+Be,N.COLOR_BUFFER_BIT,N.NEAREST):gn?N.copyTexSubImage3D(ve,Fe,xe,Ze,nt+zt,se,he,je,Be):N.copyTexSubImage2D(ve,Fe,xe,Ze,se,he,je,Be);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else gn?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(ve,Fe,xe,Ze,nt,je,Be,D,Qe,rt,We.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(ve,Fe,xe,Ze,nt,je,Be,D,Qe,We.data):N.texSubImage3D(ve,Fe,xe,Ze,nt,je,Be,D,Qe,rt,We):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Fe,xe,Ze,je,Be,Qe,rt,We.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Fe,xe,Ze,We.width,We.height,Qe,We.data):N.texSubImage2D(N.TEXTURE_2D,Fe,xe,Ze,je,Be,Qe,rt,We);ye.pixelStorei(N.UNPACK_ROW_LENGTH,Tt),ye.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ht),ye.pixelStorei(N.UNPACK_SKIP_PIXELS,rn),ye.pixelStorei(N.UNPACK_SKIP_ROWS,Gt),ye.pixelStorei(N.UNPACK_SKIP_IMAGES,on),Fe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&N.generateMipmap(ve),ye.unbindTexture()},this.initRenderTarget=function(w){$e.get(w).__webglFramebuffer===void 0&&tt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?tt.setTextureCube(w,0):w.isData3DTexture?tt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?tt.setTexture2DArray(w,0):tt.setTexture2D(w,0),ye.unbindTexture()},this.resetState=function(){q=0,G=0,re=null,ye.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var pc=class extends ys{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new wt;e.deleteAttribute("uv");let t=new kt({side:Rn}),n=new kt,i=new Ks(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new X(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Ss(e,n,6),a=new mn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new X(e,Zr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new X(e,Zr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new X(e,Zr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new X(e,Zr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let h=new X(e,Zr(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let f=new X(e,Zr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Zr(s){return new qo({color:0,emissive:16777215,emissiveIntensity:s})}function or(s,e){let t=s.length;if(e<=s[0][0])return s[0][1];if(e>=s[t-1][0])return s[t-1][1];let n=0;for(let b=0;b<t-1;b++)if(e>=s[b][0]&&e<=s[b+1][0]){n=b;break}let i=s[Math.max(0,n-1)],r=s[n],o=s[n+1],a=s[Math.min(t-1,n+2)],l=o[0]-r[0],c=l>1e-6?(e-r[0])/l:0,u=(r[1]-i[1])/Math.max(1e-6,r[0]-i[0]),d=(o[1]-r[1])/Math.max(1e-6,l),h=(a[1]-o[1])/Math.max(1e-6,a[0]-o[0]),f=n===0?d:u*d<=0?0:.5*(u+d),g=n+1===t-1?d:d*h<=0?0:.5*(d+h),v=c*c,p=v*c,m=2*p-3*v+1,E=p-2*v+c,y=-2*p+3*v,_=p-v;return m*r[1]+E*l*f+y*o[1]+_*l*g}function LE(s,e){let t=s.length-3,n=J.clamp(e,0,1)*t,i=Math.min(t-1,Math.floor(n)),r=n-i,o=s[i],a=s[i+1],l=s[i+2],c=s[i+3],u=r*r,d=u*r,h=.5*(2*a[0]+(-o[0]+l[0])*r+(2*o[0]-5*a[0]+4*l[0]-c[0])*u+(-o[0]+3*a[0]-3*l[0]+c[0])*d),f=.5*(2*a[1]+(-o[1]+l[1])*r+(2*o[1]-5*a[1]+4*l[1]-c[1])*u+(-o[1]+3*a[1]-3*l[1]+c[1])*d);return[h,f]}var Jt=-2.35,On=2.35,sr=1.7,rr=-1.72,Fn=1.39,yn=-1.32,ii=.336,Lf=.362,si=.368,Fi=-.02,rs=.88,os=-.9,Bi=-.06,Jr=1.05,mc=2.16,Yn=-1.96,jt=-2.18,HE=[[-2.35,.215],[-2.2,.195],[-1.82,.174],[-1.32,.165],[0,.165],[1.39,.165],[1.88,.17],[2.18,.178],[2.35,.188]],DE=[[-2.35,.675],[-2.22,.842],[-1.98,.915],[-1.66,.93],[-1.32,.918],[-.5,.888],[.25,.858],[1.02,.832],[1.48,.805],[1.86,.758],[2.12,.708],[2.26,.665],[2.35,.625]],NE=[[-2.35,.675],[-2.25,.882],[-2.11,1.118],[-1.96,1.268],[-1.66,1.32],[-1,1.335],[-.22,1.338],[.22,1.318],[.64,1.125],[1.04,.87],[1.48,.845],[1.86,.788],[2.12,.728],[2.26,.678],[2.35,.625]],ih=[[-1.72,.914],[-1.52,.926],[-1.32,.936],[-.6,.914],[.18,.908],[.88,.914],[1.39,.932],[1.7,.908]],UE=[[-2.35,0],[-2.22,.34],[-2.02,.495],[-1.74,.555],[-1.08,.582],[-.22,.586],[.22,.568],[.68,.588],[1.04,.658],[1.52,.648],[1.88,.578],[2.16,.39],[2.35,0]];function Hf(s){return or(HE,s)}function OE(s){return or(DE,s)}function Is(s){return or(NE,s)}function Kr(s){if(s>sr){let e=or(ih,sr),t=J.clamp((s-sr)/(On-sr),0,1);return e*Math.pow(Math.max(0,1-Math.pow(t,2.38)),.44)}if(s<rr){let e=or(ih,rr),t=J.clamp((rr-s)/(rr-Jt),0,1);return e*Math.pow(Math.max(0,1-Math.pow(t,2.68)),.43)}return or(ih,s)}function FE(s){let e=Kr(s),t=or(UE,s);return Math.min(t,e*.78)}function BE(s){for(let e of[Fn,yn]){let t=Math.abs(s-e);if(t<si-1e-5){let n=Hf(s),i=Lf,r=i*.985;if(t<=r)return Math.max(n,ii+Math.sqrt(Math.max(0,i*i-t*t)));let o=J.clamp((t-r)/(si-r),0,1),a=ii+Math.sqrt(i*i-r*r);return J.lerp(a,n,Math.pow(o,.72))}}return null}function gc(s){let e=BE(s);if(e===null)return 0;let t=0,n=.55;for(let i=0;i<14;i++){let r=.5*(t+n);Bt(1,s,r).y<e?t=r:n=r}return .5*(t+n)}function Bt(s,e,t){let n=Hf(e),i=OE(e),r=Is(e),o=Kr(e),a=FE(e),l=Math.max(0,r-i),c=Math.max(.06,i-n),u=J.smoothstep(l,.03,.16),d=[o*.71,n-.014],h=[o*.945,n+c*.19],f=[o*1,n+c*.54],g=[o*.895,i],v=J.lerp(o*.64,J.lerp(o*.895,a,.52)+.036,u),p=i+l*.5,m=J.lerp(o*.34,a,u),E=i+l*J.lerp(.84,.955,u),y=[0,r],_=[o*.46,n-.034],b=[-m,E],[S,x]=LE([_,d,h,f,g,[v,p],[m,E],y,b],t),M=Math.max(0,S),C=e;if(e>1.88){let T=J.smoothstep(e,1.88,On),A=Math.sin(Math.pow(J.clamp(t,0,1),.72)*Math.PI),I=.018*J.smoothstep(t,0,.24)*(1-J.smoothstep(t,.35,.65));C+=(.052*A+I)*T}else if(e<-1.86){let T=J.smoothstep(-e,1.86,-Jt),A=Math.sin(J.clamp((t-.02)/.42,0,1)*Math.PI),I=Math.sin(Math.pow(J.clamp(t,0,1),.85)*Math.PI);C-=(.026*I+.044*A)*T}if(e>-.94&&e<.86&&t>.1&&t<.45){let T=.24+.12*J.smoothstep(e,.82,-.9),A=Math.abs(t-T);if(A<.075){let I=Math.cos(A/.075*Math.PI*.5);M-=.01*I*I}}for(let T of[Fn,yn]){let A=Math.hypot(e-T,x-ii),I=Lf+.045,O=.085,L=Math.abs(A-I);if(L<O){let F=.5*(1+Math.cos(L/O*Math.PI));M+=F*F*.018}}if(e>1.1&&e<2.2&&t>.72){let T=J.smoothstep(t,.72,.96),A=Math.sin(J.clamp((e-1.1)/(2.2-1.1),0,1)*Math.PI);return new P(s*M,x+.014*T*A,C)}return new P(s*M,x,C)}var Df=[{id:"red",label:"Rood",primaryHex:"#FF2B14",secondaryHex:"#FF8A65",swatch:"#FF2B14"},{id:"amber",label:"Amber",primaryHex:"#FF9D00",secondaryHex:"#FFF1B8",swatch:"#F59E0B"},{id:"cyan",label:"Cyaan",primaryHex:"#00D9FF",secondaryHex:"#D6FAFF",swatch:"#06B6D4"},{id:"white",label:"Wit",primaryHex:"#DCEBFF",secondaryHex:"#FFFFFF",swatch:"#E2E8F0"},{id:"emerald",label:"Groen",primaryHex:"#10E88A",secondaryHex:"#D1FFE9",swatch:"#10B981"}];function sh(s="MAXIMUS",e=8){let i=document.createElement("canvas");i.width=1040,i.height=220;let r=i.getContext("2d");if(r){let a=r.createLinearGradient(0,0,0,220);a.addColorStop(0,"#FAD018"),a.addColorStop(.5,"#F3BE08"),a.addColorStop(1,"#E2AA04"),r.fillStyle=a,r.fillRect(0,0,1040,220),r.fillStyle="rgba(255, 255, 255, 0.04)";for(let y=0;y<220;y+=6)r.fillRect(0,y,1040,2);let l=114,c=r.createLinearGradient(0,0,0,220);c.addColorStop(0,"#0E42A8"),c.addColorStop(1,"#082E7A"),r.fillStyle=c,r.fillRect(0,0,l,220);let u=l/2,d=66,h=31;r.fillStyle="#FFCC00";for(let y=0;y<12;y++){let _=y/12*Math.PI*2-Math.PI/2,b=u+Math.cos(_)*h,S=d+Math.sin(_)*h;kE(r,b,S,5,5.2,2.3)}r.fillStyle="#FFFFFF",r.font='700 54px "Outfit", "Arial Narrow", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText("NL",l/2,162),r.strokeStyle="#111318",r.lineWidth=10,r.strokeRect(5,5,1030,210),r.strokeStyle="rgba(255, 255, 255, 0.35)",r.lineWidth=2,r.strokeRect(12,12,1016,196);let f=(s.trim()||"MAXIMUS").toUpperCase().slice(0,10),g=l+(1040-l)/2,v=220/2+5,p=136;r.font=`700 ${p}px "Outfit", "Arial Black", "Helvetica Neue", sans-serif`;let m=1040-l-64,E=r.measureText(f).width;E>m&&(p=Math.floor(p*(m/E)),r.font=`700 ${p}px "Outfit", "Arial Black", "Helvetica Neue", sans-serif`),r.textAlign="center",r.textBaseline="middle",r.fillStyle="rgba(255, 240, 150, 0.55)",r.fillText(f,g+2,v+3),r.fillStyle="#0D1014",r.fillText(f,g,v),r.strokeStyle="rgba(255, 255, 255, 0.14)",r.lineWidth=1.5,r.strokeText(f,g-.5,v-.5)}let o=new en(i);return o.colorSpace=Ft,o.anisotropy=Math.max(1,e),o.needsUpdate=!0,o}function kE(s,e,t,n,i,r){let o=Math.PI/2*3,a=Math.PI/n;s.beginPath(),s.moveTo(e,t-i);for(let l=0;l<n;l++)s.lineTo(e+Math.cos(o)*i,t+Math.sin(o)*i),o+=a,s.lineTo(e+Math.cos(o)*r,t+Math.sin(o)*r),o+=a;s.lineTo(e,t-i),s.closePath(),s.fill()}function Nf(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");if(t){t.clearRect(0,0,512,512);let i=t.createRadialGradient(512/2,512/2,512*.08,512/2,512/2,512*.48);i.addColorStop(0,"rgba(0, 0, 0, 0.85)"),i.addColorStop(.55,"rgba(0, 0, 0, 0.52)"),i.addColorStop(.82,"rgba(0, 0, 0, 0.16)"),i.addColorStop(1,"rgba(0, 0, 0, 0.0)"),t.fillStyle=i,t.fillRect(0,0,512,512)}let n=new en(e);return n.colorSpace=Ft,n.needsUpdate=!0,n}var rh=`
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
`;function $r(s,e){let t=new Ue(s),n=new Ue(e),i=new Zt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uIsHalo:{value:0},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:rh,fragmentShader:Uf,transparent:!0,depthWrite:!1,blending:wn,side:xt}),r=new Zt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uIsHalo:{value:1},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:rh,fragmentShader:Uf,transparent:!0,depthWrite:!1,blending:An,side:xt}),o=new Zt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:rh,fragmentShader:GE,transparent:!0,depthWrite:!1,blending:An,side:xt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return{coreMaterial:i,haloMaterial:r,panelAuraMaterial:o,setIntensity(a){i.uniforms.uIntensity.value=a,r.uniforms.uIntensity.value=a,o.uniforms.uIntensity.value=a},setPhase(a){i.uniforms.uPhase.value=a,r.uniforms.uPhase.value=a,o.uniforms.uPhase.value=a},setColors(a,l){i.uniforms.uColorPrimary.value.set(a),i.uniforms.uColorHot.value.set(l),r.uniforms.uColorPrimary.value.set(a),r.uniforms.uColorHot.value.set(l),o.uniforms.uColorPrimary.value.set(a),o.uniforms.uColorHot.value.set(l)},dispose(){i.dispose(),r.dispose(),o.dispose()}}}function oh(s=8,e="#0d1016"){let i=T=>(T-Jt)/(On-Jt)*2048,r=T=>(1-T)*1024,o=()=>{let T=document.createElement("canvas");return T.width=2048,T.height=1024,{canvas:T,ctx:T.getContext("2d")}},a=o(),l=o(),c=o(),u=o(),d=o(),h=a.ctx,f=l.ctx,g=c.ctx,v=u.ctx,p=d.ctx;h.fillStyle=e,h.fillRect(0,0,2048,1024),f.fillStyle="rgb(38, 38, 38)",f.fillRect(0,0,2048,1024),g.fillStyle="rgb(128, 128, 128)",g.fillRect(0,0,2048,1024),v.fillStyle="#ffffff",v.fillRect(0,0,2048,1024),p.fillStyle="#000000",p.fillRect(0,0,2048,1024),h.fillStyle="#090b0f",h.fillRect(0,r(.08),2048,1024-r(.08)),f.fillStyle="rgb(148, 148, 148)",f.fillRect(0,r(.08),2048,1024-r(.08)),g.fillStyle="rgb(28, 28, 28)",g.fillRect(0,r(.08),2048,1024-r(.08));let m=(T,A=10)=>{h.save(),T(h),h.lineJoin="round",h.lineCap="round",h.strokeStyle="#05070a",h.lineWidth=A*2,h.stroke(),h.restore(),f.save(),T(f),f.lineJoin="round",f.lineCap="round",f.strokeStyle="rgb(140, 140, 140)",f.lineWidth=A*2,f.stroke(),f.restore(),v.save(),T(v),v.fillStyle="#000000",v.fill(),v.strokeStyle="#ffffff",v.lineWidth=Math.max(4,A*.85),v.lineJoin="round",v.stroke(),v.restore(),p.save(),T(p),p.fillStyle="#ffffff",p.fill(),p.restore()};m(T=>{T.beginPath(),T.moveTo(i(.28),r(1.08)),T.lineTo(i(1.03),r(1.08)),T.lineTo(i(1.01),r(.808)),T.bezierCurveTo(i(.76),r(.808),i(.48),r(.818),i(.26),r(.835)),T.closePath()},10);let E=T=>{T.beginPath(),T.moveTo(i(1),r(.515)),T.bezierCurveTo(i(.76),r(.665),i(.42),r(.768),i(0),r(.772)),T.bezierCurveTo(i(-.62),r(.772),i(-1.3),r(.755),i(-1.72),r(.715)),T.quadraticCurveTo(i(-1.89),r(.648),i(-1.78),r(.582)),T.bezierCurveTo(i(-1.26),r(.552),i(-.2),r(.525),i(1),r(.515)),T.closePath()};m(E,6);let y=(T,A,I=0)=>{let O=L=>{L.beginPath(),L.moveTo(i(T),r(.51)),L.lineTo(i(A),r(.51)),L.lineTo(i(A+I),r(.785)),L.lineTo(i(T+I),r(.785)),L.closePath()};h.save(),E(h),h.clip(),O(h),h.fillStyle="#07090d",h.fill(),h.restore(),f.save(),E(f),f.clip(),O(f),f.fillStyle="rgb(20, 20, 20)",f.fill(),f.restore(),v.save(),E(v),v.clip(),O(v),v.fillStyle="#ffffff",v.fill(),v.restore(),p.save(),E(p),p.clip(),O(p),p.fillStyle="#000000",p.fill(),p.restore()};y(.855,.895,-.04),y(Bi-.015,Fi+.035,0),y(-.965,os+.025,.025),h.save(),E(h),h.lineJoin="round",h.lineCap="round",h.strokeStyle="#e4ebf4",h.lineWidth=10,h.stroke(),h.restore(),f.save(),E(f),f.lineJoin="round",f.lineCap="round",f.strokeStyle="rgb(18, 18, 18)",f.lineWidth=10,f.stroke(),f.restore(),g.save(),E(g),g.lineJoin="round",g.lineCap="round",g.strokeStyle="rgb(250, 250, 250)",g.lineWidth=10,g.stroke(),g.restore(),v.save(),E(v),v.lineJoin="round",v.lineCap="round",v.strokeStyle="#ffffff",v.lineWidth=13,v.stroke(),v.restore(),h.strokeStyle="#040507",h.lineWidth=3;for(let T of[rs,Fi,Bi,os])h.beginPath(),h.moveTo(i(T),r(.05)),h.lineTo(i(T),r(.51)),h.stroke();h.beginPath(),h.arc(i(-1.66),r(.38),21,0,Math.PI*2),h.stroke(),h.fillStyle="#dce4ee",h.beginPath(),h.ellipse(i(1.02),r(.335),14,6,-.08,0,Math.PI*2),h.fill(),h.strokeStyle="#1b2029",h.lineWidth=2,h.stroke();let _=(T,A)=>{let I=new en(T);return I.colorSpace=A?Ft:Nn,I.anisotropy=Math.max(1,s),I.needsUpdate=!0,I},b=_(a.canvas,!0),S=_(l.canvas,!1),x=_(c.canvas,!1),M=_(u.canvas,!1),C=_(d.canvas,!1);return{colorMap:b,roughnessMap:S,metalnessMap:x,opaqueAlphaMap:M,glassAlphaMap:C,dispose(){b.dispose(),S.dispose(),x.dispose(),M.dispose(),C.dispose()}}}function Of(s,e,t,n,i){let r=s.getSpacedPoints(n),o=[];for(let v=0;v<=n;v++)o.push(s.getTangent(v/n).normalize());let a=[],l=[],c=[],u=new P,d=new P,h=e*.5,f=t*.5;for(let v=0;v<=n;v++){let p=o[v];d.copy(i).addScaledVector(p,-i.dot(p)),d.lengthSq()<1e-4?d.set(0,1,0):d.normalize(),u.crossVectors(d,p).normalize();let m=r[v],E=v/n,y=m.clone().addScaledVector(u,-h).addScaledVector(d,f),_=m.clone().addScaledVector(u,h).addScaledVector(d,f),b=m.clone().addScaledVector(u,h).addScaledVector(d,-f),S=m.clone().addScaledVector(u,-h).addScaledVector(d,-f);if(a.push(y.x,y.y,y.z,_.x,_.y,_.z,b.x,b.y,b.z,S.x,S.y,S.z),l.push(E,0,E,1,E,1,E,0),v<n){let x=v*4,M=(v+1)*4;c.push(x+0,M+0,M+1,x+0,M+1,x+1),c.push(x+1,M+1,M+2,x+1,M+2,x+2),c.push(x+2,M+2,M+3,x+2,M+3,x+3),c.push(x+3,M+3,M+0,x+3,M+0,x+0)}}let g=new ct;return g.setAttribute("position",new dt(a,3)),g.setAttribute("uv",new dt(l,2)),g.setIndex(c),g.computeVertexNormals(),g}function di(s,e,t,n){let i=Math.cos(-.22),r=Math.sin(-.22);return new P(s+e,.43+t*i-n*r,-.1+t*r+n*i)}function Zn(s,e,t){let n=Math.cos(-.24),i=Math.sin(-.24);return new P(s,.65+e*n-t*i,-.955+e*i+t*n)}function zE(){let s=[],e=[{id:"bestuurder",sx:.35,side:1},{id:"bijrijder",sx:-.35,side:-1}];for(let n of e){let i=n.side,r=n.sx,o=[di(r,i*.19,.49,.054),di(r,i*.14,.42,.075),di(r,i*.05,.3,.078),di(r,-i*.045,.17,.078),di(r,-i*.14,.06,.072),new P(r-i*.195,.468,-.012)],a=[new P(r-i*.195,.468,-.012),new P(r-i*.1,.468,.068),new P(r,.467,.092),new P(r+i*.11,.468,.066),new P(r+i*.205,.458,-.008)],l=[di(r,-.185,.495,.064),di(r,0,.518,.062),di(r,.185,.495,.064),di(r,.218,.27,.068),di(r,.215,.04,.064),new P(r+.218,.462,.105),new P(r+.195,.462,.295),new P(r,.462,.312),new P(r-.195,.462,.295),new P(r-.218,.462,.105),di(r,-.215,.04,.064),di(r,-.218,.27,.068)];s.push({id:n.id,center:new P(r,.62,-.02),hitBoxSize:[.48,.72,.62],hitBoxPos:new P(r,.66,.02),lightPos:new P(r,.72,.16),shoulderBeltPts:o,lapBeltPts:a,outlineLoopPts:l,bucklePos:new P(r-i*.202,.468,-.012),unlatchOffset:new P(i*.048,.048,-.024)})}let t=[{id:"linksachter",cx:.385,halfW:.172,shoulderDir:1},{id:"middenachter",cx:0,halfW:.156,shoulderDir:1},{id:"rechtsachter",cx:-.385,halfW:.172,shoulderDir:-1}];for(let n of t){let i=n.cx,r=n.halfW,o=n.shoulderDir,a=[Zn(i+o*(r-.025),.225,.072),Zn(i+o*(r-.045),.155,.088),Zn(i+o*.02,.035,.09),Zn(i-o*.065,-.08,.088),Zn(i-o*(r-.03),-.175,.082),new P(i-o*(r-.015),.492,-.78)],l=[new P(i-o*(r-.015),.492,-.78),new P(i-o*(r*.45),.492,-.688),new P(i,.492,-.662),new P(i+o*(r*.45),.492,-.688),new P(i+o*(r-.015),.488,-.78)],c=[Zn(i-r,.215,.078),Zn(i,.228,.078),Zn(i+r,.215,.078),Zn(i+r,.015,.08),Zn(i+r,-.175,.078),new P(i+r,.488,-.7),new P(i+r*.92,.484,-.54),new P(i,.486,-.532),new P(i-r*.92,.484,-.54),new P(i-r,.488,-.7),Zn(i-r,-.175,.078),Zn(i-r,.015,.08)];s.push({id:n.id,center:new P(i,.64,-.78),hitBoxSize:[r*2.05,.66,.56],hitBoxPos:new P(i,.65,-.76),lightPos:new P(i,.76,-.62),shoulderBeltPts:a,lapBeltPts:l,outlineLoopPts:c,bucklePos:new P(i-o*(r-.015),.492,-.78),unlatchOffset:new P(o*.042,.048,-.022)})}return s}function VE(s=8){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle="#181c24",t.fillRect(0,0,128,128),t.strokeStyle="rgba(255,255,255,0.08)",t.lineWidth=3;for(let i=-128;i<256;i+=10)t.beginPath(),t.moveTo(i,0),t.lineTo(i+128,128),t.stroke();let n=new en(e);return n.colorSpace=Ft,n.wrapS=Xn,n.wrapT=Xn,n.repeat.set(16,2),n.anisotropy=Math.max(1,s),n.needsUpdate=!0,n}function Ff(s,e,t,n=8){let i=new Pt;s.add(i);let r=VE(n),o=new kt({color:2238258,map:r,roughness:.84,metalness:.06}),a=new kt({color:921879,roughness:.45,metalness:.22}),l=new kt({color:14427686,emissive:4523526,emissiveIntensity:.35,roughness:.3,metalness:.08}),c=new nn({color:14870768,metalness:.94,roughness:.16,clearcoat:.5}),u=new kt({color:2304051,roughness:.72,metalness:.08}),d=new cn({visible:!1});for(let y of[-.19,.19]){let _=[Zn(y,.22,.074),Zn(y,-.18,.074),new P(y,.482,-.68),new P(y,.472,-.525)],b=new X(new tn(new dn(_),24,.0055,8,!1),u);i.add(b)}let h=zE(),f={},g=[],v=[o,a,l,c,u,d],p=[];for(let y of h){let _=new Pt;i.add(_);let b=$r(e,t),S=new dn(y.shoulderBeltPts),x=new dn(y.lapBeltPts),M=Of(S,.044,.005,28,new P(0,.24,.97)),C=Of(x,.042,.005,20,new P(0,.96,.25));_.add(new X(M,o)),_.add(new X(C,o));let T=new X(new tn(S,44,.012,10,!1),b.coreMaterial);T.renderOrder=14;let A=new X(new tn(S,44,.026,10,!1),b.haloMaterial);A.renderOrder=15,_.add(T,A);let I=new X(new tn(x,32,.01,10,!1),b.coreMaterial);I.renderOrder=14;let O=new X(new tn(x,32,.022,10,!1),b.haloMaterial);O.renderOrder=15,_.add(I,O);let L=new dn(y.outlineLoopPts,!0),F=new X(new tn(L,64,.0052,8,!0),b.coreMaterial);F.renderOrder=14;let q=new X(new tn(L,64,.014,8,!0),b.haloMaterial);q.renderOrder=15,_.add(F,q);let G=new Pt;G.position.copy(y.bucklePos),_.add(G);let re=new X(new wt(.036,.056,.028),a);G.add(re);let Z=new X(new wt(.024,.016,.022),l);Z.position.set(0,.026,.002),G.add(Z);let Q=new kt({color:1096065,emissive:1096065,emissiveIntensity:.45,roughness:.25});p.push(Q);let V=new X(new wt(.022,.007,.03),Q);V.position.set(0,.006,0),G.add(V);let ge=y.bucklePos.clone().add(new P(0,.036,.005)),ce=ge.clone().add(y.unlatchOffset),W=new Pt;W.position.copy(ge),_.add(W);let le=new X(new wt(.022,.028,.006),c);W.add(le);let Re=new X(new wt(.034,.016,.012),a);Re.position.y=.018,W.add(Re);let we=new X(new wt(...y.hitBoxSize),d);we.position.copy(y.hitBoxPos),we.userData.seatId=y.id,_.add(we),g.push(we),f[y.id]={id:y.id,center:y.center.clone(),group:_,hitProxy:we,glow:b,buckleLatchGroup:W,buckleStatusMat:Q,currentAlert:0,latchedPos:ge,unlatchedPos:ce}}let m=new Ue(e),E=new Ue(1096065);return{group:i,seats:f,hitProxies:g,setColors(y,_){m.set(y),Object.values(f).forEach(b=>{b.glow.setColors(y,_)})},updateSeat(y,_,b,S){let x=f[y];if(!x)return;x.currentAlert=_;let M=J.clamp(_*(.62+.36*S),0,1);x.glow.setIntensity(M),x.glow.setPhase(b);let C=.78+.22*Math.sin(b*Math.PI*2);x.buckleLatchGroup.position.lerpVectors(x.latchedPos,x.unlatchedPos,_),x.buckleLatchGroup.rotation.z=_*.24,x.buckleStatusMat.color.copy(E).lerp(m,_),x.buckleStatusMat.emissive.copy(E).lerp(m,_),x.buckleStatusMat.emissiveIntensity=.35+_*(1.1*C)},dispose(){r.dispose(),v.forEach(y=>y.dispose()),p.forEach(y=>y.dispose()),Object.values(f).forEach(y=>{y.glow.dispose()})}}}function da(s){let e=t=>{let n=i=>i==="rood"?3:i==="oranje"?2:i==="groen"?1:0;return new P(n(s.left)>=t?1:0,n(s.center)>=t?1:0,n(s.right)>=t?1:0)};return{green:e(1),orange:e(2),red:e(3)}}function ch(s,e,t,n){let i=l=>l==="rood"?3:l==="oranje"?2:l==="groen"?1:0,r=i(e.left),o=i(e.center),a=i(e.right);s.green.x=J.damp(s.green.x,r>=1?1:0,t,n),s.green.y=J.damp(s.green.y,o>=1?1:0,t,n),s.green.z=J.damp(s.green.z,a>=1?1:0,t,n),s.orange.x=J.damp(s.orange.x,r>=2?1:0,t,n),s.orange.y=J.damp(s.orange.y,o>=2?1:0,t,n),s.orange.z=J.damp(s.orange.z,a>=2?1:0,t,n),s.red.x=J.damp(s.red.x,r>=3?1:0,t,n),s.red.y=J.damp(s.red.y,o>=3?1:0,t,n),s.red.z=J.damp(s.red.z,a>=3?1:0,t,n)}function WE(s){let e=(s%1+1)%1;if(e<.07){let t=e/.07;return t*t*(3-2*t)}if(e<.44){let t=(e-.07)/.37;return .94+.06*Math.sin(t*Math.PI)}if(e<.58){let t=(e-.44)/.14,n=t*t*(3-2*t);return J.lerp(.94,.07,n)}return .07}var ar=new Ue("#12E064"),ah=new Ue("#B8FFD4"),lr=new Ue("#FF8C00"),lh=new Ue("#FFE2A8"),Bf=new Ue("#FF2B14"),kf=new Ue("#FF9470"),xc=.36,Gf=`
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
`;function cr(s,e,t,n,i){let r=s===1?On:Jt,o=.89,a=Math.abs(e),l=e*o,c=.06+.5*Math.pow(a,2.35),u=r+s*(.07-c),d=e*.74,h=t*n,f=e*t*.32,g=l+Math.sin(d)*h+f,v=u+s*Math.cos(d)*h;return new P(g,i,v)}function zf(s,e,t,n=-1,i=1){let r=n===-1&&i===1?64:22,o=24,a=new Float32Array((r+1)*(o+1)*3),l=new Float32Array((r+1)*(o+1)*2);for(let d=0;d<=o;d++){let h=d/o;for(let f=0;f<=r;f++){let g=f/r,v=J.lerp(n,i,g),p=(v+1)*.5,m=cr(s,v,h,e,t),E=d*(r+1)+f;a[E*3]=m.x,a[E*3+1]=m.y,a[E*3+2]=m.z,l[E*2]=p,l[E*2+1]=h}}let c=[];for(let d=0;d<o;d++)for(let h=0;h<r;h++){let f=d*(r+1)+h,g=f+1,v=(d+1)*(r+1)+h,p=v+1;s===1?c.push(f,v,p,f,p,g):c.push(f,p,v,f,g,p)}let u=new ct;return u.setAttribute("position",new at(a,3)),u.setAttribute("uv",new at(l,2)),u.setIndex(c),u.computeVertexNormals(),u}function $E(s,e,t,n,i,r,o){let l=Math.max(.01,e-t*.5),c=e+t*.5,u=r,d=r+n,h=[],f=[],g=[];for(let p=0;p<=76;p++){let m=p/76,E=(m*2-1)*o,y=cr(s,E,l,i,u),_=cr(s,E,c,i,u),b=cr(s,E,c-t*.08,i,d),S=cr(s,E,l+t*.08,i,d);if(h.push(y.x,y.y,y.z,_.x,_.y,_.z,b.x,b.y,b.z,S.x,S.y,S.z),f.push(m,0,m,.33,m,.66,m,1),p<76){let x=p*4,M=(p+1)*4;g.push(x+3,x+2,M+2,x+3,M+2,M+3),g.push(x+2,x+1,M+1,x+2,M+1,M+2),g.push(x+0,x+3,M+3,x+0,M+3,M+0)}}let v=new ct;return v.setAttribute("position",new dt(h,3)),v.setAttribute("uv",new dt(f,2)),v.setIndex(g),v.computeVertexNormals(),v}function jE(s,e,t,n,i){let o=new Float32Array(294),a=new Float32Array(196);for(let u=0;u<=48;u++){let d=u/48,h=(d*2-1)*.95,f=cr(s,h,e,t,n),g=cr(s,h,e*.72,t,i),v=u*2,p=u*2+1;o[v*3]=f.x,o[v*3+1]=f.y,o[v*3+2]=f.z,a[v*2]=d,a[v*2+1]=0,o[p*3]=g.x,o[p*3+1]=g.y,o[p*3+2]=g.z,a[p*2]=d,a[p*2+1]=1}let l=[];for(let u=0;u<48;u++){let d=u*2,h=d+1,f=(u+1)*2,g=f+1;l.push(d,f,g,d,g,h)}let c=new ct;return c.setAttribute("position",new at(o,3)),c.setAttribute("uv",new at(a,2)),c.setIndex(l),c.computeVertexNormals(),c}var QE=new Ue,e_=new Ue,Ls=new Ue,vc=new Ue;function Vf(s,e,t){let n=new Pt;n.name="AstraParkingSensorSystem",s.add(n);let i=new Ue(e||Bf),r=new Ue(t||kf),o=[],a=[],l=(E,y)=>{let _=new Zt({uniforms:{uIntensity:{value:0},uPulse:{value:1},uIsHalo:{value:E?1:0},uFrontWeight:{value:0},uRearWeight:{value:0},uUseLongitudinalGradient:{value:y?1:0},uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uColorGreen:{value:ar.clone()},uColorOrange:{value:lr.clone()},uColorPrimary:{value:i.clone()},uColorHot:{value:r.clone()}},vertexShader:JE,fragmentShader:KE,transparent:!0,depthWrite:!1,blending:E?An:wn,side:xt});return a.push(_),_},c=(E,y)=>{let b=zf(E,2.18,.026);o.push(b);let S=new Zt({uniforms:{uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uColorGreen:{value:ar.clone()},uColorOrange:{value:lr.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:Gf,fragmentShader:XE,transparent:!0,depthWrite:!1,blending:wn,side:xt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});a.push(S);let x=new X(b,S);x.renderOrder=2,n.add(x);let M=[{r:.11,thick:.068,h:.032,span:.94,tier:0,sub:0},{r:.25,thick:.068,h:.03,span:.95,tier:0,sub:1},{r:.42,thick:.072,h:.027,span:.96,tier:1,sub:0},{r:.58,thick:.072,h:.025,span:.97,tier:1,sub:1},{r:.75,thick:.074,h:.022,span:.98,tier:2,sub:0},{r:.91,thick:.07,h:.019,span:.99,tier:2,sub:1}],C=[];M.forEach((Q,V)=>{let ge=$E(E,Q.r,Q.thick,Q.h,2.18,.032,Q.span);o.push(ge);let ce=new Zt({uniforms:{uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uTier:{value:Q.tier},uRingSub:{value:Q.sub},uColorGreen:{value:ar.clone()},uColorGreenHot:{value:ah.clone()},uColorOrange:{value:lr.clone()},uColorOrangeHot:{value:lh.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:qE,fragmentShader:YE,transparent:!0,depthWrite:!1,blending:wn,side:xt});a.push(ce),C.push(ce);let W=new X(ge,ce);W.renderOrder=3+V,n.add(W)});let T=jE(E,.1,2.18,.03,.32);o.push(T);let A=new Zt({uniforms:{uGreen:{value:new P(0,0,0)},uOrange:{value:new P(0,0,0)},uRed:{value:new P(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uColorGreen:{value:ar.clone()},uColorOrange:{value:lr.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:Gf,fragmentShader:ZE,transparent:!0,depthWrite:!1,blending:An,side:xt});a.push(A);let I=new X(T,A);I.renderOrder=10,n.add(I);let O=l(!1,!1),L=l(!0,!1),F=l(!1,!1),q=l(!0,!1),G=[{zoneKey:`${y}-right`,uMin:-1,uMax:-xc},{zoneKey:`${y}-center`,uMin:-xc,uMax:xc},{zoneKey:`${y}-left`,uMin:xc,uMax:1}],re=[],Z=new cn({visible:!1,side:xt});a.push(Z);for(let Q of G){let V=zf(E,2.18,.06,Q.uMin,Q.uMax);o.push(V);let ge=new X(V,Z);ge.userData.pdcZone=Q.zoneKey,n.add(ge),re.push(ge)}return{fanMat:S,arcMats:C,veilMat:A,bumperCoreMat:O,bumperHaloMat:L,upperBumperCoreMat:F,upperBumperHaloMat:q,hitProxies:re}},u=c(1,"front"),d=c(-1,"rear"),h=[],f=[],g={intensity:0,color:i.clone(),zOffset:0},v=(E,y,_,b,S)=>{let x=Math.max(E.green.x,E.green.y,E.green.z),M=Math.max(E.orange.x,E.orange.y,E.orange.z),C=Math.max(E.red.x,E.red.y,E.red.z),T=Math.max(x,Math.max(M,C));b.copy(ar),S.copy(ah);let A=.85;return M>.001&&(b.lerp(lr,M),S.lerp(lh,M),A=J.lerp(A,J.lerp(.66,.96,_),M)),C>.001&&(b.lerp(i,C),S.lerp(r,C),A=J.lerp(A,J.lerp(.09,1,y),C)),{intensity:T,pulse:A,redPeak:C,orangePeak:M,greenPeak:x}},p=(E,y,_,b,S,x)=>{E.fanMat.uniforms.uGreen.value.copy(y.green),E.fanMat.uniforms.uOrange.value.copy(y.orange),E.fanMat.uniforms.uRed.value.copy(y.red),E.fanMat.uniforms.uBlink.value=b,E.fanMat.uniforms.uOrangePulse.value=S,E.fanMat.uniforms.uEndOpacity.value=x;for(let T=0;T<E.arcMats.length;T++){let A=E.arcMats[T];A.uniforms.uGreen.value.copy(y.green),A.uniforms.uOrange.value.copy(y.orange),A.uniforms.uRed.value.copy(y.red),A.uniforms.uBlink.value=b,A.uniforms.uOrangePulse.value=S,A.uniforms.uEndOpacity.value=x}E.veilMat.uniforms.uGreen.value.copy(y.green),E.veilMat.uniforms.uOrange.value.copy(y.orange),E.veilMat.uniforms.uRed.value.copy(y.red),E.veilMat.uniforms.uBlink.value=b,E.veilMat.uniforms.uOrangePulse.value=S,E.veilMat.uniforms.uEndOpacity.value=x;let M=v(y,b,S,QE,e_),C=(.35+.65*_)*x;for(let T of[E.bumperCoreMat,E.bumperHaloMat,E.upperBumperCoreMat,E.upperBumperHaloMat]){let A=T===E.upperBumperCoreMat||T===E.upperBumperHaloMat;T.uniforms.uIntensity.value=A?C*.55:C*.85,T.uniforms.uPulse.value=M.pulse,T.uniforms.uGreen.value.copy(y.green),T.uniforms.uOrange.value.copy(y.orange),T.uniforms.uRed.value.copy(y.red),T.uniforms.uBlink.value=b,T.uniforms.uOrangePulse.value=S,T.uniforms.uColorPrimary.value.copy(i),T.uniforms.uColorHot.value.copy(r)}return M},m=(E,y,_,b,S,x,M,C,T,A,I,O)=>{let L=Math.max(y,_,b)*I,F=Math.max(S,x,M)*O,q=Math.max(L,F),G=Math.max(_*I,x*O),re=Math.max(b*I,M*O);Ls.copy(ar),vc.copy(ah);let Z=.82;G>.001&&(Ls.lerp(lr,G),vc.lerp(lh,G),Z=J.lerp(Z,J.lerp(.66,.94,A),G)),re>.001&&(Ls.lerp(i,re),vc.lerp(r,re),Z=J.lerp(Z,J.lerp(.09,1,T),re));let Q=q*C*.72;for(let V=0;V<E.length;V++){let ge=E[V];ge.uniforms.uIntensity.value=Q,ge.uniforms.uPulse.value=Z,ge.uniforms.uFrontWeight.value=L,ge.uniforms.uRearWeight.value=F,ge.uniforms.uColorPrimary.value.copy(Ls),ge.uniforms.uColorHot.value.copy(vc)}};return{group:n,hitProxies:[...u.hitProxies,...d.hitProxies],setVisible(E){n.visible=E,E||(g.intensity=0)},getLightSummary(){return g},setColors(E,y){i.set(E||Bf),r.set(y||kf);for(let _ of[u,d]){_.fanMat.uniforms.uColorRed.value.copy(i),_.fanMat.uniforms.uColorRedHot.value.copy(r),_.veilMat.uniforms.uColorRed.value.copy(i),_.veilMat.uniforms.uColorRedHot.value.copy(r);for(let b of _.arcMats)b.uniforms.uColorRed.value.copy(i),b.uniforms.uColorRedHot.value.copy(r)}},update(E,y,_,b,S=1,x=1){let M=WE(b),C=.5+.5*Math.sin(b*Math.PI*2*.5),T=p(u,E,_,M,C,S),A=p(d,y,_,M,C,x);m(h,E.green.x,E.orange.x,E.red.x,y.green.x,y.orange.x,y.red.x,_,M,C,S,x),m(f,E.green.z,E.orange.z,E.red.z,y.green.z,y.orange.z,y.red.z,_,M,C,S,x);let I=Math.max(T.orangePeak*S,A.orangePeak*x),O=Math.max(T.redPeak*S,A.redPeak*x),L=Math.max(T.intensity*S,A.intensity*x);Ls.copy(ar);let F=.84;I>.001&&(Ls.lerp(lr,I),F=J.lerp(F,J.lerp(.66,.96,C),I)),O>.001&&(Ls.lerp(i,O),F=J.lerp(F,J.lerp(.09,1,M),O)),g.color.copy(Ls),g.intensity=L*F*3.8,g.zOffset=(T.intensity*S-A.intensity*x)*2.35},dispose(){o.forEach(E=>E.dispose()),a.forEach(E=>E.dispose())}}}var hr=.06,dr=.785,ma=.56,_c=.64,Ri=.66,Gi=.365;function Qf(s,e,t,n=.006){let i=new Pt,r=new X(new Yt(s*.94,s*.96,n,36),t);r.rotation.x=Math.PI/2,r.position.z=-n*.5,i.add(r);let o=new ui;o.absarc(0,0,s,0,Math.PI*2,!1);let a=new Ys;a.absarc(0,0,s*.79,0,Math.PI*2,!0),o.holes.push(a);let l=new ns(o,{depth:.008,bevelEnabled:!0,bevelThickness:.003,bevelSize:.0025,bevelSegments:3,curveSegments:40});i.add(new X(l,e));let c=s,u=new ui;u.moveTo(-c*1.24,c*.17),u.lineTo(c*.3,c*.2),u.lineTo(c*.02,-c*.02),u.lineTo(c*1.24,-c*.17),u.lineTo(-c*.3,-c*.2),u.lineTo(-c*.02,c*.02),u.closePath();let d=new ns(u,{depth:.011,bevelEnabled:!0,bevelThickness:.003,bevelSize:.002,bevelSegments:2}),h=new X(d,e);return h.position.z=.001,i.add(h),i}function ep(s,e,t,n,i,r=.026){let o=new Pt,a=16,l=new wt(s+.022,e+.016,r,a,1,1);l.translate(0,0,.008-r*.5);let c=l.attributes.position;for(let h=0;h<c.count;h++){let g=c.getX(h)/((s+.022)*.5);c.setZ(h,c.getZ(h)-t*g*g)}l.computeVertexNormals(),o.add(new X(l,n));let u=new Tn(s,e,a,1),d=u.attributes.position;for(let h=0;h<d.count;h++){let g=d.getX(h)/((s+.022)*.5);d.setZ(h,.0098-t*g*g)}return u.computeVertexNormals(),o.add(new X(u,i)),o}function Wf(s=8,e="#0d1016"){let i=()=>{let x=document.createElement("canvas");return x.width=1024,x.height=1024,{canvas:x,ctx:x.getContext("2d")}},r=i(),o=i(),a=i(),l=i(),c=i(),u=r.ctx,d=o.ctx,h=a.ctx,f=l.ctx,g=c.ctx;u.fillStyle=e,u.fillRect(0,0,1024,1024),d.fillStyle="rgb(38, 38, 38)",d.fillRect(0,0,1024,1024),h.fillStyle="rgb(128, 128, 128)",h.fillRect(0,0,1024,1024),f.fillStyle="#ffffff",f.fillRect(0,0,1024,1024),g.fillStyle="#000000",g.fillRect(0,0,1024,1024);let v=x=>(1-x)*1024,p=x=>{x.beginPath(),x.moveTo(1024*.165,v(.545)),x.quadraticCurveTo(1024*.5,v(.505),1024*.835,v(.545)),x.quadraticCurveTo(1024*.865,v(.73),1024*.79,v(.905)),x.quadraticCurveTo(1024*.5,v(.94),1024*.21,v(.905)),x.quadraticCurveTo(1024*.135,v(.73),1024*.165,v(.545)),x.closePath()};u.save(),p(u),u.strokeStyle="#05070a",u.lineWidth=22,u.lineJoin="round",u.stroke(),u.restore(),d.save(),p(d),d.strokeStyle="rgb(140, 140, 140)",d.lineWidth=22,d.stroke(),d.restore(),f.save(),p(f),f.fillStyle="#000000",f.fill(),f.strokeStyle="#ffffff",f.lineWidth=10,f.lineJoin="round",f.stroke(),f.restore(),g.save(),p(g),g.fillStyle="#ffffff",g.fill(),g.restore(),u.fillStyle="#220407",u.fillRect(1024*.37,v(.968),1024*.26,14),u.strokeStyle="#07090d",u.lineWidth=3,u.strokeRect(1024*.37,v(.968),1024*.26,14),d.fillStyle="rgb(16, 16, 16)",d.fillRect(1024*.37,v(.968),1024*.26,14),u.fillStyle="rgba(5, 7, 10, 0.65)",u.beginPath(),u.moveTo(1024*.24,v(.28)),u.lineTo(1024*.76,v(.28)),u.lineTo(1024*.72,v(.06)),u.lineTo(1024*.28,v(.06)),u.closePath(),u.fill(),u.save(),u.fillStyle="#cfd8e4",u.font="600 22px sans-serif",u.textAlign="center",u.fillText("ASTRA",1024*.165,v(.285)),u.restore();let m=(x,M)=>{let C=new en(x);return C.colorSpace=M?Ft:Nn,C.anisotropy=Math.max(1,s),C.needsUpdate=!0,C},E=m(r.canvas,!0),y=m(o.canvas,!1),_=m(a.canvas,!1),b=m(l.canvas,!1),S=m(c.canvas,!1);return{colorMap:E,roughnessMap:y,metalnessMap:_,opaqueAlphaMap:b,glassAlphaMap:S,dispose(){E.dispose(),y.dispose(),_.dispose(),b.dispose(),S.dispose()}}}function Xf(s,e=8){let i=document.createElement("canvas");i.width=1024,i.height=512;let r=i.getContext("2d"),o=r.createLinearGradient(0,0,0,512);if(o.addColorStop(0,"#5a050b"),o.addColorStop(.14,"#aa0d16"),o.addColorStop(.46,"#c8121b"),o.addColorStop(.76,"#8f0912"),o.addColorStop(1,"#440308"),r.fillStyle=o,r.fillRect(0,0,1024,512),s){let u=r.createRadialGradient(573.44,215.04,30.72,573.44,215.04,430.08);u.addColorStop(0,"rgba(255, 78, 38, 0.92)"),u.addColorStop(.38,"rgba(238, 28, 28, 0.78)"),u.addColorStop(.76,"rgba(186, 14, 22, 0.30)"),u.addColorStop(1,"rgba(140, 8, 16, 0.0)"),r.fillStyle=u,r.fillRect(0,0,1024,512*.76),r.fillStyle="rgba(42, 3, 7, 0.65)",r.fillRect(1024*.08,512*.67,1024*.88,512*.035);let d=r.createLinearGradient(0,512*.7,0,512*.88);d.addColorStop(0,"rgba(195, 118, 124, 0.58)"),d.addColorStop(.45,"rgba(225, 162, 168, 0.65)"),d.addColorStop(1,"rgba(130, 56, 64, 0.45)"),r.fillStyle=d,r.beginPath(),r.roundRect(1024*.14,512*.71,1024*.74,512*.14,14),r.fill()}else{let u=r.createLinearGradient(450.56,0,1024,0);u.addColorStop(0,"rgba(34, 2, 6, 0.0)"),u.addColorStop(.42,"rgba(44, 3, 8, 0.52)"),u.addColorStop(1,"rgba(30, 2, 5, 0.84)"),r.fillStyle=u,r.fillRect(1024*.44,0,1024*.56,512);let d=r.createRadialGradient(1024*.3,512*.4,1024*.03,1024*.3,512*.4,1024*.32);d.addColorStop(0,"rgba(255, 92, 42, 0.94)"),d.addColorStop(.32,"rgba(244, 34, 26, 0.82)"),d.addColorStop(.68,"rgba(196, 14, 22, 0.34)"),d.addColorStop(1,"rgba(140, 8, 16, 0.0)"),r.fillStyle=d,r.fillRect(0,0,1024,512*.76),r.fillStyle="rgba(38, 2, 6, 0.62)",r.fillRect(1024*.02,512*.65,1024*.62,512*.035);let h=r.createLinearGradient(0,512*.68,0,512*.84);h.addColorStop(0,"rgba(182, 88, 76, 0.52)"),h.addColorStop(.5,"rgba(212, 118, 96, 0.58)"),h.addColorStop(1,"rgba(110, 24, 28, 0.45)"),r.fillStyle=h,r.beginPath(),r.roundRect(1024*.06,512*.69,1024*.48,512*.13,14),r.fill()}let a=r.createLinearGradient(0,0,0,512*.14);a.addColorStop(0,"rgba(24, 2, 5, 0.82)"),a.addColorStop(1,"rgba(24, 2, 5, 0)"),r.fillStyle=a,r.fillRect(0,0,1024,512*.14);let l=r.createLinearGradient(0,512*.85,0,512);l.addColorStop(0,"rgba(24, 2, 5, 0)"),l.addColorStop(1,"rgba(24, 2, 5, 0.84)"),r.fillStyle=l,r.fillRect(0,512*.85,1024,512*.15);let c=new en(i);return c.colorSpace=Ft,c.anisotropy=Math.max(1,e),c.needsUpdate=!0,c}function qf(s,e=8){let i=document.createElement("canvas");i.width=1024,i.height=512;let r=i.getContext("2d");r.fillStyle="#000000",r.fillRect(0,0,1024,512),r.globalCompositeOperation="lighter",r.save(),r.lineCap="round",r.lineJoin="round";let o=(f,g,v)=>{r.strokeStyle=`rgba(255, 0, 0, ${g})`,r.shadowColor=`rgba(255, 0, 0, ${g})`,r.shadowBlur=v,r.lineWidth=f,s?(r.beginPath(),r.moveTo(1024*.99,512*.25),r.quadraticCurveTo(1024*.56,512*.23,1024*.16,512*.44),r.quadraticCurveTo(1024*.28,512*.59,1024*.99,512*.57),r.stroke()):(r.beginPath(),r.moveTo(1024*.01,512*.25),r.quadraticCurveTo(1024*.34,512*.23,1024*.76,512*.37),r.quadraticCurveTo(1024*.44,512*.57,1024*.01,512*.57),r.stroke())};o(48,.3,26),o(20,.72,8),o(9,1,2);let a=s?r.createRadialGradient(1024*.58,512*.41,1024*.04,1024*.58,512*.41,1024*.42):r.createRadialGradient(1024*.28,512*.4,1024*.04,1024*.28,512*.4,1024*.36);a.addColorStop(0,"rgba(135, 0, 0, 0.58)"),a.addColorStop(.65,"rgba(95, 0, 0, 0.24)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=a,r.fillRect(0,512*.08,1024,512*.58),r.restore(),r.save();let l=s?1024*.58:1024*.29,c=512*.41,u=s?1024*.38:1024*.3,d=r.createRadialGradient(l,c,1024*.025,l,c,u);d.addColorStop(0,"rgba(0, 255, 0, 1.0)"),d.addColorStop(.36,"rgba(0, 238, 0, 0.84)"),d.addColorStop(.72,"rgba(0, 150, 0, 0.32)"),d.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=d,r.beginPath(),r.ellipse(l,c,u,512*.24,0,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(0, 255, 0, 0.28)",r.lineWidth=4;for(let f=.22;f<=.58;f+=.055)r.beginPath(),r.moveTo(s?1024*.2:1024*.04,512*f),r.lineTo(s?1024*.94:1024*.56,512*f),r.stroke();if(r.restore(),!s){r.save(),r.beginPath(),r.roundRect(1024*.055,512*.685,1024*.49,512*.142,16),r.clip();let f=r.createRadialGradient(1024*.29,512*.755,1024*.02,1024*.29,512*.755,1024*.28);f.addColorStop(0,"rgba(0, 0, 255, 1.0)"),f.addColorStop(.55,"rgba(0, 0, 240, 0.92)"),f.addColorStop(.88,"rgba(0, 0, 185, 0.68)"),f.addColorStop(1,"rgba(0, 0, 90, 0.30)"),r.fillStyle=f,r.fillRect(1024*.04,512*.67,1024*.52,512*.17),r.fillStyle="rgba(0, 0, 255, 0.26)";for(let g=.075;g<=.52;g+=.024)r.fillRect(1024*g,512*.69,1024*.009,512*.13);r.restore()}r.globalCompositeOperation="source-over";let h=new en(i);return h.colorSpace=Nn,h.anisotropy=Math.max(1,e),h.needsUpdate=!0,h}function uh(s,e){let t={uTail:{value:.45},uBrake:{value:0},uTurn:{value:0}};return s.customProgramCacheKey=()=>"astra-taillight-optics-v1",s.onBeforeCompile=n=>{n.uniforms.uLampMask={value:e},n.uniforms.uTail=t.uTail,n.uniforms.uBrake=t.uBrake,n.uniforms.uTurn=t.uTurn,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uLampMask;
uniform float uTail;
uniform float uBrake;
uniform float uTurn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec3 lampMask = texture2D(uLampMask, vMapUv).rgb;
float turnCut = 1.0 - clamp(lampMask.b * uTurn * 0.88, 0.0, 0.88);
vec3 tailCol = vec3(1.00, 0.055, 0.035) * lampMask.r * uTail * 1.95 * turnCut;
vec3 brakeCol = vec3(1.12, 0.085, 0.025) * lampMask.g * uBrake * 3.10 * turnCut;
vec3 turnCol = vec3(1.00, 0.41, 0.015) * lampMask.b * uTurn * 3.40;
totalEmissiveRadiance += tailCol + brakeCol + turnCol;`)},t}function Jn(s,e,t){let n=0,i=1;for(let r=0;r<16;r++){let o=.5*(n+i);Bt(1,e,o).y<t?n=o:i=o}return Bt(s,e,.5*(n+i))}var hh=null;function t_(){if(hh)return hh;let s=42,e=42,t=[];for(let i=0;i<=s;i++){let r=J.lerp(Jt,jt+.03,i/s),o=[];for(let a=0;a<=e;a++){let l=J.lerp(.18,1,a/e);o.push(Bt(1,r,l))}t.push(o)}let n=[];for(let i=0;i<s;i++)for(let r=0;r<e;r++)n.push([t[i][r],t[i+1][r],t[i+1][r+1]]),n.push([t[i][r],t[i+1][r+1],t[i][r+1]]);return hh=n,n}var Yf=new Or(new P,new P(0,0,1)),dh=new P;function ki(s,e,t,n){let i=t_();Yf.origin.set(Math.max(5e-4,e),t,-3.5);let r=1/0,o=!1;for(let a=0;a<i.length;a++){let[l,c,u]=i[a];Yf.intersectTriangle(l,c,u,!1,dh)&&dh.z<r&&(r=dh.z,o=!0)}return o?new P(s*e,t,Math.min(n,r)):Jn(s,n,t)}var tp=.714,np=.856;function Zf(s,e){let i=jt+.005,r=-1.84,o=new Float32Array(493*3),a=new Float32Array(493*2),l=[];for(let v=0;v<=28;v++){let p=v/28,m=J.lerp(i,r,Math.pow(p,.92)),E=np+.03*Math.sin(Math.pow(p,.72)*Math.PI*.92)+.005*p,y=-.022*Math.sin(Math.min(1,p/.45)*Math.PI),_=.13*Math.pow(p,2.05),b=tp+y+_,S=1-.68*Math.pow(p,3.8),x=.5*(E+b),M=.5*Math.max(.016,E-b)*S,C=[];for(let T=0;T<=16;T++){let A=T/16,I=x+(A*2-1)*M;C.push(Jn(s,m,I))}l.push(C)}let c=new P,u=new P,d=new P;for(let v=0;v<=28;v++){let p=v/28,m=Math.max(0,v-1),E=Math.min(28,v+1);for(let y=0;y<=16;y++){let _=y/16,b=Math.max(0,y-1),S=Math.min(16,y+1);c.subVectors(l[E][y],l[m][y]),u.subVectors(l[v][S],l[v][b]),s===1?d.crossVectors(u,c).normalize():d.crossVectors(c,u).normalize();let x=Math.sin(Math.min(1,p*.92+.08)*Math.PI),M=Math.sin(_*Math.PI),C=.01+.012*Math.pow(Math.max(0,x*M),.65),T=l[v][y].clone().addScaledVector(d,C),A=v*17+y;o[A*3]=T.x,o[A*3+1]=T.y,o[A*3+2]=T.z,a[A*2]=p,a[A*2+1]=_}}let h=[];for(let v=0;v<28;v++)for(let p=0;p<16;p++){let m=v*17+p,E=(v+1)*17+p,y=v*17+(p+1),_=(v+1)*17+(p+1);s===1?h.push(m,y,_,m,_,E):h.push(m,_,y,m,E,_)}let f=new ct;f.setAttribute("position",new at(o,3)),f.setAttribute("uv",new at(a,2)),f.setIndex(h),f.computeVertexNormals();let g=new X(f,e);return g.castShadow=!0,g}function Jf(s,e,t){let r=jt-.002,o=new Float32Array(391*3),a=new Float32Array(391*2),l=[];for(let g=0;g<=22;g++){let v=g/22,p=J.lerp(.72,tp,v),m=J.lerp(.824,np,Math.pow(v,.88)),E=Math.pow(Math.sin(Math.min(1,v/.1)*Math.PI*.5),.45),y=.5*(p+m),_=.5*(m-p)*(.78+.22*E),b=y-_,S=y+_,x=[];for(let M=0;M<=16;M++){let C=M/16,T=J.lerp(b,S,C),A=J.lerp(.285,.325,C),I=Jn(1,r,T),O=J.lerp(A,I.x,v);x.push(ki(s,O,T,r))}l.push(x)}for(let g=0;g<2;g++){let v=l.map(p=>p.map(m=>m.z));for(let p=1;p<22;p++)for(let m=1;m<16;m++)v[p][m]=.5*l[p][m].z+.125*(l[p-1][m].z+l[p+1][m].z+l[p][m-1].z+l[p][m+1].z);for(let p=1;p<22;p++)for(let m=1;m<16;m++)l[p][m].z=v[p][m]}let c=new P,u=new P,d=new P;for(let g=0;g<=22;g++){let v=g/22,p=Math.max(0,g-1),m=Math.min(22,g+1);for(let E=0;E<=16;E++){let y=E/16,_=Math.max(0,E-1),b=Math.min(16,E+1);c.subVectors(l[m][E],l[p][E]),u.subVectors(l[g][b],l[g][_]),s===1?d.crossVectors(u,c).normalize():d.crossVectors(c,u).normalize();let S=Math.sin(Math.min(1,v*.9+.08)*Math.PI*.92),x=Math.sin(y*Math.PI),M=.01+.011*Math.pow(Math.max(0,S*x),.65),C=l[g][E].clone().addScaledVector(d,M).sub(e),T=g*17+E;o[T*3]=C.x,o[T*3+1]=C.y,o[T*3+2]=C.z,a[T*2]=v,a[T*2+1]=y}}let h=[];for(let g=0;g<22;g++)for(let v=0;v<16;v++){let p=g*17+v,m=(g+1)*17+v,E=g*17+(v+1),y=(g+1)*17+(v+1);s===1?h.push(p,E,y,p,y,m):h.push(p,y,E,p,m,y)}let f=new ct;return f.setAttribute("position",new at(o,3)),f.setAttribute("uv",new at(a,2)),f.setIndex(h),f.computeVertexNormals(),new X(f,t)}function n_(s=8){let n=document.createElement("canvas");n.width=1024,n.height=512;let i=n.getContext("2d"),r=i.createLinearGradient(0,0,1024,512);r.addColorStop(0,"#10141c"),r.addColorStop(.28,"#232a36"),r.addColorStop(.65,"#191f2a"),r.addColorStop(1,"#0c0f15"),i.fillStyle=r,i.fillRect(0,0,1024,512);let o=i.createLinearGradient(1024*.04,512*.45,1024*.92,512*.88);o.addColorStop(0,"#c2ccd8"),o.addColorStop(.35,"#eef3f9"),o.addColorStop(.7,"#9ba6b5"),o.addColorStop(1,"#4a5566"),i.fillStyle=o,i.beginPath(),i.moveTo(1024*.04,512*.84),i.quadraticCurveTo(1024*.36,512*.94,1024*.88,512*.72),i.lineTo(1024*.94,512*.44),i.quadraticCurveTo(1024*.56,512*.62,1024*.08,512*.52),i.closePath(),i.fill();let a=i.createRadialGradient(1024*.21,512*.56,12,1024*.21,512*.56,115);a.addColorStop(0,"#ffffff"),a.addColorStop(.26,"#d9e3f0"),a.addColorStop(.58,"#8a96a8"),a.addColorStop(.85,"#3b4454"),a.addColorStop(1,"#141923"),i.fillStyle=a,i.beginPath(),i.ellipse(1024*.21,512*.56,118,96,-.08,0,Math.PI*2),i.fill(),i.fillStyle="#dfe7f2",i.beginPath(),i.arc(1024*.21,512*.56,20,0,Math.PI*2),i.fill(),i.strokeStyle="#536073",i.lineWidth=4,i.stroke();let l=i.createLinearGradient(1024*.34,512*.24,1024*.56,512*.78);l.addColorStop(0,"#f4f8ff"),l.addColorStop(.32,"#b9c5d4"),l.addColorStop(.68,"#536072"),l.addColorStop(1,"#d5dfec"),i.fillStyle=l,i.beginPath(),i.ellipse(1024*.45,512*.51,134,112,-.1,0,Math.PI*2),i.fill(),i.fillStyle="#0a0e16",i.beginPath(),i.ellipse(1024*.45,512*.51,90,78,-.1,0,Math.PI*2),i.fill(),i.strokeStyle="#e5eef8",i.lineWidth=10,i.beginPath(),i.ellipse(1024*.45,512*.51,78,68,-.1,0,Math.PI*2),i.stroke();let c=i.createRadialGradient(1024*.43,512*.46,8,1024*.45,512*.51,66);c.addColorStop(0,"#e8f5ff"),c.addColorStop(.28,"#84b4df"),c.addColorStop(.62,"#21344d"),c.addColorStop(1,"#090e18"),i.fillStyle=c,i.beginPath(),i.ellipse(1024*.45,512*.51,66,58,-.1,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255, 255, 255, 0.92)",i.beginPath(),i.ellipse(1024*.425,512*.44,16,10,-.35,0,Math.PI*2),i.fill();let u=i.createLinearGradient(1024*.62,512*.22,1024*.96,512*.66);u.addColorStop(0,"#ced8e6"),u.addColorStop(.45,"#9aa6b8"),u.addColorStop(.85,"#596578"),u.addColorStop(1,"#2a3240"),i.fillStyle=u,i.beginPath(),i.moveTo(1024*.61,512*.34),i.quadraticCurveTo(1024*.78,512*.22,1024*.96,512*.38),i.lineTo(1024*.92,512*.64),i.quadraticCurveTo(1024*.75,512*.72,1024*.6,512*.64),i.closePath(),i.fill(),i.strokeStyle="rgba(245, 250, 255, 0.48)",i.lineWidth=4;for(let f=.64;f<=.92;f+=.032)i.beginPath(),i.moveTo(1024*f,512*.28),i.lineTo(1024*(f-.025),512*.66),i.stroke();i.save(),i.shadowColor="rgba(220, 238, 255, 0.85)",i.shadowBlur=16,i.strokeStyle="#f4f9ff",i.lineCap="round",i.lineJoin="round",i.lineWidth=22,i.beginPath(),i.moveTo(1024*.05,512*.72),i.lineTo(1024*.14,512*.28),i.quadraticCurveTo(1024*.42,512*.15,1024*.88,512*.24),i.stroke(),i.shadowBlur=4,i.strokeStyle="#d8e3f0",i.lineWidth=10,i.beginPath(),i.moveTo(1024*.08,512*.84),i.quadraticCurveTo(1024*.48,512*.86,1024*.88,512*.66),i.stroke(),i.restore();let d=i.createLinearGradient(1024*.15,0,1024*.75,512*.55);d.addColorStop(0,"rgba(255,255,255,0.22)"),d.addColorStop(.4,"rgba(255,255,255,0.06)"),d.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=d,i.fillRect(0,0,1024,512*.55),i.strokeStyle="#07090d",i.lineWidth=16,i.strokeRect(0,0,1024,512);let h=new en(n);return h.colorSpace=Ft,h.anisotropy=Math.max(1,s),h.needsUpdate=!0,h}function i_(s=8){let n=document.createElement("canvas");n.width=1024,n.height=512;let i=n.getContext("2d");i.fillStyle="#000000",i.fillRect(0,0,1024,512),i.globalCompositeOperation="lighter",i.save(),i.lineCap="round",i.lineJoin="round";let r=(u,d,h)=>{i.strokeStyle=`rgba(255, 0, 0, ${d})`,i.shadowColor=`rgba(255, 0, 0, ${d})`,i.shadowBlur=h,i.lineWidth=u,i.beginPath(),i.moveTo(1024*.05,512*.72),i.lineTo(1024*.14,512*.28),i.quadraticCurveTo(1024*.42,512*.15,1024*.88,512*.24),i.stroke()};r(42,.26,22),r(22,.82,8),r(11,1,2),i.restore(),i.save();let o=i.createRadialGradient(1024*.45,512*.51,6,1024*.45,512*.51,118);o.addColorStop(0,"rgba(0, 255, 0, 1.0)"),o.addColorStop(.4,"rgba(0, 250, 0, 0.94)"),o.addColorStop(.56,"rgba(0, 175, 0, 0.48)"),o.addColorStop(.84,"rgba(0, 85, 0, 0.18)"),o.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=o,i.beginPath(),i.ellipse(1024*.45,512*.51,128,106,-.1,0,Math.PI*2),i.fill();let a=i.createRadialGradient(1024*.21,512*.56,10,1024*.21,512*.56,110);a.addColorStop(0,"rgba(0, 255, 0, 1.0)"),a.addColorStop(.48,"rgba(0, 220, 0, 0.78)"),a.addColorStop(.82,"rgba(0, 110, 0, 0.28)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=a,i.beginPath(),i.ellipse(1024*.21,512*.56,112,92,-.08,0,Math.PI*2),i.fill(),i.restore(),i.save(),i.beginPath(),i.moveTo(1024*.615,512*.34),i.quadraticCurveTo(1024*.78,512*.225,1024*.955,512*.38),i.lineTo(1024*.915,512*.64),i.quadraticCurveTo(1024*.75,512*.715,1024*.605,512*.64),i.closePath(),i.clip();let l=i.createRadialGradient(1024*.76,512*.46,12,1024*.76,512*.46,1024*.2);l.addColorStop(0,"rgba(0, 0, 255, 1.0)"),l.addColorStop(.55,"rgba(0, 0, 235, 0.88)"),l.addColorStop(.88,"rgba(0, 0, 175, 0.58)"),l.addColorStop(1,"rgba(0, 0, 95, 0.24)"),i.fillStyle=l,i.fillRect(1024*.58,512*.2,1024*.4,512*.55),i.strokeStyle="rgba(0, 0, 255, 0.34)",i.lineWidth=6;for(let u=.64;u<=.92;u+=.032)i.beginPath(),i.moveTo(1024*u,512*.26),i.lineTo(1024*(u-.025),512*.68),i.stroke();i.restore(),i.globalCompositeOperation="source-over";let c=new en(n);return c.colorSpace=Nn,c.anisotropy=Math.max(1,s),c.needsUpdate=!0,c}function Kf(s,e){let t={uDrl:{value:.7},uLowBeam:{value:.4},uHighBeam:{value:0},uTurn:{value:0}};return s.customProgramCacheKey=()=>"astra-headlight-optics-v1",s.onBeforeCompile=n=>{n.uniforms.uLampMask={value:e},n.uniforms.uDrl=t.uDrl,n.uniforms.uLowBeam=t.uLowBeam,n.uniforms.uHighBeam=t.uHighBeam,n.uniforms.uTurn=t.uTurn,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += drlCol + lowCol + highCol + turnCol;`)},t}function $f(s,e){let o=new Float32Array(1479),a=new Float32Array(493*2),l=[];for(let v=0;v<=28;v++){let p=v/28,m=Math.pow(p,.88),E=J.lerp(2.255,1.66,m),y=.518+.03*Math.sin(p*Math.PI*.65)+.215*Math.pow(p,1.85),_=.618+.145*Math.sin(Math.pow(p,.72)*Math.PI*.58),b=1-.3*Math.pow(1-p,4.2),S=1-.86*Math.pow(p,3.8),x=.5*(_+y),M=.5*Math.max(.012,_-y)*b*S,C=[];for(let T=0;T<=16;T++){let A=T/16,I=x+(A*2-1)*M;C.push(Jn(s,E,I))}l.push(C)}let c=new P,u=new P,d=new P;for(let v=0;v<=28;v++){let p=v/28,m=Math.max(0,v-1),E=Math.min(28,v+1);for(let y=0;y<=16;y++){let _=y/16,b=Math.max(0,y-1),S=Math.min(16,y+1);c.subVectors(l[E][y],l[m][y]),u.subVectors(l[v][S],l[v][b]),s===1?d.crossVectors(c,u).normalize():d.crossVectors(u,c).normalize();let x=Math.sin(p*Math.PI),M=Math.sin(_*Math.PI),C=.006+.015*Math.pow(x*M,.65),T=l[v][y].clone().addScaledVector(d,C),A=v*17+y;o[A*3]=T.x,o[A*3+1]=T.y,o[A*3+2]=T.z,a[A*2]=p,a[A*2+1]=_}}let h=[];for(let v=0;v<28;v++)for(let p=0;p<16;p++){let m=v*17+p,E=(v+1)*17+p,y=v*17+(p+1),_=(v+1)*17+(p+1);s===1?h.push(m,E,_,m,_,y):h.push(m,_,E,m,y,_)}let f=new ct;f.setAttribute("position",new at(o,3)),f.setAttribute("uv",new at(a,2)),f.setIndex(h),f.computeVertexNormals();let g=new X(f,e);return g.castShadow=!0,g}function s_(s=8){let n=document.createElement("canvas");n.width=512,n.height=256;let i=n.getContext("2d");i.fillStyle="#050608",i.fillRect(0,0,512,256),i.strokeStyle="#252b36",i.lineWidth=3;let r=16,o=10;for(let l=-1;l<=Math.ceil(256/(o*1.5))+1;l++){let c=l*o*1.5,u=l%2===0?0:r;for(let d=-1;d<=Math.ceil(512/(r*2))+1;d++){let h=d*r*2+u;i.beginPath();for(let f=0;f<6;f++){let g=f/6*Math.PI*2+Math.PI/6,v=h+Math.cos(g)*(r*.92),p=c+Math.sin(g)*(o*.92);f===0?i.moveTo(v,p):i.lineTo(v,p)}i.closePath(),i.stroke()}}i.strokeStyle="#0b0e14",i.lineWidth=10,i.strokeRect(0,0,512,256);let a=new en(n);return a.colorSpace=Ft,a.anisotropy=Math.max(1,s),a.needsUpdate=!0,a}function r_(s=8){let n=document.createElement("canvas");n.width=512,n.height=256;let i=n.getContext("2d");i.fillStyle="#050608",i.fillRect(0,0,512,256),i.strokeStyle="#151920",i.lineWidth=2;for(let a=0;a<=512;a+=14)i.beginPath(),i.moveTo(a,0),i.lineTo(a,256),i.stroke();let r=5;for(let a=1;a<r;a++){let l=a/r*256,c=i.createLinearGradient(0,l-11,0,l+11);c.addColorStop(0,"#090b0f"),c.addColorStop(.35,"#222731"),c.addColorStop(.55,"#191d26"),c.addColorStop(1,"#050608"),i.fillStyle=c,i.fillRect(0,l-10,512,20)}i.strokeStyle="#141820",i.lineWidth=14,i.strokeRect(0,0,512,256);let o=new en(n);return o.colorSpace=Ft,o.anisotropy=Math.max(1,s),o.needsUpdate=!0,o}function o_(s=8){let n=document.createElement("canvas");n.width=256,n.height=256;let i=n.getContext("2d");i.fillStyle="#090b0f",i.fillRect(0,0,256,256),i.strokeStyle="#1c212b",i.lineWidth=6;for(let l=36;l<226;l+=28)i.beginPath(),i.moveTo(10,l),i.lineTo(256*.42,l),i.stroke();let r=i.createLinearGradient(256*.24,256*.2,256*.9,256*.84);r.addColorStop(0,"#a6b3c4"),r.addColorStop(.32,"#f2f6fc"),r.addColorStop(.58,"#c8d3e2"),r.addColorStop(.84,"#6d798b"),r.addColorStop(1,"#262d38"),i.fillStyle=r,i.beginPath(),i.moveTo(256*.26,256*.8),i.lineTo(256*.34,256*.34),i.quadraticCurveTo(256*.64,256*.14,256*.9,256*.22),i.lineTo(256*.84,256*.78),i.quadraticCurveTo(256*.56,256*.88,256*.26,256*.8),i.closePath(),i.fill();let o=i.createRadialGradient(256*.58,256*.5,6,256*.58,256*.5,56);o.addColorStop(0,"#ffffff"),o.addColorStop(.45,"#dfe7f2"),o.addColorStop(1,"rgba(130, 145, 165, 0)"),i.fillStyle=o,i.beginPath(),i.arc(256*.58,256*.5,56,0,Math.PI*2),i.fill(),i.strokeStyle="#06070a",i.lineWidth=14,i.strokeRect(0,0,256,256);let a=new en(n);return a.colorSpace=Ft,a.anisotropy=Math.max(1,s),a.needsUpdate=!0,a}function jf(s=8,e=!1){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;let o=r.getContext("2d");if(e){i.fillStyle="#343a46",i.fillRect(0,0,512,512),o.fillStyle="rgb(112, 112, 112)",o.fillRect(0,0,512,512);let u=6;for(let d=0;d<512;d+=u)for(let h=0;h<512;h+=u){let g=Math.floor(h/(u*4))%2===0?(h+d)/u:(h-d+512)/u,v=Math.sin(g*1.25),p=(Math.sin(h*12.9898+d*78.233)*43758.5453%1+1)%1,m=h/u%2===0&&d/u%2===0,E=Math.round(46+(m?18:6)+v*5.5+p*7);i.fillStyle=`rgb(${E}, ${E+3}, ${E+8})`,i.fillRect(h,d,u-1,u-1);let y=Math.round(92+(m?98:26)+v*28+p*24);o.fillStyle=`rgb(${y}, ${y}, ${y})`,o.fillRect(h,d,u-1,u-1)}for(let d=1;d<=3;d++){let h=d/4*512,f=i.createLinearGradient(0,h-11,0,h+11);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(.5,"rgba(10,12,16,0.58)"),f.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=f,i.fillRect(0,h-11,512,22),o.fillStyle="rgb(30, 30, 30)",o.fillRect(0,h-2,512,4)}}else{i.fillStyle="#0d0f14",i.fillRect(0,0,512,512),o.fillStyle="rgb(120, 120, 120)",o.fillRect(0,0,512,512);let u=8;for(let d=0;d<512;d+=u)for(let h=0;h<512;h+=u){let f=(Math.sin(h*19.31+d*47.17)*43758.5453%1+1)%1,g=(Math.sin(h*37.7+d*13.9)*24634.6345%1+1)%1,v=h+(f-.5)*3+u*.5,p=d+(g-.5)*3+u*.5,m=2.6+f*1.4,E=Math.round(11+f*8);i.fillStyle=`rgb(${E}, ${E+1}, ${E+3})`,i.beginPath(),i.arc(v,p,m,0,Math.PI*2),i.fill();let y=Math.round(135+f*68);o.fillStyle=`rgb(${y}, ${y}, ${y})`,o.beginPath(),o.arc(v,p,m*.88,0,Math.PI*2),o.fill()}i.strokeStyle="rgba(0, 0, 0, 0.65)",i.lineWidth=3,i.beginPath(),i.moveTo(16,0),i.lineTo(16,512),i.moveTo(496,0),i.lineTo(496,512),i.stroke(),i.fillStyle="rgba(155, 165, 182, 0.34)";for(let d=6;d<512;d+=14)i.fillRect(10,d,2,7),i.fillRect(500,d,2,7)}let a=e?4:5,l=new en(n);l.colorSpace=Ft,l.wrapS=Xn,l.wrapT=Xn,l.repeat.set(a,a),l.anisotropy=Math.max(1,s),l.needsUpdate=!0;let c=new en(r);return c.colorSpace=Nn,c.wrapS=Xn,c.wrapT=Xn,c.repeat.set(a,a),c.anisotropy=Math.max(1,s),c.needsUpdate=!0,{colorMap:l,bumpMap:c,dispose(){l.dispose(),c.dispose()}}}function a_(s=8){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");n.fillStyle="#242832",n.fillRect(0,0,256,256);for(let r=0;r<256;r+=4)n.fillStyle=r%8===0?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.12)",n.fillRect(0,r,256,2);for(let r=0;r<256;r+=4)n.fillStyle=r%8===0?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.10)",n.fillRect(r,0,2,256);for(let r=0;r<256;r+=6)for(let o=0;o<256;o+=6){let a=(Math.sin(o*39.346+r*11.135)*24634.6345%1+1)%1;n.fillStyle=a>.5?"rgba(210, 218, 232, 0.035)":"rgba(8, 10, 14, 0.06)",n.fillRect(o,r,3,3)}let i=new en(t);return i.colorSpace=Ft,i.wrapS=Xn,i.wrapT=Xn,i.repeat.set(6,6),i.anisotropy=Math.max(1,s),i.needsUpdate=!0,i}function l_(s){let n=yn-si-.015,i=new Float32Array(627*3);for(let l=0;l<=56;l++){let c=l/56*2-1,u=c>=0?1:-1,d=Math.abs(c),h=J.lerp(Jt,n,Math.pow(d,1.55)),f=J.lerp(.165,.075,Math.pow(d,1.4));for(let g=0;g<=10;g++){let v=g/10,p;if(v>=.3){let E=(v-.3)/.7,y=J.lerp(0,f,E);p=Bt(u,h,y);let _=new P(p.x*.9,-.08,h<-1.9?-.95:-.15).normalize();p.addScaledVector(_,.0045)}else{let E=1-v/.3,y=Bt(u,h,0);p=new P(y.x*J.lerp(1,.64,E),J.lerp(y.y-.004,.174,E),J.lerp(y.z,Math.min(n,y.z+.18),E))}let m=l*11+g;i[m*3]=p.x,i[m*3+1]=p.y,i[m*3+2]=p.z}}let r=[];for(let l=0;l<56;l++)for(let c=0;c<10;c++){let u=l*11+c,d=(l+1)*11+c,h=l*11+(c+1),f=(l+1)*11+(c+1);r.push(u,h,f,u,f,d)}let o=new ct;o.setAttribute("position",new at(i,3)),o.setIndex(r),o.computeVertexNormals();let a=new X(o,s);return a.castShadow=!0,a.receiveShadow=!0,a}function c_(s,e,t){let n=new Pt,i=44,r=s*.648,o=.174,a=[],l=[];for(let v=0;v<=i;v++){let p=v/i*Math.PI,m=e-Math.cos(p)*(si-.001),E=gc(m),y=Bt(s,m,E),_=new P(y.x-s*.003,Math.max(o,y.y),y.z),b=new P(r,Math.max(o,y.y),y.z);a.push(_),l.push(b)}let c=new Float32Array((i+1)*2*3),u=[];for(let v=0;v<=i;v++){let p=a[v],m=l[v];if(c[v*6]=p.x,c[v*6+1]=p.y,c[v*6+2]=p.z,c[v*6+3]=m.x,c[v*6+4]=m.y,c[v*6+5]=m.z,v<i){let E=v*2,y=v*2+1,_=(v+1)*2,b=(v+1)*2+1;u.push(E,_,b,E,b,y)}}let d=new ct;d.setAttribute("position",new at(c,3)),d.setIndex(u),d.computeVertexNormals(),n.add(new X(d,t));let h=[],f=new P(r,o,e);for(let v=0;v<i;v++){let p=l[v],m=l[v+1];h.push(f.x,f.y,f.z,p.x,p.y,p.z,m.x,m.y,m.z)}let g=new ct;return g.setAttribute("position",new dt(h,3)),g.computeVertexNormals(),n.add(new X(g,t)),n}function fh(s,e,t,n=.013,i=.042){let r=new dn(e,!0,"catmullrom",.14),o=new tn(r,144,n,10,!0),a=new tn(r,144,i,12,!0),l=new X(o,t.coreMaterial);l.renderOrder=12;let c=new X(a,t.haloMaterial);c.renderOrder=13,s.add(l,c)}var fa=-1.24,pa=.28,ur=.858;function u_(s,e,t,n,i){let r=new Pt,o=s.length,a=e.length,l=a*2-1,c=new Float32Array(o*l*3),u=new Float32Array(o*l*2);for(let x=0;x<o;x++){let M=s[x],C=gc(M);for(let T=0;T<l;T++){let A,I;T<a-1?(A=-1,I=e[T]):T===a-1?(A=1,I=1):(A=1,I=e[2*(a-1)-T]);let O=C>0&&I<ma?J.lerp(C,ma,I/ma):I,L=Bt(A,M,O),F=x*l+T;c[F*3]=L.x,c[F*3+1]=L.y,c[F*3+2]=L.z,u[F*2]=(M-Jt)/(On-Jt),u[F*2+1]=O}}let d=[],h=[],f=[];for(let x=0;x<o-1;x++){let M=.5*(s[x]+s[x+1]);for(let C=0;C<l-1;C++){let T=C<a-1,A=T?e[C]:e[2*(a-1)-C],I=T?e[C+1]:e[2*(a-1)-(C+1)],O=.5*(A+I),L=M>Fi&&M<rs&&O>hr&&O<dr,F=M>os&&M<Bi&&O>hr&&O<dr,q=M>Jr&&M<mc&&O>_c,G=M<Yn&&O>Ri||M<jt&&O>Gi;if(L||F||q||G)continue;let re=x*l+C,Z=(x+1)*l+C,Q=x*l+(C+1),V=(x+1)*l+(C+1);d.push(re,V,Q,re,Z,V),M>fa&&M<pa&&O>ur?f.push(re,V,Q,re,Z,V):h.push(re,V,Q,re,Z,V)}}let g=new at(c,3),v=new at(u,2),p=new ct;p.setAttribute("position",g),p.setAttribute("uv",v),p.setIndex(d),p.computeVertexNormals();let m=p.getAttribute("normal"),E=new ct;E.setAttribute("position",g),E.setAttribute("uv",v),E.setAttribute("normal",m),E.setIndex(h);let y=new ct;y.setAttribute("position",g),y.setAttribute("uv",v),y.setAttribute("normal",m),y.setIndex(f);let _=new X(E,t);_.castShadow=!0,_.receiveShadow=!0,r.add(_);let b=new X(y,n);b.castShadow=!0,b.receiveShadow=!0,r.add(b);let S=new X(p,i);return S.renderOrder=3,r.add(S),{group:r,roofCrownMesh:b}}function h_(s,e,t,n,i,r){let o=[],a=(c,u,d,h)=>{o.push(c.x,c.y,c.z,u.x,u.y,u.z,d.x,d.y,d.z,c.x,c.y,c.z,d.x,d.y,d.z,h.x,h.y,h.z)};for(let c=0;c<t;c++){let u=s[c][0],d=s[c+1][0],h=e[c][0],f=e[c+1][0];i===1?a(u,d,f,h):a(u,h,f,d)}for(let c=0;c<n;c++){let u=s[0][c],d=s[0][c+1],h=e[0][c],f=e[0][c+1];i===1?a(u,h,f,d):a(u,d,f,h)}for(let c=0;c<n;c++){let u=s[t][c],d=s[t][c+1],h=e[t][c],f=e[t][c+1];i===1?a(u,d,f,h):a(u,h,f,d)}for(let c=0;c<t;c++){let u=s[c][n],d=s[c+1][n],h=e[c][n],f=e[c+1][n];i===1?a(u,h,f,d):a(u,d,f,h)}let l=new ct;return l.setAttribute("position",new dt(o,3)),l.computeVertexNormals(),new X(l,r)}function Ec(s,e,t,n,i,r,o,a){let l=new Pt,c=Bt(e,n,.28);l.position.set(c.x,c.y,n);let u=$r(o,a),d=24,h=26,f=.036,g=[],v=[];for(let ce=0;ce<=d;ce++){let W=J.lerp(t,n,ce/d),le=[],Re=[];for(let we=0;we<=h;we++){let Ee=J.lerp(hr,dr,we/h),pt=Bt(e,W,Ee).clone().sub(l.position);le.push(pt),Re.push(new P(pt.x-e*f,pt.y,pt.z))}g.push(le),v.push(Re)}let p=new Float32Array((d+1)*(h+1)*3),m=new Float32Array((d+1)*(h+1)*2),E=new Float32Array((d+1)*(h+1)*2);for(let ce=0;ce<=d;ce++){let W=J.lerp(t,n,ce/d);for(let le=0;le<=h;le++){let Re=J.lerp(hr,dr,le/h),we=ce*(h+1)+le,Ee=g[ce][le];p[we*3]=Ee.x,p[we*3+1]=Ee.y,p[we*3+2]=Ee.z,m[we*2]=(W-Jt)/(On-Jt),m[we*2+1]=Re,E[we*2]=ce/d,E[we*2+1]=le/h}}let y=[],_=[],b=0;for(let ce=0;ce<h;ce++)J.lerp(hr,dr,(ce+.5)/h)<.515&&(b=ce+1);for(let ce=0;ce<d;ce++)for(let W=0;W<h;W++){let le=ce*(h+1)+W,Re=(ce+1)*(h+1)+W,we=ce*(h+1)+(W+1),Ee=(ce+1)*(h+1)+(W+1);e===1?y.push(le,we,Ee,le,Ee,Re):y.push(le,Ee,we,le,Re,Ee),W<b&&(e===1?_.push(le,Ee,we,le,Re,Ee):_.push(le,we,Ee,le,Ee,Re))}let S=new ct;S.setAttribute("position",new at(p,3)),S.setAttribute("uv",new at(m,2)),S.setIndex(y),S.computeVertexNormals();let x=new X(S,r.body);x.castShadow=!0,x.receiveShadow=!0,l.add(x);let M=new X(S,r.glass);M.renderOrder=3,l.add(M);let C=new ct;C.setAttribute("position",new at(p,3)),C.setAttribute("uv",new at(E,2)),C.setIndex(y),C.computeVertexNormals();let T=new X(C,u.panelAuraMaterial);T.position.x=e*.005,T.renderOrder=11,l.add(T);let A=new Float32Array((d+1)*(h+1)*3);for(let ce=0;ce<=d;ce++)for(let W=0;W<=h;W++){let le=ce*(h+1)+W,Re=v[ce][W];A[le*3]=Re.x,A[le*3+1]=Re.y,A[le*3+2]=Re.z}let I=new ct;I.setAttribute("position",new at(A,3)),I.setAttribute("uv",new at(E,2)),I.setIndex(_),I.computeVertexNormals(),l.add(new X(I,r.interior)),l.add(h_(g,v,d,b,e,r.paint));let O=n-t,L=Bt(e,.5*(t+n),.3).sub(l.position),F=new X(new qt(.024,O*.48,6,12),r.seatAccent);F.rotation.x=Math.PI/2,F.position.set(L.x-e*.064,L.y-.02,L.z),l.add(F);let q=new X(new qt(.007,O*.52,4,8),r.brushedSilver);q.rotation.x=Math.PI/2,q.position.set(L.x-e*.058,L.y+.075,L.z),l.add(q);let G=new X(new wt(.004,.0045,O*.48),r.ambientLed);G.position.set(L.x-e*.062,L.y+.063,L.z),l.add(G);let re=Bt(e,t+.17,.42).sub(l.position),Z=new X(new qt(.014,.115,6,12),r.paint);Z.rotation.x=Math.PI/2,Z.position.set(re.x+e*.015,re.y,re.z),l.add(Z);let Q=new X(new qt(.0045,.102,4,8),r.chrome);if(Q.rotation.x=Math.PI/2,Q.position.set(re.x+e*.025,re.y+.006,re.z),l.add(Q),i){let ce=Bt(e,n-.13,.515).sub(l.position),W=new X(new Yt(.015,.022,.085,14),r.trim);W.rotation.z=-e*1.15,W.position.set(ce.x+e*.042,ce.y+.02,ce.z),l.add(W);let le=new X(new Js(.068,24,16),r.paint);le.scale.set(1.42,.72,.7),le.position.set(ce.x+e*.118,ce.y+.044,ce.z-.018),l.add(le)}let V=[],ge=e*.015;for(let ce=0;ce<=8;ce++){let W=g[Math.round(ce/8*d)][0];V.push(new P(W.x+ge,W.y,W.z))}for(let ce=1;ce<=8;ce++){let W=g[d][Math.round(ce/8*h)];V.push(new P(W.x+ge,W.y,W.z))}for(let ce=1;ce<=8;ce++){let W=g[Math.round((8-ce)/8*d)][h];V.push(new P(W.x+ge,W.y,W.z))}for(let ce=1;ce<8;ce++){let W=g[0][Math.round((8-ce)/8*h)];V.push(new P(W.x+ge,W.y,W.z))}return fh(l,V,u,.013,.042),{id:s,pivot:l,axis:"y",closedAngle:0,openAngle:e===1?-1.04:1.04,currentProgress:0,glow:u,baseLightIntensity:4.2}}function d_(s,e,t,n){let i=new Pt;i.position.set(0,Is(Jr),Jr);let r=$r(t,n),o=32,a=24,l=[];for(let _=0;_<=o;_++){let b=_/o*2-1,S=b>=0?1:-1,x=J.lerp(1,_c,Math.abs(b)),M=[];for(let C=0;C<=a;C++){let T=J.lerp(Jr,mc,C/a),A=Bt(S,T,x);M.push(A.clone().sub(i.position))}l.push(M)}let c=new Float32Array((o+1)*(a+1)*3),u=new Float32Array((o+1)*(a+1)*3),d=new Float32Array((o+1)*(a+1)*2);for(let _=0;_<=o;_++)for(let b=0;b<=a;b++){let S=_*(a+1)+b,x=l[_][b];c[S*3]=x.x,c[S*3+1]=x.y,c[S*3+2]=x.z,u[S*3]=x.x,u[S*3+1]=x.y-.025,u[S*3+2]=x.z,d[S*2]=_/o,d[S*2+1]=b/a}let h=[],f=[];for(let _=0;_<o;_++)for(let b=0;b<a;b++){let S=_*(a+1)+b,x=(_+1)*(a+1)+b,M=_*(a+1)+(b+1),C=(_+1)*(a+1)+(b+1);h.push(S,M,C,S,C,x),f.push(S,C,M,S,x,C)}let g=new ct;g.setAttribute("position",new at(c,3)),g.setAttribute("uv",new at(d,2)),g.setIndex(h),g.computeVertexNormals();let v=new X(g,s);v.castShadow=!0,v.receiveShadow=!0,i.add(v);let p=new X(g,r.panelAuraMaterial);p.position.y=.006,p.renderOrder=11,i.add(p);let m=new ct;m.setAttribute("position",new at(u,3)),m.setIndex(f),m.computeVertexNormals(),i.add(new X(m,e));let E=[],y=.012;for(let _=0;_<=10;_++){let b=l[Math.round(_/10*o)][0];E.push(new P(b.x,b.y+y,b.z))}for(let _=1;_<=8;_++){let b=l[o][Math.round(_/8*a)];E.push(new P(b.x,b.y+y,b.z))}for(let _=1;_<=10;_++){let b=l[Math.round((10-_)/10*o)][a];E.push(new P(b.x,b.y+y,b.z))}for(let _=1;_<8;_++){let b=l[0][Math.round((8-_)/8*a)];E.push(new P(b.x,b.y+y,b.z))}return fh(i,E,r,.014,.044),{id:"motorkap",pivot:i,axis:"x",closedAngle:0,openAngle:-.82,currentProgress:0,glow:r,baseLightIntensity:4.2}}function f_(s,e,t){let n=Is(Yn),i=new Pt;i.position.set(0,n,Yn);let r=$r(e,t),o=[];for(let Y=0;Y<=14;Y++){let B=Y/14*(Math.PI*.5);o.push(Jt+(jt-Jt)*(1-Math.cos(B)))}for(let Y=1;Y<=12;Y++)o.push(J.lerp(jt,Yn,Y/12));let a=[];for(let Y=0;Y<=14;Y++)a.push(J.lerp(Gi,Ri,Y/14));for(let Y=1;Y<=12;Y++)a.push(J.lerp(Ri,1,Y/12));let l=o.length,c=a.length,u=c*2-1,d=new Float32Array(l*u*3),h=new Float32Array(l*u*3),f=new Float32Array(l*u*2),g=Bt(1,Jt,Gi).y,v=Math.max(.1,n-g),p=Kr(jt)*.98;for(let Y=0;Y<l;Y++){let B=o[Y];for(let z=0;z<u;z++){let te,_e;z<c-1?(te=-1,_e=a[z]):z===c-1?(te=1,_e=1):(te=1,_e=a[2*(c-1)-z]);let me=Bt(te,B,_e),De=me.clone().sub(i.position),Ge=Y*u+z;d[Ge*3]=De.x,d[Ge*3+1]=De.y,d[Ge*3+2]=De.z,h[Ge*3]=De.x*.96,h[Ge*3+1]=De.y,h[Ge*3+2]=De.z+.036;let Ve=J.clamp(.5-me.x/(2*p),0,1),N=J.clamp((me.y-g)/v,0,1);f[Ge*2]=Ve,f[Ge*2+1]=N}}let m=[],E=[];for(let Y=0;Y<l-1;Y++){let B=.5*(o[Y]+o[Y+1]);for(let z=0;z<u-1;z++){let te=z<c-1,_e=te?a[z]:a[2*(c-1)-z],me=te?a[z+1]:a[2*(c-1)-(z+1)],De=.5*(_e+me);if(!(B<Yn&&De>Ri||B<jt&&De>Gi))continue;let Ve=Y*u+z,N=(Y+1)*u+z,st=Y*u+(z+1),Ke=(Y+1)*u+(z+1);m.push(Ve,Ke,st,Ve,N,Ke),B<jt&&De<.72&&E.push(Ve,st,Ke,Ve,Ke,N)}}let y=new ct;y.setAttribute("position",new at(d,3)),y.setAttribute("uv",new at(f,2)),y.setIndex(m),y.computeVertexNormals();let _=new X(y,s.tailgateOuter);_.castShadow=!0,_.receiveShadow=!0,i.add(_);let b=new X(y,s.tailgateGlass);b.renderOrder=3,i.add(b),i.add(Jf(1,i.position,s.innerTaillight)),i.add(Jf(-1,i.position,s.innerTaillight));let S=new X(y,r.panelAuraMaterial);S.position.z=-.008,S.renderOrder=11,i.add(S);let x=new ct;x.setAttribute("position",new at(h,3)),x.setIndex(E),x.computeVertexNormals(),i.add(new X(x,s.interior));let M=.772,C=ki(1,0,M,jt),T=ki(1,0,M+.055,jt),A=ki(1,0,M-.055,jt),I=new P().subVectors(T,A).normalize(),O=new P(0,I.z,-I.y).normalize(),L=new P(-1,0,0),F=new P().crossVectors(O,L).normalize(),q=new Vt().makeBasis(L,F,O),G=Qf(.052,s.chrome,s.trim,.024);G.quaternion.setFromRotationMatrix(q);let re=C.clone().addScaledVector(O,.011);G.position.copy(re).sub(i.position),i.add(G);let Z=.875,Q=ki(1,0,Z,jt),V=[];for(let Y=-6;Y<=6;Y++){let B=Y/6,z=B>=0?1:-1,te=ki(z,Math.abs(B)*.185,Z,jt);te.z-=.015,te.y+=.005,V.push(te.sub(i.position))}let ge=new X(new tn(new dn(V),20,.0075,8,!1),s.trim);i.add(ge);let ce=new X(new Yt(.014,.016,.022,16),s.trim);ce.rotation.x=Math.PI/2-.35;let W=Q.clone().sub(i.position);ce.position.set(0,W.y+.004,W.z-.013),i.add(ce);let le=.585,Re=ki(1,0,le,jt),we=ki(1,0,le+.052,jt),Ee=ki(1,0,le-.052,jt),ze=ki(1,.255,le,jt),pt=J.clamp(ze.z-Re.z,.008,.03),Se=Math.min(Re.z,we.z,Ee.z)-.005,Le=ep(.506,.104,pt,s.trim,s.plateFace,.068);Le.rotation.y=Math.PI,Le.rotation.x=0,Le.position.set(0,le-i.position.y,Se-i.position.z),i.add(Le);let Ye=[],ee=(Y,B,z)=>{let te=Bt(Y,B,z).sub(i.position);te.z-=.015,te.x+=Y*.008,Ye.push(te)};for(let Y=0;Y<=8;Y++){let B=Y/8*2-1,z=B>=0?-1:1,te=J.lerp(1,Ri,Math.abs(B));ee(z,Yn,te)}for(let Y=1;Y<=5;Y++)ee(-1,J.lerp(Yn,jt,Y/5),Ri);for(let Y=1;Y<=4;Y++)ee(-1,jt,J.lerp(Ri,Gi,Y/4));for(let Y=1;Y<=8;Y++){let B=Y/8*Math.PI,z=B<=Math.PI*.5?-1:1,te=jt+(Jt-jt)*Math.sin(B);ee(z,te,Gi)}for(let Y=1;Y<=4;Y++)ee(1,jt,J.lerp(Gi,Ri,Y/4));for(let Y=1;Y<5;Y++)ee(1,J.lerp(jt,Yn,Y/5),Ri);return fh(i,Ye,r,.014,.044),{id:"achterbak",pivot:i,axis:"x",closedAngle:0,openAngle:1.32,currentProgress:0,glow:r,baseLightIntensity:4.5}}function p_(s,e){let t=new Pt;t.name="AstraCabinInterior",s.add(t);let n=new X(new wt(1.42,.04,1.94),e.carpet);n.position.set(0,.22,-.02),t.add(n);let i=(B,z,te,_e,me,De)=>{let Ge=Jn(B,z,te),Ve=Jn(B,_e,me),N=new P(B*Math.max(.2,Math.abs(Ge.x)-.065),te,z),st=new P(B*Math.max(.2,Math.abs(Ve.x)-.065),Math.min(me,Is(_e)-.075),_e),Ke=new P().subVectors(st,N),mt=Ke.length();if(mt<.05)return;let ye=new X(new wt(.045,mt,De),e.dashDark);ye.position.copy(N).addScaledVector(Ke,.5),ye.quaternion.setFromUnitVectors(new P(0,1,0),Ke.clone().normalize()),t.add(ye)};for(let B of[1,-1]){let z=new X(new wt(.07,.09,1.88),e.dashDark);z.position.set(B*.7,.255,-.02),t.add(z);let te=new X(new wt(.06,.52,.42),e.dashDark);te.position.set(B*.63,.48,.78),t.add(te),i(B,-.04,.27,-.04,1.24,.095),i(B,-.94,.28,-.92,1.24,.105),i(B,-1.9,.78,-1.82,1.21,.11)}let r=new X(new wt(1.32,.52,.08),e.dashDark);r.position.set(0,.47,.96),t.add(r);let o=new X(new wt(1.4,.3,.08),e.carpet);o.position.set(0,.36,-.96),t.add(o);let a=24,l=10,c=new Float32Array((a+1)*(l+1)*3);for(let B=0;B<=l;B++){let z=B/l,te=J.lerp(.56,.96,z),_e=Kr(te)*.74,me=J.lerp(.775,.802,z);for(let De=0;De<=a;De++){let Ge=De/a*2-1,Ve=Ge*_e,N=te-.048*(1-z)*(1-Ge*Ge),st=me-.022*Ge*Ge+.008*Math.sin(z*Math.PI),Ke=B*(a+1)+De;c[Ke*3]=Ve,c[Ke*3+1]=st,c[Ke*3+2]=N}}let u=[];for(let B=0;B<l;B++)for(let z=0;z<a;z++){let te=B*(a+1)+z,_e=(B+1)*(a+1)+z,me=B*(a+1)+(z+1),De=(B+1)*(a+1)+(z+1);u.push(te,me,De,te,De,_e)}let d=new ct;d.setAttribute("position",new at(c,3)),d.setIndex(u),d.computeVertexNormals();let h=new X(d,e.dashDark);t.add(h);let f=new X(new wt(1.32,.24,.3),e.dashDark);f.position.set(0,.64,.74),t.add(f);let g=new X(new qt(.064,1.16,10,18),e.dashDark);g.rotation.z=Math.PI/2,g.position.set(0,.73,.59),t.add(g);let v=16,p=14,m=new Float32Array((v+1)*(p+1)*3);for(let B=0;B<=p;B++){let z=J.lerp(-1.9,.21,B/p);for(let te=0;te<=v;te++){let _e=te/v*2-1,me=_e>=0?1:-1,De=J.lerp(1,.84,Math.abs(_e)),Ge=Bt(me,z,De),Ve=B*(v+1)+te;m[Ve*3]=Ge.x*.94,m[Ve*3+1]=Ge.y-.028,m[Ve*3+2]=Ge.z}}let E=[];for(let B=0;B<p;B++)for(let z=0;z<v;z++){let te=B*(v+1)+z,_e=(B+1)*(v+1)+z,me=B*(v+1)+(z+1),De=(B+1)*(v+1)+(z+1);E.push(te,De,me,te,_e,De)}let y=new ct;y.setAttribute("position",new at(m,3)),y.setIndex(E),y.computeVertexNormals();let _=new X(y,e.headliner);t.add(_);let b=new X(new qt(.11,1.56,8,16),e.dashDark);b.rotation.x=Math.PI/2,b.position.set(0,.33,.04),t.add(b);let S=new X(new qt(.085,.32,8,14),e.leatherDark);S.rotation.x=Math.PI/2,S.scale.set(1.25,.65,1),S.position.set(0,.54,-.04),t.add(S);for(let B of[.28,.39]){let z=new X(new Yt(.042,.046,.095,20,1,!0),e.dashDark);z.rotation.x=Math.PI/2,z.position.set(B,.805,.61),t.add(z);let te=new X(new yi(.038,.0045,8,24),e.chrome);te.position.set(B,.805,.565),t.add(te)}let x=new X(new wt(.28,.38,.14),e.dashDark);x.rotation.x=-.34,x.position.set(0,.6,.54),t.add(x);let M=new X(new Tn(.19,.105),e.screenMat);M.rotation.y=Math.PI,M.rotation.x=.34,M.position.set(0,.7,.495),t.add(M);for(let B of[1,-1]){let z=new X(new qt(.009,.33,4,8),e.brushedSilver);z.rotation.x=-.34,z.rotation.z=B*.08,z.position.set(B*.145,.6,.515),t.add(z)}for(let B of[-.07,0,.07]){let z=new X(new Yt(.018,.02,.02,16),e.brushedSilver);z.rotation.x=Math.PI/2-.34,z.position.set(B,.525,.5),t.add(z)}let C=new X(new Do(.048,.11,14),e.leatherDark);C.position.set(0,.44,.34),t.add(C);let T=new X(new Js(.028,16,12),e.brushedSilver);T.position.set(0,.515,.33),t.add(T);let A=new Pt;A.position.set(.34,.78,.43),A.rotation.x=.36,t.add(A),A.add(new X(new yi(.148,.017,12,36),e.leatherDark));let I=new X(new Yt(.052,.055,.036,20),e.dashDark);I.rotation.x=Math.PI/2,A.add(I);let O=new X(new yi(.022,.004,8,20),e.chrome);O.position.z=-.02,A.add(O);for(let B of[0,Math.PI,-Math.PI/2]){let z=new X(new qt(.012,.095,4,8),B<0?e.brushedSilver:e.dashDark);z.rotation.z=B+Math.PI/2,z.position.set(Math.cos(B)*.075,Math.sin(B)*.075,0),A.add(z)}let L=new X(new Yt(.026,.032,.24,14),e.dashDark);L.rotation.x=Math.PI/2+.32,L.position.set(.34,.74,.55),t.add(L);let F=new X(new Yt(.008,.008,.08,8),e.dashDark);F.position.set(0,1.2,.34),t.add(F);let q=new X(new qt(.025,.135,6,12),e.dashDark);q.rotation.z=Math.PI/2,q.position.set(0,1.155,.34),t.add(q);for(let B of[.35,-.35]){let z=new Pt;z.position.set(B,.33,.04),t.add(z);let te=new X(new wt(.41,.095,.43),e.leatherDark);te.position.set(0,.045,.06),z.add(te);for(let N=0;N<4;N++){let st=-.075+N*.095,Ke=new X(new qt(.036,.255,8,14),e.seatInsert);Ke.rotation.z=Math.PI/2,Ke.scale.set(1,.62,1.24),Ke.position.set(0,.088+(N===3?.008:0),st),z.add(Ke)}let _e=new X(new qt(.042,.31,8,14),e.leatherDark);_e.rotation.z=Math.PI/2,_e.position.set(0,.072,.268),z.add(_e);for(let N of[1,-1]){let st=new X(new qt(.052,.37,8,14),e.leatherDark);st.rotation.x=Math.PI/2,st.scale.set(.95,1,1.05),st.position.set(N*.195,.092,.065),z.add(st)}let me=new Pt;me.position.set(0,.1,-.14),me.rotation.x=-.22,z.add(me);let De=new X(new wt(.36,.5,.092),e.leatherDark);De.position.set(0,.25,-.006),me.add(De);for(let N=0;N<5;N++){let st=.075+N*.088,Ke=N===4?.24:.255,mt=N===1?.008:0,ye=new X(new qt(.035,Ke,8,14),e.seatInsert);ye.rotation.z=Math.PI/2,ye.scale.set(1,1.18,.62),ye.position.set(0,st,.036+mt),me.add(ye)}let Ge=new X(new qt(.046,.28,8,14),e.leatherDark);Ge.rotation.z=Math.PI/2,Ge.scale.set(1,.92,.92),Ge.position.set(0,.49,.004),me.add(Ge);for(let N of[1,-1]){let st=new X(new qt(.054,.41,8,14),e.leatherDark);st.rotation.z=-N*.04,st.position.set(N*.185,.255,.024),me.add(st)}for(let N of[-.055,.055]){let st=new X(new Yt(.006,.006,.085,10),e.brushedSilver);st.position.set(N,.535,0),me.add(st)}let Ve=new X(new qt(.058,.115,10,16),e.leatherDark);Ve.rotation.z=Math.PI/2,Ve.scale.set(1,1,.78),Ve.position.set(0,.618,.014),me.add(Ve)}let G=new X(new qt(.105,1.04,8,16),e.leatherDark);G.rotation.z=Math.PI/2,G.scale.set(1,.76,1.42),G.position.set(0,.382,-.68),t.add(G);let re=new X(new wt(1.18,.46,.115),e.leatherDark);re.rotation.x=-.24,re.position.set(0,.65,-.955),t.add(re);let Z=[{cx:.385,ribLen:.25},{cx:0,ribLen:.22},{cx:-.385,ribLen:.25}],Q=Math.cos(-.24),V=Math.sin(-.24);for(let B of Z){for(let z=0;z<3;z++){let te=-.78+z*.095,_e=new X(new qt(.034,B.ribLen,8,12),e.seatInsert);_e.rotation.z=Math.PI/2,_e.scale.set(1,.56,1.25),_e.position.set(B.cx,.456,te),t.add(_e)}for(let z=0;z<4;z++){let te=-.135+z*.092,_e=.048,me=new X(new qt(.032,B.ribLen,8,12),e.seatInsert);me.rotation.z=Math.PI/2,me.rotation.x=-.24,me.scale.set(1,1.12,.56),me.position.set(B.cx,.65+te*Q-_e*V,-.955+te*V+_e*Q),t.add(me)}}for(let B of[1,-1]){let z=new X(new qt(.052,.36,8,12),e.leatherDark);z.rotation.x=-.24,z.position.set(B*.555,.655,-.92),t.add(z)}for(let B of[-.38,0,.38]){for(let te of[-.045,.045]){let _e=new X(new Yt(.0055,.0055,.07,8),e.brushedSilver);_e.rotation.x=-.22,_e.position.set(B+te,.89,-1.015),t.add(_e)}let z=new X(new qt(.048,B===0?.085:.11,8,14),e.leatherDark);z.rotation.z=Math.PI/2,z.scale.set(1,1,.74),z.position.set(B,B===0?.935:.962,-1.03),t.add(z)}let ge=16,ce=[],W=[];for(let B=0;B<=ge;B++){let z=J.lerp(-.95,-2.02,B/ge),te=Math.min(.61,Jn(1,z,.48).x-.09);if(ce.push(-te,.495,z,te,.495,z),B<ge){let _e=B*2;W.push(_e,_e+1,_e+3,_e,_e+3,_e+2)}}let le=new ct;le.setAttribute("position",new dt(ce,3)),le.setIndex(W),le.computeVertexNormals();let Re=e.carpet.clone();Re.side=xt,t.add(new X(le,Re));let we=new X(new wt(1.12,.25,.06),e.dashDark);we.position.set(0,.375,-2.01),t.add(we);let Ee=new X(new Yt(.03,.03,1.16,14),e.dashDark);Ee.rotation.z=Math.PI/2,Ee.position.set(0,.75,-1.12),t.add(Ee);let ze=new X(new wt(1.02,.016,.07),e.brushedSilver);ze.position.set(0,.506,-1.98),t.add(ze);let pt=e.dashDark.clone();pt.side=xt;for(let B of[1,-1]){let te=[],_e=[];for(let Ve=0;Ve<=16;Ve++){let N=J.lerp(-.94,-2.01,Ve/16),st=Math.min(.605,Jn(1,N,.48).x-.09),Ke=Math.min(.615,Jn(1,N,.72).x-.085),mt=Math.min(.6,Jn(1,N,.85).x-.1),ye=Math.max(mt+.02,Jn(1,N,.87).x-.055);if(te.push(B*st,.47,N,B*Ke,.72,N,B*mt,.85,N,B*ye,.87,N),Ve<16)for(let At=0;At<3;At++){let $e=Ve*4+At,tt=$e+1,H=(Ve+1)*4+At,R=H+1;B===1?_e.push($e,tt,R,$e,R,H):_e.push($e,R,tt,$e,H,R)}}let me=new ct;me.setAttribute("position",new dt(te,3)),me.setIndex(_e),me.computeVertexNormals(),t.add(new X(me,pt));let De=new X(new Yt(.26,.26,.12,24,1,!1,0,Math.PI),e.carpet);De.rotation.z=Math.PI/2,De.position.set(B*.54,.48,yn),t.add(De);let Ge=new X(new wt(.12,.48,.18),e.leatherDark);Ge.rotation.x=-.22,Ge.position.set(B*.61,.65,-.94),t.add(Ge)}let Se=new wt(.015,.006,.008),Le=new wt(.24,.007,.014),Ye=(B,z,te,_e)=>{let me=new X(Le,e.dashDark);me.position.set(B,z,te),t.add(me);for(let Ge=-2;Ge<=2;Ge++){let Ve=new X(Se,e.ambientLed);Ve.position.set(B+Ge*.046,z-.004,te),t.add(Ve)}let De=new X(new Tn(.46,.48),e.footwellWash);De.rotation.x=-Math.PI/2,De.position.set(B,.244,_e),De.renderOrder=2,t.add(De)};Ye(.35,.505,.69,.62),Ye(-.35,.505,.69,.62),Ye(.35,.325,-.18,-.34),Ye(-.35,.325,-.18,-.34);let ee=new X(new yi(.088,.0045,8,28),e.ambientLed);ee.rotation.x=Math.PI/2,ee.scale.set(1.05,1.38,1),ee.position.set(0,.402,.33),t.add(ee);for(let B of[1,-1]){let z=new X(new qt(.0036,.31,4,8),e.ambientLed);z.rotation.x=-.34,z.rotation.z=B*.08,z.position.set(B*.132,.6,.506),t.add(z)}let Y=new X(new wt(1.12,.005,.006),e.ambientLed);Y.position.set(0,.684,.574),t.add(Y);for(let B of[.28,.39]){let z=new X(new yi(.031,.0028,6,22),e.ambientLed);z.position.set(B,.805,.57),t.add(z)}return{headlinerMesh:_,steeringWheel:A}}function m_(s,e){let t=new Pt,n=ii,i=.238,r=s?1:-1,o=[new Te(n*.72,-i*.43),new Te(n*.85,-i*.49),new Te(n*.94,-i*.46),new Te(n*.99,-i*.34),new Te(n,-i*.18),new Te(n,i*.18),new Te(n*.99,i*.34),new Te(n*.94,i*.46),new Te(n*.85,i*.49),new Te(n*.72,i*.43),new Te(n*.72,-i*.43)],a=new Vo(o,64);a.rotateZ(Math.PI/2);let l=new X(a,e.tire);l.castShadow=!0,l.receiveShadow=!0,t.add(l);let c=new Yt(n*.72,n*.72,i*.82,48,1,!0);c.rotateZ(Math.PI/2),t.add(new X(c,e.darkAlloy));let u=new yi(n*.715,.015,16,56);u.rotateY(Math.PI/2);let d=new X(u,e.silverAlloy);d.position.x=r*(i*.425),t.add(d);let h=new Yt(.056,.068,.044,32);h.rotateZ(Math.PI/2);let f=new X(h,e.silverAlloy);f.position.x=r*(i*.36),t.add(f);let g=new yi(.028,.004,10,24);g.rotateY(Math.PI/2);let v=new X(g,e.darkAlloy);v.position.x=r*(i*.39),t.add(v);let p=new ui;p.moveTo(-.012,.042),p.lineTo(.012,.042),p.lineTo(.018,n*.705),p.lineTo(-.018,n*.705),p.closePath();let m=new ns(p,{depth:.018,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:3});m.rotateY(Math.PI/2),m.translate(-.009,0,0);for(let C=0;C<10;C++){let T=C/10*Math.PI*2,A=new Pt;A.position.x=r*(i*.38),A.rotation.x=T;let I=new X(m,e.silverAlloy);I.rotation.z=-r*.08,A.add(I),t.add(A)}let E=new Yt(.185,.185,.016,36);E.rotateZ(Math.PI/2);let y=new X(E,e.brakeDisc);y.position.x=r*(i*.14),t.add(y);let _=new Yt(.195,.195,.014,32);_.rotateZ(Math.PI/2);let b=new X(_,e.darkAlloy);b.position.x=r*(i*.03),t.add(b);let S=new Yt(.072,.078,.16,20);S.rotateZ(Math.PI/2);let x=new X(S,e.darkAlloy);x.position.x=-r*.065,t.add(x);let M=new X(new qt(.028,.062,6,12),e.caliper);return M.position.set(r*(i*.16),.04,-.14),t.add(M),t}function g_(s){let e=new ui,t=64,n=o=>{let a=Kr(o)*.68,l=0;for(let c of[Fn,yn]){let u=Math.abs(o-c),d=si+.04;if(u<d){let h=J.smoothstep(d-u,0,.09);l=Math.max(l,h)}}return J.lerp(a,Math.min(a,.565),l)};for(let o=0;o<=t;o++){let a=J.lerp(-2.27,2.15,o/t),l=n(a);o===0?e.moveTo(l,a):e.lineTo(l,a)}for(let o=t;o>=0;o--){let a=J.lerp(-2.27,2.15,o/t),l=-n(a);e.lineTo(l,a)}e.closePath();let i=new Xo(e);i.rotateX(Math.PI/2);let r=new X(i,s);return r.position.y=.175,r}function x_(s,e,t,n,i=48){let r=e.map(([c,u,d])=>{let h=Bt(s,c,u),f=new P(h.x*1.15,u>.72?.55:.05,Math.abs(c)>1.85?Math.sign(c)*.85:0).normalize();return h.addScaledVector(f,d)}),o=new dn(r),a=new tn(o,i,t,12,!1),l=new X(a,n);return l.castShadow=!0,l}function ip(s=8,e="MAXIMUS",t="#0d1016"){let n=new Pt,i=new Pt;n.add(i);let r=oh(s,t),o=Wf(s,t),a=Xf(!1,s),l=Xf(!0,s),c=qf(!1,s),u=qf(!0,s),d=n_(s),h=i_(s),f=s_(s),g=r_(s),v=o_(s),p=jf(s,!1),m=jf(s,!0),E=a_(s),y=new nn({color:16777215,map:r.colorMap,roughnessMap:r.roughnessMap,metalnessMap:r.metalnessMap,alphaMap:r.opaqueAlphaMap,alphaTest:.5,roughness:1,metalness:1,clearcoat:.6,clearcoatRoughness:.11,envMapIntensity:.35,side:xt}),_=y.clone(),b=new nn({color:725532,alphaMap:r.glassAlphaMap,transparent:!0,opacity:.33,depthWrite:!1,roughness:.05,metalness:.08,clearcoat:.85,clearcoatRoughness:.05,envMapIntensity:1.15,side:xt}),S=new nn({color:16777215,map:o.colorMap,roughnessMap:o.roughnessMap,metalnessMap:o.metalnessMap,alphaMap:o.opaqueAlphaMap,alphaTest:.5,roughness:1,metalness:1,clearcoat:.6,clearcoatRoughness:.11,envMapIntensity:.35,side:xt}),x=new nn({color:725532,alphaMap:o.glassAlphaMap,transparent:!0,opacity:.36,depthWrite:!1,roughness:.05,metalness:.08,clearcoat:.85,clearcoatRoughness:.05,envMapIntensity:1.15,side:xt}),M=()=>new nn({color:16777215,map:a,emissive:new Ue(0),emissiveIntensity:1,roughness:.045,metalness:.14,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:2.1}),C=M(),T=M(),A=uh(C,c),I=uh(T,c),O=new nn({color:16777215,map:l,emissive:new Ue(0),emissiveIntensity:1,roughness:.045,metalness:.14,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:2.1}),L=uh(O,u),F=()=>new nn({color:16777215,map:d,emissive:new Ue(0),emissiveIntensity:1,roughness:.045,metalness:.34,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.25}),q=F(),G=F(),re=Kf(q,h),Z=Kf(G,h),Q=new kt({color:16777215,map:f,roughness:.56,metalness:.24,side:xt}),V=new kt({color:16777215,map:g,roughness:.66,metalness:.16,side:xt}),ge=new nn({color:16777215,map:v,roughness:.08,metalness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:2,side:xt}),ce=new kt({color:1448224,metalness:.08,roughness:.84,side:xt}),W=new nn({color:new Ue(t),metalness:.44,roughness:.2,clearcoat:.6,clearcoatRoughness:.11,envMapIntensity:.35}),le=new nn({color:15660284,metalness:.95,roughness:.055,clearcoat:.85,clearcoatRoughness:.04,envMapIntensity:1.85}),Re=new nn({color:16317439,emissive:new Ue(4938868),emissiveIntensity:.36,metalness:.95,roughness:.032,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.65}),we=new nn({color:12766424,metalness:.85,roughness:.25,clearcoat:.4,clearcoatRoughness:.16,envMapIntensity:1.2}),Ee=new kt({color:1777705,metalness:.65,roughness:.36}),ze=new kt({color:790035,metalness:.14,roughness:.78}),pt=new kt({color:460811,metalness:.04,roughness:.95,side:xt}),Se=new kt({color:13686239,map:E,metalness:.02,roughness:.93,side:xt}),Le=new kt({color:14870255,map:E,metalness:.02,roughness:.95,side:xt}),Ye=new nn({color:16777215,map:p.colorMap,bumpMap:p.bumpMap,bumpScale:.0085,metalness:.04,roughness:.44,clearcoat:.18,clearcoatRoughness:.45,envMapIntensity:.82}),ee=new nn({color:16777215,map:m.colorMap,bumpMap:m.bumpMap,bumpScale:.016,metalness:0,roughness:.94,clearcoat:0,sheen:.48,sheenRoughness:.78,sheenColor:new Ue(7174026),envMapIntensity:.48}),Y=new kt({color:7765128,map:E,metalness:.01,roughness:.97}),B=new nn({color:1312004,emissive:16722708,emissiveIntensity:.9,roughness:.1,clearcoat:1}),z=new cn({color:new Ue(16722708),transparent:!0,opacity:.94}),te=document.createElement("canvas");te.width=128,te.height=128;let _e=te.getContext("2d"),me=_e.createRadialGradient(64,52,4,64,64,60);me.addColorStop(0,"rgba(255, 46, 20, 0.88)"),me.addColorStop(.38,"rgba(225, 32, 12, 0.42)"),me.addColorStop(.75,"rgba(130, 14, 4, 0.12)"),me.addColorStop(1,"rgba(0, 0, 0, 0)"),_e.fillStyle=me,_e.fillRect(0,0,128,128);let De=new en(te);De.colorSpace=Ft,De.needsUpdate=!0;let Ge=new cn({map:De,transparent:!0,opacity:.68,depthWrite:!1,blending:An,side:xt}),Ve=new kt({color:2501429,metalness:.64,roughness:.42}),N=new kt({color:1119e3,metalness:.04,roughness:.86}),st=new kt({color:10134448,metalness:.84,roughness:.34}),Ke=new kt({color:7370885,metalness:.65,roughness:.38}),mt=new nn({color:13374498,metalness:.22,roughness:.1,clearcoat:1,clearcoatRoughness:.04}),ye=sh(e,s),At=new kt({map:ye,emissiveMap:ye,emissive:new Ue(16777215),emissiveIntensity:.32,metalness:0,roughness:.82,envMapIntensity:.15,side:xt}),$e=[y,_,b,S,x,C,T,O,q,G,Q,V,ge,ce,W,le,Re,we,Ee,ze,pt,Se,Le,Ye,ee,Y,B,Ve,N,st,Ke,mt,At],tt=new Set,H=(ne,de,ke)=>{for(let Xe=0;Xe<=ke;Xe++)tt.add(Number((ne+(de-ne)*Xe/ke).toFixed(4)))};for(let ne=0;ne<=30;ne++){let de=ne/30*(Math.PI*.5);tt.add(Number((sr+(On-sr)*Math.sin(de)).toFixed(4))),tt.add(Number((rr-(rr-Jt)*Math.sin(de)).toFixed(4)))}for(let ne of[yn,Fn])for(let de=0;de<=40;de++){let ke=de/40*Math.PI,Xe=ne-Math.cos(ke)*si;tt.add(Number(Xe.toFixed(4)))}H(os,Bi,20),H(Bi,Fi,4),H(Fi,rs,20),H(rs,Fn-si,6);for(let ne of[Jt,jt,Yn,yn-si,fa,yn+si,os,Bi,Fi,pa,rs,Fn-si,Jr,Fn+si,mc,On])tt.add(Number(ne.toFixed(4)));let R=Array.from(tt).filter(ne=>ne>=Jt&&ne<=On).sort((ne,de)=>ne-de),K=new Set,Me=(ne,de,ke)=>{for(let Xe=0;Xe<=ke;Xe++)K.add(Number((ne+(de-ne)*Xe/ke).toFixed(4)))};Me(0,hr,4),Me(hr,Gi,16),Me(Gi,ma,16),Me(ma,_c,6),Me(_c,Ri,2),Me(Ri,dr,10),Me(dr,ur,5),Me(ur,1,10);let pe=Array.from(K).sort((ne,de)=>ne-de),{group:be,roofCrownMesh:Ce}=u_(R,pe,y,_,b);i.add(be);let ae=[];for(let ne=0;ne<=12;ne++){let de=J.lerp(fa,pa,ne/12);ae.push(Bt(1,de,ur))}for(let ne=1;ne<=10;ne++){let de=J.lerp(1,-1,ne/10),ke=de>=0?1:-1,Xe=J.lerp(1,ur,Math.abs(de));ae.push(Bt(ke,pa,Xe))}for(let ne=1;ne<=12;ne++){let de=J.lerp(pa,fa,ne/12);ae.push(Bt(-1,de,ur))}for(let ne=1;ne<10;ne++){let de=J.lerp(-1,1,ne/10),ke=de>=0?1:-1,Xe=J.lerp(1,ur,Math.abs(de));ae.push(Bt(ke,fa,Xe))}let ue=new cn({color:9741240,transparent:!0,opacity:0,depthWrite:!1});$e.push(ue);let Ae=new X(new tn(new dn(ae,!0),84,.0055,8,!0),ue);Ae.visible=!1,Ae.renderOrder=6,i.add(Ae),i.add(Zf(1,C)),i.add(Zf(-1,T)),i.add($f(1,q)),i.add($f(-1,G));for(let ne of[1,-1])for(let de of[Fn,yn]){let ke=[];for(let Mt=0;Mt<=36;Mt++){let Rt=Mt/36*Math.PI,bt=de-Math.cos(Rt)*(si-.002),$t=gc(bt),Kt=Bt(ne,bt,$t);Kt.x+=ne*.004,ke.push(Kt)}let Xe=new dn(ke),ot=new X(new tn(Xe,48,.013,12,!1),W);ot.castShadow=!0,i.add(ot),i.add(c_(ne,de,pt));let ut=[new P(ne*.71,ii+.02,de),new P(ne*.67,ii+.28,de)];i.add(new X(new tn(new dn(ut),8,.022,10,!1),Ve));for(let Mt of[-.11,.11]){let Rt=[new P(ne*.72,ii-.055,de),new P(ne*.44,.215,de+Mt)];i.add(new X(new tn(new dn(Rt),6,.016,8,!1),Ve))}}for(let ne of[Fn,yn]){let de=new Yt(.032,.032,1.54,16);de.rotateZ(Math.PI/2);let ke=new X(de,Ve);ke.position.set(0,ii,ne),i.add(ke);let Xe=new X(new wt(.76,.09,.22),ze);Xe.position.set(0,.245,ne),i.add(Xe)}i.add(g_(pt)),i.add(l_(ce));let U=(ne,de,ke)=>{let ot=1.82,ut=On;for(let Kt=0;Kt<12;Kt++){let Nt=.5*(ot+ut);Is(Nt)>=ke?ot=Nt:ut=Nt}let Mt=ot,Rt=Kt=>{let Nt=0,Dt=1;for(let un=0;un<13;un++){let Bn=.5*(Nt+Dt);Bt(1,Kt,Bn).y<ke?Nt=Bn:Dt=Bn}return Bt(ne,Kt,.5*(Nt+Dt))},bt=1.82,$t=Mt;for(let Kt=0;Kt<13;Kt++){let Nt=.5*(bt+$t);Math.abs(Rt(Nt).x)>de?bt=Nt:$t=Nt}return Rt(.5*(bt+$t))},fe=(ne,de,ke)=>{let ot=Jt,ut=-1.82;for(let Mt=0;Mt<14;Mt++){let Rt=.5*(ot+ut);Jn(1,Rt,ke).x<de?ot=Rt:ut=Rt}return Jn(ne,.5*(ot+ut),ke)},oe=(ne,de,ke,Xe,ot,ut)=>{let bt=new Float32Array(1023),$t=new Float32Array(341*2);for(let Dt=0;Dt<=30;Dt++){let un=Dt/30*2-1,Bn=un>=0?1:-1,Sn=Math.abs(un),Vn=ke(Sn),ri=Xe(Sn);for(let bn=0;bn<=10;bn++){let wi=bn/10,hn=J.lerp(Vn,ri,wi),Wn=J.lerp(ne,de,wi),Ai=Sn*Wn,oi=U(Bn,Ai,hn),Pn=new P(oi.x*.55,.04,1).normalize();oi.addScaledVector(Pn,ot);let kn=Dt*11+bn;bt[kn*3]=oi.x,bt[kn*3+1]=oi.y,bt[kn*3+2]=oi.z,$t[kn*2]=(un+1)*.5,$t[kn*2+1]=wi}}let Kt=[];for(let Dt=0;Dt<30;Dt++)for(let un=0;un<10;un++){let Bn=Dt*11+un,Sn=(Dt+1)*11+un,Vn=Dt*11+(un+1),ri=(Dt+1)*11+(un+1);Kt.push(Bn,Sn,ri,Bn,ri,Vn)}let Nt=new ct;return Nt.setAttribute("position",new at(bt,3)),Nt.setAttribute("uv",new at($t,2)),Nt.setIndex(Kt),Nt.computeVertexNormals(),new X(Nt,ut)};i.add(oe(.305,.405,ne=>.498+ne*ne*.022,ne=>.62+ne*ne*.008,.006,Q));let Oe=()=>{let ke=new Float32Array(891);for(let ut=0;ut<=32;ut++){let Mt=ut/32*2-1,Rt=Mt>=0?1:-1,bt=Math.abs(Mt),$t=.62+bt*bt*.008,Kt=.568+bt*bt*.022;for(let Nt=0;Nt<=8;Nt++){let Dt=Nt/8,un=J.lerp(Kt,$t,Dt),Bn=J.lerp(.382,.412,Dt),Sn=bt*Bn,Vn=U(Rt,Sn,un),ri=Math.sin(Dt*Math.PI)*.006,bn=new P(Vn.x*.55,.08,1).normalize();Vn.addScaledVector(bn,.011+ri);let wi=ut*9+Nt;ke[wi*3]=Vn.x,ke[wi*3+1]=Vn.y,ke[wi*3+2]=Vn.z}}let Xe=[];for(let ut=0;ut<32;ut++)for(let Mt=0;Mt<8;Mt++){let Rt=ut*9+Mt,bt=(ut+1)*9+Mt,$t=ut*9+(Mt+1),Kt=(ut+1)*9+(Mt+1);Xe.push(Rt,bt,Kt,Rt,Kt,$t)}let ot=new ct;return ot.setAttribute("position",new at(ke,3)),ot.setIndex(Xe),ot.computeVertexNormals(),new X(ot,le)};i.add(Oe());let Ne=[],He=(ne,de,ke)=>{let Xe=U(ne,de,ke),ot=new P(Xe.x*.55,.04,1).normalize();Xe.addScaledVector(ot,.012),Ne.push(Xe)};for(let ne=0;ne<=5;ne++){let de=ne/5;He(-1,J.lerp(.405,.305,de),J.lerp(.618,.52,de))}for(let ne=-8;ne<=8;ne++){let de=ne/8,ke=de>=0?1:-1,Xe=Math.abs(de);He(ke,Xe*.305,.498+Xe*Xe*.022)}for(let ne=1;ne<=5;ne++){let de=ne/5;He(1,J.lerp(.305,.405,de),J.lerp(.52,.618,de))}i.add(new X(new tn(new dn(Ne),48,.0065,10,!1),le));let et=.588,_t=U(1,0,et),Ie=U(1,0,et+.045),it=U(1,0,et-.045),vt=new P().subVectors(Ie,it).normalize(),qe=new P(0,-vt.z,vt.y).normalize(),Ot=new P(1,0,0),sn=new P().crossVectors(qe,Ot).normalize(),$n=new Vt().makeBasis(Ot,sn,qe),as=Qf(.052,le,ze,.028);as.quaternion.setFromRotationMatrix($n),as.position.copy(_t).addScaledVector(qe,.024),i.add(as),i.add(oe(.395,.525,ne=>.214+ne*ne*.024,ne=>.418-ne*ne*.012,.006,V));let ls=ne=>{let Xe=new Float32Array(495),ot=new Float32Array(330);for(let Rt=0;Rt<=14;Rt++){let bt=Rt/14,$t=J.lerp(.555,.77,bt),Kt=J.lerp(.228,.258,Math.pow(bt,1.1)),Nt=J.lerp(.292,.362,Math.pow(bt,.85));for(let Dt=0;Dt<=10;Dt++){let un=Dt/10,Bn=J.lerp(Kt,Nt,un),Sn=U(ne,$t,Bn),Vn=new P(ne*.65,.04,.76).normalize(),ri=.006+.005*Math.sin(bt*Math.PI)*Math.sin(un*Math.PI);Sn.addScaledVector(Vn,ri);let bn=Rt*11+Dt;Xe[bn*3]=Sn.x,Xe[bn*3+1]=Sn.y,Xe[bn*3+2]=Sn.z,ot[bn*2]=bt,ot[bn*2+1]=un}}let ut=[];for(let Rt=0;Rt<14;Rt++)for(let bt=0;bt<10;bt++){let $t=Rt*11+bt,Kt=(Rt+1)*11+bt,Nt=Rt*11+(bt+1),Dt=(Rt+1)*11+(bt+1);ne===1?ut.push($t,Kt,Dt,$t,Dt,Nt):ut.push($t,Dt,Kt,$t,Nt,Dt)}let Mt=new ct;return Mt.setAttribute("position",new at(Xe,3)),Mt.setAttribute("uv",new at(ot,2)),Mt.setIndex(ut),Mt.computeVertexNormals(),new X(Mt,ge)};i.add(ls(1)),i.add(ls(-1));let pr=[];for(let ne=-14;ne<=14;ne++){let de=ne/14,ke=de>=0?1:-1,Xe=J.lerp(On,1.84,Math.pow(Math.abs(de),1.65)),ot=Bt(ke,Xe,.015);ot.y-=.008,pr.push(ot)}i.add(new X(new tn(new dn(pr),44,.014,8,!1),ce));let Vi=.368,cs=U(1,0,Vi),jn=U(1,.255,Vi),us=J.clamp(cs.z-jn.z,.014,.044),Wi=ep(.506,.104,us,ze,At,.04);Wi.position.set(0,Vi,cs.z+.015),i.add(Wi);let Os=[];for(let ne=-16;ne<=16;ne++){let de=ne/16,ke=de>=0?1:-1,Xe=Math.abs(de)*.745,ot=fe(ke,Xe,.422),ut=new P(ot.x*.45,.02,-1).normalize();ot.addScaledVector(ut,.009),Os.push(ot)}i.add(new X(new tn(new dn(Os),52,.0075,10,!1),le));for(let ne of[1,-1]){let de=[];for(let ke=0;ke<=6;ke++){let Xe=ke/6,ot=J.lerp(.555,.765,Xe),ut=J.lerp(.448,.458,Xe),Mt=fe(ne,ot,ut),Rt=new P(Mt.x*.55,.02,-1).normalize();Mt.addScaledVector(Rt,.009),de.push(Mt)}i.add(new X(new tn(new dn(de),18,.0095,8,!1),mt))}let Xi=new Yt(.036,.038,.14,24,1,!0);Xi.rotateX(Math.PI/2);let hs=new X(Xi,le);hs.scale.set(1.42,.8,1),hs.position.set(.51,.212,-2.23),i.add(hs);for(let ne of[1,-1]){let de=[];for(let ke=0;ke<=22;ke++){let Xe=J.lerp(-1.86,.22,ke/22);de.push([Xe,.848,.009])}i.add(x_(ne,de,.011,we,44))}let pi=new ui;pi.moveTo(0,0),pi.lineTo(.12,0),pi.quadraticCurveTo(.046,.055,0,.058),pi.closePath();let mi=new ns(pi,{depth:.015,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:2});mi.rotateY(-Math.PI/2);let Fs=new X(mi,W);Fs.position.set(.0075,Is(-1.6)-.008,-1.6),i.add(Fs);let Bs=(ne,de)=>{let ke=ne>=0?1:-1,Xe=Math.abs(ne),ot=.76,ut=1;for(let Rt=0;Rt<14;Rt++){let bt=.5*(ot+ut);Bt(1,de,bt).x>Xe?ot=bt:ut=bt}let Mt=Bt(ke,de,.5*(ot+ut));return Mt.y+=.008,Mt.z+=.006,Mt},ks=[{xStart:.62,xEnd:-.1,zStart:1.032,zEnd:.962},{xStart:-.62,xEnd:.06,zStart:1.044,zEnd:.996}];for(let ne of ks){let de=[];for(let Xe=0;Xe<=14;Xe++){let ot=Xe/14,ut=J.lerp(ne.xStart,ne.xEnd,ot),Mt=J.lerp(ne.zStart,ne.zEnd,Math.pow(ot,.92));de.push(Bs(ut,Mt))}i.add(new X(new tn(new dn(de),24,.0065,8,!1),ze));let ke=new X(new Yt(.012,.014,.018,12),ze);ke.position.copy(de[0]),ke.position.y-=.004,i.add(ke)}let ds=p_(i,{dashDark:Se,headliner:Le,leatherDark:Ye,seatInsert:ee,carpet:Y,brushedSilver:we,chrome:le,screenMat:B,ambientLed:z,footwellWash:Ge}),gi=new ui;gi.moveTo(-.34,-.25),gi.quadraticCurveTo(0,-.31,.34,-.25),gi.quadraticCurveTo(.39,0,.31,.27),gi.quadraticCurveTo(0,.31,-.31,.27),gi.quadraticCurveTo(-.39,0,-.34,-.25);let Gs=new ns(gi,{depth:.16,bevelEnabled:!0,bevelThickness:.036,bevelSize:.032,bevelSegments:4});Gs.rotateX(Math.PI/2);let fs=new X(Gs,Ve);fs.position.set(0,.63,1.54),i.add(fs);let w=new X(new qt(.011,.34,4,8),we);w.rotation.z=Math.PI/2,w.position.set(0,.665,1.54),i.add(w);for(let ne=0;ne<4;ne++){let de=new X(new Yt(.024,.024,.25,12),ze);de.rotation.x=Math.PI/2,de.position.set(-.18+ne*.12,.61,1.82),i.add(de)}let k=new X(new Js(.078,18,14),Se);k.position.set(-.41,.58,1.3),i.add(k);let ie={tire:N,silverAlloy:we,darkAlloy:Ee,brakeDisc:st,caliper:Ke},$=[[.808,Fn,!0,!0],[-.808,Fn,!1,!0],[.808,yn,!0,!1],[-.808,yn,!1,!1]],j=[],Fe=[];for(let[ne,de,ke,Xe]of $){let ot=m_(ke,ie);if(Xe){let ut=new Pt;ut.position.set(ne,ii,de),ut.add(ot),i.add(ut),Fe.push(ut)}else ot.position.set(ne,ii,de),i.add(ot);j.push(ot)}let je=Is(Yn),Be=Bt(1,Jt,Gi).y,D=Be+.961*Math.max(.1,je-Be),se=Jt,he=Yn;for(let ne=0;ne<18;ne++){let de=.5*(se+he);Bt(1,de,1).y<D?se=de:he=de}let Pe=.5*(se+he),xe=Bt(1,Pe,1),Ze=Bt(1,Math.min(Yn,Pe+.025),1),nt=Math.atan2(Ze.y-xe.y,Ze.z-xe.z),We=new cn({color:16720404,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Qe=new X(new wt(.3,.013,.012),We);Qe.position.set(0,xe.y-je+.002,xe.z-Yn-.007),Qe.rotation.x=Math.PI*.5-nt,Qe.visible=!1;let rt=(ne,de,ke,Xe,ot,ut,Mt,Rt,bt)=>{let Nt=[];for(let hn=0;hn<=12;hn++){let Wn=hn/12,Ai=J.lerp(de,ke,Wn),oi=Xe(Wn),Pn=ot(Wn),kn=[];for(let ao=0;ao<=6;ao++){let Ac=ao/6;kn.push(Jn(ne,Ai,J.lerp(oi,Pn,Ac)))}Nt.push(kn)}let Dt=new Float32Array(273),un=new P,Bn=new P,Sn=new P,Vn=new P;for(let hn=0;hn<=12;hn++){let Wn=hn/12,Ai=Math.max(0,hn-1),oi=Math.min(12,hn+1);for(let Pn=0;Pn<=6;Pn++){let kn=Pn/6,ao=Math.max(0,Pn-1),Ac=Math.min(6,Pn+1);un.subVectors(Nt[oi][Pn],Nt[Ai][Pn]),Bn.subVectors(Nt[hn][Ac],Nt[hn][ao]),Sn.crossVectors(un,Bn).normalize();let wh=Nt[hn][Pn];Vn.set(ne*Math.max(.25,Math.abs(wh.x)),.08,0),Sn.dot(Vn)<0&&Sn.negate();let yp=Math.sin(Wn*Math.PI)*Math.sin(kn*Math.PI),Mp=ut+Mt*Math.pow(Math.max(0,yp),.55),Cc=wh.clone().addScaledVector(Sn,Mp),Pc=hn*7+Pn;Dt[Pc*3]=Cc.x,Dt[Pc*3+1]=Cc.y,Dt[Pc*3+2]=Cc.z}}let ri=[];for(let hn=0;hn<12;hn++)for(let Wn=0;Wn<6;Wn++){let Ai=hn*7+Wn,oi=(hn+1)*7+Wn,Pn=hn*7+(Wn+1),kn=(hn+1)*7+(Wn+1);ne===1?ri.push(Ai,oi,kn,Ai,kn,Pn):ri.push(Ai,kn,oi,Ai,Pn,kn)}let bn=new ct;bn.setAttribute("position",new at(Dt,3)),bn.setIndex(ri),bn.computeVertexNormals();let wi=new X(bn,Rt);return wi.renderOrder=bt,wi},ve=()=>new nn({color:2501686,emissive:new Ue(16741376),emissiveIntensity:0,roughness:.07,metalness:.18,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.9,side:xt}),Tt=ve(),ht=ve();for(let ne of[1,-1]){let de=rt(ne,1.015,.892,Xe=>.716+.004*Math.sin(Xe*Math.PI),Xe=>.744-.003*Math.sin(Xe*Math.PI),.0035,.004,le,2);i.add(de);let ke=rt(ne,1.006,.9,()=>.72,()=>.74,.0065,.0045,ne===1?Tt:ht,3);i.add(ke)}let rn=document.createElement("canvas");rn.width=512,rn.height=512;let Gt=rn.getContext("2d");Gt.clearRect(0,0,512,512),Gt.save();for(let ne=0;ne<64;ne++){let de=ne/63,ke=(1-de)*512,Xe=36+Math.pow(de,.85)*198,ot=Math.pow(1-de,1.55)*Math.min(1,de*7.5),ut=Gt.createLinearGradient(256-Xe,ke,256+Xe,ke),Mt=.42*ot,Rt=.16*ot;ut.addColorStop(0,"rgba(185, 215, 255, 0)"),ut.addColorStop(.24,`rgba(210, 232, 255, ${Rt.toFixed(4)})`),ut.addColorStop(.5,`rgba(244, 250, 255, ${Mt.toFixed(4)})`),ut.addColorStop(.76,`rgba(210, 232, 255, ${Rt.toFixed(4)})`),ut.addColorStop(1,"rgba(185, 215, 255, 0)"),Gt.fillStyle=ut,Gt.fillRect(256-Xe,ke-5,Xe*2,10)}Gt.restore();let on=new en(rn);on.colorSpace=Ft,on.anisotropy=Math.max(1,s),on.needsUpdate=!0;let Mn=new cn({map:on,transparent:!0,opacity:.24,depthWrite:!1,blending:An,side:xt}),gn=new Pt;for(let ne of[1,-1]){let de=new X(new Tn(2.65,7.6),Mn);de.rotation.set(-Math.PI/2,0,Math.PI),de.position.set(ne*.62,.018,5.4),de.renderOrder=1,gn.add(de)}i.add(gn);let yt=document.createElement("canvas");yt.width=512,yt.height=512;let Lt=yt.getContext("2d");Lt.clearRect(0,0,512,512),Lt.globalCompositeOperation="lighter";for(let ne of[168,344]){let de=Lt.createRadialGradient(ne,88,12,ne,175,195);de.addColorStop(0,"rgba(255, 42, 18, 0.72)"),de.addColorStop(.32,"rgba(220, 22, 10, 0.30)"),de.addColorStop(.7,"rgba(140, 10, 4, 0.07)"),de.addColorStop(1,"rgba(0, 0, 0, 0)"),Lt.fillStyle=de,Lt.fillRect(0,0,512,512)}Lt.globalCompositeOperation="source-over";let zt=new en(yt);zt.colorSpace=Ft,zt.needsUpdate=!0;let Ht=new cn({map:zt,transparent:!0,opacity:.22,depthWrite:!1,blending:An,side:xt}),St=new X(new Tn(3.4,3.8),Ht);St.rotation.set(-Math.PI/2,0,Math.PI),St.position.set(0,.019,-3.55),St.renderOrder=1,i.add(St),$e.push(We,Tt,ht,Mn,Ht,z,Ge);let Wt=Df[0],qi=Ff(i,Wt.primaryHex,Wt.secondaryHex,s),mr=Vf(i,Wt.primaryHex,Wt.secondaryHex),ps={body:y,glass:b,paint:W,chrome:le,brushedSilver:we,trim:ze,interior:Se,seatAccent:Ye,ambientLed:z},Eh=Ec("linksvoor",1,Fi,rs,!0,ps,Wt.primaryHex,Wt.secondaryHex),_h=Ec("rechtsvoor",-1,Fi,rs,!0,ps,Wt.primaryHex,Wt.secondaryHex),yh=Ec("linksachter",1,os,Bi,!1,ps,Wt.primaryHex,Wt.secondaryHex),Mh=Ec("rechtsachter",-1,os,Bi,!1,ps,Wt.primaryHex,Wt.secondaryHex),Sh=d_(W,Se,Wt.primaryHex,Wt.secondaryHex),Rc=f_({tailgateOuter:S,tailgateGlass:x,innerTaillight:O,chrome:Re,trim:ze,plateFace:At,interior:Se},Wt.primaryHex,Wt.secondaryHex);Rc.pivot.add(Qe),i.add(Eh.pivot,_h.pivot,yh.pivot,Mh.pivot,Sh.pivot,Rc.pivot);let bh=Nf(),Th=new cn({map:bh,transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),oo=new X(new Tn(3.35,5.85),Th);oo.rotation.x=-Math.PI/2,oo.position.y=.01,oo.renderOrder=1,i.add(oo);let wc={achterbak:Rc,motorkap:Sh,linksvoor:Eh,rechtsvoor:_h,linksachter:yh,rechtsachter:Mh},Rh=-1;return{root:n,turntable:i,parts:wc,seatbelts:qi,signals:mr,contactShadow:oo,setCabinReveal(ne){let de=J.clamp(ne,0,1);if(!(Math.abs(de-Rh)<.001)){if(Rh=de,de<=.01)_.transparent=!1,_.opacity=1,_.depthWrite=!0,Ce.visible=!0,Ce.castShadow=!0,Le.transparent=!1,Le.opacity=1,Le.depthWrite=!0,ds.headlinerMesh.visible=!0,Ae.visible=!1,ue.opacity=0;else{let ke=J.lerp(1,.04,Math.pow(de,.7));_.transparent=!0,_.opacity=ke,_.depthWrite=!1,Ce.visible=ke>.055,Ce.castShadow=!1;let Xe=Math.max(0,1-de*1.45);Le.transparent=!0,Le.opacity=Xe,Le.depthWrite=!1,ds.headlinerMesh.visible=Xe>.02,Ae.visible=!0,ue.opacity=de*.42}b.opacity=J.lerp(.33,.11,de)}},setVehicleLights(ne){var Dt;let de=J.clamp(ne.headlights,0,1.5),ke=J.clamp(ne.taillights,0,1),Xe=J.clamp(ne.brakeLights,0,1),ot=J.clamp((Dt=ne.interiorLeds)!=null?Dt:.85,0,1),ut=J.clamp(ne.turnLeft,0,1),Mt=J.clamp(ne.turnRight,0,1),Rt=J.clamp(de/.32,0,1),bt=J.clamp((de-.34)/.5,0,1.15),$t=J.clamp((de-.92)/.48,0,1.15);re.uDrl.value=Rt,re.uLowBeam.value=bt,re.uHighBeam.value=$t,re.uTurn.value=ut,Z.uDrl.value=Rt,Z.uLowBeam.value=bt,Z.uHighBeam.value=$t,Z.uTurn.value=Mt;let Kt=bt*.72+$t*.48+Rt*.08;Mn.opacity=de>.04?Math.min(.38,Kt*.32):0;let Nt=.68+bt*.34+$t*.42;gn.scale.set(1,1,Nt),gn.visible=Mn.opacity>.01,A.uTail.value=ke,A.uBrake.value=Xe,A.uTurn.value=ut,I.uTail.value=ke,I.uBrake.value=Xe,I.uTurn.value=Mt,L.uTail.value=ke,L.uBrake.value=Xe,L.uTurn.value=0,Tt.emissiveIntensity=ut*3.1,ht.emissiveIntensity=Mt*3.1,Qe.visible=Xe>.04,We.opacity=Math.min(.96,Xe*.96),Ht.opacity=Math.min(.46,ke*.12+Xe*.36),St.visible=Ht.opacity>.012,z.opacity=ot*.96,z.color.setRGB(.28+ot*.72,.04+ot*.14,.015+ot*.065),Ge.opacity=ot*.76,B.emissiveIntensity=.12+ot*.85},setWheelMotion(ne,de){for(let ke=0;ke<j.length;ke++)j[ke].rotation.x=ne;for(let ke=0;ke<Fe.length;ke++)Fe[ke].rotation.y=de;ds.steeringWheel.rotation.z=de*2.2},updateGlowColors(ne,de){Object.values(wc).forEach(ke=>{ke.glow.setColors(ne,de)}),qi.setColors(ne,de),mr.setColors(ne,de)},updatePlateText(ne){let de=sh(ne,s);At.map=de,At.needsUpdate=!0,ye.dispose(),ye=de},updateCarColor(ne){W.color.set(ne);let de=oh(s,ne);for(let Xe of[y,_])Xe.map=de.colorMap,Xe.roughnessMap=de.roughnessMap,Xe.metalnessMap=de.metalnessMap,Xe.alphaMap=de.opaqueAlphaMap,Xe.needsUpdate=!0;b.alphaMap=de.glassAlphaMap,b.needsUpdate=!0,r.dispose(),r=de;let ke=Wf(s,ne);S.map=ke.colorMap,S.roughnessMap=ke.roughnessMap,S.metalnessMap=ke.metalnessMap,S.alphaMap=ke.opaqueAlphaMap,S.needsUpdate=!0,x.alphaMap=ke.glassAlphaMap,x.needsUpdate=!0,o.dispose(),o=ke},materials:{plateFace:At},dispose(){n.traverse(ne=>{ne.isMesh&&ne.geometry.dispose()}),$e.forEach(ne=>ne.dispose()),Th.dispose(),bh.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),c.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose(),g.dispose(),v.dispose(),p.dispose(),m.dispose(),E.dispose(),on.dispose(),zt.dispose(),De.dispose(),ye.dispose(),qi.dispose(),mr.dispose(),Object.values(wc).forEach(ne=>{ne.glow.dispose()})}}}var v_=`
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
`;function M_(s){let e=new Pt;e.name="AstraTurningTrajectory",e.visible=!1;let t=Fn-yn,n=.855,i=36,r=4.65,o=(S,x,M,C)=>{let T=(S+1)*2,A=new Float32Array(T*3),I=x?new Float32Array(T*3):null,O=[];for(let re=0;re<S;re++){let Z=re*2,Q=Z+1,V=Z+2,ge=Z+3;O.push(Z,V,ge,Z,ge,Q)}let L=new ct,F=new at(A,3);if(F.setUsage(aa),L.setAttribute("position",F),I){let re=new at(I,3);L.setAttribute("color",re)}L.setIndex(O);let q=new cn({color:x?16777215:s.clone(),vertexColors:x,transparent:!0,opacity:M,depthWrite:!1,blending:An,side:xt}),G=new X(L,q);return G.frustumCulled=!1,G.renderOrder=C,e.add(G),{geo:L,mat:q,mesh:G,posAttr:F,positions:A,colors:I}},a=o(i,!0,.92,6),l=o(i,!0,.92,6),c=o(i,!0,.18,5),u=o(10,!1,.92,7),d=o(10,!1,.86,7),h=o(10,!1,.78,7),f=s.clone(),g=new Ue("#FF8C00"),v=new Ue("#10E868"),p=new Ue,m=()=>{for(let S of[a,l,c]){let x=S.colors;for(let M=0;M<=i;M++){let C=M/i;C<.3?p.copy(f).lerp(g,J.smoothstep(C,.16,.3)):C<.62?p.copy(g).lerp(v,J.smoothstep(C,.45,.62)):p.copy(v);let T=1-J.smoothstep(C,.78,1),A=S===c?T*.75:T,I=M*2*3,O=(M*2+1)*3;x[I]=p.r*A,x[I+1]=p.g*A,x[I+2]=p.b*A,x[O]=p.r*A,x[O+1]=p.g*A,x[O+2]=p.b*A}S.geo.getAttribute("color").needsUpdate=!0}u.mat.color.copy(f),d.mat.color.copy(g),h.mat.color.copy(v)};m();let E=(S,x,M,C,T)=>{let A=M===-1?Jt-.1:On+.1,I=yn;if(Math.abs(C)<.0025){T.x=x,T.z=A+M*S;return}let O=1/C,L=M*(S/O),F=A-I,q=x-O,G=Math.cos(L),re=Math.sin(L);T.x=O+q*G+F*re,T.z=I-q*re+F*G},y={x:0,z:0},_={x:0,z:0},b=(S,x,M,C,T)=>{for(let O=0;O<=10;O++){let L=O/10,F=J.lerp(-n,n,L);E(x-T,F,M,C,y),E(x+T,F,M,C,_);let q=O*2*3,G=(O*2+1)*3;S.positions[q]=y.x,S.positions[q+1]=.044,S.positions[q+2]=y.z,S.positions[G]=_.x,S.positions[G+1]=.044,S.positions[G+2]=_.z}S.posAttr.needsUpdate=!0};return{group:e,setAccentColor(S){f.copy(S),m()},update(S,x,M){if(e.visible=S>.01,!e.visible)return;let C=J.clamp(M,-.58,.58),T=Math.tan(C)/t,A=.046,I=.042,O=.036;for(let L=0;L<=i;L++){let F=L/i*r,q=L*2*3,G=(L*2+1)*3;E(F,n-A,x,T,y),E(F,n+A,x,T,_),a.positions[q]=y.x,a.positions[q+1]=I,a.positions[q+2]=y.z,a.positions[G]=_.x,a.positions[G+1]=I,a.positions[G+2]=_.z,E(F,-n-A,x,T,y),E(F,-n+A,x,T,_),l.positions[q]=y.x,l.positions[q+1]=I,l.positions[q+2]=y.z,l.positions[G]=_.x,l.positions[G+1]=I,l.positions[G+2]=_.z,E(F,-n+.04,x,T,y),E(F,n-.04,x,T,_),c.positions[q]=y.x,c.positions[q+1]=O,c.positions[q+2]=y.z,c.positions[G]=_.x,c.positions[G+1]=O,c.positions[G+2]=_.z}a.posAttr.needsUpdate=!0,l.posAttr.needsUpdate=!0,c.posAttr.needsUpdate=!0,b(u,.85,x,T,.032),b(d,1.95,x,T,.028),b(h,3.25,x,T,.025),a.mat.opacity=.92*S,l.mat.opacity=.92*S,c.mat.opacity=.16*S,u.mat.opacity=.9*S,d.mat.opacity=.82*S,h.mat.opacity=.72*S},dispose(){for(let S of[a,l,c,u,d,h])S.geo.dispose(),S.mat.dispose()}}}function sp(s,e="#FF2B14"){let t=new Pt;t.name="AstraHeadunitStage",s.add(t);let n=new Ue(e),i=new Tn(7.8,7.8),r=new Zt({uniforms:{uVisibility:{value:1},uEnergy:{value:1},uPulseRing:{value:0},uMusicBeat:{value:0},uMusicEnergy:{value:0},uTime:{value:0},uAccent:{value:n.clone()},uArrowMix:{value:1}},vertexShader:v_,fragmentShader:E_,transparent:!0,depthWrite:!1,blending:An,side:xt}),o=new X(i,r);o.rotation.x=-Math.PI/2,o.position.set(0,.012,.45),o.renderOrder=2,t.add(o);let a=new Tn(46,290,1,1),l=new Zt({uniforms:{uRoadVis:{value:0},uParkingVis:{value:0},uScroll:{value:0},uTime:{value:0},uStopVis:{value:0},uStopGreen:{value:0},uEmergency:{value:0},uEmergencyPhase:{value:0},uFxOnly:{value:0},uCarX:{value:0},uMusicEnergy:{value:0},uMusicBeat:{value:0},uMusicPhase:{value:0},uAccent:{value:n.clone()}},vertexShader:__,fragmentShader:y_,transparent:!0,depthWrite:!1,blending:wn,side:xt}),c=new X(a,l);c.rotation.x=-Math.PI/2,c.position.set(0,.004,88),c.renderOrder=0,t.add(c);let u=24,d=u*2,h=8.5,f=u*h,g=new wt(.11,3.6,.11),v=new kt({color:723984,roughness:.52,metalness:.58,transparent:!0,opacity:0}),p=new Ss(g,v,d);p.frustumCulled=!1,t.add(p);let m=new wt(.32,.068,.18),E=new cn({color:16777215,transparent:!0,opacity:0}),y=new Ss(m,E,d);y.frustumCulled=!1;for(let V=0;V<d;V++)y.setColorAt(V,n);y.instanceColor&&(y.instanceColor.needsUpdate=!0),t.add(y);let _=new Pt;_.position.set(0,0,8.8),_.visible=!1,t.add(_);let b=new kt({color:855828,roughness:.45,metalness:.72,transparent:!0,opacity:0}),S=new wt(.16,4.5,.16),x=new wt(11.4,.16,.22),M=new X(S,b);M.position.set(5.6,2.25,0);let C=new X(S,b);C.position.set(-5.6,2.25,0);let T=new X(x,b);T.position.set(0,4.45,0),_.add(M,C,T);let A=new cn({color:n.clone(),transparent:!0,opacity:0}),I=new Yt(.14,.14,.08,24),O=new X(I,A);O.rotation.x=Math.PI/2,O.position.set(0,4.18,-.14),_.add(O);let L=M_(n);t.add(L.group);let F=new mn,q=new Ue("#FF2B14"),G=new Ue("#10E868"),re=new Ue("#FFFFFF"),Z=new Ue,Q=!1;return{group:t,setOnMap(V){Q=V,l.uniforms.uFxOnly.value=V?1:0,l.blending=V?An:wn,l.needsUpdate=!0,V?(o.visible=!1,c.visible=!1,p.visible=!1,y.visible=!1):c.visible=!0},setAccentColor(V){n.set(V||"#FF2B14"),q.copy(n),r.uniforms.uAccent.value.copy(n),l.uniforms.uAccent.value.copy(n),L.setAccentColor(n)},update(V){var le;o.visible=!Q&&V.arrowVisibility>.005,o.position.x=V.carLateralX,r.uniforms.uVisibility.value=V.arrowVisibility,r.uniforms.uEnergy.value=V.arrowEnergy,r.uniforms.uPulseRing.value=V.pulseRingProgress,r.uniforms.uMusicBeat.value=V.musicBeat,r.uniforms.uMusicEnergy.value=V.musicEnergy,r.uniforms.uTime.value=V.timeSec;let ge=V.roadVisibility;l.uniforms.uRoadVis.value=ge,l.uniforms.uParkingVis.value=(le=V.parkingVisibility)!=null?le:0,l.uniforms.uScroll.value=V.scrollMeters,l.uniforms.uTime.value=V.timeSec,l.uniforms.uStopVis.value=V.stoplightVisibility,l.uniforms.uStopGreen.value=V.stoplightIsGreen,l.uniforms.uEmergency.value=V.emergencyIntensity,l.uniforms.uEmergencyPhase.value=V.emergencyPhase,Q&&(c.visible=ge>.01&&(V.emergencyIntensity>.01||V.stoplightVisibility>.01)),l.uniforms.uCarX.value=V.carLateralX,l.uniforms.uMusicEnergy.value=V.musicEnergy,l.uniforms.uMusicBeat.value=V.musicBeat,l.uniforms.uMusicPhase.value=V.musicPhase;let ce=!Q&&ge>.02;if(p.visible=ce,y.visible=ce,ce){v.opacity=ge*.88,E.opacity=Math.min(1,ge*(.85+.15*V.musicEnergy));let Re=(V.scrollMeters%h+h)%h,we=0;for(let Ee=0;Ee<u;Ee++){let ze=Ee*h-Re-22,pt=1-J.smoothstep(ze,74,f-20),Se=Math.max(.01,pt),Le=.5+.5*Math.sin(V.musicPhase*3.8-ze*.11),Ye=J.smoothstep(Le,.12,.9),Y=1+V.musicEnergy*Ye*(.58+.42*V.musicBeat)*.32;for(let B of[1,-1]){let z=B*6.05;F.position.set(z,1.8*Se,ze),F.scale.set(1,Se,1),F.rotation.set(0,0,0),F.updateMatrix(),p.setMatrixAt(we,F.matrix),F.position.set(z-B*.12,3.56*Se,ze),F.scale.set(Y,Se*Y,1),F.updateMatrix(),y.setMatrixAt(we,F.matrix);let te=B===1?0:.14,_e=.5+.5*Math.sin(V.musicPhase*3.8-ze*.11+te),me=V.musicEnergy*J.smoothstep(_e,.12,.9)*(.62+.38*V.musicBeat);Z.copy(n).lerp(re,me),y.setColorAt(we,Z),we++}}p.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}let W=V.stoplightVisibility>.02;_.visible=W,W&&(b.opacity=V.stoplightVisibility*.94,A.opacity=V.stoplightVisibility*.98,A.color.copy(q).lerp(G,V.stoplightIsGreen)),L.group.position.x=V.carLateralX,L.update(V.trajectoryVisibility,V.trajectoryDir,V.steerRad)},dispose(){i.dispose(),r.dispose(),a.dispose(),l.dispose(),g.dispose(),v.dispose(),m.dispose(),E.dispose(),S.dispose(),x.dispose(),b.dispose(),I.dispose(),A.dispose(),L.dispose()}}}var S_=Fn-yn,Ds=Jt-.15,Hs=.9,b_=.62,T_=1.16,R_=1.98,w_=3.75,A_=3.75,zn=72,rp=new Ue("#FF3846"),op=new Ue("#FF9F1C"),ap=new Ue("#2EE070"),C_=new Ue("#B392FF"),lp=new Ue("#FFE042"),P_=new Ue("#090C12"),I_=.016,jr=.022,Qr=.026,L_=.03,H_=.034,ph=.04,mh=.045,D_=`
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
`;function cp(s,e,t,n,i,r,o,a=0,l=0){let c=t-s,u=n-e,d=Math.hypot(c,u)||1,h=c/d,f=u/d,g=-f,v=h,p=s-h*a,m=e-f*a,E=t+h*l,y=n+f*l,_=new Float32Array([p-g*i,o,m-v*i,p+g*i,o,m+v*i,E-g*r,o,y-v*r,E+g*r,o,y+v*r]),b=new Uint16Array([0,2,3,0,3,1]),S=new ct;return S.setAttribute("position",new at(_,3)),S.setIndex(new at(b,1)),S.computeVertexNormals(),S}function ga(s,e,t){let n=(s+1)*2,i=new Float32Array(n*3),r=new Float32Array(n*2),o=new Uint16Array(s*6);for(let u=0;u<=s;u++){let d=u/s;r[u*4+0]=0,r[u*4+1]=d,r[u*4+2]=1,r[u*4+3]=d}for(let u=0;u<s;u++){let d=u*2,h=d+1,f=d+2,g=d+3;o[u*6+0]=d,o[u*6+1]=f,o[u*6+2]=g,o[u*6+3]=d,o[u*6+4]=g,o[u*6+5]=h}let a=new ct,l=new at(i,3);l.setUsage(aa),a.setAttribute("position",l),a.setAttribute("uv",new at(r,2)),a.setIndex(new at(o,1));let c=new X(a,e);return c.frustumCulled=!1,c.renderOrder=t,{geometry:a,positions:i,uvs:r,mesh:c}}function up(s,e,t,n){let i=Math.abs(e);if(i<.0015){n[0]=s,n[1]=Ds-t;return}let r=Math.sign(e),o=Math.max(Hs+.85,S_*1.1/Math.tan(i)),a=-r*o,l=s-a,c=Math.abs(l),u=l>=0?1:-1,d=t/c;n[0]=a+u*c*Math.cos(d),n[1]=Ds-c*Math.sin(d)}var eo=new Float32Array(zn+1),to=new Float32Array(zn+1),no=new Float32Array(zn+1),io=new Float32Array(zn+1),so=[0,0];function yc(s,e,t,n,i,r){let o=e.length-1,a=s.positions;for(let l=0;l<=o;l++){let c=Math.max(0,l-1),u=Math.min(o,l+1),d=e[u]-e[c],h=t[u]-t[c],f=Math.hypot(d,h)||1;d/=f,h/=f;let g=-h,v=d,p=l/o,m=J.lerp(n,i,p),E=e[l],y=t[l],_=l*6;a[_+0]=E-g*m,a[_+1]=r,a[_+2]=y-v*m,a[_+3]=E+g*m,a[_+4]=r,a[_+5]=y+v*m}s.geometry.attributes.position.needsUpdate=!0}function U_(s,e,t,n,i,r){let o=e.length-1,a=s.positions;for(let l=0;l<=o;l++){let c=l*6;a[c+0]=e[l],a[c+1]=r,a[c+2]=t[l],a[c+3]=n[l],a[c+4]=r,a[c+5]=i[l]}s.geometry.attributes.position.needsUpdate=!0}function hp(s){let e=new Pt;e.name="AstraRearCamTrajectorySystem",s.add(e);let t=[],n=[],i=(Se,Le=1)=>{let Ye=new cn({color:Se.clone(),transparent:Le<1,opacity:Le,depthWrite:!1,fog:!1,side:xt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return n.push(Ye),Ye},r=i(P_,.96),o=i(rp,.98),a=i(op,.98),l=i(ap,.98),c=i(C_,.98),u=i(lp,1),d=new Ho(1,20);d.rotateX(-Math.PI/2),t.push(d);let h=new Pt;e.add(h);let f=(Se,Le,Ye,ee,Y,B,z,te,_e,me,De,Ge,Ve,N=!1)=>{let st=cp(Le,Ye,ee,Y,te,_e,me,N?0:te-B+.006,N?0:_e-z+.006),Ke=cp(Le,Ye,ee,Y,B,z,De,N?0:.003,N?0:.003);t.push(st,Ke);let mt=new X(st,r);mt.renderOrder=Ve;let ye=new X(Ke,Ge);if(ye.renderOrder=Ve+1,Se.add(mt,ye),N)for(let[At,$e,tt,H]of[[Le,Ye,B,te],[ee,Y,z,_e]]){let R=new X(d,r);R.position.set(At,me,$e),R.scale.set(H,1,H),R.renderOrder=Ve;let K=new X(d,Ge);K.position.set(At,De,$e),K.scale.set(tt,1,tt),K.renderOrder=Ve+1,Se.add(R,K)}},g=Ds,v=Ds-b_,p=Ds-R_,m=Ds-w_,E=.015,y=.028,_=.021,b=.036,S=.03,x=.05,M=.042,C=.068,T=.44,A=.4,I=.34;for(let Se of[1,-1]){let Le=Se*Hs,Ye=Se*(Hs-T),ee=Se*(Hs-A),Y=Se*(Hs-I);f(h,Le,g,Le,v,E,_,y,b,jr,Qr,o,2,!0),f(h,Le,v,Ye,v,_,_,b,b,jr,Qr,o,2,!0),f(h,Le,v,Le,p,_,S,b,x,jr,Qr,a,2,!0),f(h,Le,p,ee,p,S,S,x,x,jr,Qr,a,2,!0),f(h,Le,p,Le,m,S,M,x,C,jr,Qr,l,2,!0),f(h,Le,m,Y,m,M,M,C,C,jr,Qr,l,2,!0)}let O=new Pt;e.add(O);let L=Ds-T_,F=7,q=Hs*2-.06,G=q/F,re=G*.6;for(let Se=0;Se<F;Se++){let Le=-q*.5+G*(Se+.5);f(O,Le-re*.5,L,Le+re*.5,L,.025,.025,.043,.043,L_,H_,c,5,!0)}let Z=ga(zn,r,8),Q=ga(zn,r,8),V=ga(zn,u,9),ge=ga(zn,u,9);t.push(Z.geometry,Q.geometry,V.geometry,ge.geometry),e.add(Z.mesh,Q.mesh,V.mesh,ge.mesh);let ce=()=>{let Se=new X(d,r);Se.renderOrder=8;let Le=new X(d,u);return Le.renderOrder=9,e.add(Se,Le),{out:Se,core:Le}},W={leftStart:ce(),leftEnd:ce(),rightStart:ce(),rightEnd:ce()},le=new Zt({uniforms:{uOpacity:{value:0},uPhase:{value:0},uColorNear:{value:rp.clone()},uColorMid:{value:op.clone()},uColorFar:{value:ap.clone()},uColorYellow:{value:lp.clone()}},vertexShader:D_,fragmentShader:N_,transparent:!0,depthWrite:!1,blending:wn,side:xt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});n.push(le);let Re=ga(zn,le,1);t.push(Re.geometry),e.add(Re.mesh);let we=new Ks("#FFE27A",0,5.5,1.8);we.position.set(0,.55,Ds-1.45),e.add(we);let Ee=Number.NaN,ze=(Se,Le,Ye,ee,Y)=>{Se.out.position.set(Le,ph,Ye),Se.out.scale.set(Y,1,Y),Se.core.position.set(Le,mh,Ye),Se.core.scale.set(ee,1,ee)},pt=Se=>{let Le=J.degToRad(Se);for(let z=0;z<=zn;z++){let _e=z/zn*A_;up(Hs,Le,_e,so),eo[z]=so[0],to[z]=so[1],up(-Hs,Le,_e,so),no[z]=so[0],io[z]=so[1]}let Ye=.024,ee=.062,Y=.038,B=.092;yc(Z,eo,to,Y,B,ph),yc(Q,no,io,Y,B,ph),yc(V,eo,to,Ye,ee,mh),yc(ge,no,io,Ye,ee,mh),ze(W.leftStart,eo[0],to[0],Ye,Y),ze(W.leftEnd,eo[zn],to[zn],ee,B),ze(W.rightStart,no[0],io[0],Ye,Y),ze(W.rightEnd,no[zn],io[zn],ee,B),U_(Re,eo,to,no,io,I_)};return pt(0),{group:e,setVisible(Se){e.visible=Se,Se||(we.intensity=0)},update({steeringDeg:Se,mirrorHorizontal:Le,showStaticGuides:Ye,showBootLine:ee,style:Y,phase:B}){h.visible=Ye,O.visible=ee;let z=Le?-Se:Se;(Number.isNaN(Ee)||Math.abs(z-Ee)>.02)&&(Ee=z,pt(z));let te=Y==="studio-glow";Re.mesh.visible=te,le.uniforms.uOpacity.value=te?.82:0,le.uniforms.uPhase.value=B,we.intensity=e.visible&&te?1.85:0},dispose(){t.forEach(Se=>Se.dispose()),n.forEach(Se=>Se.dispose())}}}var O_={carColor:"#0d1016",floorColor:"#040507",bgColor:"#000000",glowPrimary:"#FF2B14",glowSecondary:"#FF907E",plate:"MAXIMUS",angle:"hero",showPills:!0},xa={idle:{pos:[-3.55,1.32,3.85],target:[-.04,.56,.25],fov:35,portraitScale:.92,portraitTargetYShift:-.24},nav_drive:{pos:[0,8.4,-15.6],target:[0,.55,15.2],fov:42,portraitScale:.55,portraitTargetYShift:0},stoplight:{pos:[1.05,1.48,-5.25],target:[0,1.05,3.4],fov:38,portraitScale:.78,portraitTargetYShift:-.16},emergency:{pos:[-1.85,2.65,-6.85],target:[.35,.55,4.6],fov:42,portraitScale:.76,portraitTargetYShift:-.14},shutdown:{pos:[-3.65,1.34,3.95],target:[-.04,.54,.22],fov:35,portraitScale:.92,portraitTargetYShift:-.24},interieur:{pos:[-1.88,1.44,.92],target:[.08,.48,.02],fov:40,portraitScale:.72,portraitTargetYShift:-.14},showcase:{pos:[4.95,1.85,4.95],target:[0,.68,0],fov:34}},dp={low:{pos:[5.05,1.48,4.75],target:[0,.72,0],fov:34,portraitScale:.94},mid:{pos:[4.55,2.55,4.45],target:[0,.65,0],fov:34,portraitScale:.92},high:{pos:[4.35,3.35,4.45],target:[0,.62,0],fov:34,portraitScale:.9},hero:{pos:[4.85,2.15,4.95],target:[0,.72,0],fov:34,portraitScale:.92}},fp={low:{pos:[3.65,4.35,5.05],target:[0,.3,.4],fov:34},mid:{pos:[4.55,5.75,4.35],target:[0,.25,.05],fov:34},high:{pos:[.08,9.2,2.2],target:[0,.18,0],fov:34},hero:{pos:[4.55,5.75,4.35],target:[0,.25,.05],fov:34}},pp=[{pos:[0,.78,-1.6],target:[0,-.52,-4.25],fov:66,lockOrigin:!0},{pos:[0,5.25,-12.6],target:[0,-.75,-4.35],fov:38},{pos:[0,16.4,-4.35],target:[0,0,-4.15],fov:44},{pos:[-5.35,3.85,-10.25],target:[-.2,-.45,-3.65],fov:38}],zi=["bestuurder","bijrijder","linksachter","middenachter","rechtsachter"],F_={bestuurder:[.35,.62,-.02],bijrijder:[-.35,.62,-.02],linksachter:[.385,.64,-.78],middenachter:[0,.64,-.78],rechtsachter:[-.385,.64,-.78]};function ro(s){if(s==="rood"||s==="oranje"||s==="groen"||s==="uit")return s;let e=Number(s);return e>=3?"rood":e===2?"oranje":e===1?"groen":"uit"}function mp(s){return s.left==="rood"||s.center==="rood"||s.right==="rood"?"rood":s.left==="oranje"||s.center==="oranje"||s.right==="oranje"?"oranje":s.left==="groen"||s.center==="groen"||s.right==="groen"?"groen":"uit"}function B_(s){let e=s*1.4%1;return e<.08?J.smoothstep(e/.08,0,1):e<.46?1:e<.56?1-J.smoothstep((e-.46)/.1,0,1):0}var Mc=new P,gp=2.85,k_=1.55;function gh(s,e,t,n,i){let r=J.clamp(n,.55,2.5),o=J.degToRad(t),l=Math.tan(o*.5)*r,c=l/Math.sqrt(1+l*l),u=Math.sin(o*.5),d=i*1.18/Math.max(.1,c),h=k_*1.15/Math.max(.1,u);Mc.copy(s).sub(e);let f=Math.max(.1,Mc.length()),g=Math.max(f,d,h);g>f&&(Mc.multiplyScalar(g/f),s.copy(e).add(Mc))}function Sc(s,e,t,n){return t.set(s.pos[0],s.pos[1],s.pos[2]),n.set(s.target[0],s.target[1],s.target[2]),s.lockOrigin||(e<.98&&s.portraitTargetYShift&&(n.y+=s.portraitTargetYShift*(1-e)*.5),gh(t,n,s.fov,e,gp)),s.fov}function G_(s){let e=new qr(s),t=new pc,n=e.fromScene(t,.04);return t.traverse(i=>{let r=i;r.isMesh&&(r.geometry.dispose(),r.material.dispose())}),e.dispose(),n.texture}var bc={day:{exposure:1.3,env:1},dusk:{exposure:1.14,env:.7},night:{exposure:1,env:.42}};function z_(s,e="night"){let t=new Zo(11189200,724242,.62);s.add(t);let n=new As(15988216,1.85);n.position.set(5.5,7.5,5.2),s.add(n);let i=new As(8693976,1.45);i.position.set(-5.8,4.2,-5.5),s.add(i);let r=new As(6583435,.58);r.position.set(-4.5,2.2,4.2),s.add(r);let o=new As(16722708,.42);o.position.set(0,1.8,-6.5),s.add(o);function a(l){l==="day"?(t.color.setHex(14412542),t.groundColor.setHex(3817290),t.intensity=1.3,n.color.setHex(16774370),n.intensity=2.9,i.color.setHex(12573694),i.intensity=1.2,r.color.setHex(11056326),r.intensity=1,o.intensity=.08):l==="dusk"?(t.color.setHex(12166896),t.groundColor.setHex(1710630),t.intensity=.7,n.color.setHex(16759178),n.intensity=1.9,i.color.setHex(8490232),i.intensity=1.35,r.color.setHex(5989496),r.intensity=.5,o.intensity=.4):(t.color.setHex(7307164),t.groundColor.setHex(329224),t.intensity=.3,n.color.setHex(13161215),n.intensity=.95,i.color.setHex(7312344),i.intensity=1.25,r.color.setHex(3818326),r.intensity=.25,o.intensity=.75)}return a(e),{hemi:t,key:n,rim:i,fill:r,accentRim:o,setAmbient:a}}var V_=`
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
`;function xp(s={}){var Fs,Bs,ks,ds,gi,Gs,fs,w,k,ie,$,j,Fe,je,Be;let e={...O_,...(Fs=s.initialPrefs)!=null?Fs:{}},t=(ks=(Bs=s.initialQuality)==null?void 0:Bs.qualityTier)!=null?ks:s.mobileOptimized===!1?"high":"balanced",n={dpr:(gi=(ds=s.initialQuality)==null?void 0:ds.dpr)!=null?gi:1,msaa:(fs=(Gs=s.initialQuality)==null?void 0:Gs.msaa)!=null?fs:!0,toneMappingExposure:(k=(w=s.initialQuality)==null?void 0:w.toneMappingExposure)!=null?k:1.24,motionBlurStrength:($=(ie=s.initialQuality)==null?void 0:ie.motionBlurStrength)!=null?$:0,qualityTier:t},i={speedKmh:0,steerDeg:0,gear:"P",ignition:!0,doors:{linksvoor:!1,rechtsvoor:!1,linksachter:!1,rechtsachter:!1,motorkap:!1,achterbak:!1},seats:{bestuurder:!1,bijrijder:!1,linksachter:!1,middenachter:!1,rechtsachter:!1},pdc:{front:{left:"uit",center:"uit",right:"uit"},rear:{left:"uit",center:"uit",right:"uit"},sidesActive:!1},headlightMode:"auto",brake:!1,turn:"off",interiorLeds:!0,musicBeat:0,musicEnergy:0,stoplightGreen:!1,ambientMode:(j=s.ambientMode)!=null?j:"night",rearCam:{viewIdx:1,showStaticGuides:!0,showBootLine:!0,transparent:!1,style:"studio-glow"}},r=new ys,o=new Ue(e.bgColor);r.background=o;let a=new Hn(34,430/470,.1,140),l=z_(r,i.ambientMode),c=(Fe=s.maxAnisotropy)!=null?Fe:2,u=ip(c,e.plate,e.carColor),d=u.root;d.materials={plateFace:u.materials.plateFace},u.updateGlowColors(e.glowPrimary,e.glowSecondary),u.contactShadow.visible=!0,u.contactShadow.scale.set(1.12,1.12,1);let h=hp(u.turntable);h.setVisible(!1);let f=sp(u.turntable,e.glowPrimary);f.group.visible=!1;let g=s.showMapMarker!==!1,v=new Wo(1.45,2.35,48),p=new Zt({uniforms:{uColor:{value:new Ue(e.glowPrimary)},uPulse:{value:0},uTime:{value:0}},vertexShader:V_,fragmentShader:W_,transparent:!0,depthWrite:!1,side:xt}),m=new X(v,p);m.name="AstraMapMarker",m.rotation.x=-Math.PI/2,m.position.y=.015,m.visible=!1,u.root.add(m);let E=new Map;u.root.traverse(D=>{var he,Pe,xe;let se=D;if(se.isMesh&&se.material){let Ze=Array.isArray(se.material)?se.material:[se.material];for(let nt of Ze){let We=nt;"clearcoat"in We&&!E.has(nt)&&E.set(nt,{clearcoat:(he=We.clearcoat)!=null?he:0,clearcoatRoughness:(Pe=We.clearcoatRoughness)!=null?Pe:.08,sheen:(xe=We.sheen)!=null?xe:0})}}});function y(D){E.forEach((se,he)=>{let Pe=he;D==="high"?(Pe.clearcoat=se.clearcoat,Pe.sheen=se.sheen):(Pe.clearcoat=0,Pe.sheen=0)})}y(n.qualityTier);let _=(je=u.turntable.getObjectByName("AstraCabinInterior"))!=null?je:null,b=[],S=Object.keys(u.parts);for(let D=0;D<S.length;D++)u.parts[S[D]].pivot.traverse(se=>{let he=se;he.isMesh&&he.material instanceof Zt&&(b.push(he),he.visible=!1)});let x=[],M=new Map;u.turntable.traverse(D=>{var Pe,xe,Ze,nt,We,Qe;let se=D;if(!se.isMesh||!se.material)return;let he=Array.isArray(se.material)?se.material:[se.material];for(let rt=0;rt<he.length;rt++){let ve=he[rt];if(ve instanceof nn&&((Pe=ve.transmission)!=null?Pe:0)===0){let Tt=M.get(ve);if(!Tt){let ht=E.get(ve),rn=(Ze=(xe=ht==null?void 0:ht.clearcoat)!=null?xe:ve.clearcoat)!=null?Ze:0,Gt=(We=(nt=ht==null?void 0:ht.clearcoatRoughness)!=null?nt:ve.clearcoatRoughness)!=null?We:.08,on=!!ve.transparent&&!!ve.alphaMap&&ve.opacity<.5;Tt=new kt({color:on?new Ue(1977406):ve.color,map:ve.map,alphaMap:ve.alphaMap,alphaTest:ve.alphaTest,normalMap:ve.normalMap,roughnessMap:ve.roughnessMap,metalnessMap:ve.metalnessMap,roughness:on?.03:J.lerp(ve.roughness,Gt,rn*.7),metalness:on?.42:ve.metalness,emissive:ve.emissive,emissiveIntensity:ve.emissiveIntensity,transparent:ve.transparent,opacity:on?.74:ve.opacity,side:ve.side,envMapIntensity:on?2.3:((Qe=ve.envMapIntensity)!=null?Qe:1)*(1+.5*rn),depthWrite:ve.depthWrite}),M.set(ve,Tt)}x.push({mesh:se,index:Array.isArray(se.material)?rt:-1,physical:ve,standard:Tt})}}});let C=(Be=s.lod)!=null?Be:"studio",T=s.lod==="mapScene"?"mapScene":"map";function A(D){C=D;let se=D==="map",he=D==="map";if(_&&(_.visible=!se),he&&M.forEach((Pe,xe)=>Pe.color.copy(xe.color)),se){for(let Pe=0;Pe<b.length;Pe++)b[Pe].visible=!1;u.contactShadow.visible=!1,m.visible=g}else{for(let Pe=0;Pe<b.length;Pe++)b[Pe].visible=!0;m.visible=!1}for(let Pe=0;Pe<x.length;Pe++){let xe=x[Pe],Ze=he?xe.standard:xe.physical;xe.index<0?xe.mesh.material=Ze:xe.mesh.material[xe.index]=Ze}}C!=="studio"&&A(C),r.add(u.root);let I="showcase",O=430/470,L=!1,F=Object.keys(u.parts),q=new Te,G=new P,re=new P,Z=new ci,Q=0,V=0,ge=0,ce=0,W=0,le=0,Re=0,we=0,Ee=0,ze=0,pt=0,Se=da(i.pdc.front),Le=da(i.pdc.rear),Ye=0,ee=new P(...xa.showcase.pos),Y=new P(...xa.showcase.target),B=xa.showcase.fov,z=new P,te=new P,_e=0,me=new P().copy(ee),De=new P().copy(Y),Ge=B,Ve=new P().copy(ee),N=new P,st=new P().copy(ee),Ke=new P().copy(Y),mt=new P,ye=new P().copy(Y),At=B,$e=0,tt=B,H=0,R=0,K=!1,Me=null,pe=!1,be=null,Ce=null,ae=null,ue=null,Ae=null,U=null,fe=!1,oe=null,Oe=!!s.envMap;s.envMap&&(r.environment=s.envMap);function Ne(D){Oe||(Oe=!0,oe=G_(D),r.environment=oe,r.environmentIntensity=bc[i.ambientMode].env)}function He(){if(Me){let D=Me;Me=null,D()}}function et(D,se,he){if(D==="gordels"||D==="belt"){let xe=0,Ze=1/0,nt=-1/0,We=1/0,Qe=-1/0,rt=0,ve=0,Tt=0;for(let gn=0;gn<zi.length;gn++){let yt=zi[gn];if(!i.seats[yt])continue;let[Lt,zt,Ht]=F_[yt];Ze=Math.min(Ze,Lt),nt=Math.max(nt,Lt),We=Math.min(We,Ht),Qe=Math.max(Qe,Ht),rt+=Lt,ve+=zt,Tt+=Ht,xe++}if(xe===0)return he.set(0,.68,0),se.set(4.8,1.95,5),gh(se,he,34,O,gp),34;let ht=rt/xe,rn=ve/xe,Gt=Tt/xe,on=Math.hypot((nt-Ze)*.95,(Qe-We)*1.05),Mn=Math.abs(ht)<.08?.42:Math.sign(ht)*.48;return he.set(ht*.75,rn-.04,Gt-.04),se.set(ht*.35+Mn,rn+1.38+on*.62,Gt+1.48+on*.85),gh(se,he,34,O,1.85),34}if(D==="deuren"||D==="door"){let xe=dp[e.angle]||dp.hero;return Sc(xe,O,se,he)}if(D==="signaal"||D==="pdc"){let xe=fp[e.angle]||fp.hero;return Sc(xe,O,se,he)}if(D==="rearcam"){let xe=J.clamp(i.rearCam.viewIdx,0,pp.length-1),Ze=pp[xe];return Sc(Ze,O,se,he)}let Pe=xa[D]||xa.showcase;return Sc(Pe,O,se,he)}function _t(D,se,he,Pe,xe,Ze=!1){if(xe||Pe<=10){K=!1,pe=!1,ee.copy(D),Y.copy(se),B=he,z.set(0,0,0),te.set(0,0,0),_e=0,it(),Ze&&(L=!0,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,He());return}let nt=Math.max(.05,Pe/1e3);Ve.copy(ee),Ke.copy(Y),At=B,N.copy(z).multiplyScalar(nt);let We=Ve.distanceTo(D)*1.5+1;N.length()>We&&N.setLength(We),mt.copy(te).multiplyScalar(nt),$e=J.clamp(_e*nt,-20,20),st.copy(D),ye.copy(se),tt=he,H=nt,R=0,K=!0,pe=Ze}function Ie(D,se){Ge=et(I,me,De),_t(me,De,Ge,D,se,!1)}function it(){a.aspect=O,Math.abs(a.fov-B)>.05?(a.fov=B,a.updateProjectionMatrix()):Math.abs(a.aspect-O)>.001&&a.updateProjectionMatrix(),a.position.copy(ee),a.lookAt(Y)}function vt(){let D=da(i.pdc.front);Se.green.copy(D.green),Se.orange.copy(D.orange),Se.red.copy(D.red);let se=da(i.pdc.rear);Le.green.copy(se.green),Le.orange.copy(se.orange),Le.red.copy(se.red),Ye=i.pdc.sidesActive?1:0}function qe(){let D=I==="rearcam"&&i.rearCam.transparent&&i.rearCam.viewIdx===0;for(let We of u.turntable.children)We===h.group||We===u.signals.group||We===u.seatbelts.group||We===f.group||We===u.contactShadow||(We.visible=!D);let se=I==="belt"||I==="gordels",he=I==="door"||I==="deuren"||I==="showcase",Pe=I==="pdc"||I==="signaal",xe=I==="rearcam",Ze=I==="idle"||I==="nav_drive"||I==="stoplight"||I==="emergency"||I==="shutdown"||I==="interieur";if(!he)for(let We=0;We<F.length;We++){let Qe=F[We];i.doors[Qe]=!1;let rt=u.parts[Qe];rt.currentProgress=0,rt.axis==="x"?rt.pivot.rotation.x=rt.closedAngle:rt.pivot.rotation.y=rt.closedAngle,rt.glow.setIntensity(0)}if(!se)for(let We=0;We<zi.length;We++){let Qe=zi[We];i.seats[Qe]=!1,u.seatbelts.seats[Qe].currentAlert=0,u.seatbelts.updateSeat(Qe,0,0,0)}h.setVisible(xe);let nt=mp(i.pdc.front)!=="uit"||mp(i.pdc.rear)!=="uit";u.signals.setVisible(Pe||xe&&(nt||!D)),f.group.visible=Ze&&!L,u.contactShadow.visible=!se&&!D,L&&(u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),pt=0,u.setCabinReveal(0))}function Ot(D){I==="rearcam"&&i.rearCam.transparent&&i.rearCam.viewIdx===0?(r.background=null,D.setClearColor(0,0)):(o.set(e.bgColor||"#000000"),r.background=o,D.setClearColor(o,1))}function sn(D,se){se&&Wi(se);let he=Math.min(.05,Math.max(5e-4,D/1e3));Q+=he;let Pe=Math.abs(i.speedKmh),xe=Pe>.05?(i.gear==="R"?-1:1)*(Pe/3.6):i.gear==="R"&&I==="rearcam"?-3:L?0:I==="emergency"?8.5:0;ce=J.damp(ce,xe,5.5,he),W+=ce*he,V+=ce*he/ii;let Ze=J.degToRad(J.clamp(i.steerDeg,-34,34));ge=J.damp(ge,Ze,8.5,he),u.setWheelMotion(V,ge);let nt=I==="shutdown"||!i.ignition,We=I==="stoplight",Qe=I==="emergency",rt=.42;i.headlightMode==="off"||nt?rt=0:i.headlightMode==="drl"?rt=.38:i.headlightMode==="low"?rt=.88:i.headlightMode==="high"?rt=1.45:(I==="nav_drive"||We||Qe)&&(rt=.92);let ve=J.clamp(i.musicBeat,0,1)*J.clamp(i.musicEnergy>0?i.musicEnergy:1,0,1);ze+=he*(1.2+ve*1.8);let Tt=nt?0:Math.min(1,(rt>.3?.82:.45)+ve*.35),ht=i.brake||We&&!i.stoplightGreen?1:0,rn=B_(Q),Gt=0,on=0;if(i.turn==="hazard"?(Gt=rn,on=rn):i.turn==="left"?Gt=rn:(i.turn==="right"||i.turn==="auto"&&Qe)&&(on=rn),u.setVehicleLights({headlights:rt,taillights:Tt,brakeLights:ht,turnLeft:Gt,turnRight:on,interiorLeds:i.interiorLeds&&!nt?Math.min(1,.88+ve*.25):nt&&i.interiorLeds?.08:0}),m.visible&&(p.uniforms.uPulse.value=ve,p.uniforms.uTime.value=Q),L){u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1;return}let Mn=ht>.5&&ce>.5?.025:0;u.turntable.rotation.x=J.damp(u.turntable.rotation.x,Mn,7,he);let gn=I==="door"||I==="deuren"||I==="showcase";if(gn){let Lt=I==="showcase"?14:12;u.turntable.rotation.y=(u.turntable.rotation.y+Math.PI*2/Lt*he)%(Math.PI*2),Ee+=3*he/Lt;for(let zt=0;zt<F.length;zt++){let Ht=F[zt],St=u.parts[Ht],Wt=i.doors[Ht]?1:0;St.currentProgress=J.damp(St.currentProgress,Wt,5.4,he);let qi=J.lerp(St.closedAngle,St.openAngle,St.currentProgress);St.axis==="x"?St.pivot.rotation.x=qi:St.pivot.rotation.y=qi;let mr=J.smoothstep(St.currentProgress,.04,.55);St.glow.setIntensity(mr),St.glow.setPhase(Ee);let ps=C!=="map"&&mr>.01;St.glow.coreMaterial.visible=ps,St.glow.haloMaterial.visible=ps,St.glow.panelAuraMaterial.visible=ps}}if(!gn&&I!=="pdc"&&I!=="signaal"){let Lt=u.turntable.rotation.y,zt=Math.atan2(Math.sin(-Lt),Math.cos(-Lt));u.turntable.rotation.y=Lt+zt*(1-Math.exp(-5.5*he))}let yt=0;if(I==="belt"||I==="gordels"){Re+=he*.9;let Lt=!1;for(let zt=0;zt<zi.length;zt++)if(i.seats[zi[zt]]){Lt=!0;break}yt=Lt?1:0;for(let zt=0;zt<zi.length;zt++){let Ht=zi[zt],St=u.seatbelts.seats[Ht],Wt=i.seats[Ht]?1:0;St.currentAlert=J.damp(St.currentAlert,Wt,5.5,he),u.seatbelts.updateSeat(Ht,St.currentAlert,Re,Lt?1:0)}}else I==="interieur"&&(yt=.85);pt=J.damp(pt,yt,6,he),u.setCabinReveal(pt),(I==="pdc"||I==="signaal"||I==="rearcam")&&((I==="pdc"||I==="signaal")&&(u.turntable.rotation.y=(u.turntable.rotation.y+Math.PI*2/14*he)%(Math.PI*2)),we+=1.2*he,ch(Se,i.pdc.front,9.5,he),ch(Le,i.pdc.rear,9.5,he),Ye=J.damp(Ye,i.pdc.sidesActive?1:0,9,he),u.signals.update(Se,Le,Ye,we),I==="rearcam"&&h.update({steeringDeg:J.radToDeg(ge),mirrorHorizontal:i.rearCam.viewIdx===0,showStaticGuides:i.rearCam.showStaticGuides,showBootLine:i.rearCam.showBootLine,style:i.rearCam.style,phase:we})),f.group.visible&&(Qe&&(le+=he),f.update({arrowVisibility:nt?.25:1,arrowEnergy:nt?.1:1,pulseRingProgress:0,roadVisibility:I==="nav_drive"||We||Qe?1:0,scrollMeters:W,stoplightVisibility:We?1:0,stoplightIsGreen:i.stoplightGreen?1:0,emergencyIntensity:Qe?1:0,emergencyPhase:le,carLateralX:Qe?-3.05:0,trajectoryVisibility:0,trajectoryDir:-1,steerRad:ge,musicEnergy:i.musicEnergy,musicBeat:i.musicBeat,musicPhase:ze,timeSec:Q}))}function $n(D){if(!L){if(K){R+=D;let se=Math.max(.05,H),he=J.clamp(R/se,0,1),Pe=he*he,xe=Pe*he,Ze=2*xe-3*Pe+1,nt=xe-2*Pe+he,We=-2*xe+3*Pe,Qe=6*Pe-6*he,rt=3*Pe-4*he+1,ve=-6*Pe+6*he,Tt=1/se;if(ee.set(Ze*Ve.x+nt*N.x+We*st.x,Ze*Ve.y+nt*N.y+We*st.y,Ze*Ve.z+nt*N.z+We*st.z),z.set((Qe*Ve.x+rt*N.x+ve*st.x)*Tt,(Qe*Ve.y+rt*N.y+ve*st.y)*Tt,(Qe*Ve.z+rt*N.z+ve*st.z)*Tt),Y.set(Ze*Ke.x+nt*mt.x+We*ye.x,Ze*Ke.y+nt*mt.y+We*ye.y,Ze*Ke.z+nt*mt.z+We*ye.z),te.set((Qe*Ke.x+rt*mt.x+ve*ye.x)*Tt,(Qe*Ke.y+rt*mt.y+ve*ye.y)*Tt,(Qe*Ke.z+rt*mt.z+ve*ye.z)*Tt),B=Ze*At+nt*$e+We*tt,_e=(Qe*At+rt*$e+ve*tt)*Tt,he>=1&&(K=!1,z.set(0,0,0),te.set(0,0,0),_e=0,pe)){pe=!1,L=!0,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,He();return}}else if(I==="belt"||I==="gordels"){Ge=et(I,me,De);let se=!1;for(let Pe=0;Pe<zi.length;Pe++)if(i.seats[zi[Pe]]){se=!0;break}let he=se?Math.sin(Re*.7)*.08:0;ee.x=J.damp(ee.x,me.x+he,6.2,D),ee.y=J.damp(ee.y,me.y,6.2,D),ee.z=J.damp(ee.z,me.z,6.2,D),Y.x=J.damp(Y.x,De.x,6.5,D),Y.y=J.damp(Y.y,De.y,6.5,D),Y.z=J.damp(Y.z,De.z,6.5,D)}it()}}function as(D,se){let he=Math.max(2,Math.floor(D*n.dpr)),Pe=Math.max(2,Math.floor(se*n.dpr));if(!(be&&be.width===he&&be.height===Pe)&&(be==null||be.dispose(),Ce==null||Ce.dispose(),be=new Dn(he,Pe,{minFilter:pn,magFilter:pn}),Ce=new Dn(he,Pe,{minFilter:pn,magFilter:pn}),fe=!1,!ae)){ae=new ys,ue=new $s(-1,1,1,-1,0,1),Ae=new Zt({uniforms:{uCurrentTex:{value:null},uPrevTex:{value:null},uBlend:{value:0}},vertexShader:X_,fragmentShader:q_,depthTest:!1,depthWrite:!1}),U=new Tn(2,2);let xe=new X(U,Ae);ae.add(xe)}}function ls(D){sn(D),$n(Math.min(.05,Math.max(5e-4,D/1e3)))}function pr(D,se,he,Pe){Ne(D);let xe=Math.min(.05,Math.max(5e-4,se/1e3));sn(se),$n(xe),Ot(D);let Ze=J.clamp(n.motionBlurStrength,0,1),nt=J.clamp(Math.abs(ce)/18,.2,1),We=Ze*nt*.72;if(We<=.01||I==="rearcam"&&i.rearCam.transparent){fe=!1,D.render(r,a);return}D.getSize(q);let Qe=he||q.x||430,rt=Pe||q.y||470;if(as(Qe,rt),!be||!Ce||!ae||!ue||!Ae){D.render(r,a);return}let ve=D.getRenderTarget();D.setRenderTarget(be),D.render(r,a),Ae.uniforms.uCurrentTex.value=be.texture,Ae.uniforms.uPrevTex.value=fe?Ce.texture:be.texture,Ae.uniforms.uBlend.value=fe?We:0,D.setRenderTarget(ve),D.render(ae,ue);let Tt=Ce;Ce=be,be=Tt,fe=!0}function Vi(D){i.doors.linksvoor=!!Number(D[0]),i.doors.rechtsvoor=!!Number(D[1]),i.doors.linksachter=!!Number(D[2]),i.doors.rechtsachter=!!Number(D[3]),i.doors.motorkap=!!Number(D[4]),i.doors.achterbak=!!Number(D[5])}function cs(D){i.seats.bestuurder=!!Number(D[0]),i.seats.bijrijder=!!Number(D[1]),i.seats.linksachter=!!Number(D[2]),i.seats.middenachter=!!Number(D[3]),i.seats.rechtsachter=!!Number(D[4])}function jn(D){i.pdc.front={left:ro(D[0]),center:ro(D[1]),right:ro(D[2])},i.pdc.rear={left:ro(D[3]),center:ro(D[4]),right:ro(D[5])},i.pdc.sidesActive=!!Number(D[6])}function us(D,se=!1){var Pe,xe,Ze,nt,We,Qe,rt,ve,Tt,ht;let he=Number((Pe=D[0])!=null?Pe:0);i.steerDeg=J.clamp(he/10,-34,34),se&&(ge=J.degToRad(i.steerDeg)),jn([(xe=D[1])!=null?xe:0,(Ze=D[2])!=null?Ze:0,(nt=D[3])!=null?nt:0,(We=D[4])!=null?We:0,(Qe=D[5])!=null?Qe:0,(rt=D[6])!=null?rt:0,(ve=D[7])!=null?ve:0]),i.rearCam.viewIdx=Number((Tt=D[8])!=null?Tt:1),i.rearCam.showStaticGuides=D[9]===void 0?!0:!!Number(D[9]),i.rearCam.showBootLine=D[10]===void 0?!0:!!Number(D[10]),i.rearCam.transparent=!!Number((ht=D[11])!=null?ht:0),i.rearCam.style=D[12]===0?"oem":"studio-glow"}function Wi(D){D.speedKmh!==void 0&&(i.speedKmh=D.speedKmh),D.steerDeg!==void 0&&(i.steerDeg=D.steerDeg),D.gear!==void 0&&(i.gear=D.gear),D.ignition!==void 0&&(i.ignition=D.ignition),D.doors&&Object.assign(i.doors,D.doors),D.seats&&Object.assign(i.seats,D.seats),D.pdc&&(D.pdc.front&&Object.assign(i.pdc.front,D.pdc.front),D.pdc.rear&&Object.assign(i.pdc.rear,D.pdc.rear),D.pdc.sidesActive!==void 0&&(i.pdc.sidesActive=D.pdc.sidesActive)),D.headlightMode!==void 0&&(i.headlightMode=D.headlightMode),D.brake!==void 0&&(i.brake=D.brake),D.turn!==void 0&&(i.turn=D.turn),D.interiorLeds!==void 0&&(i.interiorLeds=D.interiorLeds),D.musicBeat!==void 0&&(i.musicBeat=D.musicBeat),D.musicEnergy!==void 0&&(i.musicEnergy=D.musicEnergy),D.stoplightGreen!==void 0&&(i.stoplightGreen=D.stoplightGreen),D.ambientMode!==void 0&&D.ambientMode!==i.ambientMode&&(i.ambientMode=D.ambientMode,l.setAmbient(i.ambientMode)),D.rearCam&&Object.assign(i.rearCam,D.rearCam)}function Os(D,se,he){var nt,We;He();let Pe=I;I=D,se&&(se.state&&Wi(se.state),Array.isArray(se.doors)&&Vi(se.doors),Array.isArray(se.seats)&&cs(se.seats),Array.isArray(se.pdc)&&jn(se.pdc),Array.isArray(se.rearcam)&&us(se.rearcam,!0)),qe(),(I==="pdc"||I==="signaal"||I==="rearcam")&&vt();let xe=(nt=he==null?void 0:he.snapCamera)!=null?nt:!1,Ze=(We=he==null?void 0:he.durationMs)!=null?We:xe?0:1600;Ie(Ze,!!xe)}function Xi(D){Object.assign(e,D),u.updateCarColor(e.carColor),u.updateGlowColors(e.glowPrimary,e.glowSecondary),u.updatePlateText(e.plate),f.setAccentColor(e.glowPrimary),Ge=et(I,me,De),K||(ee.copy(me),Y.copy(De),B=Ge,it())}function hs(D){D.dpr!==void 0&&(n.dpr=J.clamp(D.dpr,.5,2)),D.msaa!==void 0&&(n.msaa=D.msaa),D.toneMappingExposure!==void 0&&(n.toneMappingExposure=J.clamp(D.toneMappingExposure,.6,2)),D.motionBlurStrength!==void 0&&(n.motionBlurStrength=J.clamp(D.motionBlurStrength,0,1),n.motionBlurStrength<=.01&&(fe=!1)),D.qualityTier!==void 0&&D.qualityTier!==n.qualityTier&&(n.qualityTier=D.qualityTier,y(n.qualityTier))}function pi(D,se,he){if(Array.isArray(D.position)?se.set(D.position[0],D.position[1],D.position[2]):se.copy(D.position),D.target){Array.isArray(D.target)?he.set(D.target[0],D.target[1],D.target[2]):he.copy(D.target);return}Array.isArray(D.quaternion)?Z.set(D.quaternion[0],D.quaternion[1],D.quaternion[2],D.quaternion[3]):Z.copy(D.quaternion),G.set(0,0,-4.5).applyQuaternion(Z),he.copy(se).add(G)}function mi(D){Ne(D);let se=h.group.visible,he=u.signals.group.visible,Pe=u.seatbelts.group.visible,xe=f.group.visible;h.setVisible(!0),u.signals.setVisible(!0),u.seatbelts.group.visible=!0,f.group.visible=!0,D.compile(r,a),h.setVisible(se),u.signals.setVisible(he),u.seatbelts.group.visible=Pe,f.group.visible=xe}return{rig:d,station:u,rearCam:h,headunitStage:f,mapMarker:m,studioScene:r,studioCamera:a,state:i,prefs:e,quality:n,update:sn,stepScene:ls,getCameraTarget:()=>Y,renderStudio:pr,mode:Os,getActiveMode:()=>I,setState:Wi,setStyle:Xi,setQuality:hs,setLod:A,setAmbientMode:D=>{i.ambientMode=D,l.setAmbient(D),r.environmentIntensity=bc[D].env},setMapMarkerVisible:D=>{g=D,m.visible=D&&C==="map"},setAspect:D=>{D>.1&&(O=D,Ge=et(I,me,De),K||(ee.copy(me),Y.copy(De),B=Ge),it())},setDoorsArray:Vi,setSeatsArray:cs,setPdcArray:jn,setRearCamArray:us,handoverCamera:(D,se)=>(He(),!se||(D!=null?D:0)<=0?(L=!0,K=!1,pe=!1,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,A(T),Promise.resolve()):(L=!1,pi(se,G,re),new Promise(he=>{Me=()=>{A(T),he()},_t(G,re,se.fov||B,D!=null?D:1600,!1,!0)}))),takeBackCamera:(D=1600,se)=>{He(),L=!1,A("studio"),se&&(pi(se,ee,Y),B=se.fov||B,z.set(0,0,0),te.set(0,0,0),_e=0,it()),Ie(D,D<=0)},applyClearState:Ot,warm:mi,compileStudio:mi,dispose:()=>{He(),M.forEach(D=>D.dispose()),v.dispose(),p.dispose(),be==null||be.dispose(),Ce==null||Ce.dispose(),Ae==null||Ae.dispose(),U==null||U.dispose(),oe==null||oe.dispose(),h.dispose(),f.dispose(),u.dispose()}}}var vp={linksvoor:"LV",rechtsvoor:"RV",linksachter:"LA",rechtsachter:"RA",motorkap:"KAP",achterbak:"KLEP"},Y_=["bestuurder","bijrijder","linksachter","middenachter","rechtsachter"],Z_={bestuurder:"LV",bijrijder:"RV",linksachter:"LA",middenachter:"MA",rechtsachter:"RA"};function Ep(s){return s.left==="rood"||s.center==="rood"||s.right==="rood"?"rood":s.left==="oranje"||s.center==="oranje"||s.right==="oranje"?"oranje":s.left==="groen"||s.center==="groen"||s.right==="groen"?"groen":"uit"}var lt=null,Cn=null,Kn=!0,fr=0,xh=0;function Tc(){var t,n;if(!lt)return;let e=lt.getActiveMode()==="rearcam"&&lt.state.rearCam.transparent&&lt.state.rearCam.viewIdx===0;(t=document.getElementById("backdrop"))==null||t.classList.toggle("transparent",e),(n=document.getElementById("stage-card"))==null||n.classList.toggle("transparent",e)}function Ns(){let s=document.getElementById("stage-pills");if(!s||!lt)return;let e=lt.getActiveMode(),t=e==="rearcam"&&lt.state.rearCam.transparent&&lt.state.rearCam.viewIdx===0,n=e==="showcase"||e==="idle"||e==="nav_drive"||e==="shutdown"||t||!lt.prefs.showPills;if(s.classList.toggle("hidden",n),!n){if(s.innerHTML="",e==="door"||e==="deuren")Object.keys(vp).forEach(i=>{let r=document.createElement("span");r.className=lt.state.doors[i]?"pill active":"pill",r.textContent=vp[i],s.appendChild(r)});else if(e==="belt"||e==="gordels")Y_.forEach(i=>{let r=document.createElement("span");r.className=lt.state.seats[i]?"pill active":"pill",r.textContent=Z_[i],s.appendChild(r)});else if(e==="pdc"||e==="signaal"||e==="rearcam"){let i=Ep(lt.state.pdc.front),r=Ep(lt.state.pdc.rear),o=lt.state.pdc.sidesActive&&(i!=="uit"||r!=="uit"),a=e==="rearcam"?[{label:`${Math.round(lt.state.steerDeg)}\xB0`,state:Math.abs(lt.state.steerDeg)>3?"warn":"uit"},{label:"ACHTER",state:r},{label:"VOOR",state:i}]:[{label:"VOOR",state:i},{label:"ACHTER",state:r},{label:"ZIJ",state:o?"on":"uit"}];for(let l of a){let c=document.createElement("span"),u="pill";l.state==="rood"||l.state==="on"?u+=" active":l.state==="oranje"||l.state==="warn"?u+=" warn":l.state==="groen"&&(u+=" ok"),c.className=u,c.textContent=l.label,s.appendChild(c)}}}}function Us(){Kn||fr!==0||(xh=performance.now(),fr=requestAnimationFrame(_p))}function J_(){fr!==0&&(cancelAnimationFrame(fr),fr=0)}function vh(s=16){!lt||!Cn||lt.renderStudio(Cn,s)}function _p(){if(fr=0,Kn||!lt||!Cn)return;let s=performance.now(),e=Math.min(33,Math.max(1,s-xh));xh=s,lt.renderStudio(Cn,e),fr=requestAnimationFrame(_p)}var fi=window;function K_(){var s,e;try{let t=(e=(s=fi.AstraStageBridge)==null?void 0:s.pullInitialState)==null?void 0:e.call(s);if(!t)return{};let n=JSON.parse(t),i={mode:n.mode,prefs:n.style,paused:n.paused};return Array.isArray(n.args)&&(n.mode==="door"||n.mode==="deuren"||n.mode==="showcase"?i.args={doors:n.args}:n.mode==="belt"||n.mode==="gordels"?i.args={seats:n.args}:n.mode==="pdc"||n.mode==="signaal"?i.args={pdc:n.args}:n.mode==="rearcam"&&(i.args={rearcam:n.args})),i}catch(t){return console.warn("[astra3d] bridge parse skipped",t),{}}}fi.__mode=(s,e,t)=>{lt&&(lt.mode(s,e,t),Tc(),Ns(),vh(),Kn||Us())};fi.__setState=s=>{lt&&(lt.setState(s),Ns(),Kn||Us())};fi.__setQuality=s=>{!lt||!Cn||(lt.setQuality(s),s.dpr!==void 0&&Cn.setPixelRatio(lt.quality.dpr),s.toneMappingExposure!==void 0&&(Cn.toneMappingExposure=lt.quality.toneMappingExposure))};fi.__setDoors=(s,e,t,n,i,r)=>{lt&&(lt.setDoorsArray([s,e,t,n,i,r]),Kn=!1,Ns(),Us())};fi.__setSeatbelts=(s,e,t,n,i)=>{lt&&(lt.setSeatsArray([s,e,t,n,i]),Kn=!1,Ns(),Us())};fi.__setPdc=(s,e,t,n,i,r,o)=>{lt&&(lt.setPdcArray([s,e,t,n,i,r,o]),Kn=!1,Ns(),Us())};fi.__setRearCam=(s,e,t,n,i,r,o,a,l,c,u,d,h)=>{if(!lt)return;let f=lt.state.rearCam.viewIdx,g=lt.state.rearCam.transparent;lt.setRearCamArray([s,e,t,n,i,r,o,a,l,c,u,d,h],!1),Kn=!1,g!==lt.state.rearCam.transparent&&(Tc(),lt.applyClearState(Cn)),f!==lt.state.rearCam.viewIdx&&lt.mode("rearcam",void 0,{snapCamera:!0,durationMs:0}),Ns(),Us()};fi.__setStyle=s=>{!lt||!Cn||(lt.setStyle(s),lt.applyClearState(Cn),Tc(),Ns(),vh())};fi.__playEnter=()=>{let s=document.getElementById("backdrop");s&&(s.classList.remove("open"),s.offsetWidth,requestAnimationFrame(()=>s.classList.add("open")))};fi.__setPaused=s=>{Kn=!!s;let e=document.getElementById("backdrop");Kn?(J_(),e&&e.classList.remove("open")):(e&&!e.classList.contains("open")&&e.classList.add("open"),vh(),Us())};function $_(){let s=document.getElementById("canvas-wrap");if(!s)return;let e=K_();typeof e.paused=="boolean"&&(Kn=e.paused);let t=new hc({antialias:!0,alpha:!0,powerPreference:"high-performance"});t.outputColorSpace=Ft,t.toneMapping=jo,t.toneMappingExposure=1.24,t.setPixelRatio(1),t.shadowMap.enabled=!1,Cn=t;let n=s.clientWidth||430,i=s.clientHeight||470;t.setSize(n,i,!1),t.domElement.style.width="100%",t.domElement.style.height="100%",t.domElement.style.display="block",s.appendChild(t.domElement);let r=Math.min(2,t.capabilities.getMaxAnisotropy());lt=xp({maxAnisotropy:r,initialPrefs:e.prefs,mobileOptimized:!0,lod:"mapScene"}),lt.setAspect(n/i),e.mode&&lt.mode(e.mode,e.args,{snapCamera:!0,durationMs:0}),Tc(),Ns(),lt.compileStudio(t),lt.renderStudio(t,16,n,i),new ResizeObserver(()=>{let c=s.clientWidth,u=s.clientHeight;c>0&&u>0&&lt&&Cn&&(lt.setAspect(c/u),Cn.setSize(c,u,!1),Kn||lt.renderStudio(Cn,16,c,u))}).observe(s);let a="",l=()=>{let c=null;try{c=localStorage.getItem("astra.ambient")}catch{}let u=c==="day"||c==="dusk"||c==="night"?c:"night";u===a||!lt||!Cn||(a=u,lt.setAmbientMode(u),Cn.toneMappingExposure=bc[u].exposure,Kn||lt.renderStudio(Cn,16))};l(),window.addEventListener("storage",c=>{c.key==="astra.ambient"&&l()}),setInterval(l,1e4),fi.__stageReady=!0,console.log("[astra3d] stage ready"),Kn||Us()}$_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
