const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./pupil-D6ZDOqAm.js","./habits-BQ8TxANC.js"])))=>i.map(i=>d[i]);
import{A as la,C as Tr,D as e,E as bu,F as i,I as a,L as o,N as s,O as c,P as l,S as u,T as d,b as f,c as p,f as m,k as h,w as g,x as _,y as v}from"./habits-BQ8TxANC.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var y=`attached`,b=1e3,x=1001,S=1002,C=1003,w=1004,T=1005,E=1006,D=1007,O=1008,k=1009,A=1010,j=1011,M=1012,N=1013,P=1014,F=1015,I=1016,ee=1017,te=1018,ne=1020,re=35902,ie=35899,ae=1021,L=1022,oe=1023,se=1026,ce=1027,le=1028,ue=1029,de=1030,fe=1031,pe=1033,me=33776,he=33777,ge=33778,_e=33779,ve=35840,ye=35841,be=35842,xe=35843,Se=36196,Ce=37492,we=37496,Te=37488,Ee=37489,et=37490,tt=37491,nt=37808,rt=37809,it=37810,at=37811,ot=37812,st=37813,R=37814,ct=37815,lt=37816,ut=37817,z=37818,dt=37819,ft=37820,pt=37821,mt=36492,ht=36494,gt=36495,_t=36283,vt=36284,yt=36285,bt=36286,xt=2300,St=2301,Ct=2302,wt=2303,Tt=2400,Et=2401,en=2402,tn=2500,nn=3200,rn=`srgb`,an=`srgb-linear`,on=`linear`,sn=`srgb`,cn=7680,ln=35044,un=2e3;function dn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var fn={};function pn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function mn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=mn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=mn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function hn(...e){let t=e.join(` `);t in fn||(fn[t]=!0,B(...e))}var gn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},_n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},vn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),yn=1234567,bn=Math.PI/180,xn=180/Math.PI;function Sn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(vn[e&255]+vn[e>>8&255]+vn[e>>16&255]+vn[e>>24&255]+`-`+vn[t&255]+vn[t>>8&255]+`-`+vn[t>>16&15|64]+vn[t>>24&255]+`-`+vn[n&63|128]+vn[n>>8&255]+`-`+vn[n>>16&255]+vn[n>>24&255]+vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function Cn(e,t){return(e%t+t)%t}function wn(e,t,n){return(1-n)*e+n*t}function Tn(e){return 2**Math.floor(Math.log2(e))}function En(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function er(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=En(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function tr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=En(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var nr={DEG2RAD:bn,RAD2DEG:xn,generateUUID:Sn,clamp:H,euclideanModulo:Cn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:wn,damp:function(e,t,n,r){return wn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Cn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(yn=e);let t=yn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*bn},radToDeg:function(e){return e*xn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Tn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:B(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:tr,denormalize:er},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ar.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ar.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ir.copy(this).projectOnVector(e),this.sub(ir)}reflect(e){return this.sub(ir.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ir=new W,ar=new rr,or=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return hn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(sr.makeScale(e,t)),this}rotate(e){return hn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(sr.makeRotation(-e)),this}translate(e,t){return hn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(sr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sr=new or,cr=new or().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lr=new or().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ur=function(){let e={enabled:!0,workingColorSpace:an,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=dr(e.r),e.g=dr(e.g),e.b=dr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fr(e.r),e.g=fr(e.g),e.b=fr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?on:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[an]:{primaries:t,whitePoint:r,transfer:on,toXYZ:cr,fromXYZ:lr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:r,transfer:sn,toXYZ:cr,fromXYZ:lr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),e}();function dr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var pr,mr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=dn(`canvas`)),pr.width=e.width,pr.height=e.height;let t=pr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=dn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=dr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(dr(t[e]/255)*255):t[e]=dr(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hr=0,gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_r(r[t].image)):e.push(_r(r[t]))}else e=_r(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _r(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?mr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var vr=0,yr=new W,br=class e extends _n{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=x,i=x,a=E,o=O,s=oe,c=k,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vr++}),this.uuid=Sn(),this.name=``,this.source=new gr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new or,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yr).x}get height(){return this.source.getSize(yr).y}get depth(){return this.source.getSize(yr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case b:e.x-=Math.floor(e.x);break;case x:e.x=e.x<0?0:1;break;case S:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case b:e.y-=Math.floor(e.y);break;case x:e.y=e.y<0?0:1;break;case S:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};br.DEFAULT_IMAGE=null,br.DEFAULT_MAPPING=300,br.DEFAULT_ANISOTROPY=1;var xr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sr=class extends _n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:E,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xr(0,0,e,t),this.scissorTest=!1,this.viewport=new xr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new br({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:E,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cr=class extends Sr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends br{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=C,this.minFilter=C,this.wrapR=x,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},t=class extends br{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=C,this.minFilter=C,this.wrapR=x,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Er.setFromMatrixColumn(e,0).length(),i=1/Er.setFromMatrixColumn(e,1).length(),a=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ti,e,ni)}lookAt(e,t,n){let r=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),ri.crossVectors(n,ai),ri.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),ri.crossVectors(n,ai)),ri.normalize(),ii.crossVectors(ai,ri),r[0]=ri.x,r[4]=ii.x,r[8]=ai.x,r[1]=ri.y,r[5]=ii.y,r[9]=ai.y,r[2]=ri.z,r[6]=ii.z,r[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Er.set(r[0],r[1],r[2]).length(),o=Er.set(r[4],r[5],r[6]).length(),s=Er.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ei.copy(this);let c=1/a,l=1/o,u=1/s;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=l,ei.elements[5]*=l,ei.elements[6]*=l,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=un,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=un,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new W,ei=new G,ti=new W(0,0,0),ni=new W(1,1,1),ri=new W,ii=new W,ai=new W,oi=new G,si=new rr,ci=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return oi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return si.setFromEuler(this),this.setFromQuaternion(si,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER=`XYZ`;var li=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ui=0,di=new W,fi=new rr,pi=new G,mi=new W,hi=new W,gi=new W,_i=new rr,vi=new W(1,0,0),yi=new W(0,1,0),bi=new W(0,0,1),xi={type:`added`},Si={type:`removed`},Ci={type:`childadded`,child:null},wi={type:`childremoved`,child:null},Ti=!0,Ei=!0,ea=class e extends _n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ui++}),this.uuid=Sn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new ci,r=new rr,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new or}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=Ti,this.matrixWorldAutoUpdate=Ei,this.matrixWorldNeedsUpdate=!1,this.layers=new li,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.multiply(fi),this}rotateOnWorldAxis(e,t){return fi.setFromAxisAngle(e,t),this.quaternion.premultiply(fi),this}rotateX(e){return this.rotateOnAxis(vi,e)}rotateY(e){return this.rotateOnAxis(yi,e)}rotateZ(e){return this.rotateOnAxis(bi,e)}translateOnAxis(e,t){return di.copy(e).applyQuaternion(this.quaternion),this.position.add(di.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vi,e)}translateY(e){return this.translateOnAxis(yi,e)}translateZ(e){return this.translateOnAxis(bi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mi.copy(e):mi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),hi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(hi,mi,this.up):pi.lookAt(mi,hi,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),fi.setFromRotationMatrix(pi),this.quaternion.premultiply(fi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xi),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Si),wi.child=e,this.dispatchEvent(wi),wi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xi),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hi,e,gi),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hi,_i,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ti}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ti=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ei}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Ei=e}};ea.DEFAULT_UP=new W(0,1,0);var ta=class extends ea{constructor(){super(),this.isGroup=!0,this.type=`Group`}},na={type:`move`},ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ta,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ta,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ta,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(na)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ta;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ia={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},aa={h:0,s:0,l:0},oa={h:0,s:0,l:0};function sa(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ur.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ur.workingColorSpace){return this.r=e,this.g=t,this.b=n,ur.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ur.workingColorSpace){if(e=Cn(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=sa(i,r,e+1/3),this.g=sa(i,r,e),this.b=sa(i,r,e-1/3)}return ur.colorSpaceToWorking(this,r),this}setStyle(e,t=rn){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=ia[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return ur.workingToColorSpace(ca.copy(this),e),Math.round(H(ca.r*255,0,255))*65536+Math.round(H(ca.g*255,0,255))*256+Math.round(H(ca.b*255,0,255))}getHexString(e=rn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ur.workingColorSpace){ur.workingToColorSpace(ca.copy(this),t);let n=ca.r,r=ca.g,i=ca.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ur.workingColorSpace){return ur.workingToColorSpace(ca.copy(this),t),e.r=ca.r,e.g=ca.g,e.b=ca.b,e}getStyle(e=rn){ur.workingToColorSpace(ca.copy(this),e);let t=ca.r,n=ca.g,r=ca.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(aa),this.setHSL(aa.h+e,aa.s+t,aa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(aa),e.getHSL(oa),aa.s===0&&(aa.h=oa.h),oa.s===0&&(oa.h=aa.h);let n=wn(aa.h,oa.h,t),r=wn(aa.s,oa.s,t),i=wn(aa.l,oa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ca=new K;K.NAMES=ia;var n=class extends ea{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ua=new W,da=new W,fa=new W,pa=new W,ma=new W,ha=new W,ga=new W,_a=new W,va=new W,ya=new W,ba=new xr,xa=new xr,Sa=new xr,Ca=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ua.subVectors(e,t),r.cross(ua);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ua.subVectors(r,t),da.subVectors(n,t),fa.subVectors(e,t);let a=ua.dot(ua),o=ua.dot(da),s=ua.dot(fa),c=da.dot(da),l=da.dot(fa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,pa)!==null&&pa.x>=0&&pa.y>=0&&pa.x+pa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,pa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,pa.x),s.addScaledVector(a,pa.y),s.addScaledVector(o,pa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ba.setScalar(0),xa.setScalar(0),Sa.setScalar(0),ba.fromBufferAttribute(e,t),xa.fromBufferAttribute(e,n),Sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ba,i.x),a.addScaledVector(xa,i.y),a.addScaledVector(Sa,i.z),a}static isFrontFacing(e,t,n,r){return ua.subVectors(n,t),da.subVectors(e,t),ua.cross(da).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ua.subVectors(this.c,this.b),da.subVectors(this.a,this.b),ua.cross(da).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ma.subVectors(r,n),ha.subVectors(i,n),_a.subVectors(e,n);let s=ma.dot(_a),c=ha.dot(_a);if(s<=0&&c<=0)return t.copy(n);va.subVectors(e,r);let l=ma.dot(va),u=ha.dot(va);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ma,a);ya.subVectors(e,i);let f=ma.dot(ya),p=ha.dot(ya);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ha,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ga.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ga,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ma,a).addScaledVector(ha,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wa=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ea.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ea.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ea.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ea):Ea.fromBufferAttribute(r,t),Ea.applyMatrix4(e.matrixWorld),this.expandByPoint(Ea);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Ea),Ea.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(so),co.subVectors(this.max,so),to.subVectors(e.a,so),no.subVectors(e.b,so),ro.subVectors(e.c,so),!po(fo,to,no,ro,co)))return!1;io.subVectors(no,to),ao.subVectors(ro,no),oo.subVectors(to,ro);let t=[0,-io.z,io.y,0,-ao.z,ao.y,0,-oo.z,oo.y,io.z,0,-io.x,ao.z,0,-ao.x,oo.z,0,-oo.x,-io.y,io.x,0,-ao.y,ao.x,0,-oo.y,oo.x,0];return po(t,to,no,ro,co)?(lo.crossVectors(io,ao),t=[lo.x,lo.y,lo.z],po(t,to,no,ro,co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ea).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ea).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ta[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ta[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ta[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ta[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ta[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ta[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ta[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ta[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ta)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ta=[new W,new W,new W,new W,new W,new W,new W,new W],Ea=new W,eo=new wa,to=new W,no=new W,ro=new W,io=new W,ao=new W,oo=new W,so=new W,co=new W,lo=new W,uo=new W,fo=[1,0,0,0,1,0,0,0,1];function po(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){uo.fromArray(e,a);let o=i.x*Math.abs(uo.x)+i.y*Math.abs(uo.y)+i.z*Math.abs(uo.z),s=t.dot(uo),c=n.dot(uo),l=r.dot(uo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var mo=new W,ho=new U,go=0,_o=class extends _n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:go++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ln,this.updateRanges=[],this.gpuType=F,this.version=0,this._normalizationScale=e===void 0?void 0:En(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix3(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyMatrix4(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.applyNormalMatrix(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mo.fromBufferAttribute(this,t),mo.transformDirection(e),this.setXYZ(t,mo.x,mo.y,mo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?er(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?tr(e,this.array):Math.round(e*t)}},vo=class extends _o{constructor(e,t,n){super(new Uint16Array(e),t,n)}},yo=class extends _o{constructor(e,t,n){super(new Uint32Array(e),t,n)}},bo=class extends _o{constructor(e,t,n){super(new Float32Array(e),t,n)}},xo=new wa,So=new W,Co=new W,wo=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?xo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(So,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Co)),this.expandByPoint(So.copy(e.center).sub(Co)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},To=0,Eo=new G,es=new ea,ts=new W,ns=new wa,rs=new wa,is=new W,as=new W,os=new W,ss=class e extends _n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:To++}),this.uuid=Sn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?yo:vo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new or().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Eo.makeRotationFromQuaternion(e),this.applyMatrix4(Eo),this}rotateX(e){return Eo.makeRotationX(e),this.applyMatrix4(Eo),this}rotateY(e){return Eo.makeRotationY(e),this.applyMatrix4(Eo),this}rotateZ(e){return Eo.makeRotationZ(e),this.applyMatrix4(Eo),this}translate(e,t,n){return Eo.makeTranslation(e,t,n),this.applyMatrix4(Eo),this}scale(e,t,n){return Eo.makeScale(e,t,n),this.applyMatrix4(Eo),this}lookAt(e){return es.lookAt(e),es.updateMatrix(),this.applyMatrix4(es.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new bo(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ns.setFromBufferAttribute(n),this.morphTargetsRelative?(as.addVectors(this.boundingBox.min,ns.min),os.addVectors(this.boundingBox.max,ns.max),this.boundingBox.expandByPoint(as),this.boundingBox.expandByPoint(os)):(this.boundingBox.expandByPoint(ns.min),this.boundingBox.expandByPoint(ns.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(ns.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];rs.setFromBufferAttribute(n),this.morphTargetsRelative?(as.addVectors(ns.min,rs.min),os.addVectors(ns.max,rs.max),ns.expandByPoint(as),ns.expandByPoint(os)):(ns.expandByPoint(rs.min),ns.expandByPoint(rs.max))}ns.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)is.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(is));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)is.fromBufferAttribute(a,t),o&&(ts.fromBufferAttribute(e,t),is.add(ts)),r=Math.max(r,n.distanceToSquared(is))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new _o(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new _o(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)is.fromBufferAttribute(e,t),is.normalize(),e.setXYZ(t,is.x,is.y,is.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new _o(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},cs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ln,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ls(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ls(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ls(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Sn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var us=new W,ds=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:En(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix4(e),this.setXYZ(t,us.x,us.y,us.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyNormalMatrix(e),this.setXYZ(t,us.x,us.y,us.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.transformDirection(e),this.setXYZ(t,us.x,us.y,us.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){pn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new _o(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?er(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?tr(e,this.data.array):Math.round(e*t)}},fs=new W,ps=new W,ms=new or,hs=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fs.subVectors(n,t).cross(ps.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fs),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ms.getNormalMatrix(e),r=this.coplanarPoint(fs).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gs=0,_s=class extends _n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gs++}),this.uuid=Sn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cn,this.stencilZFail=cn,this.stencilZPass=cn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new hs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},vs=new W,ys=new W,bs=new W,xs=new W,Ss=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,t),vs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ys.copy(e).add(t).multiplyScalar(.5),bs.copy(t).sub(e).normalize(),xs.copy(this.origin).sub(ys);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bs),o=xs.dot(this.direction),s=-xs.dot(bs),c=xs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ys).addScaledVector(bs,d),f}intersectSphere(e,t){if(e.radius<0)return null;vs.subVectors(e.center,this.origin);let n=vs.dot(this.direction),r=vs.dot(vs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,ae=M-F*N,L=ie*re-ae*ne,oe=ee*ae-te*ie,se=ne*te-re*ee;if(r){if(L<0||oe<0||se<0)return null}else if((L<0||oe<0||se<0)&&(L>0||oe>0||se>0))return null;let ce=L+oe+se;if(ce===0)return null;let le=I*(L*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cs=class extends _s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ws=new G,Ts=new Ss,Es=new wo,ec=new W,tc=new W,nc=new W,rc=new W,ic=new W,ac=new W,oc=new W,sc=new U,cc=new U,lc=new U,uc=new xr,dc=new xr,fc=new W,pc=new W,mc=class extends ea{constructor(e=new ss,t=new Cs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){dc.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(uc.fromBufferAttribute(a[e],t),o?dc.addScaledVector(uc,r):dc.addScaledVector(uc.sub(n),r))}n.add(dc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(i),Ts.copy(e.ray).recast(e.near),Es.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(Es,ec)===null||Ts.origin.distanceToSquared(ec)>(e.far-e.near)**2)||(ws.copy(i).invert(),Ts.copy(e.ray).applyMatrix4(ws),(n.boundingBox===null||Ts.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=hc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=hc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=hc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=hc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function hc(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,tc),e.getVertexAttribute(`position`,c,nc),e.getVertexAttribute(`position`,l,rc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;pc.copy(s),pc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(pc);return c<n.near||c>n.far?null:{distance:c,point:pc.clone(),object:e}}(e,t,n,r,tc,nc,rc,fc);if(u){let t=new W;Ca.getBarycoord(fc,tc,nc,rc,t),i&&(e.getVertexAttribute(`uv`,s,sc),e.getVertexAttribute(`uv`,c,cc),e.getVertexAttribute(`uv`,l,lc),u.uv=new U().addScaledVector(sc,t.x).addScaledVector(cc,t.y).addScaledVector(lc,t.z)),a&&(e.getVertexAttribute(`uv1`,s,sc),e.getVertexAttribute(`uv1`,c,cc),e.getVertexAttribute(`uv1`,l,lc),u.uv1=new U().addScaledVector(sc,t.x).addScaledVector(cc,t.y).addScaledVector(lc,t.z)),o&&(e.getVertexAttribute(`normal`,s,ic),e.getVertexAttribute(`normal`,c,ac),e.getVertexAttribute(`normal`,l,oc),u.normal=new W().addScaledVector(ic,t.x).addScaledVector(ac,t.y).addScaledVector(oc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};Ca.getNormal(tc,nc,rc,n.normal),u.face=n,u.barycoord=t}return u}var gc=new xr,_c=new xr,vc=new xr,yc=new xr,bc=new xr,xc=new W,Sc=new wo,Cc=new G,wc=new Ss,Tc=class extends mc{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=y,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xc),this.boundingBox.expandByPoint(xc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,xc),this.boundingSphere.expandByPoint(xc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sc.copy(this.boundingSphere),Sc.applyMatrix4(r),e.ray.intersectsSphere(Sc)!==!1&&(Cc.copy(r).invert(),wc.copy(e.ray).applyMatrix4(Cc),this.boundingBox===null||wc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,wc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(bc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,bc),n.x=bc.x,n.y=bc.y,n.z=bc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():B(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;_c.fromBufferAttribute(r.attributes.skinIndex,e),vc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(gc.copy(t),t.set(0,0,0,0)):(gc.set(t.x,t.y,t.z,1),t.set(0,0,0)),gc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=vc.getComponent(e);if(r!==0){let i=_c.getComponent(e);yc.copy(gc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(yc,r)}}return t.isVector4&&(t.w=gc.w),t.applyMatrix4(this.bindMatrixInverse)}},Ec=class extends ea{constructor(){super(),this.isBone=!0,this.type=`Bone`}},el=class extends br{constructor(e=null,t=1,n=1,r,i,a,o,s,c=C,l=C,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tl=new G,nl=new G,rl=class e{constructor(e=[],t=[]){this.uuid=Sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){B(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:nl;tl.multiplyMatrices(i,t[r]),tl.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new el(t,e,e,oe,F);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(B(`Skeleton: No bone found with UUID:`,r),i=new Ec),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},il=class extends _o{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},al=new G,ol=new G,sl=[],cl=new wa,ll=new G,ul=new mc,dl=new wo,fl=class extends mc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new il(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ll)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,al),cl.copy(e.boundingBox).applyMatrix4(al),this.boundingBox.union(cl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,al),dl.copy(e.boundingSphere).applyMatrix4(al),this.boundingSphere.union(dl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ul.geometry=this.geometry,ul.material=this.material,ul.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dl.copy(this.boundingSphere),dl.applyMatrix4(n),e.ray.intersectsSphere(dl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,al),ol.multiplyMatrices(n,al),ul.matrixWorld=ol,ul.raycast(e,sl);for(let e=0,n=sl.length;e<n;e++){let n=sl[e];n.instanceId=i,n.object=this,t.push(n)}sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new il(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new el(new Float32Array(r*this.count),r,this.count,le,F));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pl=new wo,ml=new U(.5,.5),hl=new W,gl=class{constructor(e=new hs,t=new hs,n=new hs,r=new hs,i=new hs,a=new hs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pl)}intersectsSprite(e){return pl.center.set(0,0,0),pl.radius=.7071067811865476+ml.distanceTo(e.center),pl.applyMatrix4(e.matrixWorld),this.intersectsSphere(pl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(hl.x=r.normal.x>0?e.max.x:e.min.x,hl.y=r.normal.y>0?e.max.y:e.min.y,hl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(hl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_l=new G,vl=class e{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];_l.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new gl),n[e].setFromProjectionMatrix(_l,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new gl),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},yl=class extends _s{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bl=new W,xl=new W,Sl=new G,Cl=new Ss,wl=new wo,Tl=new W,El=new W,eu=class extends ea{constructor(e=new ss,t=new yl){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)bl.fromBufferAttribute(t,e-1),xl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=bl.distanceTo(xl);e.setAttribute(`lineDistance`,new bo(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(r),wl.radius+=i,e.ray.intersectsSphere(wl)===!1)return;Sl.copy(r).invert(),Cl.copy(e.ray).applyMatrix4(Sl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=tu(this,e,Cl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=tu(this,e,Cl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=tu(this,e,Cl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=tu(this,e,Cl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function tu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(bl.fromBufferAttribute(s,i),xl.fromBufferAttribute(s,a),n.distanceSqToSegment(bl,xl,Tl,El)>r)return;Tl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Tl);if(!(c<t.near||c>t.far))return{distance:c,point:El.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var nu=new W,ru=new W,iu=class extends eu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)nu.fromBufferAttribute(t,e),ru.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+nu.distanceTo(ru);e.setAttribute(`lineDistance`,new bo(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},au=class extends eu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ou=class extends _s{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},su=new G,cu=new Ss,lu=new wo,uu=new W,du=class extends ea{constructor(e=new ss,t=new ou){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lu.copy(n.boundingSphere),lu.applyMatrix4(r),lu.radius+=i,e.ray.intersectsSphere(lu)===!1)return;su.copy(r).invert(),cu.copy(e.ray).applyMatrix4(su);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);uu.fromBufferAttribute(l,n),fu(uu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)uu.fromBufferAttribute(l,a),fu(uu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fu(e,t,n,r,i,a,o){let s=cu.distanceSqToPoint(e);if(s<n){let n=new W;cu.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var pu=class extends br{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mu=class extends br{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hu=class extends br{constructor(e,t,n=P,r,i,a,o=C,s=C,c,l=se,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gu=class extends hu{constructor(e,t=P,n=301,r,i,a=C,o=C,s,c=se){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_u=class extends br{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vu=class e extends ss{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new bo(c,3)),this.setAttribute(`normal`,new bo(l,3)),this.setAttribute(`uv`,new bo(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yu=class e extends ss{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new bo(u,3)),this.setAttribute(`normal`,new bo(d,3)),this.setAttribute(`uv`,new bo(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},r=class e extends ss{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=H(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new bo(a,3)),this.setAttribute(`uv`,new bo(o,2)),this.setAttribute(`normal`,new bo(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},xu=class e extends ss{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new bo(p,3)),this.setAttribute(`normal`,new bo(m,3)),this.setAttribute(`uv`,new bo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Su=class e extends ss{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new bo(p,3)),this.setAttribute(`normal`,new bo(m,3)),this.setAttribute(`uv`,new bo(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Cu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tu(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wu(e){let t={};for(let n=0;n<e.length;n++){let r=Cu(e[n]);for(let e in r)t[e]=r[e]}return t}function Tu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Eu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ur.workingColorSpace}var ed={clone:Cu,merge:wu},td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rd=class extends _s{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cu(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new xr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new or().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},id=class extends rd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ad=class extends _s{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},od=class extends ad{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return H(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hn(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},sd=class extends _s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=nn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cd=class extends _s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ld(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ud(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function dd(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function fd(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var pd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},md=class extends pd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tt,endingEnd:Tt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Et:i=e,o=2*t-n;break;case en:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Et:a=e,s=2*n-t;break;case en:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},hd=class extends pd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},gd=class extends pd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},_d=class extends pd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=bd(n,t,g,y,r);i[p]=vd(x,o,_,b,m)}return i}};function vd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function yd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function bd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=vd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=yd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var xd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ld(t,this.TimeBufferType),this.values=ld(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ld(e.times,Array),values:ld(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ud(e.settings)&&(n.settings={inTangents:ld(e.settings.inTangents,Array),outTangents:ld(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _d(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xt:t=this.InterpolantFactoryMethodDiscrete;break;case St:t=this.InterpolantFactoryMethodLinear;break;case Ct:t=this.InterpolantFactoryMethodSmooth;break;case wt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xt;case this.InterpolantFactoryMethodLinear:return St;case this.InterpolantFactoryMethodSmooth:return Ct;case this.InterpolantFactoryMethodBezier:return wt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ud(this.settings)&&(Sd(this.settings.inTangents,e),Sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ud(this.settings)&&(Cd(this.settings.inTangents,e),Cd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ud(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Sd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Cd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}xd.prototype.ValueTypeName=``,xd.prototype.TimeBufferType=Float32Array,xd.prototype.ValueBufferType=Float32Array,xd.prototype.DefaultInterpolation=St;var wd=class extends xd{constructor(e,t,n){super(e,t,n)}};wd.prototype.ValueTypeName=`bool`,wd.prototype.ValueBufferType=Array,wd.prototype.DefaultInterpolation=xt,wd.prototype.InterpolantFactoryMethodLinear=void 0,wd.prototype.InterpolantFactoryMethodSmooth=void 0;var Td=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}};Td.prototype.ValueTypeName=`color`;var Ed=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}};Ed.prototype.ValueTypeName=`number`;var ef=class extends pd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)rr.slerpFlat(i,0,a,c-o,a,c,s);return i}},tf=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ef(this.times,this.values,this.getValueSize(),e)}};tf.prototype.ValueTypeName=`quaternion`,tf.prototype.InterpolantFactoryMethodSmooth=void 0;var nf=class extends xd{constructor(e,t,n){super(e,t,n)}};nf.prototype.ValueTypeName=`string`,nf.prototype.ValueBufferType=Array,nf.prototype.DefaultInterpolation=xt,nf.prototype.InterpolantFactoryMethodLinear=void 0,nf.prototype.InterpolantFactoryMethodSmooth=void 0;var rf=class extends xd{constructor(e,t,n,r){super(e,t,n,r)}};rf.prototype.ValueTypeName=`vector`;var af=class{constructor(e=``,t=-1,n=[],r=tn){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(of(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(xd.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=dd(o);o=fd(o,1,c),s=fd(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Ed(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function of(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Ed;case`vector`:case`vector2`:case`vector3`:case`vector4`:return rf;case`color`:return Td;case`quaternion`:return tf;case`bool`:case`boolean`:return wd;case`string`:return nf}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),ud(e.settings)&&(n.settings={inTangents:ld(e.settings.inTangents,Float32Array),outTangents:ld(e.settings.outTangents,Float32Array)}),n}var sf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(cf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!cf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function cf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var lf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},uf=class{constructor(e){this.manager=e===void 0?lf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};uf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var df={},ff=class extends Error{constructor(e,t){super(e),this.response=t}},pf=class extends uf{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=sf.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(df[e]!==void 0){df[e].push({onLoad:t,onProgress:n,onError:r});return}df[e]=[],df[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&B(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=df[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ff(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{sf.add(`file:${e}`,t);let n=df[e];delete df[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=df[e];if(n===void 0)throw this.manager.itemError(e),t;delete df[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},mf=new WeakMap,hf=class extends uf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=sf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=mf.get(a);e===void 0&&(e=[],mf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=dn(`img`);function s(){l(),t&&t(this);let n=mf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}mf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),sf.remove(`image:${e}`);let n=mf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}mf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},gf=class extends uf{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new el,o=new pf(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?V(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new el;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?x:t.wrapS,e.wrapT=t.wrapT===void 0?x:t.wrapT,e.magFilter=t.magFilter===void 0?E:t.magFilter,e.minFilter=t.minFilter===void 0?E:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=O),t.mipmapCount===1&&(e.minFilter=E),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},_f=class extends uf{constructor(e){super(e)}load(e,t,n,r){let i=new br,a=new hf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},vf=class extends ea{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yf=new G,bf=new W,xf=new W,Sf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=k,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gl,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new xr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bf.setFromMatrixPosition(e.matrixWorld),t.position.copy(bf),xf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cf=new W,wf=new rr,Tf=new W,Ef=class extends ea{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cf,wf,Tf),Tf.x===1&&Tf.y===1&&Tf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cf,wf,Tf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Cf,wf,Tf),Tf.x===1&&Tf.y===1&&Tf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cf,wf,Tf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ep=new W,tp=new U,np=new U,rp=class extends Ef{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xn*2*Math.atan(Math.tan(bn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ep.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ep.x,ep.y).multiplyScalar(-e/ep.z),ep.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ep.x,ep.y).multiplyScalar(-e/ep.z)}getViewSize(e,t){return this.getViewBounds(e,tp,np),t.subVectors(np,tp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ip=class extends Sf{constructor(){super(new rp(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ap=class extends vf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(ea.DEFAULT_UP),this.updateMatrix(),this.target=new ea,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ip}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},op=class extends Sf{constructor(){super(new rp(90,1,.5,500)),this.isPointLightShadow=!0}},sp=class extends vf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new op}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cp=class extends Ef{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lp=class extends Sf{constructor(){super(new cp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},up=class extends vf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ea.DEFAULT_UP),this.updateMatrix(),this.target=new ea,this.shadow=new lp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},dp=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},fp=class extends ss{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},pp=new WeakMap,mp=class extends uf{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&B(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&B(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=sf.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{pp.has(a)===!0?(r&&r(pp.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return sf.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),pp.set(s,t),sf.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});sf.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},hp=-90,gp=1,_p=class extends ea{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rp(hp,gp,e,t);r.layers=this.layers,this.add(r);let i=new rp(hp,gp,e,t);i.layers=this.layers,this.add(i);let a=new rp(hp,gp,e,t);a.layers=this.layers,this.add(a);let o=new rp(hp,gp,e,t);o.layers=this.layers,this.add(o);let s=new rp(hp,gp,e,t);s.layers=this.layers,this.add(s);let c=new rp(hp,gp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vp=class extends rp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yp=RegExp(`[\\[\\]\\.:\\/]`,`g`),bp=`[^\\[\\]\\.:\\/]`,xp=`((?:WC+[\\/:])*)`.replace(`WC`,bp),Sp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bp),Cp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bp),wp=RegExp(`^`+xp+`([^\\[\\]:\\/]+)?`+Sp+Cp+`$`),Tp=[`material`,`materials`,`bones`,`map`],Ep=[`__proto__`,`constructor`,`prototype`],em=class{constructor(e,t,n){let r=n||tm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(yp,``)}static parseTrackName(e){let t=wp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Tp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Ep.includes(r)||Ep.includes(n.objectIndex)||Ep.includes(i)||Ep.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tm.Composite=em,tm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},tm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},tm.prototype.GetterByBindingType=[tm.prototype._getValue_direct,tm.prototype._getValue_array,tm.prototype._getValue_arrayElement,tm.prototype._getValue_toArray],tm.prototype.SetterByBindingTypeAndVersioning=[[tm.prototype._setValue_direct,tm.prototype._setValue_direct_setNeedsUpdate,tm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tm.prototype._setValue_array,tm.prototype._setValue_array_setNeedsUpdate,tm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tm.prototype._setValue_arrayElement,tm.prototype._setValue_arrayElement_setNeedsUpdate,tm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tm.prototype._setValue_fromArray,tm.prototype._setValue_fromArray_setNeedsUpdate,tm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nm=new G,rm=class{constructor(e,t,n=0,r=1/0){this.ray=new Ss(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new li,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return nm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nm),this}intersectObject(e,t=!0,n=[]){return am(e,this,n,t),n.sort(im),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)am(e[r],this,n,t);return n.sort(im),n}};function im(e,t){return e.distance-t.distance}function am(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)am(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var om=function(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}(),sm=class{static toHalfFloat(e){return function(e){Math.abs(e)>65504&&B(`DataUtils.toHalfFloat(): Value out of range.`),e=H(e,-65504,65504),om.floatView[0]=e;let t=om.uint32View[0],n=t>>23&511;return om.baseTable[n]+((t&8388607)>>om.shiftTable[n])}(e)}static fromHalfFloat(e){return function(e){let t=e>>10;return om.uint32View[0]=om.mantissaTable[om.offsetTable[t]+(e&1023)]+om.exponentTable[t],om.floatView[0]}(e)}};function cm(e,t,n,r){let i=function(e){switch(e){case k:case A:return{byteLength:1,components:1};case M:case j:case I:return{byteLength:2,components:1};case ee:case te:return{byteLength:2,components:4};case P:case N:case F:return{byteLength:4,components:1};case re:case ie:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ae:return e*t;case le:case ue:return e*t/i.components*i.byteLength;case de:case fe:return e*t*2/i.components*i.byteLength;case L:return e*t*3/i.components*i.byteLength;case oe:case pe:return e*t*4/i.components*i.byteLength;case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ge:case _e:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:case xe:return Math.max(e,16)*Math.max(t,8)/4;case ve:case be:return Math.max(e,8)*Math.max(t,8)/2;case Se:case Ce:case Te:case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case we:case et:case tt:case nt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case it:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case at:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ot:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case st:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case R:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ct:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case lt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ut:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case z:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case dt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ft:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case pt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case mt:case ht:case gt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case _t:case vt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case yt:case bt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function lm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function um(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var dm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},fm=class extends Cr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vu(5,5,5),i=new rd({name:`CubemapFromEquirect`,uniforms:Cu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new mc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=E),new _p(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},pm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _p(1,10,null),this._boxMesh=new mc(new vu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_m(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mm(e,t,n){return new fm(e,{minFilter:O,generateMipmaps:t,type:I,colorSpace:an,depthBuffer:n})}function hm(e,t,n){return new rd({name:e,uniforms:t,vertexShader:dm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gm(e){return hm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _m(e){return hm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vm=256,ym=256,bm=512,xm=class{constructor(e){this._cubeMapGenerator=new pm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Tn(6/i),16),vm),o=Math.min(2*a,ym),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=mm(a,!1,!1),n.texture.minFilter=E);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tn(n),ym),bm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},q={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new or},alphaMap:{value:null},alphaMapTransform:{value:new or},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new or}},envmap:{envMap:{value:null},envMapRotation:{value:new or},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new or}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new or}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new or},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new or},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new or},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new or}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new or}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new or}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new or},alphaTest:{value:0},uvTransform:{value:new or}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new or},alphaMap:{value:null},alphaMapTransform:{value:new or},alphaTest:{value:0}}},Sm={basic:{uniforms:wu([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.fog]),vertexShader:dm.meshbasic_vert,fragmentShader:dm.meshbasic_frag},lambert:{uniforms:wu([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:dm.meshlambert_vert,fragmentShader:dm.meshlambert_frag},phong:{uniforms:wu([q.common,q.specularmap,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.fog,q.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dm.meshphong_vert,fragmentShader:dm.meshphong_frag},standard:{uniforms:wu([q.common,q.envmap,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.roughnessmap,q.metalnessmap,q.fog,q.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dm.meshphysical_vert,fragmentShader:dm.meshphysical_frag},toon:{uniforms:wu([q.common,q.aomap,q.lightmap,q.emissivemap,q.bumpmap,q.normalmap,q.displacementmap,q.gradientmap,q.fog,q.lights,{emissive:{value:new K(0)}}]),vertexShader:dm.meshtoon_vert,fragmentShader:dm.meshtoon_frag},matcap:{uniforms:wu([q.common,q.bumpmap,q.normalmap,q.displacementmap,q.fog,{matcap:{value:null}}]),vertexShader:dm.meshmatcap_vert,fragmentShader:dm.meshmatcap_frag},points:{uniforms:wu([q.points,q.fog]),vertexShader:dm.points_vert,fragmentShader:dm.points_frag},dashed:{uniforms:wu([q.common,q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dm.linedashed_vert,fragmentShader:dm.linedashed_frag},depth:{uniforms:wu([q.common,q.displacementmap]),vertexShader:dm.depth_vert,fragmentShader:dm.depth_frag},normal:{uniforms:wu([q.common,q.bumpmap,q.normalmap,q.displacementmap,{opacity:{value:1}}]),vertexShader:dm.meshnormal_vert,fragmentShader:dm.meshnormal_frag},sprite:{uniforms:wu([q.sprite,q.fog]),vertexShader:dm.sprite_vert,fragmentShader:dm.sprite_frag},background:{uniforms:{uvTransform:{value:new or},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dm.background_vert,fragmentShader:dm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new or}},vertexShader:dm.backgroundCube_vert,fragmentShader:dm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dm.cube_vert,fragmentShader:dm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dm.equirect_vert,fragmentShader:dm.equirect_frag},distance:{uniforms:wu([q.common,q.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dm.distance_vert,fragmentShader:dm.distance_frag},shadow:{uniforms:wu([q.lights,q.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:dm.shadow_vert,fragmentShader:dm.shadow_frag}};Sm.physical={uniforms:wu([Sm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new or},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new or},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new or},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new or},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new or},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new or},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new or},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new or},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new or},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new or},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new or},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new or},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new or}}]),vertexShader:dm.meshphysical_vert,fragmentShader:dm.meshphysical_frag};var Cm={r:0,b:0,g:0},wm=new G,Tm=new or;Tm.set(-1,0,0,0,1,0,0,0,1);function Em(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new xm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Cm,Eu(e)),n.buffers.color.setClear(Cm.r,Cm.g,Cm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new mc(new vu(1,1,1),new rd({name:`BackgroundCubeMaterial`,uniforms:Cu(Sm.backgroundCube.uniforms),vertexShader:Sm.backgroundCube.vertexShader,fragmentShader:Sm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tm),l.material.toneMapped=ur.getTransfer(i.colorSpace)!==sn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new mc(new xu(2,2),new rd({name:`BackgroundMaterial`,uniforms:Cu(Sm.background.uniforms),vertexShader:Sm.background.vertexShader,fragmentShader:Sm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ur.getTransfer(i.colorSpace)!==sn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function eh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function th(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function nh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function rh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new hs,s=new or,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ih=256,ah=3,oh=20,sh=256,ch=16,lh=3,uh=new W,dh=new K,fh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=uh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(dh));let h=new _p(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ih,Tn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ih:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mm(e,!1,!1),n=Math.log2(e)-ah;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sh}u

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
	`),this._integrationMaterial=hm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ch}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ch);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-lh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(sh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oh}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ph(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new fh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new fh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new fm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function mh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&hn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function hh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?yo:vo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function gh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function _h(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function vh(e,t,n){let r=new WeakMap,i=new xr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new wr(h,p,m,u);g.type=F,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function yh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var bh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function xh(e,t,n,r,i,a){let o=new Cr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ss;u.setAttribute(`position`,new bo([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new bo([0,2,0,0,2,0],2));let d=new id({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new mc(u,d),p=new cp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Cr(t,n,{type:I,depthBuffer:!1,stencilBuffer:!1}),c=new Cr(t,n,{type:I,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hu(t,n),a===!0&&(l.format=ce,l.type=ne)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ur.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=bh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Sh=new br,Ch=new hu(1,1),wh=new gu(1),Th=new wr,Eh=new t,eg=new pu,tg=[],ng=[],rg=new Float32Array(16),ig=new Float32Array(9),ag=new Float32Array(4);function og(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=tg[i];if(a===void 0&&(a=new Float32Array(i),tg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function sg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function cg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function lg(e,t){let n=ng[t];n===void 0&&(n=new Int32Array(t),ng[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ug(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sg(n,t))return;e.uniform2fv(this.addr,t),cg(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(sg(n,t))return;e.uniform3fv(this.addr,t),cg(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sg(n,t))return;e.uniform4fv(this.addr,t),cg(n,t)}}function mg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cg(n,t)}else{if(sg(n,r))return;ag.set(r),e.uniformMatrix2fv(this.addr,!1,ag),cg(n,r)}}function hg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cg(n,t)}else{if(sg(n,r))return;ig.set(r),e.uniformMatrix3fv(this.addr,!1,ig),cg(n,r)}}function gg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(sg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cg(n,t)}else{if(sg(n,r))return;rg.set(r),e.uniformMatrix4fv(this.addr,!1,rg),cg(n,r)}}function _g(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sg(n,t))return;e.uniform2iv(this.addr,t),cg(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sg(n,t))return;e.uniform3iv(this.addr,t),cg(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sg(n,t))return;e.uniform4iv(this.addr,t),cg(n,t)}}function xg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(sg(n,t))return;e.uniform2uiv(this.addr,t),cg(n,t)}}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(sg(n,t))return;e.uniform3uiv(this.addr,t),cg(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(sg(n,t))return;e.uniform4uiv(this.addr,t),cg(n,t)}}function Tg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Eg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Tg(Ch):Sh,n.setTexture2D(t||a,i)}function e_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Eh,i)}function t_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Tg(wh):eg,n.setTextureCube(t||a,i)}function n_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Th,i)}function r_(e,t){e.uniform1fv(this.addr,t)}function i_(e,t){let n=og(t,this.size,2);e.uniform2fv(this.addr,n)}function a_(e,t){let n=og(t,this.size,3);e.uniform3fv(this.addr,n)}function o_(e,t){let n=og(t,this.size,4);e.uniform4fv(this.addr,n)}function s_(e,t){let n=og(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function c_(e,t){let n=og(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function l_(e,t){let n=og(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function u_(e,t){e.uniform1iv(this.addr,t)}function d_(e,t){e.uniform2iv(this.addr,t)}function f_(e,t){e.uniform3iv(this.addr,t)}function p_(e,t){e.uniform4iv(this.addr,t)}function m_(e,t){e.uniform1uiv(this.addr,t)}function h_(e,t){e.uniform2uiv(this.addr,t)}function g_(e,t){e.uniform3uiv(this.addr,t)}function __(e,t){e.uniform4uiv(this.addr,t)}function v_(e,t,n){let r=this.cache,i=t.length,a=lg(n,i),o;sg(r,a)||(e.uniform1iv(this.addr,a),cg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Tg(Ch):Sh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function y_(e,t,n){let r=this.cache,i=t.length,a=lg(n,i);sg(r,a)||(e.uniform1iv(this.addr,a),cg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Eh,a[e])}function b_(e,t,n){let r=this.cache,i=t.length,a=lg(n,i),o;sg(r,a)||(e.uniform1iv(this.addr,a),cg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Tg(wh):eg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function x_(e,t,n){let r=this.cache,i=t.length,a=lg(n,i);sg(r,a)||(e.uniform1iv(this.addr,a),cg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Th,a[e])}var S_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return hg;case 35676:return gg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return yg;case 35669:case 35673:return bg;case 5125:return xg;case 36294:return Sg;case 36295:return Cg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return n_}}(t.type)}},C_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return r_;case 35664:return i_;case 35665:return a_;case 35666:return o_;case 35674:return s_;case 35675:return c_;case 35676:return l_;case 5124:case 35670:return u_;case 35667:case 35671:return d_;case 35668:case 35672:return f_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return h_;case 36295:return g_;case 36296:return __;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return b_;case 36289:case 36303:case 36311:case 36292:return x_}}(t.type)}},w_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},T_=/(\w+)(\])?(\[|\.)?/g;function E_(e,t){e.seq.push(t),e.map[t.id]=t}function e1(e,t,n){let r=e.name,i=r.length;for(T_.lastIndex=0;;){let a=T_.exec(r),o=T_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){E_(n,l===void 0?new S_(s,e,t):new C_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new w_(s),E_(n,e)),n=e}}}var t1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);e1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function n1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var r1=37297,i1=0,a1=new or;function o1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var s1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},c1=new W;function l1(e){return e!==``}function u1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function d1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function p1(e){return e.replace(f1,m1)}function m1(e,t){let n=dm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return p1(n)}var h1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g1(e){return e.replace(h1,_1)}function _1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function v1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var y1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},b1={302:`ENVMAP_MODE_REFRACTION`},x1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function S1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return y1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:b1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:x1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(l1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(l1).join(`
`)).length>0&&(g+=`
`)):(h=[v1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(l1).join(`
`),g=[v1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:dm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=s1[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,dm.colorspace_pars_fragment,function(e,t){let n=function(e){ur._getMatrix(a1,ur.workingColorSpace,e);let t=`mat3( ${a1.elements.map(e=>e.toFixed(4))} )`;switch(ur.getTransfer(e)){case on:return[t,`LinearTransferOETF`];case sn:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ur.getLuminanceCoefficients(c1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${c1.x.toFixed(4)}, ${c1.y.toFixed(4)}, ${c1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(l1).join(`
`)),o=p1(o),o=u1(o,n),o=d1(o,n),s=p1(s),s=u1(s,n),s=d1(s,n),o=g1(o),s=g1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=n1(i,i.VERTEX_SHADER,v),x=n1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=o1(i,b,`vertex`),n=o1(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new t1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,r1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=i1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var C1=0,w1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new T1(e),t.set(e,n)),n}},T1=class{constructor(e){this.id=C1++,this.code=e,this.usedTimes=0}};function E1(e,t,n,r,i,a){let o=new li,s=new w1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=Sm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,te=ee&&x.isPMREMTexture===!0,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,L=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,at=!!i.alphaMap,ot=i.alphaTest>0,st=!!i.alphaHash,R=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ut={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ur.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapPMREM:te,envMapMaxLod:te?lt.length-1:null,envMapSize:te?lt[0].width:null,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:L,emissiveMap:oe,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:at,alphaTest:ot,alphaHash:st,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ne&&p(i.aoMap.channel),lightMapUv:re&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:ae&&p(i.normalMap.channel),displacementMapUv:L&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:at&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||at),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&ur.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&ur.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:R&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(R&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=Sm[t];n=ed.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new S1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function e0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function t0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function n0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function r0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||t0),r.length>1&&r.sort(t||n0),i.length>1&&i.sort(t||n0)}}}function i0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new r0,e.set(t,[i])):n>=r.length?(i=new r0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function a0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new K};break;case`SpotLight`:n={position:new W,direction:new W,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var o0=0;function s0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function c0(e){let t=new a0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(s0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=q.LTC_FLOAT_1,r.rectAreaLTC2=q.LTC_FLOAT_2):(r.rectAreaLTC1=q.LTC_HALF_1,r.rectAreaLTC2=q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=o0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function l0(e){let t=new c0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function u0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new l0(e),t.set(n,[a])):r>=i.length?(a=new l0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var d0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f0=`uniform sampler2D shadow_pass;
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
}`,p0=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],m0=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],h0=new G,g0=new W,_0=new W;function v0(e,t,n){let r=new gl,i=new U,a=new U,o=new xr,s=new sd,c=new cd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new rd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:d0,fragmentShader:f0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ss;m.setAttribute(`position`,new _o(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new mc(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Cr(i.x,i.y,{format:de,type:I,minFilter:E,magFilter:E,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new hu(i.x,i.y,F),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=se,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=C,d.map.depthTexture.magFilter=C}else l.isPointLight?(d.map=new fm(i.x),d.map.depthTexture=new gu(i.x,P)):(d.map=new Cr(i.x,i.y),d.map.depthTexture=new hu(i.x,i.y,P)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=se,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=E,d.map.depthTexture.magFilter=E):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=C,d.map.depthTexture.magFilter=C);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),g0.setFromMatrixPosition(l.matrixWorld),e.position.copy(g0),_0.copy(e.position),_0.add(p0[t]),e.up.copy(m0[t]),e.lookAt(_0),e.updateMatrixWorld(),n.makeTranslation(-g0.x,-g0.y,-g0.z),h0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(h0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Cr(i.x,i.y,{format:de,type:I}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function y0(e,t){let n=new function(){let t=!1,n=new xr,r=null,i=new xr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):ae(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=gn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):ae(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new xr().fromArray(F),te=new xr().fromArray(I);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ie(e.CULL_FACE),se(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ae(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ae(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(L[n],L[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ae(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ae(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:ae,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ae(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):ae(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):ae(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function b0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):dn(`canvas`)}function v(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?on:ur.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function P(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function F(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function I(e){te(e.target)}function ee(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,I),F(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ne(t){t.removeEventListener(`dispose`,ee),F(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ie=0;function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function L(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=de(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ur.getPrimaries(ur.workingColorSpace),r=o.colorSpace===``?null:ur.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=xe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),b=j(o.internalFormat,g,_,o.normalized,o.colorSpace),x=o.isVideoTexture!==!0,S=u.__version===void 0||c===!0,C=l.dataReady,w=N(o,h),T;if(ue(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(b=M(o.format===ce,o.type),S){if(x)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,b,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,h.width,h.height,0,g,_,null)}}else if(f){x&&S&&n.texStorage2D(e.TEXTURE_CUBE_MAP,w,b,h.width,h.height);for(let t=0;t<6;t++){T=m[t].mipmaps;for(let r=0;r<T.length;r++){let i=T[r];o.format===1023?x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):x?C&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,b,i.width,i.height,0,i.data)}}}else{if(T=o.mipmaps,x&&S){T.length>0&&w++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,w,b,t.width,t.height)}for(let t=0;t<6;t++)if(p){x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<T.length;r++){let i=T[r].image[t].image;x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,i.width,i.height,0,g,_,i.data)}}else{x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,b,g,_,m[t]);for(let r=0;r<T.length;r++){let i=T[r];x?C&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,b,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let oe={[b]:e.REPEAT,[x]:e.CLAMP_TO_EDGE,[S]:e.MIRRORED_REPEAT},se={[C]:e.NEAREST,[w]:e.NEAREST_MIPMAP_NEAREST,[T]:e.NEAREST_MIPMAP_LINEAR,[E]:e.LINEAR,[D]:e.LINEAR_MIPMAP_NEAREST,[O]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&hn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=C,s=s!==1003&&s!==1006&&a.mipmaps.length>0?w:C),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,I),P(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=de(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ur.getPrimaries(ur.workingColorSpace),r=o.colorSpace===``?null:ur.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=xe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=j(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ue(c,o);let g,_=o.mipmaps,b=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,S=u.dataReady,C=N(o,r);if(o.isDepthTexture)h=M(o.format===ce,o.type),x&&(b?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){b&&x&&n.texStorage2D(e.TEXTURE_2D,C,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else b?(x&&n.texStorage2D(e.TEXTURE_2D,C,h,r.width,r.height),S&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){b&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(b){if(S){if(o.layerUpdates.size>0){let r=cm(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else b?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{b&&x&&n.texStorage2D(e.TEXTURE_2D,C,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):b?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(b){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,h,r.width,r.height,r.depth),S){if(o.layerUpdates.size>0){let t=cm(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)b?(x&&n.texStorage3D(e.TEXTURE_3D,C,h,r.width,r.height,r.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(x){if(b)n.texStorage2D(e.TEXTURE_2D,C,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<C;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(x||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(b&&x){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,C,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],b?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(b){if(x){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,C,h,t.width,t.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&k(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function me(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);be(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?L(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=ye(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)be(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(i.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ur.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=L,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ee),P(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&be(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),he(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ue(c,a),me(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}m.clear(),d.clear()}}function x0(e,t){return{convert:function(n,r=``){let i,a=ur.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var S0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C0=`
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

}`,w0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _u(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rd({vertexShader:S0,fragmentShader:C0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mc(new xu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},T0=class extends _n{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new w0,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new rp;T.viewport=new xr;let E=new rp;E.viewport=new xr;let D=[T,E],O=new vp,A=null,j=null;function M(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,F);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}A=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function F(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ra,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,F),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ce:se,a=_.stencil?ne:P);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Cr(d.textureWidth,d.textureHeight,{format:oe,type:k,depthTexture:new hu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Cr(f.framebufferWidth,f.framebufferHeight,{format:oe,type:k,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(A!==O.near||j!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),A=O.near,j=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;I(O,i);for(let e=0;e<a.length;e++)I(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,te=new lm;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new rp,o.layers.enable(n),o.viewport=new xr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new _u,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},E0=new G,ev=new or;ev.set(-1,0,0,0,1,0,0,0,1);function tv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(E0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ev),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,Eu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function nv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var rv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),iv=null,av=class{constructor(e={}){let{canvas:t=function(){let e=dn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=k}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([pe,fe,ue]),g=new Set([k,P,M,ne,ee,te]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,C=[],w=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,A=!1,j=null,N=null,F=null,re=null;this._outputColorSpace=rn;let ie=0,ae=0,L=null,oe=-1,se=null,ce=new xr,le=new xr,me=null,he=new K(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new xr(0,0,_e,ve),Ce=new xr(0,0,_e,ve),we=!1,Te=new gl,Ee=new vl,et=!1,tt=!1,nt=new G,rt=new W,it=new xr,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function st(){return L===null?ye:1}let R=n;function ct(e,n){return t.getContext(e,n)}let lt,ut,z,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,cn,!1),t.addEventListener(`webglcontextrestored`,ln,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),R===null){let t=`webgl2`;if((R=ct(t,e))===null)throw ct(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),V(`WebGLRenderer: `+e.message),e}function on(){lt=new mh(R),lt.init(),tn=new x0(R,lt),ut=new nh(R,lt,e,tn),z=new y0(R,lt),ut.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),N=R.createFramebuffer(),F=R.createFramebuffer(),re=R.createFramebuffer(),dt=new _h(R),ft=new e0,pt=new b0(R,lt,z,ft,ut,tn,dt),mt=new ph(D),ht=new um(R),nn=new eh(R,ht),gt=new hh(R,ht,dt,nn),_t=new yh(R,gt,ht,nn,dt),Tt=new vh(R,ut,pt),St=new rh(ft),vt=new E1(D,mt,lt,ut,nn,St),yt=new tv(D,ft),bt=new i0,xt=new u0(lt),wt=new Em(D,mt,z,_t,p,s),Ct=new v0(D,_t,ut),an=new nv(R,dt,ut,z),Et=new th(R,lt,dt),en=new gh(R,lt,dt),dt.programs=vt.programs,D.capabilities=ut,D.extensions=lt,D.properties=ft,D.renderLists=bt,D.shadowMap=Ct,D.state=z,D.info=dt}m!==1009&&(T=new xh(m,t.width,t.height,o,r,i));let sn=new T0(D,R);function cn(e){e.preventDefault(),pn(`WebGLRenderer: Context Lost.`),A=!0}function ln(){pn(`WebGLRenderer: Context Restored.`),A=!1;let e=dt.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;on(),dt.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function fn(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=ft.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),ft.remove(e)}(t)}function hn(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),et===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tn(e,t,r),e.side=0,e.needsUpdate=!0,Tn(e,t,r),e.side=2):Tn(e,t,r)}this.xr=sn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=lt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&e!==ye&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){sn.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}T.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ce)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.viewport(ce.copy(Se).multiplyScalar(st()).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),z.scissor(le.copy(Ce).multiplyScalar(st()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){z.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(L!==null){let t=L.texture.format;e=h.has(t)}if(e){let e=L.texture.type,t=g.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,cn,!1),t.removeEventListener(`webglcontextrestored`,ln,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),T!==null&&T.dispose(),wt.dispose(),bt.dispose(),xt.dispose(),pt.dispose(),ft.dispose(),mt.dispose(),_t.dispose(),gt.dispose(),nn.dispose(),an.dispose(),vt.dispose(),sn.dispose(),sn.removeEventListener(`sessionstart`,_n),sn.removeEventListener(`sessionend`,vn),yn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=at);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=at),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=L===null?D.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ur.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=mt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(h=D.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=ft.get(r),b=S.state.lights;if(et===!0&&(tt===!0||e!==se)){let t=e===se&&r.id===oe;St.setState(r,e,t)}let C=!1,w=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?C=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==St.numPlanes||v.numIntersection!==St.numIntersection)?C=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(S.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(w=!0):C=!0:C=!0:(C=!0,v.__version=r.version);let T=v.currentProgram;(C===!0||w===!0)&&(T=w===!0?function(e,t,n,r,i){let a=ft.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Tn(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,T,v));let O=!1,k=!1,A=!1,M=T.getUniforms(),N=v.uniforms;if(z.useProgram(T.program)&&(A=k=O=!0),r.id!==oe&&(oe=r.id,k=!0),O||se!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),M.setValue(R,`projectionMatrix`,e.projectionMatrix),M.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=M.map.cameraPosition;t!==void 0&&t.setValue(R,rt.setFromMatrixPosition(e.matrixWorld)),ut.logarithmicDepthBuffer&&M.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&M.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),se!==e&&(se=e,A=k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&M.setValue(R,`sunShadowMap`,b.state.sunShadowMap,pt),b.state.directionalShadowMap.length>0&&M.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,pt),b.state.spotShadowMap.length>0&&M.setValue(R,`spotShadowMap`,b.state.spotShadowMap,pt),b.state.pointShadowMap.length>0&&M.setValue(R,`pointShadowMap`,b.state.pointShadowMap,pt)),i.isSkinnedMesh){M.setOptional(R,i,`bindMatrix`),M.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),M.setValue(R,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(M.setOptional(R,i,`batchingTexture`),M.setValue(R,`batchingTexture`,i._matricesTexture,pt),M.setOptional(R,i,`batchingIdTexture`),M.setValue(R,`batchingIdTexture`,i._indirectTexture,pt),M.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&M.setValue(R,`batchingColorTexture`,i._colorsTexture,pt));let P=n.morphAttributes;if((P.position!==void 0||P.normal!==void 0||P.color!==void 0)&&Tt.update(i,n,T),(k||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,M.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(N.envMapIntensity.value=t.environmentIntensity),N.dfgLUT!==void 0&&(N.dfgLUT.value=(iv===null&&(iv=new el(rv,16,16,de,I),iv.name=`DFG_LUT`,iv.minFilter=E,iv.magFilter=E,iv.wrapS=x,iv.wrapT=x,iv.generateMipmaps=!1,iv.needsUpdate=!0),iv)),k){if(M.setValue(R,`toneMappingExposure`,D.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(N,A),a&&r.fog===!0&&yt.refreshFogUniforms(N,a),yt.refreshMaterialUniforms(N,r,ye,ve,S.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of S.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;N.probesSH.value=e.textures,N.probesMin.value=e.min,N.probesMax.value=e.max,N.probesResolution.value=e.resolution,N.probesIntensity.value=e.intensity}t1.upload(R,En(v),N,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(t1.upload(R,En(v),N,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&M.setValue(R,`center`,i.center),M.setValue(R,`modelViewMatrix`,i.modelViewMatrix),M.setValue(R,`normalMatrix`,i.normalMatrix),M.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,T),an.bind(n,T)}}return T}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=gt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nn.setup(i,r,s,n,c);let h,g=Et;if(c!==null&&(h=ht.get(c),(g=en).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*st()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*st()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(lt.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ht.get(c).bytesPerElement:1,o=ft.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),S=xt.get(n),S.init(t),w.push(S),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(S.pushLight(e),e.castShadow&&S.pushShadow(e))}),S.setupLights(),j!==null&&j.updateLights(S.state.lightsArray),tt=this.localClippingEnabled,(et=St.init(this.clippingPlanes,tt))===!0&&St.setGlobalState(this.clippingPlanes,t),j!==null&&Ct.render(S.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),S=w.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=ft.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}lt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gn=null;function _n(){yn.stop()}function vn(){yn.start()}let yn=new lm;function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)S.pushLight(e),e.castShadow&&S.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&it.setFromMatrixPosition(e.matrixWorld).applyMatrix4(nt);let i=_t.update(e),a=e.material;a.visible&&b.push(e,i,a,n,it.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Ee:Te;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=_t.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),it.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),it.copy(e.boundingSphere.center)),it.applyMatrix4(e.matrixWorld).applyMatrix4(nt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,it.z,s,t)}}else a.visible&&b.push(e,i,a,n,it.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;S.setupLightsView(n),et===!0&&St.setGlobalState(D.clippingPlanes,n),r&&z.viewport(ce.copy(r)),i.length>0&&H(i,t,n),a.length>0&&H(a,t,n),o.length>0&&H(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[r.id]===void 0){let e=lt.has(`EXT_color_buffer_half_float`)||lt.has(`EXT_color_buffer_float`);S.state.transmissionRenderTarget[r.id]=new Cr(1,1,{generateMipmaps:!0,type:e?I:k,minFilter:O,samples:Math.max(4,ut.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ur.workingColorSpace})}let a=S.state.transmissionRenderTarget[r.id],o=r.viewport||ce;a.setSize(o.z*D.transmissionResolutionScale,o.w*D.transmissionResolutionScale);let s=D.getRenderTarget(),c=D.getActiveCubeFace(),l=D.getActiveMipmapLevel();D.setRenderTarget(a),D.getClearColor(he),(ge=D.getClearAlpha())<1&&D.setClearColor(0xffffff,.5),D.clear(),ot&&wt.render(n);let u=D.toneMapping;D.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),S.setupLightsView(r),et===!0&&St.setGlobalState(D.clippingPlanes,r),H(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),lt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}D.setRenderTarget(s,c,l),D.setClearColor(he,ge),d!==void 0&&(r.viewport=d),D.toneMapping=u}function H(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tn(e,t,n){t.isScene!==!0&&(t=at);let r=ft.get(e),i=S.state.lights,a=S.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,S.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=mt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return er(e,s),d}else s.uniforms=vt.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,D),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),er(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(S.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function En(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=t1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function er(e,t){let n=ft.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function tr(e){let t=ft.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ut.textureFormatReadable(e.format),t.__typeReadable=ut.textureTypeReadable(e.type)),t}yn.setAnimationLoop(function(e){gn&&gn(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){gn=e,sn.setAnimationLoop(e),e===null?yn.stop():yn.start()},sn.addEventListener(`sessionstart`,_n),sn.addEventListener(`sessionend`,vn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(A===!0)return;j!==null&&j.renderStart(e,t);let n=sn.enabled===!0&&sn.isPresenting===!0,r=T!==null&&(L===null||n)&&T.begin(D,L);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),sn.enabled===!0&&sn.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(sn.cameraAutoUpdate===!0&&sn.updateCamera(t),t=sn.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,L),S=xt.get(e,w.length),S.init(t),S.state.textureUnits=pt.getTextureUnits(),w.push(S),nt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Ee.setFromArrayCamera(t):Te.setFromProjectionMatrix(nt,un,t.reversedDepth),tt=this.localClippingEnabled,et=St.init(this.clippingPlanes,tt),b=bt.get(e,C.length),b.init(),C.push(b),this.info.render.frame++,sn.enabled===!0&&sn.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,D.sortObjects)}bn(e,t,0,D.sortObjects),b.finish(),j!==null&&j.updateLights(S.state.lightsArray),D.sortObjects===!0&&b.sort(be,xe),(ot=sn.enabled===!1||sn.isPresenting===!1||sn.hasDepthSensing()===!1)&&wt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),et===!0&&St.beginShadows();let i=S.state.shadowsArray;if(Ct.render(i,e,t),et===!0&&St.endShadows(),(r&&T.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(S.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);ot&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(b,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),ot&&wt.render(e),xn(b,e,t)}L!==null&&ae===0&&(pt.updateMultisampleRenderTarget(L),pt.updateRenderTargetMipmap(L)),r&&T.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),nn.resetDefaultState(),oe=-1,se=null,w.pop(),w.length>0?(S=w[w.length-1],pt.setTextureUnits(S.state.textureUnits),et===!0&&St.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,C.pop(),b=C.length>0?C[C.length-1]:null,j!==null&&j.renderEnd()},this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return ae},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(e,t,n){let r=ft.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),ft.get(e.texture).__webglTexture=t,ft.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=ft.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){L=e,ie=t,ae=n;let r=null,i=!1,a=!1;if(e){let o=ft.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ce.copy(e.viewport),le.copy(e.scissor),me=e.scissorTest,z.viewport(ce),z.scissor(le),z.setScissorTest(me),oe=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,ft.get(e.texture).__webglTexture,ft.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&ft.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=ft.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?ft.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ce.copy(e.viewport),le.copy(e.scissor),me=e.scissorTest}else ce.copy(Se).multiplyScalar(ye).round(),le.copy(Ce).multiplyScalar(ye).round(),me=we;if(n!==0&&(r=N),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ce),z.scissor(le),z.setScissorTest(me),i){let r=ft.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=ft.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=ft.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}oe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=ft.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=ft.get(e),r=ft.get(t),h=ft.get(n.__renderTarget),g=ft.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ft.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ft.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||ft.has(e)){let n=ft.get(e),r=ft.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,F),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){ft.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ie=0,ae=0,L=null,z.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ur._getDrawingBufferColorSpace(e),t.unpackColorSpace=ur._getUnpackColorSpace()}},ov=new URL(`meshopt-LlVDl0DY.wasm`,import.meta.url).href,sv=await(await fetch(ov)).arrayBuffer(),cv=(function(){if(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]),typeof WebAssembly!=`object`)return{supported:!1};var e=sv,t,n=WebAssembly.instantiate(e,{}).then(function(e){(t=e.instance).exports.__wasm_call_ctors()});function r(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var i={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},a={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},o=[],s=0;function c(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function l(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);r(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:n,supported:!0,useWorkers:function(t){(function(t){for(var n=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(e)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+l.name+`;`+r.toString()+l.toString(),i=new Blob([n],{type:`text/javascript`}),a=URL.createObjectURL(i),s=o.length;s<t;++s)o[s]=c(a);for(var s=t;s<o.length;++s)o[s].object.postMessage({});o.length=t,URL.revokeObjectURL(a)})(t)},decodeVertexBuffer:function(e,n,a,o,s){r(t,t.exports.meshopt_decodeVertexBuffer,e,n,a,o,t.exports[i[s]])},decodeIndexBuffer:function(e,n,i,a){r(t,t.exports.meshopt_decodeIndexBuffer,e,n,i,a)},decodeIndexSequence:function(e,n,i,a){r(t,t.exports.meshopt_decodeIndexSequence,e,n,i,a)},decodeGltfBuffer:function(e,n,o,s,c,l){r(t,t.exports[a[c]],e,n,o,s,t.exports[i[l]])},decodeGltfBufferAsync:function(e,c,l,u,d){return o.length>0?function(e,t,n,r,i){for(var a=o[0],c=1;c<o.length;++c)o[c].pending<a.pending&&(a=o[c]);return new Promise(function(o,c){var l=new Uint8Array(n),u=++s;a.pending+=e,a.requests[u]={resolve:o,reject:c},a.object.postMessage({id:u,count:e,size:t,source:l,mode:r,filter:i},[l.buffer])})}(e,c,l,a[u],i[d]):n.then(function(){var n=new Uint8Array(e*c);return r(t,t.exports[a[u]],n,e,c,l,t.exports[i[d]]),n})}}})(),lv=170/4096,uv=341/4096,dv=[[.3,.33,.4],[.42,.34,.24],[.26,.3,.24],[.5,.46,.38],[.44,.2,.14],[.22,.24,.28],[.55,.5,.44],[.33,.24,.18],[.24,.32,.42],[.46,.4,.2],[.2,.19,.18]];function fv({data:e,map:t,normal:n,noise:r,light:i,dir:a,count:o,keep:s}){let c=new Uint32Array(e,0,1)[0],l=new Float32Array(e,4,c*4),u=s(new el(new Uint8Array(e,4+c*16,c*8*4),c,8,oe));u.needsUpdate=!0;let d=7,f=()=>((d=d*16807%0x7fffffff)-1)/0x7ffffffe,p=Math.max(1,c/o),m=[];for(let e=0;e<c;e+=p)m.push(Math.floor(e));let h=m.length,g=Array(24).fill(0),_=[],v=[],y=new Float32Array(h*4),b=new Float32Array(h*4),x=new Float32Array(h*4),S=e=>({19:15,23:7})[e]??e;m.forEach((e,t)=>{let n=l[e*4],r=l[e*4+1],i=l[e*4+2],a=new Set,o=new Set;for(let e=0;e<t;e++){let t=m[e],s=Math.hypot(l[t*4]-n,l[t*4+2]-i,(l[t*4+1]-r)*1.5);s<3.4&&a.add(S(_[e])),s<1.3&&o.add(v[e])}let s=-1,c=1e9,u;for(let e=0;e<24;e++)if(!a.has(S(e))){let t=g[e]+f()*5+([1,13,18,21].includes(e)?9:0);t<c&&(c=t,s=e)}s<0&&(s=Math.floor(f()*24)),g[s]++,_.push(s);do u=Math.floor(f()*dv.length);while(o.has(u)&&o.size<dv.length-1);v.push(u);let d=-n*.9+(f()-.5)*2,p=-i*.9+(f()-.5),h=-n,C=8.5-i,w=Math.atan2(d*C-p*h,d*h+p*C),T=Math.abs(w)>.72,E=T?w>0?1:-1:f()<.5?1:-1;y.set([n,r,i,.93+f()*.12],t*4),b.set([s,+!!T,E,f()],t*4),x.set([e,u,f()<.62?.55+f()*.4:0,.8+f()*.4],t*4)});let C=s(new fp);C.setAttribute(`position`,new bo([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),C.setIndex([0,1,2,0,2,3]),C.instanceCount=h;let w=[`iA`,`iB`,`iC`].map(e=>{let t=new il(new Float32Array(h*4),4);return t.setUsage(35048),C.setAttribute(e,t),t}),T=[y,b,x],E={map:{value:t},nmap:{value:n},probe:{value:u},uTime:{value:0},uHype:{value:.2},uSun:{value:a.clone().negate()},uSunC:{value:new K().fromArray(i.sunColor).multiplyScalar(i.sunStrength/Math.PI)},uTint:{value:dv.map(e=>new W(...e))},uGain:{value:i.crowd??1.5}},D=new mc(C,s(new rd({transparent:!0,depthWrite:!0,uniforms:E,vertexShader:`
      attribute vec4 iA, iB, iC; uniform float uTime, uHype; uniform sampler2D probe; uniform vec3 uTint[ ${dv.length} ];
      varying vec2 vA, vB, vP; varying float vMix, vMir, vCloth, vGain; varying vec3 vR, vF, vTint; varying vec3 vL[ 6 ]; varying vec4 vSun;
      float h1( float a, float b ) { return fract( sin( a * 127.1 + b * 311.7 ) * 43758.5453 ); }
      vec3 pr( int i, int k ) { vec3 c = texelFetch( probe, ivec2( i, k ), 0 ).rgb; return c * c; }
      vec2 cell( float k ) { return vec2( iB.x * ${lv}, k * ${uv} ); }
      void main() {
        float s = iB.w, rate = mix( 0.16, 0.36, uHype ) * ( 0.7 + 0.6 * h1( s, 3.0 ) ), T = uTime * rate + s * 37.0, slot = floor( T ), w = fract( T ), r = h1( slot, s ), q = h1( slot + 9.0, s * 1.7 );
        float a, b, mx = 0.0, hop = 0.0, beat = 0.0, act = mix( 0.05, 1.04, pow( uHype, 0.8 ) );
        if ( r > act ) { a = q < 0.62 ? 0.0 : 1.0; b = a; }
        else {
          float up = smoothstep( 0.25, 0.95, uHype ) * 0.80 + 0.04;
          if ( q < up ) { beat = uTime * ( 1.5 + 0.9 * h1( s, 5.0 ) ) + s * 9.0; a = 4.0; b = 5.0; hop = uHype * uHype; }
          else if ( q < up + ( 1.0 - up ) * 0.68 ) { beat = uTime * ( 3.1 + 1.6 * h1( s, 6.0 ) ) + s * 9.0; a = 2.0; b = 3.0; }
          else { a = q > 0.93 ? 7.0 : 6.0; b = a; }
        }
        if ( iB.y > 0.5 ) { if ( a < 1.5 ) { a = 8.0; b = 8.0; } else if ( a < 3.5 ) { a = 9.0; b = 10.0; } else { a = 11.0; b = a < 5.5 ? 11.0 : 11.0; } }
        float tri = abs( fract( beat ) - 0.5 ) * 2.0; mx = a == b ? 0.0 : smoothstep( 0.36, 0.64, tri );
        vec3 base = iA.xyz, c = cameraPosition - base; c.y = 0.0; c = normalize( c ); vec3 R = vec3( c.z, 0.0, - c.x );
        float sway = sin( uTime * ( 0.55 + 0.5 * s ) + s * 40.0 ) * ( 0.012 + 0.03 * uHype ) + sin( uTime * 1.7 + s * 90.0 ) * 0.006;
        float hopY = hop * ( 0.10 + 0.09 * h1( s, 8.0 ) ) * abs( sin( beat * 3.14159 ) );
        vec3 p = base + R * ( position.x * 1.25 * iA.w + sway * position.y * 2.5 ) + vec3( 0.0, ( position.y * 2.5 - 0.03 ) * iA.w + hopY, 0.0 );
        vec2 uv = vec2( position.x * iB.z + 0.5, 1.0 - position.y ); vec2 e = vec2( ${lv}, ${uv} ); vA = cell( a ) + uv * e; vB = cell( b ) + uv * e; vMix = mx; vMir = iB.z; vP = vec2( position.x, position.y * 2.5 );
        vR = R; vF = c; int id = int( iC.x + 0.5 ); for ( int k = 0; k < 6; k ++ ) vL[ k ] = pr( id, k ) * 1.2; vec3 sa = pr( id, 6 ); vSun = vec4( sa, pr( id, 7 ).r ); vTint = uTint[ int( iC.y + 0.5 ) ]; vCloth = iC.z; vGain = iC.w;
        gl_Position = projectionMatrix * viewMatrix * vec4( p, 1.0 );
      }`,fragmentShader:`
      uniform sampler2D map, nmap; uniform vec3 uSun, uSunC; uniform float uGain;
      varying vec2 vA, vB, vP; varying float vMix, vMir, vCloth, vGain; varying vec3 vR, vF, vTint; varying vec3 vL[ 6 ]; varying vec4 vSun;
      void main() {
        vec4 t = texture2D( map, vA ), u = texture2D( map, vB ); vec4 c = mix( t, u, vMix ); c.a = max( t.a * smoothstep( 1.0, 0.55, vMix ), u.a * smoothstep( 0.0, 0.45, vMix ) );
        float al = smoothstep( 0.16, 0.72, c.a ); if ( al < 0.03 ) discard; c.rgb = u.a > t.a * 1.5 && vMix > 0.2 ? u.rgb : t.a > u.a * 1.5 && vMix < 0.8 ? t.rgb : c.rgb;
        vec3 q = mix( texture2D( nmap, vA ).rgb, texture2D( nmap, vB ).rgb, step( 0.5, vMix ) ); vec2 nxy = ( q.rg * 2.0 - 1.0 ) * vec2( vMir, 1.0 ); float nz = sqrt( max( 0.0, 1.0 - dot( nxy, nxy ) ) ); vec3 n = normalize( vR * nxy.x + vec3( 0.0, nxy.y, 0.0 ) + vF * nz );
        float lum = dot( c.rgb, vec3( 0.3, 0.5, 0.2 ) ); vec3 alb = mix( c.rgb, vTint * ( lum * 1.7 + 0.018 ), q.b * vCloth ) * vGain;
        vec3 nn = n * n; vec3 amb = nn.x * ( n.x > 0.0 ? vL[ 0 ] : vL[ 1 ] ) + nn.y * ( n.y > 0.0 ? vL[ 2 ] : vL[ 3 ] ) + nn.z * ( n.z > 0.0 ? vL[ 4 ] : vL[ 5 ] );
        float h = vP.y, s = h < 0.9 ? mix( vSun.x, vSun.y, clamp( ( h - 0.35 ) / 0.55, 0.0, 1.0 ) ) : h < 1.35 ? mix( vSun.y, vSun.z, ( h - 0.9 ) / 0.45 ) : mix( vSun.z, vSun.w, clamp( ( h - 1.35 ) / 0.33, 0.0, 1.0 ) );
        float back = max( 0.0, - dot( vF, uSun ) ), edge = smoothstep( 0.35, 0.95, 1.0 - nz ) * back * ( 0.35 + 0.65 * max( 0.0, dot( n, normalize( uSun + vec3( 0.0, 0.3, 0.0 ) ) ) + 0.35 ) );
        vec3 col = alb * ( amb * uGain * mix( 0.42, 1.0, smoothstep( 0.1, 1.15, h ) ) + uSunC * s * ( max( 0.0, dot( n, uSun ) ) + edge * 0.9 ) );
        gl_FragColor = vec4( col, al );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})));D.name=`crowd`,D.frustumCulled=!1,D.renderOrder=3,D.matrixAutoUpdate=!1;let O=Array.from({length:h},(e,t)=>t),k=new Float32Array(h),A=new W(1e9,0,0),j=new W,M=e=>{if(!(A.distanceToSquared(e.position)<.16)){A.copy(e.position),e.getWorldDirection(j);for(let e=0;e<h;e++)k[e]=(y[e*4]-A.x)*j.x+(y[e*4+2]-A.z)*j.z;O.sort((e,t)=>k[t]-k[e]);for(let e=0;e<3;e++){let t=w[e].array,n=T[e];for(let e=0;e<h;e++){let r=O[e]*4,i=e*4;t[i]=n[r],t[i+1]=n[r+1],t[i+2]=n[r+2],t[i+3]=n[r+3]}w[e].needsUpdate=!0}}},N=.2;return{mesh:D,count:h,at:y,set:e=>{N=Math.min(1,Math.max(0,e))},update(e,t){E.uTime.value+=e,E.uHype.value+=(N-E.uHype.value)*Math.min(1,e*(N>E.uHype.value?5:.9)),t&&M(t)}}}function pv({noise:e,light:t,dir:n,sheets:r,keep:i}){let a=i(new ss),o=[],s=[],c=18.2/r;for(let e=0;e<r;e++){let t=-12.6+c*(e+.5);o.push(-30,0,t,26,0,t,26,15,t,-30,15,t),s.push(...[0,1,2,0,2,3].map(t=>t+e*4))}a.setAttribute(`position`,new bo(o,3)),a.setIndex(s);let l=n.clone().negate(),u={uNoise:{value:e},uTime:{value:0},uS:{value:l},uD:{value:c},uC:{value:new K().fromArray(t.sunColor).multiplyScalar(t.dust??.05)},uAir:{value:new K().fromArray(t.air??[.002,.002,.002])}},d=new mc(a,i(new rd({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,side:2,toneMapped:!1,uniforms:u,vertexShader:`varying vec3 vW; void main(){ vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`
      uniform sampler2D uNoise; uniform float uTime, uD; uniform vec3 uS, uC, uAir; varying vec3 vW;
      float band( float x, float a, float b, float e ) { return smoothstep( a - e, a + e, x ) * ( 1.0 - smoothstep( b - e, b + e, x ) ); }
      float lit( vec3 p ) {
        float t = ( p.z + 13.0 ) / - uS.z; vec3 q = p + uS * t; float e = 0.35 + t * 0.03;
        float w = band( abs( mod( q.x, 6.0 ) - 3.0 ), -9.0, 2.3, e ) * band( q.y, 3.2, 14.3, e ) * ( 1.0 - band( q.x, 0.0, 12.0, 0.8 ) ) * ( 1.0 - 0.9 * band( q.y, 6.6, 7.5, e ) );
        float k = ( 16.5 - p.y ) / uS.y; vec3 r = p + uS * k; float f = fract( ( r.x + 30.0 ) / 7.5 ) * 7.5; w += band( f, 0.1, 3.3, 0.7 ) * smoothstep( -13.2, -12.6, r.z );
        return 0.22 + 0.78 * min( w, 1.0 );
      }
      void main() {
        vec3 v = normalize( vW - cameraPosition ); float c = dot( v, uS ), ph = 0.35 + 1.9 * pow( max( 0.0, c * 0.5 + 0.5 ), 5.0 ), st = min( uD / max( abs( v.z ), 0.25 ), uD * 2.0 ), j = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ), s = 0.0;
        for ( int i = 0; i < 3; i ++ ) { vec3 p = vW + v * st * ( ( float( i ) + j ) / 3.0 - 0.5 ); float n = texture2D( uNoise, p.xy * vec2( 0.055, 0.07 ) + vec2( p.z * 0.043 - uTime * 0.0035, uTime * 0.0016 + p.z * 0.03 ) ).r; s += lit( p ) * ( 0.35 + 1.3 * n * n ) * smoothstep( 0.0, 0.8, p.y + 0.5 ); }
        float near = smoothstep( 1.0, 4.5, distance( vW, cameraPosition ) );
        gl_FragColor = vec4( ( uC * ph * s / 3.0 + uAir ) * st * near, 1.0 );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})));return d.name=`dust`,d.renderOrder=6,d.frustumCulled=!1,d.matrixAutoUpdate=!1,{mesh:d,update:e=>{u.uTime.value+=e}}}var mv=class extends gf{constructor(e){super(e),this.type=I}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){if(n<8||n>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);n!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let i=new Uint8Array(4*n*r);i.length||t(4,`unable to allocate buffer space`);let a=0,o=0,s=4*n,c=new Uint8Array(4),l=new Uint8Array(s),u=r;for(;u>0&&o<e.byteLength;){o+4>e.byteLength&&t(1),c[0]=e[o++],c[1]=e[o++],c[2]=e[o++],c[3]=e[o++],(c[0]!=2||c[1]!=2||(c[2]<<8|c[3])!=n)&&t(3,`bad rgbe scanline format`);let r=0,d;for(;r<s&&o<e.byteLength;){d=e[o++];let n=d>128;if(n&&(d-=128),(d===0||r+d>s)&&t(3,`bad scanline data`),n){let t=e[o++];for(let e=0;e<d;e++)l[r++]=t}else l.set(e.subarray(o,o+d),r),r+=d,o+=d}for(let e=0;e<n;e++){let t=0;i[a]=l[e+t],t+=n,i[a+1]=l[e+t],t+=n,i[a+2]=l[e+t],t+=n,i[a+3]=l[e+t],a+=4}u--}return i},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=sm.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=sm.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=sm.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=sm.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case F:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=F;break;case I:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=I;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:an,minFilter:E,magFilter:E,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},hv=new W(.62,-.55,.56).normalize(),gv={brick:{r:1,m:0,dirt:.9,n:1.1},concrete:{r:.95,m:0,dirt:.6,n:1},steel:{r:.8,m:.75,dirt:.5,n:1},paint:{r:.95,m:.1,dirt:.8,n:1},green:{r:1,m:.1,dirt:.9,n:1},iron:{r:.72,m:.45,dirt:.7,n:1.3},rust:{t:`iron`,r:.9,m:.2,dirt:.7,n:1.2,c:[1.25,.95,.8]},soot:{t:`iron`,r:1,m:0,dirt:.2,n:1,c:[.45,.45,.45]},planks:{r:1,m:0,dirt:.5,n:1.2},void:{r:.9,m:0,dirt:.7,n:1}},_v=dm,vv=_v.envmap_physical_pars_fragment.replace(`vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );`,`reflectVec = hallMirror( vWp, reflectVec );
 vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );`);async function yv(e,{srgb:t=!1,repeat:n=!1,mip:r=!0,aniso:i=1,scale:a=1}={}){let o=await fetch(e);if(!o.ok)throw Error(`arena: `+e+` `+o.status);let s=new br(await createImageBitmap(await o.blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`}));return s.flipY=!1,s.premultiplyAlpha=!1,s.colorSpace=t?rn:``,s.wrapS=s.wrapT=n?b:x,s.generateMipmaps=r,s.minFilter=r?O:E,s.anisotropy=i,s.needsUpdate=!0,s}async function bv(e){let[t]=await Promise.all([fetch(e).then(t=>{if(!t.ok)throw Error(`arena: `+e);return t.arrayBuffer()}),cv.ready]),n=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),i=new Uint8Array(t,4+n);for(let e of r.parts){let t=new Uint8Array(e.v*24),n=new Uint8Array(e.i*4);cv.decodeVertexBuffer(t,e.v,24,i.subarray(e.vb[0],e.vb[0]+e.vb[1])),cv.decodeIndexBuffer(n,e.i,4,i.subarray(e.ib[0],e.ib[0]+e.ib[1]));let r=new Uint16Array(t.buffer),a=new Float32Array(e.v*3),o=new Float32Array(e.v*2),s=new Uint16Array(e.v*2),c=new Int8Array(e.v*4),l=new Uint8Array(e.v*4);for(let n=0;n<e.v;n++){let i=n*12;for(let t=0;t<3;t++)a[n*3+t]=e.lo[t]+r[i+t]/65535*e.sz[t];o[n*2]=e.lo[3]+r[i+6]/65535*e.sz[3],o[n*2+1]=-(e.lo[4]+r[i+7]/65535*e.sz[4]),s[n*2]=r[i+8],s[n*2+1]=r[i+9];for(let e=0;e<4;e++)c[n*4+e]=t[n*24+8+e],l[n*4+e]=t[n*24+20+e]}let u=new ss;u.setAttribute(`position`,new _o(a,3)),u.setAttribute(`normal`,new _o(c,4,!0)),u.setAttribute(`uv`,new _o(o,2)),u.setAttribute(`uv1`,new _o(s,2,!0)),u.setAttribute(`color`,new _o(l,4,!0));let d=new Uint32Array(n.buffer);u.setIndex(new _o(e.v<65536?new Uint16Array(d):d,1)),e.geo=u}return r}function xv(e,t,n){return n(new rd({transparent:!0,depthWrite:!1,side:2,uniforms:{uNoise:{value:t},uGlow:{value:new K().fromArray(e.glass)}},vertexShader:`attribute vec4 color; varying vec2 vU; varying vec3 vC, vW; void main(){ vU = uv; vC = color.rgb * 2.75; vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`uniform sampler2D uNoise; uniform vec3 uGlow; varying vec2 vU; varying vec3 vC, vW;
      void main(){ vec3 a = texture2D( uNoise, vU * 0.37 + vC.yz ).rgb, b = texture2D( uNoise, vU * vec2( 1.7, 0.6 ) + vC.zy ).rgb;
        float dirt = clamp( ( 1.0 - vC.r ) * 1.15 + ( a.r - 0.5 ) * 0.55 + ( b.b - 0.5 ) * 0.5, 0.06, 0.97 );
        vec3 c = uGlow * mix( vec3( 1.0 ), vec3( 0.80, 0.62, 0.40 ), dirt * 0.9 ) * mix( 1.25, 0.42, dirt ) * ( 0.86 + 0.28 * vC.g );
        gl_FragColor = vec4( c, clamp( 0.30 + dirt * 0.95, 0.0, 0.98 ) );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}))}function Sv(e,t,n){return n(new rd({side:2,uniforms:{uNoise:{value:e},uTime:t.uTime},vertexShader:`varying vec3 vW; void main(){ vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,fragmentShader:`uniform sampler2D uNoise; uniform float uTime; varying vec3 vW;
      void main(){ float n = texture2D( uNoise, vW.xz * 0.35 + vec2( uTime * 0.012, vW.y * 0.4 - uTime * 0.03 ) ).g, f = 0.93 + 0.07 * sin( uTime * 7.0 + sin( uTime * 3.1 ) * 2.0 );
        gl_FragColor = vec4( mix( vec3( 2.2, 0.26, 0.03 ), vec3( 7.0, 2.3, 0.45 ), smoothstep( 0.35, 0.75, n ) ) * f, 1.0 );
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}))}new Int32Array(new Float64Array(1).buffer);function Cv(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function wv(e){let t=new Map,n=new Map,r=e.clone();return Tv(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function Tv(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Tv(e.children[r],t.children[r],n)}var Ev=class extends uf{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new oy(e)}),this.register(function(e){return new sy(e)}),this.register(function(e){return new cy(e)}),this.register(function(e){return new _y(e)}),this.register(function(e){return new vy(e)}),this.register(function(e){return new yy(e)}),this.register(function(e){return new uy(e)}),this.register(function(e){return new dy(e)}),this.register(function(e){return new fy(e)}),this.register(function(e){return new py(e)}),this.register(function(e){return new ay(e)}),this.register(function(e){return new my(e)}),this.register(function(e){return new ly(e)}),this.register(function(e){return new gy(e)}),this.register(function(e){return new hy(e)}),this.register(function(e){return new ry(e)}),this.register(function(e){return new by(e,ny.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new by(e,ny.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new xy(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=dp.extractUrlBase(e);a=dp.resolveURL(t,this.path)}else a=dp.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new pf(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Sy){try{a[ny.KHR_BINARY_GLTF]=new Ty(e)}catch(e){r&&r(e);return}i=JSON.parse(a[ny.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new S2(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case ny.KHR_MATERIALS_UNLIT:a[t]=new iy;break;case ny.KHR_DRACO_MESH_COMPRESSION:a[t]=new Ey(i,this.dracoLoader);break;case ny.KHR_TEXTURE_TRANSFORM:a[t]=new e2;break;case ny.KHR_MESH_QUANTIZATION:a[t]=new t2;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function ey(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function ty(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var ny={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ry=class{constructor(e){this.parser=e,this.name=ny.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new K(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],an);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new up(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new sp(s),o.distance=c;break;case`spot`:o=new ap(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),g2(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},iy=class{constructor(){this.name=ny.KHR_MATERIALS_UNLIT}getMaterialType(){return Cs}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],an),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,rn))}return Promise.all(r)}},ay=class{constructor(e){this.parser=e,this.name=ny.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},oy=class{constructor(e){this.parser=e,this.name=ny.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ty(this.parser,e,this.name)===null?null:od}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(r)}},sy=class{constructor(e){this.parser=e,this.name=ny.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ty(this.parser,e,this.name)===null?null:od}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},cy=class{constructor(e){this.parser=e,this.name=ny.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ty(this.parser,e,this.name)===null?null:od}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},ly=class{constructor(e){this.parser=e,this.name=ny.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ty(this.parser,e,this.name)===null?null:od}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},uy=class{constructor(e){this.parser=e,this.name=ny.KHR_MATERIALS_SHEEN}getMaterialType(e){return ty(this.parser,e,this.name)===null?null:od}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],an)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,rn)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},dy=class{constructor(e){this.parser=e,this.name=ny.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ty(this.parser,e,this.name)===null?null:od}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},fy=class{constructor(e){this.parser=e,this.name=ny.KHR_MATERIALS_VOLUME}getMaterialType(e){return ty(this.parser,e,this.name)===null?null:od}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(i[0],i[1],i[2],an),Promise.all(r)}},py=class{constructor(e){this.parser=e,this.name=ny.KHR_MATERIALS_IOR}getMaterialType(e){return ty(this.parser,e,this.name)===null?null:od}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},my=class{constructor(e){this.parser=e,this.name=ny.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ty(this.parser,e,this.name)===null?null:od}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(i[0],i[1],i[2],an),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,rn)),Promise.all(r)}},hy=class{constructor(e){this.parser=e,this.name=ny.EXT_MATERIALS_BUMP}getMaterialType(e){return ty(this.parser,e,this.name)===null?null:od}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},gy=class{constructor(e){this.parser=e,this.name=ny.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ty(this.parser,e,this.name)===null?null:od}extendMaterialParams(e,t){let n=ty(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},_y=class{constructor(e){this.parser=e,this.name=ny.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},vy=class{constructor(e){this.parser=e,this.name=ny.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},yy=class{constructor(e){this.parser=e,this.name=ny.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},by=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},xy=class{constructor(e){this.name=ny.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==a2.TRIANGLES&&e.mode!==a2.TRIANGLE_STRIP&&e.mode!==a2.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new G,n=new W,a=new rr,s=new W(1,1,1),c=new fl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new il(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new ss,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new il(t.array,t.itemSize,t.normalized))}ea.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Sy=`glTF`,Cy=12,wy={JSON:0x4e4f534a,BIN:5130562},Ty=class{constructor(e){this.name=ny.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Cy),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sy)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Cy,i=new DataView(e,Cy),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===wy.JSON){let r=new Uint8Array(e,Cy+a,t);this.content=n.decode(r)}else if(r===wy.BIN){let n=Cy+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Ey=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=ny.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=u2[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=u2[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=o2[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,an,n)})})}},e2=class{constructor(){this.name=ny.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},t2=class{constructor(){this.name=ny.KHR_MESH_QUANTIZATION}},n2=class extends pd{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},r2=new rr,i2=class extends n2{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return r2.fromArray(i).normalize().toArray(i),i}},a2={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},o2={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},s2={9728:C,9729:E,9984:w,9985:D,9986:T,9987:O},c2={33071:x,33648:S,10497:b},l2={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},u2={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},d2={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},f2={CUBICSPLINE:void 0,LINEAR:St,STEP:xt},p2={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function m2(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ad({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function h2(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function g2(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function _2(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function v2(e){let t,n=e.extensions&&e.extensions[ny.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+y2(n.attributes):e.indices+`:`+y2(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+y2(e.targets[n]);return t}function y2(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function b2(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var x2=new G,S2=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ey,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new _f(this.options.manager):new mp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new pf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return h2(i,a,r),g2(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ny.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(dp.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=l2[r.type],t=o2[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new _o(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=l2[r.type],o=o2[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new cs(f,u/s),t.cache.add(n,c)),p=new ds(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new _o(f,a,d);if(r.sparse!==void 0){let t=l2.SCALAR,n=o2[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new _o(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=s2[n.magFilter]||1006,t.minFilter=s2[n.minFilter]||1008,t.wrapS=c2[n.wrapS]||1e3,t.wrapT=c2[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new br(e);t.needsUpdate=!0,n(t)}),t.load(dp.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),g2(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[ny.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[ny.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[ny.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ou,_s.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new yl,_s.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ad}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[ny.KHR_MATERIALS_UNLIT]){let e=r[ny.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new K(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],an),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,rn)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||p2.OPAQUE;if(l===p2.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===p2.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Cs&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Cs&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Cs){let e=i.emissiveFactor;o.emissive=new K().setRGB(e[0],e[1],e[2],an)}return i.emissiveTexture!==void 0&&a!==Cs&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,rn)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),g2(n,i),t.associations.set(n,{materials:e}),i.extensions&&h2(r,n,i),n})}createUniqueName(e){let t=tm.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[ny.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return C2(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=v2(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[ny.KHR_DRACO_MESH_COMPRESSION]?i(o):C2(new ss,o,t),o.mode===a2.TRIANGLE_STRIP?e=e.then(e=>Cv(e,1)):o.mode===a2.TRIANGLE_FAN&&(e=e.then(e=>Cv(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?m2(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===a2.TRIANGLES||u.mode===a2.TRIANGLE_STRIP||u.mode===a2.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Tc(l,f):new mc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===a2.LINES)d=new iu(l,f);else if(u.mode===a2.LINE_STRIP)d=new eu(l,f);else if(u.mode===a2.LINE_LOOP)d=new au(l,f);else if(u.mode===a2.POINTS)d=new du(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&_2(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),g2(d,i),u.extensions&&h2(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&h2(r,c[0],i),c[0];let l=new ta;i.extensions&&h2(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new rp(nr.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new cp(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),g2(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new G;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new rl(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new af(i,void 0,l);return g2(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,x2)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new W().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new Ec:t.length>1?new ta:t.length===1?t[0]:new ea)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),g2(o,i),i.extensions&&h2(n,o,i),i.matrix!==void 0){let e=new G;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new ta;n.name&&(i.name=r.createUniqueName(n.name)),g2(i,n),n.extensions&&h2(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(wv(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof _s||e instanceof br)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(d2[i.path]===d2.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),d2[i.path]){case d2.weights:c=Ed;break;case d2.rotation:c=tf;break;case d2.translation:case d2.scale:c=rf;break;default:c=n.itemSize===1?Ed:rf}let u=r.interpolation===void 0?St:f2[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+d2[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=b2(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof tf?i2:n2)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function C2(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=u2[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return ur.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ur.workingColorSpace}" not supported.`),g2(e,t),function(e,t,n){let r=t.attributes,i=new wa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new W(t[0],t[1],t[2]),new W(a[0],a[1],a[2])),e.normalized){let t=b2(o2[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new W,t=new W;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=b2(o2[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new wo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var w2=`
uniform vec4 uD[8]; uniform vec3 uDn[8]; uniform float uND;
`,T2=w2+`
flat varying float vId; varying float vTone; varying float vHeat; varying vec3 vP; varying vec3 vNo; varying vec2 vU;
vec3 dent(vec3 p){ vec3 o = vec3(0.); for(int i=0;i<8;i++){ if(float(i)>=uND) break; float w=uD[i].w; if(w<=0.) continue; vec3 q=p-uD[i].xyz; float a=dot(q,uDn[i]); q-=uDn[i]*a; float r=.07+w*1.9; float k=1.-dot(q,q)/(r*r); if(k>0. && abs(a)<.22) o+=uDn[i]*w*k*k*(1.-smoothstep(.10,.22,abs(a))); } return o; }
`,E2=w2+`
flat varying float vId; varying float vTone; varying float vHeat; varying vec3 vP; varying vec3 vNo; varying vec2 vU;
uniform sampler2D uMask, uGrime, uGrimeN, uDecal; uniform vec3 uPaint, uAccent, uLampCol; uniform float uWear, uLamp, uHot, uOil, uBare, uSeed; uniform vec4 uDecRect; uniform float uDecSide; uniform mat3 normalMatrix; uniform vec3 uLamp3, uLampC, uRimC; 
vec3 tri(vec3 p, vec3 w){
#ifdef LOW
  return w.x>w.y&&w.x>w.z ? texture2D(uGrime,p.zy).rgb : w.y>w.z ? texture2D(uGrime,p.xz).rgb : texture2D(uGrime,p.xy).rgb;
#else
  return texture2D(uGrime,p.zy).rgb*w.x+texture2D(uGrime,p.xz).rgb*w.y+texture2D(uGrime,p.xy).rgb*w.z;
#endif
}
// slope of the small bumps, turned into the three planes
vec3 triN(vec3 p, vec3 w, vec3 n){ vec2 a=texture2D(uGrimeN,p.zy).rg-.498, b=texture2D(uGrimeN,p.xz).rg-.498, c=texture2D(uGrimeN,p.xy).rg-.498; return vec3(0.,a.y,a.x)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c.x,c.y,0.)*w.z; }
float gAO, gCav, gBump, gDent; vec3 gN; vec3 gEmit;
`,e4=`
{
  vec3 no=normalize(vNo); vec3 w=pow(abs(no),vec3(6.)); w/=w.x+w.y+w.z; vec3 P=vP+uSeed;
  vec3 A=tri(P*1.9,w), B=tri(P*.55+.37,w); float streak=tri(P*vec3(3.1,.22,3.1)+.71,w).r;
  vec3 M=texture2D(uMask,vU).rgb; float ao=M.r, edge=min(M.g,.7)*(1.-smoothstep(.80,.92,M.g))*smoothstep(.22,.60,ao), cav=M.b; if(uBare>.5){ ao=max(ao,.50+.30*A.r); cav*=.55; edge=max(edge,smoothstep(.62,.80,B.r)*.35); } gAO=ao; gCav=cav;
  // dents: which way the sheet leans now, and how much paint went
  float dm=0., ds=0.; vec3 g=vec3(0.);
  for(int i=0;i<8;i++){ if(float(i)>=uND) break; float d=uD[i].w; if(d<=0.) continue; vec3 q=vP-uD[i].xyz; float a=dot(q,uDn[i]); q-=uDn[i]*a; if(abs(a)>.24) continue; float r=.07+d*1.9; float r2=dot(q,q)/(r*r); float k=1.-r2; if(k>0.) g+=uDn[i]*0.+q*(-4.*d*k/(r*r))*dot(uDn[i],no); dm=max(dm,smoothstep(1.7,.0,r2)*min(1.,d*28.)); ds=max(ds,smoothstep(1.0,.75,abs(sqrt(r2)-.95)*6.)*min(1.,d*20.)); }
  g-=no*dot(g,no); gDent=dm;
  int id=int(floor((pow(vId,1./2.4)*1.055-.055)*255./32.-.25+.5)); float tone=(vTone-.5);
  float field=edge*(.62+.62*uWear)+.30*A.r+.34*B.r+dm*.42+ds*.10-.36+.34*uWear+.24*smoothstep(.45,.85,M.g)*(.5+uWear)*smoothstep(.15,.5,ao); { float pa=tri(P*.30+.13,w).r*.55+B.r*.30+A.r*.22; field+=smoothstep(.56-.06*uWear,.70-.06*uWear,pa)*(.10+.34*uWear); }
  { float hf=tri(P*7.3+.21,w).r-.5; field+=hf*.085; } float fw=max(.010,fwidth(field)*.75);
  float scr=A.g*smoothstep(.36,.62,B.r+uWear*.3+dm*.6);
  vec3 steel=mix(vec3(.56,.545,.52),vec3(.36,.345,.33),A.r)*(1.+tone*.25), rust=mix(vec3(.20,.075,.026),vec3(.085,.036,.018),A.b);
  vec3 c; float met, rou, bump, rough3=.35;
  float old=smoothstep(.50,.82,B.r*.7+cav*.35+streak*.25-dm*.5); // how long ago the paint went here: rust
  if(id==0||id==6){ vec3 pc=id==0?uPaint:uAccent; 
#ifdef DECAL
    { vec2 s=uDecSide>2.5?vec2(-vP.x,vP.y):uDecSide>1.5?vec2(vP.z,vP.y):uDecSide>.5?vec2(-vP.z,vP.y):vP.xy; vec2 q=(s-uDecRect.xy)/uDecRect.zw+.5; float f=uDecSide>.5&&uDecSide<2.5?abs(no.x):no.z; if(f>.35&&q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.){ vec4 t=texture2D(uDecal,q); pc=mix(pc,t.rgb,t.a*(.86+.14*A.r)); } }
#endif
    pc*=(1.+tone*.16)*(.80+.34*B.r); pc=mix(pc,pc*.46+.012,smoothstep(.56,.92,streak)*smoothstep(.38,.66,B.b)*(.25+.5*uWear)); float soot=smoothstep(.40,.95,(1.-ao)*.85+cav*.7+(A.b-.5)*.5+(B.r-.5)*.5); pc=mix(pc,vec3(.032,.026,.021),soot*(.35+.55*uWear));
    float chip=smoothstep(.60-fw,.60+fw,field), prim=smoothstep(.555-fw,.555+fw,field)*(1.-chip); float line=smoothstep(.30,.55,scr);
    c=mix(pc,vec3(.075,.045,.035),prim*.75); met=0.; rou=mix(.22,.56,smoothstep(.3,.7,B.r*.6+A.r*.4))+prim*.12; bump=-chip*.55-line*.2; rough3=.085;
    float bare=max(chip,line*.85); vec3 un=mix(steel,rust,old*.85); c=mix(c,un,bare); met=mix(0.,1.-old*.9,bare); rou=mix(rou,mix(.22+.24*A.b,.88,old),bare);
    float run=smoothstep(.62,.95,streak)*smoothstep(.42,.60,field+cav*.2)*(1.-bare)*.55*uWear; c=mix(c,rust*1.15,run); rou=mix(rou,.85,run*.6);
  } else if(id==1||id==4){ c=id==4?mix(vec3(.55,.36,.13),vec3(.20,.12,.05),A.r):steel; met=1.; rou=.17+.26*A.r+.12*A.b; float r=smoothstep(.74,.98,B.r+cav*.35+(uWear-.5)*.3); c=mix(c,rust,r*.7); met*=1.-r*.75; rou=mix(rou,.85,r); bump=-A.g*.2; rough3=.25;
  } else if(id==2){ c=mix(vec3(.085,.080,.076),vec3(.040,.037,.035),A.b)*(1.+tone*.5); met=.55; rou=.58+.22*A.b; float e=smoothstep(.55,.85,edge+A.r*.35); c=mix(c,steel*.8,e*.8); met=mix(met,1.,e); rou=mix(rou,.36,e); float r=smoothstep(.70,.95,B.r+cav*.2); c=mix(c,rust*.8,r*.6); met*=1.-r*.6; bump=0.; rough3=.62;
  } else if(id==3){ c=vec3(.018)*(1.+A.b); met=0.; rou=.72+.2*A.b; c=mix(c,vec3(.075,.062,.05),smoothstep(.5,.9,B.r)*.5); bump=0.; rough3=.5;
  } else if(id==7){ // turned on a lathe: fine rings, bright, a film of oil
    c=mix(vec3(.60,.585,.565),vec3(.44,.425,.41),A.r*.7)*(1.+tone*.2); met=1.; rou=.15+.17*A.r+.10*A.b; float r=smoothstep(.86,1.,B.r+cav*.35); c=mix(c,rust,r*.4); met*=1.-r*.5; bump=-A.g*.1; rough3=.10;
  } else { c=vec3(.10,.07,.03); met=0.; rou=.18; bump=0.; rough3=0.; gEmit=uLampCol*uLamp*(.55+.45*smoothstep(.2,.9,ao)); }
  if(vHeat>.01){ float h=clamp(vHeat*(.75+.5*B.r),0.,1.); vec3 hc=mix(vec3(.42,.27,.12),vec3(.30,.13,.16),smoothstep(.35,.6,h)); hc=mix(hc,vec3(.12,.15,.26),smoothstep(.6,.8,h)); hc=mix(hc,vec3(.16,.14,.13),smoothstep(.82,1.,h)); c=mix(c,hc,.75*smoothstep(.0,.3,h)*step(.3,met)); }
  if(id!=5){ // grease and dust where nothing rubs it off
    float gr=smoothstep(.12,.75,cav*.95+(1.-ao)*.30+(A.r-.5)*.35); c=mix(c,mix(vec3(.030,.024,.019),vec3(.012),A.r),gr*.80); met*=1.-gr*.8; rou=mix(rou,mix(.42,.9,A.b),gr*.85);
    float du=smoothstep(.35,.95,no.y*.75+B.r*.4)*(1.-gr)*.15; c=mix(c,vec3(.19,.155,.12),du*(1.-dm)); met*=1.-du*.8; rou=mix(rou,.95,du);
    float oil=uOil*smoothstep(.52,.70,streak*.8+B.r*.35)*smoothstep(-.2,.5,ao); c=mix(c,vec3(.010,.007,.005),oil*.92); met*=1.-oil; rou=mix(rou,.12,oil); }
  diffuseColor.rgb=c; gBump=bump; rough3+=dm*2.6;
#ifndef LOW
  { vec3 t=triN(P*1.9,w,no)+triN(P*.8+.2,w,no)*dm; g+=(t-no*dot(t,no))*rough3; }
#endif
  gN=normalize(no-g); gMR=vec2(met,rou);
}
`,t4={uGrime:{value:null},uGrimeN:{value:null},uLamp3:{value:new W(-.35,.72,.6).normalize()},uLampC:{value:new K(3,2.9,2.75)},uRimC:{value:new K(14,12,9)}};function n4({mask:e,low:t,decal:n,seed:r=0}){let i={uBare:{value:0},uD:{value:Array.from({length:8},()=>new xr)},uDn:{value:Array.from({length:8},()=>new W(0,0,-1))},uND:{value:0},uMask:{value:e},uGrime:t4.uGrime,uGrimeN:t4.uGrimeN,uLamp3:t4.uLamp3,uLampC:t4.uLampC,uRimC:t4.uRimC,uDecal:{value:null},uDecRect:{value:new xr(0,0,1,1)},uDecSide:{value:0},uPaint:{value:new K(.3,.055,.028)},uAccent:{value:new K(.02,.018,.016)},uLampCol:{value:new K(1,.52,.16)},uLamp:{value:5},uWear:{value:.5},uHot:{value:0},uOil:{value:0},uSeed:{value:r}},a=new ad({color:0xffffff});return a.defines={STANDARD:``},t&&(a.defines.LOW=``),n&&(a.defines.DECAL=``),a.userData.u=i,a.onBeforeCompile=e=>{Object.assign(e.uniforms,i),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 color;
`+T2).replace(`#include <uv_vertex>`,`vU=uv; vP=position; vNo=normal; vId=color.r; vTone=color.g; vHeat=color.b;`).replace(`#include <begin_vertex>`,`vec3 transformed=position+dent(position);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
vec2 gMR;
`+E2).replace(`#include <map_fragment>`,e4).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor=gMR.y;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor=gMR.x;`).replace(`#include <normal_fragment_maps>`,`normal=normalize(normalMatrix*gN); {
        vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec2 dh=vec2(dFdx(gBump),dFdy(gBump))*.0014; vec3 R1=cross(sy,normal), R2=cross(normal,sx); float det=dot(sx,R1)*(gl_FrontFacing?1.:-1.); vec3 gr=sign(det)*(dh.x*R1+dh.y*R2); normal=normalize(abs(det)*normal-gr); }`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance+=gEmit;`).replace(`#include <lights_fragment_end>`,`{ // the pit's own work lamp: big, soft, high on the camera side. only the machines need it
        IncidentLight wl; vec3 L=(viewMatrix*vec4(uLamp3,0.)).xyz; float wrap=saturate(dot(normal,L)*.8+.2); wl.direction=L; wl.color=uLampC*wrap*mix(.35,1.,gAO); wl.visible=true; RE_Direct(wl, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
        L=normalize((viewMatrix*vec4(-.70,.50,-.52,0.)).xyz); wl.direction=L; wl.color=uRimC*smoothstep(-.05,.6,dot(normal,L))*mix(.15,1.,gAO); RE_Direct(wl, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight); }
#include <lights_fragment_end>`).replace(`#include <aomap_fragment>`,`{ float o=mix(gAO,1.,.06)*(1.-gCav*.45); reflectedLight.indirectDiffuse*=o; float nv=saturate(dot(geometryNormal,geometryViewDir)); reflectedLight.indirectSpecular*=saturate(pow(nv+o,exp2(-16.*material.roughness-1.))-1.+o); reflectedLight.directSpecular*=mix(.35,1.,smoothstep(.0,.35,gAO)); }`)},a.customProgramCacheKey=()=>`skin`+ +!!t+ +!!n,a}var r4=`./robots/`,i4=()=>new W,a4=i4(),o4=i4(),s4=i4(),c4=i4(),l4=new W(0,1,0),u4=new rr,d4=new rr,f4=new rr,p4=new G;new W(1,1,1);var m4=new ad({color:0xb9b6b0,metalness:1,roughness:.16}),h4=new ad({color:1710359,metalness:.6,roughness:.5}),g4=new ad({color:855309,metalness:0,roughness:.55}),_4=(()=>{let e=new yu(1,1,1,18,1,!0);return e.translate(0,.5,0),e})(),v4=new r([[0,0],[.9,0],[1.25,.02],[1.25,.1],[1.05,.13],[1.05,.82],[1.28,.84],[1.28,.97],[1.1,1],[.7,1]].map(([e,t])=>new U(e,t)),20),y4={a:{body:`boxer`,head:`boar`,left:`fist`,right:`fist`,core:`steam`,paint:`#8f2f1c`,accent:`#2b2c2e`,wear:.55,number:`07`,name:`STOKER`,logo:null},b:{body:`strider`,head:`hood`,left:`fist`,right:`fist`,core:`electric`,paint:`#b9b5a4`,accent:`#2f3c43`,wear:.55,number:`31`,name:`HARROW`,logo:null}},b4={boxer:{chest:[0,.56,.3,.3],leg:[0,-.185,.15,.075]},strider:{chest:[0,.6,.26,.26],leg:[0,-.185,.15,.075]},crusher:{chest:[.44,.565,.24,.24],leg:[0,-.185,.15,.075]},fourarm:{chest:[.27,.85,.2,.2],leg:[0,-.185,.15,.075]}},x4=[`uarm`,`farm`,`fist`,`thigh`,`shin`,`foot`,`uarm2`,`farm2`,`fist2`],S4=[`pelvis`,`chest`,`uarm`,`farm`,`thigh`,`shin`,`foot`,`uarm2`,`farm2`,`fist2`],C4=e=>e.replace(`upperarm`,`uarm`).replace(`forearm`,`farm`),w4={crusher:{neck:[0,.79,.25],up:.3,deep:.2},fourarm:{deep:.1},boxer:{deep:.04}},T4=class{constructor(e,t,n=0){this.kit=e,this.mir=n,this.root=new ta,this.j={},this.meshes={},this.worn={},this.loose={},this.was={},this.spin={L:0,R:0},this.ext={L:0,R:0},this.turn={L:0,R:0};let r=(e,t)=>{let n=new ta;return n.name=e,t.add(n),this.j[e]=n,n},i=r(`pelvis`,this.root),a=r(`chest`,i);r(`head`,a);for(let e of[`L`,`R`]){let t=r(`uarm`+e,a),n=r(`farm`+e,t);r(`fist`+e,n);let o=r(`uarm2`+e,a),s=r(`farm2`+e,o);r(`fist2`+e,s);let c=r(`thigh`+e,i),l=r(`shin`+e,c);r(`foot`+e,l)}this.side={};for(let e of x4){let t=new ta;t.scale.x=-1,this.j[e+`R`].add(t),this.side[e]=t}this.decal=document.createElement(`canvas`),this.decal.width=512,this.decal.height=512,this.decalTex=new mu(this.decal),this.decalTex.colorSpace=rn,this.decalTex.anisotropy=8,this.numC=document.createElement(`canvas`),this.numC.width=512,this.numC.height=256,this.numTex=new mu(this.numC),this.numTex.colorSpace=rn,this.numTex.anisotropy=8,this.rods=new fl(_4,m4,64),this.barrels=new fl(v4,h4,64);for(let e of[this.rods,this.barrels])e.castShadow=e.receiveShadow=!0,e.frustumCulled=!1,this.root.add(e);this.hoseN=9,this.hoseG=function(e){let t=new ss,n=e*13*t3,r=[];for(let t=0;t<e;t++)for(let e=0;e<e3;e++)for(let n=0;n<t3;n++){let i=t*13*t3,a=i+e*t3+n,o=i+e*t3+(n+1)%t3,s=a+t3,c=o+t3;r.push(a,o,s,o,c,s)}return t.setIndex(r),t.setAttribute(`position`,new _o(new Float32Array(n*3),3)),t.setAttribute(`normal`,new _o(new Float32Array(n*3),3)),t}(this.hoseN),this.hoses=new mc(this.hoseG,g4),this.hoses.castShadow=this.hoses.receiveShadow=!0,this.hoses.frustumCulled=!1,this.root.add(this.hoses),this.build({...t})}add(e,t,n,{bone:r,side:i=``,slot:a,decal:o}){let s=this.kit.mods[e],c=s.geo[t];if(!c)return null;let l=t.slice(t.lastIndexOf(`_`)+1),u=new mc(c,n4({mask:s.mask,low:this.kit.low,decal:o,seed:(i===`R`?3.7:0)+e.length*5.3}));for(u.castShadow=u.receiveShadow=!0,u.name=r+i+`_`+l;this.meshes[u.name];)u.name+=`+`;return u.userData={part:l,bone:r+i,slot:a,mod:e},n.add(u),this.meshes[u.name]=u,u}build(e){this.look=e;for(let e in this.meshes)this.meshes[e].removeFromParent(),this.meshes[e].material.dispose();this.meshes={},this.rings=[],this.moving={L:{},R:{}};let t=this.kit.mods,n=this.sk={...t[e.body].sk,...w4[e.body]},r=this.j;this.fit(n);for(let t of S4)for(let n of[`frame`,`plate`,`back`])for(let i of x4.includes(t)?[`L`,`R`]:[``]){let a=n===`plate`&&(t===`chest`||t===`thigh`),o=this.add(e.body,t+`_`+n,i===`R`?this.side[t]:r[t+i],{bone:t,side:i,slot:`body`,decal:a});if(!o||!a)continue;let s=o.material.userData.u,c=b4[e.body];s.uDecal.value=t===`chest`?this.decalTex:this.numTex,s.uDecSide.value=t===`chest`||i===`L`?0:3,s.uDecRect.value.set(...t===`chest`?c.chest:c.leg)}for(let t=0;t<3;t++)for(let[r,i,a,o,s,c]of[[`spine`,`pelvis`,[0,.1,0],`chest`,[0,.06,0],.12+.38*t],[`neckring`,`chest`,[0,n.neck[1]+.02,n.neck[2]-.03],`head`,[0,-.03,0],.45*t]]){let n=this.add(e.body,r+`_frame`,this.root,{bone:r+t,slot:`body`});n&&this.rings.push({o:n,a:i,p:a,b:o,q:s,f:c})}for(let t of[`frame`,`plate`,`back`])this.add(e.head,`head_`+t,r.head,{bone:`head`,slot:`head`}),this.add(e.core,`core_`+t,r.chest,{bone:`core`,slot:`core`});for(let t of[`L`,`R`]){let n=t===`L`!=!!this.mir,i=n?e.left:e.right,a=t===`R`?this.side.fist:r.fistL,o=n?`left`:`right`;for(let e of[`frame`,`plate`])this.add(i,`fist_`+e,a,{bone:`fist`,side:t,slot:o});i===`saw`&&(this.moving[t].blade=this.add(i,`blade_frame`,a,{bone:`blade`,side:t,slot:o}))?.position.set(.046,-.315,.025),i===`ram`&&(this.moving[t].rod=this.add(i,`rod_frame`,a,{bone:`rod`,side:t,slot:o})),i===`ball`&&(this.moving[t].links=Array.from({length:12},()=>this.add(i,`link_frame`,this.root,{bone:`link`,side:t,slot:o})),this.moving[t].ball=this.add(i,`ball_frame`,this.root,{bone:`ball`,side:t,slot:o}))}this.paint(e),this.rams=[];for(let n of[e.body,e.head,e.core])for(let e of t[n].sk.rams||[]){let t=C4(e.a),n=C4(e.b);if(x4.includes(t))for(let r of[`L`,`R`]){let i=r===`L`?1:-1;this.rams.push({a:t+r,b:n+r,p:[e.p[0]*i,e.p[1],e.p[2]],q:[e.q[0]*i,e.q[1],e.q[2]],r:e.r})}else this.rams.push({a:t,b:n,p:e.p,q:e.q,r:e.r})}this.rods.count=this.barrels.count=Math.min(64,this.rams.length),this.balls={};let i=n.shoulder,a=this.hoseList=[],o=Math.min(1,n.uarm/.52);for(let e of[1,-1]){let t=e>0?`L`:`R`;a.push({a:`chest`,p:[e*i[0]*.52,i[1]-.12,-.24],b:`uarm`+t,q:[e*-.03,-.18,-.1],r:.02,sag:.14},{a:`uarm`+t,p:[e*.05,-.24*o,-.09],b:`farm`+t,q:[e*.055,-.18,-.07],r:.015,sag:.12},{a:`pelvis`,p:[e*n.hip*.55,-.02,-.17],b:`thigh`+t,q:[e*.05,-.24,-.11],r:.018,sag:.12},{a:`chest`,p:[e*.1,n.neck[1]-.06,-.16],b:`head`,q:[e*.07,.08,-.13],r:.012,sag:.1})}a.push({a:`pelvis`,p:[0,.04,-.16],b:`chest`,q:[.06,.2,-.2],r:.022,sag:.08}),this.gone||={};for(let e in this.gone)this.meshes[e]&&(this.meshes[e].visible=!1);this.insides(e),this.bare(),n.back=this.hull()}hull(){let e={pelvis:[],chest:[],head:[]},t=[];for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)for(let r=-1;r<=0;r++)(e||n||r)&&t.push([e,n,r]);for(let n in e){let r=t.map(()=>[-9,null]);for(let e of this.j[n].children){if(!e.isMesh||e.userData.part===`guts`)continue;let n=e.geometry.attributes.position,i=Math.max(1,n.count>>12);for(let e=0;e<n.count;e+=i){let i=n.getX(e),a=n.getY(e),o=n.getZ(e);t.forEach((e,t)=>{let n=i*e[0]+a*e[1]+o*e[2];n>r[t][0]&&(r[t]=[n,[i,a,o]])})}}e[n]=r.map(e=>e[1]).filter(Boolean)}return e}behead(){let e=null,t=Object.values(this.meshes).filter(e=>e.parent===this.j.head&&e.visible).sort((e,t)=>(t.userData.part===`frame`)-(e.userData.part===`frame`));for(let n of t){n.updateWorldMatrix(!0,!1);let t=new mc(n.geometry,n.material);t.castShadow=t.receiveShadow=!0,e?e.add(t):(e=t,t.matrixAutoUpdate=!1,t.matrix.copy(n.matrixWorld)),n.visible=!1,this.gone[n.name]=1}return this.gone.off=1,this.bare(),e}fit(e){let t=this.j;t.chest.position.set(0,e.waist,0),t.head.position.fromArray(e.neck);let n=e.shoulder2||[0,0,0];for(let[r,i]of[[`L`,1],[`R`,-1]])t[`uarm`+r].position.set(e.shoulder[0]*i,e.shoulder[1],e.shoulder[2]),t[`farm`+r].position.set(0,-e.uarm,0),t[`fist`+r].position.set(0,-e.farm,0),t[`thigh`+r].position.set(e.hip*i,0,0),t[`shin`+r].position.set(0,-e.thigh,0),t[`foot`+r].position.set(0,-e.shin,0),t[`uarm2`+r].position.set(n[0]*i,n[1],n[2]),t[`farm2`+r].position.set(0,-(e.uarm2||0),0),t[`fist2`+r].position.set(0,-(e.farm2||0),0)}paint(e){Object.assign(this.look,e);let t=new K(this.look.paint),n=new K(this.look.accent);for(let e in this.meshes){let r=this.meshes[e].material.userData.u;r.uPaint.value.copy(t),r.uAccent.value.copy(n),r.uWear.value=this.look.wear}for(let e in this.worn)this.wearOf(e);let r=t.r*.3+t.g*.59+t.b*.11>.22?`#1b1a18`:`#e4dfd0`,i=this.decal.getContext(`2d`);if(i.clearRect(0,0,512,512),this.look.logo){let e=this.look.logo,t=Math.min(512/e.width,512/e.height)*.96;i.drawImage(e,256-e.width*t/2,256-e.height*t/2,e.width*t,e.height*t)}else E4(i,this.look.number,256,256,430,r);this.decalTex.needsUpdate=!0;let a=this.numC.getContext(`2d`);a.clearRect(0,0,512,256),E4(a,this.look.number,256,128,230,r),this.numTex.needsUpdate=!0}wearOf(e){for(let t in this.meshes){let n=this.meshes[t];n.userData.bone===e&&(n.material.userData.u.uWear.value=this.look.wear+(1.25-this.look.wear)*(this.worn[e]||0)**.75)}}jiggle(e,t){for(let e in this.loose){let n=this.loose[e],r=this.meshes[e+`_plate`];if(!r||!r.visible)continue;let i=e.endsWith(`R`)?-1:1,a=this.j[e].getWorldPosition(a4),o=this.was[e]||={p:a.clone(),a:0,w:0};if(t>0){let e=Math.max(-9,Math.min(9,(a.x-o.p.x)/t));o.w+=(-160*o.a-7*o.w+e*6)*Math.min(t,.03),o.a+=o.w*Math.min(t,.03),o.a=Math.max(-1,Math.min(1,o.a)),o.p.copy(a)}r.rotation.set(n*(.03+o.a*.06),n*i*.035,n*i*(.075+o.a*.05))}}insides(e){let t=this.built={};for(let[n,r]of[[e.body,`chest`],[e.head,`head`]]){let e=()=>{if(this.built!==t)return;let e=Object.keys(this.kit.mods[`in_`+n].geo).find(e=>e.endsWith(r+`_guts`)),i=e&&this.add(`in_`+n,e,this.j[r],{bone:r,slot:r===`chest`?`body`:`head`});if(i){let e=i.material.userData.u;e.uPaint.value.set(this.look.paint),e.uAccent.value.set(this.look.accent),this.wearOf(r),this.bare()}};this.kit.mods[`in_`+n]?e():this.kit.load(`in_`+n).then(e,()=>{})}}bare(){for(let e in this.meshes){let t=this.meshes[e],{part:n,bone:r}=t.userData,i=+!!this.gone[r+`_plate`];n===`guts`&&(t.visible=!!i&&!(r===`head`&&this.gone.off)),n!==`plate`&&(t.material.userData.u.uBare.value=i)}}setLamp(e){for(let t in this.meshes)this.meshes[t].material.userData.u.uLamp.value=e}dent(e,t,n,r){let i=this.meshes[e];if(!i||!i.visible)return;i.updateWorldMatrix(!0,!1);let a=i.material.userData.u,o=i.worldToLocal(a4.copy(t)),s=o4.copy(n).transformDirection(p4.copy(i.matrixWorld).invert()),c=i.geometry.boundingBox;o.clamp(c.min,c.max);let l=a.uND.value,u=-1;for(let e=0;e<l;e++)s4.set(a.uD.value[e].x,a.uD.value[e].y,a.uD.value[e].z).distanceTo(o)<.06&&(u=e);if(u>=0)a.uD.value[u].w=Math.min(.055,a.uD.value[u].w+r*.5);else{if(l>=8){let e=0;for(let t=1;t<8;t++)a.uD.value[t].w<a.uD.value[e].w&&(e=t);l=e}else a.uND.value=l+1;a.uD.value[l].set(o.x,o.y,o.z,r),a.uDn.value[l].copy(s)}}oil(e,t){for(let n in this.meshes)if(this.meshes[n].userData.bone===e){let e=this.meshes[n].material.userData.u;e.uOil.value=Math.max(e.uOil.value,t)}}shed(e){let t=this.meshes[e];if(!t||!t.visible)return null;t.updateWorldMatrix(!0,!1);let n=new mc(t.geometry,t.material);return n.castShadow=n.receiveShadow=!0,n.matrixAutoUpdate=!1,n.matrix.copy(t.matrixWorld),t.visible=!1,this.gone[e]=1,this.bare(),n}repair(){this.gone={},this.worn={},this.loose={},this.was={};for(let e in this.meshes){this.meshes[e].visible=!0,this.meshes[e].rotation.set(0,0,0);let t=this.meshes[e].material.userData.u;t.uWear.value=this.look.wear,t.uND.value=0,t.uOil.value=0,t.uD.value.forEach(e=>e.set(0,0,0,0))}this.bare()}follow(){this.root.updateMatrixWorld(!0);let e=p4.copy(this.root.matrixWorld).invert(),t=new G,n=(t,n,r)=>r.fromArray(n).applyMatrix4(this.j[t].matrixWorld).applyMatrix4(e);this.rams.forEach((e,r)=>{if(r>63)return;n(e.a,e.p,a4),n(e.b,e.q,o4),s4.subVectors(o4,a4);let i=s4.length()||.01;s4.divideScalar(i),u4.setFromUnitVectors(l4,s4);let a=Math.min(i*.62,e.len||=i*.56);this.barrels.setMatrixAt(r,t.compose(a4,u4,c4.set(e.r,a,e.r))),u4.setFromUnitVectors(l4,s4.negate()),this.rods.setMatrixAt(r,t.compose(o4,u4,c4.set(e.r*.62,i*.98-a*.5,e.r*.62)))}),this.rods.instanceMatrix.needsUpdate=this.barrels.instanceMatrix.needsUpdate=!0;for(let t of this.rings)this.j[t.a].getWorldQuaternion(u4),this.j[t.b].getWorldQuaternion(d4),u4.slerp(d4,t.f).premultiply(f4.setFromRotationMatrix(e)),n(t.a,t.p,a4),n(t.b,t.q,o4),t.o.position.lerpVectors(a4,o4,t.f),t.o.quaternion.copy(u4);let r=this.hoseG.attributes.position.array,i=this.hoseG.attributes.normal.array,a=0;this.hoseList.forEach(e=>{n(e.a,e.p,a4),n(e.b,e.q,o4),e.len||=a4.distanceTo(o4)*1.25;let t=s4.addVectors(a4,o4).multiplyScalar(.5),o=a4.distanceTo(o4),s=Math.sqrt(Math.max(4e-4,e.len*e.len-o*o))*.55+e.sag*.3;t.y-=s*.55,t.z-=s*.75,a=function(e,t,n,r,i,a,o){let s=!0;for(let c=0;c<=e3;c++){let l=c/e3,u=1-l;a3.set(r.x*u*u+2*i.x*u*l+a.x*l*l,r.y*u*u+2*i.y*u*l+a.y*l*l,r.z*u*u+2*i.z*u*l+a.z*l*l),n3.set((i.x-r.x)*u+(a.x-i.x)*l,(i.y-r.y)*u+(a.y-i.y)*l,(i.z-r.z)*u+(a.z-i.z)*l).normalize(),s&&=(r3.set(1,0,0),Math.abs(n3.x)>.8&&r3.set(0,0,1),!1),r3.addScaledVector(n3,-r3.dot(n3)).normalize(),i3.crossVectors(n3,r3);for(let r=0;r<t3;r++){let i=r/t3*Math.PI*2,a=Math.cos(i),s=Math.sin(i),c=r3.x*a+i3.x*s,l=r3.y*a+i3.y*s,u=r3.z*a+i3.z*s;e[n]=a3.x+c*o,e[n+1]=a3.y+l*o,e[n+2]=a3.z+u*o,t[n]=c,t[n+1]=l,t[n+2]=u,n+=3}}return n}(r,i,a,a4,t,o4,e.r)}),this.hoseG.attributes.position.needsUpdate=this.hoseG.attributes.normal.needsUpdate=!0}};function E4(e,t,n,r,i,a){e.save(),e.fillStyle=a,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`820 ${i}px SofiaX,"Arial Narrow",Impact,sans-serif`,e.translate(n,r);let o=e.measureText(t).width,s=Math.min(1,480/o);e.scale(s,1),e.fillText(t,0,i*.06),e.restore()}var e3=12,t3=7,n3=i4(),r3=i4(),i3=i4(),a3=i4(),{sin:o3,cos:s3,hypot:c3,acos:l3,atan2:u3,asin:d3,min:f3,max:p3,PI:m3}=Math,h3=(e,t,n)=>e<t?t:e>n?n:e,g3={knee:[.06,2.35],elbow:[.1,2.35],ankle:[-1.15,1.2],waist:[[-.55,.75],[-.95,.95],[-.38,.38]],neck:[[-.55,.6],[-.95,.95],[-.4,.4]],twist:1.5},_3=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]],v3=e=>[-e[0],-e[1],-e[2],e[3]],y3=(e,t)=>{let[n,r,i,a]=e,o=2*(r*t[2]-i*t[1]),s=2*(i*t[0]-n*t[2]),c=2*(n*t[1]-r*t[0]);return[t[0]+a*o+r*c-i*s,t[1]+a*s+i*o-n*c,t[2]+a*c+n*s-r*o]},b3=(e,t,n)=>_3(_3([0,o3(t/2),0,s3(t/2)],[o3(e/2),0,0,s3(e/2)]),[0,0,o3(n/2),s3(n/2)]),x3=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],S3=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],C3=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],w3=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],T3=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],E3=e=>c3(e[0],e[1],e[2]),e6=e=>{let t=E3(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},t6=(e,t,n)=>{let r=e[0]+t[1]+n[2];if(r>0){let i=Math.sqrt(r+1)*2;return[(t[2]-n[1])/i,(n[0]-e[2])/i,(e[1]-t[0])/i,i/4]}if(e[0]>t[1]&&e[0]>n[2]){let r=Math.sqrt(1+e[0]-t[1]-n[2])*2;return[r/4,(t[0]+e[1])/r,(n[0]+e[2])/r,(t[2]-n[1])/r]}if(t[1]>n[2]){let r=Math.sqrt(1+t[1]-e[0]-n[2])*2;return[(t[0]+e[1])/r,r/4,(n[1]+t[2])/r,(n[0]-e[2])/r]}let i=Math.sqrt(1+n[2]-e[0]-t[1])*2;return[(n[0]+e[2])/i,(n[1]+t[2])/i,i/4,(e[1]-t[0])/i]};function n6(e,t,n,r,i,a,o,s,c){let l=S3(t,e),u=E3(l),d=u>1e-5?C3(l,1/u):[0,-1,0],f=Math.sqrt(n*n+r*r+2*n*r*s3(o[0])),p=Math.sqrt(n*n+r*r+2*n*r*s3(o[1]));if(a<0){let e=f*.93,t=f-e;u>e&&(u=e+t*(1-Math.exp((e-u)/t)))}u=h3(u,p,f);let m=S3(i,C3(d,w3(i,d))),h=s.e&&S3(s.e,C3(d,w3(s.e,d)));if(h&&E3(h)>.05){let e=e6(h),t=h3((E3(m)/E3(i)-.12)/.35,0,1);m=x3(C3(e6(m),t),C3(e,1-t)),m=e6(S3(m,C3(d,w3(m,d))));let n=u3(w3(T3(e,m),d),w3(e,m)),r=15*(c||0)+.001;if(Math.abs(n)>r&&c){let t=n>0?r:-r;m=e6(x3(C3(e,s3(t)),C3(T3(d,e),o3(t))))}}E3(m)<.001&&(m=T3(d,[1,0,0])),m=e6(m),s.e=m;let g=h3((n*n+u*u-r*r)/(2*n*u),-1,1),_=Math.sqrt(1-g*g),v=e6(x3(C3(d,g),C3(m,_))),y=C3(v,-1),b=S3(C3(m,a),C3(v,w3(C3(m,a),v)));b=e6(b);let x=T3(y,b),S=m3-l3(h3((n*n+r*r-u*u)/(2*n*r),-1,1));return{q:t6(x,y,b),ang:S*a,end:x3(e,C3(d,u)),short:E3(S3(t,e))-u}}var r6=(e,t)=>[h3(e[0],...t[0]),h3(e[1],...t[1]),h3(e[2],...t[2])];function i6(e,t,n={}){let r=b3(...t.pr),i=t.p,a=b3(...r6(t.cr,g3.waist)),o=_3(r,a),s=x3(i,y3(r,[0,e.waist,0])),c=b3(...r6(t.hr,g3.neck));n.pelvis={p:i,q:r},n.chest={q:a,w:o,p:s},n.head={q:c,w:_3(o,c),p:x3(s,y3(o,e.neck))};for(let a of[`L`,`R`]){let c=a===`L`?1:-1,l=[e.shoulder[0]*c,e.shoulder[1],e.shoulder[2]],u=v3(o),d=y3(u,S3(t.hand[a],s));{let t=e.shoulder[0]*.74,n=Math.abs(d[0])/t,r=e=>(e=h3(e,0,1))*e*(3-2*e);if(n<1&&d[2]>-.55){let t=-.5+.96*Math.sqrt(1-n*n),i=r((d[1]+.4)/.2)*r((e.neck[1]+.22-d[1])/.2);d[2]<t&&(d=[d[0],d[1],d[2]+(t-d[2])*i])}}let f=[t.pole[a][0]*c,t.pole[a][1],t.pole[a][2]],p=n6(l,d,e.uarm,e.farm,f,-1,g3.elbow,n[`stA`+a]||={},t.dt),m=h3(t.tw[a],-g3.twist,g3.twist)*c;if(n[`uarm`+a]={q:p.q},n[`farm`+a]={q:_3([o3(p.ang/2),0,0,s3(p.ang/2)],[0,o3(m*.5),0,s3(m*.5)]),ang:-p.ang},n[`fist`+a]={q:[0,0,0,1],w:x3(s,y3(o,p.end))},n[`fist`+a].short=p.short,t.hand2){let r=n6([e.shoulder2[0]*c,e.shoulder2[1],e.shoulder2[2]],y3(u,S3(t.hand2[a],s)),e.uarm2,e.farm2,[c*.9,-.8,-.35],-1,g3.elbow,n[`stB`+a]||={},t.dt);n[`uarm2`+a]={q:r.q},n[`farm2`+a]={q:[o3(r.ang/2),0,0,s3(r.ang/2)],ang:-r.ang}}let h=x3(i,y3(r,[e.hip*c,0,0])),g=t.foot[a],_=g.yaw,v=n6(h,g.p,e.thigh,e.shin,g.pole||[o3(_)*.9+c*.1,.12,s3(_)],1,g3.knee,n[`stK`+a]||={},t.dt),y=_3(v3(r),v.q),b=[o3(v.ang/2),0,0,s3(v.ang/2)],x=_3(v3(_3(v.q,b)),b3(g.pitch||0,_,0));{let e=a6(x),t=[h3(e[0],...g3.ankle),h3(e[1],-.95,.95),h3(e[2],-.55,.55)];n[`ankleOver`+a]=c3(e[0]-t[0],e[1]-t[1],e[2]-t[2]),n[`ankleE`+a]=e,n[`ankleOver`+a]>1e-6&&(x=b3(...t))}n[`thigh`+a]={q:y},n[`shin`+a]={q:b,ang:v.ang},n[`foot`+a]={q:x,p:v.end,short:v.short}}return n}var a6=e=>{let[t,n,r,i]=e;return[d3(h3(2*(i*t-n*r),-1,1)),u3(2*(t*r+i*n),1-2*(t*t+n*n)),u3(2*(t*n+i*r),1-2*(t*t+r*r))]},o6=(e,t,n)=>e<t?t:e>n?n:e,{sin:s6,cos:c6,abs:l6,exp:u6,max:d6,min:f6,PI:p6,hypot:m6,atan:h6}=Math,g6=e=>(e=o6(e,0,1))*e*(3-2*e),_6=(e,t,n)=>e+(t-e)*n,v6=`px.py.pz.pp.pw.pr.cp.cw.cr.hp.hw.hr.Lx.Ly.Lz.Lpx.Lpy.Lpz.Lt.La.Rx.Ry.Rz.Rpx.Rpy.Rpz.Rt.Ra.Lh.Rh.kn.fa`.split(`.`),y6=Object.fromEntries(v6.map((e,t)=>[e,t])),b6=v6.length,x6={px:0,py:-.1,pz:0,pp:.05,pw:-.46,pr:0,cp:.13,cw:-.12,cr:0,hp:.02,hw:.52,hr:0,Lx:.02,Ly:-.1,Lz:.66,Lpx:.55,Lpy:-1,Lpz:-.1,Lt:.45,La:0,Rx:.5,Ry:-.06,Rz:.5,Rpx:.7,Rpy:-1,Rpz:-.2,Rt:.45,Ra:0,Lh:0,Rh:.1,kn:0,fa:0},S6=v6.map(e=>e[0]===`p`?.025:e[0]===`c`?0:e===`Rh`?.03:e[0]===`L`||e[0]===`R`?-.012:-.02),C6={pw:-.4,cw:-.44,cp:.05,py:-.13,pz:-.17,Rx:-.3,Rz:-.2,Ry:-.14,Rpx:.5,Rpy:.75,Rpz:-1.3,hw:.78,Lz:.06,Ly:.05,Rh:-.1,hp:.06},w6={Lpx:1.3,Lpy:1.25,Lt:-.3},T6={py:-.08,pw:-.14,cw:-.14,cp:-.06,hp:-.08,hw:.3,Rx:-.72,Ry:.36,Rz:-.34,Rpx:.5,Rpy:.8,Rpz:-.6,Lz:-.1,Ly:.06},E6={py:-.16,pz:-.16,pw:-.36,cw:-.36,cp:.14,hw:.7,Rx:-.26,Ry:-.4,Rz:-.52,Rpx:.3,Rpy:.3,Rpz:-1.1,Lz:.04,Ly:.04,Rh:0},eb={py:-.18,pz:-.14,pw:-.38,cw:-.38,cp:.08,hw:.74,Rx:-.24,Ry:-.06,Rz:-.5,Rpx:.4,Rpy:.7,Rpz:-1.2,Lx:-.16,Lz:-.06,Ly:.02},tb={py:-.18,pz:-.1,pw:-.3,cw:-.32,cp:.12,hw:.6,Rx:-.62,Ry:-.16,Rz:-.34,Rpx:.9,Rpy:.3,Rpz:-.4,Lx:.22,Lz:-.1,Ly:-.08},nb={jab:[[0,{}],[.13,{pz:-.05,py:-.03,cw:.14,Lz:-.14,Lx:.02}],[.3,{pz:.17,py:-.06,pw:-.12,cw:-.32,cp:.07,hw:.4,hp:.05,La:1,Lt:.5,Rh:.25}],[.37,{pz:.17,py:-.06,pw:-.12,cw:-.3,cp:.07,hw:.38,La:.9,Lt:.5,Rh:.2}],[.6,{}]],cross:[[0,{}],[.13,{pz:-.04,py:-.05,pw:-.12,cw:-.16,Rz:-.12,Rx:-.06,hw:.26}],[.31,{pz:.22,py:-.09,pw:.62,cw:.46,cp:.13,hw:-1.02,hp:.04,Ra:1,Rt:.5,Rh:.62,Lz:-.18,Ly:.08}],[.38,{pz:.22,py:-.09,pw:.62,cw:.46,cp:.13,hw:-1.02,Ra:.9,Rt:.5,Rh:.6,Lz:-.18,Ly:.08}],[.66,{}]],hook:[[0,{}],[.17,{pz:0,py:-.1,pw:-.3,cw:-.3,hw:.52,Lx:.3,Lz:-.34,Ly:.02,...w6}],[.28,{pz:.1,py:-.09,pw:.12,cw:-.02,hw:-.05,Lx:.34,Lz:-.12,La:.45,Ly:.04,...w6}],[.36,{pz:.16,py:-.07,pw:.4,cw:.36,cr:.06,hw:-.72,La:1,Lh:.35,...w6}],[.46,{pz:.15,py:-.07,pw:.52,cw:.48,cr:.06,hw:-.95,Lx:-.42,Lz:-.1,La:.45,Lh:.35,...w6}],[.8,{}]],cock:[[0,{}],[e,C6],[e+.9,{...C6,py:-.2,pw:-.5,cw:-.5,Rz:-.23,Ry:-.2,hw:.92}],[9,{...C6,py:-.2,pw:-.5,cw:-.5,Rz:-.23,Ry:-.2,hw:.92}]],swing:[[0,C6],[.1,{...C6,py:-.17,pw:.05,cw:-.46,pz:.02,hw:.35,Rh:.3}],[.2,{pz:.2,py:-.15,pw:.56,cw:.02,cp:.14,hw:-.55,Rx:-.34,Rz:-.02,Ry:.04,Ra:.3,Rpx:.9,Rpy:.7,Rpz:-.6,Rh:.6}],[.3,{pz:.4,py:-.17,pw:.76,cw:.62,cp:.27,cr:.05,hw:-1.3,hp:-.08,Ra:1,Rt:.6,Rh:.85,Lz:-.36,Lx:.16,Ly:-.04}],[.42,{pz:.42,py:-.19,pw:.84,cw:.72,cp:.36,cr:.08,hw:-1.4,hp:-.14,Ra:.82,Rt:.6,Rh:.85,Rx:.1,Lz:-.4,Lx:.2,Ly:-.06}],[.6,{pz:.24,py:-.16,pw:.5,cw:.4,cp:.28,hw:-.8,Rz:-.1,Ry:-.12,Rh:.5,Lz:-.2}],[.86,{}]],cover:[[0,{}],[.1,{py:-.1,cp:.13,hp:.16,Lx:.06,Ly:.23,Lz:-.18,Lpx:-.25,Lt:.5,Rx:.1,Ry:.24,Rz:-.04,Rpx:-.35,Rt:.5,pw:.16,cw:.08,hw:-.2}],[9,{py:-.1,cp:.13,hp:.16,Lx:.06,Ly:.23,Lz:-.18,Lpx:-.25,Lt:.5,Rx:.1,Ry:.24,Rz:-.04,Rpx:-.35,Rt:.5,pw:.16,cw:.08,hw:-.2}]],slip:[[0,{}],[.14,{px:.17,py:-.21,pr:-.14,cr:-.24,cp:.2,hr:.22,hp:-.12,Ly:.1,Ry:.1}],[.27,{px:.15,py:-.21,pr:-.12,cr:-.2,cp:.2,hr:.18,hp:-.12,Ly:.1,Ry:.1}],[.46,{}]],hurt:[[0,{}],[.08,{py:-.05,cp:-.16,Lx:.1,Ly:-.14,Lz:-.12,Rx:-.14,Ry:-.16,Rz:-.1,hp:-.1}],[.24,{py:-.1,cp:.05,Lx:.1,Ly:-.2,Lz:-.1,Rx:-.12,Ry:-.2,Rz:-.08,hp:.1}],[.62,{}]],open:[[0,{}],[.16,{py:-.09,cp:.22,cw:.1,hp:.2,Lx:.22,Ly:-.42,Lz:-.36,Rx:-.3,Ry:-.46,Rz:-.34}],[.4,{py:-.13,cp:.28,cw:.16,hp:.26,cr:.08,Lx:.2,Ly:-.48,Lz:-.36,Rx:-.3,Ry:-.5,Rz:-.34}],[.72,{py:-.04,cp:.1,Ly:-.16,Lz:-.1,Ry:-.16,Rz:-.1}],[1,{}]],down:[[0,{}],[.22,{py:-.2,cp:.1,hp:.3,Ly:-.4,Lz:-.3,Ry:-.4,Rz:-.3,kn:.25}],[.62,{kn:1,cp:.34,pp:.22,hp:.42,pw:.3,cw:.14,hw:-.38,Lx:.1,Ly:-.5,Lz:-.14,Rx:-.1,Ry:-.62,Rz:-.08}],[.78,{kn:.96,cp:.28,pp:.2,hp:.3,pw:.3,cw:.14,hw:-.38,Lx:.1,Ly:-.48,Lz:-.14,Rx:-.1,Ry:-.6,Rz:-.08}],[1,{kn:1,cp:.36,pp:.22,hp:.46,pw:.3,cw:.14,hw:-.38,Lx:.1,Ly:-.5,Lz:-.14,Rx:-.1,Ry:-.62,Rz:-.08}],[99,{kn:1,cp:.36,pp:.22,hp:.46,pw:.3,cw:.14,hw:-.38,Lx:.1,Ly:-.5,Lz:-.14,Rx:-.1,Ry:-.62,Rz:-.08}]],rise:[[0,{kn:1,cp:.36,pp:.22,hp:.46,pw:.3,cw:.14,hw:-.38,Lx:.1,Ly:-.5,Lz:-.14,Rx:-.1,Ry:-.62,Rz:-.08}],[.35,{kn:.92,cp:.46,pp:.26,hp:.1,pw:.3,cw:.14,hw:-.38,Lx:.1,Ly:-.45,Lz:-.1,Rx:-.1,Ry:-.5,Rz:-.08}],[.85,{kn:.12,cp:.24,pp:.08,hp:-.05,Ly:-.25,Lz:-.1,Ry:-.25,Rz:-.1,py:-.06}],[1.15,{}]],ko:[[0,{}],[.1,{cp:-.3,hp:-.4,py:-.03,Lx:.16,Ly:.06,Lz:-.1,Rx:-.3,Ry:.04,Rz:-.1}],[.38,{cp:.12,hp:.15,py:-.24,pp:-.1,Lx:.24,Ly:-.42,Lz:-.36,Rx:-.42,Ry:-.42,Rz:-.36,fa:0}],[.62,{cp:.1,hp:.22,fa:.12,Lx:.34,Ly:-.2,Lz:-.36,Rx:-.62,Ry:-.16,Rz:-.36}],[.86,{cp:.06,hp:.28,fa:.45,Lx:.46,Ly:.02,Lz:-.42,Rx:-.86,Ry:.06,Rz:-.32}],[1.08,{cp:-.12,cw:.12,pw:.46,hw:-.52,hp:-.1,fa:1,Lx:.56,Ly:.02,Lz:-.62,Rx:-1.12,Ry:.02,Rz:-.52,Lpz:-.4,Rpz:-.4}],[1.22,{cp:-.02,cw:.12,pw:.46,hw:-.52,hp:.16,fa:.975,Lx:.54,Ly:.04,Lz:-.56,Rx:-1.08,Ry:.04,Rz:-.46,Lpz:-.4,Rpz:-.4}],[1.4,{cp:-.12,cw:.12,pw:.46,hw:-.4,hr:.1,hp:-.08,fa:1,Lx:.56,Ly:.02,Lz:-.64,Rx:-1.12,Ry:.02,Rz:-.54,Lpz:-.4,Rpz:-.4}],[99,{cp:-.12,cw:.12,pw:.46,hw:-.36,hr:.14,hp:-.08,fa:1,Lx:.56,Ly:.02,Lz:-.64,Rx:-1.12,Ry:.02,Rz:-.54,Lpz:-.4,Rpz:-.4}]],win:[[0,{}],[.55,{py:-.12,pp:.1,cp:.3,hp:.22,pw:0,cw:0,hw:0,Ly:-.6,Lz:.1,Lx:.34,Ry:-.6,Rz:.1,Rx:-.34}],[1.05,{py:.05,pp:-.05,cp:-.24,hp:-.34,pw:0,cw:0,hw:0,Ly:.72,Lz:.06,Lx:.62,Ry:.72,Rz:.06,Rx:-.62,Lpx:1,Lpy:-.2,Lpz:-.2,Rpx:1,Rpy:-.2,Rpz:-.2}],[1.35,{py:.03,pp:-.05,cp:-.2,hp:-.28,pw:0,cw:.05,hw:0,Ly:.66,Lz:.1,Lx:.66,Ry:.66,Rz:.1,Rx:-.66,Lpx:1,Lpy:-.2,Lpz:-.2,Rpx:1,Rpy:-.2,Rpz:-.2}],[2.6,{py:.03,pp:-.04,cp:-.16,hp:-.24,pw:.1,cw:.1,hw:-.12,Ly:.6,Lz:.12,Lx:.66,Ry:.72,Rz:.1,Rx:-.62,Lpx:1,Lpy:-.2,Lpz:-.2,Rpx:1,Rpy:-.2,Rpz:-.2}],[3.6,{py:.05,cp:-.1,pw:.16,cw:.12,hw:-.3,hp:-.06,Ly:-.62,Lz:.12,Lx:.3,Ry:-.62,Rz:.06,Rx:-.36}],[99,{py:.05,cp:-.1,pw:.16,cw:.12,hw:-.3,hp:-.06,Ly:-.62,Lz:.12,Lx:.3,Ry:-.62,Rz:.06,Rx:-.36}]],idle:[[0,{}],[9,{}]],whirl:[[0,{}],[.17,{py:-.1,pw:-.12,cw:-.12,Rx:-.92,Ry:-.26,Rz:-.12,hw:.25,Rpx:.5,Rpy:.3}],[.33,{py:-.09,pw:-.13,cw:-.13,Rx:-1.1,Ry:.4,Rz:-.22,hw:.28,Rpx:.5,Rpy:.7,Rpz:-.3}],[.5,T6],[1.4,{...T6,py:-.12,cr:.05}],[9,{...T6,py:-.12,cr:.05}]],hurl:[[0,T6],[.14,{...T6,pw:-.34,cw:-.34,Rz:-.7,hw:.6}],[.28,{pz:.2,py:-.12,pw:.4,cw:.2,cp:.16,hw:-.5,Rx:-.26,Ry:.62,Rz:-.1,Rh:.5,Lz:-.25}],[.4,{pz:.34,py:-.16,pw:.78,cw:.58,cp:.3,cr:.06,hw:-1.24,Rx:-.22,Ry:.16,Rz:.36,Rh:.85,Lz:-.36,Lx:.16}],[.58,{pz:.32,py:-.2,pw:.84,cw:.7,cp:.4,cr:.08,hw:-1.3,Rx:.02,Ry:-.5,Rz:.12,Rh:.8,Lz:-.36,Lx:.16}],[.8,{pz:.16,py:-.14,pw:.4,cw:.3,cp:.2,hw:-.6,Rx:0,Ry:-.5,Rz:0,Rh:.3,Lz:-.1}],[1.05,{}]],toss:[[0,{}],[.17,{py:-.08,pz:-.06,pw:-.24,cw:-.26,hw:.46,Rx:-.46,Ry:-.46,Rz:-.56}],[.28,{py:-.08,pz:.08,pw:.2,cw:.08,hw:-.2,Rx:-.36,Ry:-.3,Rz:.06,Rh:.3}],[.36,{pz:.18,py:-.06,pw:.5,cw:.4,cp:.06,hw:-.84,Rx:-.24,Ry:.14,Rz:.34,Rh:.5,Lz:-.12}],[.52,{pz:.16,py:-.05,pw:.5,cw:.42,hw:-.84,Rx:-.04,Ry:.36,Rz:.1,Rh:.4}],[.84,{}]],rip:[[0,{}],[.15,{pz:-.07,py:-.04,pw:-.18,cw:-.22,hw:.36,Rz:-.34,Ry:.06,Rx:-.14}],[.32,{pz:.2,py:-.08,pw:.5,cw:.34,cp:.1,hw:-.78,Ra:1,Rh:.5,Lz:-.12}],[.52,{pz:.22,py:-.14,pw:.6,cw:.42,cp:.24,hw:-.92,Ra:1,Rh:.6,Lz:-.14}],[.74,{}]],rev:[[0,{}],[.34,E6],[1.14,{...E6,py:-.2,pz:-.2}],[9,{...E6,py:-.2,pz:-.2}]],grind:[[0,E6],[.12,{...E6,pz:.02,pw:-.1}],[.3,{pz:.34,py:-.18,pw:.62,cw:.46,cp:.2,hw:-1,Ra:1,Rh:.8,Lx:-.06,Lz:-.08,Ly:-.12}],[.55,{pz:.4,py:-.2,pw:.7,cw:.52,cp:.3,cr:.05,hw:-1.12,Ra:1,Rh:.85,Lx:-.06,Lz:-.08,Ly:-.14}],[.77,{pz:.42,py:-.24,pw:.76,cw:.56,cp:.4,cr:.07,hw:-1.18,Ra:1,Rh:.85,Lx:-.06,Lz:-.1,Ly:-.16}],[1,{}]],poke:[[0,{}],[.16,{pz:-.06,py:-.05,pw:-.2,cw:-.2,hw:.34,Rz:-.42,Rx:-.22,Ry:-.1}],[.3,{pz:.14,py:-.08,pw:.44,cw:.3,cp:.06,hw:-.7,Ra:1,Rh:.45,Lz:-.1}],[.38,{pz:.11,py:-.07,pw:.36,cw:.22,cp:.02,hw:-.55,Ra:.85,Rh:.35,Lz:-.1}],[.62,{}]],prime:[[0,{}],[.34,eb],[1.14,{...eb,py:-.22,Rz:-.56}],[9,{...eb,py:-.22,Rz:-.56}]],shot:[[0,eb],[.1,{...eb,pz:.1,pw:.1,cw:0,Rz:-.2,hw:-.1}],[.18,{pz:.24,py:-.18,pw:.56,cw:.4,cp:.16,hw:-.94,Ra:1,Rh:.7,Lz:-.24,Lx:.06}],[.27,{pz:.06,py:-.12,pw:.3,cw:.1,cp:-.1,hw:-.4,Ra:.62,Rz:-.1,Ry:.1,Rh:.2,Lz:-.24}],[.5,{pz:.02,py:-.1,pw:.16,cw:.06,cp:.02,hw:-.2,Ra:.15,Rz:-.1,Rh:.1,Lz:-.12}],[.84,{}]],snap:[[0,{}],[.14,{pz:-.05,py:-.04,pw:-.12,cw:-.16,Rz:-.2,Rx:-.08,hw:.26}],[.31,{pz:.2,py:-.09,pw:.52,cw:.38,cp:.12,hw:-.86,Ra:1,Rh:.55,Lz:-.14}],[.38,{pz:.16,py:-.09,pw:.46,cw:.3,cp:.08,hw:-.72,Ra:.8,Rz:-.1,Rh:.45,Lz:-.12}],[.62,{}]],gape:[[0,{}],[.28,tb],[.88,{...tb,py:-.24,pz:-.14}],[9,{...tb,py:-.24,pz:-.14}]],grab:[[0,tb],[.12,{...tb,pz:.06,pw:.02,cw:-.1}],[.3,{pz:.4,py:-.14,pw:.66,cw:.5,cp:.22,hw:-1.06,Ra:1,Rh:.8,Lz:-.24,Lx:.1}],[.42,{pz:.38,py:-.16,pw:.66,cw:.5,cp:.22,hw:-1.06,Ra:1,Rh:.8,Lz:-.24,Lx:.1}],[.74,{}]],rib:[[0,{}],[.09,{pz:-.03,py:-.06,cp:.1,Lx:.08,Ly:.1,Ry:.1}],[.2,{pz:.14,py:-.12,pw:.16,cw:.14,cp:.22,hw:-.24,hp:-.12,Lx:.1,Ly:.16,Lz:-.1,Ry:.16,Rz:-.1}],[.46,{}]],butt:[[0,{}],[.15,{pz:-.12,py:-.06,cp:-.24,pp:-.06,hp:-.22,pw:.2,cw:.06,hw:-.24,Lx:.16,Ly:-.28,Lz:-.26,Rx:-.24,Ry:-.3,Rz:-.24}],[.3,{pz:.36,py:-.16,cp:.5,pp:.28,hp:.12,pw:.36,cw:.1,hw:-.44,Lx:.22,Ly:-.36,Lz:-.44,Rx:-.34,Ry:-.36,Rz:-.42,Rh:.7}],[.4,{pz:.3,py:-.14,cp:.34,pp:.2,hp:.02,pw:.36,cw:.1,hw:-.44,Lx:.2,Ly:-.32,Lz:-.36,Rx:-.3,Ry:-.32,Rz:-.34,Rh:.5}],[.74,{}]],held:[[0,{}],[.1,{py:-.1,pz:.1,cp:.24,cw:-.2,cr:-.08,hp:-.1,hw:.2,Lz:.16,Ly:-.02,Lx:-.04,Rx:-.24,Ry:-.22,Rz:-.3}],[.4,{py:-.14,pz:-.06,cp:-.06,cw:-.06,cr:.08,hp:.16,hw:.1,Lz:.18,Ly:.02,Lx:-.04,Rx:-.2,Ry:-.1,Rz:-.1}],[.7,{py:-.12,pz:.08,cp:.2,cw:-.18,cr:-.06,hp:-.06,hw:.2,Lz:.16,Ly:-.02,Lx:-.04,Rx:-.24,Ry:-.22,Rz:-.3}],[9,{py:-.12,pz:.08,cp:.2,cw:-.18,cr:-.06,hp:-.06,hw:.2,Lz:.16,Ly:-.02,Lx:-.04,Rx:-.24,Ry:-.22,Rz:-.3}]],hold:[[0,{pz:.36,py:-.16,pw:.62,cw:.48,cp:.2,hw:-1,Ra:1,Rh:.7,Lz:-.2}],[.16,{pz:.2,py:-.16,pw:.46,cw:.36,cp:.1,hw:-.76,Ra:1,Rh:.5,Lz:-.1}],[9,{pz:.2,py:-.16,pw:.46,cw:.36,cp:.1,hw:-.76,Ra:1,Rh:.5,Lz:-.1}]]},rb=[`cock`,`swing`,`whirl`,`hurl`,`toss`,`rip`,`rev`,`grind`,`poke`,`prime`,`shot`,`snap`,`gape`,`grab`,`rib`,`hold`];for(let e of rb)nb[e+`L`]=nb[e].map(([e,t])=>{let n={};for(let e in t){let r=e[0],i=e.slice(1);if(r===`L`||r===`R`){let a=(r===`L`?`R`:`L`)+i,o=x6[e]+t[e],s=+(r===`R`);n[a]=i===`x`?s?-o-x6[a]:-t[e]:s?o-x6[a]:t[e]}else n[e]=`pw,cw`.includes(e)?-t[e]*(t[e]<0?.85:.28):e===`hw`?-t[e]*(t[e]>0?.85:.28):`pr,cr,hr,px`.includes(e)?-t[e]*.6:t[e]}return[e,n]});var ib={fist:null,claw:null,saw:[.1,-.2,-.02],ram:[.06,-.2,-.06],ball:[.24,-.3,-.04]},ab={fist:0,claw:.1,saw:.22,ram:.24,ball:0},ob=.4,sb=(e,t,n=1)=>e===`shot`?g6((t-.1)/.075)*(1-g6((t-.36)/.4))*(.72+.28*n):e===`poke`?.45*g6((t-.22)/.07)*(1-g6((t-.36)/.2)):0,cb={};for(let e in nb)cb[e]=v6.map(t=>{let n=nb[e].map(([e,n])=>[e,x6[t]+(n[t]||0)]),r=n.length;return{k:n,g:n.map((e,t)=>{if(!t||t===r-1)return 0;let i=(e[1]-n[t-1][1])/(e[0]-n[t-1][0]),a=(n[t+1][1]-e[1])/(n[t+1][0]-e[0]);return i*a<=0?0:2*i*a/(i+a)})}});var lb=(e,t)=>{let{k:n,g:r}=e;if(t<=n[0][0])return n[0][1];let i=n.length;if(t>=n[i-1][0])return n[i-1][1];let a=0;for(;t>n[a+1][0];)a++;let o=n[a+1][0]-n[a][0],s=(t-n[a][0])/o,c=s*s,l=c*s;return(2*l-3*c+1)*n[a][1]+(l-2*c+s)*o*r[a]+(3*c-2*l)*n[a+1][1]+(l-c)*o*r[a+1]},ub={hurt:.075,cock:.14,swing:.05,cover:.09,ko:.12,down:.14,win:.5,rise:.1,open:.14,idle:.2,jab:.1,cross:.11,hook:.12,slip:.1,whirl:.16,hurl:.06,toss:.12,rip:.11,rev:.14,grind:.05,poke:.11,prime:.14,shot:.04,snap:.11,gape:.13,grab:.05,rib:.07,butt:.1,held:.08,hold:.05},db=e=>!!(h[e]&&h[e].heavy),fb=e=>e in h||e in s,pb={hp:[210,9],hw:[190,9],hr:[190,8],cp:[150,9],cw:[130,9],cr:[150,9],pp:[110,10],pw:[120,11],py:[150,11],pz:[120,11]},mb=(e,t,n,r={})=>{let i=t.stop>0?0:n;return Object.assign(r,e),r.t=e.t+i,r.x=e.x+e.v*i,r},hb=class{constructor(e,t,n={L:`fist`,R:`fist`}){this.mir=t,this.tool=n,this.low2={L:null,R:null},this.fit(e),this.o=new Float64Array(b6),this.off=new Float64Array(b6),this.offV=new Float64Array(b6),this.last=Float64Array.from(v6,e=>x6[e]),this.lv=new Float64Array(b6),this.key=`idle`,this.bt=1,this.bd=.2,this.sp={};for(let e in pb)this.sp[e]=[0,0];this.queue=[],this.time=0,this.feet=null,this.hang={L:[0,0,0,0],R:[0,0,0,0]},this.events=[],this.aim={L:null,R:null},this.out={},this.lift=0,this.air=0}fit(e){this.sk=e,this.arm=e.uarm+e.farm,this.w=Math.max(.98,e.hip/.27),this.kneelY=e.thigh+.13,this.ty=e.ankle,this.tz=e.toe||.27,this.back=e.back;{let t=e.back,n=t?d6(...t.pelvis.map(e=>-e[2])):.25;this.flat=t?o6(d6(...t.chest.map(t=>h6((-t[2]-n)/(e.waist+d6(.25,t[1]))))),0,.62):0,this.lie=n}this.lg=f6(1,(e.thigh+e.shin)/1.26)}hit(e,t,n){let r=(e,t,n)=>this.queue.push([e,t,n]);e===`head`?(r(0,`hp`,-5.2*t),r(0,`hw`,5*t*n),r(0,`hr`,2.4*t*n),r(.035,`cp`,-2.6*t),r(.035,`cw`,2.4*t*n),r(.09,`pp`,-.9*t),r(.07,`py`,-.35*t),r(.05,`pz`,-.8*t)):e===`chest`?(r(0,`cp`,2.6*t),r(0,`cw`,2.2*t*n),r(.03,`hp`,4*t),r(.03,`pz`,-1.4*t),r(.05,`pp`,1.1*t),r(.05,`py`,-.75*t)):(r(0,`cw`,2*t*n),r(0,`cp`,-1.4*t),r(.03,`hp`,-1.2*t),r(.04,`pz`,-.9*t),r(.05,`py`,-.5*t))}shake(e){this.queue.push([0,`py`,-e],[.02,`cp`,e*1.4],[.03,`hp`,e*1.8])}update(e,t,n,r){this.time+=e,this.events.length=0;let i=this.sk,a=this.time,o=this.o,c=t.act in nb?t.act:la[t.act]||`idle`,l=t.t,u=t.side===`L`&&rb.includes(c)?c+`L`:c,d=c in s;c===`hurt`&&t.len<.5&&(l*=.62/t.len),c===`down`&&t.out&&(l=d6(l,1));let f=c+(fb(c)?(t.n0||``)+t.side:``),p=this.tag!==void 0&&(c!==this.key||l<this.pt-.05);this.tag=f;for(let e=0;e<b6;e++)o[e]=lb(cb[u][e],d6(0,l+S6[e]));if(c===`slip`){let e=t.slipSide||1;for(let t of[`px`,`pr`,`cr`,`hr`]){let n=y6[t];o[n]=x6[t]+(o[n]-x6[t])*e}}if(t.low&&c!==`rib`&&fb(c)){let e=d?g6(l/.3):db(c)?1-g6((l-h[c].end+.36)/.36):g6(l/.18)*(1-g6((l-(h[c].ticks?h[c].ticks.at(-1):h[c].at)-.06)/.28));o[y6.py]-=.17*e,o[y6.cp]+=.22*e,o[y6.hp]-=.24*e,o[y6.pp]+=.06*e}if(t.low&&c===`cover`){let e=g6(l/.12);o[y6.Ly]-=.3*e,o[y6.Ry]-=.3*e,o[y6.py]-=.08*e}if(p){for(let e=0;e<b6;e++)this.off[e]=this.last[e]-o[e],this.offV[e]=this.lv[e];this.bt=0,this.bd=ub[c]||.16,(db(this.key)||this.key===`open`)&&(this.bd=d6(this.bd,.22)),this.key===`down`&&(this.bd=.3)}if(this.key=c,this.pt=l,this.bt+=e,this.bt<this.bd){let e=this.bt/this.bd,t=(1-e)*(1-e)*(1+2*e),n=this.bt*(1-e)*(1-e);for(let e=0;e<b6;e++)o[e]+=this.off[e]*t+o6(this.offV[e],-6,6)*n}if(e>0)for(let t=0;t<b6;t++)this.lv[t]=(o[t]-this.last[t])/e,this.last[t]=o[t];let m=e=>o[y6[e]],g=c===`idle`?1:d||c===`cover`?.35:0;this.calm=_6(this.calm??1,g,1-u6(-e*6));let _=this.calm,v=s6(a*2.1+r),y=s6(a*1.23+r*2),b=1-f6(t.hp.head/t.max.head,t.hp.chest/t.max.chest),x={py:v*.012*_,px:y*.022*_,pr:-y*.012*_,cp:v*.016*_,cw:s6(a*1.6)*.03*_,hw:-s6(a*1.6)*.025*_,hp:s6(a*2.1-.6)*.015*_,cr:y*.014*_};if(b>.6&&c!==`ko`){let e=(b-.6)*2.5,t=s6(a*31)*s6(a*7.3)*s6(a*3.1);x.hw+=t*.1*e,x.hr=t*.08*e,x.cp+=e*.05,x.py-=e*.03}if(c===`rev`||c===`grind`){let e=s6(a*97)*.5+s6(a*61)*.5;x.cw+=e*.008,x.cp+=e*.01,x.py+=e*.004}if(c===`held`){let e=s6(a*23)*s6(a*9.1);x.cw+=e*.1,x.cp+=e*.06,x.pw=e*.05}for(let t of this.queue)t[0]-=e;this.queue=this.queue.filter(e=>e[0]>0||(this.sp[e[1]][1]+=e[2],!1));let S=e;for(;S>0;){let e=f6(S,1/240);S-=e;for(let t in pb){let n=this.sp[t];n[1]+=(-pb[t][0]*n[0]-pb[t][1]*n[1])*e,n[0]+=n[1]*e}}let C={hp:.5,hw:.7,hr:.32,cp:.32,cw:.45,cr:.22,pp:.16,pw:.3,py:.16,pz:.22},w=e=>m(e)+(x[e]||0)+(this.sp[e]?o6(this.sp[e][0],-C[e],C[e]):0),T=o6(m(`kn`),0,1),E=o6(m(`fa`),0,1),D=this.w,O=i.pelvis;this.steps(e,t,r,T,E,w(`pz`)*this.lg);let k=this.feet,A=k.L.up?1:k.R.up?-1:0;this.lift=_6(this.lift,A,1-u6(-e*11));let j=w(`px`)-this.lift*.065,M=O+w(`py`)*this.lg-l6(this.lift)*.012,N=w(`pz`)*this.lg,P=w(`pp`),F=w(`pw`),I=w(`pr`)+this.lift*.035,ee=w(`cp`)-(i.up||0)*(1-.7*d6(T,E)),te=w(`cw`),ne=w(`cr`)-this.lift*.025,re=w(`hp`),ie=w(`hw`),ae=w(`hr`);if(T>0&&(M=_6(M,this.kneelY+this.sp.py[0]*.3,T),N=_6(N,.02,T)),E>0){let e=E*p6/2;M=d6(_6(M,this.lie,g6(E)),this.lie)+(1-E)*0,N=_6(N,-.86*this.lg,s6(e)),P=_6(P,0,E)-e*.985+this.flat*.1*E,ee+=(this.flat*.9+.06)*E,j*=1-E,I*=1-E,F*=1-E*.9,te*=1-E*.5}let L={p:[j,M,N],pr:[P,F,I],cr:[ee,te,ne],hr:[re,ie,ae],hand:{},pole:{},tw:{},foot:{}};{let n=g6(E*3),a=M,o=(i.thigh+i.shin)*.985,s=b3(P,F,I);L.p[2]+=this.bz||0;let c=L.p[2];for(let e=0;e<40;e++){L.p[1]=a;let e=0;for(let t of[`L`,`R`]){let a=this.place(t,r,T),c=t===`L`?1:-1,l=y3(s,[i.hip*c,0,0]),u=a.p[0]-(j+l[0]),d=a.p[2]-(L.p[2]+l[2]),f=o*o-u*u-d*d,p=a.p[1]-l[1]+Math.sqrt(d6(.04,f));L.p[1]>p&&(L.p[1]=_6(p,L.p[1],n),e=Math.sign(d))}if(a-L.p[1]<.1||n>.5||(L.p[2]+=e*.009,l6(L.p[2]-N)>.28))break}if(n>0&&this.back){let e=_3(s,b3(...L.cr)),n=_3(e,b3(...L.hr)),r=y3(s,[0,i.waist,0]),a=y3(e,i.neck).map((e,t)=>e+r[t]),o=9;for(let[i,c,l]of[[`pelvis`,s,[0,0,0]],[`chest`,e,r],[`head`,n,a]])if(i!==`head`||!t.headless)for(let e of this.back[i])o=f6(o,y3(c,e)[1]+l[1]);o<8&&(L.p[1]=d6(L.p[1],-o)*(1-g6(E*1.6-.6))+-o*g6(E*1.6-.6))}this.bz=o6((c-N)*u6(-e*7)+(L.p[2]-c),-.28,.28)}let oe=b3(...L.pr),se=_3(oe,b3(...L.cr)),ce=[0,1,2].map(e=>L.p[e]+y3(oe,[0,i.waist,0])[e]);for(let o of[`L`,`R`]){let s=o===`L`?1:-1,u=[i.shoulder[0]*s,i.shoulder[1],i.shoulder[2]],d=[+m(o+`x`),m(o+`y`),m(o+`z`)].map(e=>e*this.arm),f=[m(o+`px`),m(o+`py`),m(o+`pz`)],p=m(o+`t`);if(t.dead[`arm`+o]){let t=this.hang[o],n=-(ee+P),r=[-60*(t[0]-n)-3.2*t[1]-this.sp.cp[1]*3-(this.lv[y6.cp]||0)*2,-60*t[2]-3.2*t[3]+this.sp.cw[1]*2];t[1]+=r[0]*e,t[0]+=t[1]*e,t[3]+=r[1]*e,t[2]+=t[3]*e,d=[s*(.1+o6(t[2],-.2,.3))*this.arm,-.96*this.arm,(.06+s6(o6(t[0],-.7,.7)))*this.arm],f=[.5,0,-1],p=0}{let n=ib[this.tool[o]],r=t.dead[`arm`+o]||c===`ko`||c===`down`||c===`rise`||fb(c)&&t.side===o?0:1,i=this[`cw`+o]=_6(this[`cw`+o]??r,r,1-u6(-e*(r?5:16)));if(n){if(c===`cover`&&this.tool[o]===`ball`)for(let[e,t]of[`x`,`y`,`z`].entries())d[e]=x6[o+t]*this.arm;d[0]+=s*n[0]*this.arm*i,d[1]+=n[1]*this.arm*i*(c===`cover`?.2:1),d[2]+=n[2]*this.arm*i}}{let t=this.ease&&this.ease!==o&&c===`idle`?1:0,n=this[`ez`+o]=_6(this[`ez`+o]||0,t,1-u6(-e*(t?3:14)));n>.001&&(d[0]=_6(d[0],s*.26*this.arm,n),d[1]=_6(d[1],-.7*this.arm,n),d[2]=_6(d[2],.34*this.arm,n))}let h=[0,1,2].map(e=>ce[e]+y3(se,[u[0]+d[0],u[1]+d[1],u[2]+d[2]])[e]),g=t.grip===o&&n?.grip&&!t.dead[`arm`+o];this[`gr`+o]=_6(this[`gr`+o]||0,+!!g,1-u6(-e*14));let _=t.dead[`arm`+o]?0:d6(o6(m(o+`a`),0,1),this[`gr`+o]>.02?this[`gr`+o]:0);if(_>0){let r=h,i=f;n&&!t.landed&&(this.aim[o]=this.aim[o]?this.aim[o].map((t,r)=>_6(t,n[r],1-u6(-e*28))):[...n]);let d=this.aim[o]||[0,O+.7,1.6],p=this.tool[o],m=t.side===o,v=ab[p]+(p===`ram`&&m?ob*sb(c,l,t.load)*(this.room??1):0),y=c===`rip`?_6(.12,-.2,g6((l-.3)/.24)):c===`grind`?_6(.14,-.26,g6((l-.28)/.5))+s6(a*40)*.008:0,b=g?n.grip:[d[0],d[1]+y,d6(f6(d[2],.8),d[2]-v)];if(h=h.map((e,t)=>_6(e,b[t],_)),c!==`hook`&&(f=[_6(f[0],.8,_),_6(f[1],-.45,_),f[2]]),p===`ram`&&m&&!g&&(c===`shot`||c===`poke`)){let e=this.piston(u,d,se,ce,s);h=h.map((t,n)=>_6(r[n],e.w[n],_)),f=i.map((t,n)=>_6(t,e.pole[n],_))}}else this.aim[o]=null;if(T>.3&&o===`R`){let e=g6((T-.3)/.7),t=[-.3*D,.17,.6];h=h.map((n,r)=>_6(n,t[r],e))}{let t=y3([-se[0],-se[1],-se[2],se[3]],[h[0]-ce[0],h[1]-ce[1],h[2]-ce[2]]),n=this[`hl`+o],r=[t[0]-u[0],t[1]-u[1],t[2]-u[2]],i=this.arm*.43,a=r[0]*r[0]+r[1]*r[1]+r[2]*r[2]-i*i;if(a<0){let e=r[1]*-.45+r[2]*.893,n=-e+Math.sqrt(e*e-a);t[1]-=.45*n,t[2]+=.893*n,h=y3(se,t).map((e,t)=>e+ce[t])}let s=15*this.arm*e;if(n){let e=m6(t[0]-n[0],t[1]-n[1],t[2]-n[2]);if(e>s&&e<3){for(let r=0;r<3;r++)t[r]=n[r]+(t[r]-n[r])*s/e;h=y3(se,t).map((e,t)=>e+ce[t])}}this[`hl`+o]=t}if(n&&!this.free&&E===0){let e=n[2]-.1,t=d6(o6(m(o+`a`),0,1),this[`gr`+o]||0);h[2]>e&&(h[2]=_6(e,h[2],t))}E>.6&&(h[1]=_6(h[1],this.tool[o]===`fist`?.12:.16,g6((E-.6)/.4))),h[1]=d6(h[1],E>.3?.12:.17),L.hand[o]=h,L.pole[o]=f,L.tw[o]=p;let v=this.place(o,r,T);if(E>0){let e=g6(E*1.25),t=-.86*this.lg+(o===`L`?.98:.8)*(i.thigh+i.shin)/1.09;v.p=[_6(v.p[0],(o===`L`?.4:-.42)*D,e),_6(v.p[1],o===`L`?.27:.31,e),_6(v.p[2],t,e)],v.pitch=_6(v.pitch,o===`L`?-.95:-.55,e),v.yaw=_6(v.yaw,o===`L`?.3:-.42,e),v.pole=[_6(0,s*.35,e),_6(.12,1,e),_6(1,.25,e)]}L.foot[o]=v,i.shoulder2&&this.lower(o,s,t,c,l,e,se,ce,L,n)}if(this.mir){L.p[0]*=-1;for(let e of[L.pr,L.cr,L.hr])e[1]*=-1,e[2]*=-1;let e=(e,t)=>{let n=t(e.R),r=t(e.L);e.L=n,e.R=r};e(L.hand,e=>[-e[0],e[1],e[2]]),L.hand2&&e(L.hand2,e=>[-e[0],e[1],e[2]]),e(L.pole,e=>e),e(L.tw,e=>e),e(L.foot,e=>({p:[-e.p[0],e.p[1],e.p[2]],yaw:-e.yaw,pitch:e.pitch,pole:e.pole&&[-e.pole[0],e.pole[1],e.pole[2]]}))}return this.P=L,L.dt=e,i6(i,L,this.out)}piston(e,t,n,r,i){let a=this.sk,o=y3([-n[0],-n[1],-n[2],n[3]],[t[0]-r[0],t[1]-r[1],t[2]-r[2]]),s=e=>{let t=[i*(c6(e)*.85+.12),-.34,s6(e)],n=Math.hypot(...t);return t.map(e=>e/n)},c=t=>t.map((t,n)=>e[n]+t*a.uarm),l=e=>{let t=c(e);return Math.hypot(o[0]-t[0],o[1]-t[1],o[2]-t[2])},u=a.farm+ab.ram+ob,d=-1.05,f=1.15;if(l(s(d))>u)for(let e=0;e<14;e++){let e=(d+f)/2;l(s(e))>u?d=e:f=e}let p=s(d),m=c(p),h=l(p),g=m.map((e,t)=>e+(o[t]-e)/h*a.farm);return this.room=o6((h-a.farm-ab.ram)/ob,.1,1),{w:y3(n,g).map((e,t)=>e+r[t]),pole:[p[0]*i,p[1],p[2]]}}lower(e,t,n,r,i,a,o,s,c,l){let u=this.sk,d=u.uarm2+u.farm2,f=this.time,p=[u.shoulder2[0]*t,u.shoulder2[1],u.shoulder2[2]],m=[t*-.1+t*s6(f*1.7+(t>0?0:2))*.02,-.16+s6(f*2.3+t)*.025,.74];n.dead[`arm`+e]||r===`ko`||r===`down`?m=[t*.2,-.86,.16]:r===`cover`?m=[t*-.52,.02,.62]:r===`win`?m=[t*.45,-.4,.55]:r===`open`||r===`hurt`||r===`held`?m=[t*.3,-.42,.42]:n.side===e&&fb(r)&&r!==`rib`&&(m=[t*.02,-.3,.4]);let h=[0,1,2].map(e=>s[e]+y3(o,[p[0]+m[0]*d,p[1]+m[1]*d,p[2]+m[2]*d])[e]);if(r===`rib`&&n.side===e&&!n.dead[`arm`+e]&&l){let e=g6((i-.05)/.14)*(1-g6((i-.24)/.2)),n=g6(i/.06)*(1-g6((i-.06)/.08));h=h.map((n,r)=>_6(n,[t*.05,l[1]-.1,l[2]-.06][r],e)),h[2]-=n*.16}let g=this.low2[e],_=r===`rib`?60:13;h=this.low2[e]=g?h.map((e,t)=>_6(g[t],e,1-u6(-a*_))):h,h=[...h],h[1]=d6(h[1],.14),(c.hand2||={})[e]=h}place(e,t,n){let r=this.feet[e];this.w;let i=o6(this.last[y6[e+`h`]],0,1.05)*(r.up?1-.6*s6(p6*f6(1,r.t)):1),a=r.yaw+(e===`R`?i*.85:-i*.5),o=r.z-t*this.d,s=r.x,c=r.y,l=i+r.pitch;if(e===`R`&&n>0){let e=g6(n);l=_6(l,1.12,e),a=_6(a,-.12,e)}let{ty:u,tz:d}=this,f=c6(l),p=s6(l),m=u*f+d*p,h=u*p-d*f;return s+=s6(r.yaw)*d+s6(a)*h,o+=c6(r.yaw)*d+c6(a)*h,{p:[s,c+m,o],yaw:a,pitch:l}}steps(e,t,n,r,i,a){let o=this.w,s=this.d=t.d,c=n*s,l=e=>e===`L`?[.33*o,.37*this.lg]:[-.36*o,-.36*this.lg];this.feet||=Object.fromEntries([`L`,`R`].map(e=>[e,{x:l(e)[0],z:c+l(e)[1],y:0,yaw:e===`L`?-.06:-.72,pitch:0,up:0,t:0}]));let u=this.feet,d=t.v*s;this.kn0=r;for(let t of[`L`,`R`]){let n=u[t];if(n.up){n.t+=e/n.len;let i=f6(1,n.t),o=g6(i),[s,u]=l(t),f=c+u+(t===`R`&&r>.1?-.34*r:0)+o6(d*.15,-.24,.24)+(t===`L`&&a>.15?f6(.2,a*.5):0);n.gz+=(f-n.gz)*(1-u6(-e*14))*(1-i),n.z=_6(n.z0,n.gz,o),n.x=_6(n.x0,s,o),n.y=s6(p6*f6(1,i*1.02))*n.h,n.y=d6(0,n.y),n.pitch=s6(p6*i)*.18*(n.gz>n.z0?1:-.6)-(i>.5?s6(p6*(i-.5)*2)*.12:0),i>=1&&(n.up=0,n.y=0,n.pitch=0,this.events.push({k:`step`,s:this.mir?t===`L`?`R`:`L`:t,x:n.x*(this.mir?-1:1),z:n.z-c,p:o6(l6(n.z-n.z0)*1.6+l6(d)*.25,.15,1.2)}))}}if(u.L.up||u.R.up||i>.02)return;let f=null,p=0;for(let e of[`L`,`R`]){let[t,n]=l(e),i=c+n+(e===`R`&&r>.1?-.34*r:0)+(e===`L`&&a>.15?f6(.2,a*.5):0)+o6(d*.11,-.16,.16),o=l6(i-u[e].z)+(l6(d)<.1?0:(i-u[e].z)*d>0?.03:-.03);o>p&&(p=o,f=e)}let m=r>.1?.1:l6(d)<.15&&t.act===`idle`?.13:.17;if(p>m&&!(r>.1&&f===`L`)){let e=u[f],[t,n]=l(f);e.up=1,e.t=0,e.z0=e.gz=e.z,e.x0=e.x,e.gz=c+n,e.len=o6(.3-l6(d)*.055,.15,.3),e.h=.055+f6(.05,p*.1)}}},gb=()=>new W,_b=gb(),vb=gb(),yb=gb(),bb=gb(),xb=new W(0,1,0),Sb=new rr,Cb=new rr,wb=new rr,Tb=new G,{sin:Eb,cos:e8,min:t8,max:n8,exp:r8,PI:i8}=Math,a8=e=>(e=n8(0,t8(1,e)))*e*(3-2*e),o8=.16,s8=.46,c8=.17,l8=.222,u8=-.292;function d8(e,t,n,r,i,a){for(let i of[`L`,`R`]){let o=e.moving[i],s=i===`L`==!!e.mir?`R`:`L`,c=t.side===s?t.act:`idle`,l=t.dead[`arm`+s];if(o.rod){let n=sb(c,t.t,t.load)*(e.room??1);o.rod.position.y=-ob*n}if(o.blade){let e=l||t.act===`ko`?0:c===`rev`?30+45*t.load:c===`grind`?80:c===`rip`?55:9;o.w=(o.w??9)+(e-(o.w??9))*(1-r8(-n*(e>(o.w??9)?7:1.6))),o.blade.rotation.x+=o.w*n}if(!o.ball)continue;let u=e.balls[i]||={p:null,v:gb(),l:o8,an:0},d=e.j[`fist`+i].localToWorld(_b.set(0,u8,0)),f=t.d;u.p||=d.clone().add({x:0,y:-.382,z:0});let p=bb.copy(u.p),m=c===`whirl`||c===`hurl`;u.l+=((m?s8:c===`toss`?.36:o8)-u.l)*(1-r8(-n*(m||c===`toss`?7:3)));let g=0,_=u.l+l8;if(c===`whirl`)g=a8(t.t/.42),u.an+=n*(5+6.5*t8(1,t.t/1.2)),vb.set(e8(u.an)*_,.1+Eb(+u.an)*.1,Eb(u.an)*_).add(d);else if(c===`hurl`||c===`toss`){let e=h[c].at,n=t.t/e;if(n<1.02){g=c===`toss`?a8(t.t/.12):1;let e=c===`hurl`?-2.5+2.5*n*n:-4+4*n*(.55+.45*n),i=(s===`L`?1:-1)*f*(1-n)*.5;vb.set(f*e8(e)*_,-Eb(e)*_,i*_).add(d);let a=a8((n-.55)/.45);yb.copy(r),yb.x-=f*c8*.6;let o=yb.distanceTo(d);o>1&&yb.sub(d).multiplyScalar(1/o).add(d),vb.lerp(yb,a)}}if(g>0&&n>0)yb.copy(u.p).lerp(vb,g),u.v.copy(yb).sub(u.p).divideScalar(n).clampLength(0,16),u.p.copy(yb),u.free=0;else{let r=n8(1,Math.ceil(n*120)),i=n/r;u.free===0&&(u.v.multiplyScalar(.32),u.free=1);for(let n=0;n<r;n++){u.v.y-=9.8*i,u.v.multiplyScalar(r8(-1.1*i)),u.p.addScaledVector(u.v,i),yb.copy(u.p).sub(d);let n=yb.length()||1;if(n>_){yb.divideScalar(n),u.p.copy(d).addScaledVector(yb,_);let e=u.v.dot(yb);e>0&&u.v.addScaledVector(yb,-e*1.15)}u.p.y<c8&&(u.p.y=c8,u.v.y<-1.2&&a?.(u.p,-u.v.y),u.v.y*=-.12,u.v.x*=.9,u.v.z*=.9);let r=e.j.chest.getWorldPosition(vb),o=u.p.x-r.x,s=u.p.z-r.z,c=Math.hypot(o,s)||.01;c<.46&&u.p.y>.9&&t.act!==`ko`&&(u.p.x=r.x+o/c*.46,u.p.z=r.z+s/c*.46)}}u.speed=n>0?p.distanceTo(u.p)/n:0,Tb.copy(e.root.matrixWorld).invert(),e.root.getWorldQuaternion(wb).invert(),vb.copy(u.p).applyMatrix4(Tb),yb.copy(d).applyMatrix4(Tb),bb.copy(yb).sub(vb);let v=bb.length()||.01;bb.divideScalar(v),Sb.setFromUnitVectors(xb,bb),o.ball.position.copy(vb),o.ball.quaternion.copy(Sb);let y=l8,b=n8(0,Math.round((v-y)/.08));o.links.forEach((e,t)=>{e&&(e.visible=t<b,t>=b||(e.position.copy(vb).addScaledVector(bb,y+(v-y)*(t+.5)/b),e.quaternion.copy(Sb).multiply(Cb.setFromAxisAngle(xb,t&1?i8/2:0))))})}}var f8=(e,t=0)=>({lv:Math.min(.8,p8[e].lv+t*.15),share:Math.min(1,p8[e].share+t*.2)}),p8=[{body:`strider`,head:`hood`,left:`fist`,right:`fist`,core:`electric`,name:`HARROW`,lv:.1,share:.06},{body:`crusher`,head:`truck`,left:`fist`,right:`ball`,core:`diesel`,paint:`#b8892c`,accent:`#24221f`,wear:.7,number:`88`,name:`DROPFORGE`,lv:.35,share:.12},{body:`boxer`,head:`hood`,left:`fist`,right:`saw`,core:`electric`,paint:`#4a5f49`,accent:`#c9bf9f`,wear:.5,number:`12`,name:`BANDSAW`,lv:.35,share:.15},{body:`fourarm`,head:`horns`,left:`claw`,right:`fist`,core:`steam`,paint:`#3a3835`,accent:`#8f2f1c`,wear:.6,number:`66`,name:`OLD NICK`,lv:.4,share:.24},{body:`strider`,head:`truck`,left:`fist`,right:`ram`,core:`electric`,paint:`#3f5a6b`,accent:`#b9b5a4`,wear:.45,number:`03`,name:`LONGSHORE`,lv:.4,share:.27},{body:`crusher`,head:`horns`,left:`claw`,right:`saw`,core:`steam`,paint:`#a4562a`,accent:`#2b2c2e`,wear:.85,number:`49`,name:`SLAGHEAP`,lv:.4,share:.22}];function m8(e,t,n,r=.4){let i=Tr(t,r),a=0,o=!0,c=``,l=0,u=0,f=!1,p=-9,m=0;return e?.start(t),(t,r)=>{let _=e?e.think(t,r):0,v=g(t,r,i),y=t.f[1-r],b=t.f[r],x=h[y.act];return x&&(y.act!==c||y.t<l)&&(u=y.low===f?u+1:0,f=y.low,p=t.t),c=y.act,l=y.t,!e||t.phase!==`fight`?v:(--a<=0&&(o=i.r()<n,a=24+Math.floor(i.r()*40),m=i.r()),o?_:u>=4&&t.t-p<.8&&m<.5+n&&!h[b.act]&&!s[b.act]&&b.act!==`down`&&b.act!==`held`&&(x||t.t-p<.45)?d.cover|(f?d.low:0):v)}}var h8=[`video/mp4;codecs=avc1.42E01F,mp4a.40.2`,`video/mp4;codecs=avc1.42E01F`,`video/mp4`,`video/webm;codecs=vp9,opus`,`video/webm;codecs=vp8,opus`,`video/webm`],g8=new cp(-1,1,1,-1,0,1),_8=new class extends ss{constructor(){super(),this.setAttribute(`position`,new bo([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new bo([0,2,0,0,2,0],2))}},v8=class{constructor(e){this._mesh=new mc(_8,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,g8)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},y8=U,b8=`varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,1.,1.); }`,x8=(e,t,n={})=>new rd({vertexShader:b8,fragmentShader:e,uniforms:t,depthTest:!1,depthWrite:!1,toneMapped:!1,...n}),S8=new hs(new W(0,1,0),.02),C8=(e=1,t)=>t===void 0?(Math.random()*2-1)*e:e+Math.random()*(t-e),w8=()=>new W,T8=(e,t,n)=>e+(t-e)*n,E8={body:{y:1.6,h:4.45,w:2.3},head:{y:2.62,h:2.5,w:1.5},left:{y:1.95,h:3.3,w:1.9},right:{y:1.95,h:3.3,w:1.9},core:{y:2.15,h:3.1,w:1.8},paint:{y:1.6,h:4.45,w:2.3}},ex={KeyA:d.left,ArrowLeft:d.left,KeyD:d.right,ArrowRight:d.right,KeyS:d.low,ArrowDown:d.low,KeyJ:d.light,KeyK:d.heavy,KeyL:d.cover,ShiftLeft:d.cover,Space:d.slip},tx=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),nx=e=>10**(e/20),rx={hit_light:{echo:.34,bend:.05,max:5},hit_heavy:{echo:.5,bend:.035,max:4},hit_head:{echo:.55,bend:.035,max:3},hit_block:{echo:.36,bend:.04,max:4},hit_ko:{echo:.3,bend:.015,max:1},fall:{echo:.26,bend:.02,max:2},getup:{echo:.22,bend:.03,max:2},step:{echo:.34,bend:.05,max:6},plate_tear:{echo:.36,bend:.05,max:3},plate_drop:{echo:.45,bend:.06,max:4},rattle:{echo:.22,bend:.08,max:4},scrape:{echo:.3,bend:.07,max:3},swing_light:{echo:.1,bend:.07,max:4},swing_heavy:{echo:.16,bend:.05,max:3},servo:{echo:.12,bend:.09,max:5},steam:{echo:.2,bend:.08,max:3},spark:{echo:.2,bend:.08,max:3},oil_drip:{echo:.35,bend:.12,max:3},horn:{echo:.3,bend:0,max:1},count:{echo:.6,bend:.006,max:2},crowd_ooh:{echo:.1,bend:.03,max:2,bed:1},crowd_roar:{echo:.1,bend:.03,max:2,bed:1},crowd_groan:{echo:.1,bend:.03,max:2,bed:1},saw_rev:{echo:.24,bend:.03,max:2},saw_cut:{echo:.3,bend:.04,max:3},chain_whirl:{echo:.18,bend:.04,max:2},hit_ball:{echo:.46,bend:.025,max:2},ram_prime:{echo:.16,bend:.04,max:2},hit_ram:{echo:.52,bend:.025,max:2},claw_open:{echo:.2,bend:.04,max:2},claw_shut:{echo:.32,bend:.04,max:2},hit_horn:{echo:.5,bend:.035,max:3},crane_down:{echo:.26,bend:.03,max:2},crane_seat:{echo:.34,bend:.035,max:2},wrench:{echo:.22,bend:.05,max:3},brain_tick:{echo:0,bend:.03,max:3,ui:1},ui_tick:{echo:0,bend:.02,max:4,ui:1},ui_set:{echo:0,bend:.02,max:2,ui:1},ui_paint:{echo:0,bend:.05,max:2,ui:1}},ix={hit_heavy:{dip:.5,hold:260,lift:.22,say:`crowd_ooh`,odds:.3,after:.28},hit_head:{dip:.6,hold:320,lift:.32,say:`crowd_ooh`,odds:.55,after:.3},hit_ball:{dip:.5,hold:260,lift:.22,say:`crowd_ooh`,odds:.3,after:.28},hit_ram:{dip:.5,hold:260,lift:.22,say:`crowd_ooh`,odds:.3,after:.28},hit_horn:{dip:.6,hold:320,lift:.32,say:`crowd_ooh`,odds:.55,after:.3},hit_ko:{dip:.92,hold:900,lift:.8,say:`crowd_roar`,odds:1,after:.95},fall:{dip:.75,hold:520,lift:.5,say:`crowd_roar`,odds:.8,after:.7},plate_tear:{dip:.2,hold:160,lift:.15},hit_block:{dip:.25,hold:130,lift:.03},hit_light:{dip:.15,hold:90,lift:.03}},ax=[`ui_`,`hit_`,`step`,`swing`,`fall`,`servo`,`horn`,`plate`,`hall`,`crowd_low`,`idle`,`saw`,`chain`,`ram`,`claw`],ox=[`crowd_low`,`crowd_mid`,`crowd_high`],sx=`pigiron.robot`,cx=[[`fist`,`Fist`,`Fast, and covers well.`],[`ball`,`Wrecking ball`,`Swings round a cover. Can’t cover itself.`],[`saw`,`Road saw`,`Small cuts. Opens plates fast.`],[`ram`,`Pile driver`,`Longest reach when loaded. Burns air.`],[`claw`,`Scrap claw`,`Grabs an arm and holds it. Weak punch.`]],lx={body:[`Body`,[[`boxer`,`Boxer`,`Stands firm. Good at everything.`],[`strider`,`Strider`,`Long arms, quick feet. Tips over sooner.`],[`crusher`,`Crusher`,`Hard to tip, hits harder. Slow, short reach.`],[`fourarm`,`Four arms`,`Aim low and the extra hands punch. Thin plates.`]]],head:[`Head`,[[`boar`,`Boar`,`Thick iron. Slow to steady itself.`],[`hood`,`Welding hood`,`Light. Shakes a hit off fast.`],[`truck`,`Truck cab`,`Tough and heavy. Sways for longest.`],[`horns`,`Horns`,`Butts anything that stands too close.`]]],left:[`Left arm`,cx],right:[`Right arm`,cx],core:[`Engine`,[[`steam`,`Steam`,`Air comes back in a rush, after a rest.`],[`diesel`,`Diesel`,`Steady air, whatever you do.`],[`electric`,`Electric`,`Very light. Small tank, fills fast.`]]]},ux=[[`#8f2f1c`,`Oxide red`],[`#b9b5a4`,`Works white`],[`#b8892c`,`Crane yellow`],[`#4a5f49`,`Loco green`],[`#3f5a6b`,`Dock blue`],[`#3a3835`,`Mill black`],[`#a4562a`,`Rust orange`]],dx=`STOKER.RIVET.BALLAST.HOPPER.TINDER.CLINKER.GANTRY.PADLOCK.MALLET.KETTLE.BIG NORA.OLD TOM.MUDLARK.SCUTTLE.BOLLARD.TREADLE.BRISKET.DUSTPAN.LUGNUT.TIN LIZ.GRUFF.DOCKER.TALLOW.BUCKSHEE.HACKSAW.FLYWHEEL.COALHOLE.BRADAWL.CLOBBER.SPROCKET.DOUGHBOY.WINCH.TROUBLE.GAFFER.PLUMB BOB.NIGHTSHIFT`.split(`.`),fx=e=>new Promise(t=>{if(!e)return t(null);let n=new Image;n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e}),px=()=>new W,mx=new W(0,1,0),{sin:hx,cos:gx,max:_x,min:vx,PI:yx,exp:bx}=Math,xx=e=>(e=_x(0,vx(1,e)))*e*(3-2*e),Sx=e=>(e=_x(0,vx(1,e)),1-(1-e)**3),Cx={off:.55,up:1.15,down:2.05,seat:2.2,tight:2.75,end:3.35},wx=`modulepreload`,Tx={},Ex={},e5=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},t5=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return e5(Tx,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?Ex[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:wx,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete Ex[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(Ex[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function n5(e,t=0){let n=new m(e.f[0].build,e.f[1].build,t);return{add:(e,t)=>n.add(e,t),done:()=>n.done(e)}}async function r5({build:e,name:t=``,seed:n=1,save:r=``}={}){let i=new i5;return typeof Worker<`u`&&typeof window<`u`?(i.w=new Worker(new URL(new URL(`worker-Ju32siAw.js`,import.meta.url).href,``+import.meta.url),{type:`module`}),i.w.onmessage=({data:e})=>{let t=i.wait.get(e.id);if(t){if(e.step)return t.onStep?.(e.step);if(i.wait.delete(e.id),e.error)return t.no(Error(e.error));i.know(e.state),t.ok(e.out)}},i.w.onerror=e=>{for(let t of i.wait.values())t.no(Error(e.message||`the learning stopped`));i.wait.clear()}):i.P=t5(()=>import(`./pupil-D6ZDOqAm.js`),__vite__mapDeps([0,1]),import.meta.url),await i.ask(`new`,{build:e&&a(e),name:t,seed:n,save:r}),i}var i5=class{constructor(){this.wait=new Map,this.id=0,this.age=-1,this.fights=0,this.text=``,this.old=[],this.saved=``}know(e){this.age=e.age,this.fights=e.fights,this.text=e.brain,e.ages&&(this.old=e.ages),e.save&&(this.saved=e.save)}async ask(e,t,n){if(this.w)return new Promise((r,i)=>{let a=++this.id;this.wait.set(a,{ok:r,no:i,onStep:n}),this.w.postMessage({id:a,act:e,arg:t})});let{Pupil:r}=await this.P;e===`new`&&(this.p=t.save?r.load(t.save):new r(t),t.build&&(this.p.build=t.build));let i=this.p,a=e===`new`?!0:e===`add`?i.add(t).recs.length:e===`habits`?i.habits(t):i[e]({...t,onStep:n});return this.know({age:i.age,fights:i.recs.length,brain:i.brain()?.save()||``,ages:i.ages.map(e=>i.brain(e.age).save()),save:i.save()}),a}add(e){return this.ask(`add`,e)}learn({onStep:e,what:t=this.age<0?`copy`:`spar`,...n}={}){return this.ask(t,n,e)}brain(e){return e===void 0?this.text?u(this.text):null:this.old.map(u).find(t=>t.meta.age===e)||null}habits(e=30){return this.ask(`habits`,e)}save(){return this.saved}stop(){this.w?.terminate();for(let e of this.wait.values())e.no(Error(`stopped`));this.wait.clear()}},a5=`robot`,o5=()=>new Promise((e,t)=>{let n=indexedDB.open(`pigiron`,1);n.onupgradeneeded=()=>n.result.createObjectStore(`all`),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)}),s5=async(e,t)=>{try{let n=await o5();return await new Promise(r=>{let i=n.transaction(`all`,e),a=t(i.objectStore(`all`));i.oncomplete=()=>{n.close(),r(a.result)},i.onerror=i.onabort=()=>{n.close(),r(null)}})}catch{return null}},c5={low:[`Punches at the chest`,100,`%`,30,14,`You aim at the chest more than other robots do`,`You aim at the head more than other robots do`],heavy:[`Heavy punches`,100,`%`,39,16,`You throw more heavy ones than other robots`,`You throw fewer heavy ones than other robots`],cover:[`Time behind its arms`,40,`%`,7.5,6,`You cover more than other robots`,`You cover less than other robots`],slip:[`Slips a minute`,16,``,2.5,3,`You slip more than other robots`,`You slip less than other robots`],pace:[`Attacks a minute`,60,``,29,8,`You attack more often than other robots`,`You attack less often than other robots`],hitPunch:[`Hit back when hit`,100,`%`,22,20,`You punch after a hit more than other robots`,`You punch after a hit less than other robots`]};function l5(e){return Object.keys(c5).map(t=>{let[,,,n,r]=c5[t],i=e.owner[t],a=e.robot[t];return{k:t,you:i,it:a,avg:n,odd:(i-n)/r,took:Math.abs(a-i)<=Math.abs(n-i)*.6||Math.abs(a-i)<r*.5}}).sort((e,t)=>Math.abs(t.odd)-Math.abs(e.odd))}var u5=e=>({...e,ev:e.ev,f:e.f.map(e=>({...e,hp:{...e.hp},off:{...e.off},dead:{...e.dead}}))}),d5=e=>e<0?e:1-e,f5=(e,t)=>{let n={...e,i:t,d:-e.d,x:-e.x,v:-e.v};return e.slipD&&(n.slipD=-e.slipD),n},p5=e=>({...e,win:d5(e.win),f:[f5(e.f[1],0),f5(e.f[0],1)],ev:e.ev.map(m5)}),m5=e=>{let t={...e};return`on`in e&&(t.on=d5(e.on)),`by`in e&&(t.by=d5(e.by)),`win`in e&&(t.win=d5(e.win)),t},h5={keys:1,steps:2,ping:3},g5=1e3/60,_5=class{constructor({seats:e,now:t,seed:n=1}){this.S=l(e[0].build,e[1].build),this.t0=t,this.log=[],this.over=!1,this.after=0,this.s=e.map((e,t)=>({...e,i:t,q:new Map,newest:0,was:0,edge:0,top:0,got:0,away:!1,gone:!1,stand:Tr(n+31*t,.5),sent:0,margin:0,early:0,bad:0})),this.lag=(e=>e<45?2:e<130?3:4)(Math.max(...this.s.map(e=>this.ping(e))))}ping(e){return e.drive?0:Math.min(400,e.ping?.()??0)}keys(e,t,n){let r=this.s[e],i=this.S;if(!(r.drive||r.gone||this.over)){r.got=i.n,r.away&&(r.away=!1,this.tell({t:`away`,who:e,on:!1}));for(let e=0;e<n.length;e++){let a=t+e,o=n[e]&127;a>i.n+90?r.bad++:a<=r.top||(r.top=a,a<=i.n?r.edge|=o&~r.newest:r.q.set(a,o),r.newest=o)}r.early=r.top-i.n,r.margin+=(r.early-r.margin)*(r.early<r.margin?.5:.06)}}want(e,t){let n=t.n+1;if(e.drive)return e.drive(t,e.i);let r=e.q.get(n);if(e.q.delete(n),e.gone||e.away)return g(t,e.i,e.stand);n-e.got>45&&t.phase===`fight`&&(e.away=!0,this.tell({t:`away`,who:e.i,on:!0}));let i=r??(n>e.top?e.newest:e.was);return e.was=i,e.edge&&=(i|=e.edge,0),i}tick(e){if(this.over)return!0;let t=Math.floor((e-this.t0)/g5);t-this.S.n>60&&(this.t0=e-(this.S.n+1)*g5,t=this.S.n+1);let n=0;for(;this.S.n<t;){n++;let e=this.S,t=this.want(this.s[0],e),r=this.want(this.s[1],e);if(i(e,t,r),this.log.push(t,r),e.phase===`over`){this.end();break}}return n&&this.pass(),this.over}pass(e){let t=this.s.map(e=>this.ping(e)),n=Math.max(...t);for(let r of this.s)if(r.send){let i=this.over||e?0:Math.min(12,Math.round((n-t[r.i])/g5)),a=this.S.n-i;for(;a>r.sent;){let e=Math.min(4e3,a-r.sent),t=new Uint8Array(8+e*2),n=new DataView(t.buffer);t[0]=h5.steps,n.setInt8(1,Math.max(-100,Math.min(100,Math.round(r.margin*2)))),n.setUint16(2,e),n.setUint32(4,r.sent+1),t.set(this.log.slice(r.sent*2,(r.sent+e)*2),8),r.sent+=e,r.send(t.buffer)}}}tell(e){for(let t of this.s)t.send?.({...e,who:e.who===void 0?void 0:e.who===t.i?0:1})}end(){this.over=!0,this.pass(!0);let e=this.S;this.result={win:e.win,how:e.how,steps:e.n,print:f(e)},this.s.forEach(t=>t.send?.({t:`end`,win:e.win<0?-1:e.win===t.i?0:1,how:e.how,steps:e.n,print:this.result.print}))}leave(e){let t=this.s[e];t.gone||t.drive||(t.gone=!0,t.send=null,this.tell({t:`left`,who:e}))}back(e,t,n){let r=this.s[e];r.send=t,r.ping=n,r.sent=0,r.q.clear(),r.top=this.S.n,r.newest=r.was=r.edge=0,r.got=this.S.n,r.margin=0,this.pass(!0)}},v5=new Set([`down`,`ko`,`over`,`count`,`rise`,`horn`,`burst`,`hot`,`grab`,`loose`]),y5=2.5,b5=24,x5=class{constructor({builds:e,seat:t,lag:n,send:r}){this.seat=t,this.lag=n,this.send=r,this.C=l(...e),this.P=u5(this.C),this.log=[],this.mine=[0],this.used=[[0,0]],this.top=0,this.acc=0,this.margin=y5,this.ev=[],this.fired=[],this.ox=[0,0],this.end=null,this.over=!1,this.catching=!1,this.stat={back:0,deep:0,wrong:0,steps:0,hidden:0},this.rec=new m(...e,t),this.see()}see(){this.S=this.seat?p5(this.P):this.P}got(e){let t=new DataView(e.buffer||e,e.byteOffset||0),n=t.getUint16(2),r=t.getUint32(4);if(this.margin+=(t.getInt8(1)/2-this.margin)*.25,r+n-1<=this.C.n)return;if(r>this.C.n+1){Date.now()-this.asked<1e3||(this.asked=Date.now(),this.send({t:`more`}));return}let a=!1;n>60&&(this.catching=!0);let o=n>60;for(let e=this.C.n+1-r;e<n;e++){let n=t.getUint8(8+e*2),r=t.getUint8(9+e*2),s=this.C.n+1;i(this.C,n,r),this.rec.add(n,r),this.log[s]=[n,r];let c=this.used[s];c&&c[0]===n&&c[1]===r||(a=!0),o||this.sure(this.C.ev,s)}this.C.n>=this.P.n?(this.P=u5(this.C),(o||this.C.n>this.top)&&(this.top=Math.max(this.top,this.C.n)),this.acc=0,this.see()):a&&this.again(),this.C.phase===`over`&&!this.over&&(this.over=!0,this.P=u5(this.C),this.see(),this.print=f(this.C))}guess(e){let t=(this.log[this.C.n]||[0,0])[1-this.seat]&~(d.light|d.slip),n=this.mine[e]??this.mine[this.mine.length-1]??0;return this.seat?[t,n]:[n,t]}again(){let e=this.P.n,t=this.P.f.map(e=>e.x),n=u5(this.C);for(this.stat.back++,this.stat.deep=Math.max(this.stat.deep,e-n.n);n.n<e&&n.phase!==`over`;){let e=this.guess(n.n+1);this.used[n.n+1]=e,i(n,...e),this.maybe(n.ev,n.n)}this.P=n,n.f.forEach((e,n)=>{let r=this.seat?1-n:n,i=(t[n]-e.x)*(this.seat?-1:1);Math.abs(i)<1.2&&(this.ox[r]+=i)}),this.see()}key(e){return e.k+(e.by??``)+(e.on??``)+(e.kind||e.act||``)+(e.tick||0)+(e.thru?`t`:``)}near(e,t,n){let r=this.key(e),i=this.fired.findIndex(e=>e[0]===r&&Math.abs(e[1]-t)<20);return i<0?!1:(n&&this.fired.splice(i,1),!0)}put(e){this.ev.push(this.seat?m5(e):e)}maybe(e,t){for(let n of e)v5.has(n.k)||this.near(n,t)||n.k===`catch`||n.k===`miss`&&n.heavy||(this.fired.push([this.key(n),t]),this.put(n.plate||n.kill?{...n,plate:!1,kill:!1}:n))}sure(e,t){for(let n of e)this.near(n,t,!0)?(n.plate||n.kill)&&this.put({...n,late:!0}):this.put(n);for(;this.fired.length&&this.fired[0][1]<t-25;)this.fired.shift(),this.stat.wrong++}advance(e,t){this.ev=[];for(let t=0;t<2;t++)this.ox[t]*=Math.exp(-e*11);if(this.over){for(this.acc+=e;this.acc>=c;)this.acc-=c,i(this.P,0,0);return this.see(),this.flush()}let n=y5-this.margin,r=this.P.n-this.C.n,a=this.C.phase===`ready`?1+Math.max(-.5,Math.min(2,n*.15)):1+Math.max(-.04,Math.min(.12,n*.012));r>b5&&(a=0),r>18&&(a=Math.min(a,.7)),this.acc=Math.min(this.acc+e*a,.2);let o=this.seat?t&~(d.left|d.right)|(t&d.left?d.right:0)|(t&d.right?d.left:0):t,s=[],l=0;for(;this.acc>=c;){this.acc-=c;let e=this.P.n+1,t=e+this.lag;for(let e=Math.max(this.top+1,this.C.n+1);e<=t;e++)l||=e,this.mine[e]=o,s.push(o),this.top=e;if(this.P.phase===`over`){this.acc=0;break}let n=this.guess(e);this.used[e]=n,i(this.P,...n),this.stat.steps++,this.maybe(this.P.ev,this.P.n)}if(s.length){let e=new Uint8Array(5+Math.min(250,s.length));e[0]=h5.keys,new DataView(e.buffer).setUint32(1,l),e.set(s.slice(0,250),5),this.send(e.buffer)}return this.see(),this.flush()}flush(){let e=[...this.held||[],...this.ev];return this.held=null,this.ev=[],e}keep(){this.ev.length&&((this.held||=[]).push(...this.ev),this.ev=[])}recording(){return this.rec.done(this.C)}},S5=(e,t)=>/^#[0-9a-f]{6}$/i.test(e)?e.toLowerCase():t,C5=`nigg faggot fagg kike spic chink gook tranny retard rape rapist nazi hitler kkk cunt fuck shit cock dick penis vagina pussy porn whore slut cum anal pedo paedo molest suicide isis jihad heil wank bitch bastard twat`.split(` `),w5=`dickens.cocktail.peacock.hancock.cocky.scunthorpe.cucumber.document.accum.circum.canal.analog.analy.crisis.isisk.grape.drape.scrape.spice.cockpit.stopcock.shitake.spicy.cockney.woodcock.gamecock.scraper.therapist.swank`.split(`.`),T5=e=>e.toLowerCase().replace(/[013457@$!|]/g,e=>({0:`o`,1:`i`,3:`e`,4:`a`,5:`s`,7:`t`,"@":`a`,$:`s`,"!":`i`,"|":`i`})[e]).replace(/[^a-z]/g,``);function E5(e){e=e&&typeof e==`object`?e:{};let t=String(e.name??``).toUpperCase().replace(/[^A-Z0-9 .'-]/g,``).replace(/\s+/g,` `).trim().slice(0,12);(!t||function(e){let t=T5(String(e));for(let e of w5)t=t.split(e).join(`_`);let n=t.replace(/(.)\1+/g,`$1`);return C5.some(e=>t.includes(e)||n.includes(e.replace(/(.)\1+/g,`$1`))&&e.length>3)}(t))&&(t=`NO NAME`);let n=String(e.number??``).toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,3);(n===`KKK`||n===`SS`)&&(n=`00`);let r=+e.wear;return{...a(e),paint:S5(e.paint,`#8f2f1c`),accent:S5(e.accent,`#c9bf9f`),wear:r>=0&&r<=1?Math.round(r*100)/100:.4,name:t,number:n}}var e7=15e3,t7=class{constructor({id:e=``,kind:t=`friend`,onEmpty:n=()=>{},onEnd:r=()=>{}}={}){this.id=e,this.kind=t,this.p=[null,null],this.room=null,this.score=[0,0],this.fights=0,this.onEmpty=n,this.onEnd=r,this.dead=!1}get full(){return!!(this.p[0]&&this.p[1])}sit(e,{look:t,key:n,drive:r=null,tag:i=`person`},a){let o=this.p.findIndex(e=>e&&n&&e.key===n&&!e.drive);if(o>=0)return this.back(o,e,a);let s=this.p[0]?this.p[1]?-1:1:0;return s<0?-1:(this.p[s]={line:e,look:E5(t),key:n,drive:r,tag:i,ready:!!r,pings:[],ping:0,lost:0,rate:0,rateT:0},this.show(),this.beat(a,!0),s)}back(e,t,n){let r=this.p[e],i=r.line;return r.line=t,r.lost=0,i&&i!==t&&(i.send({t:`moved`}),i.close?.()),this.show(),this.room&&!this.room.over&&(this.start1(e),this.room.back(e,e=>r.line?.send(e),()=>r.ping)),e}view(e){let t=e=>e&&{look:e.look,tag:e.tag,ready:e.ready,here:!e.lost,ping:Math.round(e.ping)};return{t:`pair`,kind:this.kind,me:t(this.p[e]),it:t(this.p[1-e]),score:e?[this.score[1],this.score[0]]:this.score,fights:this.fights}}show(){this.p.forEach((e,t)=>e?.line?.send(this.view(t)))}start1(e){this.p[e].line?.send({t:`start`,seat:e,lag:this.room.lag,builds:this.p.map(e=>e.look),n:this.room.S.n,fight:this.fights})}go(e){this.fights++,this.room=new _5({now:e+350,seed:this.fights*7919+(this.id.length||1),seats:this.p.map(e=>({build:e.look,drive:e.drive,send:e.drive?null:t=>e.line?.send(t),ping:()=>e.ping}))}),this.p.forEach((e,t)=>{e.ready=!!e.drive,e.drive||this.start1(t)})}got(e,t,n){let r=this.p[e];if(r&&(n-r.rateT>1e3&&(r.rateT=n,r.rate=0),!(++r.rate>200))){if(t instanceof ArrayBuffer||ArrayBuffer.isView(t)){let i=t instanceof ArrayBuffer?new Uint8Array(t):new Uint8Array(t.buffer,t.byteOffset,t.byteLength);if(i.length<5||i.length>260)return;let a=new DataView(i.buffer,i.byteOffset,i.length).getUint32(1);if(i[0]===h5.keys&&this.room)this.room.keys(e,a,i.subarray(5));else if(i[0]===h5.ping){let e=r.asked?.get(a);e!==void 0&&(r.asked.delete(a),r.pings.push(Math.max(0,n-e)),r.pings.length>9&&r.pings.shift(),r.ping=[...r.pings].sort((e,t)=>e-t)[r.pings.length>>1])}}else t&&typeof t==`object`&&(t.t===`ready`&&(!this.room||this.room.over)?(r.ready=!!t.on,t.look&&(r.look=E5(t.look)),this.show(),this.full&&this.p.every(e=>e.ready&&!e.lost)&&this.go(n)):t.t===`more`&&this.room&&!this.room.over&&!(n-r.moreT<900)?(r.moreT=n,this.room.s[e].sent=0):t.t===`look`&&(!this.room||this.room.over)?(r.look=E5(t.look),this.show()):t.t===`leave`&&this.leave(e,n))}}drop(e,t,n){let r=this.p[e];r&&r.line===t&&(r.line=null,r.lost=n,r.ready=!1,this.room&&!this.room.over&&(this.room.s[e].send=null),this.show())}leave(e,t){if(!this.p[e])return;this.room&&!this.room.over&&this.room.leave(e),this.p[e]=null;let n=this.p[1-e];n&&n.line?.send({t:`gone`}),this.room&&!this.room.over?this.left=e:this.p.some(e=>e&&!e.drive)||this.close()}close(){this.dead||(this.dead=!0,this.onEmpty(this))}beat(e,t){for(let n of this.p)if(n?.line&&!n.drive&&(t||e-(n.pingT||0)>400)){n.pingT=e;let t=Math.random()*0xffffffff>>>0;(n.asked||=new Map).set(t,e),n.asked.size>20&&n.asked.delete(n.asked.keys().next().value);let r=new DataView(new ArrayBuffer(5));r.setUint8(0,h5.ping),r.setUint32(1,t),n.line.send(r.buffer)}}tick(e){if(this.dead)return;this.beat(e);let t=this.room;if(t&&!t.over&&t.tick(e)){let e=t.result.win;if(e>=0&&this.score[e]++,this.p.forEach(e=>{e&&(e.ready=!!e.drive)}),this.onEnd(this,t),this.show(),!this.p.some(e=>e&&!e.drive))return this.close()}this.p.forEach((t,n)=>{t?.lost&&e-t.lost>e7&&this.leave(n,e)}),this.p.some(e=>e&&!e.drive)||t&&!t.over||this.close()}},n7=`BCDFGHJKLMNPQRSTVWXZ`,r7=(e=24)=>[...crypto.getRandomValues(new Uint8Array(e))].map(e=>(e%36).toString(36)).join(``),i7=(e,t)=>{try{let n=e.getItem(t);return n||e.setItem(t,n=r7()),n}catch{return r7()}},a7=i7(localStorage,`pigiron.me`),o7=i7(sessionStorage,`pigiron.tab`),s7=(e=7)=>[...crypto.getRandomValues(new Uint8Array(e))].map(e=>n7[e%20]).join(``),c7=(e,t)=>new Uint8Array(e)[0]===h5.ping&&(t(e),!0),l7,u7=()=>l7||=fetch(`./hall.json`,{cache:`no-store`}).then(e=>e.json()).then(e=>e.url===`self`?location.origin.replace(/^http/,`ws`)+`/line`:/^wss:\/\//.test(e.url)?e.url:``).catch(()=>``),d7=new URLSearchParams(``),f7=+(d7.get(`slow`)||0),p7=+(d7.get(`shake`)||0),m7=()=>{let e=0,t=[],n=()=>{for(;t.length&&t[0][0]<=performance.now()+.5;)t.shift()[1]()};return f7||p7?r=>{e=Math.max(e,performance.now()+f7/2+Math.random()*p7),t.push([e,r]),setTimeout(n,e-performance.now()+1)}:e=>e()};function h7(e,{look:t,on:n,lost:r}){let i,a=!1,o=0,s=[],c=m7(),l=m7(),u=e=>{i?.readyState===1&&i.send(e instanceof ArrayBuffer?e:JSON.stringify(e))},d=e=>c(()=>u(e)),f=()=>{i=new WebSocket(e),i.binaryType=`arraybuffer`,i.onopen=()=>{o=0,d({t:`hi`,id:a7,key:o7,look:t()});for(let e of s)d(e);s=[]},i.onmessage=({data:e})=>l(()=>{a||(e instanceof ArrayBuffer?c7(e,d)||n(e):n(JSON.parse(e)))}),i.onclose=()=>{a||(r(o),setTimeout(f,Math.min(4e3,300*2**o++)))}};return f(),{hall:!0,send:e=>{i.readyState===1?d(e):e instanceof ArrayBuffer||s.push(e)},close(){a=!0,i.close()},cut(){i.close()}}}var g7=async e=>{let{Peer:t}=await t5(async()=>{let{Peer:e}=await import(`./bundler-CXrpJKHY.js`);return{Peer:e}},[],import.meta.url),n=window.PIG_BROKER;return new Promise((r,i)=>{let a=new t(e,{debug:0,...n}),o=setTimeout(()=>{a.destroy(),i(Error(`slow`))},12e3);a.on(`open`,()=>{clearTimeout(o),r(a)}),a.on(`error`,e=>{clearTimeout(o),e.type!==`peer-unavailable`&&i(e)})})},_7=e=>`x`+e.toLowerCase()+`q7`,v7=e=>{let t=new Worker(URL.createObjectURL(new Blob([`setInterval(()=>postMessage(0),8)`],{type:`text/javascript`})));return t.onmessage=e,()=>t.terminate()};async function y7({look:e,on:t,lost:n,code:r=s7()}){let i=await g7(_7(r)),a=()=>performance.now(),o=new t7({id:r,kind:`friend`}),s=!1,c=null;o.sit({send:e=>queueMicrotask(()=>{s||(e instanceof ArrayBuffer?c7(e,e=>o.got(0,e,a()))||t(e):t(JSON.parse(JSON.stringify(e))))})},{look:e(),key:o7},a());let l=v7(()=>{o.tick(a()),o.dead&&!s&&(u.close(),n(9))});i.on(`connection`,e=>{let t=m7(),n=m7(),r={send:n=>t(()=>{e.open&&e.send(n instanceof ArrayBuffer?n:JSON.stringify(n))}),close:()=>setTimeout(()=>e.close(),300)},i=-1;e.on(`data`,t=>n(()=>{if(typeof t==`string`){if(t.length>4e3)return;try{t=JSON.parse(t)}catch{return}}else if(ArrayBuffer.isView(t))t=t.slice().buffer;else if(!(t instanceof ArrayBuffer))return;if(i<0){if(t.t!==`hi`||typeof t.key!=`string`||t.key===o7&&o.p[1])return r.send({t:`busy`});let n=`g`+t.key.slice(0,60);if((i=o.sit(r,{look:t.look,key:n},a()))<0){r.send({t:`busy`});return}c=e}else o.got(i,t,a())}));let s=()=>{i>0&&o.drop(i,r,a())};e.on(`close`,s),e.on(`error`,s)}),i.on(`disconnected`,()=>{s||setTimeout(()=>!s&&!i.destroyed&&i.reconnect(),1500)});let u={host:!0,code:r,duel:o,send:e=>{s||o.got(0,e instanceof ArrayBuffer?e:JSON.parse(JSON.stringify(e)),a())},close(){s||(s=!0,o.leave(0,a()),o.p[1]?.line?.send({t:`gone`}),l(),setTimeout(()=>i.destroy(),400))},cut(){c?.close()}};return setTimeout(()=>t({t:`room`,code:r})),u}async function b7(e,{look:t,on:n,lost:r}){let i=await g7(void 0),a,o=!1,s=0,c=m7(),l=m7(),u=e=>c(()=>{a?.open&&a.send(e instanceof ArrayBuffer?e:JSON.stringify(e))}),d=()=>{let c=!1;a=i.connect(_7(e),{serialization:`raw`,reliable:!0});let p=()=>{o||c===`done`||(c=`done`,r(s),s++<5?setTimeout(async()=>{if(!o){if(i.destroyed||i.disconnected)try{i=await g7(void 0),i.on(`error`,f)}catch{return m()}d()}},700*s):n({t:`none`}))},m=()=>n({t:`none`}),h=setTimeout(p,9e3);a.on(`open`,()=>{c=!0,clearTimeout(h),s=0,u({t:`hi`,key:o7,look:t()})}),a.on(`data`,e=>l(()=>{if(o)return;if(typeof e==`string`)return n(JSON.parse(e));let t=ArrayBuffer.isView(e)?e.slice().buffer:e;c7(t,u)||n(t)})),a.on(`close`,()=>{clearTimeout(h),p()}),a.on(`error`,()=>{clearTimeout(h),p()}),d.no=p},f=e=>{e.type===`peer-unavailable`&&(s<2&&!o?(s++,setTimeout(d,1500)):n({t:`none`}))};return i.on(`error`,f),d(),{code:e,send:u,close(){o=!0,u({t:`leave`}),setTimeout(()=>i.destroy(),300+f7)},cut(){a.close()}}}var x7=e=>document.querySelector(e),S7=sessionStorage,C7=[`First round`,`Semi-final`,`Final`],w7=e=>()=>{e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296};function T7(e,t){let n=w7(t),r=[...e];for(let e=r.length-1;e>0;e--){let t=Math.floor(n()*(e+1));[r[e],r[t]]=[r[t],r[e]]}return r}var E7=e=>Object.fromEntries(Object.keys(e.hp).map(t=>[t,Math.round((1-(1-e.hp[t]/e.max[t])/2)*1e3)/1e3]));function e9(e,t,n){if(n)for(let r in n)e.f[t].hp[r]=e.f[t].max[r]*n[r];return e}function t9(e,t,n,r,a){let o=e9(e9(l(e.look,t.look),0,r),1,a),s=e.start(n),c=t.start(n^0x5bd1e995),u=new m(e.look,t.look);for(;o.phase!==`over`&&o.n<24e3;){let e=s(o,0),t=c(o,1);u.add(e,t),i(o,e,t)}let d=o.win;if(d<0){let e=e=>e.hp.head/e.max.head+e.hp.chest/e.max.chest;d=+(e(o.f[1])>e(o.f[0]))}return{seed:n,ha:r,hb:a,win:d,how:o.win<0?`left`:o.how,sec:Math.round(o.n/60*10)/10,fought:Math.round(90-o.clock),run:u.done().run,after:o.f.map(E7)}}function*n9({id:e,seats:t,seed:n}){let r={id:e,seed:n,seats:t.map(e=>({look:e.look,kind:e.kind,by:e.by||``})),fights:[],ends:0},i=t.map(()=>null),a=t.map((e,t)=>t),o=0;for(let e=0;e<3;e++){let s=[],c=o,l=0;for(let o=0;o<a.length;o+=2){let u=a[o],d=a[o+1],f=t9(t[u],t[d],n+e*100+o,i[u],i[d]);i[u]=f.after[0],i[d]=f.after[1],delete f.after;let p=f.win?d:u;s.push(p),l=Math.max(l,f.sec),r.fights.push({r:e,a:u,b:d,at:c,...f,winner:p}),yield}a=s,o=c+l+9}return r.winner=a[0],r.ends=o-9,r}function r9(e){let t=n9(e);for(;;){let e=t.next();if(e.done)return e.value}}function*i9(e,t){let n=e9(e9(l(e.seats[t.a].look,e.seats[t.b].look),0,t.ha),1,t.hb),r=_(t.run);for(let e=0;e<r.length;e+=3)for(let t=0;t<r[e+2];t++)i(n,r[e],r[e+1]),yield n}var a9=[.05,.1,.2,.3,.45,.7,1],o9=[.38,1,.26,.78,.5,.42];function s9(e,t,n){let r=p8.length,i=e%r,a=p8[i],o=a9[(t*3+e)%7],s=n[i];return{look:{paint:`#b9b5a4`,accent:`#8a3a22`,wear:.5,number:`21`,...a,...e>=r?{paint:`#5b6b4a`,number:`20`,name:a.name.split(` `)[0].slice(0,9)+` II`}:{}},kind:`computer`,start:e=>m8(s?new p(s.net.w,s.meta):null,e,o9[i]*o,.12+.45*o)}}var c9=e=>document.querySelector(e),l9=()=>performance.now()/1e3,u9=[[420,.3],[1470,.95],[2460,.9],[3440,.85],[4420,.8],[9820,.75],[14740,.7],[19650,.65],[24560,.6],[29470,.55],[34380,.5],[39300,.45],[44210,.4],[49120,.35],[54030,.3],[58940,.275],[63860,.25],[68770,.225],[73681,.2],[78590,.175],[83500,.15],[88400,.125],[93330,.1],[98240,.075],[1/0,.05]],d9=61.33,f9=u9,p9={min:1e5,cap:2e6,open:.2,house:0},m9=(e,t=d9)=>u9.find(([n])=>e/t<n)[1]/100;function h9(e,t,n,r=d9){let i=e*m9(t,r),a=i*(1-p9.house)*10/60,o=Math.max(1,Math.ceil(n/8));return{rate:m9(t,r),fees:i,round:a,groups:o,purse:a/o,open:a*p9.open}}var g9=e=>e>=1e6?`$`+ +(Math.floor(e/1e4)/100).toFixed(e>=1e7?1:2)+`M`:e>=1e4?`$`+Math.floor(e/1e3)+`K`:e>=100?`$`+Math.floor(e).toLocaleString(`en-US`):e>=1?`$`+e.toFixed(2):e>=.01?Math.floor(e*100+1e-9)+`¢`:e>0?`under 1¢`:`$0`,_9=p9.min.toLocaleString(`en-US`),v9=`2 million`,y9=Math.round((1-p9.open)*100),b9=Math.round(p9.open*100),x9=[`Without coins`,`${b9}% of every pot is for winners who hold fewer than ${_9}. The same for each of them.`],S9={bag:{bars:[[y9,`winners with ${_9} coins or more, by the size of their bag`],[b9,`everybody else who wins`]],head:`The coin sets your part.`,lead:e=>`Playing is free, with or without coins. When your robot wins a prize cup, your part of the pot depends on the ${e} in your wallet.`,four:[[`From `+_9,`Below that you share the ${b9}%.`],[`Up to `+v9,`A bigger bag gets nothing extra.`],[`Buy now, count now`,`Bought coins count in the next cup, ten minutes away at most.`],x9],rule:[`Your part`,`Winners with ${_9} coins or more share ${y9}%, by the size of their bag. ${v9[0].toUpperCase()+v9.slice(1)} is the most that counts.`]},even:{bars:[[y9,`winners with ${_9} coins or more, the same for each`],[b9,`everybody else who wins`]],head:`The coin opens the big pot.`,lead:e=>`Playing is free, with or without coins. Winners who hold ${_9} ${e} share the bigger part of every pot, the same for each.`,four:[[`From `+_9,`Below that you share the ${b9}%.`],[`No whales`,`More coins get nothing extra.`],[`Buy now, count now`,`Bought coins count in the next cup, ten minutes away at most.`],x9],rule:[`Your part`,`Winners with ${_9} coins or more share ${y9}%, the same for each.`]},free:{bars:[[100,`every winner, the same for each. Nobody looks at bags`]],head:`The coin pays for the cups.`,lead:e=>`Its trading fees are the prize. You don’t need any ${e} to play, to enter or to win.`,four:[[`No coin needed`,`Every winner gets the same part.`],[`Every ten minutes`,`What came in since the last cup is the next pot.`],[`No trading, no pot`,`When trading stops, prizes stop.`],[`One wallet, one robot`,`You sign in with a message. It moves nothing.`]],rule:[`Your part`,`Every winner gets the same. Coins don’t matter.`]}},C9=e=>typeof e==`string`&&/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(e)?e:``,w9=new Set,J={ticker:`PIGIRON`,ca:``,x:``,payout:``,dev:``,rounds:!1,split:`bag`,live:!1,sol:d9,cap:0,hour:0,day:0,move:null,at:0},T9=()=>{for(let e of w9)e(J)},E9=e=>typeof e==`string`&&/^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]{1,20}\/?$/.test(e)?e:``;async function eS(){try{let e=await(await fetch(`./launch.json`,{cache:`no-store`})).json(),t={ticker:String(e.ticker||`PIGIRON`).toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,12),ca:C9(e.ca),x:E9(e.x),payout:C9(e.payout),dev:C9(e.dev),rounds:e.rounds===!0,split:[`bag`,`even`,`free`].includes(e.split)?e.split:`bag`};if(Object.keys(t).some(e=>t[e]!==J[e])){let e=t.ca&&t.ca!==J.ca;Object.assign(J,t,{live:!!t.ca}),T9(),e&&nS()}}catch{}setTimeout(eS,J.live?6e4:8e3)}var tS;async function nS(){if(clearTimeout(tS),J.ca&&!document.hidden)try{let e=((await(await fetch(`https://api.dexscreener.com/latest/dex/tokens/`+J.ca)).json()).pairs||[]).filter(e=>e.chainId===`solana`&&e.baseToken?.address===J.ca).sort((e,t)=>(t.liquidity?.usd||0)-(e.liquidity?.usd||0)||(t.volume?.h24||0)-(e.volume?.h24||0)),t=e[0];if(t){let n=t=>e.reduce((e,n)=>e+(n.volume?.[t]||0),0),r=t.priceUsd/t.priceNative;Object.assign(J,{cap:t.marketCap||t.fdv||0,hour:n(`h1`),day:n(`h24`),move:t.priceChange?.h1??null,at:Date.now(),sol:r>5&&r<5e3&&t.quoteToken?.symbol===`SOL`?r:J.sol}),T9()}}catch{}tS=setTimeout(nS,2e4)}var rS=e=>{w9.add(e),e(J)};eS();var iS=[[`heavy`,d.heavy],[`light`,d.light],[`slip`,d.slip],[`cover`,d.cover]],aS=class{constructor(){this.out=[],this.on={}}add(e,t){for(let[n,r]of iS){let i=e&r,a=this.on[n];i&&!a?this.on[n]=[n,t/60,0,e&d.low?1:0]:!i&&a?this.end(n,t):i&&a&&e&d.low&&(a[3]=1)}}end(e,t){let n=this.on[e];n[2]=t/60-n[1],this.out.push(n.map(e=>typeof e==`number`?Math.round(e*100)/100:e)),this.on[e]=null}done(e){for(let[t]of iS)this.on[t]&&this.end(t,e);return this.out.sort((e,t)=>e[1]-t[1])}};function oS(e,t,n=5){let r=new aS,i=new aS,a=t?.start(n),o=0;for(let[t,n,s]of v(e)){if(t.phase!==`fight`){if(t.phase===`over`)break;continue}let c=e.me?s:n;r.add(c,o),a&&i.add(a.think(t,e.me||0),o),o++}return{sec:o/60,you:r.done(o),it:i.done(o)}}function sS(e,t=12){let n=0,r=-1;for(let i=0;i+t<=Math.max(t,e.sec);i+=.5){let a=e.you.filter(e=>e[1]>=i&&e[1]<i+t).length+new Set(e.you.filter(e=>e[1]>=i&&e[1]<i+t).map(e=>e[0])).size*4;a>r&&(r=a,n=i)}return n}var cS=(e,t=document)=>t.querySelector(e),lS=(e,t=document)=>[...t.querySelectorAll(e)],uS=(()=>{let e;return()=>e||=fetch(`./example.json`).then(e=>e.json()).catch(()=>(e=null,null))})();function dS(e,t,n,{len:r=12,at:i=sS(t,r)}={}){let a=(e,t)=>`<div class="lane ${t}"><b>${t===`l1`?n[0]:n[1]}</b><i>${e.filter(e=>e[1]+e[2]>i&&e[1]<i+r).map(([e,t,n,a])=>{let o=Math.max(0,t-i),s=Math.min(r,t+n-i)-o;return`<s class="${e}${a?` low`:``}" style="left:${(o/r*100).toFixed(2)}%;width:${Math.max(.45,s/r*100).toFixed(2)}%"></s>`}).join(``)}</i></div>`;e.innerHTML=a(t.you,`l1`)+a(t.it,`l2`)+`<div class="secs">${Array.from({length:r/2+1},(e,t)=>`<span style="left:${t*200/r}%">${t*2} s</span>`).join(``)}</div>`}var fS=(e,t)=>e.addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(t())}catch{return}let n=e.textContent;e.textContent=`Copied`,setTimeout(()=>{e.textContent=n},1500)}),pS=`pigiron.log`,mS=60,hS=()=>{try{let e=JSON.parse(localStorage.getItem(pS)||`[]`);return Array.isArray(e)?e:[]}catch{return[]}};function gS(e){let t=hS();for(t.unshift(e),t.length>mS&&(t.length=mS),t.forEach((e,t)=>{t>=20&&delete e.rec});;)try{localStorage.setItem(pS,JSON.stringify(t));break}catch{let e=t.findLastIndex(e=>e.rec);if(e<0)break;delete t[e].rec}return t}function _S(e){let t=function(){let e={a:0,b:0,on:{head:0,chest:0,armL:0,armR:0},off:0};return{c:e,see(t){for(let n of t.ev)n.k===`hit`&&(n.by===0?e.a++:(e.b++,e.on[n.part]++),n.plate&&n.on===1&&e.off++)},done(t){return{win:t.win<0?0:t.win===0?1:-1,how:t.how,sec:Math.round(90-t.clock),a:e.a,b:e.b,on:e.on,off:e.off}}}}(),n,r=!0;for([n]of v(e))r?r=!1:t.see(e.me?p5(n):n);return t.done(e.me?p5(n):n)}var vS={win:(e,t)=>e.win-t.win,vs:(e,t)=>e.vs<t.vs?1:e.vs>t.vs?-1:0,how:(e,t)=>e.how<t.how?1:e.how>t.how?-1:0,sec:(e,t)=>e.sec-t.sec,hits:(e,t)=>e.a/(e.b+1)-t.a/(t.b+1),at:(e,t)=>(e.at||-e.i)-(t.at||-t.i)},yS=(e,t=document)=>t.querySelector(e),bS=`pigiron.strong`,xS=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),SS={head:`Head off`,chest:`Chest gave out`,count:`Counted out`,points:`On damage`},CS={computer:`Computer`,self:`Itself`,person:`Person`,robot:`Robot, owner away`},wS=e=>{let t=(Date.now()-e)/1e3;return t<90?`just now`:t<5400?Math.round(t/60)+` min`:t<129600?Math.round(t/3600)+` h`:Math.round(t/86400)+` d`},TS={};try{TS=JSON.parse(localStorage.getItem(bS)||`{}`)}catch{}var ES=(e,t=document)=>t.querySelector(e),eC=(e,t,n,r)=>new xr(e,t,n,r),tC=[eC(-.1,-.46,2.75,.125),...Array.from({length:8},(e,t)=>eC(-2.22+t*.5,.36,.165,.62)),eC(2.18,.3,.3,.56),eC(99,99,.1,.3)],nC=`uniform vec4 uB[11]; uniform float uF[11], uH[11]; uniform float uT;
  float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
  float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y); }
  float fb(vec2 p){ float a=0.,w=.5; for(int i=0;i<4;i++){ a+=ns(p)*w; p=mat2(1.6,1.2,-1.2,1.6)*p; w*=.5; } return a; }
  float sb(vec2 p, vec4 b){ vec2 q=abs(p-b.xy)-b.zw+.07; return length(max(q,0.))+min(max(q.x,q.y),0.)-.07; }
  float run(vec2 p,int i){ vec4 b=uB[i]; return i==0?(p.x-b.x+b.z)/(2.*b.z):i==10?(b.y+b.w-p.y)/(2.*b.w):(p.y-b.y+b.w)/(2.*b.w); }
  // how much iron stands here: x inside(0..1), y heat, z nearest wall
  vec3 iron(vec2 p){ float in_=0.,he=0.,near=9.; for(int i=0;i<11;i++){ float d=sb(p,uB[i])+(ns(p*9.)-.5)*.018; near=min(near,d); if(uF[i]<.002) continue; vec4 b=uB[i]; float r=run(p,i), side=i==0?(p.y-b.y)/b.w:(p.x-b.x)/b.z, nose=uF[i]-side*side*.07*step(uF[i],.995)-(ns(p*7.+uT*.2)-.5)*.03*step(uF[i],.995); float k=smoothstep(.012,-.012,d)*smoothstep(0.,.02,nose-r); if(k>in_){ in_=k; he=uH[i]; } } return vec3(in_,he,near); }
  float sand(vec2 p){ float d=9.; for(int i=0;i<11;i++) d=min(d,sb(p,uB[i])+(ns(p*9.)-.5)*.018); float rim=exp(-pow((d-.055)*17.,2.))*.022, s=(fb(p*5.)-.5)*.045+(fb(p*31.)-.5)*.010+sin(p.y*46.+fb(p*3.)*5.)*.0022*smoothstep(.10,.3,d); return mix(-.165+(fb(p*14.)-.5)*.02,s+rim,smoothstep(-.055,.012,d)); }`,rC=2.5,iC=1.12,aC=.42,oC=innerWidth<760?1024:2048,sC=oC/2048,cC=2048*iC/rC,lC=Math.round(oC*iC/rC),uC=Float32Array.from({length:65536},(e,t)=>{let n=Math.sin((t&255)*127.1+(t>>8)*311.7)*43758.5453;return n-Math.floor(n)}),dC=(e,t)=>uC[e&255|(t&255)<<8],fC=(e,t)=>{let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r;return i=i*i*(3-2*i),a=a*a*(3-2*a),(dC(n,r)*(1-i)+dC(n+1,r)*i)*(1-a)+(dC(n,r+1)*(1-i)+dC(n+1,r+1)*i)*a},pC=(e,t)=>{let n=0,r=.5;for(let i=0;i<4;i++){n+=fC(e,t)*r;let i=1.6*e+1.2*t;t=-1.2*e+1.6*t,e=i,r*=.5}return n},mC=(e,t,n)=>(n=Math.min(1,Math.max(0,(n-e)/(t-e))))*n*(3-2*n),hC=(e,t)=>{let n=Math.abs(e)-rC/2+.13,r=Math.abs(t)-iC/2+.13,i=-(Math.hypot(Math.max(n,0),Math.max(r,0))+Math.min(Math.max(n,r),0)-.13)+(pC(e*7+9,t*7)-.5)*.02;return aC*mC(0,.17,i)**.6+(pC(e*3+5,t*3+2)-.5)*.03*mC(.1,.3,i)},Y=e=>document.querySelector(e),gC=document.body,_C=new URLSearchParams(location.search),vC=_C.has(`test`),yC=()=>new W,bC=matchMedia(`(pointer:coarse)`).matches||innerWidth<760,xC=_C.has(`q`)?+_C.get(`q`):+!bC;for(let[e,t]of[[`me`,y4.a],[`foe`,y4.b]])if(vC&&_C.has(e)){let n=_C.get(e).split(`,`);[`body`,`head`,`left`,`right`,`core`].forEach((e,r)=>{n[r]&&(t[e]=n[r])})}var SC=Y(`#load em`),CC=0,wC=e=>e.then(e=>(SC.style.width=(CC+=30)+`%`,e)),TC=e=>{Y(`#load b`).textContent=e,Y(`#load i`).style.display=`none`},EC;try{EC=new av({canvas:Y(`#c`),antialias:!1,powerPreference:`high-performance`,preserveDrawingBuffer:vC})}catch{throw TC(`This browser has 3D graphics turned off, so the pit cannot open here.`),Error(`no webgl`)}EC.shadowMap.enabled=!0,EC.shadowMap.type=1;var ew=new n,tw=new rp(30,1,.1,200),X=function(){try{let e=JSON.parse(localStorage.getItem(sx));if(e&&/^#[0-9a-f]{6}$/i.test(e.paint)){let t={...y4.a,...e.body?a(e):{}};return t.paint=e.paint,t.wear=Math.min(1,Math.max(0,+e.wear||0)),t.name=String(e.name||`STOKER`).slice(0,12),t.number=String(e.number??`07`).slice(0,3),t.src=typeof e.src==`string`&&e.src.startsWith(`data:image/`)?e.src:null,t}}catch{}if(/[?&]test/.test(location.search))return{...y4.a};let e={...y4.a,name:(e=>e[Math.floor(Math.random()*e.length)])(dx),number:String(2+Math.floor(Math.random()*97)).padStart(2,`0`)};try{localStorage.setItem(sx,JSON.stringify(e))}catch{}return e}(),[nw,rw,iw]=await Promise.all([wC(async function({renderer:e,quality:t=1,base:n=`./`}={}){let r=n.replace(/\/?$/,`/`)+`arena/`,i=t===0,a=i?`_s`:``,o=Math.min(e?.capabilities.getMaxAnisotropy?.()??1,i?2:8),s=[],c=e=>(s.push(e),e),l=(e,t)=>yv(`${r}${e}${a}.webp`,t).then(c),u=[...new Set(Object.entries(gv).map(([e,t])=>t.t??e))],[d,f,p,m,h,g,_,v,y,b,x,S,C,w,...T]=await Promise.all([fetch(r+`light.json`).then(e=>e.json()),bv(r+`hall.mesh`),new mv().loadAsync(r+`env`+a+`.hdr`),l(`light`,{srgb:!0,mip:!1}),l(`sun`,{mip:!1}),l(`noise`,{repeat:!0}),l(`outside`,{srgb:!0}),l(`sign`,{srgb:!0,aniso:o}),l(`pit`,{srgb:!0,aniso:o*2}),l(`pit_n`,{aniso:o*2}),l(`pit_r`,{aniso:o*2}),l(`crowd`,{srgb:!0}),l(`crowd_n`),fetch(r+`people.bin`).then(e=>e.arrayBuffer()),...u.flatMap(e=>[l(e,{srgb:!0,repeat:!0,aniso:o}),l(e+`_n`,{repeat:!0,aniso:o})])]);p.mapping=303,c(p),m.channel=1;let E=Object.fromEntries(u.map((e,t)=>[e,{c:T[t*2],n:T[t*2+1]}])),D=new ta;D.name=`arena`;let O={uFar:{value:.12},uSun:{value:h},uNoise:{value:g},uTime:{value:0},uAmb:{value:d.ambientRef??.22}},k=new up(new K().fromArray(d.sunColor),d.sunStrength);k.position.copy(hv).multiplyScalar(-31.68),k.target.position.set(0,0,0),k.castShadow=!0,Object.assign(k.shadow.camera,{left:-9.5,right:9.5,top:9.5,bottom:-9.5,near:1,far:44}),k.shadow.mapSize.setScalar(i?1024:2048),k.shadow.bias=-4e-4,k.shadow.normalBias=.02,k.shadow.radius=1.6,O.uFar.value=7/43,D.add(k,k.target);let A=new Map,j=(e,t={})=>(e.onBeforeCompile=e=>{Object.assign(e.uniforms,O,{uDirt:{value:t.dirt??0}}),e.vertexShader=`varying vec3 vWp;
`+e.vertexShader.replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
#ifdef USE_INSTANCING
 vWp = ( modelMatrix * instanceMatrix * vec4( transformed, 1.0 ) ).xyz;
#else
 vWp = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
#endif
`);let n=e.fragmentShader.replace(`#include <envmap_physical_pars_fragment>`,`
vec3 hallMirror( vec3 p, vec3 r ) {
  vec3 a = ( vec3( 30.0, 17.0, 17.0 ) - p ) / r, b = ( vec3( -30.0, 0.0, -13.0 ) - p ) / r, m = max( a, b );
  float t = max( min( min( m.x, m.y ), m.z ), 0.1 );
  return normalize( p + r * t - vec3( 0.0, 1.8, 0.0 ) );
}
`+vv).replace(`#include <shadowmap_pars_fragment>`,`#include <shadowmap_pars_fragment>

float hallSun( float baked ) {
  #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
    if ( ! receiveShadow ) return baked;
    DirectionalLightShadow q = directionalLightShadows[ 0 ]; vec4 c = vDirectionalShadowCoord[ 0 ], f = c;
    #ifdef USE_REVERSED_DEPTH_BUFFER
      f.z += uFar * f.w;
    #else
      f.z -= uFar * f.w;
    #endif
    float near = getShadow( directionalShadowMap[ 0 ], q.shadowMapSize, q.shadowIntensity, q.shadowBias, q.shadowRadius, c );
    float far = getShadow( directionalShadowMap[ 0 ], q.shadowMapSize, q.shadowIntensity, q.shadowBias, q.shadowRadius, f );
    return baked * ( 1.0 - clamp( far - near, 0.0, 1.0 ) );
  #else
    return baked;
  #endif
}
`).replace(`#include <lights_fragment_begin>`,(e=>_v.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]*;/,e))(t.lit?`directLight.color *= hallSun( texture2D( uSun, vLightMapUv ).r );`:`directLight.color *= getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] );`));t.lit&&(n=n.replace(`#include <lights_fragment_maps>`,`
        vec3 lmE = texture2D( lightMap, vLightMapUv ).rgb * lightMapIntensity; irradiance += lmE;
        radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * clamp( dot( lmE, vec3( 0.1061 ) ) / uAmb, 0.04, 1.6 );`)),t.packed&&(n=n.replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = roughness * texture2D( normalMap, vNormalMapUv ).b;`).replace(`#include <normal_fragment_maps>`,`vec3 mapN = vec3( texture2D( normalMap, vNormalMapUv ).xy * 2.0 - 1.0, 0.0 ); mapN.z = sqrt( max( 0.05, 1.0 - dot( mapN.xy, mapN.xy ) ) ); mapN.xy *= normalScale; normal = normalize( tbn * mapN );`)),t.dirt&&(n=n.replace(`#include <color_fragment>`,`#include <color_fragment>
        vec2 wq = vec2( vWp.x + vWp.z * 0.83, vWp.y ); vec3 nz = texture2D( uNoise, vec2( vWp.x + vWp.y * 0.6, vWp.z - vWp.y * 0.7 ) * 0.061 ).rgb, ns = texture2D( uNoise, wq * vec2( 0.31, 0.047 ) ).rgb;
        float dk = smoothstep( 0.30, 0.95, nz.r * 0.55 + ns.b * 0.62 ); float low = smoothstep( 2.4, 0.1, vWp.y + nz.g * 1.2 );
        diffuseColor.rgb *= mix( 1.16, 0.46, clamp( dk * uDirt + low * uDirt * 0.22, 0.0, 1.0 ) ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( dot( diffuseColor.rgb, vec3( 0.33 ) ) ) * vec3( 1.02, 0.98, 0.93 ), 0.35 * dk * uDirt );`)),t.edit&&(n=t.edit(n,e)),e.fragmentShader=`uniform float uFar, uDirt, uAmb, uTime; uniform sampler2D uSun, uNoise; varying vec3 vWp;
`+n},e.customProgramCacheKey=()=>`hall`+(t.key??``)+(t.lit?`L`:``)+(t.packed?`P`:``)+(t.dirt?`D`:``),c(e)),M=(e,t)=>{let n=e+(t?`+`:``);if(A.has(n))return A.get(n);let r=gv[e],i=E[r.t??e],a=r.c??[1,1,1],o=new ad({map:i.c,normalMap:i.n,roughness:r.r,metalness:r.m,vertexColors:!0,lightMap:m,lightMapIntensity:3*Math.PI,envMap:p,color:new K().setRGB(...a.map(e=>e*2.75))});return o.normalScale.setScalar(r.n),j(o,{lit:!0,packed:!0,dirt:r.dirt}),A.set(n,o),o},N=[],P;for(let e of f.parts){if(i&&e.g===2){e.geo.dispose();continue}let t;if(e.m===`glass`)t=new mc(e.geo,xv(d,g,c)),t.renderOrder=2;else if(e.m===`backdrop`)t=new mc(e.geo,c(new Cs({map:_,color:new K().setScalar(d.outside)})));else if(e.m===`ember`)t=new mc(e.geo,Sv(g,O,c));else if(e.m===`sign`){let n=new ad({map:v,transparent:!0,roughness:.9,lightMap:m,lightMapIntensity:3*Math.PI,envMap:p,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});t=new mc(e.geo,j(n,{lit:!0})),t.receiveShadow=!0}else if(e.m===`pit`){let n=new ad({map:y,normalMap:b,roughnessMap:x,metalnessMap:x,roughness:1,metalness:1,lightMap:m,lightMapIntensity:3*Math.PI,envMap:p});n.name=`pit_floor`,t=P=new mc(e.geo,j(n,{lit:!0,key:`pit`})),t.name=`pit_floor`,t.receiveShadow=!0}else{let n=e.g===1,r=M(e.m,n);n&&N.push(r),t=new mc(e.geo,r),t.receiveShadow=!0,t.userData.near=n}t.matrixAutoUpdate=!1,s.push(e.geo),D.add(t)}let F=new ta;F.name=`rail_near`,D.children.filter(e=>e.userData.near).forEach(e=>F.add(e)),D.add(F);{let e=f.block.length/12,t=new ss,n=new Uint32Array(e*6);for(let t=0;t<e;t++)n.set([0,1,2,0,2,3].map(e=>e+t*4),t*6);t.setAttribute(`position`,new _o(new Float32Array(f.block),3)),t.setIndex(new _o(n,1));let r=c(new Cs({colorWrite:!1,depthWrite:!1,side:2,shadowSide:2})),i=new mc(c(t),r);i.name=`sun_blockers`,i.castShadow=!0,i.renderOrder=-10,i.matrixAutoUpdate=!1,D.add(i)}{let e=c(function(e,t){let n=[],r=[],i=[],a=[],o=.0225;for(let a=0;a<=e;a++){let s=a/e*Math.PI*2,c=Math.cos(s),l=Math.sin(s),u=l*.063+Math.sign(Math.abs(l)<1e-6?0:l)*.075*Math.min(1,Math.abs(l)*1.6);for(let s=0;s<=t;s++){let d=s/t*Math.PI*2,f=Math.cos(d),p=Math.sin(d);n.push(c*(.063+f*o),u+l*f*o,p*o),r.push(c*f,l*f,p),i.push(a/e*.35,s/t*.1)}}let s=t+1;for(let n=0;n<e;n++)for(let e=0;e<t;e++){let t=n*s+e;a.push(t,t+s,t+1,t+1,t+s,t+s+1)}let c=n.length/3;for(let[e,t]of[[-.063,0],[.063,0]])for(let a=0;a<=4;a++){let s=a/4*Math.PI*2;n.push(e,Math.cos(s)*o*.75,Math.sin(s)*o*.75),r.push(t,Math.cos(s),Math.sin(s)),i.push(e,a*.02)}for(let e=0;e<4;e++)a.push(c+e,c+e+1,c+e+5,c+e+1,c+e+6,c+e+5);let l=new ss;return l.setAttribute(`position`,new bo(n,3)),l.setAttribute(`normal`,new bo(r,3)),l.setAttribute(`uv`,new bo(i,2)),l.setIndex(a),l}(i?8:12,i?5:6)),t=new G;for(let n of[0,1]){let r=f.links.filter(e=>e[0]===n),i=j(new ad({map:E.iron.c,normalMap:E.iron.n,roughness:.62,metalness:.7,color:0xffeedd,envMap:p,envMapIntensity:.85}),{packed:!0,key:`link`});i.color.multiplyScalar(2.1);let a=new fl(e,i,r.length);a.receiveShadow=!0,r.forEach((e,n)=>{t.set(e[4],e[7],e[10],e[1],e[5],e[8],e[11],e[2],e[6],e[9],e[12],e[3],0,0,0,1),a.setMatrixAt(n,t)}),a.computeBoundingSphere(),n?(N.push(i),F.add(a)):D.add(a)}}let I=fv({data:w,map:S,normal:C,noise:g,light:i?{...d,crowd:(d.crowd??1.5)*2.1}:d,dir:hv,count:i?460:900,keep:c}),ee=pv({noise:g,light:d,dir:hv,sheets:i?6:14,keep:c});return D.add(I.mesh,ee.mesh),{group:D,sun:k,env:p,floor:P,light:d,folk:I.at,setExcitement:I.set,update(e,t){O.uTime.value+=e,I.update(e,t),ee.update(e)},setNearRail(e){F.visible=e>.01;for(let t of N){let n=e<.995;t.transparent!==n&&(t.transparent=n,t.needsUpdate=!0),t.opacity=e}},dispose(){D.removeFromParent(),k.shadow.map?.dispose(),D.traverse(e=>e.isInstancedMesh&&e.dispose()),s.forEach(e=>{e.image?.close?.(),e.dispose()})}}}({renderer:EC,quality:xC})),wC(async function({renderer:e,low:t}){let n=new Ev;n.setMeshoptDecoder(cv);let r=Math.min(8,e.capabilities.getMaxAnisotropy()),i=t?`_s`:``,a={},o={mods:{},low:t},s=async(e,t)=>{let n=new br(await createImageBitmap(await(await fetch(r4+e)).blob(),{premultiplyAlpha:`none`,colorSpaceConversion:`none`}));return n.needsUpdate=!0,n.colorSpace=``,n.flipY=!1,n.anisotropy=r,t&&(n.wrapS=n.wrapT=b),n};o.load=t=>a[t]||=(async()=>{let[r,a,c]=await Promise.all([n.loadAsync(r4+t+i+`.glb`),s(t+i+`.webp`),fetch(r4+t+`.json`).then(e=>e.json())]),l={};return r.scene.traverse(e=>{if(e.isMesh){let n=e.name.startsWith(t+`_`)?e.name:e.parent.name;l[n.slice(t.length+1)]=e.geometry,e.geometry.computeBoundingBox(),e.geometry.computeBoundingSphere()}}),e.initTexture(a),o.mods[t]={k:t,geo:l,mask:a,sk:c}})().catch(e=>{throw delete a[t],e}),o.need=e=>Promise.all([...new Set([e.body,e.head,e.left,e.right,e.core])].map(o.load));let[c,l]=await Promise.all([s(`grime${i}.webp`,!0),s(`grime_n${i}.webp`,!0)]);return c.generateMipmaps=!0,c.minFilter=O,function(e,t){t4.uGrime.value=e,t4.uGrimeN.value=t}(c,l),o}({renderer:EC,low:!xC})),fx(X.src),wC(Promise.all([document.fonts.load(`820 40px SofiaX`,`07`),document.fonts.load(`500 16px Sofia`)]))]).catch(e=>{throw TC(`The hall did not load. Check the connection and open the page again.`),e}),aw=[y4.b,...p8.slice(1)].map(e=>({logo:null,...e})),ow=(()=>{let e={won:0,lost:0,you:0,it:0,pw:0,pl:0};try{(!vC||_C.has(`own`))&&Object.assign(e,JSON.parse(localStorage.getItem(`pigiron`)||`{}`))}catch{}return e})(),sw=()=>{try{localStorage.setItem(`pigiron`,JSON.stringify(ow))}catch{}},cw=new Map,lw=e=>(e%=p8.length,cw.has(e)||cw.set(e,fetch(`./foes/${e}.txt`).then(e=>e.ok?e.text():Promise.reject()).then(e=>u(e)).catch(()=>(cw.delete(e),null)).then(t=>(t&&cw.set(e,t),t))),cw.get(e)),uw=()=>ow.won,dw={...aw[vC?0:uw()%aw.length]};await Promise.all([rw.need(X),rw.need(dw)]),X.logo=iw,ew.add(nw.group),ew.environment=nw.env;var fw=function(e,{quality:t=1,sun:n,exposure:r=1}){let i=I,a=(e,t,n={})=>new Cr(e,t,{type:i,depthBuffer:!1,minFilter:E,magFilter:E,...n}),o=a(4,4,{samples:t?4:2,depthBuffer:!0,depthTexture:new hu(4,4,P)}),s=a(4,4,{depthBuffer:!0,generateMipmaps:!0,minFilter:O}),c={minFilter:C,magFilter:C},l=a(4,4,c),u=a(4,4,c),d=Array.from({length:5},()=>a(4,4)),f=Array.from({length:4},()=>a(4,4)),p=new v8,m=(t,n)=>{p.material=t,e.setRenderTarget(n),p.render(e)},h={tD:{value:o.depthTexture},tSh:{value:null},uInv:{value:new G},uShM:{value:new G},uCam:{value:new W},uSun:{value:new W},uT:{value:0},uF:{value:0}},g=x8(`varying vec2 vU; uniform sampler2D tD; uniform highp sampler2DShadow tSh; uniform mat4 uInv,uShM; uniform vec3 uCam,uSun; uniform float uT,uF;
    float h(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
    float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); vec4 a=vec4(0.,1.,57.,58.)+i.x+i.y*57.+i.z*113.; vec4 r0=fract(sin(a)*43758.5453), r1=fract(sin(a+113.)*43758.5453); vec4 m=mix(r0,r1,f.z); return mix(mix(m.x,m.y,f.x),mix(m.z,m.w,f.x),f.y); }
    void main(){ float d=texture2D(tD,vU).r; vec4 w=uInv*vec4(vec3(vU,d)*2.-1.,1.); vec3 p=w.xyz/w.w, r=p-uCam; float L=min(length(r),34.); r=normalize(r); const int S=${t?28:14}; float st=L/float(S), o=h(gl_FragCoord.xy+uF*5.588238), a=0.;
      for(int i=0;i<S;i++){ vec3 x=uCam+r*st*(float(i)+o); vec4 s=uShM*vec4(x,1.); s.xyz/=s.w; float l=(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.)?0.:texture(tSh,vec3(s.xy,s.z-.0006)); a+=l*(.45+.9*n3(x*.55+vec3(uT*.05,-uT*.03,uT*.02)))*exp(-.10*max(0.,x.y-1.)*.3); }
      float c=dot(r,uSun), g=.62, ph=(1.-g*g)/pow(1.+g*g-2.*g*c,1.5); gl_FragColor=vec4(a*st*(.35+ph*.5),d,0.,1.); }`,h),_=x8(`varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float n,f; float z(float d){ return n*f/(f-d*(f-n)); }
    void main(){ vec4 c=texture2D(t,vU); float zc=z(c.g), s=0., w=0.; for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){ vec4 q=texture2D(t,vU+vec2(x,y)*px*1.3); float k=exp(-float(x*x+y*y)*.18)/(.05+abs(z(q.g)-zc)/max(zc,.1)); s+=q.r*k; w+=k; } gl_FragColor=vec4(s/w,c.g,0.,1.); }`,{t:{value:l.texture},px:{value:new y8},n:{value:.1},f:{value:200}}),v=x8(`varying vec2 vU; uniform sampler2D t; uniform vec2 px; uniform float first; vec3 g(vec2 o){ vec3 c=min(texture2D(t,vU+o*px).rgb,vec3(40.)); return first>.5?c/(1.+max(c.r,max(c.g,c.b))*.08):c; } void main(){ vec3 c=g(vec2(0.))*4.+g(vec2(-1.))+g(vec2(1.))+g(vec2(-1.,1.))+g(vec2(1.,-1.)); gl_FragColor=vec4(c/8.,1.); }`,{t:{value:null},px:{value:new y8},first:{value:0}}),y=x8(`varying vec2 vU; uniform sampler2D t,b; uniform vec2 px; void main(){ vec3 c=texture2D(t,vU+px*vec2(-2.,0.)).rgb+texture2D(t,vU+px*vec2(2.,0.)).rgb+texture2D(t,vU+px*vec2(0.,2.)).rgb+texture2D(t,vU+px*vec2(0.,-2.)).rgb+2.*(texture2D(t,vU+px).rgb+texture2D(t,vU-px).rgb+texture2D(t,vU+px*vec2(1.,-1.)).rgb+texture2D(t,vU+px*vec2(-1.,1.)).rgb); gl_FragColor=vec4(c/12.*.85+texture2D(b,vU).rgb,1.); }`,{t:{value:null},b:{value:null},px:{value:new y8}}),b={t:{value:o.texture},tB:{value:f[0].texture},tS:{value:u.texture},tD:{value:o.depthTexture},px:{value:new y8},one:{value:new y8},n:{value:.1},f:{value:200},focus:{value:8},blur:{value:1},sunC:{value:new K},uT:{value:0},flash:{value:0},toneMappingExposure:{value:r},haze:{value:6e-4},kick:{value:0},sat:{value:1},sep:{value:1},bite:{value:.82}},x=x8(`varying vec2 vU; uniform sampler2D t,tB,tS,tD; uniform vec2 px,one; uniform float n,f,focus,blur,uT,flash,haze,kick,sat,sep,bite; uniform vec3 sunC;
    #include <tonemapping_pars_fragment>
    float z(float d){ return n*f/(f-d*(f-n)); } float coc(float d){ return clamp((d-focus-1.6)/d*8.,0.,3.5)*blur; }
    float r1(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
    void main(){ vec2 u=vU; vec3 c; float d=z(texture2D(tD,u).r), k=coc(d);
      ${t?`float dn=min(min(z(texture2D(tD,u+vec2(one.x,0.)).r),z(texture2D(tD,u-vec2(one.x,0.)).r)),min(z(texture2D(tD,u+vec2(0.,one.y)).r),z(texture2D(tD,u-vec2(0.,one.y)).r))); if(dn<d*.8&&dn<focus+3.) c=texture2D(t,u).rgb; else if(k>.45){ vec3 s=vec3(0.); float w=0.; for(int i=0;i<22;i++){ float a=float(i)*2.39996, r=sqrt((float(i)+.5)/22.)*k; vec2 q=u+vec2(cos(a),sin(a))*r*px; float dq=z(texture2D(tD,q).r), g=smoothstep(0.,1.,coc(dq)+.02*step(d-1.,dq)); vec3 x=min(texture2D(t,q).rgb,vec3(14.)); s+=x*g; w+=g; } c=w>.01?s/w:texture2D(t,u).rgb; } else c=texture2D(t,u).rgb;`:`c=texture2D(t,u).rgb;`}
      if(kick>.001){ vec2 q=(u-.5)*kick; float j=r1(u*713.); vec3 k=c; for(int i=0;i<7;i++) k+=texture2D(t,u-q*(float(i)+j)/7.).rgb; c=k/8.; }
      { vec2 h=one*2., b=(floor(u/h-.5)+.5)*h, fr=u/h-.5; fr-=floor(fr); float sa=0., sw=0.; for(int i=0;i<4;i++){ vec2 o=vec2(i&1,i>>1), g=mix(1.-fr,fr,o); vec4 q=texture2D(tS,b+o*h); float zz=z(q.g), kk=(g.x*g.y+.01)/(.02+abs(zz-d)/d); sa+=q.r*kk; sw+=kk; } c+=sunC*sa/sw*haze; } c=mix(c,texture2D(tB,u).rgb*.18,.10); { float bk=smoothstep(focus+1.6,focus+5.,d); c*=mix(vec3(1.),vec3(.66,.76,.88)*.74,bk*sep); } c*=1.+flash;
      vec2 v=(u-.5)*vec2(1.,.8); c*=1.-dot(v,v)*.42;
      c=AgXToneMapping(c); // then a print: more bite, warm lights, cool shadows
      float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,1.24*sat); vec3 x=clamp(c,0.,1.); x=mix(x,x*x*(3.-2.*x),bite); x=pow(x,vec3(.985,1.,1.02)); c=x*mix(vec3(.95,1.,1.07),vec3(1.025,1.,.955),smoothstep(.1,.75,l));
      c=mix(12.92*c,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c)); c+=(r1(u*917.+fract(uT*7.3))-.5)*.030*(1.-l*.6); gl_FragColor=vec4(c,1.); }`,b),S=new rp,w=new y8,T=new G,D={tM:{value:s.texture},uMM:{value:new G},uOn:{value:+!!t},uFoot:{value:Array.from({length:8},()=>new xr(0,0,1,0))}},k=0,A=0,j=0;return{floor:function(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey?.bind(e);e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),Object.assign(n.uniforms,D),n.vertexShader=n.vertexShader.replace(`void main() {`,`uniform mat4 uMM; varying vec4 vMm; varying vec3 vFw;
void main() {`).replace(`#include <project_vertex>`,`#include <project_vertex>
 { vec4 wq=modelMatrix*vec4(transformed,1.); vFw=wq.xyz; vMm=uMM*wq; }`),n.fragmentShader=n.fragmentShader.replace(`void main() {`,`uniform sampler2D tM; uniform float uOn; uniform vec4 uFoot[8]; varying vec4 vMm; varying vec3 vFw;
void main() {`).replace(`#include <opaque_fragment>`,`{ float occ=1.; for(int i=0;i<8;i++){ vec2 q=(vFw.xz-uFoot[i].xy)/uFoot[i].z; occ*=1.-uFoot[i].w*exp(-dot(q,q)*1.6); }
      outgoingLight*=mix(occ,1.,.0); if(uOn>.5){ float ro=roughnessFactor, wet=1.-smoothstep(.12,.62,ro); vec2 mu=vMm.xy/vMm.w+(normal.xz-(viewMatrix*vec4(0.,1.,0.,0.)).xz)*.05; float nv=saturate(dot(normal,normalize(vViewPosition))); float F=mix(.05,.55,metalnessFactor*.6)+.75*pow(1.-nv,4.); vec3 mr=textureLod(tM,mu,ro*5.5).rgb; outgoingLight=mix(outgoingLight,mr*mix(vec3(1.),diffuseColor.rgb*1.6,metalnessFactor*.5),clamp(F*(wet*.85+.10),0.,.9)*mix(.55,1.,occ)); } }
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>(n?n():``)+`mir`,e.needsUpdate=!0},foot:D.uFoot.value,u:b,resize(n,r,i){e.setPixelRatio(i),e.setSize(n,r),e.getDrawingBufferSize(w),k=w.x,A=w.y,o.setSize(k,A);let a=Math.round(k*.5),c=Math.round(A*.5);t&&s.setSize(a,c),l.setSize(k>>1,A>>1),u.setSize(k>>1,A>>1);let p=k>>1,m=A>>1;for(let e=0;e<5;e++)d[e].setSize(Math.max(2,p),Math.max(2,m)),e<4&&f[e].setSize(Math.max(2,p),Math.max(2,m)),p>>=1,m>>=1;_.uniforms.px.value.set(2/k,2/A),b.one.value.set(1/k,1/A),b.px.value.set(1/A*A/k*(A/1080)*1.6,1/A*(A/1080)*1.6)},render(r,i,a,c,p){if(j++,i.updateMatrixWorld(),e.toneMapping=0,e.info.autoReset=!1,e.info.reset(),t&&p){S.fov=i.fov,S.aspect=i.aspect,S.near=i.near,S.far=i.far,S.projectionMatrix.copy(i.projectionMatrix);let t=new G().makeScale(1,-1,1);S.matrixAutoUpdate=!1,S.matrixWorldAutoUpdate=!1,S.matrixWorld.multiplyMatrices(t,i.matrixWorld).multiply(new G().makeScale(1,-1,1)),S.matrixWorldInverse.copy(S.matrixWorld).invert(),S.projectionMatrixInverse.copy(i.projectionMatrixInverse),D.uMM.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(S.projectionMatrix).multiply(S.matrixWorldInverse),p.visible=!1;let n=e.clippingPlanes;e.clippingPlanes=[S8],e.setRenderTarget(s),e.clear(),e.render(r,S),e.clippingPlanes=n,p.visible=!0,e.shadowMap.autoUpdate=!1}e.setRenderTarget(o),e.clear(),e.render(r,i),e.shadowMap.autoUpdate=!0,n?.shadow.map&&(h.tSh.value=n.shadow.map.depthTexture,T.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).invert(),h.uInv.value.copy(T),h.uShM.value.copy(n.shadow.matrix),h.uCam.value.setFromMatrixPosition(i.matrixWorld),h.uSun.value.copy(n.position).sub(n.target.position).normalize(),h.uT.value=c,h.uF.value=j%8,m(g,l),_.uniforms.n.value=i.near,_.uniforms.f.value=i.far,m(_,u),b.sunC.value.copy(n.color).multiplyScalar(n.intensity));let C=o,w=k,E=A;for(let e=0;e<5;e++)v.uniforms.t.value=C.texture,v.uniforms.px.value.set(1/w,1/E),v.uniforms.first.value=+!e,m(v,d[e]),C=d[e],w=d[e].width,E=d[e].height;for(let e=3;e>=0;e--)y.uniforms.t.value=C.texture,y.uniforms.b.value=d[e].texture,y.uniforms.px.value.set(.5/C.width,.5/C.height),m(y,f[e]),C=f[e];b.n.value=i.near,b.f.value=i.far,b.uT.value=c%10,m(x,null)}}}(EC,{quality:xC,sun:nw.sun,exposure:nw.light.exposure*1.2});fw.floor(nw.floor),nw.setNearRail(0);var pw=function({base:e,context:t=null,crowdReacts:n=!0,pauseWhenHidden:r=!0}={}){e??=`./audio/`;let i=null,a=null,o=null,s=!1,c=!1,l=1,u=!1,d=0,f=null,p=`webm`,m=-9,h=0,g=0,_=null,v=0,y=1,b=new Map,x={},S=new Set,C=new Map,w=new Map,T=()=>a.currentTime,E=()=>1-d*.5,D=null,O=e=>{let t=a||(D??=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,48e3));return new Promise((n,r)=>{t.decodeAudioData(e,n,r)?.then?.(n,r)})},k=e=>{let t=e.getChannelData(0),n=0;for(let e=0;e<Math.min(t.length,9600);e++)n=Math.max(n,Math.abs(t[e]));for(let r=0;r<Math.min(t.length,9600);r++)if(Math.abs(t[r])>n*.012)return Math.max(0,r/e.sampleRate-8e-4);return 0};async function A([t,n,r],i){for(let a of p===`webm`?[`webm`,`m4a`]:[`m4a`])try{let o=await fetch(`${e}${t}.${a}`);if(!o.ok)throw Error(o.status);let s=await O(await o.arrayBuffer());if(Math.abs(s.duration-r)>.25)throw Error(`cut short`);b.set(t,{b:s,gain:n,from:i.lap?0:k(s)}),p=a;break}catch{}v++,s&&w.has(t)&&te(t)}let j=!!(t||window.AudioContext||window.webkitAudioContext);async function M(){if(!j)return;f=await(await fetch(`${e}sounds.json`)).json();let t=e=>{let t=ax.findIndex(t=>e.startsWith(t));return t<0?99:t},n=Object.entries(f).sort((e,n)=>t(e[0])-t(n[0])).flatMap(([,e])=>e.takes.map(t=>[t,e]));y=n.length,await A(...n.shift()),await Promise.all(Array.from({length:5},async()=>{for(;n.length;)await A(...n.shift())}))}let N=new Promise(e=>{let t=window.requestIdleCallback?e=>requestIdleCallback(e,{timeout:1500}):e=>setTimeout(e,200),n=()=>t(()=>M().catch(e=>console.warn(`sound: could not load`,e)).then(()=>e(ae)));document.readyState===`complete`?n():addEventListener(`load`,n,{once:!0})});function P(e=2.9){let t=a.sampleRate,n=Math.floor(e*t),r=a.createBuffer(2,n,t),i=20261231,o=()=>(i^=i<<13,i^=i>>>17,((i^=i<<5)>>>0)/0x80000000-1);for(let e=0;e<2;e++){let i=r.getChannelData(e),a=0,s=0,c=0;for(let e=0;e<n;e++){let n=e/t,r=o();a+=(r-a)*.055,s+=(r-s)*.33,i[e]=(a*2.6*10**(-3*n/2.7)+(s-a)*.75*10**(-3*n/1.7)+(r-s)*.16*10**(-3*n/.7))*Math.min(1,Math.max(0,n-.012)/.05)}for(let[n,r]of[[.019,.8],[.031,-.6],[.047,.55],[.068,-.45],[.094,.4],[.131,-.3],[.185,.24]]){let a=Math.floor((n+e*.0037+(e?.0011:0))*t);for(let e=0;e<90;e++)i[a+e]+=r*o()*.55*Math.exp(-e/26)}for(let e=0;e<n;e++)c+=i[e]*i[e];c=1/Math.sqrt(c);for(let e=0;e<n;e++)i[e]*=c}return r}let F=()=>s&&o&&!c;function I(e,{gain:t=1,pan:r=0,rate:i=1,delay:s=0,react:c=!0}={}){if(!F()||!f?.[e]||t<=0)return null;let l=rx[e]||{echo:.2,bend:.03,max:3},u=f[e].takes.filter(e=>b.has(e[0]));if(!u.length)return null;let d=Math.floor(Math.random()*u.length);u.length>1&&u[d][0]===x[e]&&(d=(d+1+Math.floor(Math.random()*(u.length-1)))%u.length);let p=x[e]=u[d][0],{b:v,gain:y,from:C}=b.get(p),w=T()+Math.max(0,s),D=[...S].filter(t=>t.name===e&&Math.abs(t.t-w)<t.len);D.length>=l.max&&D[0].stop(.04);let O=a.createBufferSource(),k=a.createGain(),A=a.createStereoPanner?.();O.buffer=v;let j=i*(1+(Math.random()*2-1)*l.bend);O.playbackRate.value=j*(l.ui?1:E()),k.gain.value=t*y*nx((Math.random()*2-1)*(l.bend?.8:0)),O.connect(k);let M=k;if(A&&(A.pan.value=tx(r,-1,1)*.85,k.connect(A),M=A),M.connect(l.ui?o.ui:l.bed?o.beds:o.fx),l.echo){let e=a.createGain();e.gain.value=l.echo,M.connect(e).connect(o.send)}let N={name:e,src:O,own:j,ui:l.ui,t:w,len:v.duration/j,stop(e=.06){let t=Math.max(T(),w);k.gain.setTargetAtTime(0,t,e/3);try{O.stop(t+e*2)}catch{}}};return S.add(N),O.onended=()=>{S.delete(N),k.disconnect(),A?.disconnect()},O.start(w,C),c&&n&&ix[e]&&function(e,t,n){let r=tx(t);if(ee(e.dip*r,e.hold,n),_===null)return;let i=T()+n;h=Math.min(1,ne(i)+e.lift*r),g=i+e.hold/1e3,ie(g,.12),e.say&&(e.odds>=1||i-m>2.4&&Math.random()<e.odds*(.4+.6*_))&&(m=i,I(e.say,{gain:(.55+.45*_)*(.6+.4*r),pan:Math.random()*.5-.25,delay:n+e.after}))}(ix[e],t,s),N}function ee(e,t,n=0){let r=o.beds.gain,i=T()+n;r.cancelScheduledValues(i),r.setTargetAtTime(1-tx(e),i,.018),r.setTargetAtTime(1,i+t/1e3,.16)}function te(e,t=T(),n=.25){let r=w.get(e)||0,i=C.get(e),c=f?.[e],l=c&&b.get(c.takes[0][0]);if(!i){if(!l||r<=0||!s)return;let t=a.createBufferSource(),n=a.createGain();t.buffer=l.b,t.loop=!0,t.loopStart=c.from,t.loopEnd=c.from+c.lap,t.playbackRate.value=E(),n.gain.value=0,t.connect(n).connect(o.beds),t.start(T(),c.from+Math.random()*c.lap),i={src:t,g:n,own:1},C.set(e,i)}i.g.gain.cancelScheduledValues(t),i.g.gain.setTargetAtTime(r*l.gain,t,n),clearTimeout(i.end),r<=0&&!ox.includes(e)&&(i.end=setTimeout(()=>{w.get(e)>0||(i.src.stop(),i.g.disconnect(),C.delete(e))},2e3))}let ne=e=>h*Math.exp(-Math.max(0,e-g)/3.2),re=e=>{let t=Math.PI/2,n=tx(e/.55),r=tx((e-.45)/.55),i=e>.55?Math.cos((e-.55)/.45*t)*.8+.2:1;return[Math.cos(n*t)*.9+.1,Math.sin(n*t)*i,Math.sin(r*t)].map(t=>t*(.7+.3*e))};function ie(e=T(),t=.5){if(_===null||!a)return;let n=ne(e),r=re(_),i=re(tx(_+n*(.35+.4*_)));ox.forEach((a,o)=>{w.set(a,i[o]),s&&te(a,e,t),w.set(a,r[o]);let c=C.get(a);n>.02&&c&&c.g.gain.setTargetAtTime(r[o]*b.get(a).gain,e+.9,1.9)})}let ae={ready:N,get loaded(){return v/y},get unlocked(){return s},track(){return!F()||!a.createMediaStreamDestination?null:(i||(i=a.createMediaStreamDestination(),o.vol.connect(i)),i.stream.getAudioTracks()[0].clone())},get context(){return a},tap(e){o?.vol.connect(e)},unlock(){if(!j)return Promise.resolve(ae);if(!a&&(a=t||new(window.AudioContext||window.webkitAudioContext)({latencyHint:`interactive`}),o=function(){let e=(e=1)=>{let t=a.createGain();return t.gain.value=e,t},t=(e,t,n=.7)=>{let r=a.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r},n=e(),r=e(),i=e(),o=e(),s=e(nx(-2)),c=t(`lowpass`,2e4,.5),d=e(u?0:l),f=t(`highpass`,190),p=t(`lowpass`,5200),m=a.createConvolver(),h=e(.62);m.normalize=!1,m.buffer=P();let g=t(`highpass`,27),_=a.createDynamicsCompressor();_.threshold.value=-7,_.knee.value=5,_.ratio.value=14,_.attack.value=.002,_.release.value=.16;let v=e(nx(-1.2)),y=a.createWaveShaper(),b=new Float32Array(4097);for(let e=0;e<4097;e++){let t=e/2048-1,n=Math.abs(t);b[e]=Math.sign(t)*(n<.8?n:.8+.17*Math.tanh((n-.8)/.17))}return y.curve=b,n.connect(c),r.connect(c),o.connect(f).connect(p).connect(m).connect(h).connect(c),c.connect(s),i.connect(s),s.connect(g).connect(_).connect(v).connect(y).connect(d).connect(a.destination),{fx:n,beds:r,ui:i,send:o,slowLP:c,vol:d,lim:_,clip:y}}(),!t)){let e=a.createBufferSource();e.buffer=a.createBuffer(1,1,a.sampleRate),e.connect(a.destination),e.start()}s=!0;let e=t?Promise.resolve():(c=!1,a.resume?a.resume().catch(()=>{}):Promise.resolve());for(let e of w.keys())te(e);return ie(),ae.slowmo(d),Promise.race([e,new Promise(e=>setTimeout(e,600))]).then(()=>ae)},play:I,loop(e,t=1){w.set(e,Math.max(0,t)),s&&te(e)},setCrowd(e){_=tx(e),a&&ie()},duck(e=.6,t=300){F()&&ee(e,t)},slowmo(e){if(d=tx(e),!a)return;let t=T(),n=E();o.slowLP.frequency.cancelScheduledValues(t),o.slowLP.frequency.setTargetAtTime(2e4*.035**d,t,.09);for(let e of S)e.ui||e.src.playbackRate.setTargetAtTime(e.own*n,t,.09);for(let e of C.values())e.src.playbackRate.setTargetAtTime(n,t,.09)},setVolume(e){l=tx(e),o&&o.vol.gain.setTargetAtTime(u?0:l,T(),.02)},mute(e=!0){u=!!e,o&&o.vol.gain.setTargetAtTime(u?0:l,T(),.02)},suspend(){return c=!0,a?.suspend?a.suspend().catch(()=>{}):Promise.resolve()}};return r&&!t&&document.addEventListener(`visibilitychange`,()=>{a&&!c&&(document.hidden?a.suspend():a.resume().catch(()=>{}))}),ae}(),mw=function(e,{low:t,sound:n}={}){let r=new ta;e.add(r);let i=w8(),a=new rr,o=new G,s={p:new Float32Array(2700),v:new Float32Array(2700),l:new Float32Array(900),L:new Float32Array(900).fill(1),n:0},c=new fp;c.setAttribute(`position`,new _o(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),c.setIndex([0,1,2,0,2,3]);let l=new il(s.p,3),u=new il(s.v,3),d=new il(new Float32Array(900),1);c.setAttribute(`iP`,l),c.setAttribute(`iV`,u),c.setAttribute(`iL`,d);let f=new mc(c,new rd({transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec3 iP,iV; attribute float iL; varying float l; varying vec2 u; void main(){ l=iL; u=position.xy; vec4 a=viewMatrix*vec4(iP,1.), b=viewMatrix*vec4(iP-iV*.017,1.); vec3 d=b.xyz-a.xyz; vec2 n=normalize(vec2(-d.y,d.x)+1e-5); vec4 c=mix(a,b,position.x); c.xy+=n*position.y*(.0016+.0016*l)*step(.001,l); if(l<=0.) c=vec4(0.,0.,9.,1.); gl_Position=projectionMatrix*c; }`,fragmentShader:`varying float l; varying vec2 u; void main(){ vec3 c=mix(vec3(1.,.20,.03),vec3(1.,.62,.26),smoothstep(.2,.9,l)); gl_FragColor=vec4(c*(2.5+9.*l*l)*(1.-u.x*.8)*(1.-abs(u.y)),1.); }`}));f.frustumCulled=!1,r.add(f);let p=document.createElement(`canvas`);p.width=p.height=128;let m=p.getContext(`2d`);for(let e=0;e<90;e++){let e=Math.random()*6.28,t=Math.sqrt(Math.random())*34,n=C8(10,26),r=64+Math.cos(e)*t,i=64+Math.sin(e)*t,a=m.createRadialGradient(r,i,0,r,i,n);a.addColorStop(0,`rgba(255,255,255,${C8(.05,.13)})`),a.addColorStop(1,`rgba(255,255,255,0)`),m.fillStyle=a,m.fillRect(0,0,128,128)}let h=new mu(p),g={p:new Float32Array(510),v:new Float32Array(510),l:new Float32Array(170),L:new Float32Array(170).fill(1),s:new Float32Array(170),gr:new Float32Array(170),a:new Float32Array(170),c:new Float32Array(510),r:new Float32Array(170),n:0},_=new fp;_.setAttribute(`position`,new _o(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),_.setIndex([0,1,2,0,2,3]);let v=new il(g.p,3),y=new il(new Float32Array(510),3),b=new il(g.c,3);_.setAttribute(`iP`,v),_.setAttribute(`iS`,y),_.setAttribute(`iC`,b);let x=new mc(_,new rd({transparent:!0,depthWrite:!1,uniforms:{t:{value:h}},vertexShader:`attribute vec3 iP,iS,iC; varying vec2 u; varying float a; varying vec3 c; void main(){ u=position.xy*.5+.5; a=iS.y; c=iC; float s=sin(iS.z),k=cos(iS.z); vec4 v=viewMatrix*vec4(iP,1.); v.xy+=mat2(k,s,-s,k)*position.xy*iS.x; if(a<=0.) v=vec4(0.,0.,9.,1.); gl_Position=projectionMatrix*v; }`,fragmentShader:`uniform sampler2D t; varying vec2 u; varying float a; varying vec3 c; void main(){ float k=texture2D(t,u).a; gl_FragColor=vec4(c,k*a); }`}));x.frustumCulled=!1,x.renderOrder=3,r.add(x);let S=document.createElement(`canvas`);S.width=S.height=128;let C=S.getContext(`2d`);C.fillStyle=`#fff`;for(let[e,t,n]of[[64,64,30],[44,70,17],[84,56,19],[72,88,13],[30,42,6],[100,90,7],[96,30,4],[20,86,4]])C.beginPath(),C.ellipse(e,t,n,n*.85,1,0,7),C.fill();let w=new mu(S),T=new ad({color:722950,roughness:.13,metalness:0,alphaMap:w,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2});T.alphaMap.channel=0;let E=new fl(new xu(1,1).rotateX(-Math.PI/2),T,90);E.count=0,E.receiveShadow=!0,E.frustumCulled=!1,r.add(E);let D=0;C.globalCompositeOperation=`destination-over`,C.fillStyle=`#000`,C.fillRect(0,0,128,128),w.needsUpdate=!0;let O=new fl(new yu(.016,.016,.05,6),new ad({color:9209984,metalness:1,roughness:.35}),70);O.castShadow=!0,O.frustumCulled=!1,O.count=0,r.add(O);let k=[],A=[],j=new sp(0xffb060,0,6,1.6);r.add(j);let M=0,N=(e,n,r,i,a,o=.7)=>{r=t?r*.4:r;for(let t=0;t<r;t++){let t=s.n=(s.n+1)%900,r=i*C8(.25,1);s.p.set([e.x+C8(.03),e.y+C8(.03),e.z+C8(.03)],t*3),s.v.set([(n.x+C8(a))*r,(n.y+C8(a)+.25)*r,(n.z+C8(a))*r],t*3),s.l[t]=s.L[t]=o*C8(.35,1)}},P=(e,t,n)=>{let r=g.n=(g.n+1)%170;g.p.set([e.x,e.y,e.z],r*3),g.v.set([t.x,t.y,t.z],r*3),g.l[r]=g.L[r]=n.life,g.s[r]=n.size,g.gr[r]=n.grow,g.a[r]=n.a,g.c.set(n.c,r*3),g.r[r]=Math.random()*6},F={hit(e,t,n,r=1){if(N(e,i.copy(t).multiplyScalar(-.35).add({x:0,y:.15,z:.15}),22+120*n*r,5+6*n,.85,.5+n*.5),n>.5){N(e,t,50*n,9,.5,.8);for(let r=0;r<5*n;r++)P(e,{x:t.x*.6+C8(.6),y:C8(.5),z:C8(.6)},{life:C8(.5,.9),size:.1,grow:.8,a:.3,c:[.42,.36,.3]})}M=Math.max(M,4+15*n*r),j.position.copy(e).addScaledVector(t,-.25),j.position.z+=.25},dust(e,n){let r=t?3:4+9*n;for(let t=0;t<r;t++){let t=Math.random()*6.28,r=C8(.4,1.3)*n;P({x:e.x+Math.cos(t)*.2,y:.06,z:e.z+Math.sin(t)*.2},{x:Math.cos(t)*r,y:C8(.05,.3)*n,z:Math.sin(t)*r},{life:C8(.7,1.6),size:.14,grow:.55+n*.5,a:.09+.08*n,c:[.5,.43,.35]})}},smoke(e,t=.5,n=.1,r=null){P(e,r||{x:C8(.1),y:C8(.5,.9),z:C8(.1)},{life:C8(.9,1.7),size:n,grow:.42,a:t<0?.2:.34,c:t<0?[.62,.58,.52]:t>.7?[.05,.047,.045]:[.22,.2,.19]})},bolts(e,t,n){for(let r=0;r<n;r++)k.length>=70&&k.shift(),k.push({p:w8().copy(e).add({x:C8(.08),y:C8(.08),z:C8(.08)}),v:w8().set(t.x*C8(.5,2.5)+C8(1.6),C8(1,3.4),t.z+C8(1.8)),q:new rr().random(),w:w8().set(C8(25),C8(25),C8(25)),z:0})},oil(e,t=3,n={x:0,z:0}){for(let r=0;r<t;r++){o.compose(i.set(e.x+C8(.12)+n.x*C8(0,.5),.004+D*4e-5,e.z+C8(.12)+n.z*C8(0,.5)),a.setFromAxisAngle({x:0,y:1,z:0},Math.random()*6),{x:1,y:1,z:1});let t=C8(.05,.22);o.scale(w8().set(t,1,t)),E.setMatrixAt(D,o),D=(D+1)%90,E.count=Math.max(E.count,D)}E.instanceMatrix.needsUpdate=!0},plate(t,n,r=1.6){let i=t.geometry.boundingBox,a=i.getCenter(w8()),o=i.getSize(w8()).multiplyScalar(.5),s=w8(),c=new rr,l=w8();t.matrix.decompose(s,c,l),e.add(t),A.push({mesh:t,h:o.multiplyScalar(.82),cen:a,sc:l,p:s.add(a.clone().multiply(l).applyQuaternion(c)),q:c,v:w8().set(n.x*C8(1.2,2.2),C8(.8,1)*r,n.z*1.5+C8(.3,1.3)),w:w8().set(C8(5),C8(5),C8(6)),rest:0,hits:0})},clear(){for(let e of A)e.mesh.removeFromParent();A.length=0,k.length=0,O.count=0,E.count=0,D=0},update(e){for(let t=0;t<900;t++)if(s.l[t]>0){let n=t*3;s.l[t]-=e,s.v[n+1]-=9.8*e;let r=Math.exp(-1.6*e);s.v[n]*=r,s.v[n+1]*=r,s.v[n+2]*=r;for(let t=0;t<3;t++)s.p[n+t]+=s.v[n+t]*e;s.p[n+1]<.01&&(s.p[n+1]=.01,s.v[n+1]*=-.42,s.v[n]*=.7,s.v[n+2]*=.7),d.array[t]=Math.max(0,s.l[t]/s.L[t])}else d.array[t]=0;l.needsUpdate=u.needsUpdate=d.needsUpdate=!0;for(let t=0;t<170;t++){let n=t*3;if(g.l[t]>0){g.l[t]-=e;let r=1-g.l[t]/g.L[t],i=Math.exp(-2.2*e);for(let t=0;t<3;t++)g.v[n+t]*=i,g.p[n+t]+=g.v[n+t]*e;g.p[n+1]=Math.max(.05,g.p[n+1]),y.array[n]=g.s[t]+g.gr[t]*Math.sqrt(r),y.array[n+1]=g.a[t]*Math.min(1,r*9)*(1-r)*(1-r),y.array[n+2]=g.r[t]+r*.5}else y.array[n+1]=0}v.needsUpdate=y.needsUpdate=b.needsUpdate=!0,k.forEach((t,n)=>{t.z<1&&(t.v.y-=9.8*e,t.p.addScaledVector(t.v,e),a.set(t.w.x*e/2,t.w.y*e/2,t.w.z*e/2,1).normalize(),t.q.premultiply(a),t.p.y<.018&&(t.p.y=.018,t.v.y<-.5?(t.v.y*=-.38,t.w.multiplyScalar(.6)):(t.v.y=0,t.w.multiplyScalar(.8)),t.v.x*=.72,t.v.z*=.72,t.v.length()<.06&&(t.z=1,t.q.setFromEuler(new ci(Math.PI/2,0,n))))),O.setMatrixAt(n,o.compose(t.p,t.q,i.set(1,1,1)))}),O.count=k.length,O.instanceMatrix.needsUpdate=!0;for(let t of A)if(t.rest<.5){let r=Math.max(1,Math.ceil(e*240)),o=e/r;for(let e=0;e<r;e++){t.v.y-=9.8*o,t.p.addScaledVector(t.v,o),a.set(t.w.x*o/2,t.w.y*o/2,t.w.z*o/2,1).normalize(),t.q.premultiply(a);let e=0,r=(t.h.x**2+t.h.y**2+t.h.z**2)*.55;for(let a=0;a<8;a++){i.set(a&1?t.h.x:-t.h.x,a&2?t.h.y:-t.h.y,a&4?t.h.z:-t.h.z).applyQuaternion(t.q);let o=t.p.y+i.y;if(o<0){e=Math.max(e,-o);let a=t.v.x+t.w.y*i.z-t.w.z*i.y,s=t.v.y+t.w.z*i.x-t.w.x*i.z,c=t.v.z+t.w.x*i.y-t.w.y*i.x;if(s<0){let e=-(1+(s<-.8?.28:0))*s/(1+(i.x*i.x+i.z*i.z)/r),o=Math.hypot(a,c)||1,l=Math.min(.5*e,o*.5),u=-a/o*l,d=-c/o*l;t.v.x+=u,t.v.y+=e,t.v.z+=d,t.w.x+=(i.y*d-i.z*e)/r,t.w.y+=(i.z*u-i.x*d)/r,t.w.z+=(i.x*e-i.y*u)/r,s<-1.1&&t.hits<4&&(t.hits++,n?.play(`plate_drop`,{gain:Math.min(1,-s/4),pan:t.p.x/5}),N({x:t.p.x+i.x,y:.02,z:t.p.z+i.z},{x:0,y:.4,z:0},14,3,.9,.4),F.dust(t.p,.35))}}}t.p.y+=e*.5,e>0&&(t.w.multiplyScalar(Math.exp(-3*o)),t.v.multiplyScalar(Math.exp(-1.2*o))),t.v.lengthSq()<.02&&t.w.lengthSq()<.05&&e>0?t.rest+=o:t.rest=0}t.mesh.matrix.compose(i.copy(t.cen).multiply(t.sc).multiplyScalar(-1).applyQuaternion(t.q).add(t.p),t.q,t.sc),t.mesh.matrixWorldNeedsUpdate=!0}M*=Math.exp(-e*20),j.intensity=M<.05?0:M}};return F}(ew,{low:!xC,sound:pw}),hw=function(e){let t={az:0,dist:7,y:1.5,lx:0,ly:1.5,lz:0,fov:30,tr:0,punch:0,t:0,side:1,off:0},n=(e,t)=>Math.sin(e*1.7+t)*.5+Math.sin(e*2.9+t*2.3)*.3+Math.sin(e*5.3+t*4.1)*.2,r=null,i=(e,n=0)=>{if(!r)return e;let i=Math.sin(t.az),a=Math.cos(t.az),o=e;for(let s=0;s<r.length;s+=4){let c=r[s]-t.lx,l=r[s+2]-t.lz,u=c*i+l*a;if(u<2.5||u>o+.9)continue;let d=Math.abs(c*a-l*i),f=t.ly+(t.y-t.ly)*Math.min(1,u/e),p=o-u;d>Math.max(.55+u*.05,p<4?p*n+.3:0)||f>r[s+1]+2.05||f<r[s+1]-.2||(o=u-.9)}return Math.max(3.6,o)};return{s:t,crowd(e){r=e},shake(e){t.tr=Math.min(1,t.tr+e)},hit(e){t.punch=Math.max(t.punch,e)},snap(){t.k=1},update(r,{mode:a,ax:o,bx:s,tall:c,aspect:l,ko:u,win:d,turn:f=0,low:p=0,still:m,under:h=!1,aside:g=0,free:_=!1,at:v=`body`,swap:y=!1,end:b=!1,high:x=0,wide:S=0,sh:C=2.27}){t.t+=r;let w=(o+s)/2,T=Math.abs(s-o),E=l<.85,D,O,k,A=w,j,M=0,N=E?40:30,P=Math.tan(N*Math.PI/360);if(a===`bench`){let e=E8[v]||E8.body,t=C/2.27,n={y:e.y*t,h:e.h*Math.max(.88,t),w:e.w},r=y?1.22:1;N=27;let i=Math.tan(N*Math.PI/360),a=n.h*(_&&!E?.9:1)*r*(E?1.26:1),s=_?E?.16:0:E?.15:.125;D=E?.3:.36,O=Math.max(a,E?n.w/l:0)/2/i;let c=O*2*i;if(k=n.y*.55+.7+(v===`head`?.1:0),A=o+(E?.24:0),j=n.y-s*c+(y?.1*n.h:0),_&&E){let e=v===`left`||v===`right`,n=e||v===`body`?6.7*t:5.6*t;O=n/2/i,j=(e||v===`body`?1.78:2.1)*t-.27*n,k=1.6}}else if(a===`home`){D=E?-.8:Math.sin(t.t*.16)*.3-.08;let e=E?3.15:T+2.6+S*.9;O=Math.max(e/2/(P*l),1.625/P)*(E?1.06:1.1),k=.95+Math.sin(t.t*.11)*.2,j=E?.62:1.42,E||(A+=S*.22),E||(A-=Math.max(0,Math.min(1.5,(l-1.2)*1.5)))}else if(a===`cast`){N=E?44:32;let e=Math.tan(N*Math.PI/360);D=-.1+Math.sin(t.t*.13)*.05,A=0,O=Math.max((E?6.7:10.2)/2/(e*l),2.45/e),k=1.9+O*.4,j=E?-1.3:.72,M=1.9,E&&(N=46,D=1.32+Math.sin(t.t*.13)*.04,O=8.2,k=4.6,A=0,j=-1.9,M=2.35),p&&!E&&(O*=.8,k=2.6,j=-.75)}else if(a===`ingot`){N=E?34:28;let e=Math.tan(N*Math.PI/360);D=.1+Math.sin(t.t*.15)*.05,O=Math.max((E?2.9:5.6)/2/(e*l),(E?0:2.75)/2/e),k=1.35,A=0,M=.7,j=E?.74-O*e*.6:.86}else{D=E?-.64:.1*Math.sin(t.t*.23)+w*.035;let e=E?2.75+T*.34:T+2.7;O=Math.max(e/2/(P*l),(E?4.3+x:3.72+x)/2/P),k=1.3,j=E?1.42:1.7+x*.44}if(u&&a!==`bench`){let e=(e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e))(u.t/1.4),t=u.x;D=T8(D,u.d*(E?-.98:-.62),e),E&&(N=T8(N,60,e)),O=T8(O,E?7.3:Math.max(6.3,2.45/(P*l)),e),k=T8(k,.7,e),A=T8(A,t-u.d*(E?-.5:.3),e),j=T8(j,E?b?-.72:1:b?.92:1.38,e),b&&!E&&(O*=1.06+x*.45,j+=x*.55)}else b&&!E&&(j=1.25,O*=1.06);if(g){let e=g*2*O*Math.tan(N*Math.PI/360)*l;A-=Math.cos(D)*e,M+=Math.sin(D)*e}E&&a===`home`&&!u&&(O*=.84,j+=.1),h&&(j-=E?0:.42,O*=E?1.02:1.14);let F=u?P*l*.95:0;{let e=a===`cast`?O:i(O,F);t.wideTo=Math.min(1.75,O/e),O=Math.min(O,e)}let I=t.k?1:1-Math.exp(-r*(a===`bench`?4.5:u?2.6:4.2));t.k=0;for(let[e,n]of Object.entries({az:D,dist:O,y:k,lx:A,ly:j,lz:M,fov:N}))t[e]=T8(t[e],n,I);{let e=a===`cast`?t.dist:i(t.dist,F);e<t.dist&&(t.dist=T8(t.dist,e,1-Math.exp(-r*14)))}t.tr=Math.max(0,t.tr-r*1.5),t.punch*=Math.exp(-r*7);let ee=m?0:t.tr*t.tr,te=m?0:.012,ne=t.dist*(1-t.punch*.1),re=t.t;return e.position.set(t.lx+Math.sin(t.az)*ne+n(re,1)*te*2,Math.max(.35,t.y+n(re,2)*te*2),t.lz+Math.cos(t.az)*ne),e.up.set(Math.sin(n(re*9,7)*ee*.05),1,0),e.lookAt(t.lx+n(re,3)*te+n(re*11,4)*ee*.22,t.ly+n(re,5)*te+n(re*12,6)*ee*.2,t.lz),t.wide=T8(t.wide??1,t.wideTo,I),e.fov=2*Math.atan(Math.tan(t.fov*Math.PI/360)*t.wide)*180/Math.PI,e.aspect=l,e.updateProjectionMatrix(),ne}}}(tw),gw=function(e){let t=0,n=0,r=0,i=0,a=0,o=e=>{performance.now()-a>250&&(i=0),i|=e,a=performance.now()},s=new Map;addEventListener(`keydown`,e=>{if(!(e=>!/INPUT|TEXTAREA/.test(e.target.tagName))(e))return;let n=ex[e.code];n&&/fight|bench/.test(document.body.dataset.mode)&&(e.repeat||o(n),t|=n,e.preventDefault())}),addEventListener(`keyup`,e=>{let n=ex[e.code];n&&(t&=~n)}),addEventListener(`blur`,()=>{t=n=r=i=0});for(let t of e.querySelectorAll(`button`)){let e=+t.dataset.b;t.addEventListener(`pointerdown`,r=>{r.preventDefault(),o(e),n|=e,t.classList.add(`on`)});for(let r of[`pointerup`,`pointercancel`,`pointerleave`])t.addEventListener(r,()=>{n&=~e,t.classList.remove(`on`)})}let c=e.querySelector(`.stick`),l=c.firstElementChild,u=e=>{let t=c.getBoundingClientRect(),n=Math.max(-1,Math.min(1,(e.clientX-t.left)/t.width*2-1)),i=Math.max(-1,Math.min(1,(e.clientY-t.top)/t.height*2-1));r=(n<-.3?d.left:n>.3?d.right:0)|(i>.45?d.low:0),l.style.transform=`translate(${n*34}px,${i*34}px)`};c.addEventListener(`pointerdown`,e=>{e.preventDefault(),s.set(e.pointerId,1),c.setPointerCapture(e.pointerId),u(e)}),c.addEventListener(`pointermove`,e=>s.has(e.pointerId)&&u(e));for(let e of[`pointerup`,`pointercancel`])c.addEventListener(e,e=>{s.delete(e.pointerId),r=0,l.style.transform=``});return{read(){let e=0;for(let t of navigator.getGamepads?.()||[])if(t){let n=t.axes[0]||0,r=t.axes[1]||0,i=e=>t.buttons[e]?.pressed;(n<-.4||i(14))&&(e|=d.left),(n>.4||i(15))&&(e|=d.right),(r>.5||i(13))&&(e|=d.low),i(2)&&(e|=d.light),i(3)&&(e|=d.heavy),(i(5)||i(7))&&(e|=d.cover),i(0)&&(e|=d.slip)}return performance.now()-a>250&&(i=0),t|n|r|e|i},used(){i=0},clear(){t=n=r=i=0}}}(Y(`#pad`)),_w=function(e,t,n,r,i){let a=new ta;a.visible=!1,e.add(a);let o,s,c=.1,l=null,u=px(),d=px(),f=new G,p=new rr,m=new W(1,1,1),h=new or,g=new G,_=t.load(`crane`).then(e=>{o=new mc(e.geo.core_frame,n4({mask:e.mask,low:t.low,seed:2})),o.material.userData.u.uPaint.value.set(`#b8892c`),o.material.userData.u.uWear.value=.8;let n=e.geo.link_frame;c=(n.boundingBox.max.y-n.boundingBox.min.y)*.8,s=new fl(n,n4({mask:e.mask,low:t.low,seed:5}),90),s.frustumCulled=!1;for(let e of[o,s])e.castShadow=e.receiveShadow=!0,a.add(e)}),v=(e,t,n)=>{let r=e.j,i=e.sk;return t===`head`?r.head.getWorldPosition(n).add({x:0,y:.42,z:0}):t===`core`?n.set(0,i.shoulder[1]*1.12,-.42).applyMatrix4(r.chest.matrixWorld):t===`body`?r.chest.getWorldPosition(n).add({x:0,y:i.neck[1]+.55,z:0}):r[`fist`+(t===`left`==!!e.mir?`R`:`L`)].getWorldPosition(n).add({x:0,y:.34,z:0})},y=(e,t,n)=>{let r=e.j;return t===`head`?r.head.getWorldPosition(n):t===`core`?n.set(0,e.sk.shoulder[1]*.7,-.26).applyMatrix4(r.chest.matrixWorld):t===`body`?n.set(0,.1,0).applyMatrix4(e.root.matrixWorld):r[`fist`+(t===`left`==!!e.mir?`R`:`L`)].getWorldPosition(n)},b=(e,t,r,i)=>{y(e,t,u);for(let e=0;e<r;e++){let e=Math.random()*6.28;d.set(gx(e),Math.random()*.6-.1,hx(e)*.6+.5).normalize(),n.hit(u,d,i,1)}},x=(e,t,n,r,i)=>{if(t===`body`)e.root.position.y=n,e.root.rotation.z=i*.05,e.root.updateMatrixWorld(!0);else{d.set(i*.1*n,n,0),r&&d.addScaledVector(u.set(0,0,-1).transformDirection(e.j.chest.matrixWorld),r);for(let n in e.meshes){let r=e.meshes[n];if(r.userData.slot===t){if(h.setFromMatrix4(g.copy(r.parent.matrixWorld).invert()),u.copy(d).applyMatrix3(h),/^(rod|blade)/.test(n)){let e=r.userData.base||=r.position.clone();r.position.copy(e).add(u)}else/^(ball|link)/.test(n)?r.position.add(u):r.position.copy(u)}}}},S=()=>{l&&!l.done&&(l.build(),l.done=!0)},C=()=>{l&&=(S(),x(l.R,l.slot,0,0,0),l.slot===`body`&&(l.R.root.rotation.z=0),a.visible=!1,null)};return{ready:_,get on(){return!!l},get slot(){return l?.slot},finish:C,start(e,t,n){C(),l={R:e,slot:t,build:n,t:0,done:!1,n:0},a.visible=!0,r.play(`ui_set`),r.play(`crane_down`,{gain:.9})},update(e){if(!l)return;let t=l,{R:a,slot:h}=t,g=t.t,_=t.t+=e,w=e=>g<e&&_>=e,T,E=hx(_*5.2)*.5+hx(_*3.1)*.5,D=0,O=h===`body`,k=O?5.2:2.7;for(let e=0;e<4;e++)w(.1+e*.11)&&(b(a,h,1,O?.7:.35),r.play(`spark`,{gain:.5}),r.play(`wrench`,{gain:.8}));if(w(Cx.off)&&(r.play(`servo`,{gain:.8}),h!==`body`&&i(.12)),w(Cx.up)&&S(),_<Cx.off)T=0;else if(_<Cx.up){let e=(_-Cx.off)/(Cx.up-Cx.off);D=h===`core`?xx(e*2.4)*.55:0,T=e*e*e*k+e*.15*(h===`core`?xx(e*2-.4):1)}else if(_<Cx.down){let e=Sx((_-Cx.up)/(Cx.down-Cx.up));T=k*(1-e)+.16*e,D=h===`core`?.4:0}else if(_<Cx.seat){let e=(_-Cx.down)/(Cx.seat-Cx.down);T=.16*(1-e*e),D=h===`core`?.4*(1-e*e):0,E*=1-e}else E=T=0;if(w(Cx.seat)){let e=O?1.1:.55;if(r.play(`crane_seat`,{gain:1}),O&&r.play(`fall`,{gain:.8}),r.play(`rattle`,{gain:.7}),t.seat=e,i(O?.7:.28),b(a,h,O?3:2,e*.7),O)for(let e of[`L`,`R`])a.j[`foot`+e].getWorldPosition(u),n.dust({x:u.x,z:u.z},1.4);else n.dust(y(a,h,u),.25)}for(let e=0;e<4;e++)w(Cx.seat+.16+e*.1)&&(b(a,h,1,.3),r.play(`wrench`,{gain:1}));if(x(a,h,T,D,T>.01?E:0),v(a,h,u),_<.3&&(u.y+=3.2*(1-Sx(_/.3))),O||(u.y+=T),u.x+=E*.06,_>Cx.tight-.2){let e=(_-Cx.tight+.2)/(Cx.end-Cx.tight+.2);u.y+=4.6*e*e,u.z+=.12*xx(e*3)}if(D){let e=d.set(0,0,-1).transformDirection(a.j.chest.matrixWorld);u.addScaledVector(e,D)}o.position.copy(u),o.rotation.set(0,.5+E*.2,E*.05);let A=u.y+.4;for(let e=0;e<90;e++)p.setFromAxisAngle(mx,e&1?yx/2:0),s.setMatrixAt(e,f.compose(d.set(u.x-E*.012*e*c,A+e*c,u.z),p,m));s.instanceMatrix.needsUpdate=!0,_>=Cx.end&&C()},jolt(){let e=l?.seat||0;return l&&(l.seat=0),e}}}(ew,rw,mw,pw,e=>hw.shake(e)),vw=function(e){let t=new ta;t.position.set(0,.34,2.35),t.visible=!1,e.add(t);let n=new Float32Array(11),r=new Float32Array(11),i={uB:{value:tC},uF:{value:n},uH:{value:r},uT:{value:0}},a=new mc(new xu(5.9,2.7,300,138).rotateX(-Math.PI/2),new rd({uniforms:i,vertexShader:nC+`varying vec2 vP; varying vec3 vW; void main(){ vP=position.xz; float y=sand(vP); vec3 q=iron(vP); y=mix(y,-.048,q.x); vec4 w=modelMatrix*vec4(position.x,y,position.z,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:nC+`varying vec2 vP; varying vec3 vW;
    vec3 fire(float t){ return vec3(smoothstep(0.,.55,t),smoothstep(.22,1.05,t)*.62,smoothstep(.62,1.35,t)*.40)*(.12+t*t*5.6); }
    void main(){ vec2 p=vP; vec3 V=normalize(cameraPosition-vW), q=iron(p); float e=.006;
      float a=sand(p); vec3 n=normalize(vec3(a-sand(p+vec2(e,0.)),e,a-sand(p+vec2(0.,e))));
      vec3 sky=normalize(vec3(-.45,.8,-.55)), win=vec3(.92,1.0,1.08);
      float wall=smoothstep(-.12,.08,a+.05); // light does not reach the bottom of a mould
      vec3 al=mix(vec3(.105,.082,.060),vec3(.205,.162,.118),fb(p*8.)*.7+ns(p*90.)*.35); al=mix(al,vec3(.035,.031,.028),smoothstep(.05,-.03,q.z)*.75);
      vec3 c=al*(max(0.,dot(n,sky))*1.5*win+vec3(.30,.27,.24))*mix(.28,1.,wall);
      vec3 gl=vec3(0.); for(int i=0;i<11;i++){ float w=uH[i]*step(.002,uF[i]); if(w<.01) continue; vec4 b=uB[i]; vec4 bb=b; if(i==0) { float L=2.*b.z*uF[0]; bb=vec4(b.x-b.z+L*.5,b.y,L*.5,b.w); } else { float L=2.*b.w*uF[i], s=i==10?-1.:1.; bb=vec4(b.x,b.y-s*b.w+s*L*.5,b.z,L*.5); } float d=max(0.,sb(p,bb)); vec2 to=normalize(clamp(p,bb.xy-bb.zw,bb.xy+bb.zw)-p+1e-4); float fc=clamp(dot(n,normalize(vec3(to.x,.35,to.y)))*.8+.35,0.,1.4); gl+=vec3(1.,.40,.12)*w*w*fc*(exp(-d*9.)*3.2+exp(-d*2.4)*.55); }
      c+=al*gl*4.2;
      if(q.x>.01){ vec2 fl=vec2(uT*.55,0.); float T=q.y, r=fb(p*vec2(7.,16.)-fl*2.), ck=abs(ns(p*13.+3.)-.5)*2.; float crust=smoothstep(.95,.25,T)*smoothstep(.08,.34,ck+r*.25); float t=T*(.82+r*.35)*(1.-crust*.72); t*=smoothstep(.004,-.05,q.z)*.35+.65;
        float b1=fb(p*22.), b2=fb(p*22.+vec2(.12,0.)), b3=fb(p*22.+vec2(0.,.12)); vec3 mn=normalize(vec3((b1-b2)*1.6*crust+p.x*0.,1.,(b1-b3)*1.6*crust)), H=normalize(V+sky); float sp=pow(max(0.,dot(mn,H)),38.); vec3 cold=vec3(.085,.082,.080)*(.55+b1*.9)*(max(0.,dot(mn,sky))*1.6+.35)+win*sp*.55+vec3(.16,.18,.20)*pow(1.-max(0.,dot(mn,V)),4.);
        c=mix(c,cold*(1.-smoothstep(.1,.5,t))+fire(t*1.12),q.x); }
      float edge=smoothstep(0.,.05,min(${2.95.toFixed(2)}-abs(p.x),${1.35.toFixed(2)}-abs(p.y))); c*=.35+.65*edge; gl_FragColor=vec4(c,1.); }`}));a.frustumCulled=!1,t.add(a);let o=new ad({color:`#3a3733`,metalness:.75,roughness:.5}),s=(e,n,r,i,a,s)=>{let c=new mc(new vu(e,n,r),o);return c.position.set(i,a,s),c.castShadow=c.receiveShadow=!0,t.add(c),c};for(let e of[-1,1])s(6.08,.42,.09,0,-.13,e*1.395),s(6.18,.05,.19,0,.08,e*1.395),s(.09,.42,2.7,e*2.995,-.13,0),s(.19,.05,2.7,e*2.995,.08,0);let c=new fl(new Su(.026,10,6),o,48),l=new G;for(let e=0;e<48;e++){let t=e%24;c.setMatrixAt(e,l.makeTranslation(-2.83+t*5.66/23,e<24?-.02:-.24,1.4400000000000002))}t.add(c);let u=s(.9,.07,.42,-3.25,.16,tC[0].y);u.rotation.z=-.12;for(let e of[-1,1]){let t=s(.9,.16,.06,-3.25,.24,tC[0].y+e*.2);t.rotation.z=-.12}let d=new sp(`#ff7a33`,0,9,1.6),f=new sp(`#ff7a33`,0,8,1.6);d.position.set(-.8,.75,1.7),f.position.set(1.6,.7,1.9),e.add(d,f);let p=99,m=3,h=.8,g=.35,_=.5,v=0,y=!1,b=new Float32Array(11).fill(99),x=()=>{p=0;let e;do e=1+Math.floor(Math.random()*8);while(e===m);m=e,n[m]=0,n[0]=0,v++,b[0]=0,S.onRound?.(m-1)},S={group:t,get who(){return m-1},get time(){return p},get on(){return y},onRound:null,show(e){y=e,t.visible=e,e&&p>90&&(n[3]=.7,n[7]=.5,b[3]=9,b[7]=5,p=0,n[0]=0),e||(d.intensity=f.intensity=0)},set(e,t,n){h=e,g=t,_=n},update(e){if(!y)return;i.uT.value+=e,(p+=e)>10.5&&x();let t=p<5.6;t?(n[0]=Math.min(1,n[0]+e*.85),b[0]=Math.max(0,.5-n[0]*.5)):b[0]+=e;let a=e=>n[0]>e,o=e=>(tC[e].x-tC[0].x+tC[0].z)/(2*tC[0].z);if(a(o(m))&&t&&n[m]<h&&(n[m]=Math.min(h,n[m]+e*.3),b[m]=0),a(o(9))&&t)for(let[t,r,i]of[[9,g,.2],[10,_,.2]])n[t]<r&&(n[t]=Math.min(r,n[t]+e*i),b[t]=0);p<.1&&(n[9]=0);let s=0;for(let t=0;t<11;t++)t&&n[t]<.002?r[t]=0:(t&&(b[t]+=e),r[t]=Math.max(0,1.02*Math.exp(-Math.max(0,b[t]-.8)/(t?3.6:1.7))-.02),s+=r[t]*n[t]*(t?.7:1.6));let c=.93+.07*Math.sin(i.uT.value*11)*Math.sin(i.uT.value*7.3);d.intensity=s*6.5*c,f.intensity=s*3*c},at(e,n,r=new W){let i=tC[e+1];return r.set(i.x,.02,i.y+(e===9?-i.w*1.1:i.w*1.32)),t.localToWorld(r),r.project(n)}};return S}(ew),yw=function(e,t){let n=new ta;n.position.set(0,0,.55),n.visible=!1,e.add(n);let r=new ta;n.add(r);let i=document.createElement(`canvas`);i.width=oC,i.height=lC;let a=i.getContext(`2d`,{willReadFrequently:!0}),o=(e,n)=>{let r=new el(new Uint8Array(new Uint32Array(oC*lC).fill(e).buffer),oC,lC);return r.needsUpdate=!0,r.flipY=!1,r.generateMipmaps=!0,r.minFilter=O,r.magFilter=E,r.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),n&&(r.colorSpace=rn),r},s=o(0xffff8080),c=o(0xff84827e,!0),l=o(0xffb887ff),u=new xu(rC,iC,220,100),d=u.attributes.position;for(let e=0;e<d.count;e++)d.setZ(e,hC(d.getX(e),d.getY(e)));u.computeVertexNormals();let f=new mc(u,new ad({map:c,normalMap:s,roughnessMap:l,metalnessMap:l,metalness:1,roughness:1,envMapIntensity:1.5}));f.castShadow=f.receiveShadow=!0,r.add(f);let p=new mc(new vu(rC*.97,iC*.95,.05),new ad({color:`#2b2723`,metalness:.8,roughness:.7}));p.position.z=-.02,p.castShadow=!0,r.add(p),r.position.y=.7300000000000001,r.rotation.x=-.07;let m=new ad({color:`#4a3a2a`,roughness:.92});for(let e of[-.72,.72]){let t=new mc(new vu(.24,.17,1.25),m);t.position.set(e,.085,.16),t.rotation.y=e*.06,t.castShadow=t.receiveShadow=!0,n.add(t)}let h=new Path2D([...document.querySelectorAll(`#mark path`)].map(e=>e.getAttribute(`d`)).join(` `)),g=``,_={ticker:`PIGIRON`,ca:``},v=!1;async function y(){let e=_.ticker+_.ca;if(e===g)return;g=e;let t=performance.now();try{await document.fonts.load(`820 300px SofiaX`,_.ticker)}catch{}if(e!==g)return;a.setTransform(sC,0,0,sC,0,0),a.filter=`none`,a.fillStyle=`#000`,a.fillRect(0,0,2048,cC),a.fillStyle=`#fff`,a.textBaseline=`middle`;let n=_.ca?92:0,r=`$`+_.ticker,i=520;a.font=`820 ${i}px SofiaX`;let o=a.measureText(r).width,u=Math.min(1,1248/o);i*=u,o*=u;let d=(1578-o)/2,f=cC/2-n*.75;if(a.letterSpacing=`0px`,a.save(),a.filter=`blur(${2.5*sC}px)`,a.translate(d,f-200),a.scale(6.25,6.25),a.fill(h,`evenodd`),a.restore(),a.save(),a.filter=`blur(${2.5*sC}px)`,a.font=`820 ${i}px SofiaX`,a.fillText(r,d+400+70,f+i*.04),_.ca){a.filter=`blur(${1.4*sC}px)`,a.font=`780 86px SofiaX`,a.letterSpacing=`3px`;let e=a.measureText(_.ca).width;a.fillText(_.ca,(2048-e)/2,f+200+104)}a.restore();let p=a.getImageData(0,0,oC,lC).data,m=new Float32Array(oC*lC),y=s.image.data,b=c.image.data,x=l.image.data,S=performance.now(),w=async()=>performance.now()-S<(v?14:6)||(await new Promise(e=>setTimeout(e,0)),S=performance.now(),e===g);for(let e=0;e<lC;e++){if(!await w())return;for(let t=0;t<oC;t++){let n=t/sC,r=e/sC,i=n/170,a=r/170,o=mC(.62,.78,fC(n/11,r/11))*mC(.45,.7,pC(i*1.7,a*1.7));m[e*oC+t]=p[(e*oC+t)*4]/255*15+pC(i*3.1,a*3.1)*7+fC(n/3.2,r/3.2)*.8-o*5}}for(let e=0;e<lC;e++){if(!await w())return;for(let t=0;t<oC;t++){let n=e*oC+t,r=((lC-1-e)*oC+t)*4,i=m[e*oC+Math.min(oC-1,t+1)]-m[e*oC+Math.max(0,t-1)],a=m[Math.min(lC-1,e+1)*oC+t]-m[Math.max(0,e-1)*oC+t],o=-i*.3*sC,s=a*.3*sC,c=t/sC,l=e/sC,u=1/Math.hypot(o,s,1);y[r]=(o*u*.5+.5)*255,y[r+1]=(s*u*.5+.5)*255,y[r+2]=(u*.5+.5)*255,y[r+3]=255;let d=p[n*4]/255,f=mC(.5,.68,pC(c/150+7,l/150))*mC(.3,.62,pC(c/34,l/34))*(1-d*.9)*.8,h=.82+pC(c/30,l/30)*.36,g=[126,130,132],_=[238,236,228],v=[112,78,52];for(let e=0;e<3;e++)b[r+e]=Math.min(255,((g[e]*(1-d)+_[e]*d)*(1-f)+v[e]*f)*h);b[r+3]=255,x[r]=255,x[r+1]=255*Math.min(1,(.52*(1-d)+.3*d)*(1-f)+.86*f+(h-1)*.3),x[r+2]=255*(.72+d*.12)*(1-f*.8),x[r+3]=255}}s.needsUpdate=c.needsUpdate=l.needsUpdate=!0,C.ms=performance.now()-t}setTimeout(()=>y(),3e3),rS(e=>{_={ticker:e.ticker,ca:e.live?e.ca:``},v&&y()});let b=0,x=0,S=0;addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(b=e.clientX/innerWidth-.7)},{passive:!0});let C={group:n,ms:0,show(e){v=e,n.visible=e,e&&y()},update(e){v&&(S+=e,x+=(-.2+b*.55+Math.sin(S*.35)*.05-x)*(1-Math.exp(-e*3)),r.rotation.y=x)}};return C}(ew,EC),bw=``,xw=null;hw.crowd(nw.folk);var Sw=function(e,t,n){let r=typeof MediaRecorder<`u`&&HTMLCanvasElement.prototype.captureStream?h8.find(e=>MediaRecorder.isTypeSupported(e)):``,i=innerHeight>innerWidth,a=document.createElement(`canvas`),o=r&&a.getContext(`2d`,{alpha:!1});a.width=i?720:1280,a.height=i?1280:720;let s=new Image;s.src=n;let c=null,l=[],u=0,d=[``,``],f=null,p=null,m=null,h=0,g=0;function _(){l=[],f=null,u=performance.now(),p=a.captureStream(30),(m=t.track?.())&&p.addTrack(m);let e=l;try{c=new MediaRecorder(p,{mimeType:r,videoBitsPerSecond:55e5})}catch{c=null;return}c.ondataavailable=t=>t.data.size&&e.push(t.data),c.start(500)}function v(){if(!c)return;let e=c;c=null,e.ondataavailable=null;try{e.stop()}catch{}p.getVideoTracks().forEach(e=>e.stop())}return{get on(){return!!c},get file(){return f},can:!!r,arm(e,t){r&&!document.hidden&&(d=[e,t],c?performance.now()-u>15e3&&(v(),_()):_())},frame(t){if(!c||t-h<30)return;h=t;let n=e.width,r=e.height,i=Math.max(a.width/n,a.height/r),l=a.width/i,u=a.height/i;o.drawImage(e,(n-l)/2,(r-u)/2,l,u,0,0,a.width,a.height);let f=a.height-66;o.fillStyle=`rgba(24,18,11,.55)`,o.fillRect(0,f-14,a.width,80),s.complete&&o.drawImage(s,26,f,40,40),o.fillStyle=`#f1eadb`,o.textBaseline=`middle`,o.textAlign=`left`;let p=(o.font=`820 34px SofiaX, sans-serif`,82+o.measureText(`PIG IRON`).width);o.fillText(`PIG IRON`,82,f+22),o.textAlign=`right`;let m=d.join(` vs `);o.font=`600 24px Sofia, sans-serif`,a.width-26-o.measureText(m).width>p+20&&o.fillText(m,a.width-26,f+22)},drop(){g++,v(),f=null},stop(){let e=c,t=l,n=++g;return e?(c=null,new Promise(i=>{e.onstop=()=>{if(p.getVideoTracks().forEach(e=>e.stop()),n!==g)return i(null);let e=r.split(`;`)[0],a=new Blob(t,{type:e});f=a.size>2e4?new File([a],`pig-iron.`+(e.endsWith(`mp4`)?`mp4`:`webm`),{type:e}):null,i(f)};try{e.stop()}catch{i(null)}})):Promise.resolve(null)},async save(e){if(!f)return``;if(matchMedia(`(pointer:coarse)`).matches&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f],text:e}),`shared`}catch(e){if(e.name===`AbortError`)return``}let t=document.createElement(`a`);return t.href=URL.createObjectURL(f),t.download=f.name,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),2e4),`saved`}}}(Y(`#c`),pw,`./mark.svg`),Cw=null,ww=``,Tw=[X,dw],Z,Ew,Q=[new T4(rw,X),new T4(rw,dw,1)],eT,$=`load`,tT=0,nT=1,rT=null,iT=0,aT,oT=0,sT=[0,0];Q.forEach(e=>ew.add(e.root));var cT=e=>({body:e.body,head:e.head,left:e.left,right:e.right,core:e.core}),lT=e=>e===`L`?`R`:`L`,uT=(e,t)=>e?lT(t):t;function dT(e=1+Math.floor(Math.random()*1e6),t=[.55,.5]){Z=l(cT(Tw[0]),cT(Tw[1])),Ew=[Tr(e,t[0]),Tr(e+77,t[1])],eT=Q.map((e,t)=>new hb(e.sk,t,{L:Tw[t].left,R:Tw[t].right})),Q.forEach(e=>{e.repair(),e.setLamp(1)}),mw.clear(),eO.forEach(e=>e.fill(0)),tT=0,nT=1,rT=null,delete gC.dataset.ko,sT=[0,0],aT={a:0,b:0,plates:0},pw.slowmo(0),eD(``)}var fT=null,pT=!1,mT=!1,hT=null,gT=null,_T=function({look:e,parts:t,light:n=!1,on:r=()=>{}}){let i=null,a=Promise.resolve(),o=null,s={age:-1,fights:0,habits:null,busy:``,part:0,n:0,won:0,last:null,error:``},c=e=>{Object.assign(s,e),r(s)},l=()=>({age:i.age,fights:i.fights}),d=()=>o||=(async()=>{let n=await s5(`readonly`,e=>e.get(a5)),r=t(e);try{i=await r5({build:r,name:e.name,save:n||``})}catch{i=await r5({build:r,name:e.name})}c(l())})().catch(e=>{throw o=null,e}),f=e=>a=a.then(e).catch(e=>c({busy:``,error:String(e.message||e)}));return{st:s,open:()=>f(d),record:n5,get brain(){return i?.brain()||null},recs(){try{return JSON.parse(i.save()).recs||[]}catch{return[]}},get old(){return i?.old||[]},ageOf:e=>u(e).meta.age,learn(r){return c({busy:`copy`,part:0,habits:null,last:null,error:``}),f(async()=>{await d(),await i.ask(`new`,{build:t(e),save:i.save()}),await i.add(r),await i.learn({what:`copy`}),c({...l(),habits:await i.habits(24)}),await s5(`readwrite`,e=>e.put(i.save(),a5)),c({busy:`spar`,n:0,won:0});let a=await i.learn({what:`spar`,seconds:n?25:60,onStep:e=>c({part:e.part,n:e.fights,won:e.wins})});c({...l(),busy:``,part:1,last:a,habits:await i.habits(24)}),await s5(`readwrite`,e=>e.put(i.save(),a5))})},async forget(){await s5(`readwrite`,e=>e.delete(a5)),i?.stop(),i=o=null,c({age:-1,fights:0,habits:null,busy:``,last:null})}}}({look:X,parts:cT,light:!xC,on:e=>{vT(e),tD(),sE?.tell()}}),vT=function(e,t){e.innerHTML=`<div class="took"><b></b><span></span></div><div class="rules"></div>`;let[n,r]=e.querySelectorAll(`.took>*`),i=e.querySelector(`.rules`),a=``,o=e=>e.fights===1?`Learned from your first fight`:`Learned from your last ${e.fights} fights`,s=(e,t)=>Math.round(e)+t;return c=>{e.classList.toggle(`on`,c.fights>0||!!c.busy);let l=c.habits,u=l&&l5(l);if(c.busy===`copy`&&!l&&(n.textContent=`${t()} is going over your fight`,r.textContent=``,a&&=(i.replaceChildren(),``)),l){n.textContent=function(e){if(e.find(e=>e.k===`pace`).you<4)return`You hardly threw a punch, so there is little to learn yet.`;let t=e.find(e=>e.took&&Math.abs(e.odd)>.55);return t?`${c5[t.k][t.odd>0?5:6]}. Now it does too.`:`No strong habits yet. Fight it your way once more.`}(u);let e=u.slice(0,3),r=e.map(e=>e.k).join();r!==a&&(a=r,i.replaceChildren(...e.map(e=>{let[t,n,r]=c5[e.k],i=document.createElement(`div`);return i.className=`rule`,i.innerHTML=`<p><em>${t}</em><span class="y"></span><span class="i"></span></p><div class="steel"><i class="you"></i><i class="it"></i></div>`,i.querySelector(`.it`).style.left=Math.min(100,e.avg/n*100)+`%`,i})),i.getBoundingClientRect()),e.forEach((e,n)=>{let[,r,a]=c5[e.k],o=i.children[n];o.querySelector(`.y`).textContent=`You `+s(e.you,a),o.querySelector(`.i`).textContent=`${t()} `+s(e.it,a),o.querySelector(`.you`).style.left=Math.min(100,e.you/r*100)+`%`,o.querySelector(`.it`).style.left=Math.min(100,e.it/r*100)+`%`})}c.busy===`spar`?r.textContent=`Sparring: ${c.n} fights, won ${c.n?Math.round(c.won/c.n*100):0}%`:!c.busy&&c.last?r.textContent=`${o(c)}. ${innerWidth<761?``:`Then it sparred ${c.last.fights} fights against copies of itself and other styles.`}`:!c.busy&&c.fights&&(r.textContent=`${o(c)}.`),c.error&&(r.textContent=`It could not learn from this one. The fight still counts.`),e.style.setProperty(`--part`,c.busy===`spar`?c.part:+!c.busy)}}(Y(`#took`),()=>X.name);function yT(e){$!==`home`&&!aE[$]||e===`home`||aE[e]||nE||rE||history.pushState(null,``,location.href),xw&&e!==`home`&&!nE&&(xw.off(),oE(``)),_w.finish(),$=e,gC.dataset.mode=e,Y(`#hud`).setAttribute(`aria-hidden`,e!==`fight`),Q[1].root.visible=e!==`bench`&&e!==`meet`,hw.snap(),gw.clear(),Y(`#snd`).getAttribute(`aria-pressed`)===`true`&&hO()}function bT(){Cw=null,gO||vO(!0),(pT||mT)&&(hT=_T.brain),hT||(pT=mT=!1),CE();let e=1+Math.floor(Math.random()*1e6),t=Math.max(0,xT),n=f8(t,Math.floor(uw()/aw.length)),r=lw(t);dT(e,[.5,.5]),fT=mT?null:m8(r&&r.think?r:null,e,n.share,n.lv),Sw.drop(),fO(),hT?.start(1+Math.floor(Math.random()*1e9)),gT=pT||mT?null:_T.record(Z,0),nD=_T.record(Z,0),yT(`fight`),gC.dataset.keys=pT?`off`:`on`,gC.dataset.auto=pT?`on`:`off`,oT=0,document.activeElement?.blur()}var xT=vC?0:uw()%aw.length,ST=e=>{for(let e in dw)delete dw[e];Object.assign(dw,e),Q[1].build(dw),Q[1].repair()};async function CT(e,t){let n=aw[e%aw.length];$!==`home`&&lw(e);try{await rw.need(n)}catch{return}if(t&&e%aw.length!==xT)return xT=e%aw.length,ST(n),!0}function wT(){dT(void 0,[.62,.56]),Z.wait=.4,vC||Z.f.forEach((e,t)=>{for(let n of[`head`,`chest`])e.hp[n]*=.62+.1*t})}var TT=!1;async function ET(){if(TT)return;TT=!0;let e=(xT+1)%aw.length;vC||await rw.need(aw[e]).catch(()=>{}),$===`home`&&(vC||await CT(e,!0),Q.forEach(e=>{e.dead=!1}),wT(),hw.snap()),TT=!1}function eE(){pT=mT=!1,Cw=null,ik(),hT=_T.brain?.start(1+Math.floor(Math.random()*1e9))||null,wT(),yT(`home`),tD(),xw?.enter()}function tE(){Cw=null,dT(),Z.phase=`fight`,yT(`bench`),dE=fE=uE[TO.tab]??0}var nE=!1,rE=!1,iE=()=>bw===`coin`||bw===`money`,aE={mine:1,money:1};function oE(e,t){if(e===bw&&!t)return;let n=bw;bw=e,gC.dataset.act=e;let r=e===`fees`||e===`coin`||e===`money`;if(vw.show(r&&e!==`coin`),yw.show(e===`coin`),Q[0].root.visible=e!==`coin`&&e!==`money`,r&&mw.clear(),(r||e===`hall`||e===`out`)&&(Q[1].root.visible=Q[0].root.visible),e!==`mine`&&sE?.leave(),e!==`money`&&cE?.leave(),e){if(n!==e){let e=Y(`#cut`);e.classList.remove(`go`),e.getBoundingClientRect(),e.classList.add(`go`)}e===`build`||e===`teach`||e===`mine`?(($!==`bench`||Z.f[0].act!==`idle`)&&(yO(),nE=!0,tE(),nE=!1),fE=e===`teach`?.12:e===`mine`?.15:uE.body,gC.dataset.mode=aE[e]?e:`home`):$===`bench`&&(yO(),wT(),$=`home`,Q[1].root.visible=Q[0].root.visible,gC.dataset.mode=`home`),r&&(gC.dataset.mode=e===`money`?e:`home`),hw.snap()}}var sE,cE;function lE(e){rk(),yO(),$!==`home`&&$!==`bench`&&(wT(),$=`home`),xw.off(e===`money`?`#fees`:``),oE(e,!0),(e===`mine`?sE:cE).enter()}var uE={body:0,head:0,left:.35,right:-.95,core:2.75,paint:0},dE=0,fE=0,pE=0,mE=0;async function hE(e){let t=[X.body,X.head,X.left,X.right,X.core].map(e=>rw.load(e));try{await Promise.all([...t,_w.ready])}catch{return!1}return $===`bench`?_w.start(Q[0],e,gE):gE(),!0}function gE(){Q[0].build(X),eT[0]=Object.assign(new hb(Q[0].sk,0,{L:X.left,R:X.right}),{feet:void 0});let e=Z.f[0],t=l(cT(X),cT(dw)).f[0];for(let n of[`p`,`hp`,`max`,`build`,`mass`,`air`])e[n]=t[n]}var _E={head:`M22 2h16l4 7-2 9-6 3h-8l-6-3-2-9z`,chest:`M17 23h26l3 8-5 15H19l-5-15z`,armL:`M3 22l10-2 1 12-3 17-8-1-1-14z`,armR:`M57 22l-10-2-1 12 3 17 8-1 1-14z`},vE={head:`M23 4l9 2 6-3 3 7-3 8-4 3h-8l-6-3 1-5-3-4z`,chest:`M17 25l9-2 4 3 13-2 3 7-4 6 0 9H20l-1-7-5-8z`,armL:`M4 23l8-2 1 8-3 5 1 14-7-1 1-9-3-6z`,armR:`M56 23l-8-2-1 8 3 5-1 14 7-1-1-9 3-6z`},yE=[Y(`.who.a`),Y(`.who.b`)],bE=yE.map(e=>{let t={},n=e.querySelector(`svg`);for(let e in _E){let r=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);r.setAttribute(`d`,_E[e]),n.append(r),t[e]=r}let r=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);return r.setAttribute(`d`,`M20 48h8v14h-9zM40 48h-8v14h9z`),r.style.fill=`#c9bfab`,n.append(r),t}),xE=(e,t,n)=>`rgb(${e.map((e,r)=>Math.round(e+(t[r]-e)*n)).join()})`,SE=e=>e>.5?xE([230,161,60],[241,234,219],e*2-1):xE([192,58,28],[230,161,60],e*2);function CE(){Tw.forEach((e,t)=>{yE[t].querySelector(`b`).textContent=e.name,yE[t].querySelector(`span`).textContent=$===`cup`?Tw.kinds[t]:t?Cw?{person:`Another person`,robot:`Alone, owner away`,computer:`Computer`}[ww]:mT?`Learned from you`:`Computer`:pT?`On its own`:`You`})}var wE=yE.map(e=>Object.fromEntries([...e.querySelectorAll(`[data-k]`)].map(e=>[e.dataset.k,e.querySelector(`i`)]))),TE=-1,EE=Y(`#call`);function eD(e,t=``){if(EE.innerHTML=``,e||t){if(e){let t=document.createElement(`b`);t.textContent=e,EE.append(t)}if(t){let e=document.createElement(`span`);e.textContent=t,EE.append(e)}}}function tD(){if(Cw)return dk();if($===`cup`||$===`meet`)return;Y(`#tobench`).hidden=Y(`#tomine`).hidden=!1;let e=_T.st.age>=0,t=(e,t,n)=>{let r=Y(e);r.hidden=!t,t&&(r.firstChild.textContent=t,r._go=n)};_T.st.busy;let n=!!_T.st.busy&&_T.st.age<1,r=n||e,i=aw[vC?0:uw()%aw.length].name,a=mT||i!==dw.name?`Fight ${i}`:`Fight again`;Y(`#again`).disabled=n,t(`#again`,n?`${X.name} is sparring`:e?mT?`Fight ${X.name} again`:`Fight ${X.name} yourself`:a,e?CO:xO),t(`#next`,r?a:``,xO),t(`#alone`,e&&!n?pT?`Let it fight on`:`Let it fight alone`:``,SO),e&&(Y(`#home p`).textContent=`This is ${X.name} fighting on its own. ${_T.st.fights===1?`It learned from your first fight.`:`It learned from your last ${_T.st.fights} fights.`}`)}var nD=null,rD=e=>{let{logo:t,src:n,...r}=e;return r};function iD(e){$=e,gC.dataset.mode=e,gw.clear()}var aD=yC(),oD=yC(),sD=yC(),cD=new rr,lD={fist:[.36,.85,1,`hit_light`,`hit_heavy`],ball:[.62,1.1,.7,`hit_ball`,`hit_ball`],saw:[.17,.24,5,`saw_cut`,`saw_cut`],ram:[.34,1.02,.9,`hit_light`,`hit_ram`],claw:[.26,.4,.8,`claw_shut`,`claw_shut`],lower:[.26,.5,.8,`hit_light`,`hit_heavy`],horns:[.6,.8,.9,`hit_horn`,`hit_horn`]},uD={whirl:`chain_whirl`,rev:`saw_rev`,prime:`ram_prime`,gape:`claw_open`},dD={},fD={hit_ball:`hit_heavy`,hit_ram:`hit_heavy`,hit_horn:`hit_head`,saw_cut:`scrape`,claw_shut:`hit_block`},pD=(e,t)=>pw.play(e,t)||(fD[e]?pw.play(fD[e],t):null);function mD(e,t){let n=Z.f[e],r=Q[e],i=1-n.hp[t]/n.max[t],a=t.startsWith(`arm`),o=a?uT(e,t[3]):``,s=a?[`uarm`+o,`farm`+o,`fist`+o]:t===`head`?[`head`]:[`chest`,`pelvis`];for(let e of s)r.worn[e]=i,r.wearOf(e);r.loose[a?`farm`+o:t]=n.off[t]?0:Math.min(1,Math.max(0,(i-.22)/.28))}var hD=0,gD=new Set;function _D(e,t,n=3.2){gD.has(e)||$!==`fight`||(gD.add(e),eD(``,t),hD=n)}function vD(e){let t=Q[e.by],n=Q[e.on],r=function(e,t,n,r){let i=e.moving[n];if(t.tool===`horns`)return e.j.head.getWorldPosition(r).add({x:Z.f[t.by].d*.22,y:.22,z:0});if(t.tool===`lower`)return e.j[`fist2`+n].getWorldPosition(r);if(t.tool===`ball`&&e.balls[n]?.p)return r.copy(e.balls[n].p).add({x:Z.f[t.by].d*.16,y:0,z:0});if(t.tool===`saw`&&i.blade)return i.blade.getWorldPosition(r);if(e.j[`fist`+n].getWorldPosition(r),t.tool===`ram`&&i.rod){let t=e.j[`fist`+n].getWorldQuaternion(cD);r.add(oD.set(0,-.3+i.rod.position.y,0).applyQuaternion(t))}return r}(t,e,uT(e.by,e.side),aD),i=e.part.startsWith(`arm`)?`farm`+uT(e.on,e.part[3]):e.part;n.j[i].getWorldPosition(oD),i===`head`&&(oD.y+=.16),i===`chest`&&(oD.y+=.34);let a=Z.f[e.by].d;sD.set(a,e.heavy?.1:0,(r.z-oD.z)*-.4).normalize();let o=oD.x-a*(i===`head`?.2:i===`chest`?.28:.1);return r.x=a>0?Math.min(r.x+.12,o+.05):Math.max(r.x-.12,o-.05),r.y+=(oD.y-r.y)*.35,r.z+=(oD.z-r.z)*.4,r}var yD={head:`head`,chest:`chest`,armL:`left arm`,armR:`right arm`},bD=e=>Math.max(-1,Math.min(1,(e-hw.s.lx)/2.6));function xD(e){let t=$===`home`?.75:1;if(e.k===`horn`)pw.play(`horn`,{gain:.8*t});else if(e.k===`hit`&&e.late){let t=vD(e).clone();mD(e.on,e.part),TD(e,t)}else if(e.k===`hit`){let n=vD(e).clone(),r=lD[e.tool]||lD.fist,i=e.tool===`saw`,a=i&&e.tick>1,o=e.heavy?r[1]*(i||e.tool===`claw`?1:1+.5*(e.load||0)):e.kind===`hook`?.55:r[0],s=Q[e.on],c=eT[e.on],l=e.kill&&(e.part===`head`||e.part===`chest`),u=e.part.startsWith(`arm`),d=u?uT(e.on,e.part[3]):``,f=u?`farm`+d:e.part,p=e.side===`L`?1:-1;e.heavy&&!l&&!i&&e.tool!==`claw`&&(eO[e.on][1]=Math.max(eO[e.on][1],o*(e.blocked?1.6:3.1))),c.hit(u?`arm`:e.part,(e.heavy&&!e.blocked&&!i?1.3:1)*o*(e.blocked?.55:1)*(e.open?1.2:1),p),eT[e.by].shake(o*.25),mw.hit(n,i?oD.set(sD.x*.2,1,.55):sD,o*(e.blocked?.7:1),r[2]),hw.shake(l?.95:i?.2:e.heavy?(.55+.2*(e.load||0))*(e.tool===`ball`?1.2:1):e.kind===`hook`||e.tool===`ball`||e.tool===`horns`?.32:.17),hw.hit(i?.14:e.heavy?.8:.28),fw.u.kick.value=Math.max(fw.u.kick.value,e.heavy&&!i?.035:.008),s.dent(f+(s.gone[f+`_plate`]?`_frame`:`_plate`),n,sD,i?.01:e.heavy?(.034+.012*(e.load||0))*(e.tool===`ball`?1.35:1):.013);let m=bD(n.x);(!a||l)&&pD(l?`hit_ko`:i?`saw_cut`:e.blocked&&!e.thru?`hit_block`:e.tool===`fist`&&e.heavy&&e.part===`head`?`hit_head`:r[e.heavy?4:3],{gain:t*(e.heavy?1:.8),pan:m}),(e.heavy||e.kind===`hook`)&&pw.play(`rattle`,{gain:.4*o*t,pan:m,delay:.07}),o>.5&&pw.play(`spark`,{gain:.4*t,pan:m,delay:.03}),o>.5&&!e.blocked&&mw.bolts(n,sD,2+Math.round(o*4)),e.heavy&&!e.blocked&&(s.oil(f,.35+o*.3),mw.oil({x:n.x+Z.f[e.by].d*.35,z:n.z},3,sD)),mD(e.on,e.part),(e.plate||e.kill)&&TD(e,n),e.plate&&!pT&&_D(e.on?`plate1`:`plate0`,e.on?`Its ${yD[e.part]} is open. Hits there count a third more`:`Your ${yD[e.part]} is open. Keep it covered`),!e.on&&!pT&&Z.f[0].air<22&&_D(`air`,`Low on air. Stop punching for a second`),e.by===0?aT.a++:aT.b++;let h=bE[e.on][e.part];h.classList.remove(`hit`),h.getBoundingClientRect(),h.classList.add(`hit`),nw.setExcitement(Math.min(1,.35+o*.6))}else if(e.k===`miss`)e.heavy&&e.by===1&&!pT&&_D(`open`,`It missed and stands open. That is when a heavy pays`),pw.play(e.heavy?`swing_heavy`:`swing_light`,{gain:.7*t,pan:bD(Z.f[e.by].x)});else if(e.k===`catch`){let n=vD({...e,part:`armL`}).clone();mw.hit(n,sD,.45),eT[e.on].hit(`arm`,.3,1),pw.play(`hit_block`,{pan:bD(n.x),gain:t}),hw.shake(.25)}else if(e.k===`wind`){let n=uD[e.act];if(n&&(dD[e.on]=pw.play(n,{gain:.7*t,pan:bD(Z.f[e.on].x)})||(e.act===`whirl`?pw.play(`swing_heavy`,{gain:.5*t,rate:.8}):pw.play(`servo`,{gain:.6*t}))),e.act===`prime`){let t=Q[e.on].j[`farm`+uT(e.on,e.side)].getWorldPosition(aD);for(let e=0;e<4;e++)mw.smoke(t,.2,.05)}}else if(e.k===`grab`){let n=Q[e.on].j[`farm`+uT(e.on,`L`)].getWorldPosition(aD);mw.hit(n,sD.set(Z.f[e.by].d,0,0),.4),pD(`claw_shut`,{gain:t,pan:bD(n.x)}),pw.play(`servo`,{gain:.6*t,delay:.1}),hw.shake(.3),e.on===0&&!pT&&_D(`held`,`It has your arm. Press anything, fast`)}else if(e.k===`loose`)pw.play(`rattle`,{gain:.8*t,pan:bD(Z.f[e.on].x)});else if(e.k===`crush`){let n=Q[e.on].j[`farm`+uT(e.on,`L`)].getWorldPosition(aD);mw.hit(n,sD.set(Z.f[e.by].d,.3,0),.9),pw.play(`hit_block`,{gain:t,pan:bD(n.x)}),pw.play(`rattle`,{gain:.8*t,pan:bD(n.x),delay:.05}),eT[e.on].hit(`arm`,1.1,1),hw.shake(.35),pT||_D(e.on?`crush1`:`crush0`,e.on?`A heavy goes through covered arms`:`Its heavy knocked your arms apart. Slip that one`)}else if(e.k===`hot`)pw.play(`steam`,{gain:.7*t,pan:bD(Z.f[e.on].x)}),e.on===0&&!pT&&_D(`hot`,`Your engine is cooking. Throw a punch to let it out`);else if(e.k===`burst`){let t=Q[e.on].j.chest.getWorldPosition(rO).clone();t.y+=.4,sD.set(Z.f[e.on].d,.4,0),TD({on:e.on,part:`chest`,heavy:1},t),hw.shake(.5)}else e.k===`slip`?pw.play(`servo`,{gain:.7*t,pan:bD(Z.f[e.on].x)}):e.k===`down`?(SD=.62,CD=e.on):e.k===`count`?(pw.play(`count`,{gain:t}),($===`fight`||$===`cup`)&&eD(String(e.n),e.on||pT||$===`cup`?``:`${bC?`Tap Punch`:`Press J`} on the count`)):e.k===`rise`?(pw.play(`getup`,{pan:bD(Z.f[e.on].x),gain:t}),($===`fight`||$===`cup`)&&eD(``)):e.k===`ko`?(gC.dataset.ko=`on`,rT={t:0,on:e.on,d:Z.f[e.on].d,x:Z.f[e.on].x},e.how!==`count`&&(nT=.16,SD=.75,CD=e.on),Q[e.on].dead=!0,eD(``),nw.setExcitement(1)):e.k===`over`&&($===`fight`&&function(){try{let e=Cw?Cw.recording():nD?.done(Z);if(nD=null,!e)return;gS({..._S(e),at:Date.now(),vs:dw.name,kind:Cw?ww:mT?`self`:`computer`,...pT?{alone:1}:{},me:rD(X),it:rD(dw),rec:e})}catch(e){console.warn(`log`,e)}}(),gT&&$===`fight`&&(_T.learn(gT.done()),gT=null),Cw&&$===`fight`&&Z.t>6&&_T.learn(Cw.recording()),wD=0,e.how===`points`&&eD(``))}var SD=0,CD=0,wD=-1;function TD(e,t){let n=Q[e.on],r=e.part.startsWith(`arm`),i=r?uT(e.on,e.part[3]):``,a=r?e.kill?[`uarm`+i+`_plate`,`farm`+i+`_plate`]:[`farm`+i+`_plate`]:[e.part+`_plate`],o=e.kill&&e.part===`head`;for(let t of a){let r=n.shed(t);r&&(mw.plate(r,o?{x:sD.x*1.9,z:-.35}:{x:sD.x*.8,z:.6},e.heavy?2.4:1.5),aT.plates++)}if(o){let e=n.behead();e&&mw.plate(e,{x:sD.x*.5,z:.1},3.4)}pw.play(`plate_tear`,{pan:bD(t.x),delay:.03}),mw.bolts(t,sD,9),mw.oil({x:t.x+sD.x*.3,z:t.z},5,sD);for(let e=0;e<6;e++)mw.smoke(t,.4,.08)}var ED=[0,0],eO=[[0,0],[0,0]],tO=-1,nO=[0,0,0],rO=yC();function iO(e,t){let n=Z.f.map(e=>mb(e,Z,t));if(Cw&&n.forEach((e,t)=>{e.x+=Cw.ox[t]}),$!==`bench`){let t=((Q[0].sk.deep||0)+(Q[1].sk.deep||0))/2,r=Math.min(1,Math.max(0,(n[1].x-n[0].x-1.6)/1.3)),i=t*(1-r*r*(3-2*r));n[0].x-=i,n[1].x+=i,n.forEach((t,n)=>{let r=eO[n],i=e;for(;i>0;){let e=Math.min(i,1/120);i-=e,r[1]+=(-26*r[0]-9.5*r[1])*e,r[0]+=r[1]*e}t.act!==`down`&&Math.abs(t.x-t.d*r[0])<3.75&&(t.x-=t.d*r[0])})}if(Z.phase===`over`&&Z.win>=0){let t=n[Z.win];if(t.act===`idle`||t.act===`win`){tO<0&&(tO=0),tO+=e,t.act=`win`,t.t=tO;let n=Q[Z.win];if(tO>1.05&&tO-e<=1.05){let e=n.look.core;pw.play(e===`steam`?`steam`:`getup`,{gain:.9}),hw.shake(.22);for(let t=0;t<9;t++)n.j.chest.localToWorld(rO.set(t%2?.16:-.16,n.sk.shoulder[1]+.42,-.4)),mw.smoke(rO,e===`steam`?-1:.8,.07,{x:Math.random()*.6-.3,y:1.6+Math.random(),z:Math.random()*.6-.3})}}}else tO=-1;return n.forEach((t,r)=>{let i=n[1-r],a=Q[r],o=Q[1-r];if($===`bench`)nO[0]=0,nO[1]=2.2,nO[2]=1.9;else if(o.j[t.low?`chest`:`head`].getWorldPosition(rO),nO[0]=0,nO[1]=i.act===`down`?1.6:rO.y+(t.low?.34:.12),nO[2]=Math.max(1.05,Math.abs(i.x-t.x)-.3),nO.grip=null,t.grip){let e=o.j[`farm`+uT(1-r,`L`)].getWorldPosition(rO);nO.grip=[e.z*-t.d,e.y-.06,Math.max(.7,(e.x-t.x)*t.d-.16)]}if(eT[r].ease=$===`bench`&&!r?{left:`L`,right:`R`}[TO.tab]||`both`:``,function(e,t){let n=e.j;n.pelvis.position.set(...t.pelvis.p),n.pelvis.quaternion.set(...t.pelvis.q),n.chest.quaternion.set(...t.chest.q),n.head.quaternion.set(...t.head.q);for(let e of[`L`,`R`])for(let r of[`uarm`,`farm`,`fist`,`thigh`,`shin`,`foot`])n[r+e].quaternion.set(...t[r+e].q);if(t.uarm2L)for(let e of[`L`,`R`])for(let r of[`uarm2`,`farm2`])n[r+e].quaternion.set(...t[r+e].q)}(a,eT[r].update(e,t,nO,t.x)),a.root.position.x=t.x,a.root.rotation.y=t.d*Math.PI/2+($===`bench`&&!r?dE:0),a.follow(),a.jiggle(iT,e),$===`bench`?rO.set(t.x+2,2.2,0):rO.set(t.x+t.d*(nO[2]+.28),nO[1],0),a.room=eT[r].room,d8(a,t,e,rO,iT,(e,t)=>{pw.play(`step`,{gain:Math.min(1,t*.12),pan:bD(e.x)}),mw.dust(e,.3)}),!r&&_w.on){let t=_w.slot;_w.update(e);let n=_w.jolt();n&&eT[0].shake(n*1.6),_w.on||t!==`left`&&t!==`right`||(pE=t===`left`?.3:.75,mE=t===`left`?d.light:d.heavy)}for(let e of eT[r].events)if(e.k===`step`){let n=Math.min(1,e.p??.5),r={x:t.x+t.d*e.z,z:-t.d*e.x};pw.play(`step`,{gain:(.35+.4*n)*($===`home`?.6:1),pan:bD(t.x)}),n>.25&&mw.dust(r,.25+n*.3),hw.shake(.05+.05*n)}[`L`,`R`].forEach((e,n)=>{let i=a.j[`foot`+e].getWorldPosition(rO);fw.foot[r*4+n].set(i.x+t.d*.06,i.z,.26,a.root.visible?.85*Math.max(0,1-(i.y-.18)*4):0)});let s=a.j.pelvis.getWorldPosition(rO),c=Math.max(0,1-s.y/1.3);fw.foot[r*4+2].set(s.x,s.z,.9+c*.3-(t.act===`ko`?.45*c:0),a.root.visible?.35+c*(t.act===`ko`?.62:.4):0);let l=a.j.chest.getWorldPosition(rO);fw.foot[r*4+3].set(l.x,l.z,.6,a.root.visible?Math.max(0,1-l.y/.8)*(t.act===`ko`?2:.8):0),function(e,t,n,r){let i=e.look.core;if(!e.root.visible||i===`electric`||r<=0)return;let a=t.act!==`idle`&&t.act!==`cover`&&t.act!==`down`;if((ED[n]-=r)>0||(ED[n]=t.hot>6?.05:i===`steam`?a?.5:.13:a?.07:.3,t.act===`ko`))return;let o=e.kit.mods[i].sk.vent||[[.15,e.sk.shoulder[1]+.42,-.4]];for(let n of o)e.j.chest.localToWorld(rO.fromArray(n)),mw.smoke(rO,i===`steam`?-1:a?.8:.5,i===`steam`?.045:.035,{x:-t.d*.25+(Math.random()-.5)*.2,y:i===`steam`?1.5:1,z:(Math.random()-.5)*.2})}(a,t,r,e);let u=Math.min(t.hp.head/t.max.head,t.hp.chest/t.max.chest);sT[r]-=e,sT[r]<0&&u<.45&&a.root.visible&&(sT[r]=u<.01?.09:.16+u*.5,a.j.chest.getWorldPosition(rO),rO.y+=.55,rO.x-=t.d*.22,mw.smoke(rO,u<.2?.9:.4,.07+(1-u)*.05)),a.dead!==void 0&&(a.lamp=a.dead?Math.max(0,(a.lamp??1)-e*1.4):1,a.setLamp(a.dead?a.lamp*(Math.random()<.3?.2:1):1))}),n}function aO(e,t,n=e){let r=e*nT;if(iT+=e,rT&&(rT.t+=e,rT.x=Z.f[rT.on].x,rT.t>1.05&&(nT+=(1-nT)*(1-Math.exp(-e*2.2))),pw.slowmo(nT<.9?1-nT:0)),Cw&&($===`fight`||$===`end`)){let e=$===`fight`&&!Cw.over?t??(xk?xk(Z):gw.read()):0,i=Cw.top,a=Cw.advance(Cw.over?r:Math.min(.4,n),e);Cw.top>i&&gw.used(),Z=Cw.S,tT=Math.min(Cw.acc,c);for(let e of a)xD(e)}else if($===`cup`){let t=fk||hk,n=t.advance(e,nT);t.S&&(Z=t.S),tT=Math.min(t.acc,c);for(let e of n)xD(e)}else tT=Math.min(tT+r,.12);for(;tT>=.016666666666666666&&!iE()&&$!==`cup`&&!(Cw&&$!==`meet`);){tT-=c;let e=0,n=0;$===`home`?e=hT?hT.think(Z,0):g(Z,0,Ew[0]):$===`fight`?(e=t??(xk?xk(Z):gw.read()),pT&&(e&(d.light|d.heavy|d.cover|d.slip)?lO():e=hT.think(Z,0))):$===`bench`?e=uO(t):$===`meet`&&(Z.clock=90,Z.f.forEach(e=>{e.hot=0}),n=EO&&Z.f[1].x>1.5?d.left:0),$!==`bench`&&$!==`meet`&&!cO&&(n=mT?hT.think(Z,1):$===`fight`&&fT?fT(Z,1):g(Z,1,Ew[1])),$===`fight`&&(gT?.add(e,n),Z.phase!==`over`&&nD?.add(e,n)),i(Z,e,n),gw.used();for(let e of Z.ev)xD(e)}if(SD>0&&(SD-=r)<=0){let e=Z.f[CD];($===`fight`||$===`cup`)&&e.act===`down`&&eD(``,CD||pT||$===`cup`?`${Tw[CD].name} is down`:`You are down. ${bC?`Tap Punch`:`Press J`} on each count to get up`);let t=e.x-e.d*.5;mw.dust({x:t,z:0},1.5),mw.dust({x:t-e.d*.5,z:.2},1.2),pw.play(`fall`,{pan:bD(t),gain:$===`home`?.75:1}),hw.shake(.8)}$===`bench`&&(dE+=(fE-dE)*(1-Math.exp(-e*5)));let a=iO(r,tT);mw.update(r),vw.update(e),yw.update(e),nw.update(r,tw);let o=hw.update(e,{free:bw===`build`||bw===`teach`||bw===`mine`,mode:bw===`coin`?`ingot`:bw===`fees`||bw===`money`?`cast`:$===`end`||$===`cup`?`fight`:$===`meet`?`home`:$,aside:innerWidth<900?0:$===`meet`?.08:bw===`build`?.19:bw===`teach`?.27:bw===`fees`?.2:bw===`coin`?.21:bw===`mine`?-.3:0,low:+(bw===`money`),under:$===`cup`,ax:a[0].x,bx:$===`meet`?1.45:a[1].x,aspect:tw.aspect,end:$===`end`,high:Math.max(...Q.map(e=>e.sk.pelvis+e.sk.waist+e.sk.neck[1]))>2.45?.36:0,wide:Q[1].sk.deep||0,at:TO.tab,sh:eT[0].sk?eT[0].sk.pelvis+eT[0].sk.waist+eT[0].sk.shoulder[1]:2.27,swap:_w.on,ko:rT&&rT.t>.25?{...rT,t:rT.t-.25}:null});fw.u.focus.value=o*.98,fw.u.haze.value=oO*(1-.5*Math.min(1,rT?rT.t/.8:0)),fw.u.kick.value*=Math.exp(-e*11),($===`fight`||$===`end`||$===`cup`)&&function(){Z.f.forEach((e,t)=>{for(let n in _E){let r=bE[t][n],i=e.hp[n]/e.max[n],a=e.dead[n]?`rgb(58,47,37)`:SE(i);r._c!==a&&(r.style.fill=a,r._c=a);let o=i<.72;r._b!==o&&(r.setAttribute(`d`,(o?vE:_E)[n]),r._b=o),r.classList.toggle(`off`,!!e.off[n]),r.classList.toggle(`dead`,!!e.dead[n])}for(let n of[`head`,`chest`,`air`]){let r=wE[t][n],i=n===`air`?e.air/100:e.hp[n]/e.max[n];r.style.transform=`scaleX(${i})`,n!==`air`&&(r.style.background=SE(i))}wE[t].air.parentNode.classList.toggle(`dry`,e.air<22);let n=yE[t].querySelector(`.lvl i`),r=e.bal/100*46*(t?1:-1);n.style.transform=`translateX(${r+Math.sin(iT*5+t)*(1+e.bal*.02)}px)`,n.style.background=e.bal>70?`#e2703a`:e.bal>40?`#e6c03c`:`#c9d47a`});let e=Math.ceil(Z.clock);e!==TE&&(Y(`#clk`).textContent=TE=e)}(),$===`fight`&&(!pT&&Z.f[0].bal>72&&Z.f[0].act!==`down`&&_D(`bal`,`Balance nearly gone. Step back or you go down`),Z.phase===`fight`&&(Z.clock<9||Z.f.some(e=>e.act===`down`||e.hp.head<e.max.head*.4||e.hp.chest<e.max.chest*.4))&&Sw.arm(mT?`You`:Tw[0].name,mT?X.name:Tw[1].name)),hD>0&&(hD-=e)<=0&&!Z.f.some(e=>e.act===`down`)&&eD(``),oT+=e,$===`fight`&&oT>16&&(gC.dataset.keys=`off`),wD>=0&&(wD+=e)>(Z.how===`points`?1.6:4.2)&&(wD=-1,$===`fight`?function(){if(Cw)return function(){let e=Z.win,t=e===0;lk.offers();let n=ck(dw.name),r=ck(dw.name,1),i=Math.round(90-Z.clock);e>=0&&ww===`person`&&(ow[t?`pw`:`pl`]++,sw()),dO=e<0?`${r} and I fought to the horn.`:t?`I beat ${n} in ${i} seconds.`:`${r} beat me in ${i} seconds.`,Sw.stop().then(fO),Y(`#end h2`).textContent=e<0?`Nobody fell.`:t?`You beat ${n}.`:`${r} beat you.`;let a=t?`${r}’s`:`Your`,o={head:`${a} head came off after ${i} seconds.`,chest:`${a} chest gave out after ${i} seconds.`,count:t?`${r} did not get up by ten.`:`You did not get up by ten.`,points:t?`Time ran out and you did more damage.`:`Time ran out and ${n} did more damage.`}[Z.how]||``,s=Cw?_S(Cw.recording()):aT;uk=`${o} You landed ${s.a} and took ${s.b}.`,iD(`end`),dk()}();let e=Z.win,t=e===0,n=e<0?null:e?dw:X,r=e?X:dw,i=Math.round(90-Z.clock),a=e=>mT?e===X?`You`:X.name:e.name;e>=0&&(mT?ow[t?`you`:`it`]++:ow[t?`won`:`lost`]++,sw()),dO=mT?t?`I beat my own robot in ${i} seconds.`:e<0?`My own robot and I fought to the horn.`:`My own robot beat me in ${i} seconds.`:t?`${X.name} beat ${dw.name} in ${i} seconds.`:`${dw.name} put ${X.name} down in ${i} seconds.`,Sw.stop().then(fO),Y(`#end h2`).textContent=e<0?`Nobody fell.`:mT?t?`You beat ${X.name}.`:`${X.name} beat you.`:Z.how===`points`?`${n.name} did more damage.`:`${r.name} is down.`;let o=mT&&r===X?`Your`:`${a(r)}’s`,s={head:`${o} head came off after ${i} second${i===1?``:`s`}.`,chest:`${o} chest gave out after ${i} second${i===1?``:`s`}.`,count:mT&&r===X?`You did not get up by ten.`:`${a(r)} did not get up by ten.`,points:`Time ran out.`}[Z.how]||``;mT||CT(uw()),Y(`#end p`).textContent=`${s} ${pT?`${X.name} landed ${aT.a} and took ${aT.b}, all by itself.`:`You landed ${aT.a} and took ${aT.b}.`}`+(mT?` You ${ow.you}, ${X.name} ${ow.it}.`:` ${ow.won} won, ${ow.lost} lost so far.`),tD(),iD(`end`)}():$===`home`?sO=1.8:$===`cup`&&Z.f.forEach(()=>{})),$===`home`&&!vC&&!rT&&Z.phase===`fight`&&Z.t>24&&Z.f.every(e=>e.act!==`down`&&e.act!==`rise`)&&ET(),sO>0&&(sO-=e)<=0&&$===`home`&&ET()}var oO=fw.u.haze.value,sO=0,cO=!1;function lO(){pT&&(pT=!1,gC.dataset.auto=`off`,gC.dataset.keys=`on`,oT=6,CE(),eD(``,`You have it`),hD=1.6)}function uO(e){return Z.clock=90,Z.f.forEach(e=>{e.hot=0}),bw===`teach`?xw.keys(iT)&~(d.left|d.right):bw===`mine`||(Z.f[0].air=Z.f[0].p.core.tank,_w.on)?0:pE>0?(pE-=c)>.12?mE:0:(e??gw.read())&~(d.left|d.right|d.slip)}var dO=``;function fO(){let e=Y(`#clip`);e.hidden=!Sw.file,e.textContent=`Save the clip`}Y(`#clip`).addEventListener(`click`,async()=>{let e=await Sw.save(dO);e&&(Y(`#clip`).textContent=e===`saved`?`Saved`:`Shared`)});var pO=1,mO=()=>{let e=innerWidth,t=innerHeight;tw.aspect=e/t;let n=Math.sqrt((xC?37e5:13e5)/(e*t));fw.resize(e,t,Math.min(Math.max(devicePixelRatio||1,e<760?1.6:1),2,n)*pO)};addEventListener(`resize`,mO);var hO=()=>{for(let e of[`steam`,`diesel`,`electric`])pw.loop(`idle_`+e,(X.core===e?.85:0)+(dw.core===e&&$!==`bench`?.6:0));pw.loop(`saw_idle`,[X.left,X.right,...$===`bench`?[]:[dw.left,dw.right]].includes(`saw`)?.6:0)},gO=!1,_O=Y(`#snd`),vO=e=>{e?(pw.unlock(),pw.mute(!1),pw.setCrowd(.45),pw.loop(`hall`,.8),hO()):pw.mute(!0),_O.textContent=e?`Sound on`:`Sound off`,_O.setAttribute(`aria-pressed`,e)};_O.addEventListener(`click`,()=>{let e=_O.getAttribute(`aria-pressed`)!==`true`;gO=!e,vO(e)});var yO=()=>{Q.forEach(e=>{e.dead=!1}),wD=-1,sO=0},bO=()=>{let e=vC?0:uw()%aw.length;return mT&&=(xT=-1,!1),xT===e?null:CT(e,!0)};async function xO(){rk(),pT=!1;let e=bO();e&&await e,yO(),bT()}async function SO(){rk();let e=bO();e&&await e,pT=!0,yO(),bT()}function CO(){let e=parseInt(X.paint.slice(1,3),16)>120?`#3a3835`:`#b9b5a4`;xT=-1,ST({...X,paint:e,accent:X.paint,name:X.name}),pT=!1,mT=!0,yO(),bT()}var wO=()=>{pT=!1,ik(),lk.on||rk(),yO(),tE()};Y(`#fight`).addEventListener(`click`,xO);for(let e of[`#again`,`#next`,`#alone`])Y(e).addEventListener(`click`,e=>e.currentTarget._go?.());Y(`#take`).addEventListener(`click`,lO),Y(`#bench`).addEventListener(`click`,wO),Y(`#friend`).addEventListener(`click`,()=>{rk(),lk.enter()}),Y(`#tour`).addEventListener(`click`,gk),Y(`#tobench`).addEventListener(`click`,wO),addEventListener(`keydown`,e=>{if(!(e.repeat||/INPUT/.test(e.target.tagName)&&e.code!==`Enter`)){if(e.code===`Enter`&&$!==`fight`&&!/BUTTON|^A$/.test(e.target.tagName)){if(e.preventDefault(),$===`end`)Y(Y(`#again`).disabled?`#next`:`#again`).click();else if($===`meet`){let e=Y(`#mgo`);!e.hidden&&!e.disabled?e.click():Y(`#linkrow`).hidden||Y(`#copy`).click()}else $===`cup`?Y(`#cgo`).hidden||Y(`#cgo`).click():$===`bench`?nk():xO()}if(e.code===`Escape`&&($!==`home`||bw===`money`)){if(Cw&&!Cw.over&&$===`fight`&&iT-ek>2.5){ek=iT,eD(``,`Press Esc again to leave the fight`),hD=2.5;return}rk(),yO();let e=mT&&bO();e?e.then(eE):eE()}e.code===`KeyM`&&_O.click()}});var TO=function(e,t,{swap:n,paint:r,focus:i,done:a,sound:s}){let c=()=>{try{let{logo:e,...n}=t;localStorage.setItem(sx,JSON.stringify(n))}catch{}},l=e=>{let t=document.createElement(`template`);return t.innerHTML=e.trim(),t.content.firstChild},u=l(`<div class="id"><div class="nmr"><input type="text" maxlength="12" aria-label="Name" spellcheck="false" autocomplete="off"><input type="text" maxlength="3" aria-label="Number" autocomplete="off"></div><div class="scale"><i class="tick"></i>${bu.map(([e])=>`<s style="left:${(e-.8)/1.4*100}%"></s>`).join(``)}</div><p class="wt"><b></b><span></span></p></div>`),[d,f]=u.querySelectorAll(`input`);d.value=t.name,f.value=t.number,d.addEventListener(`input`,()=>{t.name=d.value.toUpperCase().trim()||`NO NAME`,c()}),f.addEventListener(`input`,()=>{r({number:f.value.toUpperCase().trim()}),c()});let p=()=>{let e=o(t);u.querySelector(`.tick`).style.left=Math.min(100,Math.max(0,(e.t-.8)/1.4*100))+`%`,u.querySelector(`.wt b`).textContent=e.t.toFixed(2)+` t`,u.querySelector(`.wt span`).textContent=e.cls?{light:`Light`,middle:`Middle`,heavy:`Heavy`}[e.cls]+`weight`:`Too heavy for a weight class. It can still fight here.`,u.classList.toggle(`over`,!e.cls)},m=l(`<div class="tabs" role="tablist">${Object.entries(lx).map(([e,[t]])=>`<button role="tab" data-t="${e}">${t}</button>`).join(``)}<button role="tab" data-t="paint">Paint</button></div>`),h=l(`<div class="rail"></div>`),g=l(`<button class="main">Fight<kbd>Enter</kbd></button>`);g.addEventListener(`click`,a);let _=`body`,v=0,y=()=>h.querySelectorAll(`[data-v]`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.v===t[_]));function b(e,n){(lx[e]||e===`paint`)&&(_=e,m.querySelectorAll(`button`).forEach(t=>t.setAttribute(`aria-selected`,t.dataset.t===e)),m.querySelector(`[data-t=${e}]`).scrollIntoView?.({block:`nearest`,inline:`center`}),i(e),h.dataset.t=e,n||s(`ui_tick`),e===`paint`?h.replaceChildren(...function(){let e=l(`<div class="chips">${ux.map(([e,t])=>`<button style="--c:${e}" data-c="${e}" aria-label="${t}" title="${t}"></button>`).join(``)}<label title="Any colour"><input type="color" aria-label="Any colour"></label></div>`),n=e.querySelector(`input`),i=()=>{e.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.c===t.paint)),n.value=t.paint,e.querySelector(`label`).setAttribute(`aria-pressed`,!ux.some(([e])=>e===t.paint))};e.addEventListener(`click`,e=>{let t=e.target.dataset?.c;t&&(r({paint:t}),i(),c(),s(`ui_paint`))}),n.addEventListener(`input`,()=>{r({paint:n.value}),i(),c()}),i();let a=l(`<label class="wear"><span>New</span><input type="range" min="0" max="1" step="0.01" aria-label="How worn the paint is"><span>Worn</span></label>`),o=a.querySelector(`input`);o.value=t.wear,o.addEventListener(`input`,()=>r({wear:+o.value})),o.addEventListener(`change`,c);let u=l(`<div class="up"><label>Put your logo on the chest<input type="file" accept="image/png,image/jpeg,image/webp"></label><button hidden>Remove</button></div>`),d=u.querySelector(`button`),f=u.querySelector(`input`);return d.hidden=!t.src,f.addEventListener(`change`,async()=>{let e=f.files[0];if(!e)return;let n=await fx(URL.createObjectURL(e));if(!n)return;let i=Math.min(1,384/Math.max(n.width,n.height)),a=document.createElement(`canvas`);a.width=Math.round(n.width*i),a.height=Math.round(n.height*i),a.getContext(`2d`).drawImage(n,0,0,a.width,a.height),t.src=a.toDataURL(`image/webp`,.9),r({logo:a}),d.hidden=!1,c(),s(`ui_set`),f.value=``}),d.addEventListener(`click`,()=>{t.src=null,r({logo:null}),d.hidden=!0,c()}),[e,a,u]}()):(h.replaceChildren(...lx[e][1].map(([e,t,n])=>l(`<button class="part" data-v="${e}"><img src="./robots/pic/${e}.webp" alt="" draggable="false"><b>${t}</b><span>${n}</span></button>`))),y(),h.scrollLeft=0,h.querySelector(`[aria-pressed=true]`)?.scrollIntoView({block:`nearest`,inline:`center`})))}m.addEventListener(`click`,e=>e.target.dataset.t&&b(e.target.dataset.t)),h.addEventListener(`click`,async e=>{let r=e.target.closest(`.part`);if(!r||r.dataset.v===t[_])return;let i=_,a=t[i],o=++v;t[i]=r.dataset.v,y(),p(),h.classList.add(`wait`);let s=await n(i,a);o===v&&h.classList.remove(`wait`),s||(t[i]=a,y(),p()),c()});let x=l(`<div class="deck"></div>`);return x.append(m,h,g),e.replaceChildren(u,x),p(),b(`body`,!0),{open:b,keep:c,get tab(){return _},weight:p}}(Y(`#shop`),X,{swap:hE,focus:e=>{fE=uE[e]??0},paint(e){Q[0].paint(e)},done:()=>nk(),sound:e=>pw.play(e)});{let e=Y(`#c`),t=new rm,n=new U,r=null;e.addEventListener(`pointerdown`,e=>{$===`bench`&&!bw&&(r={x:e.clientX,y:fE,far:0})}),addEventListener(`pointermove`,e=>{if(!r)return;let t=e.clientX-r.x;r.far=Math.max(r.far,Math.abs(t)),r.far>5&&(fE=r.y+t*.008)}),addEventListener(`pointerup`,e=>{if(r&&r.far<=5&&!_w.on){n.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),t.setFromCamera(n,tw);let r=t.intersectObjects(Object.values(Q[0].meshes),!1)[0];r&&TO.open(r.object.userData.slot)}r=null})}var EO=!1,ek=-9,tk=!1,nk=()=>lk.on?ak():tk?gk():xO(),rk=()=>{tk=!1,lk.on&&lk.leave(),$===`cup`&&(hk.leave(),pk()),Cw=null,ik()};function ik(){(Tw[0]!==X||Tw[1]!==dw)&&(Tw=[X,dw],Q[0].build(X),Q[0].repair(),Q[1].build(dw),Q[1].repair())}function ak(){Cw=null,pT=mT=!1,ik(),yO(),dT(),Z.phase=`fight`,Z.f[1].x=3.6,EO=!1,yT(`meet`),gC.dataset.keys=`off`,gC.dataset.auto=`off`,lk.st.it?lk.changed():lk.draw()}var ok=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),sk=(e,t)=>{let[n,r]=[ok(e),ok(t)],i=(n[0]+r[0])/2;return Math.hypot((n[0]-r[0])*Math.sqrt(2+i/256),(n[1]-r[1])*2,(n[2]-r[2])*Math.sqrt(3-i/256))},ck=(e,t)=>e===X.name?(t?`The`:`the`)+` other `+e:e,lk=function(e){let t=null,n=``,r={},i=null,a=``,o=0,s=``,c=!1,l=0,u=``,d=!1,f=x7(`#meet`),p=f.querySelector(`h2`),m=f.querySelector(`.say p`),h=x7(`#link`),g=x7(`#copy`),_=x7(`#mgo`),v=x7(`#mfind`),y=x7(`#mbench`),b=x7(`#mback`),x=document.title,S=e=>{p.textContent=e.h,m.textContent=e.p||``,x7(`#linkrow`).hidden=!e.link;for(let[t,n]of[[_,e.go],[v,e.find],[y,e.bench],[b,e.back??`Back`]])t.hidden=!n,n&&(t.textContent=n);_.disabled=!!e.wait,_._f=e.f,v._f=e.f2,f.classList.toggle(`quiet`,!!e.quiet)},C=()=>e.look().name,w=()=>{if(e.mode()!==`meet`)return;let t=r.it,i=t&&e.nick(t.look.name,1),o=t?.tag===`person`,s=t&&o&&r.me?.ping+t.ping;if(n===`none`)return S({h:`That fight is gone.`,p:`A link works while your friend keeps the page open. Make one yourself, or fight the computer.`,go:`Make a link`,f:N,find:`Fight the computer`,f2:()=>{ee(),e.computer()}});if(n===`busy`)return S({h:`Two are in there already.`,p:`A link is for two people. Make your own for somebody else.`,go:`Make a link`,f:N});if(n===`full`)return S({h:`The hall is full.`,p:`Try again in a minute, or fight the computer.`,go:`Fight the computer`,f:()=>{ee(),e.computer()}});if(n===`moved`)return S({h:`This moved to another tab.`,p:`You opened the same fight again somewhere else. It goes on there.`,go:`Take it back here`,f:()=>location.reload()});if(n===`broken`)return S({h:`No line to a friend.`,p:`The helper that brings two pages together does not answer. Check the connection and try again.`,go:`Try again`,f:N});if(n===`door`)return S({h:`Fight a person.`,p:`Send a link to a friend, or fight whoever is here now.`,go:`Find somebody`,f:I,find:`Make a friend link`,f2:N});if(n===`opening`)return S({h:r.join?`Opening the fight.`:`Making your link.`,p:``});if(n===`lost`)return S({h:`The line is gone.`,p:`Trying to get it back.`});if(n===`find`&&!t){let e=r.line||{};return S({h:`Looking for somebody.`,p:e.next?`${e.next} is finishing a fight against a robot. You are next.`:e.here===1?`You are the only one here right now. In a few seconds a robot steps in, and the search goes on.`:`${e.here||1} people here, ${e.looking||1} looking. If nobody is free a robot steps in, and the search goes on.`})}if(t&&!t.here)return S({h:`${i} lost the line.`,p:`The seat stays free for 15 seconds.`});if(t){let n=s>=250?` The line between you is slow (${s} ms), so punches show late for both.`:``;return a!==`person`||r.kind===`find`?S({h:o?`${i} is here.`:`${i} steps in.`,p:o?`The fight starts by itself.${n}`:t.tag===`robot`?`Its owner is away. It fights alone, the way it was taught. The search goes on.`:`Nobody is free right now, so this is the computer. The search goes on.`}):S({h:r.guest&&!r.fights?`${i} wants a fight.`:`${i} is here.`,p:c?`Waiting for ${e.nick(t.look.name)} to press Fight.${n}`:t.ready?`${i} is ready.${n}`:`You fight as ${r.me.look.name}.${n}`,go:c?`Ready`:`Fight`,wait:c,f:()=>{e.hear(),T(!0)},bench:c?``:`Change your robot`,back:`Leave`})}S({h:`Send this to a friend.`,p:r.gone?`Your friend has left. The link still works.`:`They open it, you both press Fight. Keep this page open.`,link:1,bench:`Change your robot`})},T=n=>{c=n,t?.send({t:`ready`,on:n,look:e.look()}),w()};async function E(){let t=r.it;if(!t){s=``,e.mode()===`meet`&&e.scene(!1);return}let n=JSON.stringify(t.look)+t.tag;if(n===s)return;s=n;let i=++o;d=!1;try{await e.stand(t.look,t.tag)}catch{return}i===o&&(d=!0,e.mode()===`meet`&&e.scene(!0),D())}let D=()=>{!r.it||!d||c||r.kind===`friend`||document.hidden||i&&!i.over||r.fights&&!r.want||(r.want=!1,setTimeout(()=>{r.it&&!document.hidden&&T(!0)},r.it.tag===`person`?1600:900))};document.addEventListener(`visibilitychange`,()=>{document.hidden||(document.title=x,D())});let O=()=>{i&&!i.over&&(i=null,A(),n=`none`,e.sit(),w())},k={look:()=>e.look(),on:function(o){if(o instanceof ArrayBuffer)i&&(i.got(o),i.keep());else if(o.t===`room`)n=`room`,r.code=o.code,location.hash!==`#f=`+o.code&&history.replaceState(null,``,`#f=`+o.code),h.value=location.origin+location.pathname+`#f=`+o.code,w();else if(o.t===`pair`){let t=r.it,s=o.it&&(!t||t.look.name!==o.it.look.name||t.tag!==o.it.tag||o.fights<(r.fights||0));Object.assign(r,{me:o.me,it:o.it,kind:o.kind,score:o.score,fights:o.fights}),o.it&&(r.gone=!1,a=o.it.tag,n!==`find`&&(n=`room`)),s&&(c=!1,o.kind!==`friend`&&e.mode()===`end`&&e.sit(),e.tell(`ui_set`),document.hidden&&(document.title=o.it.look.name+` is here`,e.tell(`horn`))),!o.me.ready&&c&&(!i||i.over)&&(c=o.me.ready),E(),w(),e.ended()}else if(o.t===`start`){c=!1;let n=new x5({builds:o.builds,seat:o.seat,lag:o.lag,send:e=>t?.send(e)});i=n,i.tag=a,(async()=>{d&&JSON.stringify(r.it?.look)+a===s||(s=``,await E()),i===n&&e.begin(n,a,r.it?.look)})()}else if(o.t===`away`){if(i&&!i.over){let t=r.it?.look.name||`The other one`;e.note(o.who===0?o.on?`Your line is slow. The computer holds on for you`:`You have it back`:o.on?`${t} lost the line. The computer fights on for it`:`${t} is back`,3)}}else if(o.t===`left`)e.note(`${r.it?.look.name||`The other one`} left. The computer fights on for it`,4);else if(o.t===`gone`)r.gone=!0,r.it=null,c=!1,n===`find`&&(!i||i.over)&&(n=`find`),(!i||i.over)&&(E(),w()),e.ended();else if(o.t===`soon`)e.note(`${o.name} is here. You meet after this one`,4);else if(o.t===`line`)r.line=o,w();else if(o.t===`end`)i&&(i.end=o);else if([`none`,`busy`,`full`,`moved`].includes(o.t)){let t=o.t;if(t===`none`&&r.it&&i&&!i.over)return O();A(),n=t,e.mode()!==`meet`&&e.sit(),w()}else[`hall`,`stay`,`cup`].includes(o.t)&&re.hear?.(o)},lost:t=>{t>=9||r.it&&n!==`find`&&(i&&!i.over?e.note(`The line is gone. Trying to get it back`,2.5):t>0&&(n=`lost`,w()))}};function A(){t?.close(),t=null,j&&=null,r={},i=null,c=!1,s=``,o++,S7.removeItem(`pigiron.host`),location.hash.startsWith(`#f=`)&&history.replaceState(null,``,location.pathname+location.search)}let j=null,M=async()=>(u=await u7())?j||=(t?.close(),t=h7(u,k)):null;async function N(){let r=++l;A(),n=`opening`,e.mode()!==`meet`&&e.sit(),w(),await M()?t.send({t:`make`,look:e.look()}):await P(void 0,r)}async function P(e,r){for(let n=0;n<6;n++)try{let n=await y7({...k,code:e});if(r!==l)return n.close();t=n,S7.setItem(`pigiron.host`,n.code);return}catch(e){if(r!==l)return;if(e.type!==`unavailable-id`)break;await new Promise(e=>setTimeout(e,1500))}n=`broken`,w()}async function F(i){let a=++l,o=S7.getItem(`pigiron.host`)===i;if(A(),n=`opening`,r.join=!0,r.guest=!o,e.sit(),w(),await M())t.send({t:`join`,code:i,look:e.look()});else{if(o)return r.join=!1,P(i,a);try{let e=await b7(i,k);if(a!==l)return e.close();t=e}catch{a===l&&(n=`broken`,w())}}}async function I(){e.hear(),r={line:{here:0}},n=`find`,w(),await M()&&t.send({t:`find`,look:e.look()})}function ee(){l++,j?(t.send({t:`leave`}),re.keep?.()?(r={},i=null,c=!1,s=``,o++,location.hash&&history.replaceState(null,``,location.pathname+location.search)):A()):A(),n=``,document.title=x}let te=async()=>{let e=h.value;try{if(matchMedia(`(pointer:coarse)`).matches&&navigator.share){await navigator.share({title:`PIG IRON`,text:`${C()} wants a fight.`,url:e});return}await navigator.clipboard.writeText(e)}catch(e){if(e.name===`AbortError`)return;h.select(),document.execCommand(`copy`)}g.textContent=`Copied`,g.classList.add(`done`),setTimeout(()=>{g.textContent=`Copy link`,g.classList.remove(`done`)},1800)};g.addEventListener(`click`,()=>{e.hear(),te()}),h.addEventListener(`focus`,()=>h.select());for(let e of[_,v])e.addEventListener(`click`,()=>e._f?.());b.addEventListener(`click`,()=>{ee(),e.home()}),y.addEventListener(`click`,()=>e.bench()),addEventListener(`hashchange`,()=>{let e=ne();e&&e!==r.code&&F(e)});let ne=()=>(/^#f=([A-Za-z]{4,8})$/.exec(location.hash)||[])[1]?.toUpperCase(),re={codeIn:ne,open:F,leave:ee,toHall:M,seek:I,draw:w,get on(){return!!n},get st(){return r},get play(){return i},get way(){return n},get line(){return t},get hall(){return j},async enter(){e.hear(),e.sit(),n=`opening`,w(),await u7()?(n=`door`,w()):N()},changed(){t?.send({t:`look`,look:e.look()}),n||=`room`,w(),E()},again(){r.want=!0,T(!0)},isReady:()=>c,offers(){let t=r.it;return{it:t,n:t?e.nick(t.look.name,1):``,ready:c,theirs:!!t?.ready,score:r.score||[0,0],fights:r.fights,person:a===`person`,kind:r.kind}}};return re}({nick:ck,look:()=>E5(X),mode:()=>$,computer:xO,home:eE,sit:ak,bench:wO,hear:()=>{gO||vO(!0)},tell:e=>pw.play(e,{gain:.7}),note(e,t){$===`fight`&&(eD(``,e),hD=t)},async stand(e){let t=(e=>sk(e.paint,X.paint)>150?e:{...e,paint:[`#d8d0bb`,`#2d5f86`,`#d29a1e`,`#5b6b4a`].sort((e,t)=>sk(t,X.paint)-sk(e,X.paint))[0]})({...E5(e),logo:null});await rw.need(t),xT=-1,$===`end`?this.next=t:(ST(t),$===`meet`&&(yO(),eT[1]=new hb(Q[1].sk,1,{L:dw.left,R:dw.right})))},scene(e){if(EO=e,Q[1].root.visible=e,e){let e=l(cT(X),cT(dw));e.phase=`fight`,e.f[0]=Z.f[0],e.f[1].x=3.6,Z=e}},begin(e,t){this.next&&=(ST(this.next),null),ik(),pT=mT=!1,ww=t,yO(),dT(),Cw=e,Z=e.S,gT=fT=null,Sw.drop(),fO(),yT(`fight`),CE(),gC.dataset.keys=`on`,gC.dataset.auto=`off`,oT=0,document.activeElement?.blur()},ended(){$===`end`&&Cw&&dk()}}),uk=``;function dk(){if($!==`end`)return;let e=lk.offers(),t=(e,t,n,r)=>{let i=Y(e);i.hidden=!t,i.disabled=!!r,t&&(i.firstChild.textContent=t,i._go=n)};Y(`#tobench`).hidden=Y(`#tomine`).hidden=!1,t(`#alone`,``),e.it?(Y(`#end p`).textContent=`${uk} ${e.person?`${e.score[0]} to ${e.score[1]} between you. `:``}${e.ready?`Waiting for ${ck(dw.name)}.`:e.theirs&&e.person?`${e.n} wants another one.`:``}`,t(`#again`,e.ready?`Ready`:e.person?`Fight again`:`Fight it again`,()=>lk.again(),e.ready)):(Y(`#end p`).textContent=`${uk} ${ck(dw.name,1)} has left.`,t(`#again`,e.kind===`friend`?`Send the link again`:`Find somebody`,()=>{lk.st.code?ak():(ak(),lk.seek())})),t(`#next`,`Leave`,()=>{rk(),eE()})}var fk=null,pk=()=>{fk=null,delete gC.dataset.reel};async function mk(e){if(!e?.rec)return;let t=[{...X,...e.me,logo:null},{...e.it,logo:null}];try{await Promise.all(t.map(e=>rw.need(e)))}catch{return}rk(),yO(),Tw=t,Tw.kinds=[e.alone?`Alone`:`You`,{computer:`Computer`,self:`Learned from you`,person:`Another person`,robot:`Alone, owner away`}[e.kind]||``],t.forEach((e,t)=>{Q[t].build(e),Q[t].repair()}),dT();let n=v(e.rec),r=e.rec.me,i=()=>{let e=n.next();return!e.done&&(a.S=r?p5(e.value[0]):e.value[0],!0)},a={S:null,acc:0,end:0,advance(e,t){this.acc=Math.min(this.acc+e*t,.1);let n=[];for(;this.acc>=c;){if(this.acc-=c,!i()){if(this.end+=c,this.end>4)return lE(`mine`),[];break}n.push(...a.S.ev)}return n}};i(),Z=a.S,fk=a,yT(`cup`),CE(),gC.dataset.mode=`fight`,gC.dataset.keys=`off`,gC.dataset.auto=`off`,gC.dataset.reel=`on`}Y(`#reelx`).addEventListener(`click`,()=>lE(`mine`));var hk=function(e){let t=c9(`#cup`),n=t.querySelector(`h2`),r=t.querySelector(`.say p`),i=c9(`#cgo`),a=c9(`#ctwo`),o=c9(`#cback`),s=c9(`#tree`),c=c9(`#cfoot`),l=null,u=-1,d=0,f=-1,m=null,h=null,g=!1,_=!0,v=null,y=!1,b=0,x=!1,S=0,C=-1,w=null,T=()=>l9()-d,E=e=>T()>e.at+1.2+e.sec+2.4,D=e=>l.seats[e].look.name,O=()=>l.fights.filter(e=>T()>=e.at-.1&&e.r===k()),k=()=>{let e=0;for(let t of l.fights)T()>=t.at-.1&&(e=Math.max(e,t.r));return e},A=()=>{l=null,t.dataset.s=`door`;let o=e.look().name,s=!!e.brain();if(c9(`#hud`).style.visibility=`hidden`,v){let t=w,c=Math.max(0,v.at+v.next-performance.now())/1e3,l=`${Math.floor(c/60)}:${String(Math.floor(c%60)).padStart(2,`0`)}`;n.textContent=t?`${o} is in.`:`Eight robots. No hands.`,r.textContent=t?`Next cup in ${l}. It fights alone while you are away, here and against people who find nobody.`:s?`Next cup in ${l}. Leave ${o} here and it fights in every one, alone, the way you taught it.`:`Fight once, so it has something to copy. Then it can go in alone.`,i.textContent=t?`Take it home`:s?`Send ${o} in`:`Fight first`,i._f=t?()=>e.net().send({t:`stay`,on:!1}):s?j:e.fight,a.hidden=!1,a.textContent=`A cup right now`,a._f=F,P()}else n.textContent=`Eight robots. No hands.`,r.textContent=s?`${o} goes in alone and fights the way you taught it. The other seven are computer robots. Three wins and the cup is yours.`:`Your robot goes in alone and fights the way you taught it. It has not seen you fight yet, so do that once first.`,i.textContent=s?`Send ${o} in`:`Fight first`,i._f=s?F:e.fight,a.hidden=s,a.textContent=`Just watch one`,a._f=F,c.textContent=M()},j=()=>e.net().send({t:`stay`,on:!0,brain:e.brain().save(),look:e.look()}),M=()=>{let e;try{e=JSON.parse(localStorage.getItem(`pigiron.cups`)||`null`)}catch{}return e?`${e.n} ${e.n===1?`cup`:`cups`} so far, ${e.won} won.`:``},N=e=>{let t={n:0,won:0};try{t={...t,...JSON.parse(localStorage.getItem(`pigiron.cups`)||`{}`)}}catch{}t.n++,e&&t.won++;try{localStorage.setItem(`pigiron.cups`,JSON.stringify(t))}catch{}},P=()=>{let e=w?.news||[];c.textContent=e.length?`While you were away: `+e.slice(0,4).map(e=>e.cup?e.wins===3?`won a cup`:e.wins?`won ${e.wins} in a cup`:`out in the first round`:`${e.won?`beat`:`lost to`} ${e.vs}`).join(`, `)+`.`:w?`Nothing has happened yet.`:``};async function F(){if(!y){y=!0,i.disabled=!0,e.hear();try{let t=await e.heads(),n=e.brain(),r=1+Math.floor(Math.random()*1e6),i=n?[{look:e.look(),kind:`robot`,start:e=>{let t=new p(n.net.w,n.meta).start(e);return(e,n)=>t.think(e,n)}}]:[];for(let e=0;i.length<8;e++)i.push(s9(e,r+e,t));let a=T7(i,r),o=r9({id:`own`,seats:a,seed:r});_=!0,I(o,a.findIndex(e=>e.kind===`robot`),0)}finally{y=!1,i.disabled=!1}}}function I(e,n,r){l=e,u=n,d=l9()-r,f=-1,x=!1,C=-1,t.dataset.s=`run`,function(){s.innerHTML=``;for(let e=3;e>=0;e--)for(let t=0;t<8>>e;t++){let n=document.createElement(e<3?`button`:`b`);n.className=`n r`+e+(t&1?` odd`:``),n.style.gridColumn=`${(t<<e)+1}/span ${1<<e}`,n.style.gridRow=4-e,n._r=e,n._i=t,n.append(document.createElement(`span`)),e<3&&n.addEventListener(`click`,()=>{let n=l.fights.findIndex(n=>n.r===e&&l.fights.filter(t=>t.r===e).indexOf(n)===t>>1);O().includes(l.fights[n])&&(C=n,te(n))}),s.append(n)}}(),te()}let ee=()=>u<0||l.fights.some(e=>(e.a===u||e.b===u)&&e.winner!==u&&E(e));function te(t){let n=O(),r=n.find(e=>e.a===u||e.b===u),i=t??l.fights.indexOf(C>=0&&n.includes(l.fights[C])?l.fights[C]:r||n.find(e=>!E(e))||n.at(-1));if(i===f||i<0)return;f=i;let a=l.fights[i],o=++b;g=a.b===u,h=null,m=null,S=0,c9(`#hud`).style.visibility=`hidden`;let s=l.seats[g?a.b:a.a],c=l.seats[g?a.a:a.b];e.stage(s,c).then(()=>{if(o!==b||!l)return;m=i9(l,a),h=null;let t=Math.max(0,Math.floor((T()-a.at-1.2)*60));if(t>45){let e;for(let n=0;n<Math.min(t,a.sec*60-50)&&(e=m.next(),!e.done);n++)h=e.value}ne(),c9(`#hud`).style.visibility=``,e.scene(h,!0)}).catch(()=>{}),ae()}let ne=()=>{let e=m.next();return e.done?(m=null,!1):(h=e.value,!0)},re=(e,t)=>e===0?t:(()=>{let n=l.fights.filter(t=>t.r===e-1)[t];return n&&E(n)?n.winner:-1})(),ie=``;function ae(){if(!l)return;let o=[f,k(),...l.fights.map(E)].join();if(o!==ie||s._c!==l){ie=o,s._c=l;for(let e of s.children){let t=re(e._r,e._i),n=e._r<3?l.fights.filter(t=>t.r===e._r)[e._i>>1]:null,r=n&&E(n),i=n&&O().includes(n);e.firstChild.textContent=t<0?``:D(t),e.classList.toggle(`me`,t>=0&&t===u),e.classList.toggle(`out`,!!r&&t>=0&&n.winner!==t),e.classList.toggle(`won`,e._r===3&&t>=0),e.classList.toggle(`on`,!!n&&l.fights.indexOf(n)===f&&!r),e._r<3&&(e.disabled=!i,e.setAttribute(`aria-label`,t<0?`open`:D(t)+(r?n.winner===t?`, won`:`, out`:i?`, watch this fight`:``)))}s.dataset.round=k(),function(){let o=k(),s=l.fights[6],c=E(s),p=u>=0?D(u):``;if(c){let o=s.winner;n.textContent=o===u?`${p} wins the cup.`:`${D(o)} wins the cup.`;let c=l.fights.filter(e=>e.a===u||e.b===u),d=c.filter(e=>e.winner===u).length,f=c.find(e=>e.winner!==u);r.textContent=u<0?`Every robot in it was a computer.`:o===u?`Three fights, nobody at the buttons.`:`${p} won ${d} and lost to ${D(f.a===u?f.b:f.a)}. Fight it a few more rounds and it learns more.`,x||(x=!0,_&&u>=0&&N(o===u)),i.textContent=_?`Another cup`:`Back`,i._f=_?F:A,a.hidden=!1,a.textContent=_?`Fight`:`A cup right now`,a._f=_?e.fight:F,t.dataset.s=`over`;return}t.dataset.s=`run`,n.textContent=C7[o],O().filter(e=>!E(e)),r.textContent=ee()&&u>=0?`${p} is out. Watch the rest, or start over.`:!_&&u<0?w?`${e.look().name} is in the next one.`:`This one started without you.`:``;let m=_&&f>=0&&E(l.fights[f]);i.hidden=!m,m&&(i.textContent=o<2?`On to the ${C7[o+1].toLowerCase()}`:`Result`,i._f=()=>{let e=l.fights.find(e=>e.r===o+1);d-=Math.max(0,(e?e.at:l.ends+5)-T()),C=-1,te()}),a.hidden=!(_&&ee()&&u>=0),a.hidden||(a.textContent=`Another cup`,a._f=F),!_&&u<0&&!w&&e.brain()&&(a.hidden=!1,a.textContent=`Send ${e.look().name} in`,a._f=j)}()}}for(let e of[i,a])e.addEventListener(`click`,()=>e._f?.());o.addEventListener(`click`,()=>{L(),e.home()});function L(){l=null,b++,t.dataset.s=``,c9(`#hud`).style.visibility=``,e.net()&&e.net().send({t:`cup`,on:!1})}return{enter(n){t.dataset.s=`door`,i.hidden=!1,A(),n&&e.net()?.send({t:`cup`,on:!0})},leave:L,own1:F,get S(){return h&&(g?p5(h):h)},get cup(){return l},get f(){return l&&l.fights[f]},T,choose:te,mine:()=>u,hear(n){if(n.t===`hall`&&(w=n.stay),n.t===`stay`&&(w=n.me,ie=``,n.bad&&(c.textContent=`This robot could not be read. Let it learn once more.`)),n.t===`cup`&&(v={at:performance.now(),next:n.next,robots:n.robots},n.cups&&n.since<6e5)){let r=n.mine?Math.max(0,n.mine.findIndex(e=>e>=0)):0,i=n.cups[r];e.mode()===`cup`&&(l?x&&!_:t.dataset.s===`door`)&&n.since/1e3<i.ends&&n.mine&&(_=!1,I(i,n.mine[r],n.since/1e3))}e.mode()===`cup`&&!l&&A()},advance(e,t){if(!l)return v&&(this.dt=(this.dt||0)+e)>.5&&(this.dt=0,A()),[];let n=k();if(f>=0&&l.fights[f].r!==n&&(C=-1,te()),f>=0&&C<0&&E(l.fights[f])&&O().some(e=>!E(e))&&ee()&&T()>l.fights[f].at+1.2+l.fights[f].sec+5&&te(l.fights.indexOf(O().find(e=>!E(e)))),ae(),!h||!m)return S=0,[];let r=l.fights[f];if(T()<r.at+1.2)return[];S=Math.min(S+e*t,.1);let i=[];for(;S>=1/60&&(S-=1/60,ne());){let e=g?p5(h):h;i.push(...e.ev)}return i},get acc(){return S},set stay(e){w=e},get stay(){return w}}}({look:()=>E5(X),brain:()=>_T.brain,heads:()=>Promise.all(aw.map((e,t)=>lw(t))),mode:()=>$,hear:()=>{gO||vO(!0)},fight:()=>xO(),home:eE,net:()=>lk.hall,async stage(e,t){let n=[e,t].map(e=>({...e.look,logo:null}));await Promise.all(n.map(e=>rw.need(e))),$===`cup`&&(Tw=n,Tw.kinds=[e,t].map(e=>e.kind===`computer`?`Computer`:`On its own`),n[0].name===X.name&&e.kind===`robot`&&(n[0].logo=X.logo),n.forEach((e,t)=>{Q[t].build(e),Q[t].repair()}),yO(),dT())},scene(e){e&&(Z=e),Z.f.forEach((e,t)=>{for(let n in e.hp)if((e.off[n]||e.hp[n]<e.max[n]*.97)&&mD(t,n),e.off[n])for(let e of n.startsWith(`arm`)?[`farm`+uT(t,n[3])+`_plate`]:[n+`_plate`]){let n=Q[t].shed(e);n?.parent?.remove(n)}}),CE(),hw.snap(),TE=-1,Q.forEach(e=>{e.root.visible=!0})}});function gk(){rk(),tk=!0,yO(),wT(),yT(`cup`),Tw.kinds=[``,``],gC.dataset.auto=`off`,hk.enter(),lk.hall||lk.toHall().then(e=>{e&&$===`cup`&&hk.enter(!0)})}lk.keep=()=>tk,lk.hear=e=>{hk.hear(e)};for(let e of document.querySelectorAll(`.page`))e.addEventListener(`scroll`,()=>{document.body.dataset.scrolled=e.scrollTop>40?`on`:`off`},{passive:!0});var _k=e=>{let t=e===`hall`?``:`#`+e;if(location.hash!==t&&!rE&&history.pushState(null,``,t||location.pathname+location.search),aE[e])return lE(e);gC.dataset.mode!==`home`&&(rk(),yO(),eE()),xw.goTo(e)};sE=function(e){let t=yS(`#minepage`),n=[...document.querySelectorAll(`#pins span`)],r=!1,i=[`at`,-1],a=`all`,s=null,c=null,l=``,u=0,d=null,f=e=>{let t=5381;for(let n=0;n<e.length;n+=7)t=(t*33^e.charCodeAt(n))>>>0;return t.toString(36)+e.length.toString(36)},p=()=>{let t=e.look;return[t.body,t.head,t.left,t.right,t.core].join()};async function m(){let n=e.mind.old.map(e=>({t:e,k:f(e)+p()})).filter(e=>!TS[e.k]).at(-1);if(!n||l||!r||e.mind.st.busy)return;l=n.k,u=0;let i=await e.heads().catch(()=>null);if(!i){l=``;return}c||=new Worker(new URL(new URL(`strong.worker-uNOqi0sM.js`,import.meta.url).href,``+import.meta.url),{type:`module`});let{name:a,body:o,head:s,left:d,right:h,core:g}=e.look;c.onmessage=({data:e})=>{if(e.id===l){if(e.part){u=e.part;let n=yS(`#mbar`,t);n&&(n.style.transform=`scaleX(${u})`)}else{if(e.out){TS[e.id]=e.out;let t=Object.keys(TS);for(;t.length>40;)delete TS[t.shift()];try{localStorage.setItem(bS,JSON.stringify(TS))}catch{}}l=``,_(),e.out&&m()}}},c.postMessage({id:l,text:n.t,build:{body:o,head:s,left:d,right:h,core:g},ladder:p8,foes:i})}let h=e=>{let[t,n,r]=c5[e.k],i=e=>Math.min(100,e/n*100);return`<div class="hab"><em>${t}</em><i><s class="y" style="left:${i(e.you)}%"></s><s class="r" style="left:${i(e.it)}%"></s><s class="a" style="left:${i(e.avg)}%"></s></i><b>${Math.round(e.you)}${r}</b><b class="l2">${Math.round(e.it)}${r}</b></div>`};function g(t){let n=e.mind.st,r=e.look.name;return t.ex?[`Fight once`,e.fight,`Everything here is an example, from a practice player. One fight and the page is about ${xS(r)}.`]:n.busy?[``,null,n.busy===`copy`?`It is going over your last fight.`:`It is sparring: ${n.n} fights, ${n.n?Math.round(n.won/n.n*100):0}% won.`]:n.age<0?[`Fight once`,e.fight,`It has nothing to copy yet.`]:t.log.some(e=>e.kind===`self`)?n.fights<3?[`Fight again`,e.fight,`${3-n.fights} more ${n.fights===2?`fight`:`fights`} and it knows you well.`]:[`Send it into a cup`,e.cup,`Eight robots, three rounds, nobody at the buttons.`]:[`Fight it yourself`,e.twin,`You have never met ${xS(r)}. Same habits, other paint.`]}function _(){if(!r)return;let c=s=function(){let t=hS(),n=e.mind.st;if(!t.length&&d)return{ex:!0,name:`Example robot`,log:d.log,habits:d.habits,ages:d.ages,fights:6};let r=e.mind.old.map(t=>{let n=0;try{n=e.mind.ageOf(t)}catch{}return{age:n,...TS[f(t)+p()]||{won:-1,of:60}}});return{log:t,habits:n.habits,ages:r,fights:n.fights,name:e.look.name}}(),m=c.log,_=m.filter(e=>e.win>0).length,y=m.filter(e=>e.win<0).length,b=m.reduce((e,t)=>e+t.a,0),x=m.reduce((e,t)=>e+t.b,0),S=o(e.look),C=c.ages.filter(e=>e.won>=0).at(-1),[w,T,E]=g(c),D=c.habits&&l5(c.habits),O=t.scrollTop,k=m.map((e,t)=>({...e,i:t}));a!==`all`&&(k=k.filter(e=>e.kind===a)),k.sort((e,t)=>vS[i[0]](e,t)*i[1]||e.i-t.i);let A=[...new Set(m.map(e=>e.kind))],j=(e,t,n=``)=>`<th class="${n}" aria-sort="${i[0]===e?i[1]<0?`descending`:`ascending`:`none`}"><button data-sort="${e}">${t}</button></th>`;t.querySelector(`.in`).innerHTML=`<div class="hd"><div><h2>${xS(c.name)}</h2><p>${c.ex?`Not ${xS(e.look.name)} yet`:`${S.t.toFixed(2)} tonnes, ${S.cls?S.cls+`weight`:`over the limit`}`}${c.ex?``:c.fights?`. Learned from ${c.fights} ${c.fights===1?`fight`:`fights`}`:``}</p></div><div class="nx">${w?`<button class="main" data-do="next">${w}</button>`:``}<p>${E}</p></div></div>
    <dl class="nums"><div><dt>Won</dt><dd>${_}</dd></div><div><dt>Lost</dt><dd>${y}</dd></div><div><dt>Landed for each one taken</dt><dd>${x?(b/x).toFixed(1):`—`}</dd></div><div><dt>Beats the computer robots</dt><dd>${C?Math.round(C.won/C.of*100)+`%`:`—`}</dd></div></dl>
    <section><h3>Strength, age by age</h3>${l?`<p class="mb"><i id="mbar" style="transform:scaleX(${u})"></i>Measuring one more age</p>`:``}${function(e){let t=e.filter(e=>e.won>=0).slice(innerWidth<760?-6:-12);if(!t.length)return`<p class="none">${e.length?`Measuring it against the six computer robots.`:`Fight once and it gets its first number here.`}</p>`;let n=innerWidth<760?380:640,r=e=>t.length<2?n/2:34+e*(n-68)/(t.length-1),i=e=>168-e*136,a=t.map((e,t)=>[r(t),i(e.won/e.of)]),o=t.at(-1);return`<svg viewBox="0 0 ${n} 200" role="img" aria-label="${t.map(e=>`age ${e.age}: beats them ${Math.round(e.won/e.of*100)}%`).join(`, `)}"><path class="g" d="M0 ${i(0)}H${n}M0 ${i(.5)}H${n}M0 ${i(1)}H${n}"/><text class="ax" x="0" y="${i(1)-6}">100%</text><text class="ax" x="0" y="${i(.5)-6}">50%</text>${a.length>1?`<path class="ar" d="M${a.map(e=>e.join(` `)).join(`L`)}L${a.at(-1)[0]} ${i(0)}L${a[0][0]} ${i(0)}Z"/><path class="ln2" d="M${a.map(e=>e.join(` `)).join(`L`)}"/>`:``}${a.map((e,n)=>`<g class="pt${n===a.length-1?` on`:``}"><circle cx="${e[0]}" cy="${e[1]}" r="${n===a.length-1?7:4.5}"/><text x="${e[0]}" y="${e[1]-14}">${Math.round(t[n].won/t[n].of*100)}%</text><text class="ax m" x="${e[0]}" y="192">${t[n].age?`age `+t[n].age:`first copy`}</text></g>`).join(``)}</svg><div class="by">${p8.map((e,t)=>`<p><span>${e.name}</span><i><u style="transform:scaleX(${o.by[t]/10})"></u></i><b>${o.by[t]} of 10</b></p>`).join(``)}</div>`}(c.ages)}</section>
    <section><h3>What it took over from ${c.ex?`the player`:`you`}</h3>${D?`<p class="kk"><span class="y">${c.ex?`Player`:`You`}</span><span class="r">${xS(c.name)}</span><span class="a">Average robot</span></p>${D.map(h).join(``)}`:`<p class="none">${c.fights?`Comes with its next fight.`:`Nothing yet.`}</p>`}</section>
    <section><div class="sh"><h3>Fights</h3>${A.length>1?`<p class="fl">${[`all`,...A].map(e=>`<button data-only="${e}" aria-pressed="${a===e}">${e===`all`?`All`:CS[e]}</button>`).join(``)}</p>`:``}</div>
    ${m.length?`<table><thead><tr>${j(`win`,`Result`)}${j(`vs`,`Against`)}${j(`how`,`How`,`w`)}${j(`sec`,`Time`,`num`)}${j(`hits`,`Landed, taken`,`num w`)}${c.ex?``:j(`at`,`When`,`num w`)}<th></th></tr></thead><tbody>${k.map(e=>`<tr><td class="${e.win>0?`won`:e.win?`lost`:``}">${e.win>0?`Won`:e.win?`Lost`:`Even`}</td><td><b>${xS(e.vs)}</b> <small>${CS[e.kind]||``}${e.alone?`, alone`:``}</small></td><td class="w">${SS[e.how]||``}</td><td class="num">${e.sec} s</td><td class="num w">${e.a}, ${e.b}</td>${c.ex?``:`<td class="num w">${wS(e.at)}</td>`}<td class="num">${e.rec?`<button class="ln" data-watch="${e.i}">Watch</button>`:``}</td></tr>`).join(``)}</tbody></table>`:``}</section>
    <section><h3>Prize cups</h3><ol class="todo">${[[c.ex?0:Math.min(3,c.fights),3,`Teach it`,c.ex||!c.fights?`Three fights, so there is something to send in.`:c.fights>=3?`Done.`:`${c.fights} of 3 fights.`],[0,1,`Sign in with your wallet`,`One signed message, no payment. Opens with the coin.`],[0,1,`Leave it in the hall`,`From then on it is in every cup by itself, against robots about as strong.`],[0,1,`In a prize cup`,J.rounds?`Open, every ten minutes.`:`Not open yet. Entering will be free.`]].map(([e,t,n,r])=>`<li class="${e>=t?`ok`:``}"><b>${n}</b><span>${r}</span></li>`).join(``)}</ol><p class="fine"><a href="#money" data-go="money">How cups and prizes work</a></p></section>`,t.scrollTop=O;let M=m.reduce((e,t)=>{for(let n in t.on)e[n]=(e[n]||0)+t.on[n];return e},{}),N=Object.values(M).reduce((e,t)=>e+t,0);v=N?[`head`,`chest`,`armL`,`armR`].map(e=>Math.round((M[e]||0)/N*100)):null,n.forEach((e,t)=>{e.innerHTML=v?`${t?``:`<small>${s.ex?`Example: where`:`Where`} it gets hit</small>`}<b>${v[t]}%</b> ${[`head`,`chest`,`arm`,`arm`][t]}`:``})}let v=null;return t.addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(!r)return;let{sort:o,only:c,watch:l,do:u}=r.dataset;o?(i=[o,i[0]===o?-i[1]:-1],_(),yS(`[data-sort=${o}]`,t).focus({preventScroll:!0})):c?(a=c,_()):l?e.watch(s.log[+l]):u&&g(s)[1]?.()}),rS(()=>{r&&_()}),{async enter(){r=!0,t.scrollTop=0,_(),!hS().length&&!d&&(d=await uS(),_()),m()},leave(){r=!1},tell(){if(!r)return;let n=e.mind.st;n.busy===`spar`&&yS(`.nx p`,t)?yS(`.nx p`,t).textContent=g(s)[2]:_(),n.busy||m()},place(e){if(!r||!v)return;let t=parseFloat(getComputedStyle(n[0].parentNode).zoom)||1;n.forEach((n,r)=>{let[i,a]=e(r);n.style.transform=`translate(${(i/t).toFixed(1)}px,${(a/t).toFixed(1)}px) translate(${r===2?`-100%`:r===3?`0`:`-50%`},-50%)`})},get open(){return r}}}({look:X,mind:_T,heads:()=>Promise.all(p8.map((e,t)=>fetch(`./foes/${t}.txt`).then(e=>e.ok?e.text():Promise.reject()))),fight:()=>xO(),twin:()=>CO(),cup:()=>gk(),watch:mk}),cE=function(){let e=ES(`#moneypage`),t=e.querySelector(`.in`),n=!1,r=()=>{let e=innerWidth<760,t=e?380:900,n=Math.log(8e3),r=Math.log(12e6),i=e=>6+(Math.log(e)-n)/(r-n)*(t-12),a=e=>196-e*100*165,o=`M${i(8e3)} ${a(m9(8e3,J.sol))}`,s=8e3;for(let[e,t]of f9){let n=Math.min(12e6,e*J.sol);if(!(n<=s)&&(o+=`V${a(t/100)}H${i(n)}`,s=n,n>=12e6))break}let c=J.live&&J.cap?Math.min(12e6,Math.max(8e3,J.cap)):0;return`<svg viewBox="0 0 ${t} 230" role="img" aria-label="The creator fee by market cap: 0.30% under about ${g9(420*J.sol)}, 0.95% above it, then slowly down to 0.05%"><path class="ar" d="${o}V196H${i(8e3)}Z"/><path class="ln2" d="${o}"/><path class="g" d="M0 196H${t}"/>${[[1e4,`$10K`],[1e5,`$100K`],[1e6,`$1M`],[1e7,`$10M`]].map(([e,t])=>`<text class="ax m" x="${i(e)}" y="216">${t}</text>`).join(``)}<text x="${i(e?15e3:13500)}" y="${a(.003)-10}">0.30%</text><text x="${i(46e3)}" y="${a(.0095)-10}">0.95%</text><text x="${i(e?36e5:26e5)}" y="${a(.005)-14}">0.50%</text><text x="${i(e?82e5:84e5)}" y="${a(5e-4)-(e?30:10)}">0.05%</text>${c?`<path class="nw" d="M${i(c)} 196V${a(m9(c,J.sol))}"/><circle cx="${i(c)}" cy="${a(m9(c,J.sol))}" r="7"/>`:``}</svg>`},i=[[1e3,15e3],[1e4,2e4],[5e4,6e4],[4e5,12e4],[2e6,2e6]],a=()=>{if(!n)return;let a=e.scrollTop;t.innerHTML=`<div class="hd"><div><h2>From a trade to a prize</h2><p>This is the plan. <b>${J.rounds?`Prize cups are open.`:`${J.live?`Prize cups are not open yet.`:`There is no coin yet, and nobody has been paid.`}`}</b></p></div></div>
  <ol class="flow"><li><b>Somebody trades</b>pump.fun gives the coin’s creator a small part of every trade.</li><li><b>We claim it</b>Only fees we really claimed are paid out. Coins of the team are never sold for prizes.</li><li><b>It moves to the payout wallet</b>A separate wallet that never holds the coin. ${J.payout?`Its address is below.`:`Its address will stand below before the first payment.`}</li><li><b>Eight fight</b>Every ten minutes, about equally strong. Three wins and you share the pot.</li></ol>
  <section><h3>What pump.fun pays its creator, by market cap</h3>${r()}<p class="fine">Highest just after the coin leaves the curve. <a href="https://pump.fun/docs/fees" target="_blank" rel="noopener">pump.fun’s fee page</a>, read 31 December 2026, with SOL at $${J.sol.toFixed(0)}.</p></section>
  <div class="half"><section><h3>One hour, 40 robots</h3><table><thead><tr><th>Traded</th><th class="num">Market cap</th><th class="num">Fees</th><th class="num">One cup</th><th class="num">A winner</th></tr></thead><tbody>${i.map(([e,t])=>{let n=h9(e,t,40,J.sol);return`<tr><td>${g9(e)}</td><td class="num">${g9(t)}</td><td class="num">${g9(n.fees)}</td><td class="num">${g9(n.round)}</td><td class="num"><b>${g9(n.purse)}</b></td></tr>`}).join(``)}</tbody></table><p class="fine">Six cups an hour, five winners in each${J.split===`free`?``:`. The last column is the average, bags decide the rest`}. Network costs come off first. When trading stops, prizes stop.</p></section>
  <section><h3>A prize cup</h3><ol class="todo plain2"><li><b>Free to enter</b><span>With or without coins. You sign in with a message, which moves nothing.</span></li><li><b>One wallet, one robot</b><span>Leave it in the hall and it is in every cup by itself.</span></li><li><b>${S9[J.split].rule[0]}</b><span>${S9[J.split].rule[1]}</span></li>${J.split===`free`?``:`<li><b>When we look at bags</b><span>Twice: when the cup starts and when it is over. The smaller one counts. Bought coins count at once, coins sent from another wallet after two cups.</span></li>`}<li><b>House robots fill empty places</b><span>They are marked and never win money. When one wins its eight, that part of the pot waits for the next cup.</span></li><li><b>Nobody wins</b><span>Then the pot waits too.</span></li><li><b>Very small parts</b><span>Under 0.002 SOL isn’t sent and stays in the pot.</span></li></ol></section></div>
  <div class="half"><section><h3>Not for sale</h3><p class="bigp">A place in a cup. Repairs. Training. A stronger robot. No coin buys a win.</p></section><section><h3>Still open</h3><p class="bigp">Cups run without prizes until the prizes are opened. How the pot is shared can still change before that, and prizes may stay shut in some countries.</p></section></div>
  <section><h3>Wallets</h3><dl class="ca"><div><dt>Payout wallet</dt><dd><code>${J.payout||`Not made yet. It shows here before the first payment`}</code>${J.payout?`<a class="ln" target="_blank" rel="noopener" href="https://solscan.io/account/${J.payout}">Solscan</a>`:``}</dd></div><div><dt>Creator wallet</dt><dd><code>${J.dev||`Shows here with the coin`}</code>${J.dev?`<a class="ln" target="_blank" rel="noopener" href="https://solscan.io/account/${J.dev}">Solscan</a>`:``}</dd></div></dl></section>`,e.scrollTop=a};return rS(a),{enter(){n=!0,e.scrollTop=0,a()},leave(){n=!1}}}(),addEventListener(`popstate`,()=>{let e=location.hash.slice(1);if(!/^f=/.test(e)){rE=!0;try{_k(/^(build|teach|out|fees|coin|mine|money)$/.test(e)?e:`hall`)}finally{rE=!1}}}),Y(`#mine`).addEventListener(`click`,()=>_k(`mine`)),Y(`#tomine`).addEventListener(`click`,()=>_k(`mine`));for(let e of document.querySelectorAll(`[data-home]`))e.addEventListener(`click`,()=>_k(`hall`));xw=function(e){let t=cS(`#story`),n=lS(`[data-act]`,t),r=cS(`#nav`),i=`hall`,a=!1,s=()=>{if(a)return;let e=t.scrollTop+t.clientHeight*.5,r=n[0];for(let t of n)t.offsetTop<=e&&(r=t);c(r.dataset.act)},c=n=>{document.body.dataset.scrolled=t.scrollTop>40?`on`:`off`,n!==i&&(i=n,document.body.dataset.act=n,lS(`a`,r).forEach(e=>e.toggleAttribute(`aria-current`,e.hash===`#`+n)),e.act(n))};t.addEventListener(`scroll`,s,{passive:!0}),addEventListener(`resize`,s);let l=(e,r)=>{let i=n.find(t=>t.dataset.act===e)||n[0];t.scrollTo({top:i.offsetTop,behavior:r||matchMedia(`(prefers-reduced-motion:reduce)`).matches?`instant`:`smooth`})};document.addEventListener(`click`,t=>{let n=t.target.closest(`a[data-go]`);n&&(t.preventDefault(),e.open(n.dataset.go))});let u=cS(`#pick`),f=cS(`#partsay`),p=[`body`,`left`,`right`,`head`,`core`],m=`body`,h=!1,g=()=>{u.innerHTML=p.map(t=>`<div class="slot${t===m?` on`:``}" data-s="${t}"><em>${lx[t][0]}</em><p>${lx[t][1].map(([n,r])=>`<button data-v="${n}" aria-pressed="${e.look[t]===n}">${r}</button>`).join(``)}</p></div>`).join(``);let t=o(e.look),[,n,r]=lx[m][1].find(([t])=>t===e.look[m]);f.innerHTML=`<b>${n}.</b> ${r} <span>${t.t.toFixed(2)} tonnes, ${t.cls?t.cls+`weight`:`over the limit`}</span>`};u.addEventListener(`click`,async e=>{let t=e.target.closest(`button`);t&&(innerWidth<761&&l(`build`),v(t.closest(`.slot`).dataset.s,t.dataset.v))});let _=null;async function v(t,n){if(h){_=[t,n];return}let r=e.look[t];if(m=t,n===r)g(),e.focus(t);else if(h=!0,e.look[t]=n,g(),cS(`[data-s=${t}] [data-v=${n}]`,u)?.focus({preventScroll:!0}),u.classList.add(`wait`),await e.swap(t,n)||(e.look[t]=r),u.classList.remove(`wait`),h=!1,g(),_){let e=_;_=null,v(...e)}}let y=cS(`#lanes`),b=cS(`#tnote`),x=cS(`#trow`),S=``;async function C(){let t=e.mind.st,n=e.last();if(n&&e.mind.brain){let r=t.age+`:`+t.fights;if(r===S)return;S=r;let i=oS(n,e.mind.brain),a=sS(i);dS(y,i,[`You`,e.name()],{at:a}),E(i,a),b.textContent=`Your last fight. Below, what ${e.name()} presses in the same moments.`,t.habits&&O(l5(t.habits),e.name());return}if(S)return;let r=await uS();r&&!S&&(dS(y,r.tape,[`A player`,`The robot`],{at:0}),E(r.tape),b.textContent=`Example: a practice player’s fight. After your first one, this is you.`,O(l5(r.habits),`Robot`))}let w=null,T,E=(e,t=0)=>{w={at:t,it:e.it},T=document.createElement(`u`),y.append(T)},D=e=>{if(!w||document.hidden)return 0;let t=e%13.5,n=t+w.at;T&&T.style.setProperty(`--at`,Math.min(1,t/12));let r=0;if(t<12)for(let[e,t,i,a]of w.it)n>=t&&n<t+Math.max(i,.06)&&(r|={light:d.light,heavy:d.heavy,cover:d.cover,slip:d.slip}[e]|(a?d.low:0));return r},O=(e,t)=>{x.innerHTML=e.slice(0,3).map(e=>{let[t,,n]=c5[e.k];return`<div><em>${t}</em><b>${Math.round(e.you)}${n}</b><b class="l2">${Math.round(e.it)}${n}</b></div>`}).join(``)},k={vol:cS(`#s-vol`),cap:cS(`#s-cap`),bots:cS(`#s-bots`)},A={vol:cS(`#o-vol`),cap:cS(`#o-cap`),bots:cS(`#o-bots`)},j=cS(`#castlabels`),M=!1,N=(e,t,n)=>t*(n/t)**(e.value/1e3),P=(e,t,n,r)=>{e.value=Math.round(Math.log(Math.min(n,Math.max(t,r))/t)/Math.log(n/t)*1e3)},F=e=>{let t=10**(Math.floor(Math.log10(e))-1);return Math.round(e/t)*t},I,ee=()=>{let t=M||!J.live?F(N(k.vol,1e3,2e6)):J.hour,n=M||!J.live?F(N(k.cap,5e3,1e7)):J.cap||5e3,r=k.bots.value*8;!M&&J.live&&(P(k.vol,1e3,2e6,t),P(k.cap,5e3,1e7,n)),I=h9(t,n,r,J.sol),A.vol.textContent=g9(t),A.cap.textContent=g9(n),A.bots.textContent=r,cS(`#f-rate`).textContent=(I.rate*100).toFixed(I.rate<.003?3:2).replace(/(\.\d\d)0$/,`$1`)+`%`,cS(`#f-fees`).textContent=g9(I.fees),cS(`#f-pot`).textContent=g9(I.round),cS(`#f-win`).textContent=I.groups===1?`One winner,`:`${I.groups} winners,`,cS(`#f-purse`).textContent=g9(I.purse),cS(`#f-avg`).textContent=I.groups===1?``:J.split===`free`?` each`:` each on average`;let i=(e,t)=>e<=0?.04:Math.min(1,Math.max(.08,.14+.86*(Math.log10(e*100+1)/Math.log10(t*100+1))));e.cast.set(i(I.purse,60),J.split===`free`?0:i(I.open,60),0),cS(`#f-now`).textContent=J.live?M?`Your numbers.`:`Right now, from the real trading of the last hour.`:`Move the sliders. These are sums, not promises.`,cS(`#f-real`).hidden=!(J.live&&M)};for(let e in k)k[e].addEventListener(`input`,()=>{J.live&&!M&&(P(k.vol,1e3,2e6,J.hour),P(k.cap,5e3,1e7,J.cap)),M=!0,ee()});cS(`#f-real`).addEventListener(`click`,()=>{M=!1,ee()}),P(k.vol,1e3,2e6,5e4),P(k.cap,5e3,1e7,6e4),k.bots.value=5;let te=lS(`span`,j);return rS(e=>{lS(`.tkr`).forEach(t=>{t.textContent=`$`+e.ticker}),document.body.dataset.live=e.live?`on`:`off`;let t=cS(`#ca`);t.textContent=e.live?e.ca:`Shows here the second the coin is out`,cS(`#cacopy`).hidden=cS(`#cascan`).hidden=cS(`#cabuy`).hidden=!e.live,e.live&&(cS(`#cascan`).href=`https://solscan.io/token/`+e.ca,cS(`#cabuy`).href=`https://pump.fun/coin/`+e.ca);let n=cS(`#topcoin`);n.innerHTML=e.live?`<b>$${e.ticker}</b>${e.cap?` ${g9(e.cap)}`:``}${e.move===null?``:` <i class="${e.move<0?`dn`:`up`}">${e.move>0?`+`:``}${(+e.move).toFixed(1)}%</i>`}`:`<b>$${e.ticker}</b> launching on pump.fun`,n.classList.toggle(`on`,e.live),cS(`#herocoin a`).innerHTML=n.innerHTML,cS(`#soon`).textContent=e.live?`Still coming`:`Comes with the coin`;for(let t of lS(`.xlink`))t.hidden=!e.x,e.x&&(t.href=e.x);cS(`#pay`).textContent=e.payout||`Set up before the first payment, and shown here`,cS(`#payscan`).hidden=!e.payout,e.payout&&(cS(`#payscan`).href=`https://solscan.io/account/`+e.payout);for(let t of lS(`.roundstate`))t.textContent=e.rounds?`Prize cups are open.`:`Prize cups are not open yet.`;let r=S9[e.split];cS(`#split`).innerHTML=r.bars.map(([e,t])=>`<p style="--p:${e}%"><b>${e}%</b>${t}</p>`).join(``),cS(`#split`).style.setProperty(`--w`,r.bars.map(([e])=>e+`fr`).join(` `)),cS(`#coinhead`).textContent=r.head,cS(`#coinlead`).textContent=r.lead(`$`+e.ticker),cS(`#buys`).innerHTML=r.four.map(([e,t])=>`<p><b>${e}</b>${t}</p>`).join(``),ee()}),fS(cS(`#cacopy`),()=>J.ca),fS(cS(`#herocoin button`),()=>J.ca),g(),ee(),{keys:D,see:s,goTo:l,place:function(t){if(i!==`fees`&&i!==`money`)return;let n=innerWidth,r=innerHeight,a=parseFloat(getComputedStyle(j).zoom)||1;[[e.cast.who,`<b>${g9(I.purse)}</b> ${J.split===`free`?`a winner`:`a winner, on average`}`,e.cast.time>1.6],[8,`<b>${g9(I.open)}</b> for winners without coins`,J.split!==`free`]].forEach(([i,o,s],c)=>{let l=e.cast.at(i,t),u=te[c];u._t!==o&&(u.innerHTML=u._t=o),u.style.transform=`translate(${(Math.max(n<760?100:0,Math.min(n-124,(l.x+1)/2*n))/a).toFixed(1)}px,${((1-l.y)/2*r/a).toFixed(1)}px) translate(-50%,-50%)`,u.classList.toggle(`on`,s&&(n>760||(1-l.y)/2<.36))})},fees:ee,get act(){return i},enter(t){g(),C(),a=!1,t&&l(t,!0),s(),document.body.dataset.act=i,e.act(i,!0)},off(e=``){a=!0,i=``,lS(`a`,r).forEach(t=>t.toggleAttribute(`aria-current`,t.hash===e))},teach:C,drawPick:g,get P(){return I},rate:m9}}({act:oE,look:X,mind:_T,cast:vw,swap:async e=>{let t=await hE(e);return t&&TO.keep(),t},focus:e=>{fE=uE[e]??0},name:()=>X.name,last:()=>_T.recs().at(-1),open:_k}),Y(`#tobench2`).addEventListener(`click`,wO),Y(`.ways`).addEventListener(`click`,e=>{let t=e.target.closest(`button`)?.dataset.way;t===`friend`&&Y(`#friend`).click(),t===`cup`&&gk(),t===`self`&&(_T.st.age>=0?CO():xO())}),mO(),CE(),eE(),u7().then(e=>{e&&(Y(`#friend`).firstChild.textContent=`Fight people`)}),SC.style.width=`96%`,lk.codeIn()?lk.open(lk.codeIn()):/^#(build|teach|out|fees|coin|mine|money)$/.test(location.hash)&&_k(location.hash.slice(1)),EC.compileAsync&&await EC.compileAsync(ew,tw).catch(()=>{}),iO(c,0),fw.render(ew,tw,c,0,nw.floor);var vk=[[`head`,0,.28],[`chest`,0,.3],[`farmL`,.12,-.1],[`farmR`,-.12,-.1]],yk=e=>{let[t,n,r]=vk[e];Q[0].j[t].getWorldPosition(aD),aD.y+=r,aD.project(tw);let i=e>1?(Q[0].j.farmL.getWorldPosition(oD).project(tw).x<Q[0].j.farmR.getWorldPosition(oD).project(tw).x?1:-1)*(e===2?-1:1):0;return[(aD.x+1)/2*innerWidth+i*34,(1-aD.y)/2*innerHeight]},bk=performance.now(),xk=null,Sk=0,Ck=0,wk=0;function Tk(e){requestAnimationFrame(Tk);let t=e-bk;bk=e,document.hidden||wk||(aO(Math.min(.05,t/1e3),void 0,t/1e3),xw?.place(tw),bw===`mine`&&sE.place(yk),fw.render(ew,tw,t/1e3,iT,nw.floor),Sw.frame(e),++Ck>60&&t<200&&(Sk=Sk*.97+t*.03,Ck>180&&Sk>21&&pO>.55&&(pO*=.85,mO(),Ck=60,Sk=16)))}vC&&(wk=+!!vC,window.pig={robot(e){let t=Tr(7+Math.floor(Math.random()*999),e),n=-1,r=0;xk=e=>((e.n??e.t)!==n&&(n=e.n??e.t,r=g(e,0,t)),r)},S:()=>Z,calm:e=>{cO=e},blow(e){cO=!0,xO(),aO(.016,0);for(let e=0;e<140;e++)aO(c,0);e&&(Z.f[1].hp.head=e);for(let e=0;e<400;e++)if(aO(c,Z.f[1].x-Z.f[0].x>2.25&&Z.f[0].act===`idle`?d.right:e<85?d.heavy:0),Z.ev.some(e=>e.k===`hit`&&e.by===0))return e;return-1},R:Q,C:hw,cam:tw,fx:mw,B:d,scene:ew,post:fw,r:EC,sound:pw,home:eE,fight:xO,bench:wO,shop:TO,crane:_w,look:X,async swap(e,t){return X[e]=t,hE(e)},run(e,t,n=60){for(let r=0,i=Math.round(e*n);r<i;r++)aO(1/n,typeof t==`function`?t(Z):t)},see(e,t,n=30){this.eye=[e,t,n]},draw(){this.eye&&(tw.position.set(...this.eye[0]),tw.up.set(0,1,0),tw.lookAt(...this.eye[1]),tw.fov=this.eye[2],tw.updateProjectionMatrix()),xw?.place(tw),bw===`mine`&&sE.place(yk),fw.render(ew,tw,c,iT,nw.floor)},mode:()=>$,mind:_T,send:SO,meet:CO,auto:()=>pT,twin:()=>mT,brain:()=>hT,time:()=>iT,fps:()=>Sk,think:g,bots:()=>Ew,rec:ow,clip:Sw,people:lk,cup:hk,ingot:yw,net:()=>Cw,tournament:gk,happen:xD,tale:()=>xw,cast:vw,page:lE,openAct:_k,watchOld:mk,calls:()=>Y(`#call`).textContent}),vC||requestAnimationFrame(Tk),window.pigTimes=()=>({ms:Sk,dpr:pO,calls:EC.info.render.calls,tris:EC.info.render.triangles}),window.READY=1,(!vC||_C.has(`own`))&&(window.requestIdleCallback||setTimeout)(()=>_T.open().then(()=>{$===`home`&&_T.brain&&(hT=_T.brain.start(7))}));