(()=>{var nd=0,ou=1,id=2;var Yo=1,sd=2,Br=3,bs=0,Gn=1,pt=2,Js=0,In=1,Ln=2,au=3,lu=4,rd=5;var Ks=100,od=101,ad=102,ld=103,cd=104,ud=200,hd=201,dd=202,fd=203,cu=204,uu=205,pd=206,md=207,gd=208,vd=209,xd=210,Ed=211,_d=212,yd=213,Md=214,Ba=0,ka=1,Ga=2,wr=3,za=4,Va=5,Wa=6,Xa=7,hu=0,Sd=1,bd=2,Bi=0,du=1,fu=2,pu=3,Zo=4,mu=5,gu=6,vu=7;var xu=300,$s=301,kr=302,xl=303,El=304,Xn=1e3,Ni=1001,qa=1002,En=1003,Td=1004;var Jo=1005;var mn=1006,_l=1007;var rs=1008;var qn=1009,Eu=1010,_u=1011,Gr=1012,yl=1013,bi=1014,pi=1015,Ti=1016,Ml=1017,Sl=1018,js=1020,yu=35902,Mu=35899,Su=1021,bu=1022,Ri=1023,ts=1026,os=1027,bl=1028,Tl=1029,Ts=1030,Rl=1031;var wl=1033,Ko=33776,$o=33777,jo=33778,Qo=33779,Al=35840,Cl=35841,Pl=35842,Il=35843,Ll=36196,Hl=37492,Dl=37496,Nl=37488,Ul=37489,ea=37490,Ol=37491,Fl=37808,Bl=37809,kl=37810,Gl=37811,zl=37812,Vl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Jl=37819,Kl=37820,$l=37821,jl=36492,Ql=36494,ec=36495,tc=36283,nc=36284,ta=36285,ic=36286;var go=2300,Ya=2301,Oa=2302,Jc=2303,Kc=2400,$c=2401,jc=2402;var Rd=3200;var sc=0,wd=1,Hn="",Ut="srgb",vo="srgb-linear",xo="linear",kt="srgb";var Fa=7680;var Ad=519,Cd=512,Pd=513,Id=514,Tu=515,Ld=516,Hd=517,Ru=518,wu=519,Dd=35044,na=35048;var Au="300 es",hi=2e3,Ar=2001;function Ep(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function _p(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Eo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nd(){let s=Eo("canvas");return s.style.display="block",s}var bh={},Cr=null;function Cu(...s){let e="THREE."+s.shift();Cr?Cr("log",e,...s):console.log(e,...s)}function Ud(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ut(...s){s=Ud(s);let e="THREE."+s.shift();if(Cr)Cr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function mt(...s){s=Ud(s);let e="THREE."+s.shift();if(Cr)Cr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Vs(...s){let e=s.join(" ");e in bh||(bh[e]=!0,ut(...s))}function Od(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Fd={[Ba]:Ba,[Ga]:Wa,[za]:za,[wr]:Va,[ka]:ka,[Wa]:Ga,[Xa]:Xa,[Va]:wr},Oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,ho=Math.PI/180,Pr=180/Math.PI;function Qs(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Rt(s,e,t){return Math.max(e,Math.min(t,s))}function Pu(s,e){return(s%e+e)%e}function yp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Mp(s,e,t){return s!==e?(t-s)/(e-s):0}function fo(s,e,t){return(1-t)*s+t*e}function Sp(s,e,t,n){return fo(s,e,1-Math.exp(-t*n))}function bp(s,e=1){return e-Math.abs(Pu(s,e*2)-e)}function Tp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Rp(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function wp(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ap(s,e){return s+Math.random()*(e-s)}function Cp(s){return s*(.5-Math.random())}function Pp(s){s!==void 0&&(Th=s);let e=Th+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ip(s){return s*ho}function Lp(s){return s*Pr}function Hp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Dp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Iu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Np(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),h=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*d,l*h,a*c);break;case"YZY":s.set(l*h,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*h,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*u,a*c);break;default:ut("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Lu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bd(s,e){if(e.constructor===Float32Array)return s;let t=Lu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function kd(s,e){if(e.constructor===Float32Array)return s;let t=Lu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var j={DEG2RAD:ho,RAD2DEG:Pr,generateUUID:Qs,clamp:Rt,euclideanModulo:Pu,mapLinear:yp,inverseLerp:Mp,lerp:fo,damp:Sp,pingpong:bp,smoothstep:Tp,smootherstep:Rp,randInt:wp,randFloat:Ap,randFloatSpread:Cp,seededRandom:Pp,degToRad:Ip,radToDeg:Lp,isPowerOfTwo:Hp,ceilPowerOfTwo:Dp,floorPowerOfTwo:Iu,setQuaternionFromProperEuler:Np,normalize:kd,denormalize:Bd},Fu=class Fu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Fu.prototype.isVector2=!0;var be=Fu,di=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(d!==x||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*x;p<0&&(h=-h,f=-f,g=-g,x=-x,p=-p);let m=1-a;if(p<.9995){let E=Math.acos(p),y=Math.sin(E);m=Math.sin(m*E)/y,a=Math.sin(a*E)/y,l=l*m+h*a,c=c*m+f*a,u=u*m+g*a,d=d*m+x*a}else{l=l*m+h*a,c=c*m+f*a,u=u*m+g*a,d=d*m+x*a;let E=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=E,c*=E,u*=E,d*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-a*f,e[t+2]=c*g+u*f+a*h-l*d,e[t+3]=u*g-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),h=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bu=class Bu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rc.copy(this).projectOnVector(e),this.sub(Rc)}reflect(e){return this.sub(Rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bu.prototype.isVector3=!0;var C=Bu,Rc=new C,Rh=new di,ku=class ku{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],x=i[0],p=i[3],m=i[6],E=i[1],y=i[4],_=i[7],T=i[2],S=i[5],v=i[8];return r[0]=o*x+a*E+l*T,r[3]=o*p+a*y+l*S,r[6]=o*m+a*_+l*v,r[1]=c*x+u*E+d*T,r[4]=c*p+u*y+d*S,r[7]=c*m+u*_+d*v,r[2]=h*x+f*E+g*T,r[5]=h*p+f*y+g*S,r[8]=h*m+f*_+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*r,f=c*r-o*l,g=t*d+n*h+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(i*c-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=h*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wc.makeScale(e,t)),this}rotate(e){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wc.makeRotation(-e)),this}translate(e,t){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ku.prototype.isMatrix3=!0;var Et=ku,wc=new Et,wh=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ah=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){let s={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===kt&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(i.r=Rr(i.r),i.g=Rr(i.g),i.b=Rr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?xo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[vo]:{primaries:e,whitePoint:n,transfer:xo,toXYZ:wh,fromXYZ:Ah,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:wh,fromXYZ:Ah,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),s}var Ht=Up();function es(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Rr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var dr,Za=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=Eo("canvas")),dr.width=e.width,dr.height=e.height;let i=dr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Eo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=es(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(es(t[n]/255)*255):t[n]=es(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Op=0,Ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ac(i[o].image)):r.push(Ac(i[o]))}else r=Ac(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ac(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var Fp=0,Cc=new C,kn=class s extends Oi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Ni,i=Ni,r=mn,o=rs,a=Ri,l=qn,c=s.DEFAULT_ANISOTROPY,u=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Qs(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case Ni:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case Ni:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=xu;kn.DEFAULT_ANISOTROPY=1;var Gu=class Gu{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(f+1)/2,T=(m+1)/2,S=(u+h)/4,v=(d+x)/4,M=(g+p)/4;return y>_&&y>T?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=S/n,r=v/n):_>T?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=S/i,r=M/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=v/r,i=M/r),this.set(n,i,r,t),this}let E=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(p-g)/E,this.y=(d-x)/E,this.z=(h-u)/E,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gu.prototype.isVector4=!0;var on=Gu,Ja=class extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new kn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Ir(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends Ja{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},_o=class extends kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends kn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=En,this.minFilter=En,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vl=class vl{constructor(e,t,n,i,r,o,a,l,c,u,d,h,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,d,h,f,g,x,p)}set(e,t,n,i,r,o,a,l,c,u,d,h,f,g,x,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/fr.setFromMatrixColumn(e,0).length(),r=1/fr.setFromMatrixColumn(e,1).length(),o=1/fr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,x=c*d;t[0]=h-x*a,t[4]=-o*d,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-h*d,t[8]=g*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=o*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bp,e,kp)}lookAt(e,t,n){let i=this.elements;return Qn.subVectors(e,t),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),hs.crossVectors(n,Qn),hs.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),hs.crossVectors(n,Qn)),hs.normalize(),pa.crossVectors(Qn,hs),i[0]=hs.x,i[4]=pa.x,i[8]=Qn.x,i[1]=hs.y,i[5]=pa.y,i[9]=Qn.y,i[2]=hs.z,i[6]=pa.z,i[10]=Qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],E=n[3],y=n[7],_=n[11],T=n[15],S=i[0],v=i[4],M=i[8],P=i[12],R=i[1],A=i[5],H=i[9],O=i[13],L=i[2],F=i[6],Y=i[10],G=i[14],se=i[3],J=i[7],W=i[11],ne=i[15];return r[0]=o*S+a*R+l*L+c*se,r[4]=o*v+a*A+l*F+c*J,r[8]=o*M+a*H+l*Y+c*W,r[12]=o*P+a*O+l*G+c*ne,r[1]=u*S+d*R+h*L+f*se,r[5]=u*v+d*A+h*F+f*J,r[9]=u*M+d*H+h*Y+f*W,r[13]=u*P+d*O+h*G+f*ne,r[2]=g*S+x*R+p*L+m*se,r[6]=g*v+x*A+p*F+m*J,r[10]=g*M+x*H+p*Y+m*W,r[14]=g*P+x*O+p*G+m*ne,r[3]=E*S+y*R+_*L+T*se,r[7]=E*v+y*A+_*F+T*J,r[11]=E*M+y*H+_*Y+T*W,r[15]=E*P+y*O+_*G+T*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15],E=l*f-c*h,y=a*f-c*d,_=a*h-l*d,T=o*f-c*u,S=o*h-l*u,v=o*d-a*u;return t*(x*E-p*y+m*_)-n*(g*E-p*T+m*S)+i*(g*y-x*T+m*v)-r*(g*_-x*S+p*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],E=t*a-n*o,y=t*l-i*o,_=t*c-r*o,T=n*l-i*a,S=n*c-r*a,v=i*c-r*l,M=u*x-d*g,P=u*p-h*g,R=u*m-f*g,A=d*p-h*x,H=d*m-f*x,O=h*m-f*p,L=E*O-y*H+_*A+T*R-S*P+v*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/L;return e[0]=(a*O-l*H+c*A)*F,e[1]=(i*H-n*O-r*A)*F,e[2]=(x*v-p*S+m*T)*F,e[3]=(h*S-d*v-f*T)*F,e[4]=(l*R-o*O-c*P)*F,e[5]=(t*O-i*R+r*P)*F,e[6]=(p*_-g*v-m*y)*F,e[7]=(u*v-h*_+f*y)*F,e[8]=(o*H-a*R+c*M)*F,e[9]=(n*R-t*H-r*M)*F,e[10]=(g*S-x*_+m*E)*F,e[11]=(d*_-u*S-f*E)*F,e[12]=(a*P-o*A-l*M)*F,e[13]=(t*A-n*P+i*M)*F,e[14]=(x*y-g*T-p*E)*F,e[15]=(u*T-d*y+h*E)*F,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,h=r*c,f=r*u,g=r*d,x=o*u,p=o*d,m=a*d,E=l*c,y=l*u,_=l*d,T=n.x,S=n.y,v=n.z;return i[0]=(1-(x+m))*T,i[1]=(f+_)*T,i[2]=(g-y)*T,i[3]=0,i[4]=(f-_)*S,i[5]=(1-(h+m))*S,i[6]=(p+E)*S,i[7]=0,i[8]=(g+y)*v,i[9]=(p-E)*v,i[10]=(1-(h+x))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=fr.set(i[0],i[1],i[2]).length(),a=fr.set(i[4],i[5],i[6]).length(),l=fr.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Ei.copy(this);let c=1/o,u=1/a,d=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=d,Ei.elements[9]*=d,Ei.elements[10]*=d,t.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=hi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),h=(t+e)/(t-e),f=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===hi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ar)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=hi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),h=-(t+e)/(t-e),f=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===hi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ar)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};vl.prototype.isMatrix4=!0;var Ft=vl,fr=new C,Ei=new Ft,Bp=new C(0,0,0),kp=new C(1,1,1),hs=new C,pa=new C,Qn=new C,Ch=new Ft,Ph=new di,ns=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ch.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ch,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ph.setFromEuler(this),this.setFromQuaternion(Ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gp=0,Ih=new C,pr=new di,Ji=new Ft,ma=new C,so=new C,zp=new C,Vp=new di,Lh=new C(1,0,0),Hh=new C(0,1,0),Dh=new C(0,0,1),Nh={type:"added"},Wp={type:"removed"},mr={type:"childadded",child:null},Pc={type:"childremoved",child:null},_n=class s extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new ns,n=new di,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Et}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Hh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ih.copy(e).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Hh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ma.copy(e):ma.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(so,ma,this.up):Ji.lookAt(ma,so,this.up),this.quaternion.setFromRotationMatrix(Ji),i&&(Ji.extractRotation(i.matrixWorld),pr.setFromRotationMatrix(Ji),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nh),mr.child=e,this.dispatchEvent(mr),mr.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wp),Pc.child=e,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nh),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,zp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,Vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_n.DEFAULT_UP=new C(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wt=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xp={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},ga={h:0,s:0,l:0};function Ic(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ht.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ht.workingColorSpace){if(e=Pu(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ic(o,r,e+1/3),this.g=Ic(o,r,e),this.b=Ic(o,r,e-1/3)}return Ht.colorSpaceToWorking(this,i),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}copyLinearToSRGB(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return Ht.workingToColorSpace(An.copy(this),e),Math.round(Rt(An.r*255,0,255))*65536+Math.round(Rt(An.g*255,0,255))*256+Math.round(Rt(An.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ht.workingColorSpace){Ht.workingToColorSpace(An.copy(this),t);let n=An.r,i=An.g,r=An.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ht.workingColorSpace){return Ht.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Ut){Ht.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,i=An.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL(ga);let n=fo(ds.h,ga.h,t),i=fo(ds.s,ga.s,t),r=fo(ds.l,ga.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ne;Ne.NAMES=Gd;var Ws=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new C,Ki=new C,Lc=new C,$i=new C,gr=new C,vr=new C,Uh=new C,Hc=new C,Dc=new C,Nc=new C,Uc=new on,Oc=new on,Fc=new on,gs=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),_i.subVectors(e,t),i.cross(_i);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){_i.subVectors(i,t),Ki.subVectors(n,t),Lc.subVectors(e,t);let o=_i.dot(_i),a=_i.dot(Ki),l=_i.dot(Lc),c=Ki.dot(Ki),u=Ki.dot(Lc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Uc.setScalar(0),Oc.setScalar(0),Fc.setScalar(0),Uc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Uc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(Fc,r.z),o}static isFrontFacing(e,t,n,i){return _i.subVectors(n,t),Ki.subVectors(e,t),_i.cross(Ki).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),_i.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;gr.subVectors(i,n),vr.subVectors(r,n),Hc.subVectors(e,n);let l=gr.dot(Hc),c=vr.dot(Hc);if(l<=0&&c<=0)return t.copy(n);Dc.subVectors(e,i);let u=gr.dot(Dc),d=vr.dot(Dc);if(u>=0&&d<=u)return t.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(gr,o);Nc.subVectors(e,r);let f=gr.dot(Nc),g=vr.dot(Nc);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(vr,a);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Uh.subVectors(r,i),a=(d-u)/(d-u+(f-g)),t.copy(i).addScaledVector(Uh,a);let m=1/(p+x+h);return o=x*m,a=h*m,t.copy(n).addScaledVector(gr,o).addScaledVector(vr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(r,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),va.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),va.copy(n.boundingBox)),va.applyMatrix4(e.matrixWorld),this.union(va)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ro),xa.subVectors(this.max,ro),xr.subVectors(e.a,ro),Er.subVectors(e.b,ro),_r.subVectors(e.c,ro),fs.subVectors(Er,xr),ps.subVectors(_r,Er),Bs.subVectors(xr,_r);let t=[0,-fs.z,fs.y,0,-ps.z,ps.y,0,-Bs.z,Bs.y,fs.z,0,-fs.x,ps.z,0,-ps.x,Bs.z,0,-Bs.x,-fs.y,fs.x,0,-ps.y,ps.x,0,-Bs.y,Bs.x,0];return!Bc(t,xr,Er,_r,xa)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,xr,Er,_r,xa))?!1:(Ea.crossVectors(fs,ps),t=[Ea.x,Ea.y,Ea.z],Bc(t,xr,Er,_r,xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new C,new C,new C,new C,new C,new C,new C,new C],yi=new C,va=new Fi,xr=new C,Er=new C,_r=new C,fs=new C,ps=new C,Bs=new C,ro=new C,xa=new C,Ea=new C,ks=new C;function Bc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ks.fromArray(s,r);let a=i.x*Math.abs(ks.x)+i.y*Math.abs(ks.y)+i.z*Math.abs(ks.z),l=e.dot(ks),c=t.dot(ks),u=n.dot(ks);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var pn=new C,_a=new be,qp=0,st=class extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dd,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?Lu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Bd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kd(e,this.array)}};var Mo=class extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var So=class extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ct=class extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}},Yp=new Fi,oo=new C,kc=new C,vs=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Yp.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oo.subVectors(e,this.center);let t=oo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(oo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oo.copy(e.center).add(kc)),this.expandByPoint(oo.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Zp=0,ui=new Ft,Gc=new _n,yr=new C,ei=new Fi,ao=new Fi,xn=new C,ot=class s extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ep(e)?So:Mo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,n){return ui.makeTranslation(e,t,n),this.applyMatrix4(ui),this}scale(e,t,n){return ui.makeScale(e,t,n),this.applyMatrix4(ui),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(ei.min,ao.min),ei.expandByPoint(xn),xn.addVectors(ei.max,ao.max),ei.expandByPoint(xn)):(ei.expandByPoint(ao.min),ei.expandByPoint(ao.max))}ei.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)xn.fromBufferAttribute(a,c),l&&(yr.fromBufferAttribute(e,c),xn.add(yr)),i=Math.max(i,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new st(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new C,l[P]=new C;let u=new C,d=new C,h=new C,f=new be,g=new be,x=new be,p=new C,m=new C;function E(P,R,A){c[P]=c[R]=c[A]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,A),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,A),d.sub(u),h.sub(u),g.sub(f),x.sub(f);let H=1/(g.x*x.y-x.x*g.y);isFinite(H)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(H),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(H),a[P].add(p),a[R].add(p),a[A].add(p),l[P].add(m),l[R].add(m),l[A].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let P=0,R=y.length;P<R;++P){let A=y[P],H=A.start,O=A.count;for(let L=H,F=H+O;L<F;L+=3)E(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let _=new C,T=new C,S=new C,v=new C;function M(P){S.fromBufferAttribute(i,P),v.copy(S);let R=a[P];_.copy(R),_.sub(S.multiplyScalar(S.dot(R))).normalize(),T.crossVectors(v,R);let H=T.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,H)}for(let P=0,R=n.count;P<R;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)i.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let m=0;m<u;m++)h[g++]=c[f++]}return new st(h,u,d)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zc=new C,Jp=new C,Kp=new Et,Mi=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=zc.subVectors(n,t).cross(Jp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(zc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kp.getNormalMatrix(e),i=this.coplanarPoint(zc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},$p=0,xs=class extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=In,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cu,this.blendDst=uu,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Qi=new C,Vc=new C,ya=new C,Ma=new C,Hr=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Vc.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(Vc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ya),a=Ma.dot(this.direction),l=-Ma.dot(ya),c=Ma.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*r+a)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(o*r+a)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=o>0?-r:r,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Vc).addScaledVector(ya,h),f}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),i=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,i=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,i=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,g=t.x-o.x,x=t.y-o.y,p=t.z-o.z,m=n.x-o.x,E=n.y-o.y,y=n.z-o.z,_=Math.abs(l),T=Math.abs(c),S=Math.abs(u),v,M,P,R,A,H,O,L,F,Y,G,se;if(_>=T&&_>=S?(P=l,H=d,F=g,se=m,l>=0?(v=c,M=u,R=h,A=f,O=x,L=p,Y=E,G=y):(v=u,M=c,R=f,A=h,O=p,L=x,Y=y,G=E)):T>=S?(P=c,H=h,F=x,se=E,c>=0?(v=u,M=l,R=f,A=d,O=p,L=g,Y=y,G=m):(v=l,M=u,R=d,A=f,O=g,L=p,Y=m,G=y)):(P=u,H=f,F=p,se=y,u>=0?(v=l,M=c,R=d,A=h,O=g,L=x,Y=m,G=E):(v=c,M=l,R=h,A=d,O=x,L=g,Y=E,G=m)),P===0)return null;let J=v/P,W=M/P,ne=1/P,me=R-J*H,he=A-W*H,X=O-J*F,re=L-W*F,_e=Y-J*se,Me=G-W*se,xe=_e*re-Me*X,ze=me*Me-he*_e,ht=X*he-re*me;if(i){if(xe<0||ze<0||ht<0)return null}else if((xe<0||ze<0||ht<0)&&(xe>0||ze>0||ht>0))return null;let Ee=xe+ze+ht;if(Ee===0)return null;let Ie=ne*(xe*H+ze*F+ht*se);return(Ee>0?Ie<0:Ie>0)?null:this.at(Ie/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=hu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oh=new Ft,Gs=new Hr,Sa=new vs,Fh=new C,ba=new C,Ta=new C,Ra=new C,Wc=new C,wa=new C,Bh=new C,Aa=new C,Z=class extends _n{constructor(e=new ot,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){wa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Wc.fromBufferAttribute(d,e),o?wa.addScaledVector(Wc,u):wa.addScaledVector(Wc.sub(t),u))}t.add(wa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(Sa.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Sa,Fh)===null||Gs.origin.distanceToSquared(Fh)>(e.far-e.near)**2))&&(Oh.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&Gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],E=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let _=E,T=y;_<T;_+=3){let S=a.getX(_),v=a.getX(_+1),M=a.getX(_+2);i=Ca(this,m,e,n,c,u,d,S,v,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let E=a.getX(p),y=a.getX(p+1),_=a.getX(p+2);i=Ca(this,o,e,n,c,u,d,E,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],m=o[p.materialIndex],E=Math.max(p.start,f.start),y=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let _=E,T=y;_<T;_+=3){let S=_,v=_+1,M=_+2;i=Ca(this,m,e,n,c,u,d,S,v,M),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){let E=p,y=p+1,_=p+2;i=Ca(this,o,e,n,c,u,d,E,y,_),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function jp(s,e,t,n,i,r,o,a){let l;if(e.side===Gn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===bs,a),l===null)return null;Aa.copy(a),Aa.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:s}}function Ca(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,ba),s.getVertexPosition(l,Ta),s.getVertexPosition(c,Ra);let u=jp(s,e,t,n,ba,Ta,Ra,Bh);if(u){let d=new C;gs.getBarycoord(Bh,ba,Ta,Ra,d),i&&(u.uv=gs.getInterpolatedAttribute(i,a,l,c,d,new be)),r&&(u.uv1=gs.getInterpolatedAttribute(r,a,l,c,d,new be)),o&&(u.normal=gs.getInterpolatedAttribute(o,a,l,c,d,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new C,materialIndex:0};gs.getNormal(ba,Ta,Ra,h.normal),u.face=h,u.barycoord=d}return u}var bo=class extends kn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=En,u=En,d,h){super(null,o,a,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var To=class extends st{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Mr=new Ft,kh=new Ft,Pa=[],Gh=new Fi,Qp=new Ft,lo=new Z,co=new vs,Dr=class extends Z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new To(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),Gh.copy(e.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Gh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Mr),co.copy(e.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(n),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Mr),kh.multiplyMatrices(n,Mr),lo.matrixWorld=kh,lo.raycast(e,Pa);for(let o=0,a=Pa.length;o<a;o++){let l=Pa[o];l.instanceId=r,l.object=this,t.push(l)}Pa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new To(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bo(new Float32Array(i*this.count),i,this.count,bl,pi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},zs=new vs,e0=new be(.5,.5),Ia=new C,Es=class{constructor(e=new Mi,t=new Mi,n=new Mi,i=new Mi,r=new Mi,o=new Mi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hi,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],x=r[9],p=r[10],m=r[11],E=r[12],y=r[13],_=r[14],T=r[15];if(i[0].setComponents(c-o,f-u,m-g,T-E).normalize(),i[1].setComponents(c+o,f+u,m+g,T+E).normalize(),i[2].setComponents(c+a,f+d,m+x,T+y).normalize(),i[3].setComponents(c-a,f-d,m-x,T-y).normalize(),n)i[4].setComponents(l,h,p,_).normalize(),i[5].setComponents(c-l,f-h,m-p,T-_).normalize();else if(i[4].setComponents(c-l,f-h,m-p,T-_).normalize(),t===hi)i[5].setComponents(c+l,f+h,m+p,T+_).normalize();else if(t===Ar)i[5].setComponents(l,h,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=e0.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ia.x=i.normal.x>0?e.max.x:e.min.x,Ia.y=i.normal.y>0?e.max.y:e.min.y,Ia.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zh=new Ft,$a=class s{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Es),n[i].setFromProjectionMatrix(zh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Es),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Ro=class extends kn{constructor(e=[],t=$s,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},en=class extends kn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class extends kn{constructor(e,t,n=bi,i,r,o,a=En,l=En,c,u=ts,d=1){if(u!==ts&&u!==os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wo=class extends is{constructor(e,t=bi,n=$s,i,r,o=En,a=En,l,c=ts){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ao=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},At=class s extends ot{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(d,2));function g(x,p,m,E,y,_,T,S,v,M,P){let R=_/v,A=T/M,H=_/2,O=T/2,L=S/2,F=v+1,Y=M+1,G=0,se=0,J=new C;for(let W=0;W<Y;W++){let ne=W*A-O;for(let me=0;me<F;me++){let he=me*R-H;J[x]=he*E,J[p]=ne*y,J[m]=L,c.push(J.x,J.y,J.z),J[x]=0,J[p]=0,J[m]=S>0?1:-1,u.push(J.x,J.y,J.z),d.push(me/v),d.push(1-W/M),G+=1}}for(let W=0;W<M;W++)for(let ne=0;ne<v;ne++){let me=h+ne+F*W,he=h+ne+F*(W+1),X=h+(ne+1)+F*(W+1),re=h+(ne+1)+F*W;l.push(me,he,re),l.push(he,X,re),se+=6}a.addGroup(f,se,P),f+=se,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Vt=class s extends ot{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=t/2,d=Math.PI/2*e,h=t,f=2*d+h,g=n*2+r,x=i+1,p=new C,m=new C;for(let E=0;E<=g;E++){let y=0,_=0,T=0,S=0;if(E<=n){let P=E/n,R=P*Math.PI/2;_=-u-e*Math.cos(R),T=e*Math.sin(R),S=-e*Math.cos(R),y=P*d}else if(E<=n+r){let P=(E-n)/r;_=-u+P*t,T=e,S=0,y=d+P*h}else{let P=(E-n-r)/n,R=P*Math.PI/2;_=u+e*Math.sin(R),T=e*Math.cos(R),S=e*Math.sin(R),y=d+h+P*d}let v=Math.max(0,Math.min(1,y/f)),M=0;E===0?M=.5/i:E===g&&(M=-.5/i);for(let P=0;P<=i;P++){let R=P/i,A=R*Math.PI*2,H=Math.sin(A),O=Math.cos(A);m.x=-T*O,m.y=_,m.z=T*H,a.push(m.x,m.y,m.z),p.set(-T*O,S,T*H),p.normalize(),l.push(p.x,p.y,p.z),c.push(R+M,v)}if(E>0){let P=(E-1)*x;for(let R=0;R<i;R++){let A=P+R,H=P+R+1,O=E*x+R,L=E*x+R+1;o.push(A,H,O),o.push(H,L,O)}}}this.setIndex(o),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Co=class s extends ot{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,u=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(a,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xt=class s extends ot{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,x=[],p=n/2,m=0;E(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2));function E(){let _=new C,T=new C,S=0,v=(t-e)/n;for(let M=0;M<=r;M++){let P=[],R=M/r,A=R*(t-e)+e;for(let H=0;H<=i;H++){let O=H/i,L=O*l+a,F=Math.sin(L),Y=Math.cos(L);T.x=A*F,T.y=-R*n+p,T.z=A*Y,d.push(T.x,T.y,T.z),_.set(F,v,Y).normalize(),h.push(_.x,_.y,_.z),f.push(O,1-R),P.push(g++)}x.push(P)}for(let M=0;M<i;M++)for(let P=0;P<r;P++){let R=x[P][M],A=x[P+1][M],H=x[P+1][M+1],O=x[P][M+1];(e>0||P!==0)&&(u.push(R,A,O),S+=3),(t>0||P!==r-1)&&(u.push(A,H,O),S+=3)}c.addGroup(m,S,0),m+=S}function y(_){let T=g,S=new be,v=new C,M=0,P=_===!0?e:t,R=_===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,p*R,0),h.push(0,R,0),f.push(.5,.5),g++;let A=g;for(let H=0;H<=i;H++){let L=H/i*l+a,F=Math.cos(L),Y=Math.sin(L);v.x=P*Y,v.y=p*R,v.z=P*F,d.push(v.x,v.y,v.z),h.push(0,R,0),S.x=F*.5+.5,S.y=Y*.5*R+.5,f.push(S.x,S.y),g++}for(let H=0;H<i;H++){let O=T+H,L=A+H;_===!0?u.push(L,L+1,O):u.push(L+1,L,O),M+=3}c.addGroup(m,M,_===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Po=class s extends Xt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new be:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new C,i=[],r=[],o=[],a=new C,l=new Ft;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Rt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Rt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Nr=class extends ti{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*d+this.aX,c=h*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ja=class extends Nr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,d){let h=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Vh=new C,Wh=new C,Xc=new Hu,qc=new Hu,Yc=new Hu,fn=class extends ti{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Wh.subVectors(i[0],i[1]).add(i[0]),c=Wh);let d=i[a%r],h=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Vh.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Vh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Xc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,g,x,p),qc.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,g,x,p),Yc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,g,x,p)}else this.curveType==="catmullrom"&&(Xc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),qc.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Yc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Xc.calc(l),qc.calc(l),Yc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xh(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function t0(s,e){let t=1-s;return t*t*e}function n0(s,e){return 2*(1-s)*s*e}function i0(s,e){return s*s*e}function po(s,e,t,n){return t0(s,e)+n0(s,t)+i0(s,n)}function s0(s,e){let t=1-s;return t*t*t*e}function r0(s,e){let t=1-s;return 3*t*t*s*e}function o0(s,e){return 3*(1-s)*s*s*e}function a0(s,e){return s*s*s*e}function mo(s,e,t,n,i){return s0(s,e)+r0(s,t)+o0(s,n)+a0(s,i)}var Io=class extends ti{constructor(e=new be,t=new be,n=new be,i=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(e,i.x,r.x,o.x,a.x),mo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends ti{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mo(e,i.x,r.x,o.x,a.x),mo(e,i.y,r.y,o.y,a.y),mo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lo=class extends ti{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends ti{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ho=class extends ti{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(po(e,i.x,r.x,o.x),po(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Do=class extends ti{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(po(e,i.x,r.x,o.x),po(e,i.y,r.y,o.y),po(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},No=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Xh(a,l.x,c.x,u.x,d.x),Xh(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new be().fromArray(i))}return this}},tl=Object.freeze({__proto__:null,ArcCurve:ja,CatmullRomCurve3:fn,CubicBezierCurve:Io,CubicBezierCurve3:Qa,EllipseCurve:Nr,LineCurve:Lo,LineCurve3:el,QuadraticBezierCurve:Ho,QuadraticBezierCurve3:Do,SplineCurve:No}),nl=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new tl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Xs=class extends nl{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Lo(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ho(this.currentPoint.clone(),new be(e,t),new be(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Io(this.currentPoint.clone(),new be(e,t),new be(n,i),new be(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new No(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new Nr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fi=class extends Xs{constructor(e){super(e),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Xs().fromJSON(i))}return this}};function l0(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=zd(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=f0(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,d=l;for(let h=t;h<i;h+=t){let f=s[h],g=s[h+1];f<a&&(a=f),g<l&&(l=g),f>u&&(u=f),g>d&&(d=g)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Uo(r,o,t,a,l,c,0),o}function zd(s,e,t,n,i){let r;if(i===b0(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=qh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=qh(o/n|0,s[o],s[o+1],r);return r&&Ur(r,r.next)&&(Fo(r),r=r.next),r}function qs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ur(t,t.next)||cn(t.prev,t,t.next)===0)){if(Fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Uo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&x0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?u0(s,n,i,r):c0(s)){e.push(l.i,s.i,c.i),Fo(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=h0(qs(s),e),Uo(s,e,t,n,i,r,2)):o===2&&d0(s,e,t,n,i,r):Uo(qs(s),e,t,n,i,r,1);break}}}function c0(s){let e=s.prev,t=s,n=s.next;if(cn(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),d=Math.min(a,l,c),h=Math.max(i,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=f&&uo(i,a,r,l,o,c,g.x,g.y)&&cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function u0(s,e,t,n){let i=s.prev,r=s,o=s.next;if(cn(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,h=o.y,f=Math.min(a,l,c),g=Math.min(u,d,h),x=Math.max(a,l,c),p=Math.max(u,d,h),m=Qc(f,g,e,t,n),E=Qc(x,p,e,t,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=m&&_&&_.z<=E;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&uo(a,u,l,d,c,h,y.x,y.y)&&cn(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&uo(a,u,l,d,c,h,_.x,_.y)&&cn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&uo(a,u,l,d,c,h,y.x,y.y)&&cn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=E;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=p&&_!==i&&_!==o&&uo(a,u,l,d,c,h,_.x,_.y)&&cn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function h0(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Ur(n,i)&&Wd(n,t,t.next,i)&&Oo(n,i)&&Oo(i,n)&&(e.push(n.i,t.i,i.i),Fo(t),Fo(t.next),t=s=i),t=t.next}while(t!==s);return qs(t)}function d0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&y0(o,a)){let l=Xd(o,a);o=qs(o,o.next),l=qs(l,l.next),Uo(o,e,t,n,i,r,0),Uo(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function f0(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=zd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(_0(c))}i.sort(p0);for(let r=0;r<i.length;r++)t=m0(i[r],t);return t}function p0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function m0(s,e){let t=g0(s,e);if(!t)return e;let n=Xd(t,s);return qs(n,n.next),qs(t,t.next)}function g0(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Ur(s,t))return t;do{if(Ur(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Vd(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);Oo(t,s)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&v0(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function v0(s,e){return cn(s.prev,s,e.prev)<0&&cn(e.next,s,s.next)<0}function x0(s,e,t,n){let i=s;do i.z===0&&(i.z=Qc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,E0(i)}function E0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Qc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function _0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Vd(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function uo(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Vd(s,e,t,n,i,r,o,a)}function y0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!M0(s,e)&&(Oo(s,e)&&Oo(e,s)&&S0(s,e)&&(cn(s.prev,s,e.prev)||cn(s,e.prev,e))||Ur(s,e)&&cn(s.prev,s,s.next)>0&&cn(e.prev,e,e.next)>0)}function cn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ur(s,e){return s.x===e.x&&s.y===e.y}function Wd(s,e,t,n){let i=Ha(cn(s,e,t)),r=Ha(cn(s,e,n)),o=Ha(cn(t,n,s)),a=Ha(cn(t,n,e));return!!(i!==r&&o!==a||i===0&&La(s,t,e)||r===0&&La(s,n,e)||o===0&&La(t,s,n)||a===0&&La(t,e,n))}function La(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ha(s){return s>0?1:s<0?-1:0}function M0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Wd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Oo(s,e){return cn(s.prev,s,s.next)<0?cn(s,e,s.next)>=0&&cn(s,s.prev,e)>=0:cn(s,e,s.prev)<0||cn(s,s.next,e)<0}function S0(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Xd(s,e){let t=eu(s.i,s.x,s.y),n=eu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qh(s,e,t,n){let i=eu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Fo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function eu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b0(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var tu=class{static triangulate(e,t,n=2){return l0(e,t,n)}},Ui=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Yh(e),Zh(n,e);let o=e.length;t.forEach(Yh);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Zh(n,t[l]);let a=tu.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Yh(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Zh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ss=class s extends ot{constructor(e=new fi([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ct(i,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:T0,y,_=!1,T,S,v,M;if(m){y=m.getSpacedPoints(u),_=!0,h=!1;let ee=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(u,ee),S=new C,v=new C,M=new C}h||(p=0,f=0,g=0,x=0);let P=a.extractPoints(c),R=P.shape,A=P.holes;if(!Ui.isClockWise(R)){R=R.reverse();for(let ee=0,K=A.length;ee<K;ee++){let B=A[ee];Ui.isClockWise(B)&&(A[ee]=B.reverse())}}function O(ee){let B=10000000000000001e-36,k=ee[0];for(let te=1;te<=ee.length;te++){let ge=te%ee.length,pe=ee[ge],De=pe.x-k.x,Be=pe.y-k.y,Ve=De*De+Be*Be,D=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(k.x),Math.abs(k.y)),tt=B*D*D;if(Ve<=tt){ee.splice(ge,1),te--;continue}k=pe}}O(R),A.forEach(O);let L=A.length,F=R;for(let ee=0;ee<L;ee++){let K=A[ee];R=R.concat(K)}function Y(ee,K,B){return K||mt("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(K,B)}let G=R.length;function se(ee,K,B){let k,te,ge,pe=ee.x-K.x,De=ee.y-K.y,Be=B.x-ee.x,Ve=B.y-ee.y,D=pe*pe+De*De,tt=pe*Ve-De*Be;if(Math.abs(tt)>Number.EPSILON){let Ze=Math.sqrt(D),dt=Math.sqrt(Be*Be+Ve*Ve),ye=K.x-De/Ze,Tt=K.y+pe/Ze,$e=B.x-Ve/dt,Qe=B.y+Be/dt,I=(($e-ye)*Ve-(Qe-Tt)*Be)/(pe*Ve-De*Be);k=ye+pe*I-ee.x,te=Tt+De*I-ee.y;let w=k*k+te*te;if(w<=2)return new be(k,te);ge=Math.sqrt(w/2)}else{let Ze=!1;pe>Number.EPSILON?Be>Number.EPSILON&&(Ze=!0):pe<-Number.EPSILON?Be<-Number.EPSILON&&(Ze=!0):Math.sign(De)===Math.sign(Ve)&&(Ze=!0),Ze?(k=-De,te=pe,ge=Math.sqrt(D)):(k=pe,te=De,ge=Math.sqrt(D/2))}return new be(k/ge,te/ge)}let J=[];for(let ee=0,K=F.length,B=K-1,k=ee+1;ee<K;ee++,B++,k++)B===K&&(B=0),k===K&&(k=0),J[ee]=se(F[ee],F[B],F[k]);let W=[],ne,me=J.concat();for(let ee=0,K=L;ee<K;ee++){let B=A[ee];ne=[];for(let k=0,te=B.length,ge=te-1,pe=k+1;k<te;k++,ge++,pe++)ge===te&&(ge=0),pe===te&&(pe=0),ne[k]=se(B[k],B[ge],B[pe]);W.push(ne),me=me.concat(ne)}let he;if(p===0)he=Ui.triangulateShape(F,A);else{let ee=[],K=[];for(let B=0;B<p;B++){let k=B/p,te=f*Math.cos(k*Math.PI/2),ge=g*Math.sin(k*Math.PI/2)+x;for(let pe=0,De=F.length;pe<De;pe++){let Be=Y(F[pe],J[pe],ge);ze(Be.x,Be.y,-te),k===0&&ee.push(Be)}for(let pe=0,De=L;pe<De;pe++){let Be=A[pe];ne=W[pe];let Ve=[];for(let D=0,tt=Be.length;D<tt;D++){let Ze=Y(Be[D],ne[D],ge);ze(Ze.x,Ze.y,-te),k===0&&Ve.push(Ze)}k===0&&K.push(Ve)}}he=Ui.triangulateShape(ee,K)}let X=he.length,re=g+x;for(let ee=0;ee<G;ee++){let K=h?Y(R[ee],me[ee],re):R[ee];_?(v.copy(T.normals[0]).multiplyScalar(K.x),S.copy(T.binormals[0]).multiplyScalar(K.y),M.copy(y[0]).add(v).add(S),ze(M.x,M.y,M.z)):ze(K.x,K.y,0)}for(let ee=1;ee<=u;ee++)for(let K=0;K<G;K++){let B=h?Y(R[K],me[K],re):R[K];_?(v.copy(T.normals[ee]).multiplyScalar(B.x),S.copy(T.binormals[ee]).multiplyScalar(B.y),M.copy(y[ee]).add(v).add(S),ze(M.x,M.y,M.z)):ze(B.x,B.y,d/u*ee)}for(let ee=p-1;ee>=0;ee--){let K=ee/p,B=f*Math.cos(K*Math.PI/2),k=g*Math.sin(K*Math.PI/2)+x;for(let te=0,ge=F.length;te<ge;te++){let pe=Y(F[te],J[te],k);ze(pe.x,pe.y,d+B)}for(let te=0,ge=A.length;te<ge;te++){let pe=A[te];ne=W[te];for(let De=0,Be=pe.length;De<Be;De++){let Ve=Y(pe[De],ne[De],k);_?ze(Ve.x,Ve.y+y[u-1].y,y[u-1].x+B):ze(Ve.x,Ve.y,d+B)}}}_e(),Me();function _e(){let ee=i.length/3;if(h){let K=0,B=G*K;for(let k=0;k<X;k++){let te=he[k];ht(te[2]+B,te[1]+B,te[0]+B)}K=u+p*2,B=G*K;for(let k=0;k<X;k++){let te=he[k];ht(te[0]+B,te[1]+B,te[2]+B)}}else{for(let K=0;K<X;K++){let B=he[K];ht(B[2],B[1],B[0])}for(let K=0;K<X;K++){let B=he[K];ht(B[0]+G*u,B[1]+G*u,B[2]+G*u)}}n.addGroup(ee,i.length/3-ee,0)}function Me(){let ee=i.length/3,K=0;xe(F,K),K+=F.length;for(let B=0,k=A.length;B<k;B++){let te=A[B];xe(te,K),K+=te.length}n.addGroup(ee,i.length/3-ee,1)}function xe(ee,K){let B=ee.length;for(;--B>=0;){let k=B,te=B-1;te<0&&(te=ee.length-1);for(let ge=0,pe=u+p*2;ge<pe;ge++){let De=G*ge,Be=G*(ge+1),Ve=K+k+De,D=K+te+De,tt=K+te+Be,Ze=K+k+Be;Ee(Ve,D,tt,Ze)}}}function ze(ee,K,B){l.push(ee),l.push(K),l.push(B)}function ht(ee,K,B){Ie(ee),Ie(K),Ie(B);let k=i.length/3,te=E.generateTopUV(n,i,k-3,k-2,k-1);Ue(te[0]),Ue(te[1]),Ue(te[2])}function Ee(ee,K,B,k){Ie(ee),Ie(K),Ie(k),Ie(K),Ie(B),Ie(k);let te=i.length/3,ge=E.generateSideWallUV(n,i,te-6,te-3,te-2,te-1);Ue(ge[0]),Ue(ge[1]),Ue(ge[3]),Ue(ge[1]),Ue(ge[2]),Ue(ge[3])}function Ie(ee){i.push(l[ee*3+0]),i.push(l[ee*3+1]),i.push(l[ee*3+2])}function Ue(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return R0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new tl[i.type]().fromJSON(i)),new s(n,e.options)}},T0={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new be(r,o),new be(a,l),new be(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],h=e[i*3],f=e[i*3+1],g=e[i*3+2],x=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-d),new be(h,1-g),new be(x,1-m)]:[new be(a,1-l),new be(u,1-d),new be(f,1-g),new be(p,1-m)]}};function R0(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bo=class s extends ot{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Rt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,d=new C,h=new be,f=new C,g=new C,x=new C,p=0,m=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:p=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:p=e[E+1].x-e[E].x,m=e[E+1].y-e[E].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let E=0;E<=t;E++){let y=n+E*u*i,_=Math.sin(y),T=Math.cos(y);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*_,d.y=e[S].y,d.z=e[S].x*T,o.push(d.x,d.y,d.z),h.x=E/t,h.y=S/(e.length-1),a.push(h.x,h.y);let v=l[3*S+0]*_,M=l[3*S+1],P=l[3*S+0]*T;c.push(v,M,P)}}for(let E=0;E<t;E++)for(let y=0;y<e.length-1;y++){let _=y+E*e.length,T=_,S=_+e.length,v=_+e.length+1,M=_+1;r.push(T,S,M),r.push(v,M,S)}this.setIndex(r),this.setAttribute("position",new ct(o,3)),this.setAttribute("uv",new ct(a,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var yn=class s extends ot{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,h=t/l,f=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let E=m*h-o;for(let y=0;y<c;y++){let _=y*d-r;g.push(_,-E,0),x.push(0,0,1),p.push(y/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){let y=E+c*m,_=E+c*(m+1),T=E+1+c*(m+1),S=E+1+c*m;f.push(y,_,S),f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},ko=class s extends ot{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],d=e,h=(t-e)/i,f=new C,g=new be;for(let x=0;x<=i;x++){for(let p=0;p<=n;p++){let m=r+p/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let x=0;x<i;x++){let p=x*(n+1);for(let m=0;m<n;m++){let E=m+p,y=E,_=E+n+1,T=E+n+2,S=E+1;a.push(y,_,S),a.push(_,T,S)}}this.setIndex(a),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Go=class s extends ot{constructor(e=new fi([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ct(i,3)),this.setAttribute("normal",new ct(r,3)),this.setAttribute("uv",new ct(o,2));function c(u){let d=i.length/3,h=u.extractPoints(t),f=h.shape,g=h.holes;Ui.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){let E=g[p];Ui.isClockWise(E)===!0&&(g[p]=E.reverse())}let x=Ui.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){let E=g[p];f=f.concat(E)}for(let p=0,m=f.length;p<m;p++){let E=f[p];i.push(E.x,E.y,0),r.push(0,0,1),o.push(E.x,E.y)}for(let p=0,m=x.length;p<m;p++){let E=x[p],y=E[0]+d,_=E[1]+d,T=E[2]+d;n.push(y,_,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return w0(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function w0(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ys=class s extends ot{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new C,h=new C,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){let E=[],y=m/n,_=o+y*a,T=e*Math.cos(_),S=Math.sqrt(e*e-T*T),v=0;m===0&&o===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let P=M/t,R=i+P*r;d.x=-S*Math.cos(R),d.y=T,d.z=S*Math.sin(R),g.push(d.x,d.y,d.z),h.copy(d).normalize(),x.push(h.x,h.y,h.z),p.push(P+v,1-y),E.push(c++)}u.push(E)}for(let m=0;m<n;m++)for(let E=0;E<t;E++){let y=u[m][E+1],_=u[m][E],T=u[m+1][E],S=u[m+1][E+1];(m!==0||o>0)&&f.push(y,_,S),(m!==n-1||l<Math.PI)&&f.push(_,T,S)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(x,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Si=class s extends ot{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],u=[],d=[],h=new C,f=new C,g=new C;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let m=0;m<=i;m++){let E=m/i*r;f.x=(e+t*Math.cos(p))*Math.cos(E),f.y=(e+t*Math.cos(p))*Math.sin(E),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),d.push(m/i),d.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=i;p++){let m=(i+1)*x+p-1,E=(i+1)*(x-1)+p-1,y=(i+1)*(x-1)+p,_=(i+1)*x+p;l.push(m,E,_),l.push(E,y,_)}this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var tn=class s extends ot{constructor(e=new Do(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,l=new C,c=new be,u=new C,d=[],h=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2));function x(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),E(),m()}function p(y){u=e.getPointAt(y/t,u);let _=o.normals[y],T=o.binormals[y];for(let S=0;S<=i;S++){let v=S/i*Math.PI*2,M=Math.sin(v),P=-Math.cos(v);l.x=P*_.x+M*T.x,l.y=P*_.y+M*T.y,l.z=P*_.z+M*T.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=t;y++)for(let _=1;_<=i;_++){let T=(i+1)*(y-1)+(_-1),S=(i+1)*y+(_-1),v=(i+1)*y+_,M=(i+1)*(y-1)+_;g.push(T,S,M),g.push(S,v,M)}}function E(){for(let y=0;y<=t;y++)for(let _=0;_<=i;_++)c.x=y/t,c.y=_/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new tl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function er(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Jh(i))i.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Jh(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Dn(s){let e={};for(let t=0;t<s.length;t++){let n=er(s[t]);for(let i in n)e[i]=n[i]}return e}function Jh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function A0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Du(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ht.workingColorSpace}var qd={clone:er,merge:Dn},C0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qt=class extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=A0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(i.value);break;case"v2":this.uniforms[n].value=new be().fromArray(i.value);break;case"v3":this.uniforms[n].value=new C().fromArray(i.value);break;case"v4":this.uniforms[n].value=new on().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Et().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ft().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},il=class extends qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Gt=class extends xs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sc,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nn=class extends Gt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var sl=class extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rl=class extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Da(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var _s=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends _s{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case $c:r=e,a=2*t-n;break;case jc:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:o=e,l=2*n-t;break;case jc:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,p=x*g,m=-h*p+2*h*x-h*g,E=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,y=(-1-f)*p+(1.5+f)*x+.5*g,_=f*p-f*x;for(let T=0;T!==a;++T)r[T]=m*o[u+T]+E*o[c+T]+y*o[l+T]+_*o[d+T];return r}},al=class extends _s{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let h=0;h!==a;++h)r[h]=o[c+h]*d+o[l+h]*u;return r}},ll=class extends _s{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},cl=class extends _s{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(i-t),x=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*x+o[l+p]*g;return r}let h=a*2,f=e-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],m=f*h+g*2,E=d[m],y=d[m+1],_=e*h+g*2,T=u[_],S=u[_+1],v=L0(n,t,E,T,i);r[g]=Yd(v,x,y,S,p)}return r}};function Yd(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function I0(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function L0(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Yd(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=I0(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ni=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Da(e.settings)&&(n.settings={inTangents:Sr(e.settings.inTangents,Array),outTangents:Sr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case go:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break;case Jc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return go;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Da(this.settings)&&(Kh(this.settings.inTangents,e),Kh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Da(this.settings)&&($h(this.settings.inTangents,e),$h(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){mt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){mt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&_p(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){mt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[h+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Da(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Kh(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function $h(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}ni.prototype.ValueTypeName="";ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=Ya;var ys=class extends ni{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=go;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};ul.prototype.ValueTypeName="color";var hl=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};hl.prototype.ValueTypeName="number";var dl=class extends _s{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)di.slerpFlat(r,0,o,c-a,o,c,l);return r}},zo=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}};zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends ni{constructor(e,t,n){super(e,t,n)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=go;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends ni{constructor(e,t,n,i){super(e,t,n,i)}};fl.prototype.ValueTypeName="vector";var pl=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zd=new pl,ml=class{constructor(e){this.manager=e!==void 0?e:Zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Or=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vo=class extends Or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zc=new Ft,jh=new C,Qh=new C,Wo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(jh),Qh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Zc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ar||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Na=new C,Ua=new di,Di=new C,Xo=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Na,Ua,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Na,Ua,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ms=new C,ed=new be,td=new be,Cn=class extends Xo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Pr*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,ed,td),t.subVectors(td,ed)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ho*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var nu=class extends Wo{constructor(){super(new Cn(90,1,.5,500)),this.isPointLightShadow=!0}},qo=class extends Or{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new nu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zs=class extends Xo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},iu=class extends Wo{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends Or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new iu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var br=-90,Tr=1,Fr=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Cn(br,Tr,e,t);i.layers=this.layers,this.add(i);let r=new Cn(br,Tr,e,t);r.layers=this.layers,this.add(r);let o=new Cn(br,Tr,e,t);o.layers=this.layers,this.add(o);let a=new Cn(br,Tr,e,t);a.layers=this.layers,this.add(a);let l=new Cn(br,Tr,e,t);l.layers=this.layers,this.add(l);let c=new Cn(br,Tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===hi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},gl=class extends Cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Nu="\\[\\]\\.:\\/",H0=new RegExp("["+Nu+"]","g"),Uu="[^"+Nu+"]",D0="[^"+Nu.replace("\\.","")+"]",N0=/((?:WC+[\/:])*)/.source.replace("WC",Uu),U0=/(WCOD+)?/.source.replace("WCOD",D0),O0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uu),F0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uu),B0=new RegExp("^"+N0+U0+O0+F0+"$"),k0=["material","materials","bones","map"],su=class{constructor(e,t,n){let i=n||Qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Qt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(H0,"")}static parseTrackName(e){let t=B0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);k0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;mt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qt.Composite=su;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var zu=class zu{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};zu.prototype.isMatrix2=!0;var ru=zu;function Ou(s,e,t,n){let i=G0(n);switch(t){case Su:return s*e;case bl:return s*e/i.components*i.byteLength;case Tl:return s*e/i.components*i.byteLength;case Ts:return s*e*2/i.components*i.byteLength;case Rl:return s*e*2/i.components*i.byteLength;case bu:return s*e*3/i.components*i.byteLength;case Ri:return s*e*4/i.components*i.byteLength;case wl:return s*e*4/i.components*i.byteLength;case Ko:case $o:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jo:case Qo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Cl:case Il:return Math.max(s,16)*Math.max(e,8)/4;case Al:case Pl:return Math.max(s,8)*Math.max(e,8)/2;case Ll:case Hl:case Nl:case Ul:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dl:case ea:case Ol:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case jl:case Ql:case ec:return Math.ceil(s/4)*Math.ceil(e/4)*16;case tc:case nc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ta:case ic:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function G0(s){switch(s){case qn:case Eu:return{byteLength:1,components:1};case Gr:case _u:case Ti:return{byteLength:2,components:1};case Ml:case Sl:return{byteLength:2,components:4};case bi:case yl:case pi:return{byteLength:4,components:1};case yu:case Mu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vf(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function V0(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var W0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X0=`#ifdef USE_ALPHAHASH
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
#endif`,q0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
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
#endif`,$0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j0=`#ifdef USE_BATCHING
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
#endif`,Q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fm=`#define PI 3.141592653589793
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
} // validated`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Em="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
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
#endif`,Gm=`uniform sampler2D dfgLUT;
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
}`,zm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qm=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ig=`#if defined( USE_MORPHCOLORS )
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
#endif`,sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`#ifdef USE_MORPHTARGETS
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
#endif`,og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,dg=`#ifdef USE_NORMALMAP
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
#endif`,fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,Cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Lg=`#ifdef USE_SKINNING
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
#endif`,Hg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Og=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wg=`uniform sampler2D t2D;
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
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform float backgroundBlurriness;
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
}`,Yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,$g=`#define DISTANCE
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
}`,jg=`#define DISTANCE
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
}`,Qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`uniform float scale;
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
}`,nv=`uniform vec3 diffuse;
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
}`,iv=`#include <common>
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#define LAMBERT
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
}`,ov=`#define LAMBERT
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
}`,av=`#define MATCAP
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
}`,lv=`#define MATCAP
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
}`,cv=`#define NORMAL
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
}`,uv=`#define NORMAL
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
}`,hv=`#define PHONG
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
}`,dv=`#define PHONG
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
}`,fv=`#define STANDARD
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
}`,pv=`#define STANDARD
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
}`,mv=`#define TOON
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
}`,gv=`#define TOON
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
}`,vv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,_v=`uniform vec3 color;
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
}`,yv=`uniform float rotation;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:W0,alphahash_pars_fragment:X0,alphamap_fragment:q0,alphamap_pars_fragment:Y0,alphatest_fragment:Z0,alphatest_pars_fragment:J0,aomap_fragment:K0,aomap_pars_fragment:$0,batching_pars_vertex:j0,batching_vertex:Q0,begin_vertex:em,beginnormal_vertex:tm,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:am,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:um,color_pars_vertex:hm,color_vertex:dm,common:fm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:vm,emissivemap_pars_fragment:xm,colorspace_fragment:Em,colorspace_pars_fragment:_m,envmap_fragment:ym,envmap_common_pars_fragment:Mm,envmap_pars_fragment:Sm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Nm,envmap_vertex:Tm,fog_vertex:Rm,fog_pars_vertex:wm,fog_fragment:Am,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Im,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Hm,lights_pars_begin:Dm,lights_toon_fragment:Um,lights_toon_pars_fragment:Om,lights_phong_fragment:Fm,lights_phong_pars_fragment:Bm,lights_physical_fragment:km,lights_physical_pars_fragment:Gm,lights_fragment_begin:zm,lights_fragment_maps:Vm,lights_fragment_end:Wm,lightprobes_pars_fragment:Xm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Jm,map_fragment:Km,map_pars_fragment:$m,map_particle_fragment:jm,map_particle_pars_fragment:Qm,metalnessmap_fragment:eg,metalnessmap_pars_fragment:tg,morphinstance_vertex:ng,morphcolor_vertex:ig,morphnormal_vertex:sg,morphtarget_pars_vertex:rg,morphtarget_vertex:og,normal_fragment_begin:ag,normal_fragment_maps:lg,normal_pars_fragment:cg,normal_pars_vertex:ug,normal_vertex:hg,normalmap_pars_fragment:dg,clearcoat_normal_fragment_begin:fg,clearcoat_normal_fragment_maps:pg,clearcoat_pars_fragment:mg,iridescence_pars_fragment:gg,opaque_fragment:vg,packing:xg,premultiplied_alpha_fragment:Eg,project_vertex:_g,dithering_fragment:yg,dithering_pars_fragment:Mg,roughnessmap_fragment:Sg,roughnessmap_pars_fragment:bg,shadowmap_pars_fragment:Tg,shadowmap_pars_vertex:Rg,shadowmap_vertex:wg,shadowmask_pars_fragment:Ag,skinbase_vertex:Cg,skinning_pars_vertex:Pg,skinning_vertex:Ig,skinnormal_vertex:Lg,specularmap_fragment:Hg,specularmap_pars_fragment:Dg,tonemapping_fragment:Ng,tonemapping_pars_fragment:Ug,transmission_fragment:Og,transmission_pars_fragment:Fg,uv_pars_fragment:Bg,uv_pars_vertex:kg,uv_vertex:Gg,worldpos_vertex:zg,background_vert:Vg,background_frag:Wg,backgroundCube_vert:Xg,backgroundCube_frag:qg,cube_vert:Yg,cube_frag:Zg,depth_vert:Jg,depth_frag:Kg,distance_vert:$g,distance_frag:jg,equirect_vert:Qg,equirect_frag:ev,linedashed_vert:tv,linedashed_frag:nv,meshbasic_vert:iv,meshbasic_frag:sv,meshlambert_vert:rv,meshlambert_frag:ov,meshmatcap_vert:av,meshmatcap_frag:lv,meshnormal_vert:cv,meshnormal_frag:uv,meshphong_vert:hv,meshphong_frag:dv,meshphysical_vert:fv,meshphysical_frag:pv,meshtoon_vert:mv,meshtoon_frag:gv,points_vert:vv,points_frag:xv,shadow_vert:Ev,shadow_frag:_v,sprite_vert:yv,sprite_frag:Mv},Ye={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},Gi={basic:{uniforms:Dn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Dn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Dn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Dn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Dn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Dn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Dn([Ye.points,Ye.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Dn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Dn([Ye.common,Ye.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Dn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Dn([Ye.sprite,Ye.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:Dn([Ye.common,Ye.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:Dn([Ye.lights,Ye.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Gi.physical={uniforms:Dn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var rc={r:0,b:0,g:0},Sv=new Ft,xf=new Et;xf.set(-1,0,0,0,1,0,0,0,1);function bv(s,e,t,n,i,r){let o=new Ne(0),a=i===!0?0:1,l,c,u=null,d=0,h=null;function f(E){let y=E.isScene===!0?E.background:null;if(y&&y.isTexture){let _=E.backgroundBlurriness>0;y=e.get(y,_)}return y}function g(E){let y=!1,_=f(E);_===null?p(o,a):_&&_.isColor&&(p(_,1),y=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(E,y){let _=f(y);_&&_.isCubeTexture?(c===void 0&&(c=new Z(new At(1,1,1),new qt({name:"BackgroundCubeMaterial",uniforms:er(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xf),c.material.toneMapped=Ht.getTransfer(_.colorSpace)!==kt,(u!==_||d!==_.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Z(new yn(2,2),new qt({name:"BackgroundMaterial",uniforms:er(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ht.getTransfer(_.colorSpace)!==kt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,h=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,y){E.getRGB(rc,Du(s)),t.buffers.color.setClear(rc.r,rc.g,rc.b,y,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(E,y=1){o.set(E),a=y,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,p(o,a)},render:g,addToRenderList:x,dispose:m}}function Tv(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,o=!1;function a(A,H,O,L,F){let Y=!1,G=d(A,L,O,H);r!==G&&(r=G,c(r.object)),Y=f(A,L,O,F),Y&&g(A,L,O,F),F!==null&&e.update(F,s.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,_(A,H,O,L),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return s.createVertexArray()}function c(A){return s.bindVertexArray(A)}function u(A){return s.deleteVertexArray(A)}function d(A,H,O,L){let F=L.wireframe===!0,Y=n[H.id];Y===void 0&&(Y={},n[H.id]=Y);let G=A.isInstancedMesh===!0?A.id:0,se=Y[G];se===void 0&&(se={},Y[G]=se);let J=se[O.id];J===void 0&&(J={},se[O.id]=J);let W=J[F];return W===void 0&&(W=h(l()),J[F]=W),W}function h(A){let H=[],O=[],L=[];for(let F=0;F<t;F++)H[F]=0,O[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:O,attributeDivisors:L,object:A,attributes:{},index:null}}function f(A,H,O,L){let F=r.attributes,Y=H.attributes,G=0,se=O.getAttributes();for(let J in se)if(se[J].location>=0){let ne=F[J],me=Y[J];if(me===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(me=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(me=A.instanceColor)),ne===void 0||ne.attribute!==me||me&&ne.data!==me.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function g(A,H,O,L){let F={},Y=H.attributes,G=0,se=O.getAttributes();for(let J in se)if(se[J].location>=0){let ne=Y[J];ne===void 0&&(J==="instanceMatrix"&&A.instanceMatrix&&(ne=A.instanceMatrix),J==="instanceColor"&&A.instanceColor&&(ne=A.instanceColor));let me={};me.attribute=ne,ne&&ne.data&&(me.data=ne.data),F[J]=me,G++}r.attributes=F,r.attributesNum=G,r.index=L}function x(){let A=r.newAttributes;for(let H=0,O=A.length;H<O;H++)A[H]=0}function p(A){m(A,0)}function m(A,H){let O=r.newAttributes,L=r.enabledAttributes,F=r.attributeDivisors;O[A]=1,L[A]===0&&(s.enableVertexAttribArray(A),L[A]=1),F[A]!==H&&(s.vertexAttribDivisor(A,H),F[A]=H)}function E(){let A=r.newAttributes,H=r.enabledAttributes;for(let O=0,L=H.length;O<L;O++)H[O]!==A[O]&&(s.disableVertexAttribArray(O),H[O]=0)}function y(A,H,O,L,F,Y,G){G===!0?s.vertexAttribIPointer(A,H,O,F,Y):s.vertexAttribPointer(A,H,O,L,F,Y)}function _(A,H,O,L){x();let F=L.attributes,Y=O.getAttributes(),G=H.defaultAttributeValues;for(let se in Y){let J=Y[se];if(J.location>=0){let W=F[se];if(W===void 0&&(se==="instanceMatrix"&&A.instanceMatrix&&(W=A.instanceMatrix),se==="instanceColor"&&A.instanceColor&&(W=A.instanceColor)),W!==void 0){let ne=W.normalized,me=W.itemSize,he=e.get(W);if(he===void 0)continue;let X=he.buffer,re=he.type,_e=he.bytesPerElement,Me=re===s.INT||re===s.UNSIGNED_INT||W.gpuType===yl;if(W.isInterleavedBufferAttribute){let xe=W.data,ze=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,ht=W.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ee=0;Ee<J.locationSize;Ee++)m(J.location+Ee,xe.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ee=0;Ee<J.locationSize;Ee++)p(J.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Ee=0;Ee<J.locationSize;Ee++)y(J.location+Ee,me/J.locationSize,re,ne,ze*_e,(ht+me/J.locationSize*Ee)*_e,Me)}else{if(W.isInstancedBufferAttribute){for(let xe=0;xe<J.locationSize;xe++)m(J.location+xe,W.meshPerAttribute);A.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let xe=0;xe<J.locationSize;xe++)p(J.location+xe);s.bindBuffer(s.ARRAY_BUFFER,X);for(let xe=0;xe<J.locationSize;xe++)y(J.location+xe,me/J.locationSize,re,ne,me*_e,me/J.locationSize*xe*_e,Me)}}else if(G!==void 0){let ne=G[se];if(ne!==void 0)switch(ne.length){case 2:s.vertexAttrib2fv(J.location,ne);break;case 3:s.vertexAttrib3fv(J.location,ne);break;case 4:s.vertexAttrib4fv(J.location,ne);break;default:s.vertexAttrib1fv(J.location,ne)}}}}E()}function T(){P();for(let A in n){let H=n[A];for(let O in H){let L=H[O];for(let F in L){let Y=L[F];for(let G in Y)u(Y[G].object),delete Y[G];delete L[F]}}delete n[A]}}function S(A){if(n[A.id]===void 0)return;let H=n[A.id];for(let O in H){let L=H[O];for(let F in L){let Y=L[F];for(let G in Y)u(Y[G].object),delete Y[G];delete L[F]}}delete n[A.id]}function v(A){for(let H in n){let O=n[H];for(let L in O){let F=O[L];if(F[A.id]===void 0)continue;let Y=F[A.id];for(let G in Y)u(Y[G].object),delete Y[G];delete F[A.id]}}}function M(A){for(let H in n){let O=n[H],L=A.isInstancedMesh===!0?A.id:0,F=O[L];if(F!==void 0){for(let Y in F){let G=F[Y];for(let se in G)u(G[se].object),delete G[se];delete F[Y]}delete O[L],Object.keys(O).length===0&&delete n[H]}}}function P(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:E}}function Rv(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function wv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Ri&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===Ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==qn&&v!==pi&&!M&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ut("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:E,maxVaryings:y,maxFragmentUniforms:_,maxSamples:T,samples:S}}function Av(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Mi,a=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||g===null||g.length===0||r&&!p)r?u(null):c();else{let E=r?0:n,y=E*4,_=m.clippingState||null;l.value=_,_=u(g,h,y,f);for(let T=0;T!==y;++T)_[T]=t[T];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=f+x*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(d[y]).applyMatrix4(E,a),o.normal.toArray(p,_),p[_+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var ra=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ro(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new At(5,5,5),r=new qt({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Js});r.uniforms.tEquirect.value=t;let o=new Z(i,r),a=t.minFilter;return t.minFilter===rs&&(t.minFilter=mn),new Fr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Jd=256,Cv=3,Pv=20,Ef=256,_f=16,Iv=3,Lv=new C,Hv=new Ne,Vr=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fr(1,10,null),this._boxMesh=new Z(new At(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Lv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Hv));let p=new Fr(n,i,u);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$d(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jd,Iu(e))}_fromTexture(e,t){e.mapping===$s||e.mapping===kr?this._setSize(e.image.length===0?Jd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Kd(e,!1,!1),n=Math.log2(e)-Cv;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$s||e.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$d()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dv(),this._integrationMaterial=Nv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_f);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Iv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Ef*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Uv());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Kd(s,e,t){return new ra(s,{minFilter:rs,generateMipmaps:e,type:Ti,colorSpace:vo,depthBuffer:t})}function oa(s,e,t){return new qt({name:s,uniforms:e,vertexShader:Ct.cube_vert,fragmentShader:t,side:Gn,blending:Js,depthTest:!1,depthWrite:!1})}function Dv(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ef}u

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
	`)}function Nv(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_f}},`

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
	`)}function Uv(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pv}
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
	`)}function $d(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jd(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ov(s){let e=new WeakMap,t=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===xl||f===El)if(e.has(h)){let g=e.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new ra(g.height);return x.fromEquirectangularTexture(s,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===xl||f===El,x=f===$s||f===kr;if(g||x){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Vr(s)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let E=h.image;return g&&E&&E.height>0||x&&E&&l(E)?(n===null&&(n=new Vr(s)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===xl?h.mapping=$s:f===El&&(h.mapping=kr),h}function l(h){let f=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Fv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Vs("WebGLRenderer: "+n+" extension not supported."),i}}}function Bv(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let x=r.get(g);x&&(e.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(g){let x=g.attributes;for(let p in x)e.update(x[p],s.ARRAY_BUFFER)}function d(g){let x=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let E=x!==null?x.array.length:p.array.length/3-1,y=p.count>=65535?So:Mo,_=new y(Math.ceil(E/3)*6,1),T=_.array;if(x!==null){let v=x.array;m=x.version;for(let M=0,P=0;M<E;M+=3){let R=v[M+0],A=v[M+1],H=v[M+2];T[P++]=R,T[P++]=A,T[P++]=A,T[P++]=H,T[P++]=H,T[P++]=R}}else{m=p.version;for(let v=0,M=0;v<E;v+=3){let P=v+0,R=v+1,A=v+2;T[M++]=P,T[M++]=R,T[M++]=R,T[M++]=A,T[M++]=A,T[M++]=P}}_.version=m;let S=r.get(g);S&&e.remove(S),r.set(g,_)}function h(g){let x=r.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in i){let x=i[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function kv(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*o),t.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*o,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=h[p];t.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Gv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:mt("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function zv(s,e,t){let n=new WeakMap,i=new on;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let P=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*T*4*d),v=new _o(S,_,T,d);v.type=pi,v.needsUpdate=!0;let M=y*4;for(let R=0;R<d;R++){let A=p[R],H=m[R],O=E[R],L=_*T*4*R;for(let F=0;F<A.count;F++){let Y=F*M;f===!0&&(i.fromBufferAttribute(A,F),S[L+Y+0]=i.x,S[L+Y+1]=i.y,S[L+Y+2]=i.z,S[L+Y+3]=0),g===!0&&(i.fromBufferAttribute(H,F),S[L+Y+4]=i.x,S[L+Y+5]=i.y,S[L+Y+6]=i.z,S[L+Y+7]=0),x===!0&&(i.fromBufferAttribute(O,F),S[L+Y+8]=i.x,S[L+Y+9]=i.y,S[L+Y+10]=i.z,S[L+Y+11]=O.itemSize===4?i.w:1)}}h={count:d,texture:v,size:new be(_,T)},n.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function Vv(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Wv={[du]:"LINEAR_TONE_MAPPING",[fu]:"REINHARD_TONE_MAPPING",[pu]:"CINEON_TONE_MAPPING",[Zo]:"ACES_FILMIC_TONE_MAPPING",[gu]:"AGX_TONE_MAPPING",[vu]:"NEUTRAL_TONE_MAPPING",[mu]:"CUSTOM_TONE_MAPPING"};function Xv(s,e,t,n,i,r){let o=new Pn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new ot;u.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ct([0,2,0,0,2,0],2));let d=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Z(u,d),f=new Zs(-1,1,1,-1,0,1),g=null,x=null,p=!1,m,E=null,y=[],_=!1;this.setSize=function(T,S){o.setSize(T,S),a!==null&&a.setSize(T,S),l!==null&&l.setSize(T,S);for(let v=0;v<y.length;v++){let M=y[v];M.setSize&&M.setSize(T,S)}},this.setEffects=function(T){y=T,_=y.length>0&&y[0].isRenderPass===!0;let S=o.width,v=o.height;y.length>0&&a===null&&(a=new Pn(S,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new Pn(S,v,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&y.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new is(S,v),r===!0&&(c.format=os,c.type=js)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<y.length;P++){let R=y[P];R.setSize&&R.setSize(S,v),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,S){if(p||T.toneMapping===Bi&&y.length===0)return!1;if(E=S,S!==null){let v=S.width,M=S.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return _===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=Bi,!0},this.hasRenderPass=function(){return _},this.end=function(T,S){T.toneMapping=m,p=!0;let v=o,M=a;for(let P=0;P<y.length;P++){let R=y[P];R.enabled!==!1&&(R.render(T,M,v,S),R.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(g!==T.outputColorSpace||x!==T.toneMapping){g=T.outputColorSpace,x=T.toneMapping,d.defines={},Ht.getTransfer(g)===kt&&(d.defines.SRGB_TRANSFER="");let P=Wv[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(E),T.render(h,f),E=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var yf=new kn,Mf=new is(1,1),Sf=new wo(1),bf=new _o,Tf=new Ka,Rf=new Ro,Qd=[],ef=[],tf=new Float32Array(16),nf=new Float32Array(9),sf=new Float32Array(4);function Wr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Qd[i];if(r===void 0&&(r=new Float32Array(i),Qd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function gn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function vn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function lc(s,e){let t=ef[e];t===void 0&&(t=new Int32Array(e),ef[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function qv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Yv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2fv(this.addr,e),vn(t,e)}}function Zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;s.uniform3fv(this.addr,e),vn(t,e)}}function Jv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4fv(this.addr,e),vn(t,e)}}function Kv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;sf.set(n),s.uniformMatrix2fv(this.addr,!1,sf),vn(t,n)}}function $v(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;nf.set(n),s.uniformMatrix3fv(this.addr,!1,nf),vn(t,n)}}function jv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;tf.set(n),s.uniformMatrix4fv(this.addr,!1,tf),vn(t,n)}}function Qv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function ex(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2iv(this.addr,e),vn(t,e)}}function tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3iv(this.addr,e),vn(t,e)}}function nx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4iv(this.addr,e),vn(t,e)}}function ix(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function sx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2uiv(this.addr,e),vn(t,e)}}function rx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3uiv(this.addr,e),vn(t,e)}}function ox(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4uiv(this.addr,e),vn(t,e)}}function cc(s){return s.version===0&&(s.compareFunction=wu,s.needsUpdate=!0),s}function ax(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=cc(Mf):r=yf,t.setTexture2D(e||r,i)}function lx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Tf,i)}function cx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=cc(Sf):r=Rf,t.setTextureCube(e||r,i)}function ux(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||bf,i)}function hx(s){switch(s){case 5126:return qv;case 35664:return Yv;case 35665:return Zv;case 35666:return Jv;case 35674:return Kv;case 35675:return $v;case 35676:return jv;case 5124:case 35670:return Qv;case 35667:case 35671:return ex;case 35668:case 35672:return tx;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return ux}}function dx(s,e){s.uniform1fv(this.addr,e)}function fx(s,e){let t=Wr(e,this.size,2);s.uniform2fv(this.addr,t)}function px(s,e){let t=Wr(e,this.size,3);s.uniform3fv(this.addr,t)}function mx(s,e){let t=Wr(e,this.size,4);s.uniform4fv(this.addr,t)}function gx(s,e){let t=Wr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function vx(s,e){let t=Wr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function xx(s,e){let t=Wr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ex(s,e){s.uniform1iv(this.addr,e)}function _x(s,e){s.uniform2iv(this.addr,e)}function yx(s,e){s.uniform3iv(this.addr,e)}function Mx(s,e){s.uniform4iv(this.addr,e)}function Sx(s,e){s.uniform1uiv(this.addr,e)}function bx(s,e){s.uniform2uiv(this.addr,e)}function Tx(s,e){s.uniform3uiv(this.addr,e)}function Rx(s,e){s.uniform4uiv(this.addr,e)}function wx(s,e,t){let n=this.cache,i=e.length,r=lc(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=cc(Mf):o=yf;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function Ax(s,e,t){let n=this.cache,i=e.length,r=lc(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Tf,r[o])}function Cx(s,e,t){let n=this.cache,i=e.length,r=lc(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=cc(Sf):o=Rf;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function Px(s,e,t){let n=this.cache,i=e.length,r=lc(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||bf,r[o])}function Ix(s){switch(s){case 5126:return dx;case 35664:return fx;case 35665:return px;case 35666:return mx;case 35674:return gx;case 35675:return vx;case 35676:return xx;case 5124:case 35670:return Ex;case 35667:case 35671:return _x;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return bx;case 36295:return Tx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Px}}var Xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hx(t.type)}},qu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ix(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function rf(s,e){s.seq.push(e),s.map[e.id]=e}function Lx(s,e,t){let n=s.name,i=n.length;for(Vu.lastIndex=0;;){let r=Vu.exec(n),o=Vu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){rf(t,c===void 0?new Xu(a,s,e):new qu(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Yu(a),rf(t,d)),t=d}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Lx(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function of(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Hx=37297,Dx=0;function Nx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var af=new Et;function Ux(s){Ht._getMatrix(af,Ht.workingColorSpace,s);let e=`mat3( ${af.elements.map(t=>t.toFixed(4))} )`;switch(Ht.getTransfer(s)){case xo:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function lf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Nx(s.getShaderSource(e),a)}else return r}function Ox(s,e){let t=Ux(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fx={[du]:"Linear",[fu]:"Reinhard",[pu]:"Cineon",[Zo]:"ACESFilmic",[gu]:"AgX",[vu]:"Neutral",[mu]:"Custom"};function Bx(s,e){let t=Fx[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oc=new C;function kx(){Ht.getLuminanceCoefficients(oc);let s=oc.x.toFixed(4),e=oc.y.toFixed(4),t=oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function zx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Vx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function sa(s){return s!==""}function cf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function uf(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(s){return s.replace(Wx,Xx)}function Xx(s,e){let t=Ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zu(t)}var qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(s){return s.replace(qx,Yx)}function Yx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function df(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Zx={[Yo]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function Jx(s){return Zx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kx={[kr]:"ENVMAP_MODE_REFRACTION"};function $x(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Kx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jx={[hu]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};function Qx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":jx[s.combine]||"ENVMAP_BLENDING_NONE"}function eE(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Jx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=$x(t),d=Qx(t),h=Gx(t),f=zx(r),g=i.createProgram(),x,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sa).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(sa).join(`
`),p.length>0&&(p+=`
`)):(x=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),p=[df(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bi?"#define TONE_MAPPING":"",t.toneMapping!==Bi?Ct.tonemapping_pars_fragment:"",t.toneMapping!==Bi?Bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Ox("linearToOutputTexel",t.outputColorSpace),kx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),o=Zu(o),o=cf(o,t),o=uf(o,t),a=Zu(a),a=cf(a,t),a=uf(a,t),o=hf(o),a=hf(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=m+x+o,y=m+p+a,_=of(i,i.VERTEX_SHADER,E),T=of(i,i.FRAGMENT_SHADER,y);i.attachShader(g,_),i.attachShader(g,T),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(R){if(s.debug.checkShaderErrors){let A=i.getProgramInfoLog(g)||"",H=i.getShaderInfoLog(_)||"",O=i.getShaderInfoLog(T)||"",L=A.trim(),F=H.trim(),Y=O.trim(),G=!0,se=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,_,T);else{let J=lf(i,_,"vertex"),W=lf(i,T,"fragment");mt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+J+`
`+W)}else L!==""?ut("WebGLProgram: Program Info Log:",L):(F===""||Y==="")&&(se=!1);se&&(R.diagnostics={runnable:G,programLog:L,vertexShader:{log:F,prefix:x},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(_),i.deleteShader(T),v=new zr(i,g),M=Vx(i,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(g,Hx)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=T,this}var tE=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ku(e),t.set(e,n)),n}},Ku=class{constructor(e){this.id=tE++,this.code=e,this.usedTimes=0}};function nE(s){return s===Ts||s===ea||s===ta}function iE(s,e,t,n,i,r){let o=new yo,a=new Ju,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,P,R,A,H){let O=R.fog,L=A.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,G=e.get(v.envMap||F,Y),se=h[v.type],J=n.precision;v.precision!==null&&(J=n.getMaxPrecision(v.precision),J!==v.precision&&ut("WebGLProgram.getParameters:",v.precision,"not supported, using",J,"instead."));let W=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ne=W!==void 0?W.length:0,me=0;L.morphAttributes.position!==void 0&&(me=1),L.morphAttributes.normal!==void 0&&(me=2),L.morphAttributes.color!==void 0&&(me=3);let he,X,re,_e;if(se){let Xe=Gi[se];he=Xe.vertexShader,X=Xe.fragmentShader}else{he=v.vertexShader,X=v.fragmentShader;let Xe=a.getVertexShaderStage(v),Dt=a.getFragmentShaderStage(v);a.update(v,Xe,Dt),re=Xe.id,_e=Dt.id}let Me=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),ze=A.isInstancedMesh===!0,ht=A.isBatchedMesh===!0,Ee=!!v.map,Ie=!!v.matcap,Ue=!!G,ee=Ue&&G.isPMREMTexture===!0,K=!!v.aoMap,B=!!v.lightMap,k=!!v.bumpMap&&v.wireframe===!1,te=!!v.normalMap,ge=!!v.displacementMap,pe=!!v.emissiveMap,De=!!v.metalnessMap,Be=!!v.roughnessMap,Ve=v.anisotropy>0,D=v.clearcoat>0,tt=v.diffuseRoughness>0,Ze=v.dispersion>0,dt=v.retroreflectivity>0,ye=v.iridescence>0,Tt=v.sheen>0,$e=v.transmission>0,Qe=Ve&&!!v.anisotropyMap,I=D&&!!v.clearcoatMap,w=D&&!!v.clearcoatNormalMap,Q=D&&!!v.clearcoatRoughnessMap,ve=tt&&!!v.diffuseRoughnessMap,ce=ye&&!!v.iridescenceMap,we=ye&&!!v.iridescenceThicknessMap,He=Tt&&!!v.sheenColorMap,le=Tt&&!!v.sheenRoughnessMap,oe=!!v.specularMap,Pe=!!v.specularColorMap,N=!!v.specularIntensityMap,de=$e&&!!v.transmissionMap,ae=$e&&!!v.thicknessMap,Oe=!!v.gradientMap,Ae=!!v.alphaMap,Le=v.alphaTest>0,je=!!v.alphaHash,_t=!!v.extensions,Te=Bi;v.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Te=s.toneMapping);let nt=ee?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,vt={shaderID:se,shaderType:v.type,shaderName:v.name,vertexShader:he,fragmentShader:X,defines:v.defines,customVertexShaderID:re,customFragmentShaderID:_e,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:J,batching:ht,batchingColor:ht&&A._colorsTexture!==null,instancing:ze,instancingColor:ze&&A.instanceColor!==null,instancingMorph:ze&&A.morphTexture!==null,outputColorSpace:Me===null?s.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Ht.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ee,matcap:Ie,envMap:Ue,envMapMode:Ue&&G.mapping,envMapPMREM:ee,envMapMaxLod:ee?nt.length-1:null,envMapSize:ee?nt[0].width:null,aoMap:K,lightMap:B,bumpMap:k,normalMap:te,displacementMap:ge,emissiveMap:pe,normalMapObjectSpace:te&&v.normalMapType===wd,normalMapTangentSpace:te&&v.normalMapType===sc,packedNormalMap:te&&v.normalMapType===sc&&nE(v.normalMap.format),metalnessMap:De,roughnessMap:Be,anisotropy:Ve,anisotropyMap:Qe,clearcoat:D,clearcoatMap:I,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:tt,diffuseRoughnessMap:ve,dispersion:Ze,retroreflection:dt,iridescence:ye,iridescenceMap:ce,iridescenceThicknessMap:we,sheen:Tt,sheenColorMap:He,sheenRoughnessMap:le,specularMap:oe,specularColorMap:Pe,specularIntensityMap:N,transmission:$e,transmissionMap:de,thicknessMap:ae,gradientMap:Oe,opaque:v.transparent===!1&&v.blending===In&&v.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Le,alphaHash:je,combine:v.combine,mapUv:Ee&&f(v.map.channel),aoMapUv:K&&f(v.aoMap.channel),lightMapUv:B&&f(v.lightMap.channel),bumpMapUv:k&&f(v.bumpMap.channel),normalMapUv:te&&f(v.normalMap.channel),displacementMapUv:ge&&f(v.displacementMap.channel),emissiveMapUv:pe&&f(v.emissiveMap.channel),metalnessMapUv:De&&f(v.metalnessMap.channel),roughnessMapUv:Be&&f(v.roughnessMap.channel),anisotropyMapUv:Qe&&f(v.anisotropyMap.channel),clearcoatMapUv:I&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:He&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:le&&f(v.sheenRoughnessMap.channel),specularMapUv:oe&&f(v.specularMap.channel),specularColorMapUv:Pe&&f(v.specularColorMap.channel),specularIntensityMapUv:N&&f(v.specularIntensityMap.channel),transmissionMapUv:de&&f(v.transmissionMap.channel),thicknessMapUv:ae&&f(v.thicknessMap.channel),alphaMapUv:Ae&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(te||Ve),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(Ee||Ae),fog:!!O,useFog:v.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&te===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:me,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:H.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:Te,decodeVideoTexture:Ee&&v.map.isVideoTexture===!0&&Ht.getTransfer(v.map.colorSpace)===kt,decodeVideoTextureEmissive:pe&&v.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(v.emissiveMap.colorSpace)===kt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===pt,flipSided:v.side===Gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:_t&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_t&&v.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)M.push(P),M.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(M,v),m(M,v),M.push(s.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function E(v){let M=h[v.type],P;if(M){let R=Gi[M];P=qd.clone(R.uniforms)}else P=v.uniforms;return P}function y(v,M){let P=u.get(M);return P!==void 0?++P.usedTimes:(P=new eE(s,M,v,i),c.push(P),u.set(M,P)),P}function _(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:E,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:c,dispose:S}}function sE(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function rE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function ff(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function pf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,x,p,m){let E=s[e];return E===void 0?(E={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:m},s[e]=E):(E.id=h.id,E.object=h,E.geometry=f,E.material=g,E.materialVariant=o(h),E.groupOrder=x,E.renderOrder=h.renderOrder,E.z=p,E.group=m),e++,E}function l(h,f,g,x,p,m,E){E.reversedDepth===!0&&(p=-p);let y=a(h,f,g,x,p,m);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):t.push(y)}function c(h,f,g,x,p,m){let E=a(h,f,g,x,p,m);g.transmission>0?n.unshift(E):g.transparent===!0?i.unshift(E):t.unshift(E)}function u(h,f){t.length>1&&t.sort(h||rE),n.length>1&&n.sort(f||ff),i.length>1&&i.sort(f||ff)}function d(){for(let h=e,f=s.length;h<f;h++){let g=s[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function oE(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new pf,s.set(n,[o])):i>=r.length?(o=new pf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function aE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new Ne};break;case"SpotLight":t={position:new C,direction:new C,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function lE(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var cE=0;function uE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function hE(s){let e=new aE,t=lE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let i=new C,r=new Ft,o=new Ft;function a(c){let u=0,d=0,h=0;for(let H=0;H<9;H++)n.probe[H].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,E=0,y=0,_=0,T=0,S=0,v=0,M=0,P=0,R=0;c.sort(uE);for(let H=0,O=c.length;H<O;H++){let L=c[H],F=L.color,Y=L.intensity,G=L.distance,se=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ts?se=L.shadow.map.texture:se=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*Y,d+=F.g*Y,h+=F.b*Y;else if(L.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(L.sh.coefficients[J],Y);R++}else if(L.isSunLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,ne=t.get(L);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=ne,n.sunShadowMap[g]=se;let me=W.getViewportCount();for(let he=0;he<me;he++)n.sunShadowMatrix[x+he]=W.getMatrix(he),n.sunShadowCascade[x+he]=W._cascadeData[he];x+=me,g++}n.sun[f]=J,f++}else if(L.isDirectionalLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,ne=t.get(L);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,n.directionalShadow[p]=ne,n.directionalShadowMap[p]=se,n.directionalShadowMatrix[p]=L.shadow.matrix,T++}n.directional[p]=J,p++}else if(L.isSpotLight){let J=e.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(F).multiplyScalar(Y),J.distance=G,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,n.spot[E]=J;let W=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,W.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[E]=W.matrix,L.castShadow){let ne=t.get(L);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,n.spotShadow[E]=ne,n.spotShadowMap[E]=se,v++}E++}else if(L.isRectAreaLight){let J=e.get(L);J.color.copy(F).multiplyScalar(Y),J.halfWidth.set(L.width*.5,0,0),J.halfHeight.set(0,L.height*.5,0),n.rectArea[y]=J,y++}else if(L.isPointLight){let J=e.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let W=L.shadow,ne=t.get(L);ne.shadowIntensity=W.intensity,ne.shadowBias=W.bias,ne.shadowNormalBias=W.normalBias,ne.shadowRadius=W.radius,ne.shadowMapSize=W.mapSize,ne.shadowCameraNear=W.camera.near,ne.shadowCameraFar=W.camera.far,n.pointShadow[m]=ne,n.pointShadowMap[m]=se,n.pointShadowMatrix[m]=L.shadow.matrix,S++}n.point[m]=J,m++}else if(L.isHemisphereLight){let J=e.get(L);J.skyColor.copy(L.color).multiplyScalar(Y),J.groundColor.copy(L.groundColor).multiplyScalar(Y),n.hemi[_]=J,_++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ye.LTC_FLOAT_1,n.rectAreaLTC2=Ye.LTC_FLOAT_2):(n.rectAreaLTC1=Ye.LTC_HALF_1,n.rectAreaLTC2=Ye.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let A=n.hash;(A.sunLength!==f||A.directionalLength!==p||A.pointLength!==m||A.spotLength!==E||A.rectAreaLength!==y||A.hemiLength!==_||A.numSunShadows!==g||A.numDirectionalShadows!==T||A.numPointShadows!==S||A.numSpotShadows!==v||A.numSpotMaps!==M||A.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=E,n.rectArea.length=y,n.point.length=m,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,A.sunLength=f,A.directionalLength=p,A.pointLength=m,A.spotLength=E,A.rectAreaLength=y,A.hemiLength=_,A.numSunShadows=g,A.numDirectionalShadows=T,A.numPointShadows=S,A.numSpotShadows=v,A.numSpotMaps=M,A.numLightProbes=R,n.version=cE++)}function l(c,u){let d=0,h=0,f=0,g=0,x=0,p=0,m=u.matrixWorldInverse;for(let E=0,y=c.length;E<y;E++){let _=c[E];if(_.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),d++}else if(_.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),h++}else if(_.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(m),g++}else if(_.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(_.width*.5,0,0),T.halfHeight.set(0,_.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(_.matrixWorld),T.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(_.matrixWorld),T.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:n}}function mf(s){let e=new hE(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function dE(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new mf(s),e.set(i,[a])):r>=o.length?(a=new mf(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var fE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pE=`uniform sampler2D shadow_pass;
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
}`,mE=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],gE=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],gf=new Ft,ia=new C,Wu=new C;function vE(s,e,t){let n=new Es,i=new be,r=new be,o=new on,a=new sl,l=new rl,c={},u=t.maxTextureSize,d={[bs]:Gn,[Gn]:bs,[pt]:pt},h=new qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:fE,fragmentShader:pE}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new ot;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Z(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yo;let m=this.type;this.render=function(S,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===sd&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Yo);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),A=s.getActiveMipmapLevel(),H=s.state;H.setBlending(Js),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let O=m!==this.type;O&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(F=>F.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,F=S.length;L<F;L++){let Y=S[L],G=Y.shadow;if(G===void 0){ut("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let se=G.getFrameExtents();i.multiply(se),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/se.x),i.x=r.x*se.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/se.y),i.y=r.y*se.y,G.mapSize.y=r.y));let J=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=J,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Br){if(Y.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Pn(i.x,i.y,{format:Ts,type:Ti,minFilter:mn,magFilter:mn,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new is(i.x,i.y,pi),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=ts,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=En,G.map.depthTexture.magFilter=En}else Y.isPointLight?(G.map=new ra(i.x),G.map.depthTexture=new wo(i.x,bi)):(G.map=new Pn(i.x,i.y),G.map.depthTexture=new is(i.x,i.y,bi)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=ts,this.type===Yo?(G.map.depthTexture.compareFunction=J?Ru:Tu,G.map.depthTexture.minFilter=mn,G.map.depthTexture.magFilter=mn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=En,G.map.depthTexture.magFilter=En);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==i.x||G.map.height!==i.y)&&G.map.setSize(i.x,i.y);let W=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,M);let ne=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let me=0;me<W;me++){let he=G.getCamera(me);if(Y.isPointLight){let X=G.camera,re=G.matrix,_e=Y.distance||X.far;_e!==X.far&&(X.far=_e,X.updateProjectionMatrix()),ia.setFromMatrixPosition(Y.matrixWorld),X.position.copy(ia),Wu.copy(X.position),Wu.add(mE[me]),X.up.copy(gE[me]),X.lookAt(Wu),X.updateMatrixWorld(),re.makeTranslation(-ia.x,-ia.y,-ia.z),gf.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),G._frustum.setFromProjectionMatrix(gf,X.coordinateSystem,X.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,me),s.clear();else{me===0&&(s.setRenderTarget(G.map),s.clear());let X=G.getViewport(me);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),H.viewport(o)}n=G.getFrustum(me),_(v,M,he,Y,ne,this.type)}G.isPointLightShadow!==!0&&this.type===Br&&E(G,M),G.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(P,R,A)};function E(S,v){let M=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Pn(i.x,i.y,{format:Ts,type:Ti}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(v,null,M,h,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(v,null,M,f,x,null)}function y(S,v,M,P){let R=null,A=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)R=A;else if(R=M.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let H=R.uuid,O=v.uuid,L=c[H];L===void 0&&(L={},c[H]=L);let F=L[O];F===void 0&&(F=R.clone(),L[O]=F,v.addEventListener("dispose",T)),R=F}if(R.visible=v.visible,R.wireframe=v.wireframe,P===Br?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=s.properties.get(R);H.light=M}return R}function _(S,v,M,P,R,A){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Br)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let L=e.update(S),F=S.material;if(Array.isArray(F)){let Y=L.groups;for(let G=0,se=Y.length;G<se;G++){let J=Y[G],W=F[J.materialIndex];if(W&&W.visible){let ne=y(S,W,P,A);S.onBeforeShadow(s,S,v,M,L,ne,J),s.renderBufferDirect(M,null,L,ne,S,J),S.onAfterShadow(s,S,v,M,L,ne,J)}}}else if(F.visible){let Y=y(S,F,P,A);S.onBeforeShadow(s,S,v,M,L,Y,null),s.renderBufferDirect(M,null,L,Y,S,null),S.onAfterShadow(s,S,v,M,L,Y,null)}}let O=S.children;for(let L=0,F=O.length;L<F;L++)_(O[L],v,M,P,R,A)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let P=c[M],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function xE(s,e){function t(){let N=!1,de=new on,ae=null,Oe=new on(0,0,0,0);return{setMask:function(Ae){ae!==Ae&&!N&&(s.colorMask(Ae,Ae,Ae,Ae),ae=Ae)},setLocked:function(Ae){N=Ae},setClear:function(Ae,Le,je,_t,Te){Te===!0&&(Ae*=_t,Le*=_t,je*=_t),de.set(Ae,Le,je,_t),Oe.equals(de)===!1&&(s.clearColor(Ae,Le,je,_t),Oe.copy(de))},reset:function(){N=!1,ae=null,Oe.set(-1,0,0,0)}}}function n(){let N=!1,de=!1,ae=null,Oe=null,Ae=null;return{setReversed:function(Le){if(de!==Le){let je=e.get("EXT_clip_control");Le?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),de=Le;let _t=Ae;Ae=null,this.setClear(_t)}},getReversed:function(){return de},setTest:function(Le){Le?xe(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(Le){ae!==Le&&!N&&(s.depthMask(Le),ae=Le)},setFunc:function(Le){if(de&&(Le=Fd[Le]),Oe!==Le){switch(Le){case Ba:s.depthFunc(s.NEVER);break;case ka:s.depthFunc(s.ALWAYS);break;case Ga:s.depthFunc(s.LESS);break;case wr:s.depthFunc(s.LEQUAL);break;case za:s.depthFunc(s.EQUAL);break;case Va:s.depthFunc(s.GEQUAL);break;case Wa:s.depthFunc(s.GREATER);break;case Xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Oe=Le}},setLocked:function(Le){N=Le},setClear:function(Le){Ae!==Le&&(Ae=Le,de&&(Le=1-Le),s.clearDepth(Le))},reset:function(){N=!1,ae=null,Oe=null,Ae=null,de=!1}}}function i(){let N=!1,de=null,ae=null,Oe=null,Ae=null,Le=null,je=null,_t=null,Te=null;return{setTest:function(nt){N||(nt?xe(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(nt){de!==nt&&!N&&(s.stencilMask(nt),de=nt)},setFunc:function(nt,vt,Xe){(ae!==nt||Oe!==vt||Ae!==Xe)&&(s.stencilFunc(nt,vt,Xe),ae=nt,Oe=vt,Ae=Xe)},setOp:function(nt,vt,Xe){(Le!==nt||je!==vt||_t!==Xe)&&(s.stencilOp(nt,vt,Xe),Le=nt,je=vt,_t=Xe)},setLocked:function(nt){N=nt},setClear:function(nt){Te!==nt&&(s.clearStencil(nt),Te=nt)},reset:function(){N=!1,de=null,ae=null,Oe=null,Ae=null,Le=null,je=null,_t=null,Te=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],x=null,p=!1,m=null,E=null,y=null,_=null,T=null,S=null,v=null,M=new Ne(0,0,0),P=0,R=!1,A=null,H=null,O=null,L=null,F=null,Y=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,se=0,J=s.getParameter(s.VERSION);J.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=se>=1):J.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=se>=2);let W=null,ne={},me=s.getParameter(s.SCISSOR_BOX),he=s.getParameter(s.VIEWPORT),X=new on().fromArray(me),re=new on().fromArray(he);function _e(N,de,ae,Oe){let Ae=new Uint8Array(4),Le=s.createTexture();s.bindTexture(N,Le),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let je=0;je<ae;je++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Oe,0,s.RGBA,s.UNSIGNED_BYTE,Ae):s.texImage2D(de+je,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ae);return Le}let Me={};Me[s.TEXTURE_2D]=_e(s.TEXTURE_2D,s.TEXTURE_2D,1),Me[s.TEXTURE_CUBE_MAP]=_e(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[s.TEXTURE_2D_ARRAY]=_e(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Me[s.TEXTURE_3D]=_e(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xe(s.DEPTH_TEST),o.setFunc(wr),k(!1),te(ou),xe(s.CULL_FACE),K(Js);function xe(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function ze(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function ht(N,de){return h[N]!==de?(s.bindFramebuffer(N,de),h[N]=de,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=de),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=de),!0):!1}function Ee(N,de){let ae=g,Oe=!1;if(N){ae=f.get(de),ae===void 0&&(ae=[],f.set(de,ae));let Ae=N.textures;if(ae.length!==Ae.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,je=Ae.length;Le<je;Le++)ae[Le]=s.COLOR_ATTACHMENT0+Le;ae.length=Ae.length,Oe=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,Oe=!0);Oe&&s.drawBuffers(ae)}function Ie(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let Ue={[Ks]:s.FUNC_ADD,[od]:s.FUNC_SUBTRACT,[ad]:s.FUNC_REVERSE_SUBTRACT};Ue[ld]=s.MIN,Ue[cd]=s.MAX;let ee={[ud]:s.ZERO,[hd]:s.ONE,[dd]:s.SRC_COLOR,[cu]:s.SRC_ALPHA,[xd]:s.SRC_ALPHA_SATURATE,[gd]:s.DST_COLOR,[pd]:s.DST_ALPHA,[fd]:s.ONE_MINUS_SRC_COLOR,[uu]:s.ONE_MINUS_SRC_ALPHA,[vd]:s.ONE_MINUS_DST_COLOR,[md]:s.ONE_MINUS_DST_ALPHA,[Ed]:s.CONSTANT_COLOR,[_d]:s.ONE_MINUS_CONSTANT_COLOR,[yd]:s.CONSTANT_ALPHA,[Md]:s.ONE_MINUS_CONSTANT_ALPHA};function K(N,de,ae,Oe,Ae,Le,je,_t,Te,nt){if(N===Js){p===!0&&(ze(s.BLEND),p=!1);return}if(p===!1&&(xe(s.BLEND),p=!0),N!==rd){if(N!==m||nt!==R){if((E!==Ks||T!==Ks)&&(s.blendEquation(s.FUNC_ADD),E=Ks,T=Ks),nt)switch(N){case In:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ln:s.blendFunc(s.ONE,s.ONE);break;case au:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:mt("WebGLState: Invalid blending: ",N);break}else switch(N){case In:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ln:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case au:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",N);break}y=null,_=null,S=null,v=null,M.set(0,0,0),P=0,m=N,R=nt}return}Ae=Ae||de,Le=Le||ae,je=je||Oe,(de!==E||Ae!==T)&&(s.blendEquationSeparate(Ue[de],Ue[Ae]),E=de,T=Ae),(ae!==y||Oe!==_||Le!==S||je!==v)&&(s.blendFuncSeparate(ee[ae],ee[Oe],ee[Le],ee[je]),y=ae,_=Oe,S=Le,v=je),(_t.equals(M)===!1||Te!==P)&&(s.blendColor(_t.r,_t.g,_t.b,Te),M.copy(_t),P=Te),m=N,R=!1}function B(N,de){N.side===pt?ze(s.CULL_FACE):xe(s.CULL_FACE);let ae=N.side===Gn;de&&(ae=!ae),k(ae),N.blending===In&&N.transparent===!1?K(Js):K(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Oe=N.stencilWrite;a.setTest(Oe),Oe&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),pe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function k(N){A!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),A=N)}function te(N){N!==nd?(xe(s.CULL_FACE),N!==H&&(N===ou?s.cullFace(s.BACK):N===id?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),H=N}function ge(N){N!==O&&(G&&s.lineWidth(N),O=N)}function pe(N,de,ae){N?(xe(s.POLYGON_OFFSET_FILL),(L!==de||F!==ae)&&(L=de,F=ae,o.getReversed()&&(de=-de,ae=-ae),s.polygonOffset(de,ae))):ze(s.POLYGON_OFFSET_FILL)}function De(N){N?xe(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function Be(N){N===void 0&&(N=s.TEXTURE0+Y-1),W!==N&&(s.activeTexture(N),W=N)}function Ve(N,de,ae){ae===void 0&&(W===null?ae=s.TEXTURE0+Y-1:ae=W);let Oe=ne[ae];Oe===void 0&&(Oe={type:void 0,texture:void 0},ne[ae]=Oe),(Oe.type!==N||Oe.texture!==de)&&(W!==ae&&(s.activeTexture(ae),W=ae),s.bindTexture(N,de||Me[N]),Oe.type=N,Oe.texture=de)}function D(){let N=ne[W];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tt(){try{s.compressedTexImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function Ze(){try{s.compressedTexImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function dt(){try{s.texSubImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function ye(){try{s.texSubImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function Tt(){try{s.compressedTexSubImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function $e(){try{s.compressedTexSubImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function Qe(){try{s.texStorage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function I(){try{s.texStorage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function w(){try{s.texImage2D(...arguments)}catch(N){mt("WebGLState:",N)}}function Q(){try{s.texImage3D(...arguments)}catch(N){mt("WebGLState:",N)}}function ve(N){return d[N]!==void 0?d[N]:s.getParameter(N)}function ce(N,de){d[N]!==de&&(s.pixelStorei(N,de),d[N]=de)}function we(N){X.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),X.copy(N))}function He(N){re.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),re.copy(N))}function le(N,de){let ae=c.get(de);ae===void 0&&(ae=new WeakMap,c.set(de,ae));let Oe=ae.get(N);Oe===void 0&&(Oe=s.getUniformBlockIndex(de,N.name),s.uniformBlockBinding(de,Oe,Oe),ae.set(N,Oe))}function oe(N,de,ae){let Ae=c.get(de).get(N);l[Ae]!==ae&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ae,ae),l[Ae]=ae)}function Pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},W=null,ne={},h={},l={},f=new WeakMap,g=[],x=null,p=!1,m=null,E=null,y=null,_=null,T=null,S=null,v=null,M=new Ne(0,0,0),P=0,R=!1,A=null,H=null,O=null,L=null,F=null,X.set(0,0,s.canvas.width,s.canvas.height),re.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xe,disable:ze,bindFramebuffer:ht,drawBuffers:Ee,useProgram:Ie,setBlending:K,setMaterial:B,setFlipSided:k,setCullFace:te,setLineWidth:ge,setPolygonOffset:pe,setScissorTest:De,activeTexture:Be,bindTexture:Ve,unbindTexture:D,compressedTexImage2D:tt,compressedTexImage3D:Ze,texImage2D:w,texImage3D:Q,pixelStorei:ce,getParameter:ve,updateUBOMapping:le,uniformBlockBinding:oe,texStorage2D:Qe,texStorage3D:I,texSubImage2D:dt,texSubImage3D:ye,compressedTexSubImage2D:Tt,compressedTexSubImage3D:$e,scissor:we,viewport:He,reset:Pe}}function EE(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,x=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,w){return p?new OffscreenCanvas(I,w):Eo("canvas")}function E(I,w,Q){let ve=1,ce=Qe(I);if((ce.width>Q||ce.height>Q)&&(ve=Q/Math.max(ce.width,ce.height)),ve<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let we=Math.floor(ve*ce.width),He=Math.floor(ve*ce.height);h===void 0&&(h=m(we,He));let le=w?m(we,He):h;return le.width=we,le.height=He,le.getContext("2d").drawImage(I,0,0,we,He),ut("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+we+"x"+He+")."),le}else return"data"in I&&ut("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function y(I){return I.generateMipmaps}function _(I){s.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(I,w,Q,ve,ce,we=!1){if(I!==null){if(s[I]!==void 0)return s[I];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let He;ve&&(He=e.get("EXT_texture_norm16"),He||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=w;if(w===s.RED&&(Q===s.FLOAT&&(le=s.R32F),Q===s.HALF_FLOAT&&(le=s.R16F),Q===s.UNSIGNED_BYTE&&(le=s.R8),Q===s.UNSIGNED_SHORT&&He&&(le=He.R16_EXT),Q===s.SHORT&&He&&(le=He.R16_SNORM_EXT)),w===s.RED_INTEGER&&(Q===s.UNSIGNED_BYTE&&(le=s.R8UI),Q===s.UNSIGNED_SHORT&&(le=s.R16UI),Q===s.UNSIGNED_INT&&(le=s.R32UI),Q===s.BYTE&&(le=s.R8I),Q===s.SHORT&&(le=s.R16I),Q===s.INT&&(le=s.R32I)),w===s.RG&&(Q===s.FLOAT&&(le=s.RG32F),Q===s.HALF_FLOAT&&(le=s.RG16F),Q===s.UNSIGNED_BYTE&&(le=s.RG8),Q===s.UNSIGNED_SHORT&&He&&(le=He.RG16_EXT),Q===s.SHORT&&He&&(le=He.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(Q===s.UNSIGNED_BYTE&&(le=s.RG8UI),Q===s.UNSIGNED_SHORT&&(le=s.RG16UI),Q===s.UNSIGNED_INT&&(le=s.RG32UI),Q===s.BYTE&&(le=s.RG8I),Q===s.SHORT&&(le=s.RG16I),Q===s.INT&&(le=s.RG32I)),w===s.RGB_INTEGER&&(Q===s.UNSIGNED_BYTE&&(le=s.RGB8UI),Q===s.UNSIGNED_SHORT&&(le=s.RGB16UI),Q===s.UNSIGNED_INT&&(le=s.RGB32UI),Q===s.BYTE&&(le=s.RGB8I),Q===s.SHORT&&(le=s.RGB16I),Q===s.INT&&(le=s.RGB32I)),w===s.RGBA_INTEGER&&(Q===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),Q===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),Q===s.UNSIGNED_INT&&(le=s.RGBA32UI),Q===s.BYTE&&(le=s.RGBA8I),Q===s.SHORT&&(le=s.RGBA16I),Q===s.INT&&(le=s.RGBA32I)),w===s.RGB&&(Q===s.UNSIGNED_SHORT&&He&&(le=He.RGB16_EXT),Q===s.SHORT&&He&&(le=He.RGB16_SNORM_EXT),Q===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),Q===s.UNSIGNED_INT_10F_11F_11F_REV&&(le=s.R11F_G11F_B10F)),w===s.RGBA){let oe=we?xo:Ht.getTransfer(ce);Q===s.FLOAT&&(le=s.RGBA32F),Q===s.HALF_FLOAT&&(le=s.RGBA16F),Q===s.UNSIGNED_BYTE&&(le=oe===kt?s.SRGB8_ALPHA8:s.RGBA8),Q===s.UNSIGNED_SHORT&&He&&(le=He.RGBA16_EXT),Q===s.SHORT&&He&&(le=He.RGBA16_SNORM_EXT),Q===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),Q===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function v(I,w){let Q;return I?w===null||w===bi||w===js?Q=s.DEPTH24_STENCIL8:w===pi?Q=s.DEPTH32F_STENCIL8:w===Gr&&(Q=s.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===bi||w===js?Q=s.DEPTH_COMPONENT24:w===pi?Q=s.DEPTH_COMPONENT32F:w===Gr&&(Q=s.DEPTH_COMPONENT16),Q}function M(I,w){return y(I)===!0||I.isFramebufferTexture&&I.minFilter!==En&&I.minFilter!==mn?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function P(I){let w=new WeakRef(I);n.get(I).__ref=w,g.add(w),x.register(I,w,w)}function R(I){let w=n.get(I).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function A(I){O(I.target)}function H(I){L(I.target)}function O(I){I.removeEventListener("dispose",A),R(I),Y(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function L(I){I.removeEventListener("dispose",H),R(I),se(I)}function F(){for(let I of g){let w=I.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):O(w))}g.clear(),d.clear()}function Y(I){let w=n.get(I);if(w.__webglInit===void 0)return;let Q=I.source,ve=f.get(Q);if(ve){let ce=ve[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&G(I),Object.keys(ve).length===0&&f.delete(Q)}n.remove(I)}function G(I){let w=n.get(I);s.deleteTexture(w.__webglTexture);let Q=I.source,ve=f.get(Q);delete ve[w.__cacheKey],o.memory.textures--}function se(I){let w=n.get(I);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=I.depthTexture;if(Q&&Q.renderTarget===I&&O(Q),I.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let we=0;we<w.__webglFramebuffer[ce].length;we++)s.deleteFramebuffer(w.__webglFramebuffer[ce][we]);else s.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)s.deleteFramebuffer(w.__webglFramebuffer[ce]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ve=I.textures;for(let ce=0,we=ve.length;ce<we;ce++){let He=n.get(ve[ce]);He.__webglTexture&&(s.deleteTexture(He.__webglTexture),o.memory.textures--),n.remove(ve[ce])}n.remove(I)}let J=0;function W(){J=0}function ne(){return J}function me(I){J=I}function he(){let I=J;return I>=i.maxTextures&&ut("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),J+=1,I}function X(I){let w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.mipmapsAutoUpdate),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function re(I,w){let Q=n.get(I);if(I.isVideoTexture&&Tt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Q.__version!==I.version){let ve=I.image;if(ve===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{B(Q,I,w);return}}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Q.__webglTexture,s.TEXTURE0+w)}function _e(I,w){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){B(Q,I,w);return}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Q.__webglTexture,s.TEXTURE0+w)}function Me(I,w){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){B(Q,I,w);return}t.bindTexture(s.TEXTURE_3D,Q.__webglTexture,s.TEXTURE0+w)}function xe(I,w){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){k(Q,I,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture,s.TEXTURE0+w)}let ze={[Xn]:s.REPEAT,[Ni]:s.CLAMP_TO_EDGE,[qa]:s.MIRRORED_REPEAT},ht={[En]:s.NEAREST,[Td]:s.NEAREST_MIPMAP_NEAREST,[Jo]:s.NEAREST_MIPMAP_LINEAR,[mn]:s.LINEAR,[_l]:s.LINEAR_MIPMAP_NEAREST,[rs]:s.LINEAR_MIPMAP_LINEAR},Ee={[Cd]:s.NEVER,[wu]:s.ALWAYS,[Pd]:s.LESS,[Tu]:s.LEQUAL,[Id]:s.EQUAL,[Ru]:s.GEQUAL,[Ld]:s.GREATER,[Hd]:s.NOTEQUAL};function Ie(I,w){if(w.type===pi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===mn||w.magFilter===_l||w.magFilter===Jo||w.magFilter===rs||w.minFilter===mn||w.minFilter===_l||w.minFilter===Jo||w.minFilter===rs)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ze[w.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ze[w.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ze[w.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ht[w.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ht[w.minFilter]),w.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===En||w.minFilter!==Jo&&w.minFilter!==rs||w.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ue(I,w){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",A),P(w));let ve=w.source,ce=f.get(ve);ce===void 0&&(ce={},f.set(ve,ce));let we=X(w);if(we!==I.__cacheKey){ce[we]===void 0&&(ce[we]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ce[we].usedTimes++;let He=ce[I.__cacheKey];He!==void 0&&(ce[I.__cacheKey].usedTimes--,He.usedTimes===0&&G(w)),I.__cacheKey=we,I.__webglTexture=ce[we].texture}return Q}function ee(I,w,Q){return Math.floor(Math.floor(I/Q)/w)}function K(I,w,Q,ve){let we=I.updateRanges;if(we.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Q,ve,w.data);else{we.sort((N,de)=>N.start-de.start);let He=0;for(let N=1;N<we.length;N++){let de=we[He],ae=we[N],Oe=de.start+de.count,Ae=ee(ae.start,w.width,4),Le=ee(de.start,w.width,4);ae.start<=Oe+1&&Ae===Le&&ee(ae.start+ae.count-1,w.width,4)===Ae?de.count=Math.max(de.count,ae.start+ae.count-de.start):(++He,we[He]=ae)}we.length=He+1;let le=t.getParameter(s.UNPACK_ROW_LENGTH),oe=t.getParameter(s.UNPACK_SKIP_PIXELS),Pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let N=0,de=we.length;N<de;N++){let ae=we[N],Oe=Math.floor(ae.start/4),Ae=Math.ceil(ae.count/4),Le=Oe%w.width,je=Math.floor(Oe/w.width),_t=Ae,Te=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(s.UNPACK_SKIP_ROWS,je),t.texSubImage2D(s.TEXTURE_2D,0,Le,je,_t,Te,Q,ve,w.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,le),t.pixelStorei(s.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function B(I,w,Q){let ve=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ve=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ve=s.TEXTURE_3D);let ce=Ue(I,w),we=w.source;t.bindTexture(ve,I.__webglTexture,s.TEXTURE0+Q);let He=n.get(we);if(we.version!==He.__version||ce===!0){if(t.activeTexture(s.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Te=Ht.getPrimaries(Ht.workingColorSpace),nt=w.colorSpace===Hn?null:Ht.getPrimaries(w.colorSpace),vt=w.colorSpace===Hn||Te===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let oe=E(w.image,!1,i.maxTextureSize);oe=$e(w,oe);let Pe=r.convert(w.format,w.colorSpace),N=r.convert(w.type),de=S(w.internalFormat,Pe,N,w.normalized,w.colorSpace,w.isVideoTexture);Ie(ve,w);let ae,Oe=w.mipmaps,Ae=w.isVideoTexture!==!0,Le=He.__version===void 0||ce===!0,je=we.dataReady,_t=M(w,oe);if(w.isDepthTexture)de=v(w.format===os,w.type),Le&&(Ae?t.texStorage2D(s.TEXTURE_2D,1,de,oe.width,oe.height):t.texImage2D(s.TEXTURE_2D,0,de,oe.width,oe.height,0,Pe,N,null));else if(w.isDataTexture)if(Oe.length>0){Ae&&Le&&t.texStorage2D(s.TEXTURE_2D,_t,de,Oe[0].width,Oe[0].height);for(let Te=0,nt=Oe.length;Te<nt;Te++)ae=Oe[Te],Ae?je&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,ae.width,ae.height,Pe,N,ae.data):t.texImage2D(s.TEXTURE_2D,Te,de,ae.width,ae.height,0,Pe,N,ae.data);w.generateMipmaps=!1}else Ae?(Le&&t.texStorage2D(s.TEXTURE_2D,_t,de,oe.width,oe.height),je&&K(w,oe,Pe,N)):t.texImage2D(s.TEXTURE_2D,0,de,oe.width,oe.height,0,Pe,N,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ae&&Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_t,de,Oe[0].width,Oe[0].height,oe.depth);for(let Te=0,nt=Oe.length;Te<nt;Te++)if(ae=Oe[Te],w.format!==Ri)if(Pe!==null)if(Ae){if(je)if(w.layerUpdates.size>0){let vt=Ou(ae.width,ae.height,w.format,w.type);for(let Xe of w.layerUpdates){let Dt=ae.data.subarray(Xe*vt/ae.data.BYTES_PER_ELEMENT,(Xe+1)*vt/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,Xe,ae.width,ae.height,1,Pe,Dt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,0,ae.width,ae.height,oe.depth,Pe,ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Te,de,ae.width,ae.height,oe.depth,0,ae.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?je&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Te,0,0,0,ae.width,ae.height,oe.depth,Pe,N,ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Te,de,ae.width,ae.height,oe.depth,0,Pe,N,ae.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Ae&&Le&&t.texStorage2D(s.TEXTURE_2D,_t,de,Oe[0].width,Oe[0].height);for(let Te=0,nt=Oe.length;Te<nt;Te++)ae=Oe[Te],w.format!==Ri?Pe!==null?Ae?je&&t.compressedTexSubImage2D(s.TEXTURE_2D,Te,0,0,ae.width,ae.height,Pe,ae.data):t.compressedTexImage2D(s.TEXTURE_2D,Te,de,ae.width,ae.height,0,ae.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?je&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,ae.width,ae.height,Pe,N,ae.data):t.texImage2D(s.TEXTURE_2D,Te,de,ae.width,ae.height,0,Pe,N,ae.data)}else if(w.isDataArrayTexture)if(Ae){if(Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,_t,de,oe.width,oe.height,oe.depth),je)if(w.layerUpdates.size>0){let Te=Ou(oe.width,oe.height,w.format,w.type);for(let nt of w.layerUpdates){let vt=oe.data.subarray(nt*Te/oe.data.BYTES_PER_ELEMENT,(nt+1)*Te/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,oe.width,oe.height,1,Pe,N,vt)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Pe,N,oe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,de,oe.width,oe.height,oe.depth,0,Pe,N,oe.data);else if(w.isData3DTexture)Ae?(Le&&t.texStorage3D(s.TEXTURE_3D,_t,de,oe.width,oe.height,oe.depth),je&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Pe,N,oe.data)):t.texImage3D(s.TEXTURE_3D,0,de,oe.width,oe.height,oe.depth,0,Pe,N,oe.data);else if(w.isFramebufferTexture){if(Le)if(Ae)t.texStorage2D(s.TEXTURE_2D,_t,de,oe.width,oe.height);else{let Te=oe.width,nt=oe.height;for(let vt=0;vt<_t;vt++)t.texImage2D(s.TEXTURE_2D,vt,de,Te,nt,0,Pe,N,null),Te>>=1,nt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let Te=s.canvas;if(Te.hasAttribute("layoutsubtree")||Te.setAttribute("layoutsubtree","true"),oe.parentNode!==Te){Te.appendChild(oe),d.add(w),Te.onpaint=nt=>{let vt=nt.changedElements;for(let Xe of d)vt.includes(Xe.image)&&(Xe.needsUpdate=!0)},Te.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,oe);else{let vt=s.RGBA,Xe=s.RGBA,Dt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,vt,Xe,Dt,oe)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Oe.length>0){if(Ae&&Le){let Te=Qe(Oe[0]);t.texStorage2D(s.TEXTURE_2D,_t,de,Te.width,Te.height)}for(let Te=0,nt=Oe.length;Te<nt;Te++)ae=Oe[Te],Ae?je&&t.texSubImage2D(s.TEXTURE_2D,Te,0,0,Pe,N,ae):t.texImage2D(s.TEXTURE_2D,Te,de,Pe,N,ae);w.generateMipmaps=!1}else if(Ae){if(Le){let Te=Qe(oe);t.texStorage2D(s.TEXTURE_2D,_t,de,Te.width,Te.height)}je&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,N,oe)}else t.texImage2D(s.TEXTURE_2D,0,de,Pe,N,oe);y(w)&&w.mipmapsAutoUpdate===!0&&_(ve),He.__version=we.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function k(I,w,Q){if(w.image.length!==6)return;let ve=Ue(I,w),ce=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+Q);let we=n.get(ce);if(ce.version!==we.__version||ve===!0){t.activeTexture(s.TEXTURE0+Q);let He=Ht.getPrimaries(Ht.workingColorSpace),le=w.colorSpace===Hn?null:Ht.getPrimaries(w.colorSpace),oe=w.colorSpace===Hn||He===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Pe=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,de=[];for(let Xe=0;Xe<6;Xe++)!Pe&&!N?de[Xe]=E(w.image[Xe],!0,i.maxCubemapSize):de[Xe]=N?w.image[Xe].image:w.image[Xe],de[Xe]=$e(w,de[Xe]);let ae=de[0],Oe=r.convert(w.format,w.colorSpace),Ae=r.convert(w.type),Le=S(w.internalFormat,Oe,Ae,w.normalized,w.colorSpace),je=w.isVideoTexture!==!0,_t=we.__version===void 0||ve===!0,Te=ce.dataReady,nt=M(w,ae);Ie(s.TEXTURE_CUBE_MAP,w);let vt;if(w.isDepthTexture){if(Le=v(w.format===os,w.type),_t)if(je)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Le,ae.width,ae.height);else for(let Xe=0;Xe<6;Xe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Le,ae.width,ae.height,0,Oe,Ae,null)}else if(Pe){je&&_t&&t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Le,ae.width,ae.height);for(let Xe=0;Xe<6;Xe++){vt=de[Xe].mipmaps;for(let Dt=0;Dt<vt.length;Dt++){let un=vt[Dt];w.format!==Ri?Oe!==null?je?Te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt,0,0,un.width,un.height,Oe,un.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt,Le,un.width,un.height,0,un.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt,0,0,un.width,un.height,Oe,Ae,un.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt,Le,un.width,un.height,0,Oe,Ae,un.data)}}}else{if(vt=w.mipmaps,je&&_t){vt.length>0&&nt++;let Xe=Qe(de[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,nt,Le,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(N){je?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,de[Xe].width,de[Xe].height,Oe,Ae,de[Xe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Le,de[Xe].width,de[Xe].height,0,Oe,Ae,de[Xe].data);for(let Dt=0;Dt<vt.length;Dt++){let oi=vt[Dt].image[Xe].image;je?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt+1,0,0,oi.width,oi.height,Oe,Ae,oi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt+1,Le,oi.width,oi.height,0,Oe,Ae,oi.data)}}else{je?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,Oe,Ae,de[Xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Le,Oe,Ae,de[Xe]);for(let Dt=0;Dt<vt.length;Dt++){let un=vt[Dt];je?Te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt+1,0,0,Oe,Ae,un.image[Xe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,Dt+1,Le,Oe,Ae,un.image[Xe])}}}y(w)&&w.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),we.__version=ce.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function te(I,w,Q,ve,ce,we){let He=r.convert(Q.format,Q.colorSpace),le=r.convert(Q.type),oe=S(Q.internalFormat,He,le,Q.normalized,Q.colorSpace),Pe=n.get(w),N=n.get(Q);if(N.__renderTarget=w,!Pe.__hasExternalTextures){let de=Math.max(1,w.width>>we),ae=Math.max(1,w.height>>we);ce===s.TEXTURE_3D||ce===s.TEXTURE_2D_ARRAY?t.texImage3D(ce,we,oe,de,ae,w.depth,0,He,le,null):t.texImage2D(ce,we,oe,de,ae,0,He,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),ye(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,ce,N.__webglTexture,0,dt(w)):(ce===s.TEXTURE_2D||ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ve,ce,N.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(I,w,Q){if(s.bindRenderbuffer(s.RENDERBUFFER,I),w.depthBuffer){let ve=w.depthTexture,ce=ve&&ve.isDepthTexture?ve.type:null,we=v(w.stencilBuffer,ce),He=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ye(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt(w),we,w.width,w.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt(w),we,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,we,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,He,s.RENDERBUFFER,I)}else{let ve=w.textures;for(let ce=0;ce<ve.length;ce++){let we=ve[ce],He=r.convert(we.format,we.colorSpace),le=r.convert(we.type),oe=S(we.internalFormat,He,le,we.normalized,we.colorSpace);ye(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,dt(w),oe,w.width,w.height):Q?s.renderbufferStorageMultisample(s.RENDERBUFFER,dt(w),oe,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,oe,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function pe(I,w,Q){let ve=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(w.depthTexture);ce.__renderTarget=w;let we=ve?w.depthTexture.image[0]:w.depthTexture.image;(!ce.__webglTexture||we.width!==w.width||we.height!==w.height)&&(we.width=w.width,we.height=w.height,w.depthTexture.needsUpdate=!0),ve?xe(w.depthTexture,0):re(w.depthTexture,0);let He=ce.__webglTexture,le=dt(w),oe=ve?s.TEXTURE_CUBE_MAP_POSITIVE_X+Q:s.TEXTURE_2D,Pe=w.depthTexture.format===os?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===ts)ye(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,oe,He,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,oe,He,0);else if(w.depthTexture.format===os)ye(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,oe,He,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,oe,He,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(I){let w=n.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){let ve=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ve){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ve.removeEventListener("dispose",ce)};ve.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=ve}if(I.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let ve=0;ve<6;ve++)pe(w.__webglFramebuffer[ve],I,ve);else I.texture.mipmaps.length>0?pe(w.__webglFramebuffer[0],I,0):pe(w.__webglFramebuffer,I,0);else if(Q){w.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ve]),w.__webglDepthbuffer[ve]===void 0)w.__webglDepthbuffer[ve]=s.createRenderbuffer(),ge(w.__webglDepthbuffer[ve],I,!1);else{let ce=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer[ve];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,we)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ge(w.__webglDepthbuffer,I,!1);else{let ce=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,we)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Be(I,w,Q){let ve=n.get(I);w!==void 0&&te(ve.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Q!==void 0&&De(I)}function Ve(I){let w=I.texture,Q=n.get(I),ve=n.get(w);I.addEventListener("dispose",H),P(I);let ce=I.textures,we=I.isWebGLCubeRenderTarget===!0,He=ce.length>1;if(He||(ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture()),ve.__version=w.version,o.memory.textures++),we){Q.__webglFramebuffer=[];for(let le=0;le<6;le++)if(w.mipmaps.length>0){Q.__webglFramebuffer[le]=[];for(let oe=0;oe<w.mipmaps.length;oe++)Q.__webglFramebuffer[le][oe]=s.createFramebuffer()}else Q.__webglFramebuffer[le]=s.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let le=0;le<w.mipmaps.length;le++)Q.__webglFramebuffer[le]=s.createFramebuffer()}else Q.__webglFramebuffer=s.createFramebuffer();if(He)for(let le=0,oe=ce.length;le<oe;le++){let Pe=n.get(ce[le]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&ye(I)===!1){Q.__webglMultisampledFramebuffer=s.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let le=0;le<ce.length;le++){let oe=ce[le];Q.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Q.__webglColorRenderbuffer[le]);let Pe=r.convert(oe.format,oe.colorSpace),N=r.convert(oe.type),de=S(oe.internalFormat,Pe,N,oe.normalized,oe.colorSpace,I.isXRRenderTarget===!0),ae=dt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ae,de,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,Q.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=s.createRenderbuffer(),ge(Q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,ve.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,w);for(let le=0;le<6;le++)if(w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)te(Q.__webglFramebuffer[le][oe],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,oe);else te(Q.__webglFramebuffer[le],I,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);y(w)?_(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(He){for(let le=0,oe=ce.length;le<oe;le++){let Pe=ce[le],N=n.get(Pe),de=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,N.__webglTexture),Ie(de,Pe),te(Q.__webglFramebuffer,I,Pe,s.COLOR_ATTACHMENT0+le,de,0),y(Pe)&&_(de)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(le=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,ve.__webglTexture),Ie(le,w),w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)te(Q.__webglFramebuffer[oe],I,w,s.COLOR_ATTACHMENT0,le,oe);else te(Q.__webglFramebuffer,I,w,s.COLOR_ATTACHMENT0,le,0);y(w)?_(le):w.mipmaps.length>0&&s.texParameteri(le,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&De(I)}function D(I){let w=I.textures;for(let Q=0,ve=w.length;Q<ve;Q++){let ce=w[Q];if(y(ce)&&ce.mipmapsAutoUpdate===!0){let we=T(I),He=n.get(ce).__webglTexture;t.bindTexture(we,He),_(we),t.unbindTexture()}}}let tt=[];function Ze(I){if(I.samples>0){if(ye(I)===!1){let w=I.textures,Q=I.width,ve=I.height,ce=s.COLOR_BUFFER_BIT,we=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,He=n.get(I),le=w.length>1;if(le)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,He.__webglColorRenderbuffer[Pe]);let N=n.get(w[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,Q,ve,0,0,Q,ve,ce,s.NEAREST),l===!0&&(tt.length=0,tt.push(s.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&tt.push(we),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,He.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,He.__webglColorRenderbuffer[Pe]);let N=n.get(w[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,He.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,N,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let w=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function dt(I){return Math.min(i.maxSamples,I.samples)}function ye(I){let w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Tt(I){let w=o.render.frame;u.get(I)!==w&&(u.set(I,w),I.update())}function $e(I,w){let Q=I.colorSpace,ve=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==vo&&Q!==Hn&&(Ht.getTransfer(Q)===kt?(ve!==Ri||ce!==qn)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",Q)),w}function Qe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=he,this.resetTextureUnits=W,this.getTextureUnits=ne,this.setTextureUnits=me,this.setTexture2D=re,this.setTexture2DArray=_e,this.setTexture3D=Me,this.setTextureCube=xe,this.rebindTextures=Be,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=te,this.useMultisampledRTT=ye,this.dispose=F}function _E(s,e){function t(n,i=Hn){let r,o=Ht.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===Ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===yu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return s.BYTE;if(n===_u)return s.SHORT;if(n===Gr)return s.UNSIGNED_SHORT;if(n===yl)return s.INT;if(n===bi)return s.UNSIGNED_INT;if(n===pi)return s.FLOAT;if(n===Ti)return s.HALF_FLOAT;if(n===Su)return s.ALPHA;if(n===bu)return s.RGB;if(n===Ri)return s.RGBA;if(n===ts)return s.DEPTH_COMPONENT;if(n===os)return s.DEPTH_STENCIL;if(n===bl)return s.RED;if(n===Tl)return s.RED_INTEGER;if(n===Ts)return s.RG;if(n===Rl)return s.RG_INTEGER;if(n===wl)return s.RGBA_INTEGER;if(n===Ko||n===$o||n===jo||n===Qo)if(o===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ko)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Al||n===Cl||n===Pl||n===Il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Hl||n===Dl||n===Nl||n===Ul||n===ea||n===Ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Hl)return o===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Nl)return r.COMPRESSED_R11_EAC;if(n===Ul)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ea)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fl||n===Bl||n===kl||n===Gl||n===zl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===$l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kl)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return o===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===Ql||n===ec)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return o===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tc||n===nc||n===ta||n===ic)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var yE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ME=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qt({vertexShader:yE,fragmentShader:ME,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Oi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,x=typeof XRWebGLBinding<"u",p=new $u,m={},E=t.getContextAttributes(),y=null,_=null,T=[],S=[],v=new be,M=null,P=null,R=new Cn;R.viewport=new on;let A=new Cn;A.viewport=new on;let H=[R,A],O=new gl,L=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let re=T[X];return re===void 0&&(re=new Lr,T[X]=re),re.getTargetRaySpace()},this.getControllerGrip=function(X){let re=T[X];return re===void 0&&(re=new Lr,T[X]=re),re.getGripSpace()},this.getHand=function(X){let re=T[X];return re===void 0&&(re=new Lr,T[X]=re),re.getHandSpace()};function Y(X){let re=S.indexOf(X.inputSource);if(re===-1)return;let _e=T[re];_e!==void 0&&(_e.update(X.inputSource,X.frame,c||o),_e.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){i.removeEventListener("select",Y),i.removeEventListener("selectstart",Y),i.removeEventListener("selectend",Y),i.removeEventListener("squeeze",Y),i.removeEventListener("squeezestart",Y),i.removeEventListener("squeezeend",Y),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",se);for(let X=0;X<T.length;X++){let re=S[X];re!==null&&(S[X]=null,T[X].disconnect(re))}L=null,F=null,p.reset();for(let X in m)delete m[X];if(e.setRenderTarget(y),f=null,h=null,d=null,i=null,_=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),P!==null){let X=P.camera;X.fov=P.fov,X.zoom=P.zoom,X.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",Y),i.addEventListener("selectstart",Y),i.addEventListener("selectend",Y),i.addEventListener("squeeze",Y),i.addEventListener("squeezestart",Y),i.addEventListener("squeezeend",Y),i.addEventListener("end",G),i.addEventListener("inputsourceschange",se),E.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Me=null,xe=null;E.depth&&(xe=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=E.stencil?os:ts,Me=E.stencil?js:bi);let ze={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ze),i.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Pn(h.textureWidth,h.textureHeight,{format:Ri,type:qn,depthTexture:new is(h.textureWidth,h.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let _e={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,_e),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:qn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function se(X){for(let re=0;re<X.removed.length;re++){let _e=X.removed[re],Me=S.indexOf(_e);Me>=0&&(S[Me]=null,T[Me].disconnect(_e))}for(let re=0;re<X.added.length;re++){let _e=X.added[re],Me=S.indexOf(_e);if(Me===-1){for(let ze=0;ze<T.length;ze++)if(ze>=S.length){S.push(_e),Me=ze;break}else if(S[ze]===null){S[ze]=_e,Me=ze;break}if(Me===-1)break}let xe=T[Me];xe&&xe.connect(_e)}}function J(X,re){re===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(re.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let re=X.near,_e=X.far;p.texture!==null&&(p.depthNear>0&&(re=p.depthNear),p.depthFar>0&&(_e=p.depthFar)),O.near=A.near=R.near=re,O.far=A.far=R.far=_e,(L!==O.near||F!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,F=O.far),O.layers.mask=X.layers.mask|6,R.layers.mask=O.layers.mask&-5,A.layers.mask=O.layers.mask&-3;let Me=X.parent,xe=O.cameras;J(O,Me);for(let ze=0;ze<xe.length;ze++)J(xe[ze],Me);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&X.isPerspectiveCamera&&(P={camera:X,fov:X.fov,zoom:X.zoom}),W(X,O,Me)};function W(X,re,_e){_e===null?X.matrix.copy(re.matrixWorld):(X.matrix.copy(_e.matrixWorld),X.matrix.invert(),X.matrix.multiply(re.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(re.projectionMatrix),X.projectionMatrixInverse.copy(re.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Pr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(X){l=X,h!==null&&(h.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(O)},this.getCameraTexture=function(X){return m[X]};let ne=null;function me(X,re){if(u=re.getViewerPose(c||o),g=re,u!==null){let _e=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let Me=!1;_e.length!==O.cameras.length&&(O.cameras.length=0,Me=!0);for(let Ee=0;Ee<_e.length;Ee++){let Ie=_e[Ee],Ue=null;if(f!==null)Ue=f.getViewport(Ie);else{let K=d.getViewSubImage(h,Ie);Ue=K.viewport,Ee===0&&(e.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(_))}let ee=H[Ee];ee===void 0&&(ee=new Cn,ee.layers.enable(Ee),ee.viewport=new on,H[Ee]=ee),ee.matrix.fromArray(Ie.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Ie.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Ee===0&&(O.matrix.copy(ee.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Me===!0&&O.cameras.push(ee)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let Ee=d.getDepthInformation(_e[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,i.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let Ee=0;Ee<_e.length;Ee++){let Ie=_e[Ee].camera;if(Ie){let Ue=m[Ie];Ue||(Ue=new Ao,m[Ie]=Ue);let ee=d.getCameraImage(Ie);Ue.sourceTexture=ee}}}}for(let _e=0;_e<T.length;_e++){let Me=S[_e],xe=T[_e];Me!==null&&xe!==void 0&&xe.update(Me,re,c||o)}ne&&ne(X,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let he=new vf;he.setAnimationLoop(me),this.setAnimationLoop=function(X){ne=X},this.dispose=function(){}}},SE=new Ft,wf=new Et;wf.set(-1,0,0,0,1,0,0,0,1);function bE(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Du(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,E,y,_){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,_)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,E,y):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let E=e.get(m),y=E.envMap,_=E.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(SE.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(wf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,E,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*E,p.scale.value=y*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,E){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let E=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function TE(s,e,t,n){let i={},r={};function o(E,y){let _=y.program;n.uniformBlockBinding(E,_,i[E.id])}function a(E,y){let _=i[E.id];_===void 0&&(g(E),_=l(E),i[E.id]=_,E.addEventListener("dispose",p));let T=y.program;n.updateUBOMapping(E,T);let S=e.render.frame;r[E.id]!==S&&(c(E),r[E.id]=S)}function l(E){let y=s.createBuffer(),_=E.__size,T=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,_,T),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(E){let y=i[E.id],_=E.uniforms,T=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let S=0,v=_.length;S<v;S++){let M=_[S];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)u(M[P],S,P,T);else u(M,S,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(E,y,_,T){if(h(E,y,_,T)===!0){let S=E.__offset,v=E.value;if(Array.isArray(v)){let M=0;for(let P=0;P<v.length;P++){let R=v[P],A=x(R,!0);d(R,E.__data,M),M+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,E.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,E.__data)}}function d(E,y,_){typeof E=="number"||typeof E=="boolean"?y[_]=E:E.isMatrix3?(y[_]=E.elements[0],y[_+1]=E.elements[1],y[_+2]=E.elements[2],y[_+3]=0,y[_+4]=E.elements[3],y[_+5]=E.elements[4],y[_+6]=E.elements[5],y[_+7]=0,y[_+8]=E.elements[6],y[_+9]=E.elements[7],y[_+10]=E.elements[8],y[_+11]=0):ArrayBuffer.isView(E)?y.set(E.subarray(0,y.length-_),_):E.toArray(y,_)}function h(E,y,_,T){let S=E.value,v=y+"_"+_;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let M=T[v],P=!1;for(let R=0;R<S.length;R++)f(S[R],M,R)===!0&&(P=!0);return P}return f(S,T,v)}function f(E,y,_){if(y[_]===void 0)return typeof E=="number"||typeof E=="boolean"?y[_]=E:ArrayBuffer.isView(E)?y[_]=E.slice():y[_]=E.clone(),!0;{let T=y[_];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return y[_]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(T.equals(E)===!1)return T.copy(E),!0}}return!1}function g(E){let y=E.uniforms,_=0,T=16;for(let v=0,M=y.length;v<M;v++){let P=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,A=P.length;R<A;R++){let H=P[R],O=Array.isArray(H.value)?H.value:[H.value],L=Array.isArray(y[v])||Array.isArray(H.value),F=_;for(let G=0,se=O.length;G<se;G++){let J=O[G],W=x(J,L),ne=_%T,me=ne%W.boundary,he=ne+me;_+=me,he!==0&&T-he<W.storage&&(_+=T-he),G===0&&(F=_),_+=W.storage}let Y=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Y((_-F)/Float32Array.BYTES_PER_ELEMENT),H.__offset=F}}let S=_%T;return S>0&&(_+=T-S),E.__size=_,E.__cache={},this}function x(E,y){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=16,_.storage=48):E.isMatrix4?(_.boundary=16,_.storage=64):E.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(_.boundary=16,_.storage=E.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",E),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(E){let y=E.target;y.removeEventListener("dispose",p),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function m(){for(let E in i)s.deleteBuffer(i[E]);i={},r={}}return{bind:o,update:a,dispose:m}}var RE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function wE(){return ki===null&&(ki=new bo(RE,16,16,Ts,Ti),ki.name="DFG_LUT",ki.minFilter=mn,ki.magFilter=mn,ki.wrapS=Ni,ki.wrapT=Ni,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var ac=class{constructor(e={}){let{canvas:t=Nd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=qn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,p=new Set([wl,Rl,Tl]),m=new Set([qn,bi,Gr,js,Ml,Sl]),E=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},T=null,S=null,v=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,A=!1,H=null,O=null,L=null,F=null;this._outputColorSpace=Ut;let Y=0,G=0,se=null,J=-1,W=null,ne=new on,me=new on,he=null,X=new Ne(0),re=0,_e=t.width,Me=t.height,xe=1,ze=null,ht=null,Ee=new on(0,0,_e,Me),Ie=new on(0,0,_e,Me),Ue=!1,ee=new Es,K=new $a,B=!1,k=!1,te=new Ft,ge=new C,pe=new on,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function Ve(){return se===null?xe:1}let D=n;function tt(b,U){return t.getContext(b,U)}let Ze,dt,ye,Tt,$e,Qe,I,w,Q,ve,ce,we,He,le,oe,Pe,N,de,ae,Oe,Ae,Le,je;try{let b={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),D===null){let U="webgl2";if(D=tt(U,b),D===null)throw tt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_t()}catch(b){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),mt("WebGLRenderer: "+b.message),b}function _t(){Ze=new Fv(D),Ze.init(),Ae=new _E(D,Ze),dt=new wv(D,Ze,e,Ae),ye=new xE(D,Ze),dt.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),O=D.createFramebuffer(),L=D.createFramebuffer(),F=D.createFramebuffer(),Tt=new Gv(D),$e=new sE,Qe=new EE(D,Ze,ye,$e,dt,Ae,Tt),I=new Ov(R),w=new V0(D),Le=new Tv(D,w),Q=new Bv(D,w,Tt,Le),ve=new Vv(D,Q,w,Le,Tt),de=new zv(D,dt,Qe),oe=new Av($e),ce=new iE(R,I,Ze,dt,Le,oe),we=new bE(R,$e),He=new oE,le=new dE(Ze),N=new bv(R,I,ye,ve,g,l),Pe=new vE(R,ve,dt),je=new TE(D,Tt,dt,ye),ae=new Rv(D,Ze,Tt),Oe=new kv(D,Ze,Tt),Tt.programs=ce.programs,R.capabilities=dt,R.extensions=Ze,R.properties=$e,R.renderLists=He,R.shadowMap=Pe,R.state=ye,R.info=Tt}x!==qn&&(P=new Xv(x,t.width,t.height,a,i,r));let Te=new ju(R,D);this.xr=Te,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=Ze.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ze.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(b){b!==void 0&&(xe=b,this.setSize(_e,Me,!1))},this.getSize=function(b){return b.set(_e,Me)},this.setSize=function(b,U,$=!0){if(Te.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=b,Me=U,t.width=Math.floor(b*xe),t.height=Math.floor(U*xe),$===!0&&(t.style.width=b+"px",t.style.height=U+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(_e*xe,Me*xe).floor()},this.setDrawingBufferSize=function(b,U,$){_e=b,Me=U,xe=$,t.width=Math.floor(b*$),t.height=Math.floor(U*$),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(x===qn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ne)},this.getViewport=function(b){return b.copy(Ee)},this.setViewport=function(b,U,$,z){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,U,$,z),ye.viewport(ne.copy(Ee).multiplyScalar(Ve()).round())},this.getScissor=function(b){return b.copy(Ie)},this.setScissor=function(b,U,$,z){b.isVector4?Ie.set(b.x,b.y,b.z,b.w):Ie.set(b,U,$,z),ye.scissor(me.copy(Ie).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(b){ye.setScissorTest(Ue=b)},this.setOpaqueSort=function(b){ze=b},this.setTransparentSort=function(b){ht=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,$=!0){let z=0;if(b){let q=!1;if(se!==null){let fe=se.texture.format;q=p.has(fe)}if(q){let fe=se.texture.type,ke=m.has(fe),Re=N.getClearColor(),We=N.getClearAlpha(),Je=Re.r,rt=Re.g,gt=Re.b;ke?(E[0]=Je,E[1]=rt,E[2]=gt,E[3]=We,D.clearBufferuiv(D.COLOR,0,E)):(y[0]=Je,y[1]=rt,y[2]=gt,y[3]=We,D.clearBufferiv(D.COLOR,0,y))}else z|=D.COLOR_BUFFER_BIT}U&&(z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),H=b},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),N.dispose(),He.dispose(),le.dispose(),Qe.dispose(),$e.dispose(),I.dispose(),ve.dispose(),Q.dispose(),Le.dispose(),je.dispose(),ce.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",Ci),Te.removeEventListener("sessionend",us),$n.stop()};function nt(b){b.preventDefault(),Cu("WebGLRenderer: Context Lost."),A=!0}function vt(){Cu("WebGLRenderer: Context Restored."),A=!1;let b=Tt.autoReset,U=Pe.enabled,$=Pe.autoUpdate,z=Pe.needsUpdate,q=Pe.type;_t(),Tt.autoReset=b,Pe.enabled=U,Pe.autoUpdate=$,Pe.needsUpdate=z,Pe.type=q}function Xe(b){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Dt(b){let U=b.target;U.removeEventListener("dispose",Dt),un(U)}function un(b){oi(b),$e.remove(b)}function oi(b){let U=$e.get(b).programs;U!==void 0&&(U.forEach(function($){ce.releaseProgram($)}),b.isShaderMaterial&&ce.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,$,z,q,fe){U===null&&(U=De);let ke=q.isMesh&&q.matrixWorld.determinantAffine()<0,Re=V(b,U,$,z,q);ye.setMaterial(z,ke);let We=$.index,Je=1;if(z.wireframe===!0){if(We=Q.getWireframeAttribute($),We===void 0)return;Je=2}let rt=$.drawRange,gt=$.attributes.position,Ke=rt.start*Je,xt=(rt.start+rt.count)*Je;fe!==null&&(Ke=Math.max(Ke,fe.start*Je),xt=Math.min(xt,(fe.start+fe.count)*Je)),We!==null?(Ke=Math.max(Ke,0),xt=Math.min(xt,We.count)):gt!=null&&(Ke=Math.max(Ke,0),xt=Math.min(xt,gt.count));let zt=xt-Ke;if(zt<0||zt===1/0)return;Le.setup(q,z,Re,$,We);let yt,ft=ae;if(We!==null&&(yt=w.get(We),ft=Oe,ft.setIndex(yt)),q.isMesh)z.wireframe===!0?(ye.setLineWidth(z.wireframeLinewidth*Ve()),ft.setMode(D.LINES)):ft.setMode(D.TRIANGLES);else if(q.isLine){let Bt=z.linewidth;Bt===void 0&&(Bt=1),ye.setLineWidth(Bt*Ve()),q.isLineSegments?ft.setMode(D.LINES):q.isLineLoop?ft.setMode(D.LINE_LOOP):ft.setMode(D.LINE_STRIP)}else q.isPoints?ft.setMode(D.POINTS):q.isSprite&&ft.setMode(D.TRIANGLES);if(q.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))ft.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Bt=q._multiDrawStarts,Ge=q._multiDrawCounts,ln=q._multiDrawCount,Pt=We?w.get(We).bytesPerElement:1,On=$e.get(z).currentProgram.getUniforms();for(let Zt=0;Zt<ln;Zt++)On.setValue(D,"_gl_DrawID",Zt),ft.render(Bt[Zt]/Pt,Ge[Zt])}else if(q.isInstancedMesh)ft.renderInstances(Ke,zt,q.count);else if($.isInstancedBufferGeometry){let Bt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ge=Math.min($.instanceCount,Bt);ft.renderInstances(Ke,zt,Ge)}else ft.render(Ke,zt)};function cs(b,U,$,z){H!==null&&b.isNodeMaterial&&H.setObject(z,b),B===!0&&oe.setState(b,$,!1),b.transparent===!0&&b.side===pt&&b.forceSinglePass===!1?(b.side=Gn,b.needsUpdate=!0,xi(b,U,z),b.side=bs,b.needsUpdate=!0,xi(b,U,z),b.side=pt):xi(b,U,z)}this.compile=function(b,U,$=null){$===null&&($=b),H!==null&&H.renderStart(b,U,$),S=le.get($),S.init(U),M.push(S),$.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),b!==$&&b.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),k=this.localClippingEnabled,B=oe.init(this.clippingPlanes,k),B===!0&&oe.setGlobalState(this.clippingPlanes,U),H!==null&&Pe.render(S.state.shadowsArray,$,U);let z=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let fe=q.material;if(fe)if(Array.isArray(fe))for(let ke=0;ke<fe.length;ke++){let Re=fe[ke];cs(Re,$,U,q),z.add(Re)}else cs(fe,$,U,q),z.add(fe)}),S=M.pop(),H!==null&&H.renderEnd(),z},this.compileAsync=function(b,U,$=null){let z=this.compile(b,U,$);return new Promise(q=>{function fe(){if(z.forEach(function(ke){let We=$e.get(ke).currentProgram;(We===void 0||We.isReady())&&z.delete(ke)}),z.size===0){q(b);return}setTimeout(fe,10)}Ze.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Yi=null;function Ls(b){Yi&&Yi(b)}function Ci(){$n.stop()}function us(){$n.start()}let $n=new vf;$n.setAnimationLoop(Ls),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(b){Yi=b,Te.setAnimationLoop(b),b===null?$n.stop():$n.start()},Te.addEventListener("sessionstart",Ci),Te.addEventListener("sessionend",us),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;H!==null&&H.renderStart(b,U);let $=Te.enabled===!0&&Te.isPresenting===!0,z=P!==null&&(se===null||$)&&P.begin(R,se);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(U),U=Te.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,U,se),S=le.get(b,M.length),S.init(U),S.state.textureUnits=Qe.getTextureUnits(),M.push(S),te.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?K.setFromArrayCamera(U):ee.setFromProjectionMatrix(te,hi,U.reversedDepth),k=this.localClippingEnabled,B=oe.init(this.clippingPlanes,k),T=He.get(b,v.length),T.init(),v.push(T),this.info.render.frame++,Te.enabled===!0&&Te.isPresenting===!0){let ke=R.xr.getDepthSensingMesh();ke!==null&&Hs(ke,U,-1/0,R.sortObjects)}Hs(b,U,0,R.sortObjects),T.finish(),H!==null&&H.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(ze,ht),Be=Te.enabled===!1||Te.isPresenting===!1||Te.hasDepthSensing()===!1,Be&&N.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),B===!0&&oe.beginShadows();let q=S.state.shadowsArray;if(Pe.render(q,b,U),B===!0&&oe.endShadows(),(z&&P.hasRenderPass())===!1){let ke=T.opaque,Re=T.transmissive;if(S.setupLights(),U.isArrayCamera){let We=U.cameras;if(Re.length>0)for(let Je=0,rt=We.length;Je<rt;Je++){let gt=We[Je];Ns(ke,Re,b,gt)}Be&&N.render(b);for(let Je=0,rt=We.length;Je<rt;Je++){let gt=We[Je];Ds(T,b,gt,gt.viewport)}}else Re.length>0&&Ns(ke,Re,b,U),Be&&N.render(b),Ds(T,b,U)}se!==null&&G===0&&(Qe.updateMultisampleRenderTarget(se),Qe.updateRenderTargetMipmap(se)),z&&P.end(R),b.isScene===!0&&b.onAfterRender(R,b,U),Le.resetDefaultState(),J=-1,W=null,M.pop(),M.length>0?(S=M[M.length-1],Qe.setTextureUnits(S.state.textureUnits),B===!0&&oe.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,H!==null&&H.renderEnd()};function Hs(b,U,$,z){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)S.pushLight(b),b.castShadow&&S.pushShadow(b);else if(b.isSprite){let ke=U.isArrayCamera?K:ee;if(!b.frustumCulled||b.intersectsFrustum(ke)){z&&pe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(te);let Re=ve.update(b),We=b.material;We.visible&&T.push(b,Re,We,$,pe.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let ke=U.isArrayCamera?K:ee;if(!b.frustumCulled||b.intersectsFrustum(ke)){let Re=ve.update(b),We=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),pe.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),pe.copy(Re.boundingSphere.center)),pe.applyMatrix4(b.matrixWorld).applyMatrix4(te)),Array.isArray(We)){let Je=Re.groups;for(let rt=0,gt=Je.length;rt<gt;rt++){let Ke=Je[rt],xt=We[Ke.materialIndex];xt&&xt.visible&&T.push(b,Re,xt,$,pe.z,Ke,U)}}else We.visible&&T.push(b,Re,We,$,pe.z,null,U)}}}let fe=b.children;for(let ke=0,Re=fe.length;ke<Re;ke++)Hs(fe[ke],U,$,z)}function Ds(b,U,$,z){let{opaque:q,transmissive:fe,transparent:ke}=b;S.setupLightsView($),B===!0&&oe.setGlobalState(R.clippingPlanes,$),z&&ye.viewport(ne.copy(z)),q.length>0&&Pi(q,U,$),fe.length>0&&Pi(fe,U,$),ke.length>0&&Pi(ke,U,$),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Ns(b,U,$,z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Ke=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new Pn(1,1,{generateMipmaps:!0,type:Ke?Ti:qn,minFilter:rs,samples:Math.max(4,dt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ht.workingColorSpace})}let fe=S.state.transmissionRenderTarget[z.id],ke=z.viewport||ne;fe.setSize(ke.z*R.transmissionResolutionScale,ke.w*R.transmissionResolutionScale);let Re=R.getRenderTarget(),We=R.getActiveCubeFace(),Je=R.getActiveMipmapLevel();R.setRenderTarget(fe),R.getClearColor(X),re=R.getClearAlpha(),re<1&&R.setClearColor(16777215,.5),R.clear(),Be&&N.render($);let rt=R.toneMapping;R.toneMapping=Bi;let gt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),B===!0&&oe.setGlobalState(R.clippingPlanes,z),Pi(b,$,z),Qe.updateMultisampleRenderTarget(fe),Qe.updateRenderTargetMipmap(fe),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let xt=0,zt=U.length;xt<zt;xt++){let yt=U[xt],{object:ft,geometry:Bt,material:Ge,group:ln}=yt;if(Ge.side===pt&&ft.layers.test(z.layers)){let Pt=Ge.side;Ge.side=Gn,Ge.needsUpdate=!0,Zi(ft,$,z,Bt,Ge,ln),Ge.side=Pt,Ge.needsUpdate=!0,Ke=!0}}Ke===!0&&(Qe.updateMultisampleRenderTarget(fe),Qe.updateRenderTargetMipmap(fe))}R.setRenderTarget(Re,We,Je),R.setClearColor(X,re),gt!==void 0&&(z.viewport=gt),R.toneMapping=rt}function Pi(b,U,$){let z=U.isScene===!0?U.overrideMaterial:null;for(let q=0,fe=b.length;q<fe;q++){let ke=b[q],{object:Re,geometry:We,group:Je}=ke,rt=ke.material;rt.allowOverride===!0&&z!==null&&(rt=z),Re.layers.test($.layers)&&Zi(Re,U,$,We,rt,Je)}}function Zi(b,U,$,z,q,fe){H!==null&&q.isNodeMaterial&&H.setObject(b,q),b.onBeforeRender(R,U,$,z,q,fe),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(R,U,$,z,b,fe),q.transparent===!0&&q.side===pt&&q.forceSinglePass===!1?(q.side=Gn,q.needsUpdate=!0,R.renderBufferDirect($,U,z,q,b,fe),q.side=bs,q.needsUpdate=!0,R.renderBufferDirect($,U,z,q,b,fe),q.side=pt):R.renderBufferDirect($,U,z,q,b,fe),b.onAfterRender(R,U,$,z,q,fe)}function vi(b){let U=0;for(let $ of b)$.texture!==null&&U++;return U}function xi(b,U,$){U.isScene!==!0&&(U=De);let z=$e.get(b),q=S.state.lights,fe=S.state.shadowsArray,ke=q.state.version,Re=ce.getParameters(b,q.state,fe,U,$,S.state.lightProbeGridArray),We=ce.getProgramCacheKey(Re),Je=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,z.fog=U.fog;let rt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=I.get(b.envMap||z.environment,rt),z.envMapRotation=z.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Je===void 0&&(b.addEventListener("dispose",Dt),Je=new Map,z.programs=Je,z.programVariants=new Map);let gt=Je.get(We);if(gt!==void 0){if(z.currentProgram===gt&&z.lightsStateVersion===ke)return Fs(b,Re),gt}else Re.uniforms=ce.getUniforms(b),H!==null&&b.isNodeMaterial&&H.build(b,$,Re),b.onBeforeCompile(Re,R),gt=ce.acquireProgram(Re,We),Je.set(We,gt),z.uniforms=Re.uniforms;let Ke=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ke.clippingPlanes=oe.uniform),Fs(b,Re),z.needsLights=Se(b),z.lightsStateVersion=ke,z.needsLights&&(Ke.ambientLightColor.value=q.state.ambient,Ke.lightProbe.value=q.state.probe,Ke.sunLights.value=q.state.sun,Ke.sunLightShadows.value=q.state.sunShadow,Ke.directionalLights.value=q.state.directional,Ke.directionalLightShadows.value=q.state.directionalShadow,Ke.spotLights.value=q.state.spot,Ke.spotLightShadows.value=q.state.spotShadow,Ke.rectAreaLights.value=q.state.rectArea,Ke.ltc_1.value=q.state.rectAreaLTC1,Ke.ltc_2.value=q.state.rectAreaLTC2,Ke.pointLights.value=q.state.point,Ke.pointLightShadows.value=q.state.pointShadow,Ke.hemisphereLights.value=q.state.hemi,Ke.sunShadowMatrix.value=q.state.sunShadowMatrix,Ke.sunShadowCascade.value=q.state.sunShadowCascade,Ke.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ke.spotLightMatrix.value=q.state.spotLightMatrix,Ke.spotLightMap.value=q.state.spotLightMap,Ke.pointShadowMatrix.value=q.state.pointShadowMatrix),z.numLightProbeGrids=vi(S.state.lightProbeGridArray),z.currentProgram=gt,z.uniformsList=null,gt}function Us(b,U,$,z,q){let fe=$e.get(b),ke=fe.currentProgram.id+","+z+","+q,Re=fe.programVariants.get(ke);return Re===void 0?(Re=xi(b,U,$),fe.programVariants.set(ke,Re)):(fe.currentProgram=Re,fe.uniformsList=null,fe.outputColorSpace=z,fe.toneMapping=q),Re}function Os(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=zr.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Fs(b,U){let $=$e.get(b);$.outputColorSpace=U.outputColorSpace,$.batching=U.batching,$.batchingColor=U.batchingColor,$.instancing=U.instancing,$.instancingColor=U.instancingColor,$.instancingMorph=U.instancingMorph,$.skinning=U.skinning,$.morphTargets=U.morphTargets,$.morphNormals=U.morphNormals,$.morphColors=U.morphColors,$.morphTargetsCount=U.morphTargetsCount,$.numClippingPlanes=U.numClippingPlanes,$.numIntersection=U.numClipIntersection,$.vertexAlphas=U.vertexAlphas,$.vertexTangents=U.vertexTangents,$.toneMapping=U.toneMapping}function V(b,U,$,z,q){U.isScene!==!0&&(U=De),Qe.resetTextureUnits();let fe=U.fog,ke=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?U.environment:null,Re=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ht.workingColorSpace,We=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Je=I.get(z.envMap||ke,We),rt=z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,gt=!!$.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ke=!!$.morphAttributes.position,xt=!!$.morphAttributes.normal,zt=!!$.morphAttributes.color,yt=Bi;z.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(yt=R.toneMapping);let ft=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Bt=ft!==void 0?ft.length:0,Ge=$e.get(z),ln=S.state.lights;if(B===!0&&(k===!0||b!==W)){let Wt=b===W&&z.id===J;oe.setState(z,b,Wt)}let Pt=!1,On=!1;z.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==ln.state.version||q.isBatchedMesh&&Ge.batching===!1||!q.isBatchedMesh&&Ge.batching===!0||q.isBatchedMesh&&Ge.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ge.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ge.instancing===!1||!q.isInstancedMesh&&Ge.instancing===!0||q.isSkinnedMesh&&Ge.skinning===!1||!q.isSkinnedMesh&&Ge.skinning===!0||q.isInstancedMesh&&Ge.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ge.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ge.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ge.instancingMorph===!1&&q.morphTexture!==null||Ge.envMap!==Je||z.fog===!0&&Ge.fog!==fe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==oe.numPlanes||Ge.numIntersection!==oe.numIntersection)||Ge.vertexAlphas!==rt||Ge.vertexTangents!==gt||Ge.morphTargets!==Ke||Ge.morphNormals!==xt||Ge.morphColors!==zt||Ge.morphTargetsCount!==Bt||Ge.numLightProbeGrids!==vi(S.state.lightProbeGridArray)?Pt=!0:(Ge.outputColorSpace!==Re||Ge.toneMapping!==yt)&&(On=!0):(Pt=!0,Ge.__version=z.version);let Zt=Ge.currentProgram;(Pt===!0||On===!0)&&(Zt=On===!0?Us(z,U,q,Re,yt):xi(z,U,q),H&&z.isNodeMaterial&&H.onUpdateProgram(z,Zt,Ge));let Ii=!1,jn=!1,ai=!1,It=Zt.getUniforms(),sn=Ge.uniforms;if(ye.useProgram(Zt.program)&&(Ii=!0,jn=!0,ai=!0),z.id!==J&&(J=z.id,jn=!0),Ii||W!==b){ye.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),It.setValue(D,"projectionMatrix",b.projectionMatrix),It.setValue(D,"viewMatrix",b.matrixWorldInverse);let rn=It.map.cameraPosition;rn!==void 0&&rn.setValue(D,ge.setFromMatrixPosition(b.matrixWorld)),dt.logarithmicDepthBuffer&&It.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&It.setValue(D,"isOrthographic",b.isOrthographicCamera===!0),W!==b&&(W=b,jn=!0,ai=!0)}if(Ge.needsLights&&(ln.state.sunShadowMap.length>0&&It.setValue(D,"sunShadowMap",ln.state.sunShadowMap,Qe),ln.state.directionalShadowMap.length>0&&It.setValue(D,"directionalShadowMap",ln.state.directionalShadowMap,Qe),ln.state.spotShadowMap.length>0&&It.setValue(D,"spotShadowMap",ln.state.spotShadowMap,Qe),ln.state.pointShadowMap.length>0&&It.setValue(D,"pointShadowMap",ln.state.pointShadowMap,Qe)),q.isSkinnedMesh){It.setOptional(D,q,"bindMatrix"),It.setOptional(D,q,"bindMatrixInverse");let Wt=q.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),It.setValue(D,"boneTexture",Wt.boneTexture,Qe))}q.isBatchedMesh&&(It.setOptional(D,q,"batchingTexture"),It.setValue(D,"batchingTexture",q._matricesTexture,Qe),It.setOptional(D,q,"batchingIdTexture"),It.setValue(D,"batchingIdTexture",q._indirectTexture,Qe),It.setOptional(D,q,"batchingColorTexture"),q._colorsTexture!==null&&It.setValue(D,"batchingColorTexture",q._colorsTexture,Qe));let Tn=$.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&de.update(q,$,Zt),(jn||Ge.receiveShadow!==q.receiveShadow)&&(Ge.receiveShadow=q.receiveShadow,It.setValue(D,"receiveShadow",q.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&U.environment!==null&&(sn.envMapIntensity.value=U.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=wE()),jn){if(It.setValue(D,"toneMappingExposure",R.toneMappingExposure),Ge.needsLights&&Ce(sn,ai),fe&&z.fog===!0&&we.refreshFogUniforms(sn,fe),we.refreshMaterialUniforms(sn,z,xe,Me,S.state.transmissionRenderTarget[b.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Wt=_,rn=0;for(let Kt of S.state.lightProbeGridArray)Kt.texture!==null&&(Wt.textures[rn]=Kt.texture,Wt.min[rn]=Kt.boundingBox.min,Wt.max[rn]=Kt.boundingBox.max,Wt.resolution[rn]=Kt.resolution,rn++);for(let Kt in Wt)Wt[Kt].length=rn;sn.probesSH.value=Wt.textures,sn.probesMin.value=Wt.min,sn.probesMax.value=Wt.max,sn.probesResolution.value=Wt.resolution}zr.upload(D,Os(Ge),sn,Qe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(zr.upload(D,Os(Ge),sn,Qe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&It.setValue(D,"center",q.center),It.setValue(D,"modelViewMatrix",q.modelViewMatrix),It.setValue(D,"normalMatrix",q.normalMatrix),It.setValue(D,"modelMatrix",q.matrixWorld),z.uniformsGroups!==void 0){let Wt=z.uniformsGroups;for(let rn=0,Kt=Wt.length;rn<Kt;rn++){let hr=Wt[rn];je.update(hr,Zt),je.bind(hr,Zt)}}return Zt}function Ce(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Se(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(b,U,$){let z=$e.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),$e.get(b.texture).__webglTexture=U,$e.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:$,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let $=$e.get(b);$.__webglFramebuffer=U,$.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,$=0){se=b,Y=U,G=$;let z=null,q=!1,fe=!1;if(b){let Re=$e.get(b);if(Re.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(D.FRAMEBUFFER,Re.__webglFramebuffer),ne.copy(b.viewport),me.copy(b.scissor),he=b.scissorTest,ye.viewport(ne),ye.scissor(me),ye.setScissorTest(he),J=-1;return}else if(Re.__webglFramebuffer===void 0)Qe.setupRenderTarget(b);else if(Re.__hasExternalTextures)Qe.rebindTextures(b,$e.get(b.texture).__webglTexture,$e.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let rt=b.depthTexture;if(Re.__boundDepthTexture!==rt){if(rt!==null&&$e.has(rt)&&(b.width!==rt.image.width||b.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(b)}}let We=b.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(fe=!0);let Je=$e.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Je[U])?z=Je[U][$]:z=Je[U],q=!0):b.samples>0&&Qe.useMultisampledRTT(b)===!1?z=$e.get(b).__webglMultisampledFramebuffer:Array.isArray(Je)?z=Je[$]:z=Je,ne.copy(b.viewport),me.copy(b.scissor),he=b.scissorTest}else ne.copy(Ee).multiplyScalar(xe).floor(),me.copy(Ie).multiplyScalar(xe).floor(),he=Ue;if($!==0&&(z=O),ye.bindFramebuffer(D.FRAMEBUFFER,z)&&ye.drawBuffers(b,z),ye.viewport(ne),ye.scissor(me),ye.setScissorTest(he),q){let Re=$e.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,Re.__webglTexture,$)}else if(fe){let Re=U;for(let We=0;We<b.textures.length;We++){let Je=$e.get(b.textures[We]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+We,Je.__webglTexture,$,Re)}}else if(b!==null&&$!==0){let Re=$e.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Re.__webglTexture,$)}J=-1};function et(b){let U=$e.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=dt.textureFormatReadable(b.format),U.__typeReadable=dt.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,$,z,q,fe,ke,Re=0){if(!(b&&b.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=$e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(We=We[ke],Array.isArray(We)&&(We=We[0])),We){ye.bindFramebuffer(D.FRAMEBUFFER,We);try{let Je=b.textures[Re],rt=Je.format,gt=Je.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re);let Ke=et(Je);if(Ke.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ke.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-z&&$>=0&&$<=b.height-q&&D.readPixels(U,$,z,q,Ae.convert(rt),Ae.convert(gt),fe)}finally{let Je=se!==null?$e.get(se).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(b,U,$,z,q,fe,ke,Re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=$e.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(We=We[ke],Array.isArray(We)&&(We=We[0])),We)if(U>=0&&U<=b.width-z&&$>=0&&$<=b.height-q){ye.bindFramebuffer(D.FRAMEBUFFER,We);let Je=b.textures[Re],rt=Je.format,gt=Je.type;b.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re);let Ke=et(Je);if(Ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,xt),D.bufferData(D.PIXEL_PACK_BUFFER,fe.byteLength,D.STREAM_READ),D.readPixels(U,$,z,q,Ae.convert(rt),Ae.convert(gt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let zt=se!==null?$e.get(se).__webglFramebuffer:null;ye.bindFramebuffer(D.FRAMEBUFFER,zt);let yt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Od(D,yt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,xt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,fe),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(xt),D.deleteSync(yt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,$=0){let z=Math.pow(2,-$),q=Math.floor(b.image.width*z),fe=Math.floor(b.image.height*z),ke=U!==null?U.x:0,Re=U!==null?U.y:0;Qe.setTexture2D(b,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,ke,Re,q,fe),ye.unbindTexture()},this.copyTextureToTexture=function(b,U,$=null,z=null,q=0,fe=0){let ke,Re,We,Je,rt,gt,Ke,xt,zt,yt=b.isCompressedTexture?b.mipmaps[fe]:b.image;if($!==null)ke=$.max.x-$.min.x,Re=$.max.y-$.min.y,We=$.isBox3?$.max.z-$.min.z:1,Je=$.min.x,rt=$.min.y,gt=$.isBox3?$.min.z:0;else{let It=Math.pow(2,-q);ke=Math.floor(yt.width*It),Re=Math.floor(yt.height*It),b.isDataArrayTexture?We=yt.depth:b.isData3DTexture?We=Math.floor(yt.depth*It):We=1,Je=0,rt=0,gt=0}z!==null?(Ke=z.x,xt=z.y,zt=z.z):(Ke=0,xt=0,zt=0);let ft=Ae.convert(U.format),Bt=Ae.convert(U.type),Ge;U.isData3DTexture?(Qe.setTexture3D(U,0),Ge=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Qe.setTexture2DArray(U,0),Ge=D.TEXTURE_2D_ARRAY):(Qe.setTexture2D(U,0),Ge=D.TEXTURE_2D),ye.activeTexture(D.TEXTURE0),ye.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),ye.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ye.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let ln=ye.getParameter(D.UNPACK_ROW_LENGTH),Pt=ye.getParameter(D.UNPACK_IMAGE_HEIGHT),On=ye.getParameter(D.UNPACK_SKIP_PIXELS),Zt=ye.getParameter(D.UNPACK_SKIP_ROWS),Ii=ye.getParameter(D.UNPACK_SKIP_IMAGES);ye.pixelStorei(D.UNPACK_ROW_LENGTH,yt.width),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt.height),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,Je),ye.pixelStorei(D.UNPACK_SKIP_ROWS,rt),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,gt);let jn=b.isDataArrayTexture||b.isData3DTexture,ai=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let It=$e.get(b),sn=$e.get(U),Tn=$e.get(It.__renderTarget),Wt=$e.get(sn.__renderTarget);ye.bindFramebuffer(D.READ_FRAMEBUFFER,Tn.__webglFramebuffer),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let rn=0;rn<We;rn++)jn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$e.get(b).__webglTexture,q,gt+rn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$e.get(U).__webglTexture,fe,zt+rn)),D.blitFramebuffer(Je,rt,Je+ke,rt+Re,Ke,xt,Ke+ke,xt+Re,D.DEPTH_BUFFER_BIT,D.NEAREST);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||$e.has(b)){let It=$e.get(b),sn=$e.get(U);ye.bindFramebuffer(D.READ_FRAMEBUFFER,L),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,F);for(let Tn=0;Tn<We;Tn++)jn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.__webglTexture,q,gt+Tn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,q),ai?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,sn.__webglTexture,fe,zt+Tn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,sn.__webglTexture,fe),q!==0?D.blitFramebuffer(Je,rt,Je+ke,rt+Re,Ke,xt,Ke+ke,xt+Re,D.COLOR_BUFFER_BIT,D.NEAREST):ai?D.copyTexSubImage3D(Ge,fe,Ke,xt,zt+Tn,Je,rt,ke,Re):D.copyTexSubImage2D(Ge,fe,Ke,xt,Je,rt,ke,Re);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ai?b.isDataTexture||b.isData3DTexture?D.texSubImage3D(Ge,fe,Ke,xt,zt,ke,Re,We,ft,Bt,yt.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Ge,fe,Ke,xt,zt,ke,Re,We,ft,yt.data):D.texSubImage3D(Ge,fe,Ke,xt,zt,ke,Re,We,ft,Bt,yt):b.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,fe,Ke,xt,ke,Re,ft,Bt,yt.data):b.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,fe,Ke,xt,yt.width,yt.height,ft,yt.data):D.texSubImage2D(D.TEXTURE_2D,fe,Ke,xt,ke,Re,ft,Bt,yt);ye.pixelStorei(D.UNPACK_ROW_LENGTH,ln),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,On),ye.pixelStorei(D.UNPACK_SKIP_ROWS,Zt),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,Ii),fe===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&D.generateMipmap(Ge),ye.unbindTexture()},this.initRenderTarget=function(b){$e.get(b).__webglFramebuffer===void 0&&Qe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Qe.setTextureCube(b,0):b.isData3DTexture?Qe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Qe.setTexture2DArray(b,0):Qe.setTexture2D(b,0),ye.unbindTexture()},this.resetState=function(){Y=0,G=0,se=null,ye.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ht._getUnpackColorSpace()}};function ir(s,e){let t=s.length;if(e<=s[0][0])return s[0][1];if(e>=s[t-1][0])return s[t-1][1];let n=0;for(let T=0;T<t-1;T++)if(e>=s[T][0]&&e<=s[T+1][0]){n=T;break}let i=s[Math.max(0,n-1)],r=s[n],o=s[n+1],a=s[Math.min(t-1,n+2)],l=o[0]-r[0],c=l>1e-6?(e-r[0])/l:0,u=(r[1]-i[1])/Math.max(1e-6,r[0]-i[0]),d=(o[1]-r[1])/Math.max(1e-6,l),h=(a[1]-o[1])/Math.max(1e-6,a[0]-o[0]),f=n===0?d:u*d<=0?0:.5*(u+d),g=n+1===t-1?d:d*h<=0?0:.5*(d+h),x=c*c,p=x*c,m=2*p-3*x+1,E=p-2*x+c,y=-2*p+3*x,_=p-x;return m*r[1]+E*l*f+y*o[1]+_*l*g}function AE(s,e){let t=s.length-3,n=j.clamp(e,0,1)*t,i=Math.min(t-1,Math.floor(n)),r=n-i,o=s[i],a=s[i+1],l=s[i+2],c=s[i+3],u=r*r,d=u*r,h=.5*(2*a[0]+(-o[0]+l[0])*r+(2*o[0]-5*a[0]+4*l[0]-c[0])*u+(-o[0]+3*a[0]-3*l[0]+c[0])*d),f=.5*(2*a[1]+(-o[1]+l[1])*r+(2*o[1]-5*a[1]+4*l[1]-c[1])*u+(-o[1]+3*a[1]-3*l[1]+c[1])*d);return[h,f]}var Yt=-2.35,Nn=2.35,tr=1.7,nr=-1.72,Un=1.39,Mn=-1.32,ii=.336,Af=.362,si=.368,zi=-.02,as=.88,ls=-.9,Vi=-.06,Xr=1.05,uc=2.16,Yn=-1.96,jt=-2.18,CE=[[-2.35,.215],[-2.2,.195],[-1.82,.174],[-1.32,.165],[0,.165],[1.39,.165],[1.88,.17],[2.18,.178],[2.35,.188]],PE=[[-2.35,.675],[-2.22,.842],[-1.98,.915],[-1.66,.93],[-1.32,.918],[-.5,.888],[.25,.858],[1.02,.832],[1.48,.805],[1.86,.758],[2.12,.708],[2.26,.665],[2.35,.625]],IE=[[-2.35,.675],[-2.25,.882],[-2.11,1.118],[-1.96,1.268],[-1.66,1.32],[-1,1.335],[-.22,1.338],[.22,1.318],[.64,1.125],[1.04,.87],[1.48,.845],[1.86,.788],[2.12,.728],[2.26,.678],[2.35,.625]],Qu=[[-1.72,.914],[-1.52,.926],[-1.32,.936],[-.6,.914],[.18,.908],[.88,.914],[1.39,.932],[1.7,.908]],LE=[[-2.35,0],[-2.22,.34],[-2.02,.495],[-1.74,.555],[-1.08,.582],[-.22,.586],[.22,.568],[.68,.588],[1.04,.658],[1.52,.648],[1.88,.578],[2.16,.39],[2.35,0]];function Cf(s){return ir(CE,s)}function HE(s){return ir(PE,s)}function Rs(s){return ir(IE,s)}function qr(s){if(s>tr){let e=ir(Qu,tr),t=j.clamp((s-tr)/(Nn-tr),0,1);return e*Math.pow(Math.max(0,1-Math.pow(t,2.38)),.44)}if(s<nr){let e=ir(Qu,nr),t=j.clamp((nr-s)/(nr-Yt),0,1);return e*Math.pow(Math.max(0,1-Math.pow(t,2.68)),.43)}return ir(Qu,s)}function DE(s){let e=qr(s),t=ir(LE,s);return Math.min(t,e*.78)}function NE(s){for(let e of[Un,Mn]){let t=Math.abs(s-e);if(t<si-1e-5){let n=Cf(s),i=Af,r=i*.985;if(t<=r)return Math.max(n,ii+Math.sqrt(Math.max(0,i*i-t*t)));let o=j.clamp((t-r)/(si-r),0,1),a=ii+Math.sqrt(i*i-r*r);return j.lerp(a,n,Math.pow(o,.72))}}return null}function hc(s){let e=NE(s);if(e===null)return 0;let t=0,n=.55;for(let i=0;i<14;i++){let r=.5*(t+n);Ot(1,s,r).y<e?t=r:n=r}return .5*(t+n)}function Ot(s,e,t){let n=Cf(e),i=HE(e),r=Rs(e),o=qr(e),a=DE(e),l=Math.max(0,r-i),c=Math.max(.06,i-n),u=j.smoothstep(l,.03,.16),d=[o*.71,n-.014],h=[o*.945,n+c*.19],f=[o*1,n+c*.54],g=[o*.895,i],x=j.lerp(o*.64,j.lerp(o*.895,a,.52)+.036,u),p=i+l*.5,m=j.lerp(o*.34,a,u),E=i+l*j.lerp(.84,.955,u),y=[0,r],_=[o*.46,n-.034],T=[-m,E],[S,v]=AE([_,d,h,f,g,[x,p],[m,E],y,T],t),M=Math.max(0,S),P=e;if(e>1.88){let R=j.smoothstep(e,1.88,Nn),A=Math.sin(Math.pow(j.clamp(t,0,1),.72)*Math.PI),H=.018*j.smoothstep(t,0,.24)*(1-j.smoothstep(t,.35,.65));P+=(.052*A+H)*R}else if(e<-1.86){let R=j.smoothstep(-e,1.86,-Yt),A=Math.sin(j.clamp((t-.02)/.42,0,1)*Math.PI),H=Math.sin(Math.pow(j.clamp(t,0,1),.85)*Math.PI);P-=(.026*H+.044*A)*R}if(e>-.94&&e<.86&&t>.1&&t<.45){let R=.24+.12*j.smoothstep(e,.82,-.9),A=Math.abs(t-R);if(A<.075){let H=Math.cos(A/.075*Math.PI*.5);M-=.01*H*H}}for(let R of[Un,Mn]){let A=Math.hypot(e-R,v-ii),H=Af+.045,O=.085,L=Math.abs(A-H);if(L<O){let F=.5*(1+Math.cos(L/O*Math.PI));M+=F*F*.018}}if(e>1.1&&e<2.2&&t>.72){let R=j.smoothstep(t,.72,.96),A=Math.sin(j.clamp((e-1.1)/(2.2-1.1),0,1)*Math.PI);return new C(s*M,v+.014*R*A,P)}return new C(s*M,v,P)}var Pf=[{id:"red",label:"Rood",primaryHex:"#FF2B14",secondaryHex:"#FF8A65",swatch:"#FF2B14"},{id:"amber",label:"Amber",primaryHex:"#FF9D00",secondaryHex:"#FFF1B8",swatch:"#F59E0B"},{id:"cyan",label:"Cyaan",primaryHex:"#00D9FF",secondaryHex:"#D6FAFF",swatch:"#06B6D4"},{id:"white",label:"Wit",primaryHex:"#DCEBFF",secondaryHex:"#FFFFFF",swatch:"#E2E8F0"},{id:"emerald",label:"Groen",primaryHex:"#10E88A",secondaryHex:"#D1FFE9",swatch:"#10B981"}];function eh(s="MAXIMUS",e=8){let i=document.createElement("canvas");i.width=1040,i.height=220;let r=i.getContext("2d");if(r){let a=r.createLinearGradient(0,0,0,220);a.addColorStop(0,"#FAD018"),a.addColorStop(.5,"#F3BE08"),a.addColorStop(1,"#E2AA04"),r.fillStyle=a,r.fillRect(0,0,1040,220),r.fillStyle="rgba(255, 255, 255, 0.04)";for(let y=0;y<220;y+=6)r.fillRect(0,y,1040,2);let l=114,c=r.createLinearGradient(0,0,0,220);c.addColorStop(0,"#0E42A8"),c.addColorStop(1,"#082E7A"),r.fillStyle=c,r.fillRect(0,0,l,220);let u=l/2,d=66,h=31;r.fillStyle="#FFCC00";for(let y=0;y<12;y++){let _=y/12*Math.PI*2-Math.PI/2,T=u+Math.cos(_)*h,S=d+Math.sin(_)*h;UE(r,T,S,5,5.2,2.3)}r.fillStyle="#FFFFFF",r.font='700 54px "Outfit", "Arial Narrow", Arial, sans-serif',r.textAlign="center",r.textBaseline="middle",r.fillText("NL",l/2,162),r.strokeStyle="#111318",r.lineWidth=10,r.strokeRect(5,5,1030,210),r.strokeStyle="rgba(255, 255, 255, 0.35)",r.lineWidth=2,r.strokeRect(12,12,1016,196);let f=(s.trim()||"MAXIMUS").toUpperCase().slice(0,10),g=l+(1040-l)/2,x=220/2+5,p=136;r.font=`700 ${p}px "Outfit", "Arial Black", "Helvetica Neue", sans-serif`;let m=1040-l-64,E=r.measureText(f).width;E>m&&(p=Math.floor(p*(m/E)),r.font=`700 ${p}px "Outfit", "Arial Black", "Helvetica Neue", sans-serif`),r.textAlign="center",r.textBaseline="middle",r.fillStyle="rgba(255, 240, 150, 0.55)",r.fillText(f,g+2,x+3),r.fillStyle="#0D1014",r.fillText(f,g,x),r.strokeStyle="rgba(255, 255, 255, 0.14)",r.lineWidth=1.5,r.strokeText(f,g-.5,x-.5)}let o=new en(i);return o.colorSpace=Ut,o.anisotropy=Math.max(1,e),o.needsUpdate=!0,o}function UE(s,e,t,n,i,r){let o=Math.PI/2*3,a=Math.PI/n;s.beginPath(),s.moveTo(e,t-i);for(let l=0;l<n;l++)s.lineTo(e+Math.cos(o)*i,t+Math.sin(o)*i),o+=a,s.lineTo(e+Math.cos(o)*r,t+Math.sin(o)*r),o+=a;s.lineTo(e,t-i),s.closePath(),s.fill()}function If(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");if(t){t.clearRect(0,0,512,512);let i=t.createRadialGradient(512/2,512/2,512*.08,512/2,512/2,512*.48);i.addColorStop(0,"rgba(0, 0, 0, 0.85)"),i.addColorStop(.55,"rgba(0, 0, 0, 0.52)"),i.addColorStop(.82,"rgba(0, 0, 0, 0.16)"),i.addColorStop(1,"rgba(0, 0, 0, 0.0)"),t.fillStyle=i,t.fillRect(0,0,512,512)}let n=new en(e);return n.colorSpace=Ut,n.needsUpdate=!0,n}var th=`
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
`,Lf=`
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
`,OE=`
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
`;function Yr(s,e){let t=new Ne(s),n=new Ne(e),i=new qt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uIsHalo:{value:0},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:th,fragmentShader:Lf,transparent:!0,depthWrite:!1,blending:In,side:pt}),r=new qt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uIsHalo:{value:1},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:th,fragmentShader:Lf,transparent:!0,depthWrite:!1,blending:Ln,side:pt}),o=new qt({uniforms:{uPhase:{value:0},uIntensity:{value:0},uColorPrimary:{value:t.clone()},uColorHot:{value:n.clone()}},vertexShader:th,fragmentShader:OE,transparent:!0,depthWrite:!1,blending:Ln,side:pt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return{coreMaterial:i,haloMaterial:r,panelAuraMaterial:o,setIntensity(a){i.uniforms.uIntensity.value=a,r.uniforms.uIntensity.value=a,o.uniforms.uIntensity.value=a},setPhase(a){i.uniforms.uPhase.value=a,r.uniforms.uPhase.value=a,o.uniforms.uPhase.value=a},setColors(a,l){i.uniforms.uColorPrimary.value.set(a),i.uniforms.uColorHot.value.set(l),r.uniforms.uColorPrimary.value.set(a),r.uniforms.uColorHot.value.set(l),o.uniforms.uColorPrimary.value.set(a),o.uniforms.uColorHot.value.set(l)},dispose(){i.dispose(),r.dispose(),o.dispose()}}}function nh(s=8,e="#0d1016"){let i=R=>(R-Yt)/(Nn-Yt)*2048,r=R=>(1-R)*1024,o=()=>{let R=document.createElement("canvas");return R.width=2048,R.height=1024,{canvas:R,ctx:R.getContext("2d")}},a=o(),l=o(),c=o(),u=o(),d=o(),h=a.ctx,f=l.ctx,g=c.ctx,x=u.ctx,p=d.ctx;h.fillStyle=e,h.fillRect(0,0,2048,1024),f.fillStyle="rgb(38, 38, 38)",f.fillRect(0,0,2048,1024),g.fillStyle="rgb(128, 128, 128)",g.fillRect(0,0,2048,1024),x.fillStyle="#ffffff",x.fillRect(0,0,2048,1024),p.fillStyle="#000000",p.fillRect(0,0,2048,1024),h.fillStyle="#090b0f",h.fillRect(0,r(.08),2048,1024-r(.08)),f.fillStyle="rgb(148, 148, 148)",f.fillRect(0,r(.08),2048,1024-r(.08)),g.fillStyle="rgb(28, 28, 28)",g.fillRect(0,r(.08),2048,1024-r(.08));let m=(R,A=10)=>{h.save(),R(h),h.lineJoin="round",h.lineCap="round",h.strokeStyle="#05070a",h.lineWidth=A*2,h.stroke(),h.restore(),f.save(),R(f),f.lineJoin="round",f.lineCap="round",f.strokeStyle="rgb(140, 140, 140)",f.lineWidth=A*2,f.stroke(),f.restore(),x.save(),R(x),x.fillStyle="#000000",x.fill(),x.strokeStyle="#ffffff",x.lineWidth=Math.max(4,A*.85),x.lineJoin="round",x.stroke(),x.restore(),p.save(),R(p),p.fillStyle="#ffffff",p.fill(),p.restore()};m(R=>{R.beginPath(),R.moveTo(i(.28),r(1.08)),R.lineTo(i(1.03),r(1.08)),R.lineTo(i(1.01),r(.808)),R.bezierCurveTo(i(.76),r(.808),i(.48),r(.818),i(.26),r(.835)),R.closePath()},10);let E=R=>{R.beginPath(),R.moveTo(i(1),r(.515)),R.bezierCurveTo(i(.76),r(.665),i(.42),r(.768),i(0),r(.772)),R.bezierCurveTo(i(-.62),r(.772),i(-1.3),r(.755),i(-1.72),r(.715)),R.quadraticCurveTo(i(-1.89),r(.648),i(-1.78),r(.582)),R.bezierCurveTo(i(-1.26),r(.552),i(-.2),r(.525),i(1),r(.515)),R.closePath()};m(E,6);let y=(R,A,H=0)=>{let O=L=>{L.beginPath(),L.moveTo(i(R),r(.51)),L.lineTo(i(A),r(.51)),L.lineTo(i(A+H),r(.785)),L.lineTo(i(R+H),r(.785)),L.closePath()};h.save(),E(h),h.clip(),O(h),h.fillStyle="#07090d",h.fill(),h.restore(),f.save(),E(f),f.clip(),O(f),f.fillStyle="rgb(20, 20, 20)",f.fill(),f.restore(),x.save(),E(x),x.clip(),O(x),x.fillStyle="#ffffff",x.fill(),x.restore(),p.save(),E(p),p.clip(),O(p),p.fillStyle="#000000",p.fill(),p.restore()};y(.855,.895,-.04),y(Vi-.015,zi+.035,0),y(-.965,ls+.025,.025),h.save(),E(h),h.lineJoin="round",h.lineCap="round",h.strokeStyle="#e4ebf4",h.lineWidth=10,h.stroke(),h.restore(),f.save(),E(f),f.lineJoin="round",f.lineCap="round",f.strokeStyle="rgb(18, 18, 18)",f.lineWidth=10,f.stroke(),f.restore(),g.save(),E(g),g.lineJoin="round",g.lineCap="round",g.strokeStyle="rgb(250, 250, 250)",g.lineWidth=10,g.stroke(),g.restore(),x.save(),E(x),x.lineJoin="round",x.lineCap="round",x.strokeStyle="#ffffff",x.lineWidth=13,x.stroke(),x.restore(),h.strokeStyle="#040507",h.lineWidth=3;for(let R of[as,zi,Vi,ls])h.beginPath(),h.moveTo(i(R),r(.05)),h.lineTo(i(R),r(.51)),h.stroke();h.beginPath(),h.arc(i(-1.66),r(.38),21,0,Math.PI*2),h.stroke(),h.fillStyle="#dce4ee",h.beginPath(),h.ellipse(i(1.02),r(.335),14,6,-.08,0,Math.PI*2),h.fill(),h.strokeStyle="#1b2029",h.lineWidth=2,h.stroke();let _=(R,A)=>{let H=new en(R);return H.colorSpace=A?Ut:Hn,H.anisotropy=Math.max(1,s),H.needsUpdate=!0,H},T=_(a.canvas,!0),S=_(l.canvas,!1),v=_(c.canvas,!1),M=_(u.canvas,!1),P=_(d.canvas,!1);return{colorMap:T,roughnessMap:S,metalnessMap:v,opaqueAlphaMap:M,glassAlphaMap:P,dispose(){T.dispose(),S.dispose(),v.dispose(),M.dispose(),P.dispose()}}}function Hf(s,e,t,n,i){let r=s.getSpacedPoints(n),o=[];for(let x=0;x<=n;x++)o.push(s.getTangent(x/n).normalize());let a=[],l=[],c=[],u=new C,d=new C,h=e*.5,f=t*.5;for(let x=0;x<=n;x++){let p=o[x];d.copy(i).addScaledVector(p,-i.dot(p)),d.lengthSq()<1e-4?d.set(0,1,0):d.normalize(),u.crossVectors(d,p).normalize();let m=r[x],E=x/n,y=m.clone().addScaledVector(u,-h).addScaledVector(d,f),_=m.clone().addScaledVector(u,h).addScaledVector(d,f),T=m.clone().addScaledVector(u,h).addScaledVector(d,-f),S=m.clone().addScaledVector(u,-h).addScaledVector(d,-f);if(a.push(y.x,y.y,y.z,_.x,_.y,_.z,T.x,T.y,T.z,S.x,S.y,S.z),l.push(E,0,E,1,E,1,E,0),x<n){let v=x*4,M=(x+1)*4;c.push(v+0,M+0,M+1,v+0,M+1,v+1),c.push(v+1,M+1,M+2,v+1,M+2,v+2),c.push(v+2,M+2,M+3,v+2,M+3,v+3),c.push(v+3,M+3,M+0,v+3,M+0,v+0)}}let g=new ot;return g.setAttribute("position",new ct(a,3)),g.setAttribute("uv",new ct(l,2)),g.setIndex(c),g.computeVertexNormals(),g}function mi(s,e,t,n){let i=Math.cos(-.22),r=Math.sin(-.22);return new C(s+e,.43+t*i-n*r,-.1+t*r+n*i)}function Zn(s,e,t){let n=Math.cos(-.24),i=Math.sin(-.24);return new C(s,.65+e*n-t*i,-.955+e*i+t*n)}function FE(){let s=[],e=[{id:"bestuurder",sx:.35,side:1},{id:"bijrijder",sx:-.35,side:-1}];for(let n of e){let i=n.side,r=n.sx,o=[mi(r,i*.19,.49,.054),mi(r,i*.14,.42,.075),mi(r,i*.05,.3,.078),mi(r,-i*.045,.17,.078),mi(r,-i*.14,.06,.072),new C(r-i*.195,.468,-.012)],a=[new C(r-i*.195,.468,-.012),new C(r-i*.1,.468,.068),new C(r,.467,.092),new C(r+i*.11,.468,.066),new C(r+i*.205,.458,-.008)],l=[mi(r,-.185,.495,.064),mi(r,0,.518,.062),mi(r,.185,.495,.064),mi(r,.218,.27,.068),mi(r,.215,.04,.064),new C(r+.218,.462,.105),new C(r+.195,.462,.295),new C(r,.462,.312),new C(r-.195,.462,.295),new C(r-.218,.462,.105),mi(r,-.215,.04,.064),mi(r,-.218,.27,.068)];s.push({id:n.id,center:new C(r,.62,-.02),hitBoxSize:[.48,.72,.62],hitBoxPos:new C(r,.66,.02),lightPos:new C(r,.72,.16),shoulderBeltPts:o,lapBeltPts:a,outlineLoopPts:l,bucklePos:new C(r-i*.202,.468,-.012),unlatchOffset:new C(i*.048,.048,-.024)})}let t=[{id:"linksachter",cx:.385,halfW:.172,shoulderDir:1},{id:"middenachter",cx:0,halfW:.156,shoulderDir:1},{id:"rechtsachter",cx:-.385,halfW:.172,shoulderDir:-1}];for(let n of t){let i=n.cx,r=n.halfW,o=n.shoulderDir,a=[Zn(i+o*(r-.025),.225,.072),Zn(i+o*(r-.045),.155,.088),Zn(i+o*.02,.035,.09),Zn(i-o*.065,-.08,.088),Zn(i-o*(r-.03),-.175,.082),new C(i-o*(r-.015),.492,-.78)],l=[new C(i-o*(r-.015),.492,-.78),new C(i-o*(r*.45),.492,-.688),new C(i,.492,-.662),new C(i+o*(r*.45),.492,-.688),new C(i+o*(r-.015),.488,-.78)],c=[Zn(i-r,.215,.078),Zn(i,.228,.078),Zn(i+r,.215,.078),Zn(i+r,.015,.08),Zn(i+r,-.175,.078),new C(i+r,.488,-.7),new C(i+r*.92,.484,-.54),new C(i,.486,-.532),new C(i-r*.92,.484,-.54),new C(i-r,.488,-.7),Zn(i-r,-.175,.078),Zn(i-r,.015,.08)];s.push({id:n.id,center:new C(i,.64,-.78),hitBoxSize:[r*2.05,.66,.56],hitBoxPos:new C(i,.65,-.76),lightPos:new C(i,.76,-.62),shoulderBeltPts:a,lapBeltPts:l,outlineLoopPts:c,bucklePos:new C(i-o*(r-.015),.492,-.78),unlatchOffset:new C(o*.042,.048,-.022)})}return s}function BE(s=8){let e=document.createElement("canvas");e.width=128,e.height=128;let t=e.getContext("2d");t.fillStyle="#181c24",t.fillRect(0,0,128,128),t.strokeStyle="rgba(255,255,255,0.08)",t.lineWidth=3;for(let i=-128;i<256;i+=10)t.beginPath(),t.moveTo(i,0),t.lineTo(i+128,128),t.stroke();let n=new en(e);return n.colorSpace=Ut,n.wrapS=Xn,n.wrapT=Xn,n.repeat.set(16,2),n.anisotropy=Math.max(1,s),n.needsUpdate=!0,n}function Df(s,e,t,n=8){let i=new wt;s.add(i);let r=BE(n),o=new Gt({color:2238258,map:r,roughness:.84,metalness:.06}),a=new Gt({color:921879,roughness:.45,metalness:.22}),l=new Gt({color:14427686,emissive:4523526,emissiveIntensity:.35,roughness:.3,metalness:.08}),c=new nn({color:14870768,metalness:.94,roughness:.16,clearcoat:.5}),u=new Gt({color:2304051,roughness:.72,metalness:.08}),d=new an({visible:!1});for(let y of[-.19,.19]){let _=[Zn(y,.22,.074),Zn(y,-.18,.074),new C(y,.482,-.68),new C(y,.472,-.525)],T=new Z(new tn(new fn(_),24,.0055,8,!1),u);i.add(T)}let h=FE(),f={},g=[],x=[o,a,l,c,u,d],p=[];for(let y of h){let _=new wt;i.add(_);let T=Yr(e,t),S=new fn(y.shoulderBeltPts),v=new fn(y.lapBeltPts),M=Hf(S,.044,.005,28,new C(0,.24,.97)),P=Hf(v,.042,.005,20,new C(0,.96,.25));_.add(new Z(M,o)),_.add(new Z(P,o));let R=new Z(new tn(S,44,.012,10,!1),T.coreMaterial);R.renderOrder=14;let A=new Z(new tn(S,44,.026,10,!1),T.haloMaterial);A.renderOrder=15,_.add(R,A);let H=new Z(new tn(v,32,.01,10,!1),T.coreMaterial);H.renderOrder=14;let O=new Z(new tn(v,32,.022,10,!1),T.haloMaterial);O.renderOrder=15,_.add(H,O);let L=new fn(y.outlineLoopPts,!0),F=new Z(new tn(L,64,.0052,8,!0),T.coreMaterial);F.renderOrder=14;let Y=new Z(new tn(L,64,.014,8,!0),T.haloMaterial);Y.renderOrder=15,_.add(F,Y);let G=new wt;G.position.copy(y.bucklePos),_.add(G);let se=new Z(new At(.036,.056,.028),a);G.add(se);let J=new Z(new At(.024,.016,.022),l);J.position.set(0,.026,.002),G.add(J);let W=new Gt({color:1096065,emissive:1096065,emissiveIntensity:.45,roughness:.25});p.push(W);let ne=new Z(new At(.022,.007,.03),W);ne.position.set(0,.006,0),G.add(ne);let me=y.bucklePos.clone().add(new C(0,.036,.005)),he=me.clone().add(y.unlatchOffset),X=new wt;X.position.copy(me),_.add(X);let re=new Z(new At(.022,.028,.006),c);X.add(re);let _e=new Z(new At(.034,.016,.012),a);_e.position.y=.018,X.add(_e);let Me=new Z(new At(...y.hitBoxSize),d);Me.position.copy(y.hitBoxPos),Me.userData.seatId=y.id,_.add(Me),g.push(Me),f[y.id]={id:y.id,center:y.center.clone(),group:_,hitProxy:Me,glow:T,buckleLatchGroup:X,buckleStatusMat:W,currentAlert:0,latchedPos:me,unlatchedPos:he}}let m=new Ne(e),E=new Ne(1096065);return{group:i,seats:f,hitProxies:g,setColors(y,_){m.set(y),Object.values(f).forEach(T=>{T.glow.setColors(y,_)})},updateSeat(y,_,T,S){let v=f[y];if(!v)return;v.currentAlert=_;let M=j.clamp(_*(.62+.36*S),0,1);v.glow.setIntensity(M),v.glow.setPhase(T);let P=.78+.22*Math.sin(T*Math.PI*2);v.buckleLatchGroup.position.lerpVectors(v.latchedPos,v.unlatchedPos,_),v.buckleLatchGroup.rotation.z=_*.24,v.buckleStatusMat.color.copy(E).lerp(m,_),v.buckleStatusMat.emissive.copy(E).lerp(m,_),v.buckleStatusMat.emissiveIntensity=.35+_*(1.1*P)},dispose(){r.dispose(),x.forEach(y=>y.dispose()),p.forEach(y=>y.dispose()),Object.values(f).forEach(y=>{y.glow.dispose()})}}}function aa(s){let e=t=>{let n=i=>i==="rood"?3:i==="oranje"?2:i==="groen"?1:0;return new C(n(s.left)>=t?1:0,n(s.center)>=t?1:0,n(s.right)>=t?1:0)};return{green:e(1),orange:e(2),red:e(3)}}function rh(s,e,t,n){let i=l=>l==="rood"?3:l==="oranje"?2:l==="groen"?1:0,r=i(e.left),o=i(e.center),a=i(e.right);s.green.x=j.damp(s.green.x,r>=1?1:0,t,n),s.green.y=j.damp(s.green.y,o>=1?1:0,t,n),s.green.z=j.damp(s.green.z,a>=1?1:0,t,n),s.orange.x=j.damp(s.orange.x,r>=2?1:0,t,n),s.orange.y=j.damp(s.orange.y,o>=2?1:0,t,n),s.orange.z=j.damp(s.orange.z,a>=2?1:0,t,n),s.red.x=j.damp(s.red.x,r>=3?1:0,t,n),s.red.y=j.damp(s.red.y,o>=3?1:0,t,n),s.red.z=j.damp(s.red.z,a>=3?1:0,t,n)}function kE(s){let e=(s%1+1)%1;if(e<.07){let t=e/.07;return t*t*(3-2*t)}if(e<.44){let t=(e-.07)/.37;return .94+.06*Math.sin(t*Math.PI)}if(e<.58){let t=(e-.44)/.14,n=t*t*(3-2*t);return j.lerp(.94,.07,n)}return .07}var sr=new Ne("#12E064"),ih=new Ne("#B8FFD4"),rr=new Ne("#FF8C00"),sh=new Ne("#FFE2A8"),Nf=new Ne("#FF2B14"),Uf=new Ne("#FF9470"),dc=.36,Of=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,GE=`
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
`,zE=`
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
`,VE=`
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
`,WE=`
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
`,XE=`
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
`,qE=`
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
`;function or(s,e,t,n,i){let r=s===1?Nn:Yt,o=.89,a=Math.abs(e),l=e*o,c=.06+.5*Math.pow(a,2.35),u=r+s*(.07-c),d=e*.74,h=t*n,f=e*t*.32,g=l+Math.sin(d)*h+f,x=u+s*Math.cos(d)*h;return new C(g,i,x)}function Ff(s,e,t,n=-1,i=1){let r=n===-1&&i===1?64:22,o=24,a=new Float32Array((r+1)*(o+1)*3),l=new Float32Array((r+1)*(o+1)*2);for(let d=0;d<=o;d++){let h=d/o;for(let f=0;f<=r;f++){let g=f/r,x=j.lerp(n,i,g),p=(x+1)*.5,m=or(s,x,h,e,t),E=d*(r+1)+f;a[E*3]=m.x,a[E*3+1]=m.y,a[E*3+2]=m.z,l[E*2]=p,l[E*2+1]=h}}let c=[];for(let d=0;d<o;d++)for(let h=0;h<r;h++){let f=d*(r+1)+h,g=f+1,x=(d+1)*(r+1)+h,p=x+1;s===1?c.push(f,x,p,f,p,g):c.push(f,p,x,f,g,p)}let u=new ot;return u.setAttribute("position",new st(a,3)),u.setAttribute("uv",new st(l,2)),u.setIndex(c),u.computeVertexNormals(),u}function YE(s,e,t,n,i,r,o){let l=Math.max(.01,e-t*.5),c=e+t*.5,u=r,d=r+n,h=[],f=[],g=[];for(let p=0;p<=76;p++){let m=p/76,E=(m*2-1)*o,y=or(s,E,l,i,u),_=or(s,E,c,i,u),T=or(s,E,c-t*.08,i,d),S=or(s,E,l+t*.08,i,d);if(h.push(y.x,y.y,y.z,_.x,_.y,_.z,T.x,T.y,T.z,S.x,S.y,S.z),f.push(m,0,m,.33,m,.66,m,1),p<76){let v=p*4,M=(p+1)*4;g.push(v+3,v+2,M+2,v+3,M+2,M+3),g.push(v+2,v+1,M+1,v+2,M+1,M+2),g.push(v+0,v+3,M+3,v+0,M+3,M+0)}}let x=new ot;return x.setAttribute("position",new ct(h,3)),x.setAttribute("uv",new ct(f,2)),x.setIndex(g),x.computeVertexNormals(),x}function ZE(s,e,t,n,i){let o=new Float32Array(294),a=new Float32Array(196);for(let u=0;u<=48;u++){let d=u/48,h=(d*2-1)*.95,f=or(s,h,e,t,n),g=or(s,h,e*.72,t,i),x=u*2,p=u*2+1;o[x*3]=f.x,o[x*3+1]=f.y,o[x*3+2]=f.z,a[x*2]=d,a[x*2+1]=0,o[p*3]=g.x,o[p*3+1]=g.y,o[p*3+2]=g.z,a[p*2]=d,a[p*2+1]=1}let l=[];for(let u=0;u<48;u++){let d=u*2,h=d+1,f=(u+1)*2,g=f+1;l.push(d,f,g,d,g,h)}let c=new ot;return c.setAttribute("position",new st(o,3)),c.setAttribute("uv",new st(a,2)),c.setIndex(l),c.computeVertexNormals(),c}var JE=new Ne,KE=new Ne,ws=new Ne,fc=new Ne;function Bf(s,e,t){let n=new wt;n.name="AstraParkingSensorSystem",s.add(n);let i=new Ne(e||Nf),r=new Ne(t||Uf),o=[],a=[],l=(E,y)=>{let _=new qt({uniforms:{uIntensity:{value:0},uPulse:{value:1},uIsHalo:{value:E?1:0},uFrontWeight:{value:0},uRearWeight:{value:0},uUseLongitudinalGradient:{value:y?1:0},uGreen:{value:new C(0,0,0)},uOrange:{value:new C(0,0,0)},uRed:{value:new C(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uColorGreen:{value:sr.clone()},uColorOrange:{value:rr.clone()},uColorPrimary:{value:i.clone()},uColorHot:{value:r.clone()}},vertexShader:XE,fragmentShader:qE,transparent:!0,depthWrite:!1,blending:E?Ln:In,side:pt});return a.push(_),_},c=(E,y)=>{let T=Ff(E,2.18,.026);o.push(T);let S=new qt({uniforms:{uGreen:{value:new C(0,0,0)},uOrange:{value:new C(0,0,0)},uRed:{value:new C(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uColorGreen:{value:sr.clone()},uColorOrange:{value:rr.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:Of,fragmentShader:GE,transparent:!0,depthWrite:!1,blending:In,side:pt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});a.push(S);let v=new Z(T,S);v.renderOrder=2,n.add(v);let M=[{r:.11,thick:.068,h:.032,span:.94,tier:0,sub:0},{r:.25,thick:.068,h:.03,span:.95,tier:0,sub:1},{r:.42,thick:.072,h:.027,span:.96,tier:1,sub:0},{r:.58,thick:.072,h:.025,span:.97,tier:1,sub:1},{r:.75,thick:.074,h:.022,span:.98,tier:2,sub:0},{r:.91,thick:.07,h:.019,span:.99,tier:2,sub:1}],P=[];M.forEach((W,ne)=>{let me=YE(E,W.r,W.thick,W.h,2.18,.032,W.span);o.push(me);let he=new qt({uniforms:{uGreen:{value:new C(0,0,0)},uOrange:{value:new C(0,0,0)},uRed:{value:new C(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uTier:{value:W.tier},uRingSub:{value:W.sub},uColorGreen:{value:sr.clone()},uColorGreenHot:{value:ih.clone()},uColorOrange:{value:rr.clone()},uColorOrangeHot:{value:sh.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:zE,fragmentShader:VE,transparent:!0,depthWrite:!1,blending:In,side:pt});a.push(he),P.push(he);let X=new Z(me,he);X.renderOrder=3+ne,n.add(X)});let R=ZE(E,.1,2.18,.03,.32);o.push(R);let A=new qt({uniforms:{uGreen:{value:new C(0,0,0)},uOrange:{value:new C(0,0,0)},uRed:{value:new C(0,0,0)},uBlink:{value:1},uOrangePulse:{value:1},uEndOpacity:{value:1},uColorGreen:{value:sr.clone()},uColorOrange:{value:rr.clone()},uColorRed:{value:i.clone()},uColorRedHot:{value:r.clone()}},vertexShader:Of,fragmentShader:WE,transparent:!0,depthWrite:!1,blending:Ln,side:pt});a.push(A);let H=new Z(R,A);H.renderOrder=10,n.add(H);let O=l(!1,!1),L=l(!0,!1),F=l(!1,!1),Y=l(!0,!1),G=[{zoneKey:`${y}-right`,uMin:-1,uMax:-dc},{zoneKey:`${y}-center`,uMin:-dc,uMax:dc},{zoneKey:`${y}-left`,uMin:dc,uMax:1}],se=[],J=new an({visible:!1,side:pt});a.push(J);for(let W of G){let ne=Ff(E,2.18,.06,W.uMin,W.uMax);o.push(ne);let me=new Z(ne,J);me.userData.pdcZone=W.zoneKey,n.add(me),se.push(me)}return{fanMat:S,arcMats:P,veilMat:A,bumperCoreMat:O,bumperHaloMat:L,upperBumperCoreMat:F,upperBumperHaloMat:Y,hitProxies:se}},u=c(1,"front"),d=c(-1,"rear"),h=[],f=[],g={intensity:0,color:i.clone(),zOffset:0},x=(E,y,_,T,S)=>{let v=Math.max(E.green.x,E.green.y,E.green.z),M=Math.max(E.orange.x,E.orange.y,E.orange.z),P=Math.max(E.red.x,E.red.y,E.red.z),R=Math.max(v,Math.max(M,P));T.copy(sr),S.copy(ih);let A=.85;return M>.001&&(T.lerp(rr,M),S.lerp(sh,M),A=j.lerp(A,j.lerp(.66,.96,_),M)),P>.001&&(T.lerp(i,P),S.lerp(r,P),A=j.lerp(A,j.lerp(.09,1,y),P)),{intensity:R,pulse:A,redPeak:P,orangePeak:M,greenPeak:v}},p=(E,y,_,T,S,v)=>{E.fanMat.uniforms.uGreen.value.copy(y.green),E.fanMat.uniforms.uOrange.value.copy(y.orange),E.fanMat.uniforms.uRed.value.copy(y.red),E.fanMat.uniforms.uBlink.value=T,E.fanMat.uniforms.uOrangePulse.value=S,E.fanMat.uniforms.uEndOpacity.value=v;for(let R=0;R<E.arcMats.length;R++){let A=E.arcMats[R];A.uniforms.uGreen.value.copy(y.green),A.uniforms.uOrange.value.copy(y.orange),A.uniforms.uRed.value.copy(y.red),A.uniforms.uBlink.value=T,A.uniforms.uOrangePulse.value=S,A.uniforms.uEndOpacity.value=v}E.veilMat.uniforms.uGreen.value.copy(y.green),E.veilMat.uniforms.uOrange.value.copy(y.orange),E.veilMat.uniforms.uRed.value.copy(y.red),E.veilMat.uniforms.uBlink.value=T,E.veilMat.uniforms.uOrangePulse.value=S,E.veilMat.uniforms.uEndOpacity.value=v;let M=x(y,T,S,JE,KE),P=(.35+.65*_)*v;for(let R of[E.bumperCoreMat,E.bumperHaloMat,E.upperBumperCoreMat,E.upperBumperHaloMat]){let A=R===E.upperBumperCoreMat||R===E.upperBumperHaloMat;R.uniforms.uIntensity.value=A?P*.55:P*.85,R.uniforms.uPulse.value=M.pulse,R.uniforms.uGreen.value.copy(y.green),R.uniforms.uOrange.value.copy(y.orange),R.uniforms.uRed.value.copy(y.red),R.uniforms.uBlink.value=T,R.uniforms.uOrangePulse.value=S,R.uniforms.uColorPrimary.value.copy(i),R.uniforms.uColorHot.value.copy(r)}return M},m=(E,y,_,T,S,v,M,P,R,A,H,O)=>{let L=Math.max(y,_,T)*H,F=Math.max(S,v,M)*O,Y=Math.max(L,F),G=Math.max(_*H,v*O),se=Math.max(T*H,M*O);ws.copy(sr),fc.copy(ih);let J=.82;G>.001&&(ws.lerp(rr,G),fc.lerp(sh,G),J=j.lerp(J,j.lerp(.66,.94,A),G)),se>.001&&(ws.lerp(i,se),fc.lerp(r,se),J=j.lerp(J,j.lerp(.09,1,R),se));let W=Y*P*.72;for(let ne=0;ne<E.length;ne++){let me=E[ne];me.uniforms.uIntensity.value=W,me.uniforms.uPulse.value=J,me.uniforms.uFrontWeight.value=L,me.uniforms.uRearWeight.value=F,me.uniforms.uColorPrimary.value.copy(ws),me.uniforms.uColorHot.value.copy(fc)}};return{group:n,hitProxies:[...u.hitProxies,...d.hitProxies],setVisible(E){n.visible=E,E||(g.intensity=0)},getLightSummary(){return g},setColors(E,y){i.set(E||Nf),r.set(y||Uf);for(let _ of[u,d]){_.fanMat.uniforms.uColorRed.value.copy(i),_.fanMat.uniforms.uColorRedHot.value.copy(r),_.veilMat.uniforms.uColorRed.value.copy(i),_.veilMat.uniforms.uColorRedHot.value.copy(r);for(let T of _.arcMats)T.uniforms.uColorRed.value.copy(i),T.uniforms.uColorRedHot.value.copy(r)}},update(E,y,_,T,S=1,v=1){let M=kE(T),P=.5+.5*Math.sin(T*Math.PI*2*.5),R=p(u,E,_,M,P,S),A=p(d,y,_,M,P,v);m(h,E.green.x,E.orange.x,E.red.x,y.green.x,y.orange.x,y.red.x,_,M,P,S,v),m(f,E.green.z,E.orange.z,E.red.z,y.green.z,y.orange.z,y.red.z,_,M,P,S,v);let H=Math.max(R.orangePeak*S,A.orangePeak*v),O=Math.max(R.redPeak*S,A.redPeak*v),L=Math.max(R.intensity*S,A.intensity*v);ws.copy(sr);let F=.84;H>.001&&(ws.lerp(rr,H),F=j.lerp(F,j.lerp(.66,.96,P),H)),O>.001&&(ws.lerp(i,O),F=j.lerp(F,j.lerp(.09,1,M),O)),g.color.copy(ws),g.intensity=L*F*3.8,g.zOffset=(R.intensity*S-A.intensity*v)*2.35},dispose(){o.forEach(E=>E.dispose()),a.forEach(E=>E.dispose())}}}var lr=.06,cr=.785,ua=.56,mc=.64,Ai=.66,Xi=.365;function Jf(s,e,t,n=.006){let i=new wt,r=new Z(new Xt(s*.94,s*.96,n,36),t);r.rotation.x=Math.PI/2,r.position.z=-n*.5,i.add(r);let o=new fi;o.absarc(0,0,s,0,Math.PI*2,!1);let a=new Xs;a.absarc(0,0,s*.79,0,Math.PI*2,!0),o.holes.push(a);let l=new ss(o,{depth:.008,bevelEnabled:!0,bevelThickness:.003,bevelSize:.0025,bevelSegments:3,curveSegments:40});i.add(new Z(l,e));let c=s,u=new fi;u.moveTo(-c*1.24,c*.17),u.lineTo(c*.3,c*.2),u.lineTo(c*.02,-c*.02),u.lineTo(c*1.24,-c*.17),u.lineTo(-c*.3,-c*.2),u.lineTo(-c*.02,c*.02),u.closePath();let d=new ss(u,{depth:.011,bevelEnabled:!0,bevelThickness:.003,bevelSize:.002,bevelSegments:2}),h=new Z(d,e);return h.position.z=.001,i.add(h),i}function Kf(s,e,t,n,i,r=.026){let o=new wt,a=16,l=new At(s+.022,e+.016,r,a,1,1);l.translate(0,0,.008-r*.5);let c=l.attributes.position;for(let h=0;h<c.count;h++){let g=c.getX(h)/((s+.022)*.5);c.setZ(h,c.getZ(h)-t*g*g)}l.computeVertexNormals(),o.add(new Z(l,n));let u=new yn(s,e,a,1),d=u.attributes.position;for(let h=0;h<d.count;h++){let g=d.getX(h)/((s+.022)*.5);d.setZ(h,.0098-t*g*g)}return u.computeVertexNormals(),o.add(new Z(u,i)),o}function kf(s=8,e="#0d1016"){let i=()=>{let v=document.createElement("canvas");return v.width=1024,v.height=1024,{canvas:v,ctx:v.getContext("2d")}},r=i(),o=i(),a=i(),l=i(),c=i(),u=r.ctx,d=o.ctx,h=a.ctx,f=l.ctx,g=c.ctx;u.fillStyle=e,u.fillRect(0,0,1024,1024),d.fillStyle="rgb(38, 38, 38)",d.fillRect(0,0,1024,1024),h.fillStyle="rgb(128, 128, 128)",h.fillRect(0,0,1024,1024),f.fillStyle="#ffffff",f.fillRect(0,0,1024,1024),g.fillStyle="#000000",g.fillRect(0,0,1024,1024);let x=v=>(1-v)*1024,p=v=>{v.beginPath(),v.moveTo(1024*.165,x(.545)),v.quadraticCurveTo(1024*.5,x(.505),1024*.835,x(.545)),v.quadraticCurveTo(1024*.865,x(.73),1024*.79,x(.905)),v.quadraticCurveTo(1024*.5,x(.94),1024*.21,x(.905)),v.quadraticCurveTo(1024*.135,x(.73),1024*.165,x(.545)),v.closePath()};u.save(),p(u),u.strokeStyle="#05070a",u.lineWidth=22,u.lineJoin="round",u.stroke(),u.restore(),d.save(),p(d),d.strokeStyle="rgb(140, 140, 140)",d.lineWidth=22,d.stroke(),d.restore(),f.save(),p(f),f.fillStyle="#000000",f.fill(),f.strokeStyle="#ffffff",f.lineWidth=10,f.lineJoin="round",f.stroke(),f.restore(),g.save(),p(g),g.fillStyle="#ffffff",g.fill(),g.restore(),u.fillStyle="#220407",u.fillRect(1024*.37,x(.968),1024*.26,14),u.strokeStyle="#07090d",u.lineWidth=3,u.strokeRect(1024*.37,x(.968),1024*.26,14),d.fillStyle="rgb(16, 16, 16)",d.fillRect(1024*.37,x(.968),1024*.26,14),u.fillStyle="rgba(5, 7, 10, 0.65)",u.beginPath(),u.moveTo(1024*.24,x(.28)),u.lineTo(1024*.76,x(.28)),u.lineTo(1024*.72,x(.06)),u.lineTo(1024*.28,x(.06)),u.closePath(),u.fill(),u.save(),u.fillStyle="#cfd8e4",u.font="600 22px sans-serif",u.textAlign="center",u.fillText("ASTRA",1024*.165,x(.285)),u.restore();let m=(v,M)=>{let P=new en(v);return P.colorSpace=M?Ut:Hn,P.anisotropy=Math.max(1,s),P.needsUpdate=!0,P},E=m(r.canvas,!0),y=m(o.canvas,!1),_=m(a.canvas,!1),T=m(l.canvas,!1),S=m(c.canvas,!1);return{colorMap:E,roughnessMap:y,metalnessMap:_,opaqueAlphaMap:T,glassAlphaMap:S,dispose(){E.dispose(),y.dispose(),_.dispose(),T.dispose(),S.dispose()}}}function Gf(s,e=8){let i=document.createElement("canvas");i.width=1024,i.height=512;let r=i.getContext("2d"),o=r.createLinearGradient(0,0,0,512);if(o.addColorStop(0,"#5a050b"),o.addColorStop(.14,"#aa0d16"),o.addColorStop(.46,"#c8121b"),o.addColorStop(.76,"#8f0912"),o.addColorStop(1,"#440308"),r.fillStyle=o,r.fillRect(0,0,1024,512),s){let u=r.createRadialGradient(573.44,215.04,30.72,573.44,215.04,430.08);u.addColorStop(0,"rgba(255, 78, 38, 0.92)"),u.addColorStop(.38,"rgba(238, 28, 28, 0.78)"),u.addColorStop(.76,"rgba(186, 14, 22, 0.30)"),u.addColorStop(1,"rgba(140, 8, 16, 0.0)"),r.fillStyle=u,r.fillRect(0,0,1024,512*.76),r.fillStyle="rgba(42, 3, 7, 0.65)",r.fillRect(1024*.08,512*.67,1024*.88,512*.035);let d=r.createLinearGradient(0,512*.7,0,512*.88);d.addColorStop(0,"rgba(195, 118, 124, 0.58)"),d.addColorStop(.45,"rgba(225, 162, 168, 0.65)"),d.addColorStop(1,"rgba(130, 56, 64, 0.45)"),r.fillStyle=d,r.beginPath(),r.roundRect(1024*.14,512*.71,1024*.74,512*.14,14),r.fill()}else{let u=r.createLinearGradient(450.56,0,1024,0);u.addColorStop(0,"rgba(34, 2, 6, 0.0)"),u.addColorStop(.42,"rgba(44, 3, 8, 0.52)"),u.addColorStop(1,"rgba(30, 2, 5, 0.84)"),r.fillStyle=u,r.fillRect(1024*.44,0,1024*.56,512);let d=r.createRadialGradient(1024*.3,512*.4,1024*.03,1024*.3,512*.4,1024*.32);d.addColorStop(0,"rgba(255, 92, 42, 0.94)"),d.addColorStop(.32,"rgba(244, 34, 26, 0.82)"),d.addColorStop(.68,"rgba(196, 14, 22, 0.34)"),d.addColorStop(1,"rgba(140, 8, 16, 0.0)"),r.fillStyle=d,r.fillRect(0,0,1024,512*.76),r.fillStyle="rgba(38, 2, 6, 0.62)",r.fillRect(1024*.02,512*.65,1024*.62,512*.035);let h=r.createLinearGradient(0,512*.68,0,512*.84);h.addColorStop(0,"rgba(182, 88, 76, 0.52)"),h.addColorStop(.5,"rgba(212, 118, 96, 0.58)"),h.addColorStop(1,"rgba(110, 24, 28, 0.45)"),r.fillStyle=h,r.beginPath(),r.roundRect(1024*.06,512*.69,1024*.48,512*.13,14),r.fill()}let a=r.createLinearGradient(0,0,0,512*.14);a.addColorStop(0,"rgba(24, 2, 5, 0.82)"),a.addColorStop(1,"rgba(24, 2, 5, 0)"),r.fillStyle=a,r.fillRect(0,0,1024,512*.14);let l=r.createLinearGradient(0,512*.85,0,512);l.addColorStop(0,"rgba(24, 2, 5, 0)"),l.addColorStop(1,"rgba(24, 2, 5, 0.84)"),r.fillStyle=l,r.fillRect(0,512*.85,1024,512*.15);let c=new en(i);return c.colorSpace=Ut,c.anisotropy=Math.max(1,e),c.needsUpdate=!0,c}function zf(s,e=8){let i=document.createElement("canvas");i.width=1024,i.height=512;let r=i.getContext("2d");r.fillStyle="#000000",r.fillRect(0,0,1024,512),r.globalCompositeOperation="lighter",r.save(),r.lineCap="round",r.lineJoin="round";let o=(f,g,x)=>{r.strokeStyle=`rgba(255, 0, 0, ${g})`,r.shadowColor=`rgba(255, 0, 0, ${g})`,r.shadowBlur=x,r.lineWidth=f,s?(r.beginPath(),r.moveTo(1024*.99,512*.25),r.quadraticCurveTo(1024*.56,512*.23,1024*.16,512*.44),r.quadraticCurveTo(1024*.28,512*.59,1024*.99,512*.57),r.stroke()):(r.beginPath(),r.moveTo(1024*.01,512*.25),r.quadraticCurveTo(1024*.34,512*.23,1024*.76,512*.37),r.quadraticCurveTo(1024*.44,512*.57,1024*.01,512*.57),r.stroke())};o(48,.3,26),o(20,.72,8),o(9,1,2);let a=s?r.createRadialGradient(1024*.58,512*.41,1024*.04,1024*.58,512*.41,1024*.42):r.createRadialGradient(1024*.28,512*.4,1024*.04,1024*.28,512*.4,1024*.36);a.addColorStop(0,"rgba(135, 0, 0, 0.58)"),a.addColorStop(.65,"rgba(95, 0, 0, 0.24)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=a,r.fillRect(0,512*.08,1024,512*.58),r.restore(),r.save();let l=s?1024*.58:1024*.29,c=512*.41,u=s?1024*.38:1024*.3,d=r.createRadialGradient(l,c,1024*.025,l,c,u);d.addColorStop(0,"rgba(0, 255, 0, 1.0)"),d.addColorStop(.36,"rgba(0, 238, 0, 0.84)"),d.addColorStop(.72,"rgba(0, 150, 0, 0.32)"),d.addColorStop(1,"rgba(0, 0, 0, 0)"),r.fillStyle=d,r.beginPath(),r.ellipse(l,c,u,512*.24,0,0,Math.PI*2),r.fill(),r.strokeStyle="rgba(0, 255, 0, 0.28)",r.lineWidth=4;for(let f=.22;f<=.58;f+=.055)r.beginPath(),r.moveTo(s?1024*.2:1024*.04,512*f),r.lineTo(s?1024*.94:1024*.56,512*f),r.stroke();if(r.restore(),!s){r.save(),r.beginPath(),r.roundRect(1024*.055,512*.685,1024*.49,512*.142,16),r.clip();let f=r.createRadialGradient(1024*.29,512*.755,1024*.02,1024*.29,512*.755,1024*.28);f.addColorStop(0,"rgba(0, 0, 255, 1.0)"),f.addColorStop(.55,"rgba(0, 0, 240, 0.92)"),f.addColorStop(.88,"rgba(0, 0, 185, 0.68)"),f.addColorStop(1,"rgba(0, 0, 90, 0.30)"),r.fillStyle=f,r.fillRect(1024*.04,512*.67,1024*.52,512*.17),r.fillStyle="rgba(0, 0, 255, 0.26)";for(let g=.075;g<=.52;g+=.024)r.fillRect(1024*g,512*.69,1024*.009,512*.13);r.restore()}r.globalCompositeOperation="source-over";let h=new en(i);return h.colorSpace=Hn,h.anisotropy=Math.max(1,e),h.needsUpdate=!0,h}function oh(s,e){let t={uTail:{value:.45},uBrake:{value:0},uTurn:{value:0}};return s.customProgramCacheKey=()=>"astra-taillight-optics-v1",s.onBeforeCompile=n=>{n.uniforms.uLampMask={value:e},n.uniforms.uTail=t.uTail,n.uniforms.uBrake=t.uBrake,n.uniforms.uTurn=t.uTurn,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uLampMask;
uniform float uTail;
uniform float uBrake;
uniform float uTurn;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
vec3 lampMask = texture2D(uLampMask, vMapUv).rgb;
float turnCut = 1.0 - clamp(lampMask.b * uTurn * 0.88, 0.0, 0.88);
vec3 tailCol = vec3(1.00, 0.055, 0.035) * lampMask.r * uTail * 1.95 * turnCut;
vec3 brakeCol = vec3(1.12, 0.085, 0.025) * lampMask.g * uBrake * 3.10 * turnCut;
vec3 turnCol = vec3(1.00, 0.41, 0.015) * lampMask.b * uTurn * 3.40;
totalEmissiveRadiance += tailCol + brakeCol + turnCol;`)},t}function Jn(s,e,t){let n=0,i=1;for(let r=0;r<16;r++){let o=.5*(n+i);Ot(1,e,o).y<t?n=o:i=o}return Ot(s,e,.5*(n+i))}var ah=null;function $E(){if(ah)return ah;let s=42,e=42,t=[];for(let i=0;i<=s;i++){let r=j.lerp(Yt,jt+.03,i/s),o=[];for(let a=0;a<=e;a++){let l=j.lerp(.18,1,a/e);o.push(Ot(1,r,l))}t.push(o)}let n=[];for(let i=0;i<s;i++)for(let r=0;r<e;r++)n.push([t[i][r],t[i+1][r],t[i+1][r+1]]),n.push([t[i][r],t[i+1][r+1],t[i][r+1]]);return ah=n,n}var Vf=new Hr(new C,new C(0,0,1)),lh=new C;function Wi(s,e,t,n){let i=$E();Vf.origin.set(Math.max(5e-4,e),t,-3.5);let r=1/0,o=!1;for(let a=0;a<i.length;a++){let[l,c,u]=i[a];Vf.intersectTriangle(l,c,u,!1,lh)&&lh.z<r&&(r=lh.z,o=!0)}return o?new C(s*e,t,Math.min(n,r)):Jn(s,n,t)}var $f=.714,jf=.856;function Wf(s,e){let i=jt+.005,r=-1.84,o=new Float32Array(493*3),a=new Float32Array(493*2),l=[];for(let x=0;x<=28;x++){let p=x/28,m=j.lerp(i,r,Math.pow(p,.92)),E=jf+.03*Math.sin(Math.pow(p,.72)*Math.PI*.92)+.005*p,y=-.022*Math.sin(Math.min(1,p/.45)*Math.PI),_=.13*Math.pow(p,2.05),T=$f+y+_,S=1-.68*Math.pow(p,3.8),v=.5*(E+T),M=.5*Math.max(.016,E-T)*S,P=[];for(let R=0;R<=16;R++){let A=R/16,H=v+(A*2-1)*M;P.push(Jn(s,m,H))}l.push(P)}let c=new C,u=new C,d=new C;for(let x=0;x<=28;x++){let p=x/28,m=Math.max(0,x-1),E=Math.min(28,x+1);for(let y=0;y<=16;y++){let _=y/16,T=Math.max(0,y-1),S=Math.min(16,y+1);c.subVectors(l[E][y],l[m][y]),u.subVectors(l[x][S],l[x][T]),s===1?d.crossVectors(u,c).normalize():d.crossVectors(c,u).normalize();let v=Math.sin(Math.min(1,p*.92+.08)*Math.PI),M=Math.sin(_*Math.PI),P=.01+.012*Math.pow(Math.max(0,v*M),.65),R=l[x][y].clone().addScaledVector(d,P),A=x*17+y;o[A*3]=R.x,o[A*3+1]=R.y,o[A*3+2]=R.z,a[A*2]=p,a[A*2+1]=_}}let h=[];for(let x=0;x<28;x++)for(let p=0;p<16;p++){let m=x*17+p,E=(x+1)*17+p,y=x*17+(p+1),_=(x+1)*17+(p+1);s===1?h.push(m,y,_,m,_,E):h.push(m,_,y,m,E,_)}let f=new ot;f.setAttribute("position",new st(o,3)),f.setAttribute("uv",new st(a,2)),f.setIndex(h),f.computeVertexNormals();let g=new Z(f,e);return g.castShadow=!0,g}function Xf(s,e,t){let r=jt-.002,o=new Float32Array(391*3),a=new Float32Array(391*2),l=[];for(let g=0;g<=22;g++){let x=g/22,p=j.lerp(.72,$f,x),m=j.lerp(.824,jf,Math.pow(x,.88)),E=Math.pow(Math.sin(Math.min(1,x/.1)*Math.PI*.5),.45),y=.5*(p+m),_=.5*(m-p)*(.78+.22*E),T=y-_,S=y+_,v=[];for(let M=0;M<=16;M++){let P=M/16,R=j.lerp(T,S,P),A=j.lerp(.285,.325,P),H=Jn(1,r,R),O=j.lerp(A,H.x,x);v.push(Wi(s,O,R,r))}l.push(v)}for(let g=0;g<2;g++){let x=l.map(p=>p.map(m=>m.z));for(let p=1;p<22;p++)for(let m=1;m<16;m++)x[p][m]=.5*l[p][m].z+.125*(l[p-1][m].z+l[p+1][m].z+l[p][m-1].z+l[p][m+1].z);for(let p=1;p<22;p++)for(let m=1;m<16;m++)l[p][m].z=x[p][m]}let c=new C,u=new C,d=new C;for(let g=0;g<=22;g++){let x=g/22,p=Math.max(0,g-1),m=Math.min(22,g+1);for(let E=0;E<=16;E++){let y=E/16,_=Math.max(0,E-1),T=Math.min(16,E+1);c.subVectors(l[m][E],l[p][E]),u.subVectors(l[g][T],l[g][_]),s===1?d.crossVectors(u,c).normalize():d.crossVectors(c,u).normalize();let S=Math.sin(Math.min(1,x*.9+.08)*Math.PI*.92),v=Math.sin(y*Math.PI),M=.01+.011*Math.pow(Math.max(0,S*v),.65),P=l[g][E].clone().addScaledVector(d,M).sub(e),R=g*17+E;o[R*3]=P.x,o[R*3+1]=P.y,o[R*3+2]=P.z,a[R*2]=x,a[R*2+1]=y}}let h=[];for(let g=0;g<22;g++)for(let x=0;x<16;x++){let p=g*17+x,m=(g+1)*17+x,E=g*17+(x+1),y=(g+1)*17+(x+1);s===1?h.push(p,E,y,p,y,m):h.push(p,y,E,p,m,y)}let f=new ot;return f.setAttribute("position",new st(o,3)),f.setAttribute("uv",new st(a,2)),f.setIndex(h),f.computeVertexNormals(),new Z(f,t)}function jE(s=8){let n=document.createElement("canvas");n.width=1024,n.height=512;let i=n.getContext("2d"),r=i.createLinearGradient(0,0,1024,512);r.addColorStop(0,"#10141c"),r.addColorStop(.28,"#232a36"),r.addColorStop(.65,"#191f2a"),r.addColorStop(1,"#0c0f15"),i.fillStyle=r,i.fillRect(0,0,1024,512);let o=i.createLinearGradient(1024*.04,512*.45,1024*.92,512*.88);o.addColorStop(0,"#c2ccd8"),o.addColorStop(.35,"#eef3f9"),o.addColorStop(.7,"#9ba6b5"),o.addColorStop(1,"#4a5566"),i.fillStyle=o,i.beginPath(),i.moveTo(1024*.04,512*.84),i.quadraticCurveTo(1024*.36,512*.94,1024*.88,512*.72),i.lineTo(1024*.94,512*.44),i.quadraticCurveTo(1024*.56,512*.62,1024*.08,512*.52),i.closePath(),i.fill();let a=i.createRadialGradient(1024*.21,512*.56,12,1024*.21,512*.56,115);a.addColorStop(0,"#ffffff"),a.addColorStop(.26,"#d9e3f0"),a.addColorStop(.58,"#8a96a8"),a.addColorStop(.85,"#3b4454"),a.addColorStop(1,"#141923"),i.fillStyle=a,i.beginPath(),i.ellipse(1024*.21,512*.56,118,96,-.08,0,Math.PI*2),i.fill(),i.fillStyle="#dfe7f2",i.beginPath(),i.arc(1024*.21,512*.56,20,0,Math.PI*2),i.fill(),i.strokeStyle="#536073",i.lineWidth=4,i.stroke();let l=i.createLinearGradient(1024*.34,512*.24,1024*.56,512*.78);l.addColorStop(0,"#f4f8ff"),l.addColorStop(.32,"#b9c5d4"),l.addColorStop(.68,"#536072"),l.addColorStop(1,"#d5dfec"),i.fillStyle=l,i.beginPath(),i.ellipse(1024*.45,512*.51,134,112,-.1,0,Math.PI*2),i.fill(),i.fillStyle="#0a0e16",i.beginPath(),i.ellipse(1024*.45,512*.51,90,78,-.1,0,Math.PI*2),i.fill(),i.strokeStyle="#e5eef8",i.lineWidth=10,i.beginPath(),i.ellipse(1024*.45,512*.51,78,68,-.1,0,Math.PI*2),i.stroke();let c=i.createRadialGradient(1024*.43,512*.46,8,1024*.45,512*.51,66);c.addColorStop(0,"#e8f5ff"),c.addColorStop(.28,"#84b4df"),c.addColorStop(.62,"#21344d"),c.addColorStop(1,"#090e18"),i.fillStyle=c,i.beginPath(),i.ellipse(1024*.45,512*.51,66,58,-.1,0,Math.PI*2),i.fill(),i.fillStyle="rgba(255, 255, 255, 0.92)",i.beginPath(),i.ellipse(1024*.425,512*.44,16,10,-.35,0,Math.PI*2),i.fill();let u=i.createLinearGradient(1024*.62,512*.22,1024*.96,512*.66);u.addColorStop(0,"#ced8e6"),u.addColorStop(.45,"#9aa6b8"),u.addColorStop(.85,"#596578"),u.addColorStop(1,"#2a3240"),i.fillStyle=u,i.beginPath(),i.moveTo(1024*.61,512*.34),i.quadraticCurveTo(1024*.78,512*.22,1024*.96,512*.38),i.lineTo(1024*.92,512*.64),i.quadraticCurveTo(1024*.75,512*.72,1024*.6,512*.64),i.closePath(),i.fill(),i.strokeStyle="rgba(245, 250, 255, 0.48)",i.lineWidth=4;for(let f=.64;f<=.92;f+=.032)i.beginPath(),i.moveTo(1024*f,512*.28),i.lineTo(1024*(f-.025),512*.66),i.stroke();i.save(),i.shadowColor="rgba(220, 238, 255, 0.85)",i.shadowBlur=16,i.strokeStyle="#f4f9ff",i.lineCap="round",i.lineJoin="round",i.lineWidth=22,i.beginPath(),i.moveTo(1024*.05,512*.72),i.lineTo(1024*.14,512*.28),i.quadraticCurveTo(1024*.42,512*.15,1024*.88,512*.24),i.stroke(),i.shadowBlur=4,i.strokeStyle="#d8e3f0",i.lineWidth=10,i.beginPath(),i.moveTo(1024*.08,512*.84),i.quadraticCurveTo(1024*.48,512*.86,1024*.88,512*.66),i.stroke(),i.restore();let d=i.createLinearGradient(1024*.15,0,1024*.75,512*.55);d.addColorStop(0,"rgba(255,255,255,0.22)"),d.addColorStop(.4,"rgba(255,255,255,0.06)"),d.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=d,i.fillRect(0,0,1024,512*.55),i.strokeStyle="#07090d",i.lineWidth=16,i.strokeRect(0,0,1024,512);let h=new en(n);return h.colorSpace=Ut,h.anisotropy=Math.max(1,s),h.needsUpdate=!0,h}function QE(s=8){let n=document.createElement("canvas");n.width=1024,n.height=512;let i=n.getContext("2d");i.fillStyle="#000000",i.fillRect(0,0,1024,512),i.globalCompositeOperation="lighter",i.save(),i.lineCap="round",i.lineJoin="round";let r=(u,d,h)=>{i.strokeStyle=`rgba(255, 0, 0, ${d})`,i.shadowColor=`rgba(255, 0, 0, ${d})`,i.shadowBlur=h,i.lineWidth=u,i.beginPath(),i.moveTo(1024*.05,512*.72),i.lineTo(1024*.14,512*.28),i.quadraticCurveTo(1024*.42,512*.15,1024*.88,512*.24),i.stroke()};r(42,.26,22),r(22,.82,8),r(11,1,2),i.restore(),i.save();let o=i.createRadialGradient(1024*.45,512*.51,6,1024*.45,512*.51,118);o.addColorStop(0,"rgba(0, 255, 0, 1.0)"),o.addColorStop(.4,"rgba(0, 250, 0, 0.94)"),o.addColorStop(.56,"rgba(0, 175, 0, 0.48)"),o.addColorStop(.84,"rgba(0, 85, 0, 0.18)"),o.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=o,i.beginPath(),i.ellipse(1024*.45,512*.51,128,106,-.1,0,Math.PI*2),i.fill();let a=i.createRadialGradient(1024*.21,512*.56,10,1024*.21,512*.56,110);a.addColorStop(0,"rgba(0, 255, 0, 1.0)"),a.addColorStop(.48,"rgba(0, 220, 0, 0.78)"),a.addColorStop(.82,"rgba(0, 110, 0, 0.28)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=a,i.beginPath(),i.ellipse(1024*.21,512*.56,112,92,-.08,0,Math.PI*2),i.fill(),i.restore(),i.save(),i.beginPath(),i.moveTo(1024*.615,512*.34),i.quadraticCurveTo(1024*.78,512*.225,1024*.955,512*.38),i.lineTo(1024*.915,512*.64),i.quadraticCurveTo(1024*.75,512*.715,1024*.605,512*.64),i.closePath(),i.clip();let l=i.createRadialGradient(1024*.76,512*.46,12,1024*.76,512*.46,1024*.2);l.addColorStop(0,"rgba(0, 0, 255, 1.0)"),l.addColorStop(.55,"rgba(0, 0, 235, 0.88)"),l.addColorStop(.88,"rgba(0, 0, 175, 0.58)"),l.addColorStop(1,"rgba(0, 0, 95, 0.24)"),i.fillStyle=l,i.fillRect(1024*.58,512*.2,1024*.4,512*.55),i.strokeStyle="rgba(0, 0, 255, 0.34)",i.lineWidth=6;for(let u=.64;u<=.92;u+=.032)i.beginPath(),i.moveTo(1024*u,512*.26),i.lineTo(1024*(u-.025),512*.68),i.stroke();i.restore(),i.globalCompositeOperation="source-over";let c=new en(n);return c.colorSpace=Hn,c.anisotropy=Math.max(1,s),c.needsUpdate=!0,c}function qf(s,e){let t={uDrl:{value:.7},uLowBeam:{value:.4},uHighBeam:{value:0},uTurn:{value:0}};return s.customProgramCacheKey=()=>"astra-headlight-optics-v1",s.onBeforeCompile=n=>{n.uniforms.uLampMask={value:e},n.uniforms.uDrl=t.uDrl,n.uniforms.uLowBeam=t.uLowBeam,n.uniforms.uHighBeam=t.uHighBeam,n.uniforms.uTurn=t.uTurn,n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
totalEmissiveRadiance += drlCol + lowCol + highCol + turnCol;`)},t}function Yf(s,e){let o=new Float32Array(1479),a=new Float32Array(493*2),l=[];for(let x=0;x<=28;x++){let p=x/28,m=Math.pow(p,.88),E=j.lerp(2.255,1.66,m),y=.518+.03*Math.sin(p*Math.PI*.65)+.215*Math.pow(p,1.85),_=.618+.145*Math.sin(Math.pow(p,.72)*Math.PI*.58),T=1-.3*Math.pow(1-p,4.2),S=1-.86*Math.pow(p,3.8),v=.5*(_+y),M=.5*Math.max(.012,_-y)*T*S,P=[];for(let R=0;R<=16;R++){let A=R/16,H=v+(A*2-1)*M;P.push(Jn(s,E,H))}l.push(P)}let c=new C,u=new C,d=new C;for(let x=0;x<=28;x++){let p=x/28,m=Math.max(0,x-1),E=Math.min(28,x+1);for(let y=0;y<=16;y++){let _=y/16,T=Math.max(0,y-1),S=Math.min(16,y+1);c.subVectors(l[E][y],l[m][y]),u.subVectors(l[x][S],l[x][T]),s===1?d.crossVectors(c,u).normalize():d.crossVectors(u,c).normalize();let v=Math.sin(p*Math.PI),M=Math.sin(_*Math.PI),P=.006+.015*Math.pow(v*M,.65),R=l[x][y].clone().addScaledVector(d,P),A=x*17+y;o[A*3]=R.x,o[A*3+1]=R.y,o[A*3+2]=R.z,a[A*2]=p,a[A*2+1]=_}}let h=[];for(let x=0;x<28;x++)for(let p=0;p<16;p++){let m=x*17+p,E=(x+1)*17+p,y=x*17+(p+1),_=(x+1)*17+(p+1);s===1?h.push(m,E,_,m,_,y):h.push(m,_,E,m,y,_)}let f=new ot;f.setAttribute("position",new st(o,3)),f.setAttribute("uv",new st(a,2)),f.setIndex(h),f.computeVertexNormals();let g=new Z(f,e);return g.castShadow=!0,g}function e_(s=8){let n=document.createElement("canvas");n.width=512,n.height=256;let i=n.getContext("2d");i.fillStyle="#050608",i.fillRect(0,0,512,256),i.strokeStyle="#252b36",i.lineWidth=3;let r=16,o=10;for(let l=-1;l<=Math.ceil(256/(o*1.5))+1;l++){let c=l*o*1.5,u=l%2===0?0:r;for(let d=-1;d<=Math.ceil(512/(r*2))+1;d++){let h=d*r*2+u;i.beginPath();for(let f=0;f<6;f++){let g=f/6*Math.PI*2+Math.PI/6,x=h+Math.cos(g)*(r*.92),p=c+Math.sin(g)*(o*.92);f===0?i.moveTo(x,p):i.lineTo(x,p)}i.closePath(),i.stroke()}}i.strokeStyle="#0b0e14",i.lineWidth=10,i.strokeRect(0,0,512,256);let a=new en(n);return a.colorSpace=Ut,a.anisotropy=Math.max(1,s),a.needsUpdate=!0,a}function t_(s=8){let n=document.createElement("canvas");n.width=512,n.height=256;let i=n.getContext("2d");i.fillStyle="#050608",i.fillRect(0,0,512,256),i.strokeStyle="#151920",i.lineWidth=2;for(let a=0;a<=512;a+=14)i.beginPath(),i.moveTo(a,0),i.lineTo(a,256),i.stroke();let r=5;for(let a=1;a<r;a++){let l=a/r*256,c=i.createLinearGradient(0,l-11,0,l+11);c.addColorStop(0,"#090b0f"),c.addColorStop(.35,"#222731"),c.addColorStop(.55,"#191d26"),c.addColorStop(1,"#050608"),i.fillStyle=c,i.fillRect(0,l-10,512,20)}i.strokeStyle="#141820",i.lineWidth=14,i.strokeRect(0,0,512,256);let o=new en(n);return o.colorSpace=Ut,o.anisotropy=Math.max(1,s),o.needsUpdate=!0,o}function n_(s=8){let n=document.createElement("canvas");n.width=256,n.height=256;let i=n.getContext("2d");i.fillStyle="#090b0f",i.fillRect(0,0,256,256),i.strokeStyle="#1c212b",i.lineWidth=6;for(let l=36;l<226;l+=28)i.beginPath(),i.moveTo(10,l),i.lineTo(256*.42,l),i.stroke();let r=i.createLinearGradient(256*.24,256*.2,256*.9,256*.84);r.addColorStop(0,"#a6b3c4"),r.addColorStop(.32,"#f2f6fc"),r.addColorStop(.58,"#c8d3e2"),r.addColorStop(.84,"#6d798b"),r.addColorStop(1,"#262d38"),i.fillStyle=r,i.beginPath(),i.moveTo(256*.26,256*.8),i.lineTo(256*.34,256*.34),i.quadraticCurveTo(256*.64,256*.14,256*.9,256*.22),i.lineTo(256*.84,256*.78),i.quadraticCurveTo(256*.56,256*.88,256*.26,256*.8),i.closePath(),i.fill();let o=i.createRadialGradient(256*.58,256*.5,6,256*.58,256*.5,56);o.addColorStop(0,"#ffffff"),o.addColorStop(.45,"#dfe7f2"),o.addColorStop(1,"rgba(130, 145, 165, 0)"),i.fillStyle=o,i.beginPath(),i.arc(256*.58,256*.5,56,0,Math.PI*2),i.fill(),i.strokeStyle="#06070a",i.lineWidth=14,i.strokeRect(0,0,256,256);let a=new en(n);return a.colorSpace=Ut,a.anisotropy=Math.max(1,s),a.needsUpdate=!0,a}function Zf(s=8,e=!1){let n=document.createElement("canvas");n.width=512,n.height=512;let i=n.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;let o=r.getContext("2d");if(e){i.fillStyle="#343a46",i.fillRect(0,0,512,512),o.fillStyle="rgb(112, 112, 112)",o.fillRect(0,0,512,512);let u=6;for(let d=0;d<512;d+=u)for(let h=0;h<512;h+=u){let g=Math.floor(h/(u*4))%2===0?(h+d)/u:(h-d+512)/u,x=Math.sin(g*1.25),p=(Math.sin(h*12.9898+d*78.233)*43758.5453%1+1)%1,m=h/u%2===0&&d/u%2===0,E=Math.round(46+(m?18:6)+x*5.5+p*7);i.fillStyle=`rgb(${E}, ${E+3}, ${E+8})`,i.fillRect(h,d,u-1,u-1);let y=Math.round(92+(m?98:26)+x*28+p*24);o.fillStyle=`rgb(${y}, ${y}, ${y})`,o.fillRect(h,d,u-1,u-1)}for(let d=1;d<=3;d++){let h=d/4*512,f=i.createLinearGradient(0,h-11,0,h+11);f.addColorStop(0,"rgba(0,0,0,0)"),f.addColorStop(.5,"rgba(10,12,16,0.58)"),f.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=f,i.fillRect(0,h-11,512,22),o.fillStyle="rgb(30, 30, 30)",o.fillRect(0,h-2,512,4)}}else{i.fillStyle="#0d0f14",i.fillRect(0,0,512,512),o.fillStyle="rgb(120, 120, 120)",o.fillRect(0,0,512,512);let u=8;for(let d=0;d<512;d+=u)for(let h=0;h<512;h+=u){let f=(Math.sin(h*19.31+d*47.17)*43758.5453%1+1)%1,g=(Math.sin(h*37.7+d*13.9)*24634.6345%1+1)%1,x=h+(f-.5)*3+u*.5,p=d+(g-.5)*3+u*.5,m=2.6+f*1.4,E=Math.round(11+f*8);i.fillStyle=`rgb(${E}, ${E+1}, ${E+3})`,i.beginPath(),i.arc(x,p,m,0,Math.PI*2),i.fill();let y=Math.round(135+f*68);o.fillStyle=`rgb(${y}, ${y}, ${y})`,o.beginPath(),o.arc(x,p,m*.88,0,Math.PI*2),o.fill()}i.strokeStyle="rgba(0, 0, 0, 0.65)",i.lineWidth=3,i.beginPath(),i.moveTo(16,0),i.lineTo(16,512),i.moveTo(496,0),i.lineTo(496,512),i.stroke(),i.fillStyle="rgba(155, 165, 182, 0.34)";for(let d=6;d<512;d+=14)i.fillRect(10,d,2,7),i.fillRect(500,d,2,7)}let a=e?4:5,l=new en(n);l.colorSpace=Ut,l.wrapS=Xn,l.wrapT=Xn,l.repeat.set(a,a),l.anisotropy=Math.max(1,s),l.needsUpdate=!0;let c=new en(r);return c.colorSpace=Hn,c.wrapS=Xn,c.wrapT=Xn,c.repeat.set(a,a),c.anisotropy=Math.max(1,s),c.needsUpdate=!0,{colorMap:l,bumpMap:c,dispose(){l.dispose(),c.dispose()}}}function i_(s=8){let t=document.createElement("canvas");t.width=256,t.height=256;let n=t.getContext("2d");n.fillStyle="#242832",n.fillRect(0,0,256,256);for(let r=0;r<256;r+=4)n.fillStyle=r%8===0?"rgba(255,255,255,0.045)":"rgba(0,0,0,0.12)",n.fillRect(0,r,256,2);for(let r=0;r<256;r+=4)n.fillStyle=r%8===0?"rgba(255,255,255,0.035)":"rgba(0,0,0,0.10)",n.fillRect(r,0,2,256);for(let r=0;r<256;r+=6)for(let o=0;o<256;o+=6){let a=(Math.sin(o*39.346+r*11.135)*24634.6345%1+1)%1;n.fillStyle=a>.5?"rgba(210, 218, 232, 0.035)":"rgba(8, 10, 14, 0.06)",n.fillRect(o,r,3,3)}let i=new en(t);return i.colorSpace=Ut,i.wrapS=Xn,i.wrapT=Xn,i.repeat.set(6,6),i.anisotropy=Math.max(1,s),i.needsUpdate=!0,i}function s_(s){let n=Mn-si-.015,i=new Float32Array(627*3);for(let l=0;l<=56;l++){let c=l/56*2-1,u=c>=0?1:-1,d=Math.abs(c),h=j.lerp(Yt,n,Math.pow(d,1.55)),f=j.lerp(.165,.075,Math.pow(d,1.4));for(let g=0;g<=10;g++){let x=g/10,p;if(x>=.3){let E=(x-.3)/.7,y=j.lerp(0,f,E);p=Ot(u,h,y);let _=new C(p.x*.9,-.08,h<-1.9?-.95:-.15).normalize();p.addScaledVector(_,.0045)}else{let E=1-x/.3,y=Ot(u,h,0);p=new C(y.x*j.lerp(1,.64,E),j.lerp(y.y-.004,.174,E),j.lerp(y.z,Math.min(n,y.z+.18),E))}let m=l*11+g;i[m*3]=p.x,i[m*3+1]=p.y,i[m*3+2]=p.z}}let r=[];for(let l=0;l<56;l++)for(let c=0;c<10;c++){let u=l*11+c,d=(l+1)*11+c,h=l*11+(c+1),f=(l+1)*11+(c+1);r.push(u,h,f,u,f,d)}let o=new ot;o.setAttribute("position",new st(i,3)),o.setIndex(r),o.computeVertexNormals();let a=new Z(o,s);return a.castShadow=!0,a.receiveShadow=!0,a}function r_(s,e,t){let n=new wt,i=44,r=s*.648,o=.174,a=[],l=[];for(let x=0;x<=i;x++){let p=x/i*Math.PI,m=e-Math.cos(p)*(si-.001),E=hc(m),y=Ot(s,m,E),_=new C(y.x-s*.003,Math.max(o,y.y),y.z),T=new C(r,Math.max(o,y.y),y.z);a.push(_),l.push(T)}let c=new Float32Array((i+1)*2*3),u=[];for(let x=0;x<=i;x++){let p=a[x],m=l[x];if(c[x*6]=p.x,c[x*6+1]=p.y,c[x*6+2]=p.z,c[x*6+3]=m.x,c[x*6+4]=m.y,c[x*6+5]=m.z,x<i){let E=x*2,y=x*2+1,_=(x+1)*2,T=(x+1)*2+1;u.push(E,_,T,E,T,y)}}let d=new ot;d.setAttribute("position",new st(c,3)),d.setIndex(u),d.computeVertexNormals(),n.add(new Z(d,t));let h=[],f=new C(r,o,e);for(let x=0;x<i;x++){let p=l[x],m=l[x+1];h.push(f.x,f.y,f.z,p.x,p.y,p.z,m.x,m.y,m.z)}let g=new ot;return g.setAttribute("position",new ct(h,3)),g.computeVertexNormals(),n.add(new Z(g,t)),n}function ch(s,e,t,n=.013,i=.042){let r=new fn(e,!0,"catmullrom",.14),o=new tn(r,144,n,10,!0),a=new tn(r,144,i,12,!0),l=new Z(o,t.coreMaterial);l.renderOrder=12;let c=new Z(a,t.haloMaterial);c.renderOrder=13,s.add(l,c)}var la=-1.24,ca=.28,ar=.858;function o_(s,e,t,n,i){let r=new wt,o=s.length,a=e.length,l=a*2-1,c=new Float32Array(o*l*3),u=new Float32Array(o*l*2);for(let v=0;v<o;v++){let M=s[v],P=hc(M);for(let R=0;R<l;R++){let A,H;R<a-1?(A=-1,H=e[R]):R===a-1?(A=1,H=1):(A=1,H=e[2*(a-1)-R]);let O=P>0&&H<ua?j.lerp(P,ua,H/ua):H,L=Ot(A,M,O),F=v*l+R;c[F*3]=L.x,c[F*3+1]=L.y,c[F*3+2]=L.z,u[F*2]=(M-Yt)/(Nn-Yt),u[F*2+1]=O}}let d=[],h=[],f=[];for(let v=0;v<o-1;v++){let M=.5*(s[v]+s[v+1]);for(let P=0;P<l-1;P++){let R=P<a-1,A=R?e[P]:e[2*(a-1)-P],H=R?e[P+1]:e[2*(a-1)-(P+1)],O=.5*(A+H),L=M>zi&&M<as&&O>lr&&O<cr,F=M>ls&&M<Vi&&O>lr&&O<cr,Y=M>Xr&&M<uc&&O>mc,G=M<Yn&&O>Ai||M<jt&&O>Xi;if(L||F||Y||G)continue;let se=v*l+P,J=(v+1)*l+P,W=v*l+(P+1),ne=(v+1)*l+(P+1);d.push(se,ne,W,se,J,ne),M>la&&M<ca&&O>ar?f.push(se,ne,W,se,J,ne):h.push(se,ne,W,se,J,ne)}}let g=new st(c,3),x=new st(u,2),p=new ot;p.setAttribute("position",g),p.setAttribute("uv",x),p.setIndex(d),p.computeVertexNormals();let m=p.getAttribute("normal"),E=new ot;E.setAttribute("position",g),E.setAttribute("uv",x),E.setAttribute("normal",m),E.setIndex(h);let y=new ot;y.setAttribute("position",g),y.setAttribute("uv",x),y.setAttribute("normal",m),y.setIndex(f);let _=new Z(E,t);_.castShadow=!0,_.receiveShadow=!0,r.add(_);let T=new Z(y,n);T.castShadow=!0,T.receiveShadow=!0,r.add(T);let S=new Z(p,i);return S.renderOrder=3,r.add(S),{group:r,roofCrownMesh:T}}function a_(s,e,t,n,i,r){let o=[],a=(c,u,d,h)=>{o.push(c.x,c.y,c.z,u.x,u.y,u.z,d.x,d.y,d.z,c.x,c.y,c.z,d.x,d.y,d.z,h.x,h.y,h.z)};for(let c=0;c<t;c++){let u=s[c][0],d=s[c+1][0],h=e[c][0],f=e[c+1][0];i===1?a(u,d,f,h):a(u,h,f,d)}for(let c=0;c<n;c++){let u=s[0][c],d=s[0][c+1],h=e[0][c],f=e[0][c+1];i===1?a(u,h,f,d):a(u,d,f,h)}for(let c=0;c<n;c++){let u=s[t][c],d=s[t][c+1],h=e[t][c],f=e[t][c+1];i===1?a(u,d,f,h):a(u,h,f,d)}for(let c=0;c<t;c++){let u=s[c][n],d=s[c+1][n],h=e[c][n],f=e[c+1][n];i===1?a(u,h,f,d):a(u,d,f,h)}let l=new ot;return l.setAttribute("position",new ct(o,3)),l.computeVertexNormals(),new Z(l,r)}function pc(s,e,t,n,i,r,o,a){let l=new wt,c=Ot(e,n,.28);l.position.set(c.x,c.y,n);let u=Yr(o,a),d=24,h=26,f=.036,g=[],x=[];for(let he=0;he<=d;he++){let X=j.lerp(t,n,he/d),re=[],_e=[];for(let Me=0;Me<=h;Me++){let xe=j.lerp(lr,cr,Me/h),ht=Ot(e,X,xe).clone().sub(l.position);re.push(ht),_e.push(new C(ht.x-e*f,ht.y,ht.z))}g.push(re),x.push(_e)}let p=new Float32Array((d+1)*(h+1)*3),m=new Float32Array((d+1)*(h+1)*2),E=new Float32Array((d+1)*(h+1)*2);for(let he=0;he<=d;he++){let X=j.lerp(t,n,he/d);for(let re=0;re<=h;re++){let _e=j.lerp(lr,cr,re/h),Me=he*(h+1)+re,xe=g[he][re];p[Me*3]=xe.x,p[Me*3+1]=xe.y,p[Me*3+2]=xe.z,m[Me*2]=(X-Yt)/(Nn-Yt),m[Me*2+1]=_e,E[Me*2]=he/d,E[Me*2+1]=re/h}}let y=[],_=[],T=0;for(let he=0;he<h;he++)j.lerp(lr,cr,(he+.5)/h)<.515&&(T=he+1);for(let he=0;he<d;he++)for(let X=0;X<h;X++){let re=he*(h+1)+X,_e=(he+1)*(h+1)+X,Me=he*(h+1)+(X+1),xe=(he+1)*(h+1)+(X+1);e===1?y.push(re,Me,xe,re,xe,_e):y.push(re,xe,Me,re,_e,xe),X<T&&(e===1?_.push(re,xe,Me,re,_e,xe):_.push(re,Me,xe,re,xe,_e))}let S=new ot;S.setAttribute("position",new st(p,3)),S.setAttribute("uv",new st(m,2)),S.setIndex(y),S.computeVertexNormals();let v=new Z(S,r.body);v.castShadow=!0,v.receiveShadow=!0,l.add(v);let M=new Z(S,r.glass);M.renderOrder=3,l.add(M);let P=new ot;P.setAttribute("position",new st(p,3)),P.setAttribute("uv",new st(E,2)),P.setIndex(y),P.computeVertexNormals();let R=new Z(P,u.panelAuraMaterial);R.position.x=e*.005,R.renderOrder=11,l.add(R);let A=new Float32Array((d+1)*(h+1)*3);for(let he=0;he<=d;he++)for(let X=0;X<=h;X++){let re=he*(h+1)+X,_e=x[he][X];A[re*3]=_e.x,A[re*3+1]=_e.y,A[re*3+2]=_e.z}let H=new ot;H.setAttribute("position",new st(A,3)),H.setAttribute("uv",new st(E,2)),H.setIndex(_),H.computeVertexNormals(),l.add(new Z(H,r.interior)),l.add(a_(g,x,d,T,e,r.paint));let O=n-t,L=Ot(e,.5*(t+n),.3).sub(l.position),F=new Z(new Vt(.024,O*.48,6,12),r.seatAccent);F.rotation.x=Math.PI/2,F.position.set(L.x-e*.064,L.y-.02,L.z),l.add(F);let Y=new Z(new Vt(.007,O*.52,4,8),r.brushedSilver);Y.rotation.x=Math.PI/2,Y.position.set(L.x-e*.058,L.y+.075,L.z),l.add(Y);let G=new Z(new At(.004,.0045,O*.48),r.ambientLed);G.position.set(L.x-e*.062,L.y+.063,L.z),l.add(G);let se=Ot(e,t+.17,.42).sub(l.position),J=new Z(new Vt(.014,.115,6,12),r.paint);J.rotation.x=Math.PI/2,J.position.set(se.x+e*.015,se.y,se.z),l.add(J);let W=new Z(new Vt(.0045,.102,4,8),r.chrome);if(W.rotation.x=Math.PI/2,W.position.set(se.x+e*.025,se.y+.006,se.z),l.add(W),i){let he=Ot(e,n-.13,.515).sub(l.position),X=new Z(new Xt(.015,.022,.085,14),r.trim);X.rotation.z=-e*1.15,X.position.set(he.x+e*.042,he.y+.02,he.z),l.add(X);let re=new Z(new Ys(.068,24,16),r.paint);re.scale.set(1.42,.72,.7),re.position.set(he.x+e*.118,he.y+.044,he.z-.018),l.add(re)}let ne=[],me=e*.015;for(let he=0;he<=8;he++){let X=g[Math.round(he/8*d)][0];ne.push(new C(X.x+me,X.y,X.z))}for(let he=1;he<=8;he++){let X=g[d][Math.round(he/8*h)];ne.push(new C(X.x+me,X.y,X.z))}for(let he=1;he<=8;he++){let X=g[Math.round((8-he)/8*d)][h];ne.push(new C(X.x+me,X.y,X.z))}for(let he=1;he<8;he++){let X=g[0][Math.round((8-he)/8*h)];ne.push(new C(X.x+me,X.y,X.z))}return ch(l,ne,u,.013,.042),{id:s,pivot:l,axis:"y",closedAngle:0,openAngle:e===1?-1.04:1.04,currentProgress:0,glow:u,baseLightIntensity:4.2}}function l_(s,e,t,n){let i=new wt;i.position.set(0,Rs(Xr),Xr);let r=Yr(t,n),o=32,a=24,l=[];for(let _=0;_<=o;_++){let T=_/o*2-1,S=T>=0?1:-1,v=j.lerp(1,mc,Math.abs(T)),M=[];for(let P=0;P<=a;P++){let R=j.lerp(Xr,uc,P/a),A=Ot(S,R,v);M.push(A.clone().sub(i.position))}l.push(M)}let c=new Float32Array((o+1)*(a+1)*3),u=new Float32Array((o+1)*(a+1)*3),d=new Float32Array((o+1)*(a+1)*2);for(let _=0;_<=o;_++)for(let T=0;T<=a;T++){let S=_*(a+1)+T,v=l[_][T];c[S*3]=v.x,c[S*3+1]=v.y,c[S*3+2]=v.z,u[S*3]=v.x,u[S*3+1]=v.y-.025,u[S*3+2]=v.z,d[S*2]=_/o,d[S*2+1]=T/a}let h=[],f=[];for(let _=0;_<o;_++)for(let T=0;T<a;T++){let S=_*(a+1)+T,v=(_+1)*(a+1)+T,M=_*(a+1)+(T+1),P=(_+1)*(a+1)+(T+1);h.push(S,M,P,S,P,v),f.push(S,P,M,S,v,P)}let g=new ot;g.setAttribute("position",new st(c,3)),g.setAttribute("uv",new st(d,2)),g.setIndex(h),g.computeVertexNormals();let x=new Z(g,s);x.castShadow=!0,x.receiveShadow=!0,i.add(x);let p=new Z(g,r.panelAuraMaterial);p.position.y=.006,p.renderOrder=11,i.add(p);let m=new ot;m.setAttribute("position",new st(u,3)),m.setIndex(f),m.computeVertexNormals(),i.add(new Z(m,e));let E=[],y=.012;for(let _=0;_<=10;_++){let T=l[Math.round(_/10*o)][0];E.push(new C(T.x,T.y+y,T.z))}for(let _=1;_<=8;_++){let T=l[o][Math.round(_/8*a)];E.push(new C(T.x,T.y+y,T.z))}for(let _=1;_<=10;_++){let T=l[Math.round((10-_)/10*o)][a];E.push(new C(T.x,T.y+y,T.z))}for(let _=1;_<8;_++){let T=l[0][Math.round((8-_)/8*a)];E.push(new C(T.x,T.y+y,T.z))}return ch(i,E,r,.014,.044),{id:"motorkap",pivot:i,axis:"x",closedAngle:0,openAngle:-.82,currentProgress:0,glow:r,baseLightIntensity:4.2}}function c_(s,e,t){let n=Rs(Yn),i=new wt;i.position.set(0,n,Yn);let r=Yr(e,t),o=[];for(let K=0;K<=14;K++){let B=K/14*(Math.PI*.5);o.push(Yt+(jt-Yt)*(1-Math.cos(B)))}for(let K=1;K<=12;K++)o.push(j.lerp(jt,Yn,K/12));let a=[];for(let K=0;K<=14;K++)a.push(j.lerp(Xi,Ai,K/14));for(let K=1;K<=12;K++)a.push(j.lerp(Ai,1,K/12));let l=o.length,c=a.length,u=c*2-1,d=new Float32Array(l*u*3),h=new Float32Array(l*u*3),f=new Float32Array(l*u*2),g=Ot(1,Yt,Xi).y,x=Math.max(.1,n-g),p=qr(jt)*.98;for(let K=0;K<l;K++){let B=o[K];for(let k=0;k<u;k++){let te,ge;k<c-1?(te=-1,ge=a[k]):k===c-1?(te=1,ge=1):(te=1,ge=a[2*(c-1)-k]);let pe=Ot(te,B,ge),De=pe.clone().sub(i.position),Be=K*u+k;d[Be*3]=De.x,d[Be*3+1]=De.y,d[Be*3+2]=De.z,h[Be*3]=De.x*.96,h[Be*3+1]=De.y,h[Be*3+2]=De.z+.036;let Ve=j.clamp(.5-pe.x/(2*p),0,1),D=j.clamp((pe.y-g)/x,0,1);f[Be*2]=Ve,f[Be*2+1]=D}}let m=[],E=[];for(let K=0;K<l-1;K++){let B=.5*(o[K]+o[K+1]);for(let k=0;k<u-1;k++){let te=k<c-1,ge=te?a[k]:a[2*(c-1)-k],pe=te?a[k+1]:a[2*(c-1)-(k+1)],De=.5*(ge+pe);if(!(B<Yn&&De>Ai||B<jt&&De>Xi))continue;let Ve=K*u+k,D=(K+1)*u+k,tt=K*u+(k+1),Ze=(K+1)*u+(k+1);m.push(Ve,Ze,tt,Ve,D,Ze),B<jt&&De<.72&&E.push(Ve,tt,Ze,Ve,Ze,D)}}let y=new ot;y.setAttribute("position",new st(d,3)),y.setAttribute("uv",new st(f,2)),y.setIndex(m),y.computeVertexNormals();let _=new Z(y,s.tailgateOuter);_.castShadow=!0,_.receiveShadow=!0,i.add(_);let T=new Z(y,s.tailgateGlass);T.renderOrder=3,i.add(T),i.add(Xf(1,i.position,s.innerTaillight)),i.add(Xf(-1,i.position,s.innerTaillight));let S=new Z(y,r.panelAuraMaterial);S.position.z=-.008,S.renderOrder=11,i.add(S);let v=new ot;v.setAttribute("position",new st(h,3)),v.setIndex(E),v.computeVertexNormals(),i.add(new Z(v,s.interior));let M=.772,P=Wi(1,0,M,jt),R=Wi(1,0,M+.055,jt),A=Wi(1,0,M-.055,jt),H=new C().subVectors(R,A).normalize(),O=new C(0,H.z,-H.y).normalize(),L=new C(-1,0,0),F=new C().crossVectors(O,L).normalize(),Y=new Ft().makeBasis(L,F,O),G=Jf(.052,s.chrome,s.trim,.024);G.quaternion.setFromRotationMatrix(Y);let se=P.clone().addScaledVector(O,.011);G.position.copy(se).sub(i.position),i.add(G);let J=.875,W=Wi(1,0,J,jt),ne=[];for(let K=-6;K<=6;K++){let B=K/6,k=B>=0?1:-1,te=Wi(k,Math.abs(B)*.185,J,jt);te.z-=.015,te.y+=.005,ne.push(te.sub(i.position))}let me=new Z(new tn(new fn(ne),20,.0075,8,!1),s.trim);i.add(me);let he=new Z(new Xt(.014,.016,.022,16),s.trim);he.rotation.x=Math.PI/2-.35;let X=W.clone().sub(i.position);he.position.set(0,X.y+.004,X.z-.013),i.add(he);let re=.585,_e=Wi(1,0,re,jt),Me=Wi(1,0,re+.052,jt),xe=Wi(1,0,re-.052,jt),ze=Wi(1,.255,re,jt),ht=j.clamp(ze.z-_e.z,.008,.03),Ee=Math.min(_e.z,Me.z,xe.z)-.005,Ie=Kf(.506,.104,ht,s.trim,s.plateFace,.068);Ie.rotation.y=Math.PI,Ie.rotation.x=0,Ie.position.set(0,re-i.position.y,Ee-i.position.z),i.add(Ie);let Ue=[],ee=(K,B,k)=>{let te=Ot(K,B,k).sub(i.position);te.z-=.015,te.x+=K*.008,Ue.push(te)};for(let K=0;K<=8;K++){let B=K/8*2-1,k=B>=0?-1:1,te=j.lerp(1,Ai,Math.abs(B));ee(k,Yn,te)}for(let K=1;K<=5;K++)ee(-1,j.lerp(Yn,jt,K/5),Ai);for(let K=1;K<=4;K++)ee(-1,jt,j.lerp(Ai,Xi,K/4));for(let K=1;K<=8;K++){let B=K/8*Math.PI,k=B<=Math.PI*.5?-1:1,te=jt+(Yt-jt)*Math.sin(B);ee(k,te,Xi)}for(let K=1;K<=4;K++)ee(1,jt,j.lerp(Xi,Ai,K/4));for(let K=1;K<5;K++)ee(1,j.lerp(jt,Yn,K/5),Ai);return ch(i,Ue,r,.014,.044),{id:"achterbak",pivot:i,axis:"x",closedAngle:0,openAngle:1.32,currentProgress:0,glow:r,baseLightIntensity:4.5}}function u_(s,e){let t=new wt;t.name="AstraCabinInterior",s.add(t);let n=new Z(new At(1.42,.04,1.94),e.carpet);n.position.set(0,.22,-.02),t.add(n);let i=(B,k,te,ge,pe,De)=>{let Be=Jn(B,k,te),Ve=Jn(B,ge,pe),D=new C(B*Math.max(.2,Math.abs(Be.x)-.065),te,k),tt=new C(B*Math.max(.2,Math.abs(Ve.x)-.065),Math.min(pe,Rs(ge)-.075),ge),Ze=new C().subVectors(tt,D),dt=Ze.length();if(dt<.05)return;let ye=new Z(new At(.045,dt,De),e.dashDark);ye.position.copy(D).addScaledVector(Ze,.5),ye.quaternion.setFromUnitVectors(new C(0,1,0),Ze.clone().normalize()),t.add(ye)};for(let B of[1,-1]){let k=new Z(new At(.07,.09,1.88),e.dashDark);k.position.set(B*.7,.255,-.02),t.add(k);let te=new Z(new At(.06,.52,.42),e.dashDark);te.position.set(B*.63,.48,.78),t.add(te),i(B,-.04,.27,-.04,1.24,.095),i(B,-.94,.28,-.92,1.24,.105),i(B,-1.9,.78,-1.82,1.21,.11)}let r=new Z(new At(1.32,.52,.08),e.dashDark);r.position.set(0,.47,.96),t.add(r);let o=new Z(new At(1.4,.3,.08),e.carpet);o.position.set(0,.36,-.96),t.add(o);let a=24,l=10,c=new Float32Array((a+1)*(l+1)*3);for(let B=0;B<=l;B++){let k=B/l,te=j.lerp(.56,.96,k),ge=qr(te)*.74,pe=j.lerp(.775,.802,k);for(let De=0;De<=a;De++){let Be=De/a*2-1,Ve=Be*ge,D=te-.048*(1-k)*(1-Be*Be),tt=pe-.022*Be*Be+.008*Math.sin(k*Math.PI),Ze=B*(a+1)+De;c[Ze*3]=Ve,c[Ze*3+1]=tt,c[Ze*3+2]=D}}let u=[];for(let B=0;B<l;B++)for(let k=0;k<a;k++){let te=B*(a+1)+k,ge=(B+1)*(a+1)+k,pe=B*(a+1)+(k+1),De=(B+1)*(a+1)+(k+1);u.push(te,pe,De,te,De,ge)}let d=new ot;d.setAttribute("position",new st(c,3)),d.setIndex(u),d.computeVertexNormals();let h=new Z(d,e.dashDark);t.add(h);let f=new Z(new At(1.32,.24,.3),e.dashDark);f.position.set(0,.64,.74),t.add(f);let g=new Z(new Vt(.064,1.16,10,18),e.dashDark);g.rotation.z=Math.PI/2,g.position.set(0,.73,.59),t.add(g);let x=16,p=14,m=new Float32Array((x+1)*(p+1)*3);for(let B=0;B<=p;B++){let k=j.lerp(-1.9,.21,B/p);for(let te=0;te<=x;te++){let ge=te/x*2-1,pe=ge>=0?1:-1,De=j.lerp(1,.84,Math.abs(ge)),Be=Ot(pe,k,De),Ve=B*(x+1)+te;m[Ve*3]=Be.x*.94,m[Ve*3+1]=Be.y-.028,m[Ve*3+2]=Be.z}}let E=[];for(let B=0;B<p;B++)for(let k=0;k<x;k++){let te=B*(x+1)+k,ge=(B+1)*(x+1)+k,pe=B*(x+1)+(k+1),De=(B+1)*(x+1)+(k+1);E.push(te,De,pe,te,ge,De)}let y=new ot;y.setAttribute("position",new st(m,3)),y.setIndex(E),y.computeVertexNormals();let _=new Z(y,e.headliner);t.add(_);let T=new Z(new Vt(.11,1.56,8,16),e.dashDark);T.rotation.x=Math.PI/2,T.position.set(0,.33,.04),t.add(T);let S=new Z(new Vt(.085,.32,8,14),e.leatherDark);S.rotation.x=Math.PI/2,S.scale.set(1.25,.65,1),S.position.set(0,.54,-.04),t.add(S);for(let B of[.28,.39]){let k=new Z(new Xt(.042,.046,.095,20,1,!0),e.dashDark);k.rotation.x=Math.PI/2,k.position.set(B,.805,.61),t.add(k);let te=new Z(new Si(.038,.0045,8,24),e.chrome);te.position.set(B,.805,.565),t.add(te)}let v=new Z(new At(.28,.38,.14),e.dashDark);v.rotation.x=-.34,v.position.set(0,.6,.54),t.add(v);let M=new Z(new yn(.19,.105),e.screenMat);M.rotation.y=Math.PI,M.rotation.x=.34,M.position.set(0,.7,.495),t.add(M);for(let B of[1,-1]){let k=new Z(new Vt(.009,.33,4,8),e.brushedSilver);k.rotation.x=-.34,k.rotation.z=B*.08,k.position.set(B*.145,.6,.515),t.add(k)}for(let B of[-.07,0,.07]){let k=new Z(new Xt(.018,.02,.02,16),e.brushedSilver);k.rotation.x=Math.PI/2-.34,k.position.set(B,.525,.5),t.add(k)}let P=new Z(new Po(.048,.11,14),e.leatherDark);P.position.set(0,.44,.34),t.add(P);let R=new Z(new Ys(.028,16,12),e.brushedSilver);R.position.set(0,.515,.33),t.add(R);let A=new wt;A.position.set(.34,.78,.43),A.rotation.x=.36,t.add(A),A.add(new Z(new Si(.148,.017,12,36),e.leatherDark));let H=new Z(new Xt(.052,.055,.036,20),e.dashDark);H.rotation.x=Math.PI/2,A.add(H);let O=new Z(new Si(.022,.004,8,20),e.chrome);O.position.z=-.02,A.add(O);for(let B of[0,Math.PI,-Math.PI/2]){let k=new Z(new Vt(.012,.095,4,8),B<0?e.brushedSilver:e.dashDark);k.rotation.z=B+Math.PI/2,k.position.set(Math.cos(B)*.075,Math.sin(B)*.075,0),A.add(k)}let L=new Z(new Xt(.026,.032,.24,14),e.dashDark);L.rotation.x=Math.PI/2+.32,L.position.set(.34,.74,.55),t.add(L);let F=new Z(new Xt(.008,.008,.08,8),e.dashDark);F.position.set(0,1.2,.34),t.add(F);let Y=new Z(new Vt(.025,.135,6,12),e.dashDark);Y.rotation.z=Math.PI/2,Y.position.set(0,1.155,.34),t.add(Y);for(let B of[.35,-.35]){let k=new wt;k.position.set(B,.33,.04),t.add(k);let te=new Z(new At(.41,.095,.43),e.leatherDark);te.position.set(0,.045,.06),k.add(te);for(let D=0;D<4;D++){let tt=-.075+D*.095,Ze=new Z(new Vt(.036,.255,8,14),e.seatInsert);Ze.rotation.z=Math.PI/2,Ze.scale.set(1,.62,1.24),Ze.position.set(0,.088+(D===3?.008:0),tt),k.add(Ze)}let ge=new Z(new Vt(.042,.31,8,14),e.leatherDark);ge.rotation.z=Math.PI/2,ge.position.set(0,.072,.268),k.add(ge);for(let D of[1,-1]){let tt=new Z(new Vt(.052,.37,8,14),e.leatherDark);tt.rotation.x=Math.PI/2,tt.scale.set(.95,1,1.05),tt.position.set(D*.195,.092,.065),k.add(tt)}let pe=new wt;pe.position.set(0,.1,-.14),pe.rotation.x=-.22,k.add(pe);let De=new Z(new At(.36,.5,.092),e.leatherDark);De.position.set(0,.25,-.006),pe.add(De);for(let D=0;D<5;D++){let tt=.075+D*.088,Ze=D===4?.24:.255,dt=D===1?.008:0,ye=new Z(new Vt(.035,Ze,8,14),e.seatInsert);ye.rotation.z=Math.PI/2,ye.scale.set(1,1.18,.62),ye.position.set(0,tt,.036+dt),pe.add(ye)}let Be=new Z(new Vt(.046,.28,8,14),e.leatherDark);Be.rotation.z=Math.PI/2,Be.scale.set(1,.92,.92),Be.position.set(0,.49,.004),pe.add(Be);for(let D of[1,-1]){let tt=new Z(new Vt(.054,.41,8,14),e.leatherDark);tt.rotation.z=-D*.04,tt.position.set(D*.185,.255,.024),pe.add(tt)}for(let D of[-.055,.055]){let tt=new Z(new Xt(.006,.006,.085,10),e.brushedSilver);tt.position.set(D,.535,0),pe.add(tt)}let Ve=new Z(new Vt(.058,.115,10,16),e.leatherDark);Ve.rotation.z=Math.PI/2,Ve.scale.set(1,1,.78),Ve.position.set(0,.618,.014),pe.add(Ve)}let G=new Z(new Vt(.105,1.04,8,16),e.leatherDark);G.rotation.z=Math.PI/2,G.scale.set(1,.76,1.42),G.position.set(0,.382,-.68),t.add(G);let se=new Z(new At(1.18,.46,.115),e.leatherDark);se.rotation.x=-.24,se.position.set(0,.65,-.955),t.add(se);let J=[{cx:.385,ribLen:.25},{cx:0,ribLen:.22},{cx:-.385,ribLen:.25}],W=Math.cos(-.24),ne=Math.sin(-.24);for(let B of J){for(let k=0;k<3;k++){let te=-.78+k*.095,ge=new Z(new Vt(.034,B.ribLen,8,12),e.seatInsert);ge.rotation.z=Math.PI/2,ge.scale.set(1,.56,1.25),ge.position.set(B.cx,.456,te),t.add(ge)}for(let k=0;k<4;k++){let te=-.135+k*.092,ge=.048,pe=new Z(new Vt(.032,B.ribLen,8,12),e.seatInsert);pe.rotation.z=Math.PI/2,pe.rotation.x=-.24,pe.scale.set(1,1.12,.56),pe.position.set(B.cx,.65+te*W-ge*ne,-.955+te*ne+ge*W),t.add(pe)}}for(let B of[1,-1]){let k=new Z(new Vt(.052,.36,8,12),e.leatherDark);k.rotation.x=-.24,k.position.set(B*.555,.655,-.92),t.add(k)}for(let B of[-.38,0,.38]){for(let te of[-.045,.045]){let ge=new Z(new Xt(.0055,.0055,.07,8),e.brushedSilver);ge.rotation.x=-.22,ge.position.set(B+te,.89,-1.015),t.add(ge)}let k=new Z(new Vt(.048,B===0?.085:.11,8,14),e.leatherDark);k.rotation.z=Math.PI/2,k.scale.set(1,1,.74),k.position.set(B,B===0?.935:.962,-1.03),t.add(k)}let me=16,he=[],X=[];for(let B=0;B<=me;B++){let k=j.lerp(-.95,-2.02,B/me),te=Math.min(.61,Jn(1,k,.48).x-.09);if(he.push(-te,.495,k,te,.495,k),B<me){let ge=B*2;X.push(ge,ge+1,ge+3,ge,ge+3,ge+2)}}let re=new ot;re.setAttribute("position",new ct(he,3)),re.setIndex(X),re.computeVertexNormals();let _e=e.carpet.clone();_e.side=pt,t.add(new Z(re,_e));let Me=new Z(new At(1.12,.25,.06),e.dashDark);Me.position.set(0,.375,-2.01),t.add(Me);let xe=new Z(new Xt(.03,.03,1.16,14),e.dashDark);xe.rotation.z=Math.PI/2,xe.position.set(0,.75,-1.12),t.add(xe);let ze=new Z(new At(1.02,.016,.07),e.brushedSilver);ze.position.set(0,.506,-1.98),t.add(ze);let ht=e.dashDark.clone();ht.side=pt;for(let B of[1,-1]){let te=[],ge=[];for(let Ve=0;Ve<=16;Ve++){let D=j.lerp(-.94,-2.01,Ve/16),tt=Math.min(.605,Jn(1,D,.48).x-.09),Ze=Math.min(.615,Jn(1,D,.72).x-.085),dt=Math.min(.6,Jn(1,D,.85).x-.1),ye=Math.max(dt+.02,Jn(1,D,.87).x-.055);if(te.push(B*tt,.47,D,B*Ze,.72,D,B*dt,.85,D,B*ye,.87,D),Ve<16)for(let Tt=0;Tt<3;Tt++){let $e=Ve*4+Tt,Qe=$e+1,I=(Ve+1)*4+Tt,w=I+1;B===1?ge.push($e,Qe,w,$e,w,I):ge.push($e,w,Qe,$e,I,w)}}let pe=new ot;pe.setAttribute("position",new ct(te,3)),pe.setIndex(ge),pe.computeVertexNormals(),t.add(new Z(pe,ht));let De=new Z(new Xt(.26,.26,.12,24,1,!1,0,Math.PI),e.carpet);De.rotation.z=Math.PI/2,De.position.set(B*.54,.48,Mn),t.add(De);let Be=new Z(new At(.12,.48,.18),e.leatherDark);Be.rotation.x=-.22,Be.position.set(B*.61,.65,-.94),t.add(Be)}let Ee=new At(.015,.006,.008),Ie=new At(.24,.007,.014),Ue=(B,k,te,ge)=>{let pe=new Z(Ie,e.dashDark);pe.position.set(B,k,te),t.add(pe);for(let Be=-2;Be<=2;Be++){let Ve=new Z(Ee,e.ambientLed);Ve.position.set(B+Be*.046,k-.004,te),t.add(Ve)}let De=new Z(new yn(.46,.48),e.footwellWash);De.rotation.x=-Math.PI/2,De.position.set(B,.244,ge),De.renderOrder=2,t.add(De)};Ue(.35,.505,.69,.62),Ue(-.35,.505,.69,.62),Ue(.35,.325,-.18,-.34),Ue(-.35,.325,-.18,-.34);let ee=new Z(new Si(.088,.0045,8,28),e.ambientLed);ee.rotation.x=Math.PI/2,ee.scale.set(1.05,1.38,1),ee.position.set(0,.402,.33),t.add(ee);for(let B of[1,-1]){let k=new Z(new Vt(.0036,.31,4,8),e.ambientLed);k.rotation.x=-.34,k.rotation.z=B*.08,k.position.set(B*.132,.6,.506),t.add(k)}let K=new Z(new At(1.12,.005,.006),e.ambientLed);K.position.set(0,.684,.574),t.add(K);for(let B of[.28,.39]){let k=new Z(new Si(.031,.0028,6,22),e.ambientLed);k.position.set(B,.805,.57),t.add(k)}return{headlinerMesh:_,steeringWheel:A}}function h_(s,e){let t=new wt,n=ii,i=.238,r=s?1:-1,o=[new be(n*.72,-i*.43),new be(n*.85,-i*.49),new be(n*.94,-i*.46),new be(n*.99,-i*.34),new be(n,-i*.18),new be(n,i*.18),new be(n*.99,i*.34),new be(n*.94,i*.46),new be(n*.85,i*.49),new be(n*.72,i*.43),new be(n*.72,-i*.43)],a=new Bo(o,64);a.rotateZ(Math.PI/2);let l=new Z(a,e.tire);l.castShadow=!0,l.receiveShadow=!0,t.add(l);let c=new Xt(n*.72,n*.72,i*.82,48,1,!0);c.rotateZ(Math.PI/2),t.add(new Z(c,e.darkAlloy));let u=new Si(n*.715,.015,16,56);u.rotateY(Math.PI/2);let d=new Z(u,e.silverAlloy);d.position.x=r*(i*.425),t.add(d);let h=new Xt(.056,.068,.044,32);h.rotateZ(Math.PI/2);let f=new Z(h,e.silverAlloy);f.position.x=r*(i*.36),t.add(f);let g=new Si(.028,.004,10,24);g.rotateY(Math.PI/2);let x=new Z(g,e.darkAlloy);x.position.x=r*(i*.39),t.add(x);let p=new fi;p.moveTo(-.012,.042),p.lineTo(.012,.042),p.lineTo(.018,n*.705),p.lineTo(-.018,n*.705),p.closePath();let m=new ss(p,{depth:.018,bevelEnabled:!0,bevelThickness:.006,bevelSize:.004,bevelSegments:3});m.rotateY(Math.PI/2),m.translate(-.009,0,0);for(let P=0;P<10;P++){let R=P/10*Math.PI*2,A=new wt;A.position.x=r*(i*.38),A.rotation.x=R;let H=new Z(m,e.silverAlloy);H.rotation.z=-r*.08,A.add(H),t.add(A)}let E=new Xt(.185,.185,.016,36);E.rotateZ(Math.PI/2);let y=new Z(E,e.brakeDisc);y.position.x=r*(i*.14),t.add(y);let _=new Xt(.195,.195,.014,32);_.rotateZ(Math.PI/2);let T=new Z(_,e.darkAlloy);T.position.x=r*(i*.03),t.add(T);let S=new Xt(.072,.078,.16,20);S.rotateZ(Math.PI/2);let v=new Z(S,e.darkAlloy);v.position.x=-r*.065,t.add(v);let M=new Z(new Vt(.028,.062,6,12),e.caliper);return M.position.set(r*(i*.16),.04,-.14),t.add(M),t}function d_(s){let e=new fi,t=64,n=o=>{let a=qr(o)*.68,l=0;for(let c of[Un,Mn]){let u=Math.abs(o-c),d=si+.04;if(u<d){let h=j.smoothstep(d-u,0,.09);l=Math.max(l,h)}}return j.lerp(a,Math.min(a,.565),l)};for(let o=0;o<=t;o++){let a=j.lerp(-2.27,2.15,o/t),l=n(a);o===0?e.moveTo(l,a):e.lineTo(l,a)}for(let o=t;o>=0;o--){let a=j.lerp(-2.27,2.15,o/t),l=-n(a);e.lineTo(l,a)}e.closePath();let i=new Go(e);i.rotateX(Math.PI/2);let r=new Z(i,s);return r.position.y=.175,r}function f_(s,e,t,n,i=48){let r=e.map(([c,u,d])=>{let h=Ot(s,c,u),f=new C(h.x*1.15,u>.72?.55:.05,Math.abs(c)>1.85?Math.sign(c)*.85:0).normalize();return h.addScaledVector(f,d)}),o=new fn(r),a=new tn(o,i,t,12,!1),l=new Z(a,n);return l.castShadow=!0,l}function Qf(s=8,e="MAXIMUS",t="#0d1016"){let n=new wt,i=new wt;n.add(i);let r=nh(s,t),o=kf(s,t),a=Gf(!1,s),l=Gf(!0,s),c=zf(!1,s),u=zf(!0,s),d=jE(s),h=QE(s),f=e_(s),g=t_(s),x=n_(s),p=Zf(s,!1),m=Zf(s,!0),E=i_(s),y=new nn({color:16777215,map:r.colorMap,roughnessMap:r.roughnessMap,metalnessMap:r.metalnessMap,alphaMap:r.opaqueAlphaMap,alphaTest:.5,roughness:1,metalness:1,clearcoat:.92,clearcoatRoughness:.095,envMapIntensity:.92,side:pt}),_=y.clone(),T=new nn({color:725532,alphaMap:r.glassAlphaMap,transparent:!0,opacity:.33,depthWrite:!1,roughness:.05,metalness:.08,clearcoat:.85,clearcoatRoughness:.05,envMapIntensity:1.15,side:pt}),S=new nn({color:16777215,map:o.colorMap,roughnessMap:o.roughnessMap,metalnessMap:o.metalnessMap,alphaMap:o.opaqueAlphaMap,alphaTest:.5,roughness:1,metalness:1,clearcoat:.92,clearcoatRoughness:.095,envMapIntensity:.92,side:pt}),v=new nn({color:725532,alphaMap:o.glassAlphaMap,transparent:!0,opacity:.36,depthWrite:!1,roughness:.05,metalness:.08,clearcoat:.85,clearcoatRoughness:.05,envMapIntensity:1.15,side:pt}),M=()=>new nn({color:16777215,map:a,emissive:new Ne(0),emissiveIntensity:1,roughness:.045,metalness:.14,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:2.1}),P=M(),R=M(),A=oh(P,c),H=oh(R,c),O=new nn({color:16777215,map:l,emissive:new Ne(0),emissiveIntensity:1,roughness:.045,metalness:.14,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:2.1}),L=oh(O,u),F=()=>new nn({color:16777215,map:d,emissive:new Ne(0),emissiveIntensity:1,roughness:.045,metalness:.34,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.25}),Y=F(),G=F(),se=qf(Y,h),J=qf(G,h),W=new Gt({color:16777215,map:f,roughness:.56,metalness:.24,side:pt}),ne=new Gt({color:16777215,map:g,roughness:.66,metalness:.16,side:pt}),me=new nn({color:16777215,map:x,roughness:.08,metalness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:2,side:pt}),he=new Gt({color:1448224,metalness:.08,roughness:.84,side:pt}),X=new nn({color:new Ne(t),metalness:.44,roughness:.2,clearcoat:.92,clearcoatRoughness:.095,envMapIntensity:.92}),re=new nn({color:15660284,metalness:.95,roughness:.055,clearcoat:.85,clearcoatRoughness:.04,envMapIntensity:1.85}),_e=new nn({color:16317439,emissive:new Ne(4938868),emissiveIntensity:.36,metalness:.95,roughness:.032,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:2.65}),Me=new nn({color:12766424,metalness:.85,roughness:.25,clearcoat:.4,clearcoatRoughness:.16,envMapIntensity:1.2}),xe=new Gt({color:1777705,metalness:.65,roughness:.36}),ze=new Gt({color:790035,metalness:.14,roughness:.78}),ht=new Gt({color:460811,metalness:.04,roughness:.95,side:pt}),Ee=new Gt({color:13686239,map:E,metalness:.02,roughness:.93,side:pt}),Ie=new Gt({color:14870255,map:E,metalness:.02,roughness:.95,side:pt}),Ue=new nn({color:16777215,map:p.colorMap,bumpMap:p.bumpMap,bumpScale:.0085,metalness:.04,roughness:.44,clearcoat:.18,clearcoatRoughness:.45,envMapIntensity:.82}),ee=new nn({color:16777215,map:m.colorMap,bumpMap:m.bumpMap,bumpScale:.016,metalness:0,roughness:.94,clearcoat:0,sheen:.48,sheenRoughness:.78,sheenColor:new Ne(7174026),envMapIntensity:.48}),K=new Gt({color:7765128,map:E,metalness:.01,roughness:.97}),B=new nn({color:1312004,emissive:16722708,emissiveIntensity:.9,roughness:.1,clearcoat:1}),k=new an({color:new Ne(16722708),transparent:!0,opacity:.94}),te=document.createElement("canvas");te.width=128,te.height=128;let ge=te.getContext("2d"),pe=ge.createRadialGradient(64,52,4,64,64,60);pe.addColorStop(0,"rgba(255, 46, 20, 0.88)"),pe.addColorStop(.38,"rgba(225, 32, 12, 0.42)"),pe.addColorStop(.75,"rgba(130, 14, 4, 0.12)"),pe.addColorStop(1,"rgba(0, 0, 0, 0)"),ge.fillStyle=pe,ge.fillRect(0,0,128,128);let De=new en(te);De.colorSpace=Ut,De.needsUpdate=!0;let Be=new an({map:De,transparent:!0,opacity:.68,depthWrite:!1,blending:Ln,side:pt}),Ve=new Gt({color:2501429,metalness:.64,roughness:.42}),D=new Gt({color:1119e3,metalness:.04,roughness:.86}),tt=new Gt({color:10134448,metalness:.84,roughness:.34}),Ze=new Gt({color:7370885,metalness:.65,roughness:.38}),dt=new nn({color:13374498,metalness:.22,roughness:.1,clearcoat:1,clearcoatRoughness:.04}),ye=eh(e,s),Tt=new Gt({map:ye,metalness:.2,roughness:.34,side:pt}),$e=[y,_,T,S,v,P,R,O,Y,G,W,ne,me,he,X,re,_e,Me,xe,ze,ht,Ee,Ie,Ue,ee,K,B,Ve,D,tt,Ze,dt,Tt],Qe=new Set,I=(ie,ue,Fe)=>{for(let qe=0;qe<=Fe;qe++)Qe.add(Number((ie+(ue-ie)*qe/Fe).toFixed(4)))};for(let ie=0;ie<=30;ie++){let ue=ie/30*(Math.PI*.5);Qe.add(Number((tr+(Nn-tr)*Math.sin(ue)).toFixed(4))),Qe.add(Number((nr-(nr-Yt)*Math.sin(ue)).toFixed(4)))}for(let ie of[Mn,Un])for(let ue=0;ue<=40;ue++){let Fe=ue/40*Math.PI,qe=ie-Math.cos(Fe)*si;Qe.add(Number(qe.toFixed(4)))}I(ls,Vi,20),I(Vi,zi,4),I(zi,as,20),I(as,Un-si,6);for(let ie of[Yt,jt,Yn,Mn-si,la,Mn+si,ls,Vi,zi,ca,as,Un-si,Xr,Un+si,uc,Nn])Qe.add(Number(ie.toFixed(4)));let w=Array.from(Qe).filter(ie=>ie>=Yt&&ie<=Nn).sort((ie,ue)=>ie-ue),Q=new Set,ve=(ie,ue,Fe)=>{for(let qe=0;qe<=Fe;qe++)Q.add(Number((ie+(ue-ie)*qe/Fe).toFixed(4)))};ve(0,lr,4),ve(lr,Xi,16),ve(Xi,ua,16),ve(ua,mc,6),ve(mc,Ai,2),ve(Ai,cr,10),ve(cr,ar,5),ve(ar,1,10);let ce=Array.from(Q).sort((ie,ue)=>ie-ue),{group:we,roofCrownMesh:He}=o_(w,ce,y,_,T);i.add(we);let le=[];for(let ie=0;ie<=12;ie++){let ue=j.lerp(la,ca,ie/12);le.push(Ot(1,ue,ar))}for(let ie=1;ie<=10;ie++){let ue=j.lerp(1,-1,ie/10),Fe=ue>=0?1:-1,qe=j.lerp(1,ar,Math.abs(ue));le.push(Ot(Fe,ca,qe))}for(let ie=1;ie<=12;ie++){let ue=j.lerp(ca,la,ie/12);le.push(Ot(-1,ue,ar))}for(let ie=1;ie<10;ie++){let ue=j.lerp(-1,1,ie/10),Fe=ue>=0?1:-1,qe=j.lerp(1,ar,Math.abs(ue));le.push(Ot(Fe,la,qe))}let oe=new an({color:9741240,transparent:!0,opacity:0,depthWrite:!1});$e.push(oe);let Pe=new Z(new tn(new fn(le,!0),84,.0055,8,!0),oe);Pe.visible=!1,Pe.renderOrder=6,i.add(Pe),i.add(Wf(1,P)),i.add(Wf(-1,R)),i.add(Yf(1,Y)),i.add(Yf(-1,G));for(let ie of[1,-1])for(let ue of[Un,Mn]){let Fe=[];for(let Mt=0;Mt<=36;Mt++){let bt=Mt/36*Math.PI,St=ue-Math.cos(bt)*(si-.002),$t=hc(St),Jt=Ot(ie,St,$t);Jt.x+=ie*.004,Fe.push(Jt)}let qe=new fn(Fe),it=new Z(new tn(qe,48,.013,12,!1),X);it.castShadow=!0,i.add(it),i.add(r_(ie,ue,ht));let at=[new C(ie*.71,ii+.02,ue),new C(ie*.67,ii+.28,ue)];i.add(new Z(new tn(new fn(at),8,.022,10,!1),Ve));for(let Mt of[-.11,.11]){let bt=[new C(ie*.72,ii-.055,ue),new C(ie*.44,.215,ue+Mt)];i.add(new Z(new tn(new fn(bt),6,.016,8,!1),Ve))}}for(let ie of[Un,Mn]){let ue=new Xt(.032,.032,1.54,16);ue.rotateZ(Math.PI/2);let Fe=new Z(ue,Ve);Fe.position.set(0,ii,ie),i.add(Fe);let qe=new Z(new At(.76,.09,.22),ze);qe.position.set(0,.245,ie),i.add(qe)}i.add(d_(ht)),i.add(s_(he));let N=(ie,ue,Fe)=>{let it=1.82,at=Nn;for(let Jt=0;Jt<12;Jt++){let Lt=.5*(it+at);Rs(Lt)>=Fe?it=Lt:at=Lt}let Mt=it,bt=Jt=>{let Lt=0,Nt=1;for(let hn=0;hn<13;hn++){let Fn=.5*(Lt+Nt);Ot(1,Jt,Fn).y<Fe?Lt=Fn:Nt=Fn}return Ot(ie,Jt,.5*(Lt+Nt))},St=1.82,$t=Mt;for(let Jt=0;Jt<13;Jt++){let Lt=.5*(St+$t);Math.abs(bt(Lt).x)>ue?St=Lt:$t=Lt}return bt(.5*(St+$t))},de=(ie,ue,Fe)=>{let it=Yt,at=-1.82;for(let Mt=0;Mt<14;Mt++){let bt=.5*(it+at);Jn(1,bt,Fe).x<ue?it=bt:at=bt}return Jn(ie,.5*(it+at),Fe)},ae=(ie,ue,Fe,qe,it,at)=>{let St=new Float32Array(1023),$t=new Float32Array(341*2);for(let Nt=0;Nt<=30;Nt++){let hn=Nt/30*2-1,Fn=hn>=0?1:-1,Sn=Math.abs(hn),Vn=Fe(Sn),li=qe(Sn);for(let bn=0;bn<=10;bn++){let Li=bn/10,dn=j.lerp(Vn,li,Li),Wn=j.lerp(ie,ue,Li),Hi=Sn*Wn,ci=N(Fn,Hi,dn),Rn=new C(ci.x*.55,.04,1).normalize();ci.addScaledVector(Rn,it);let Bn=Nt*11+bn;St[Bn*3]=ci.x,St[Bn*3+1]=ci.y,St[Bn*3+2]=ci.z,$t[Bn*2]=(hn+1)*.5,$t[Bn*2+1]=Li}}let Jt=[];for(let Nt=0;Nt<30;Nt++)for(let hn=0;hn<10;hn++){let Fn=Nt*11+hn,Sn=(Nt+1)*11+hn,Vn=Nt*11+(hn+1),li=(Nt+1)*11+(hn+1);Jt.push(Fn,Sn,li,Fn,li,Vn)}let Lt=new ot;return Lt.setAttribute("position",new st(St,3)),Lt.setAttribute("uv",new st($t,2)),Lt.setIndex(Jt),Lt.computeVertexNormals(),new Z(Lt,at)};i.add(ae(.305,.405,ie=>.498+ie*ie*.022,ie=>.62+ie*ie*.008,.006,W));let Oe=()=>{let Fe=new Float32Array(891);for(let at=0;at<=32;at++){let Mt=at/32*2-1,bt=Mt>=0?1:-1,St=Math.abs(Mt),$t=.62+St*St*.008,Jt=.568+St*St*.022;for(let Lt=0;Lt<=8;Lt++){let Nt=Lt/8,hn=j.lerp(Jt,$t,Nt),Fn=j.lerp(.382,.412,Nt),Sn=St*Fn,Vn=N(bt,Sn,hn),li=Math.sin(Nt*Math.PI)*.006,bn=new C(Vn.x*.55,.08,1).normalize();Vn.addScaledVector(bn,.011+li);let Li=at*9+Lt;Fe[Li*3]=Vn.x,Fe[Li*3+1]=Vn.y,Fe[Li*3+2]=Vn.z}}let qe=[];for(let at=0;at<32;at++)for(let Mt=0;Mt<8;Mt++){let bt=at*9+Mt,St=(at+1)*9+Mt,$t=at*9+(Mt+1),Jt=(at+1)*9+(Mt+1);qe.push(bt,St,Jt,bt,Jt,$t)}let it=new ot;return it.setAttribute("position",new st(Fe,3)),it.setIndex(qe),it.computeVertexNormals(),new Z(it,re)};i.add(Oe());let Ae=[],Le=(ie,ue,Fe)=>{let qe=N(ie,ue,Fe),it=new C(qe.x*.55,.04,1).normalize();qe.addScaledVector(it,.012),Ae.push(qe)};for(let ie=0;ie<=5;ie++){let ue=ie/5;Le(-1,j.lerp(.405,.305,ue),j.lerp(.618,.52,ue))}for(let ie=-8;ie<=8;ie++){let ue=ie/8,Fe=ue>=0?1:-1,qe=Math.abs(ue);Le(Fe,qe*.305,.498+qe*qe*.022)}for(let ie=1;ie<=5;ie++){let ue=ie/5;Le(1,j.lerp(.305,.405,ue),j.lerp(.52,.618,ue))}i.add(new Z(new tn(new fn(Ae),48,.0065,10,!1),re));let je=.588,_t=N(1,0,je),Te=N(1,0,je+.045),nt=N(1,0,je-.045),vt=new C().subVectors(Te,nt).normalize(),Xe=new C(0,-vt.z,vt.y).normalize(),Dt=new C(1,0,0),un=new C().crossVectors(Xe,Dt).normalize(),oi=new Ft().makeBasis(Dt,un,Xe),cs=Jf(.052,re,ze,.028);cs.quaternion.setFromRotationMatrix(oi),cs.position.copy(_t).addScaledVector(Xe,.024),i.add(cs),i.add(ae(.395,.525,ie=>.214+ie*ie*.024,ie=>.418-ie*ie*.012,.006,ne));let Yi=ie=>{let qe=new Float32Array(495),it=new Float32Array(330);for(let bt=0;bt<=14;bt++){let St=bt/14,$t=j.lerp(.555,.77,St),Jt=j.lerp(.228,.258,Math.pow(St,1.1)),Lt=j.lerp(.292,.362,Math.pow(St,.85));for(let Nt=0;Nt<=10;Nt++){let hn=Nt/10,Fn=j.lerp(Jt,Lt,hn),Sn=N(ie,$t,Fn),Vn=new C(ie*.65,.04,.76).normalize(),li=.006+.005*Math.sin(St*Math.PI)*Math.sin(hn*Math.PI);Sn.addScaledVector(Vn,li);let bn=bt*11+Nt;qe[bn*3]=Sn.x,qe[bn*3+1]=Sn.y,qe[bn*3+2]=Sn.z,it[bn*2]=St,it[bn*2+1]=hn}}let at=[];for(let bt=0;bt<14;bt++)for(let St=0;St<10;St++){let $t=bt*11+St,Jt=(bt+1)*11+St,Lt=bt*11+(St+1),Nt=(bt+1)*11+(St+1);ie===1?at.push($t,Jt,Nt,$t,Nt,Lt):at.push($t,Nt,Jt,$t,Lt,Nt)}let Mt=new ot;return Mt.setAttribute("position",new st(qe,3)),Mt.setAttribute("uv",new st(it,2)),Mt.setIndex(at),Mt.computeVertexNormals(),new Z(Mt,me)};i.add(Yi(1)),i.add(Yi(-1));let Ls=[];for(let ie=-14;ie<=14;ie++){let ue=ie/14,Fe=ue>=0?1:-1,qe=j.lerp(Nn,1.84,Math.pow(Math.abs(ue),1.65)),it=Ot(Fe,qe,.015);it.y-=.008,Ls.push(it)}i.add(new Z(new tn(new fn(Ls),44,.014,8,!1),he));let Ci=.368,us=N(1,0,Ci),$n=N(1,.255,Ci),Hs=j.clamp(us.z-$n.z,.014,.044),Ds=Kf(.506,.104,Hs,ze,Tt,.04);Ds.position.set(0,Ci,us.z+.015),i.add(Ds);let Ns=[];for(let ie=-16;ie<=16;ie++){let ue=ie/16,Fe=ue>=0?1:-1,qe=Math.abs(ue)*.745,it=de(Fe,qe,.422),at=new C(it.x*.45,.02,-1).normalize();it.addScaledVector(at,.009),Ns.push(it)}i.add(new Z(new tn(new fn(Ns),52,.0075,10,!1),re));for(let ie of[1,-1]){let ue=[];for(let Fe=0;Fe<=6;Fe++){let qe=Fe/6,it=j.lerp(.555,.765,qe),at=j.lerp(.448,.458,qe),Mt=de(ie,it,at),bt=new C(Mt.x*.55,.02,-1).normalize();Mt.addScaledVector(bt,.009),ue.push(Mt)}i.add(new Z(new tn(new fn(ue),18,.0095,8,!1),dt))}let Pi=new Xt(.036,.038,.14,24,1,!0);Pi.rotateX(Math.PI/2);let Zi=new Z(Pi,re);Zi.scale.set(1.42,.8,1),Zi.position.set(.51,.212,-2.23),i.add(Zi);for(let ie of[1,-1]){let ue=[];for(let Fe=0;Fe<=22;Fe++){let qe=j.lerp(-1.86,.22,Fe/22);ue.push([qe,.848,.009])}i.add(f_(ie,ue,.011,Me,44))}let vi=new fi;vi.moveTo(0,0),vi.lineTo(.12,0),vi.quadraticCurveTo(.046,.055,0,.058),vi.closePath();let xi=new ss(vi,{depth:.015,bevelEnabled:!0,bevelThickness:.005,bevelSize:.005,bevelSegments:2});xi.rotateY(-Math.PI/2);let Us=new Z(xi,X);Us.position.set(.0075,Rs(-1.6)-.008,-1.6),i.add(Us);let Os=(ie,ue)=>{let Fe=ie>=0?1:-1,qe=Math.abs(ie),it=.76,at=1;for(let bt=0;bt<14;bt++){let St=.5*(it+at);Ot(1,ue,St).x>qe?it=St:at=St}let Mt=Ot(Fe,ue,.5*(it+at));return Mt.y+=.008,Mt.z+=.006,Mt},Fs=[{xStart:.62,xEnd:-.1,zStart:1.032,zEnd:.962},{xStart:-.62,xEnd:.06,zStart:1.044,zEnd:.996}];for(let ie of Fs){let ue=[];for(let qe=0;qe<=14;qe++){let it=qe/14,at=j.lerp(ie.xStart,ie.xEnd,it),Mt=j.lerp(ie.zStart,ie.zEnd,Math.pow(it,.92));ue.push(Os(at,Mt))}i.add(new Z(new tn(new fn(ue),24,.0065,8,!1),ze));let Fe=new Z(new Xt(.012,.014,.018,12),ze);Fe.position.copy(ue[0]),Fe.position.y-=.004,i.add(Fe)}let V=u_(i,{dashDark:Ee,headliner:Ie,leatherDark:Ue,seatInsert:ee,carpet:K,brushedSilver:Me,chrome:re,screenMat:B,ambientLed:k,footwellWash:Be}),Ce=new fi;Ce.moveTo(-.34,-.25),Ce.quadraticCurveTo(0,-.31,.34,-.25),Ce.quadraticCurveTo(.39,0,.31,.27),Ce.quadraticCurveTo(0,.31,-.31,.27),Ce.quadraticCurveTo(-.39,0,-.34,-.25);let Se=new ss(Ce,{depth:.16,bevelEnabled:!0,bevelThickness:.036,bevelSize:.032,bevelSegments:4});Se.rotateX(Math.PI/2);let et=new Z(Se,Ve);et.position.set(0,.63,1.54),i.add(et);let b=new Z(new Vt(.011,.34,4,8),Me);b.rotation.z=Math.PI/2,b.position.set(0,.665,1.54),i.add(b);for(let ie=0;ie<4;ie++){let ue=new Z(new Xt(.024,.024,.25,12),ze);ue.rotation.x=Math.PI/2,ue.position.set(-.18+ie*.12,.61,1.82),i.add(ue)}let U=new Z(new Ys(.078,18,14),Ee);U.position.set(-.41,.58,1.3),i.add(U);let $={tire:D,silverAlloy:Me,darkAlloy:xe,brakeDisc:tt,caliper:Ze},z=[[.808,Un,!0,!0],[-.808,Un,!1,!0],[.808,Mn,!0,!1],[-.808,Mn,!1,!1]],q=[],fe=[];for(let[ie,ue,Fe,qe]of z){let it=h_(Fe,$);if(qe){let at=new wt;at.position.set(ie,ii,ue),at.add(it),i.add(at),fe.push(at)}else it.position.set(ie,ii,ue),i.add(it);q.push(it)}let ke=Rs(Yn),Re=Ot(1,Yt,Xi).y,We=Re+.961*Math.max(.1,ke-Re),Je=Yt,rt=Yn;for(let ie=0;ie<18;ie++){let ue=.5*(Je+rt);Ot(1,ue,1).y<We?Je=ue:rt=ue}let gt=.5*(Je+rt),Ke=Ot(1,gt,1),xt=Ot(1,Math.min(Yn,gt+.025),1),zt=Math.atan2(xt.y-Ke.y,xt.z-Ke.z),yt=new an({color:16720404,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),ft=new Z(new At(.3,.013,.012),yt);ft.position.set(0,Ke.y-ke+.002,Ke.z-Yn-.007),ft.rotation.x=Math.PI*.5-zt,ft.visible=!1;let Bt=(ie,ue,Fe,qe,it,at,Mt,bt,St)=>{let Lt=[];for(let dn=0;dn<=12;dn++){let Wn=dn/12,Hi=j.lerp(ue,Fe,Wn),ci=qe(Wn),Rn=it(Wn),Bn=[];for(let io=0;io<=6;io++){let Sc=io/6;Bn.push(Jn(ie,Hi,j.lerp(ci,Rn,Sc)))}Lt.push(Bn)}let Nt=new Float32Array(273),hn=new C,Fn=new C,Sn=new C,Vn=new C;for(let dn=0;dn<=12;dn++){let Wn=dn/12,Hi=Math.max(0,dn-1),ci=Math.min(12,dn+1);for(let Rn=0;Rn<=6;Rn++){let Bn=Rn/6,io=Math.max(0,Rn-1),Sc=Math.min(6,Rn+1);hn.subVectors(Lt[ci][Rn],Lt[Hi][Rn]),Fn.subVectors(Lt[dn][Sc],Lt[dn][io]),Sn.crossVectors(hn,Fn).normalize();let Sh=Lt[dn][Rn];Vn.set(ie*Math.max(.25,Math.abs(Sh.x)),.08,0),Sn.dot(Vn)<0&&Sn.negate();let vp=Math.sin(Wn*Math.PI)*Math.sin(Bn*Math.PI),xp=at+Mt*Math.pow(Math.max(0,vp),.55),bc=Sh.clone().addScaledVector(Sn,xp),Tc=dn*7+Rn;Nt[Tc*3]=bc.x,Nt[Tc*3+1]=bc.y,Nt[Tc*3+2]=bc.z}}let li=[];for(let dn=0;dn<12;dn++)for(let Wn=0;Wn<6;Wn++){let Hi=dn*7+Wn,ci=(dn+1)*7+Wn,Rn=dn*7+(Wn+1),Bn=(dn+1)*7+(Wn+1);ie===1?li.push(Hi,ci,Bn,Hi,Bn,Rn):li.push(Hi,Bn,ci,Hi,Rn,Bn)}let bn=new ot;bn.setAttribute("position",new st(Nt,3)),bn.setIndex(li),bn.computeVertexNormals();let Li=new Z(bn,bt);return Li.renderOrder=St,Li},Ge=()=>new nn({color:2501686,emissive:new Ne(16741376),emissiveIntensity:0,roughness:.07,metalness:.18,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.9,side:pt}),ln=Ge(),Pt=Ge();for(let ie of[1,-1]){let ue=Bt(ie,1.015,.892,qe=>.716+.004*Math.sin(qe*Math.PI),qe=>.744-.003*Math.sin(qe*Math.PI),.0035,.004,re,2);i.add(ue);let Fe=Bt(ie,1.006,.9,()=>.72,()=>.74,.0065,.0045,ie===1?ln:Pt,3);i.add(Fe)}let On=document.createElement("canvas");On.width=512,On.height=512;let Zt=On.getContext("2d");Zt.clearRect(0,0,512,512),Zt.save();for(let ie=0;ie<64;ie++){let ue=ie/63,Fe=(1-ue)*512,qe=36+Math.pow(ue,.85)*198,it=Math.pow(1-ue,1.55)*Math.min(1,ue*7.5),at=Zt.createLinearGradient(256-qe,Fe,256+qe,Fe),Mt=.42*it,bt=.16*it;at.addColorStop(0,"rgba(185, 215, 255, 0)"),at.addColorStop(.24,`rgba(210, 232, 255, ${bt.toFixed(4)})`),at.addColorStop(.5,`rgba(244, 250, 255, ${Mt.toFixed(4)})`),at.addColorStop(.76,`rgba(210, 232, 255, ${bt.toFixed(4)})`),at.addColorStop(1,"rgba(185, 215, 255, 0)"),Zt.fillStyle=at,Zt.fillRect(256-qe,Fe-5,qe*2,10)}Zt.restore();let Ii=new en(On);Ii.colorSpace=Ut,Ii.anisotropy=Math.max(1,s),Ii.needsUpdate=!0;let jn=new an({map:Ii,transparent:!0,opacity:.24,depthWrite:!1,blending:Ln,side:pt}),ai=new wt;for(let ie of[1,-1]){let ue=new Z(new yn(2.65,7.6),jn);ue.rotation.x=-Math.PI/2,ue.position.set(ie*.62,.018,5.95),ue.renderOrder=1,ai.add(ue)}i.add(ai);let It=document.createElement("canvas");It.width=512,It.height=512;let sn=It.getContext("2d");sn.clearRect(0,0,512,512),sn.globalCompositeOperation="lighter";for(let ie of[168,344]){let ue=sn.createRadialGradient(ie,88,12,ie,175,195);ue.addColorStop(0,"rgba(255, 42, 18, 0.72)"),ue.addColorStop(.32,"rgba(220, 22, 10, 0.30)"),ue.addColorStop(.7,"rgba(140, 10, 4, 0.07)"),ue.addColorStop(1,"rgba(0, 0, 0, 0)"),sn.fillStyle=ue,sn.fillRect(0,0,512,512)}sn.globalCompositeOperation="source-over";let Tn=new en(It);Tn.colorSpace=Ut,Tn.needsUpdate=!0;let Wt=new an({map:Tn,transparent:!0,opacity:.22,depthWrite:!1,blending:Ln,side:pt}),rn=new Z(new yn(3.4,3.8),Wt);rn.rotation.x=-Math.PI/2,rn.position.set(0,.019,-3.72),rn.renderOrder=1,i.add(rn),$e.push(yt,ln,Pt,jn,Wt,k,Be);let Kt=Pf[0],hr=Df(i,Kt.primaryHex,Kt.secondaryHex,s),_c=Bf(i,Kt.primaryHex,Kt.secondaryHex),fa={body:y,glass:T,paint:X,chrome:re,brushedSilver:Me,trim:ze,interior:Ee,seatAccent:Ue,ambientLed:k},mh=pc("linksvoor",1,zi,as,!0,fa,Kt.primaryHex,Kt.secondaryHex),gh=pc("rechtsvoor",-1,zi,as,!0,fa,Kt.primaryHex,Kt.secondaryHex),vh=pc("linksachter",1,ls,Vi,!1,fa,Kt.primaryHex,Kt.secondaryHex),xh=pc("rechtsachter",-1,ls,Vi,!1,fa,Kt.primaryHex,Kt.secondaryHex),Eh=l_(X,Ee,Kt.primaryHex,Kt.secondaryHex),yc=c_({tailgateOuter:S,tailgateGlass:v,innerTaillight:O,chrome:_e,trim:ze,plateFace:Tt,interior:Ee},Kt.primaryHex,Kt.secondaryHex);yc.pivot.add(ft),i.add(mh.pivot,gh.pivot,vh.pivot,xh.pivot,Eh.pivot,yc.pivot);let _h=If(),yh=new an({map:_h,transparent:!0,opacity:.88,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),no=new Z(new yn(3.35,5.85),yh);no.rotation.x=-Math.PI/2,no.position.y=.01,no.renderOrder=1,i.add(no);let Mc={achterbak:yc,motorkap:Eh,linksvoor:mh,rechtsvoor:gh,linksachter:vh,rechtsachter:xh},Mh=-1;return{root:n,turntable:i,parts:Mc,seatbelts:hr,signals:_c,contactShadow:no,setCabinReveal(ie){let ue=j.clamp(ie,0,1);if(!(Math.abs(ue-Mh)<.001)){if(Mh=ue,ue<=.01)_.transparent=!1,_.opacity=1,_.depthWrite=!0,He.visible=!0,He.castShadow=!0,Ie.transparent=!1,Ie.opacity=1,Ie.depthWrite=!0,V.headlinerMesh.visible=!0,Pe.visible=!1,oe.opacity=0;else{let Fe=j.lerp(1,.04,Math.pow(ue,.7));_.transparent=!0,_.opacity=Fe,_.depthWrite=!1,He.visible=Fe>.055,He.castShadow=!1;let qe=Math.max(0,1-ue*1.45);Ie.transparent=!0,Ie.opacity=qe,Ie.depthWrite=!1,V.headlinerMesh.visible=qe>.02,Pe.visible=!0,oe.opacity=ue*.42}T.opacity=j.lerp(.33,.11,ue)}},setVehicleLights(ie){let ue=j.clamp(ie.headlights,0,1.5),Fe=j.clamp(ie.taillights,0,1),qe=j.clamp(ie.brakeLights,0,1),it=j.clamp(ie.interiorLeds??.85,0,1),at=j.clamp(ie.turnLeft,0,1),Mt=j.clamp(ie.turnRight,0,1),bt=j.clamp(ue/.32,0,1),St=j.clamp((ue-.34)/.5,0,1.15),$t=j.clamp((ue-.92)/.48,0,1.15);se.uDrl.value=bt,se.uLowBeam.value=St,se.uHighBeam.value=$t,se.uTurn.value=at,J.uDrl.value=bt,J.uLowBeam.value=St,J.uHighBeam.value=$t,J.uTurn.value=Mt;let Jt=St*.72+$t*.48+bt*.08;jn.opacity=ue>.04?Math.min(.38,Jt*.32):0;let Lt=.68+St*.34+$t*.42;ai.scale.set(1,1,Lt),ai.visible=jn.opacity>.01,A.uTail.value=Fe,A.uBrake.value=qe,A.uTurn.value=at,H.uTail.value=Fe,H.uBrake.value=qe,H.uTurn.value=Mt,L.uTail.value=Fe,L.uBrake.value=qe,L.uTurn.value=0,ln.emissiveIntensity=at*3.1,Pt.emissiveIntensity=Mt*3.1,ft.visible=qe>.04,yt.opacity=Math.min(.96,qe*.96),Wt.opacity=Math.min(.46,Fe*.12+qe*.36),rn.visible=Wt.opacity>.012,k.opacity=it*.96,k.color.setRGB(.28+it*.72,.04+it*.14,.015+it*.065),Be.opacity=it*.76,B.emissiveIntensity=.12+it*.85},setWheelMotion(ie,ue){for(let Fe=0;Fe<q.length;Fe++)q[Fe].rotation.x=ie;for(let Fe=0;Fe<fe.length;Fe++)fe[Fe].rotation.y=ue;V.steeringWheel.rotation.z=ue*2.2},updateGlowColors(ie,ue){Object.values(Mc).forEach(Fe=>{Fe.glow.setColors(ie,ue)}),hr.setColors(ie,ue),_c.setColors(ie,ue)},updatePlateText(ie){let ue=eh(ie,s);Tt.map=ue,Tt.needsUpdate=!0,ye.dispose(),ye=ue},updateCarColor(ie){X.color.set(ie);let ue=nh(s,ie);for(let qe of[y,_])qe.map=ue.colorMap,qe.roughnessMap=ue.roughnessMap,qe.metalnessMap=ue.metalnessMap,qe.alphaMap=ue.opaqueAlphaMap,qe.needsUpdate=!0;T.alphaMap=ue.glassAlphaMap,T.needsUpdate=!0,r.dispose(),r=ue;let Fe=kf(s,ie);S.map=Fe.colorMap,S.roughnessMap=Fe.roughnessMap,S.metalnessMap=Fe.metalnessMap,S.alphaMap=Fe.opaqueAlphaMap,S.needsUpdate=!0,v.alphaMap=Fe.glassAlphaMap,v.needsUpdate=!0,o.dispose(),o=Fe},materials:{plateFace:Tt},dispose(){n.traverse(ie=>{ie.isMesh&&ie.geometry.dispose()}),$e.forEach(ie=>ie.dispose()),yh.dispose(),_h.dispose(),r.dispose(),o.dispose(),a.dispose(),l.dispose(),c.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose(),g.dispose(),x.dispose(),p.dispose(),m.dispose(),E.dispose(),Ii.dispose(),Tn.dispose(),De.dispose(),ye.dispose(),hr.dispose(),_c.dispose(),Object.values(Mc).forEach(ie=>{ie.glow.dispose()})}}}var p_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,m_=`
  uniform float uVisibility;
  uniform float uEnergy;
  uniform float uPulseRing;
  uniform float uMusicBeat;
  uniform float uMusicEnergy;
  uniform float uTime;
  uniform vec3 uAccent;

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
    float arrowTotal = (mainCore * 1.15 + mainGlow * 0.62 + subCore * 0.62 + subGlow * 0.38 + stemMask) * uEnergy * breath;
    float intensity = (emberCore + emberOuter + arrowTotal + pulseWave) * edgeFade;

    vec3 hotCoreCol = mix(uAccent, vec3(1.0, 0.62, 0.44), clamp(mainCore * 0.42 + pulseWave * 0.35, 0.0, 0.50));
    vec3 outCol = hotCoreCol * (1.12 + 0.36 * uEnergy + 0.25 * uMusicBeat * uMusicEnergy);
    float outAlpha = clamp(intensity * uVisibility, 0.0, 0.96);

    gl_FragColor = vec4(outCol, outAlpha);
  }
`,g_=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,v_=`
  uniform float uRoadVis;
  uniform float uParkingVis;
  uniform float uScroll;
  uniform float uTime;
  uniform float uStopVis;
  uniform float uStopGreen;
  uniform float uEmergency;
  uniform float uEmergencyPhase;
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
    if (uMusicEnergy > 0.01) {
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
`;function x_(s){let e=new wt;e.name="AstraTurningTrajectory",e.visible=!1;let t=Un-Mn,n=.855,i=36,r=4.65,o=(S,v,M,P)=>{let R=(S+1)*2,A=new Float32Array(R*3),H=v?new Float32Array(R*3):null,O=[];for(let se=0;se<S;se++){let J=se*2,W=J+1,ne=J+2,me=J+3;O.push(J,ne,me,J,me,W)}let L=new ot,F=new st(A,3);if(F.setUsage(na),L.setAttribute("position",F),H){let se=new st(H,3);L.setAttribute("color",se)}L.setIndex(O);let Y=new an({color:v?16777215:s.clone(),vertexColors:v,transparent:!0,opacity:M,depthWrite:!1,blending:Ln,side:pt}),G=new Z(L,Y);return G.frustumCulled=!1,G.renderOrder=P,e.add(G),{geo:L,mat:Y,mesh:G,posAttr:F,positions:A,colors:H}},a=o(i,!0,.92,6),l=o(i,!0,.92,6),c=o(i,!0,.18,5),u=o(10,!1,.92,7),d=o(10,!1,.86,7),h=o(10,!1,.78,7),f=s.clone(),g=new Ne("#FF8C00"),x=new Ne("#10E868"),p=new Ne,m=()=>{for(let S of[a,l,c]){let v=S.colors;for(let M=0;M<=i;M++){let P=M/i;P<.3?p.copy(f).lerp(g,j.smoothstep(P,.16,.3)):P<.62?p.copy(g).lerp(x,j.smoothstep(P,.45,.62)):p.copy(x);let R=1-j.smoothstep(P,.78,1),A=S===c?R*.75:R,H=M*2*3,O=(M*2+1)*3;v[H]=p.r*A,v[H+1]=p.g*A,v[H+2]=p.b*A,v[O]=p.r*A,v[O+1]=p.g*A,v[O+2]=p.b*A}S.geo.getAttribute("color").needsUpdate=!0}u.mat.color.copy(f),d.mat.color.copy(g),h.mat.color.copy(x)};m();let E=(S,v,M,P,R)=>{let A=M===-1?Yt-.1:Nn+.1,H=Mn;if(Math.abs(P)<.0025){R.x=v,R.z=A+M*S;return}let O=1/P,L=M*(S/O),F=A-H,Y=v-O,G=Math.cos(L),se=Math.sin(L);R.x=O+Y*G+F*se,R.z=H-Y*se+F*G},y={x:0,z:0},_={x:0,z:0},T=(S,v,M,P,R)=>{for(let O=0;O<=10;O++){let L=O/10,F=j.lerp(-n,n,L);E(v-R,F,M,P,y),E(v+R,F,M,P,_);let Y=O*2*3,G=(O*2+1)*3;S.positions[Y]=y.x,S.positions[Y+1]=.044,S.positions[Y+2]=y.z,S.positions[G]=_.x,S.positions[G+1]=.044,S.positions[G+2]=_.z}S.posAttr.needsUpdate=!0};return{group:e,setAccentColor(S){f.copy(S),m()},update(S,v,M){if(e.visible=S>.01,!e.visible)return;let P=j.clamp(M,-.58,.58),R=Math.tan(P)/t,A=.046,H=.042,O=.036;for(let L=0;L<=i;L++){let F=L/i*r,Y=L*2*3,G=(L*2+1)*3;E(F,n-A,v,R,y),E(F,n+A,v,R,_),a.positions[Y]=y.x,a.positions[Y+1]=H,a.positions[Y+2]=y.z,a.positions[G]=_.x,a.positions[G+1]=H,a.positions[G+2]=_.z,E(F,-n-A,v,R,y),E(F,-n+A,v,R,_),l.positions[Y]=y.x,l.positions[Y+1]=H,l.positions[Y+2]=y.z,l.positions[G]=_.x,l.positions[G+1]=H,l.positions[G+2]=_.z,E(F,-n+.04,v,R,y),E(F,n-.04,v,R,_),c.positions[Y]=y.x,c.positions[Y+1]=O,c.positions[Y+2]=y.z,c.positions[G]=_.x,c.positions[G+1]=O,c.positions[G+2]=_.z}a.posAttr.needsUpdate=!0,l.posAttr.needsUpdate=!0,c.posAttr.needsUpdate=!0,T(u,.85,v,R,.032),T(d,1.95,v,R,.028),T(h,3.25,v,R,.025),a.mat.opacity=.92*S,l.mat.opacity=.92*S,c.mat.opacity=.16*S,u.mat.opacity=.9*S,d.mat.opacity=.82*S,h.mat.opacity=.72*S},dispose(){for(let S of[a,l,c,u,d,h])S.geo.dispose(),S.mat.dispose()}}}function ep(s,e="#FF2B14"){let t=new wt;t.name="AstraHeadunitStage",s.add(t);let n=new Ne(e),i=new yn(7.8,7.8),r=new qt({uniforms:{uVisibility:{value:1},uEnergy:{value:1},uPulseRing:{value:0},uMusicBeat:{value:0},uMusicEnergy:{value:0},uTime:{value:0},uAccent:{value:n.clone()}},vertexShader:p_,fragmentShader:m_,transparent:!0,depthWrite:!1,blending:Ln,side:pt}),o=new Z(i,r);o.rotation.x=-Math.PI/2,o.position.set(0,.012,.45),o.renderOrder=2,t.add(o);let a=new yn(46,290,1,1),l=new qt({uniforms:{uRoadVis:{value:0},uParkingVis:{value:0},uScroll:{value:0},uTime:{value:0},uStopVis:{value:0},uStopGreen:{value:0},uEmergency:{value:0},uEmergencyPhase:{value:0},uCarX:{value:0},uMusicEnergy:{value:0},uMusicBeat:{value:0},uMusicPhase:{value:0},uAccent:{value:n.clone()}},vertexShader:g_,fragmentShader:v_,transparent:!0,depthWrite:!1,blending:In,side:pt}),c=new Z(a,l);c.rotation.x=-Math.PI/2,c.position.set(0,.004,88),c.renderOrder=0,t.add(c);let u=24,d=u*2,h=8.5,f=u*h,g=new At(.11,3.6,.11),x=new Gt({color:723984,roughness:.52,metalness:.58,transparent:!0,opacity:0}),p=new Dr(g,x,d);p.frustumCulled=!1,t.add(p);let m=new At(.32,.068,.18),E=new an({color:16777215,transparent:!0,opacity:0}),y=new Dr(m,E,d);y.frustumCulled=!1;for(let W=0;W<d;W++)y.setColorAt(W,n);y.instanceColor&&(y.instanceColor.needsUpdate=!0),t.add(y);let _=new wt;_.position.set(0,0,8.8),_.visible=!1,t.add(_);let T=new Gt({color:855828,roughness:.45,metalness:.72,transparent:!0,opacity:0}),S=new At(.16,4.5,.16),v=new At(11.4,.16,.22),M=new Z(S,T);M.position.set(5.6,2.25,0);let P=new Z(S,T);P.position.set(-5.6,2.25,0);let R=new Z(v,T);R.position.set(0,4.45,0),_.add(M,P,R);let A=new an({color:n.clone(),transparent:!0,opacity:0}),H=new Xt(.14,.14,.08,24),O=new Z(H,A);O.rotation.x=Math.PI/2,O.position.set(0,4.18,-.14),_.add(O);let L=x_(n);t.add(L.group);let F=new _n,Y=new Ne("#FF2B14"),G=new Ne("#10E868"),se=new Ne("#FFFFFF"),J=new Ne;return{group:t,setAccentColor(W){n.set(W||"#FF2B14"),Y.copy(n),r.uniforms.uAccent.value.copy(n),l.uniforms.uAccent.value.copy(n),L.setAccentColor(n)},update(W){o.visible=W.arrowVisibility>.005,o.position.x=W.carLateralX,r.uniforms.uVisibility.value=W.arrowVisibility,r.uniforms.uEnergy.value=W.arrowEnergy,r.uniforms.uPulseRing.value=W.pulseRingProgress,r.uniforms.uMusicBeat.value=W.musicBeat,r.uniforms.uMusicEnergy.value=W.musicEnergy,r.uniforms.uTime.value=W.timeSec;let ne=W.roadVisibility;l.uniforms.uRoadVis.value=ne,l.uniforms.uParkingVis.value=W.parkingVisibility??0,l.uniforms.uScroll.value=W.scrollMeters,l.uniforms.uTime.value=W.timeSec,l.uniforms.uStopVis.value=W.stoplightVisibility,l.uniforms.uStopGreen.value=W.stoplightIsGreen,l.uniforms.uEmergency.value=W.emergencyIntensity,l.uniforms.uEmergencyPhase.value=W.emergencyPhase,l.uniforms.uCarX.value=W.carLateralX,l.uniforms.uMusicEnergy.value=W.musicEnergy,l.uniforms.uMusicBeat.value=W.musicBeat,l.uniforms.uMusicPhase.value=W.musicPhase;let me=ne>.02;if(p.visible=me,y.visible=me,me){x.opacity=ne*.88,E.opacity=Math.min(1,ne*(.85+.15*W.musicEnergy));let X=(W.scrollMeters%h+h)%h,re=0;for(let _e=0;_e<u;_e++){let Me=_e*h-X-22,xe=1-j.smoothstep(Me,74,f-20),ze=Math.max(.01,xe),ht=.5+.5*Math.sin(W.musicPhase*3.8-Me*.11),Ee=j.smoothstep(ht,.12,.9),Ue=1+W.musicEnergy*Ee*(.58+.42*W.musicBeat)*.32;for(let ee of[1,-1]){let K=ee*6.05;F.position.set(K,1.8*ze,Me),F.scale.set(1,ze,1),F.rotation.set(0,0,0),F.updateMatrix(),p.setMatrixAt(re,F.matrix),F.position.set(K-ee*.12,3.56*ze,Me),F.scale.set(Ue,ze*Ue,1),F.updateMatrix(),y.setMatrixAt(re,F.matrix);let B=ee===1?0:.14,k=.5+.5*Math.sin(W.musicPhase*3.8-Me*.11+B),te=W.musicEnergy*j.smoothstep(k,.12,.9)*(.62+.38*W.musicBeat);J.copy(n).lerp(se,te),y.setColorAt(re,J),re++}}p.instanceMatrix.needsUpdate=!0,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0)}let he=W.stoplightVisibility>.02;_.visible=he,he&&(T.opacity=W.stoplightVisibility*.94,A.opacity=W.stoplightVisibility*.98,A.color.copy(Y).lerp(G,W.stoplightIsGreen)),L.group.position.x=W.carLateralX,L.update(W.trajectoryVisibility,W.trajectoryDir,W.steerRad)},dispose(){i.dispose(),r.dispose(),a.dispose(),l.dispose(),g.dispose(),x.dispose(),m.dispose(),E.dispose(),S.dispose(),v.dispose(),T.dispose(),H.dispose(),A.dispose(),L.dispose()}}}var E_=Un-Mn,Cs=Yt-.15,As=.9,__=.62,y_=1.16,M_=1.98,S_=3.75,b_=3.75,zn=72,tp=new Ne("#FF3846"),np=new Ne("#FF9F1C"),ip=new Ne("#2EE070"),T_=new Ne("#B392FF"),sp=new Ne("#FFE042"),R_=new Ne("#090C12"),w_=.016,Zr=.022,Jr=.026,A_=.03,C_=.034,uh=.04,hh=.045,P_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,I_=`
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
`;function rp(s,e,t,n,i,r,o,a=0,l=0){let c=t-s,u=n-e,d=Math.hypot(c,u)||1,h=c/d,f=u/d,g=-f,x=h,p=s-h*a,m=e-f*a,E=t+h*l,y=n+f*l,_=new Float32Array([p-g*i,o,m-x*i,p+g*i,o,m+x*i,E-g*r,o,y-x*r,E+g*r,o,y+x*r]),T=new Uint16Array([0,2,3,0,3,1]),S=new ot;return S.setAttribute("position",new st(_,3)),S.setIndex(new st(T,1)),S.computeVertexNormals(),S}function ha(s,e,t){let n=(s+1)*2,i=new Float32Array(n*3),r=new Float32Array(n*2),o=new Uint16Array(s*6);for(let u=0;u<=s;u++){let d=u/s;r[u*4+0]=0,r[u*4+1]=d,r[u*4+2]=1,r[u*4+3]=d}for(let u=0;u<s;u++){let d=u*2,h=d+1,f=d+2,g=d+3;o[u*6+0]=d,o[u*6+1]=f,o[u*6+2]=g,o[u*6+3]=d,o[u*6+4]=g,o[u*6+5]=h}let a=new ot,l=new st(i,3);l.setUsage(na),a.setAttribute("position",l),a.setAttribute("uv",new st(r,2)),a.setIndex(new st(o,1));let c=new Z(a,e);return c.frustumCulled=!1,c.renderOrder=t,{geometry:a,positions:i,uvs:r,mesh:c}}function op(s,e,t,n){let i=Math.abs(e);if(i<.0015){n[0]=s,n[1]=Cs-t;return}let r=Math.sign(e),o=Math.max(As+.85,E_*1.1/Math.tan(i)),a=-r*o,l=s-a,c=Math.abs(l),u=l>=0?1:-1,d=t/c;n[0]=a+u*c*Math.cos(d),n[1]=Cs-c*Math.sin(d)}var Kr=new Float32Array(zn+1),$r=new Float32Array(zn+1),jr=new Float32Array(zn+1),Qr=new Float32Array(zn+1),eo=[0,0];function gc(s,e,t,n,i,r){let o=e.length-1,a=s.positions;for(let l=0;l<=o;l++){let c=Math.max(0,l-1),u=Math.min(o,l+1),d=e[u]-e[c],h=t[u]-t[c],f=Math.hypot(d,h)||1;d/=f,h/=f;let g=-h,x=d,p=l/o,m=j.lerp(n,i,p),E=e[l],y=t[l],_=l*6;a[_+0]=E-g*m,a[_+1]=r,a[_+2]=y-x*m,a[_+3]=E+g*m,a[_+4]=r,a[_+5]=y+x*m}s.geometry.attributes.position.needsUpdate=!0}function L_(s,e,t,n,i,r){let o=e.length-1,a=s.positions;for(let l=0;l<=o;l++){let c=l*6;a[c+0]=e[l],a[c+1]=r,a[c+2]=t[l],a[c+3]=n[l],a[c+4]=r,a[c+5]=i[l]}s.geometry.attributes.position.needsUpdate=!0}function ap(s){let e=new wt;e.name="AstraRearCamTrajectorySystem",s.add(e);let t=[],n=[],i=(Ee,Ie=1)=>{let Ue=new an({color:Ee.clone(),transparent:Ie<1,opacity:Ie,depthWrite:!1,fog:!1,side:pt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});return n.push(Ue),Ue},r=i(R_,.96),o=i(tp,.98),a=i(np,.98),l=i(ip,.98),c=i(T_,.98),u=i(sp,1),d=new Co(1,20);d.rotateX(-Math.PI/2),t.push(d);let h=new wt;e.add(h);let f=(Ee,Ie,Ue,ee,K,B,k,te,ge,pe,De,Be,Ve,D=!1)=>{let tt=rp(Ie,Ue,ee,K,te,ge,pe,D?0:te-B+.006,D?0:ge-k+.006),Ze=rp(Ie,Ue,ee,K,B,k,De,D?0:.003,D?0:.003);t.push(tt,Ze);let dt=new Z(tt,r);dt.renderOrder=Ve;let ye=new Z(Ze,Be);if(ye.renderOrder=Ve+1,Ee.add(dt,ye),D)for(let[Tt,$e,Qe,I]of[[Ie,Ue,B,te],[ee,K,k,ge]]){let w=new Z(d,r);w.position.set(Tt,pe,$e),w.scale.set(I,1,I),w.renderOrder=Ve;let Q=new Z(d,Be);Q.position.set(Tt,De,$e),Q.scale.set(Qe,1,Qe),Q.renderOrder=Ve+1,Ee.add(w,Q)}},g=Cs,x=Cs-__,p=Cs-M_,m=Cs-S_,E=.015,y=.028,_=.021,T=.036,S=.03,v=.05,M=.042,P=.068,R=.44,A=.4,H=.34;for(let Ee of[1,-1]){let Ie=Ee*As,Ue=Ee*(As-R),ee=Ee*(As-A),K=Ee*(As-H);f(h,Ie,g,Ie,x,E,_,y,T,Zr,Jr,o,2,!0),f(h,Ie,x,Ue,x,_,_,T,T,Zr,Jr,o,2,!0),f(h,Ie,x,Ie,p,_,S,T,v,Zr,Jr,a,2,!0),f(h,Ie,p,ee,p,S,S,v,v,Zr,Jr,a,2,!0),f(h,Ie,p,Ie,m,S,M,v,P,Zr,Jr,l,2,!0),f(h,Ie,m,K,m,M,M,P,P,Zr,Jr,l,2,!0)}let O=new wt;e.add(O);let L=Cs-y_,F=7,Y=As*2-.06,G=Y/F,se=G*.6;for(let Ee=0;Ee<F;Ee++){let Ie=-Y*.5+G*(Ee+.5);f(O,Ie-se*.5,L,Ie+se*.5,L,.025,.025,.043,.043,A_,C_,c,5,!0)}let J=ha(zn,r,8),W=ha(zn,r,8),ne=ha(zn,u,9),me=ha(zn,u,9);t.push(J.geometry,W.geometry,ne.geometry,me.geometry),e.add(J.mesh,W.mesh,ne.mesh,me.mesh);let he=()=>{let Ee=new Z(d,r);Ee.renderOrder=8;let Ie=new Z(d,u);return Ie.renderOrder=9,e.add(Ee,Ie),{out:Ee,core:Ie}},X={leftStart:he(),leftEnd:he(),rightStart:he(),rightEnd:he()},re=new qt({uniforms:{uOpacity:{value:0},uPhase:{value:0},uColorNear:{value:tp.clone()},uColorMid:{value:np.clone()},uColorFar:{value:ip.clone()},uColorYellow:{value:sp.clone()}},vertexShader:P_,fragmentShader:I_,transparent:!0,depthWrite:!1,blending:In,side:pt,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});n.push(re);let _e=ha(zn,re,1);t.push(_e.geometry),e.add(_e.mesh);let Me=new qo("#FFE27A",0,5.5,1.8);Me.position.set(0,.55,Cs-1.45),e.add(Me);let xe=Number.NaN,ze=(Ee,Ie,Ue,ee,K)=>{Ee.out.position.set(Ie,uh,Ue),Ee.out.scale.set(K,1,K),Ee.core.position.set(Ie,hh,Ue),Ee.core.scale.set(ee,1,ee)},ht=Ee=>{let Ie=j.degToRad(Ee);for(let k=0;k<=zn;k++){let ge=k/zn*b_;op(As,Ie,ge,eo),Kr[k]=eo[0],$r[k]=eo[1],op(-As,Ie,ge,eo),jr[k]=eo[0],Qr[k]=eo[1]}let Ue=.024,ee=.062,K=.038,B=.092;gc(J,Kr,$r,K,B,uh),gc(W,jr,Qr,K,B,uh),gc(ne,Kr,$r,Ue,ee,hh),gc(me,jr,Qr,Ue,ee,hh),ze(X.leftStart,Kr[0],$r[0],Ue,K),ze(X.leftEnd,Kr[zn],$r[zn],ee,B),ze(X.rightStart,jr[0],Qr[0],Ue,K),ze(X.rightEnd,jr[zn],Qr[zn],ee,B),L_(_e,Kr,$r,jr,Qr,w_)};return ht(0),{group:e,setVisible(Ee){e.visible=Ee,Ee||(Me.intensity=0)},update({steeringDeg:Ee,mirrorHorizontal:Ie,showStaticGuides:Ue,showBootLine:ee,style:K,phase:B}){h.visible=Ue,O.visible=ee;let k=Ie?-Ee:Ee;(Number.isNaN(xe)||Math.abs(k-xe)>.02)&&(xe=k,ht(k));let te=K==="studio-glow";_e.mesh.visible=te,re.uniforms.uOpacity.value=te?.82:0,re.uniforms.uPhase.value=B,Me.intensity=e.visible&&te?1.85:0},dispose(){t.forEach(Ee=>Ee.dispose()),n.forEach(Ee=>Ee.dispose())}}}var H_={carColor:"#0d1016",floorColor:"#040507",bgColor:"#000000",glowPrimary:"#FF2B14",glowSecondary:"#FF907E",plate:"MAXIMUS",angle:"hero",showPills:!0},da={idle:{pos:[-3.55,1.32,3.85],target:[-.04,.56,.25],fov:35,portraitScale:.92,portraitTargetYShift:-.24},nav_drive:{pos:[0,8.4,-15.6],target:[0,.55,15.2],fov:42,portraitScale:.55,portraitTargetYShift:0},stoplight:{pos:[1.05,1.48,-5.25],target:[0,1.05,3.4],fov:38,portraitScale:.78,portraitTargetYShift:-.16},emergency:{pos:[-1.85,2.65,-6.85],target:[.35,.55,4.6],fov:42,portraitScale:.76,portraitTargetYShift:-.14},shutdown:{pos:[-3.65,1.34,3.95],target:[-.04,.54,.22],fov:35,portraitScale:.92,portraitTargetYShift:-.24},interieur:{pos:[-1.88,1.44,.92],target:[.08,.48,.02],fov:40,portraitScale:.72,portraitTargetYShift:-.14},showcase:{pos:[4.95,1.85,4.95],target:[0,.68,0],fov:34}},lp={low:{pos:[5.05,1.48,4.75],target:[0,.72,0],fov:34,portraitScale:.94},mid:{pos:[4.55,2.55,4.45],target:[0,.65,0],fov:34,portraitScale:.92},high:{pos:[4.35,3.35,4.45],target:[0,.62,0],fov:34,portraitScale:.9},hero:{pos:[4.85,2.15,4.95],target:[0,.72,0],fov:34,portraitScale:.92}},cp={low:{pos:[3.65,4.35,5.05],target:[0,.3,.4],fov:34},mid:{pos:[4.55,5.75,4.35],target:[0,.25,.05],fov:34},high:{pos:[.08,9.2,2.2],target:[0,.18,0],fov:34},hero:{pos:[4.55,5.75,4.35],target:[0,.25,.05],fov:34}},up=[{pos:[0,.78,-1.6],target:[0,-.52,-4.25],fov:66,lockOrigin:!0},{pos:[0,5.25,-12.6],target:[0,-.75,-4.35],fov:38},{pos:[0,16.4,-4.35],target:[0,0,-4.15],fov:44},{pos:[-5.35,3.85,-10.25],target:[-.2,-.45,-3.65],fov:38}],qi=["bestuurder","bijrijder","linksachter","middenachter","rechtsachter"],D_={bestuurder:[.35,.62,-.02],bijrijder:[-.35,.62,-.02],linksachter:[.385,.64,-.78],middenachter:[0,.64,-.78],rechtsachter:[-.385,.64,-.78]};function to(s){if(s==="rood"||s==="oranje"||s==="groen"||s==="uit")return s;let e=Number(s);return e>=3?"rood":e===2?"oranje":e===1?"groen":"uit"}function hp(s){return s.left==="rood"||s.center==="rood"||s.right==="rood"?"rood":s.left==="oranje"||s.center==="oranje"||s.right==="oranje"?"oranje":s.left==="groen"||s.center==="groen"||s.right==="groen"?"groen":"uit"}function N_(s){let e=s*1.4%1;return e<.08?j.smoothstep(e/.08,0,1):e<.46?1:e<.56?1-j.smoothstep((e-.46)/.1,0,1):0}var vc=new C,dp=2.85,U_=1.55;function dh(s,e,t,n,i){let r=j.clamp(n,.55,2.5),o=j.degToRad(t),l=Math.tan(o*.5)*r,c=l/Math.sqrt(1+l*l),u=Math.sin(o*.5),d=i*1.18/Math.max(.1,c),h=U_*1.15/Math.max(.1,u);vc.copy(s).sub(e);let f=Math.max(.1,vc.length()),g=Math.max(f,d,h);g>f&&(vc.multiplyScalar(g/f),s.copy(e).add(vc))}function xc(s,e,t,n){return t.set(s.pos[0],s.pos[1],s.pos[2]),n.set(s.target[0],s.target[1],s.target[2]),s.lockOrigin||(e<.98&&s.portraitTargetYShift&&(n.y+=s.portraitTargetYShift*(1-e)*.5),dh(t,n,s.fov,e,dp)),s.fov}function O_(){let s=new Ws;s.background=new Ne(197381);let e=(t,n,i,r,o,a=1)=>{let l=new an({color:new Ne(o).multiplyScalar(a),side:pt}),c=new Z(new yn(t,n),l);c.position.set(...i),c.lookAt(...r),s.add(c)};return e(12,2.2,[0,8,0],[0,0,0],14410992,1.15),e(11,1.4,[7.6,4.2,.5],[0,.8,0],12109786,.85),e(11,1.4,[-7.6,4.2,-.5],[0,.8,0],13358561,.78),e(7,1.6,[0,3.6,8.8],[0,.7,0],9741240,.65),e(7,1.6,[0,3.6,-8.8],[0,.7,0],9741240,.62),e(14,1.1,[8.8,1.1,0],[0,.6,0],6583435,.45),e(14,1.1,[-8.8,1.1,0],[0,.6,0],16722708,.48),s}function F_(s,e="night"){let t=new Vo(11189200,724242,.62);s.add(t);let n=new Ss(15988216,1.85);n.position.set(5.5,7.5,5.2),s.add(n);let i=new Ss(8693976,1.45);i.position.set(-5.8,4.2,-5.5),s.add(i);let r=new Ss(6583435,.58);r.position.set(-4.5,2.2,4.2),s.add(r);let o=new Ss(16722708,.42);o.position.set(0,1.8,-6.5),s.add(o);function a(l){l==="day"?(t.color.setHex(14412542),t.groundColor.setHex(2765120),t.intensity=.92,n.color.setHex(16775920),n.intensity=2.35,i.color.setHex(9684477),i.intensity=1.35,r.color.setHex(9741240),r.intensity=.85,o.intensity=.18):l==="dusk"?(t.color.setHex(12891645),t.groundColor.setHex(1580072),t.intensity=.72,n.color.setHex(16768952),n.intensity=2.05,i.color.setHex(8490232),i.intensity=1.45,r.color.setHex(6583435),r.intensity=.65,o.intensity=.35):(t.color.setHex(11189200),t.groundColor.setHex(724242),t.intensity=.62,n.color.setHex(15988216),n.intensity=1.85,i.color.setHex(8693976),i.intensity=1.45,r.color.setHex(6583435),r.intensity=.58,o.intensity=.42)}return a(e),{hemi:t,key:n,rim:i,fill:r,accentRim:o,setAmbient:a}}var B_=`
  varying vec2 vPos;
  void main() {
    vPos = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,k_=`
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
`,G_=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,z_=`
  uniform sampler2D uCurrentTex;
  uniform sampler2D uPrevTex;
  uniform float uBlend;
  varying vec2 vUv;
  void main() {
    vec4 cur = texture2D(uCurrentTex, vUv);
    vec4 prev = texture2D(uPrevTex, vUv);
    gl_FragColor = mix(cur, prev, clamp(uBlend, 0.0, 0.82));
  }
`;function fp(s={}){var vi,xi,Us,Os,Fs;let e={...H_,...s.initialPrefs??{}},t=((vi=s.initialQuality)==null?void 0:vi.qualityTier)??(s.mobileOptimized===!1?"high":"balanced"),n={dpr:((xi=s.initialQuality)==null?void 0:xi.dpr)??1,msaa:((Us=s.initialQuality)==null?void 0:Us.msaa)??!0,toneMappingExposure:((Os=s.initialQuality)==null?void 0:Os.toneMappingExposure)??1.24,motionBlurStrength:((Fs=s.initialQuality)==null?void 0:Fs.motionBlurStrength)??0,qualityTier:t},i={speedKmh:0,steerDeg:0,gear:"P",ignition:!0,doors:{linksvoor:!1,rechtsvoor:!1,linksachter:!1,rechtsachter:!1,motorkap:!1,achterbak:!1},seats:{bestuurder:!1,bijrijder:!1,linksachter:!1,middenachter:!1,rechtsachter:!1},pdc:{front:{left:"uit",center:"uit",right:"uit"},rear:{left:"uit",center:"uit",right:"uit"},sidesActive:!1},headlightMode:"auto",brake:!1,turn:"off",interiorLeds:!0,musicBeat:0,musicEnergy:0,stoplightGreen:!1,ambientMode:s.ambientMode??"night",rearCam:{viewIdx:1,showStaticGuides:!0,showBootLine:!0,transparent:!1,style:"studio-glow"}},r=new Ws,o=new Ne(e.bgColor);r.background=o;let a=new Cn(34,430/470,.1,140),l=F_(r,i.ambientMode),c=s.maxAnisotropy??2,u=Qf(c,e.plate,e.carColor),d=u.root;d.materials={plateFace:u.materials.plateFace},u.updateGlowColors(e.glowPrimary,e.glowSecondary),u.contactShadow.visible=!0,u.contactShadow.scale.set(1.12,1.12,1);let h=ap(u.turntable);h.setVisible(!1);let f=ep(u.turntable,e.glowPrimary);f.group.visible=!1;let g=s.showMapMarker!==!1,x=new ko(1.45,2.35,48),p=new qt({uniforms:{uColor:{value:new Ne(e.glowPrimary)},uPulse:{value:0},uTime:{value:0}},vertexShader:B_,fragmentShader:k_,transparent:!0,depthWrite:!1,side:pt}),m=new Z(x,p);m.name="AstraMapMarker",m.rotation.x=-Math.PI/2,m.position.y=.015,m.visible=!1,u.root.add(m);let E=new Map;u.root.traverse(V=>{let Ce=V;if(Ce.isMesh&&Ce.material){let Se=Array.isArray(Ce.material)?Ce.material:[Ce.material];for(let et of Se){let b=et;"clearcoat"in b&&!E.has(et)&&E.set(et,{clearcoat:b.clearcoat??0,clearcoatRoughness:b.clearcoatRoughness??.08,sheen:b.sheen??0})}}});function y(V){E.forEach((Ce,Se)=>{let et=Se;V==="high"?(et.clearcoat=Ce.clearcoat,et.sheen=Ce.sheen):(et.clearcoat=0,et.sheen=0)})}y(n.qualityTier);let _=u.turntable.getObjectByName("AstraCabinInterior")??null,T=[],S=Object.keys(u.parts);for(let V=0;V<S.length;V++)u.parts[S[V]].pivot.traverse(Ce=>{let Se=Ce;Se.isMesh&&Se.material instanceof qt&&(T.push(Se),Se.visible=!1)});let v=[],M=new Map;u.turntable.traverse(V=>{let Ce=V;if(!Ce.isMesh||!Ce.material)return;let Se=Array.isArray(Ce.material)?Ce.material:[Ce.material];for(let et=0;et<Se.length;et++){let b=Se[et];if(b instanceof nn&&(b.transmission??0)===0){let U=M.get(b);if(!U){let $=E.get(b),z=($==null?void 0:$.clearcoat)??b.clearcoat??0,q=($==null?void 0:$.clearcoatRoughness)??b.clearcoatRoughness??.08,fe=!!b.transparent&&!!b.alphaMap&&b.opacity<.5;U=new Gt({color:fe?new Ne(1977406):b.color,map:b.map,alphaMap:b.alphaMap,alphaTest:b.alphaTest,normalMap:b.normalMap,roughnessMap:b.roughnessMap,metalnessMap:b.metalnessMap,roughness:fe?.03:j.lerp(b.roughness,q,z*.7),metalness:fe?.42:b.metalness,emissive:b.emissive,emissiveIntensity:b.emissiveIntensity,transparent:b.transparent,opacity:fe?.74:b.opacity,side:b.side,envMapIntensity:fe?2.3:(b.envMapIntensity??1)*(1+.5*z),depthWrite:b.depthWrite}),M.set(b,U)}v.push({mesh:Ce,index:Array.isArray(Ce.material)?et:-1,physical:b,standard:U})}}});let P=s.lod??"studio";function R(V){P=V;let Ce=V==="map";if(_&&(_.visible=!Ce),Ce){M.forEach((Se,et)=>Se.color.copy(et.color));for(let Se=0;Se<T.length;Se++)T[Se].visible=!1;u.contactShadow.visible=!1,m.visible=g}else{for(let Se=0;Se<T.length;Se++)T[Se].visible=!0;m.visible=!1}for(let Se=0;Se<v.length;Se++){let et=v[Se],b=Ce?et.standard:et.physical;et.index<0?et.mesh.material=b:et.mesh.material[et.index]=b}}P==="map"&&R("map"),r.add(u.root);let A="showcase",H=430/470,O=!1,L=Object.keys(u.parts),F=new be,Y=new C,G=new C,se=new di,J=0,W=0,ne=0,me=0,he=0,X=0,re=0,_e=0,Me=0,xe=0,ze=0,ht=aa(i.pdc.front),Ee=aa(i.pdc.rear),Ie=0,Ue=new C(...da.showcase.pos),ee=new C(...da.showcase.target),K=da.showcase.fov,B=new C,k=new C,te=0,ge=new C().copy(Ue),pe=new C().copy(ee),De=K,Be=new C().copy(Ue),Ve=new C,D=new C().copy(Ue),tt=new C().copy(ee),Ze=new C,dt=new C().copy(ee),ye=K,Tt=0,$e=K,Qe=0,I=0,w=!1,Q=null,ve=!1,ce=null,we=null,He=null,le=null,oe=null,Pe=null,N=!1,de=null,ae=!!s.envMap;s.envMap&&(r.environment=s.envMap);function Oe(V){if(ae)return;ae=!0;let Ce=new Vr(V),Se=O_();de=Ce.fromScene(Se,.03),r.environment=de.texture,Se.traverse(et=>{let b=et;b.isMesh&&(b.geometry.dispose(),b.material.dispose())}),Ce.dispose()}function Ae(){if(Q){let V=Q;Q=null,V()}}function Le(V,Ce,Se){if(V==="gordels"||V==="belt"){let b=0,U=1/0,$=-1/0,z=1/0,q=-1/0,fe=0,ke=0,Re=0;for(let xt=0;xt<qi.length;xt++){let zt=qi[xt];if(!i.seats[zt])continue;let[yt,ft,Bt]=D_[zt];U=Math.min(U,yt),$=Math.max($,yt),z=Math.min(z,Bt),q=Math.max(q,Bt),fe+=yt,ke+=ft,Re+=Bt,b++}if(b===0)return Se.set(0,.68,0),Ce.set(4.8,1.95,5),dh(Ce,Se,34,H,dp),34;let We=fe/b,Je=ke/b,rt=Re/b,gt=Math.hypot(($-U)*.95,(q-z)*1.05),Ke=Math.abs(We)<.08?.42:Math.sign(We)*.48;return Se.set(We*.75,Je-.04,rt-.04),Ce.set(We*.35+Ke,Je+1.38+gt*.62,rt+1.48+gt*.85),dh(Ce,Se,34,H,1.85),34}if(V==="deuren"||V==="door"){let b=lp[e.angle]||lp.hero;return xc(b,H,Ce,Se)}if(V==="signaal"||V==="pdc"){let b=cp[e.angle]||cp.hero;return xc(b,H,Ce,Se)}if(V==="rearcam"){let b=j.clamp(i.rearCam.viewIdx,0,up.length-1),U=up[b];return xc(U,H,Ce,Se)}let et=da[V]||da.showcase;return xc(et,H,Ce,Se)}function je(V,Ce,Se,et,b,U=!1){if(b||et<=10){w=!1,ve=!1,Ue.copy(V),ee.copy(Ce),K=Se,B.set(0,0,0),k.set(0,0,0),te=0,Te(),U&&(O=!0,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,Ae());return}let $=Math.max(.05,et/1e3);Be.copy(Ue),tt.copy(ee),ye=K,Ve.copy(B).multiplyScalar($);let z=Be.distanceTo(V)*1.5+1;Ve.length()>z&&Ve.setLength(z),Ze.copy(k).multiplyScalar($),Tt=j.clamp(te*$,-20,20),D.copy(V),dt.copy(Ce),$e=Se,Qe=$,I=0,w=!0,ve=U}function _t(V,Ce){De=Le(A,ge,pe),je(ge,pe,De,V,Ce,!1)}function Te(){a.aspect=H,Math.abs(a.fov-K)>.05?(a.fov=K,a.updateProjectionMatrix()):Math.abs(a.aspect-H)>.001&&a.updateProjectionMatrix(),a.position.copy(Ue),a.lookAt(ee)}function nt(){let V=aa(i.pdc.front);ht.green.copy(V.green),ht.orange.copy(V.orange),ht.red.copy(V.red);let Ce=aa(i.pdc.rear);Ee.green.copy(Ce.green),Ee.orange.copy(Ce.orange),Ee.red.copy(Ce.red),Ie=i.pdc.sidesActive?1:0}function vt(){let V=A==="rearcam"&&i.rearCam.transparent&&i.rearCam.viewIdx===0;for(let z of u.turntable.children)z===h.group||z===u.signals.group||z===u.seatbelts.group||z===f.group||z===u.contactShadow||(z.visible=!V);let Ce=A==="belt"||A==="gordels",Se=A==="door"||A==="deuren"||A==="showcase",et=A==="pdc"||A==="signaal",b=A==="rearcam",U=A==="idle"||A==="nav_drive"||A==="stoplight"||A==="emergency"||A==="shutdown"||A==="interieur";if(!Se)for(let z=0;z<L.length;z++){let q=L[z];i.doors[q]=!1;let fe=u.parts[q];fe.currentProgress=0,fe.axis==="x"?fe.pivot.rotation.x=fe.closedAngle:fe.pivot.rotation.y=fe.closedAngle,fe.glow.setIntensity(0)}if(!Ce)for(let z=0;z<qi.length;z++){let q=qi[z];i.seats[q]=!1,u.seatbelts.seats[q].currentAlert=0,u.seatbelts.updateSeat(q,0,0,0)}h.setVisible(b);let $=hp(i.pdc.front)!=="uit"||hp(i.pdc.rear)!=="uit";u.signals.setVisible(et||b&&($||!V)),f.group.visible=U&&!O,u.contactShadow.visible=!Ce&&!V,O&&(u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),ze=0,u.setCabinReveal(0))}function Xe(V){A==="rearcam"&&i.rearCam.transparent&&i.rearCam.viewIdx===0?(r.background=null,V.setClearColor(0,0)):(o.set(e.bgColor||"#000000"),r.background=o,V.setClearColor(o,1))}function Dt(V,Ce){Ce&&$n(Ce);let Se=Math.min(.05,Math.max(5e-4,V/1e3));J+=Se;let et=Math.abs(i.speedKmh),b=et>.05?(i.gear==="R"?-1:1)*(et/3.6):i.gear==="R"&&A==="rearcam"?-3:O?0:A==="emergency"?8.5:0;me=j.damp(me,b,5.5,Se),he+=me*Se,W+=me*Se/ii;let U=j.degToRad(j.clamp(i.steerDeg,-34,34));ne=j.damp(ne,U,8.5,Se),u.setWheelMotion(W,ne);let $=A==="shutdown"||!i.ignition,z=A==="stoplight",q=A==="emergency",fe=.42;i.headlightMode==="off"||$?fe=0:i.headlightMode==="drl"?fe=.38:i.headlightMode==="low"?fe=.88:i.headlightMode==="high"?fe=1.45:(A==="nav_drive"||z||q)&&(fe=.92);let ke=j.clamp(i.musicBeat,0,1)*j.clamp(i.musicEnergy>0?i.musicEnergy:1,0,1);xe+=Se*(1.2+ke*1.8);let Re=$?0:Math.min(1,(fe>.3?.82:.45)+ke*.35),We=i.brake||z&&!i.stoplightGreen?1:0,Je=N_(J),rt=0,gt=0;if(i.turn==="hazard"?(rt=Je,gt=Je):i.turn==="left"?rt=Je:(i.turn==="right"||i.turn==="auto"&&q)&&(gt=Je),u.setVehicleLights({headlights:fe,taillights:Re,brakeLights:We,turnLeft:rt,turnRight:gt,interiorLeds:i.interiorLeds&&!$?Math.min(1,.88+ke*.25):$&&i.interiorLeds?.08:0}),m.visible&&(p.uniforms.uPulse.value=ke,p.uniforms.uTime.value=J),O){u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1;return}let Ke=We>.5&&me>.5?.025:0;u.turntable.rotation.x=j.damp(u.turntable.rotation.x,Ke,7,Se);let xt=A==="door"||A==="deuren"||A==="showcase";if(xt){let yt=A==="showcase"?14:12;u.turntable.rotation.y=(u.turntable.rotation.y+Math.PI*2/yt*Se)%(Math.PI*2),Me+=3*Se/yt;for(let ft=0;ft<L.length;ft++){let Bt=L[ft],Ge=u.parts[Bt],ln=i.doors[Bt]?1:0;Ge.currentProgress=j.damp(Ge.currentProgress,ln,5.4,Se);let Pt=j.lerp(Ge.closedAngle,Ge.openAngle,Ge.currentProgress);Ge.axis==="x"?Ge.pivot.rotation.x=Pt:Ge.pivot.rotation.y=Pt;let On=j.smoothstep(Ge.currentProgress,.04,.55);Ge.glow.setIntensity(On),Ge.glow.setPhase(Me);let Zt=P==="studio"&&On>.01;Ge.glow.coreMaterial.visible=Zt,Ge.glow.haloMaterial.visible=Zt,Ge.glow.panelAuraMaterial.visible=Zt}}if(!xt&&A!=="pdc"&&A!=="signaal"){let yt=u.turntable.rotation.y,ft=Math.atan2(Math.sin(-yt),Math.cos(-yt));u.turntable.rotation.y=yt+ft*(1-Math.exp(-5.5*Se))}let zt=0;if(A==="belt"||A==="gordels"){re+=Se*.9;let yt=!1;for(let ft=0;ft<qi.length;ft++)if(i.seats[qi[ft]]){yt=!0;break}zt=yt?1:0;for(let ft=0;ft<qi.length;ft++){let Bt=qi[ft],Ge=u.seatbelts.seats[Bt],ln=i.seats[Bt]?1:0;Ge.currentAlert=j.damp(Ge.currentAlert,ln,5.5,Se),u.seatbelts.updateSeat(Bt,Ge.currentAlert,re,yt?1:0)}}else A==="interieur"&&(zt=.85);ze=j.damp(ze,zt,6,Se),u.setCabinReveal(ze),(A==="pdc"||A==="signaal"||A==="rearcam")&&((A==="pdc"||A==="signaal")&&(u.turntable.rotation.y=(u.turntable.rotation.y+Math.PI*2/14*Se)%(Math.PI*2)),_e+=1.2*Se,rh(ht,i.pdc.front,9.5,Se),rh(Ee,i.pdc.rear,9.5,Se),Ie=j.damp(Ie,i.pdc.sidesActive?1:0,9,Se),u.signals.update(ht,Ee,Ie,_e),A==="rearcam"&&h.update({steeringDeg:j.radToDeg(ne),mirrorHorizontal:i.rearCam.viewIdx===0,showStaticGuides:i.rearCam.showStaticGuides,showBootLine:i.rearCam.showBootLine,style:i.rearCam.style,phase:_e})),f.group.visible&&(q&&(X+=Se),f.update({arrowVisibility:$?.25:1,arrowEnergy:$?.1:1,pulseRingProgress:0,roadVisibility:A==="nav_drive"||z||q?1:0,scrollMeters:he,stoplightVisibility:z?1:0,stoplightIsGreen:i.stoplightGreen?1:0,emergencyIntensity:q?1:0,emergencyPhase:X,carLateralX:q?-3.05:0,trajectoryVisibility:0,trajectoryDir:-1,steerRad:ne,musicEnergy:i.musicEnergy,musicBeat:i.musicBeat,musicPhase:xe,timeSec:J}))}function un(V){if(!O){if(w){I+=V;let Ce=Math.max(.05,Qe),Se=j.clamp(I/Ce,0,1),et=Se*Se,b=et*Se,U=2*b-3*et+1,$=b-2*et+Se,z=-2*b+3*et,q=6*et-6*Se,fe=3*et-4*Se+1,ke=-6*et+6*Se,Re=1/Ce;if(Ue.set(U*Be.x+$*Ve.x+z*D.x,U*Be.y+$*Ve.y+z*D.y,U*Be.z+$*Ve.z+z*D.z),B.set((q*Be.x+fe*Ve.x+ke*D.x)*Re,(q*Be.y+fe*Ve.y+ke*D.y)*Re,(q*Be.z+fe*Ve.z+ke*D.z)*Re),ee.set(U*tt.x+$*Ze.x+z*dt.x,U*tt.y+$*Ze.y+z*dt.y,U*tt.z+$*Ze.z+z*dt.z),k.set((q*tt.x+fe*Ze.x+ke*dt.x)*Re,(q*tt.y+fe*Ze.y+ke*dt.y)*Re,(q*tt.z+fe*Ze.z+ke*dt.z)*Re),K=U*ye+$*Tt+z*$e,te=(q*ye+fe*Tt+ke*$e)*Re,Se>=1&&(w=!1,B.set(0,0,0),k.set(0,0,0),te=0,ve)){ve=!1,O=!0,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,Ae();return}}else if(A==="belt"||A==="gordels"){De=Le(A,ge,pe);let Ce=!1;for(let et=0;et<qi.length;et++)if(i.seats[qi[et]]){Ce=!0;break}let Se=Ce?Math.sin(re*.7)*.08:0;Ue.x=j.damp(Ue.x,ge.x+Se,6.2,V),Ue.y=j.damp(Ue.y,ge.y,6.2,V),Ue.z=j.damp(Ue.z,ge.z,6.2,V),ee.x=j.damp(ee.x,pe.x,6.5,V),ee.y=j.damp(ee.y,pe.y,6.5,V),ee.z=j.damp(ee.z,pe.z,6.5,V)}Te()}}function oi(V,Ce){let Se=Math.max(2,Math.floor(V*n.dpr)),et=Math.max(2,Math.floor(Ce*n.dpr));if(!(ce&&ce.width===Se&&ce.height===et)&&(ce==null||ce.dispose(),we==null||we.dispose(),ce=new Pn(Se,et,{minFilter:mn,magFilter:mn}),we=new Pn(Se,et,{minFilter:mn,magFilter:mn}),N=!1,!He)){He=new Ws,le=new Zs(-1,1,1,-1,0,1),oe=new qt({uniforms:{uCurrentTex:{value:null},uPrevTex:{value:null},uBlend:{value:0}},vertexShader:G_,fragmentShader:z_,depthTest:!1,depthWrite:!1}),Pe=new yn(2,2);let b=new Z(Pe,oe);He.add(b)}}function cs(V,Ce,Se,et){Oe(V);let b=Math.min(.05,Math.max(5e-4,Ce/1e3));Dt(Ce),un(b),Xe(V);let U=j.clamp(n.motionBlurStrength,0,1),$=j.clamp(Math.abs(me)/18,.2,1),z=U*$*.72;if(z<=.01||A==="rearcam"&&i.rearCam.transparent){N=!1,V.render(r,a);return}V.getSize(F);let q=Se||F.x||430,fe=et||F.y||470;if(oi(q,fe),!ce||!we||!He||!le||!oe){V.render(r,a);return}let ke=V.getRenderTarget();V.setRenderTarget(ce),V.render(r,a),oe.uniforms.uCurrentTex.value=ce.texture,oe.uniforms.uPrevTex.value=N?we.texture:ce.texture,oe.uniforms.uBlend.value=N?z:0,V.setRenderTarget(ke),V.render(He,le);let Re=we;we=ce,ce=Re,N=!0}function Yi(V){i.doors.linksvoor=!!Number(V[0]),i.doors.rechtsvoor=!!Number(V[1]),i.doors.linksachter=!!Number(V[2]),i.doors.rechtsachter=!!Number(V[3]),i.doors.motorkap=!!Number(V[4]),i.doors.achterbak=!!Number(V[5])}function Ls(V){i.seats.bestuurder=!!Number(V[0]),i.seats.bijrijder=!!Number(V[1]),i.seats.linksachter=!!Number(V[2]),i.seats.middenachter=!!Number(V[3]),i.seats.rechtsachter=!!Number(V[4])}function Ci(V){i.pdc.front={left:to(V[0]),center:to(V[1]),right:to(V[2])},i.pdc.rear={left:to(V[3]),center:to(V[4]),right:to(V[5])},i.pdc.sidesActive=!!Number(V[6])}function us(V,Ce=!1){let Se=Number(V[0]??0);i.steerDeg=j.clamp(Se/10,-34,34),Ce&&(ne=j.degToRad(i.steerDeg)),Ci([V[1]??0,V[2]??0,V[3]??0,V[4]??0,V[5]??0,V[6]??0,V[7]??0]),i.rearCam.viewIdx=Number(V[8]??1),i.rearCam.showStaticGuides=V[9]===void 0?!0:!!Number(V[9]),i.rearCam.showBootLine=V[10]===void 0?!0:!!Number(V[10]),i.rearCam.transparent=!!Number(V[11]??0),i.rearCam.style=V[12]===0?"oem":"studio-glow"}function $n(V){V.speedKmh!==void 0&&(i.speedKmh=V.speedKmh),V.steerDeg!==void 0&&(i.steerDeg=V.steerDeg),V.gear!==void 0&&(i.gear=V.gear),V.ignition!==void 0&&(i.ignition=V.ignition),V.doors&&Object.assign(i.doors,V.doors),V.seats&&Object.assign(i.seats,V.seats),V.pdc&&(V.pdc.front&&Object.assign(i.pdc.front,V.pdc.front),V.pdc.rear&&Object.assign(i.pdc.rear,V.pdc.rear),V.pdc.sidesActive!==void 0&&(i.pdc.sidesActive=V.pdc.sidesActive)),V.headlightMode!==void 0&&(i.headlightMode=V.headlightMode),V.brake!==void 0&&(i.brake=V.brake),V.turn!==void 0&&(i.turn=V.turn),V.interiorLeds!==void 0&&(i.interiorLeds=V.interiorLeds),V.musicBeat!==void 0&&(i.musicBeat=V.musicBeat),V.musicEnergy!==void 0&&(i.musicEnergy=V.musicEnergy),V.stoplightGreen!==void 0&&(i.stoplightGreen=V.stoplightGreen),V.ambientMode!==void 0&&V.ambientMode!==i.ambientMode&&(i.ambientMode=V.ambientMode,l.setAmbient(i.ambientMode)),V.rearCam&&Object.assign(i.rearCam,V.rearCam)}function Hs(V,Ce,Se){Ae();let et=A;A=V,Ce&&(Ce.state&&$n(Ce.state),Array.isArray(Ce.doors)&&Yi(Ce.doors),Array.isArray(Ce.seats)&&Ls(Ce.seats),Array.isArray(Ce.pdc)&&Ci(Ce.pdc),Array.isArray(Ce.rearcam)&&us(Ce.rearcam,!0)),vt(),(A==="pdc"||A==="signaal"||A==="rearcam")&&nt();let b=(Se==null?void 0:Se.snapCamera)??!1,U=(Se==null?void 0:Se.durationMs)??(b?0:1600);_t(U,!!b)}function Ds(V){Object.assign(e,V),u.updateCarColor(e.carColor),u.updateGlowColors(e.glowPrimary,e.glowSecondary),u.updatePlateText(e.plate),f.setAccentColor(e.glowPrimary),De=Le(A,ge,pe),w||(Ue.copy(ge),ee.copy(pe),K=De,Te())}function Ns(V){V.dpr!==void 0&&(n.dpr=j.clamp(V.dpr,.5,2)),V.msaa!==void 0&&(n.msaa=V.msaa),V.toneMappingExposure!==void 0&&(n.toneMappingExposure=j.clamp(V.toneMappingExposure,.6,2)),V.motionBlurStrength!==void 0&&(n.motionBlurStrength=j.clamp(V.motionBlurStrength,0,1),n.motionBlurStrength<=.01&&(N=!1)),V.qualityTier!==void 0&&V.qualityTier!==n.qualityTier&&(n.qualityTier=V.qualityTier,y(n.qualityTier))}function Pi(V,Ce,Se){if(Array.isArray(V.position)?Ce.set(V.position[0],V.position[1],V.position[2]):Ce.copy(V.position),V.target){Array.isArray(V.target)?Se.set(V.target[0],V.target[1],V.target[2]):Se.copy(V.target);return}Array.isArray(V.quaternion)?se.set(V.quaternion[0],V.quaternion[1],V.quaternion[2],V.quaternion[3]):se.copy(V.quaternion),Y.set(0,0,-4.5).applyQuaternion(se),Se.copy(Ce).add(Y)}function Zi(V){Oe(V);let Ce=h.group.visible,Se=u.signals.group.visible,et=u.seatbelts.group.visible,b=f.group.visible;h.setVisible(!0),u.signals.setVisible(!0),u.seatbelts.group.visible=!0,f.group.visible=!0,V.compile(r,a),h.setVisible(Ce),u.signals.setVisible(Se),u.seatbelts.group.visible=et,f.group.visible=b}return{rig:d,station:u,rearCam:h,headunitStage:f,mapMarker:m,studioScene:r,studioCamera:a,state:i,prefs:e,quality:n,update:Dt,renderStudio:cs,mode:Hs,getActiveMode:()=>A,setState:$n,setStyle:Ds,setQuality:Ns,setLod:R,setAmbientMode:V=>{i.ambientMode=V,l.setAmbient(V)},setMapMarkerVisible:V=>{g=V,m.visible=V&&P==="map"},setAspect:V=>{V>.1&&(H=V,De=Le(A,ge,pe),w||(Ue.copy(ge),ee.copy(pe),K=De),Te())},setDoorsArray:Yi,setSeatsArray:Ls,setPdcArray:Ci,setRearCamArray:us,handoverCamera:(V,Ce)=>(Ae(),!Ce||(V??0)<=0?(O=!0,w=!1,ve=!1,u.root.position.set(0,0,0),u.root.rotation.set(0,0,0),u.turntable.position.set(0,0,0),u.turntable.rotation.set(0,0,0),f.group.visible=!1,R("map"),Promise.resolve()):(O=!1,Pi(Ce,Y,G),new Promise(Se=>{Q=()=>{R("map"),Se()},je(Y,G,Ce.fov||K,V??1600,!1,!0)}))),takeBackCamera:(V=1600,Ce)=>{Ae(),O=!1,R("studio"),Ce&&(Pi(Ce,Ue,ee),K=Ce.fov||K,B.set(0,0,0),k.set(0,0,0),te=0,Te()),_t(V,V<=0)},applyClearState:Xe,warm:Zi,compileStudio:Zi,dispose:()=>{Ae(),M.forEach(V=>V.dispose()),x.dispose(),p.dispose(),ce==null||ce.dispose(),we==null||we.dispose(),oe==null||oe.dispose(),Pe==null||Pe.dispose(),de==null||de.dispose(),h.dispose(),f.dispose(),u.dispose()}}}var pp={linksvoor:"LV",rechtsvoor:"RV",linksachter:"LA",rechtsachter:"RA",motorkap:"KAP",achterbak:"KLEP"},V_=["bestuurder","bijrijder","linksachter","middenachter","rechtsachter"],W_={bestuurder:"LV",bijrijder:"RV",linksachter:"LA",middenachter:"MA",rechtsachter:"RA"};function mp(s){return s.left==="rood"||s.center==="rood"||s.right==="rood"?"rood":s.left==="oranje"||s.center==="oranje"||s.right==="oranje"?"oranje":s.left==="groen"||s.center==="groen"||s.right==="groen"?"groen":"uit"}var lt=null,Kn=null,ri=!0,ur=0,fh=0;function Ec(){var t,n;if(!lt)return;let e=lt.getActiveMode()==="rearcam"&&lt.state.rearCam.transparent&&lt.state.rearCam.viewIdx===0;(t=document.getElementById("backdrop"))==null||t.classList.toggle("transparent",e),(n=document.getElementById("stage-card"))==null||n.classList.toggle("transparent",e)}function Ps(){let s=document.getElementById("stage-pills");if(!s||!lt)return;let e=lt.getActiveMode(),t=e==="rearcam"&&lt.state.rearCam.transparent&&lt.state.rearCam.viewIdx===0,n=e==="showcase"||e==="idle"||e==="nav_drive"||e==="shutdown"||t||!lt.prefs.showPills;if(s.classList.toggle("hidden",n),!n){if(s.innerHTML="",e==="door"||e==="deuren")Object.keys(pp).forEach(i=>{let r=document.createElement("span");r.className=lt.state.doors[i]?"pill active":"pill",r.textContent=pp[i],s.appendChild(r)});else if(e==="belt"||e==="gordels")V_.forEach(i=>{let r=document.createElement("span");r.className=lt.state.seats[i]?"pill active":"pill",r.textContent=W_[i],s.appendChild(r)});else if(e==="pdc"||e==="signaal"||e==="rearcam"){let i=mp(lt.state.pdc.front),r=mp(lt.state.pdc.rear),o=lt.state.pdc.sidesActive&&(i!=="uit"||r!=="uit"),a=e==="rearcam"?[{label:`${Math.round(lt.state.steerDeg)}\xB0`,state:Math.abs(lt.state.steerDeg)>3?"warn":"uit"},{label:"ACHTER",state:r},{label:"VOOR",state:i}]:[{label:"VOOR",state:i},{label:"ACHTER",state:r},{label:"ZIJ",state:o?"on":"uit"}];for(let l of a){let c=document.createElement("span"),u="pill";l.state==="rood"||l.state==="on"?u+=" active":l.state==="oranje"||l.state==="warn"?u+=" warn":l.state==="groen"&&(u+=" ok"),c.className=u,c.textContent=l.label,s.appendChild(c)}}}}function Is(){ri||ur!==0||(fh=performance.now(),ur=requestAnimationFrame(gp))}function X_(){ur!==0&&(cancelAnimationFrame(ur),ur=0)}function ph(s=16){!lt||!Kn||lt.renderStudio(Kn,s)}function gp(){if(ur=0,ri||!lt||!Kn)return;let s=performance.now(),e=Math.min(33,Math.max(1,s-fh));fh=s,lt.renderStudio(Kn,e),ur=requestAnimationFrame(gp)}var gi=window;function q_(){var s,e;try{let t=(e=(s=gi.AstraStageBridge)==null?void 0:s.pullInitialState)==null?void 0:e.call(s);if(!t)return{};let n=JSON.parse(t),i={mode:n.mode,prefs:n.style,paused:n.paused};return Array.isArray(n.args)&&(n.mode==="door"||n.mode==="deuren"||n.mode==="showcase"?i.args={doors:n.args}:n.mode==="belt"||n.mode==="gordels"?i.args={seats:n.args}:n.mode==="pdc"||n.mode==="signaal"?i.args={pdc:n.args}:n.mode==="rearcam"&&(i.args={rearcam:n.args})),i}catch(t){return console.warn("[astra3d] bridge parse skipped",t),{}}}gi.__mode=(s,e,t)=>{lt&&(lt.mode(s,e,t),Ec(),Ps(),ph(),ri||Is())};gi.__setState=s=>{lt&&(lt.setState(s),Ps(),ri||Is())};gi.__setQuality=s=>{!lt||!Kn||(lt.setQuality(s),s.dpr!==void 0&&Kn.setPixelRatio(lt.quality.dpr),s.toneMappingExposure!==void 0&&(Kn.toneMappingExposure=lt.quality.toneMappingExposure))};gi.__setDoors=(s,e,t,n,i,r)=>{lt&&(lt.setDoorsArray([s,e,t,n,i,r]),ri=!1,Ps(),Is())};gi.__setSeatbelts=(s,e,t,n,i)=>{lt&&(lt.setSeatsArray([s,e,t,n,i]),ri=!1,Ps(),Is())};gi.__setPdc=(s,e,t,n,i,r,o)=>{lt&&(lt.setPdcArray([s,e,t,n,i,r,o]),ri=!1,Ps(),Is())};gi.__setRearCam=(s,e,t,n,i,r,o,a,l,c,u,d,h)=>{if(!lt)return;let f=lt.state.rearCam.viewIdx,g=lt.state.rearCam.transparent;lt.setRearCamArray([s,e,t,n,i,r,o,a,l,c,u,d,h],!1),ri=!1,g!==lt.state.rearCam.transparent&&(Ec(),lt.applyClearState(Kn)),f!==lt.state.rearCam.viewIdx&&lt.mode("rearcam",void 0,{snapCamera:!0,durationMs:0}),Ps(),Is()};gi.__setStyle=s=>{!lt||!Kn||(lt.setStyle(s),lt.applyClearState(Kn),Ec(),Ps(),ph())};gi.__playEnter=()=>{let s=document.getElementById("backdrop");s&&(s.classList.remove("open"),s.offsetWidth,requestAnimationFrame(()=>s.classList.add("open")))};gi.__setPaused=s=>{ri=!!s;let e=document.getElementById("backdrop");ri?(X_(),e&&e.classList.remove("open")):(e&&!e.classList.contains("open")&&e.classList.add("open"),ph(),Is())};function Y_(){let s=document.getElementById("canvas-wrap");if(!s)return;let e=q_();typeof e.paused=="boolean"&&(ri=e.paused);let t=new ac({antialias:!0,alpha:!0,powerPreference:"high-performance"});t.outputColorSpace=Ut,t.toneMapping=Zo,t.toneMappingExposure=1.24,t.setPixelRatio(1),t.shadowMap.enabled=!1,Kn=t;let n=s.clientWidth||430,i=s.clientHeight||470;t.setSize(n,i,!1),t.domElement.style.width="100%",t.domElement.style.height="100%",t.domElement.style.display="block",s.appendChild(t.domElement);let r=Math.min(2,t.capabilities.getMaxAnisotropy());lt=fp({maxAnisotropy:r,initialPrefs:e.prefs,mobileOptimized:!0}),lt.setAspect(n/i),e.mode&&lt.mode(e.mode,e.args,{snapCamera:!0,durationMs:0}),Ec(),Ps(),lt.compileStudio(t),lt.renderStudio(t,16,n,i),new ResizeObserver(()=>{let a=s.clientWidth,l=s.clientHeight;a>0&&l>0&&lt&&Kn&&(lt.setAspect(a/l),Kn.setSize(a,l,!1),ri||lt.renderStudio(Kn,16,a,l))}).observe(s),gi.__stageReady=!0,console.log("[astra3d] stage ready"),ri||Is()}Y_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
