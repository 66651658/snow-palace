var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,j=1030,ee=1031,te=1033,M=33776,ne=33777,N=33778,re=33779,ie=35840,ae=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,et=37820,tt=37821,nt=36492,rt=36494,it=36495,at=36283,ot=36284,st=36285,ct=36286,P=2300,lt=2301,ut=2302,dt=2303,F=2400,ft=2401,I=2402,pt=3200,mt=`srgb`,ht=`srgb-linear`,gt=`linear`,_t=`srgb`,vt=7680,yt=35044,bt=35048,xt=`300 es`,St=2e3;function Ct(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function wt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Tt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Et(){let e=Tt(`canvas`);return e.style.display=`block`,e}var en={};function tn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in en||(en[t]=!0,L(...e))}function an(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var on={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},sn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},cn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ln=Math.PI/180,un=180/Math.PI;function dn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(cn[e&255]+cn[e>>8&255]+cn[e>>16&255]+cn[e>>24&255]+`-`+cn[t&255]+cn[t>>8&255]+`-`+cn[t>>16&15|64]+cn[t>>24&255]+`-`+cn[n&63|128]+cn[n>>8&255]+`-`+cn[n>>16&255]+cn[n>>24&255]+cn[r&255]+cn[r>>8&255]+cn[r>>16&255]+cn[r>>24&255]).toLowerCase()}function fn(e,t,n){return Math.max(t,Math.min(n,e))}function pn(e,t){return(e%t+t)%t}function mn(e,t,n){return(1-n)*e+n*t}function hn(e){return 2**Math.floor(Math.log2(e))}function gn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function _n(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function vn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=gn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bn.copy(this).projectOnVector(e),this.sub(bn)}reflect(e){return this.sub(bn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bn=new B,xn=new yn,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sn.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sn.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Sn=new V,Cn=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wn=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Tn=function(){let e={enabled:!0,workingColorSpace:ht,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ht]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:_t,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function En(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tr,nr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=Tt(`canvas`)),tr.width=e.width,tr.height=e.height;let t=tr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Tt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=En(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(En(t[e]/255)*255):t[e]=En(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rr=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ar(r[t].image)):e.push(ar(r[t]))}else e=ar(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ar(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var or=0,sr=new B,cr=class e extends sn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=dn(),this.name=``,this.source=new ir(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cr.DEFAULT_IMAGE=null,cr.DEFAULT_MAPPING=300,cr.DEFAULT_ANISOTROPY=1;var lr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=fn(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this.w=fn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this.w=fn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ur=class extends sn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lr(0,0,e,t),this.scissorTest=!1,this.viewport=new lr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new cr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dr=class extends ur{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends cr{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pr=class extends cr{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mr=class extends dr{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new pr(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},H=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hr.setFromMatrixColumn(e,0).length(),i=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_r,e,vr)}lookAt(e,t,n){let r=this.elements;return xr.subVectors(e,t),xr.lengthSq()===0&&(xr.z=1),xr.normalize(),yr.crossVectors(n,xr),yr.lengthSq()===0&&(Math.abs(n.z)===1?xr.x+=1e-4:xr.z+=1e-4,xr.normalize(),yr.crossVectors(n,xr)),yr.normalize(),br.crossVectors(xr,yr),r[0]=yr.x,r[4]=br.x,r[8]=xr.x,r[1]=yr.y,r[5]=br.y,r[9]=xr.y,r[2]=yr.z,r[6]=br.z,r[10]=xr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(r[0],r[1],r[2]).length(),o=hr.set(r[4],r[5],r[6]).length(),s=hr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gr.copy(this);let c=1/a,l=1/o,u=1/s;return gr.elements[0]*=c,gr.elements[1]*=c,gr.elements[2]*=c,gr.elements[4]*=l,gr.elements[5]*=l,gr.elements[6]*=l,gr.elements[8]*=u,gr.elements[9]*=u,gr.elements[10]*=u,t.setFromRotationMatrix(gr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=St,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new B,gr=new H,_r=new B(0,0,0),vr=new B(1,1,1),yr=new B,br=new B,xr=new B,Sr=new H,Cr=new yn,wr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-fn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(fn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cr.setFromEuler(this),this.setFromQuaternion(Cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER=`XYZ`;var Tr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Er=0,ei=new B,ti=new yn,ni=new H,ri=new B,ii=new B,ai=new B,oi=new yn,si=new B(1,0,0),ci=new B(0,1,0),li=new B(0,0,1),ui={type:`added`},di={type:`removed`},fi={type:`childadded`,child:null},pi={type:`childremoved`,child:null},mi=!0,hi=!0,gi=class e extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new wr,r=new yn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new H},normalMatrix:{value:new V}}),this.matrix=new H,this.matrixWorld=new H,this.matrixAutoUpdate=mi,this.matrixWorldAutoUpdate=hi,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(si,e)}rotateY(e){return this.rotateOnAxis(ci,e)}rotateZ(e){return this.rotateOnAxis(li,e)}translateOnAxis(e,t){return ei.copy(e).applyQuaternion(this.quaternion),this.position.add(ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(si,e)}translateY(e){return this.translateOnAxis(ci,e)}translateZ(e){return this.translateOnAxis(li,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ri.copy(e):ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ii,ri,this.up):ni.lookAt(ri,ii,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ti.setFromRotationMatrix(ni),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,ai),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,oi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi=e}};gi.DEFAULT_UP=new B(0,1,0);var _i=class extends gi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xi={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tn.workingColorSpace){if(e=pn(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ci(i,r,e+1/3),this.g=Ci(i,r,e),this.b=Ci(i,r,e-1/3)}return Tn.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=bi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return Tn.workingToColorSpace(wi.copy(this),e),Math.round(fn(wi.r*255,0,255))*65536+Math.round(fn(wi.g*255,0,255))*256+Math.round(fn(wi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tn.workingColorSpace){Tn.workingToColorSpace(wi.copy(this),t);let n=wi.r,r=wi.g,i=wi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Tn.workingColorSpace){return Tn.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=mt){Tn.workingToColorSpace(wi.copy(this),e);let t=wi.r,n=wi.g,r=wi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Si),xi.s===0&&(xi.h=Si.h),Si.s===0&&(Si.h=xi.h);let n=mn(xi.h,Si.h,t),r=mn(xi.s,Si.s,t),i=mn(xi.l,Si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new U;U.NAMES=bi;var Ti=class extends gi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new B,ea=new B,ta=new B,na=new B,ra=new B,ia=new B,aa=new B,oa=new B,sa=new B,ca=new B,la=new lr,ua=new lr,da=new lr,fa=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ei.subVectors(r,t),ea.subVectors(n,t),ta.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ea),s=Ei.dot(ta),c=ea.dot(ea),l=ea.dot(ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,na)!==null&&na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,na)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,na.x),s.addScaledVector(a,na.y),s.addScaledVector(o,na.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return la.setScalar(0),ua.setScalar(0),da.setScalar(0),la.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(la,i.x),a.addScaledVector(ua,i.y),a.addScaledVector(da,i.z),a}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),ea.subVectors(e,t),Ei.cross(ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),Ei.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ra.subVectors(r,n),ia.subVectors(i,n),oa.subVectors(e,n);let s=ra.dot(oa),c=ia.dot(oa);if(s<=0&&c<=0)return t.copy(n);sa.subVectors(e,r);let l=ra.dot(sa),u=ia.dot(sa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ra,a);ca.subVectors(e,i);let f=ra.dot(ca),p=ia.dot(ca);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ia,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return aa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(aa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ra,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pa=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ha.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ha.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ha.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ha):ha.fromBufferAttribute(r,t),ha.applyMatrix4(e.matrixWorld),this.expandByPoint(ha);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ha),ha.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ca),wa.subVectors(this.max,Ca),_a.subVectors(e.a,Ca),va.subVectors(e.b,Ca),ya.subVectors(e.c,Ca),!to(eo,_a,va,ya,wa)))return!1;ba.subVectors(va,_a),xa.subVectors(ya,va),Sa.subVectors(_a,ya);let t=[0,-ba.z,ba.y,0,-xa.z,xa.y,0,-Sa.z,Sa.y,ba.z,0,-ba.x,xa.z,0,-xa.x,Sa.z,0,-Sa.x,-ba.y,ba.x,0,-xa.y,xa.x,0,-Sa.y,Sa.x,0];return to(t,_a,va,ya,wa)?(Ta.crossVectors(ba,xa),t=[Ta.x,Ta.y,Ta.z],to(t,_a,va,ya,wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ha).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ha).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new B,new B,new B,new B,new B,new B,new B,new B],ha=new B,ga=new pa,_a=new B,va=new B,ya=new B,ba=new B,xa=new B,Sa=new B,Ca=new B,wa=new B,Ta=new B,Ea=new B,eo=[1,0,0,0,1,0,0,0,1];function to(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ea.fromArray(e,a);let o=i.x*Math.abs(Ea.x)+i.y*Math.abs(Ea.y)+i.z*Math.abs(Ea.z),s=t.dot(Ea),c=n.dot(Ea),l=r.dot(Ea);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var no=new B,ro=new z,io=0,W=class extends sn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yt,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:gn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.round(e*t)}},ao=class extends W{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends W{constructor(e,t,n){super(new Uint32Array(e),t,n)}},so=class extends W{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new pa,lo=new B,uo=new B,fo=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new H,ho=new gi,go=new B,_o=new pa,vo=new pa,yo=new B,bo=new B,xo=new B,So=class e extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Ct(e)?oo:ao)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new so(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,_o.min),xo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(_o.min,vo.min),xo.addVectors(_o.max,vo.max),_o.expandByPoint(bo),_o.expandByPoint(xo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new W(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new W(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new W(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Co=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yt,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=wo(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wo(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=dn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var To=new B,Eo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:gn(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyMatrix4(e),this.setXYZ(t,To.x,To.y,To.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.applyNormalMatrix(e),this.setXYZ(t,To.x,To.y,To.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)To.fromBufferAttribute(this,t),To.transformDirection(e),this.setXYZ(t,To.x,To.y,To.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new W(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?_n(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.data.array):Math.round(e*t)}},es=new B,ts=new B,ns=new V,rs=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=es.subVectors(n,t).cross(ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ns.getNormalMatrix(e),r=this.coplanarPoint(es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},is=0,as=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vt,this.stencilZFail=vt,this.stencilZPass=vt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},os=new B,ss=new B,cs=new B,ls=new B,us=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ss.copy(e).add(t).multiplyScalar(.5),cs.copy(t).sub(e).normalize(),ls.copy(this.origin).sub(ss);let i=e.distanceTo(t)*.5,a=-this.direction.dot(cs),o=ls.dot(this.direction),s=-ls.dot(cs),c=ls.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ss).addScaledVector(cs,d),f}intersectSphere(e,t){if(e.radius<0)return null;os.subVectors(e.center,this.origin);let n=os.dot(this.direction),r=os.dot(os)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=j-M*te,ce=ee-ne*te,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ds=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fs=new H,ps=new us,ms=new fo,hs=new B,gs=new B,_s=new B,vs=new B,ys=new B,bs=new B,xs=new B,Ss=new z,Cs=new z,ws=new z,Ts=new lr,Es=new lr,ec=new B,tc=new B,nc=class extends gi{constructor(e=new So,t=new ds){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Es.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ts.fromBufferAttribute(a[e],t),o?Es.addScaledVector(Ts,r):Es.addScaledVector(Ts.sub(n),r))}n.add(Es)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(i),ps.copy(e.ray).recast(e.near),ms.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ms,hs)===null||ps.origin.distanceToSquared(hs)>(e.far-e.near)**2)||(fs.copy(i).invert(),ps.copy(e.ray).applyMatrix4(fs),(n.boundingBox===null||ps.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ic(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ic(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ic(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ic(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;tc.copy(s),tc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(tc);return c<n.near||c>n.far?null:{distance:c,point:tc.clone(),object:e}}function ic(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,gs),e.getVertexAttribute(`position`,c,_s),e.getVertexAttribute(`position`,l,vs);let u=rc(e,t,n,r,gs,_s,vs,ec);if(u){let t=new B;fa.getBarycoord(ec,gs,_s,vs,t),i&&(e.getVertexAttribute(`uv`,s,Ss),e.getVertexAttribute(`uv`,c,Cs),e.getVertexAttribute(`uv`,l,ws),u.uv=new z().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Ss),e.getVertexAttribute(`uv1`,c,Cs),e.getVertexAttribute(`uv1`,l,ws),u.uv1=new z().addScaledVector(Ss,t.x).addScaledVector(Cs,t.y).addScaledVector(ws,t.z)),o&&(e.getVertexAttribute(`normal`,s,ys),e.getVertexAttribute(`normal`,c,bs),e.getVertexAttribute(`normal`,l,xs),u.normal=new B().addScaledVector(ys,t.x).addScaledVector(bs,t.y).addScaledVector(xs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};fa.getNormal(gs,_s,vs,n.normal),u.face=n,u.barycoord=t}return u}var ac=class extends cr{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oc=class extends W{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sc=new H,cc=new H,lc=[],uc=new pa,dc=new H,fc=new nc,pc=new fo,mc=class extends nc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,dc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sc),uc.copy(e.boundingBox).applyMatrix4(sc),this.boundingBox.union(uc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sc),pc.copy(e.boundingSphere).applyMatrix4(sc),this.boundingSphere.union(pc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(fc.geometry=this.geometry,fc.material=this.material,fc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pc.copy(this.boundingSphere),pc.applyMatrix4(n),e.ray.intersectsSphere(pc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sc),cc.multiplyMatrices(n,sc),fc.matrixWorld=cc,fc.raycast(e,lc);for(let e=0,n=lc.length;e<n;e++){let n=lc[e];n.instanceId=i,n.object=this,t.push(n)}lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ac(new Float32Array(r*this.count),r,this.count,k,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hc=new fo,gc=new z(.5,.5),_c=new B,vc=class{constructor(e=new rs,t=new rs,n=new rs,r=new rs,i=new rs,a=new rs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=St,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hc)}intersectsSprite(e){return hc.center.set(0,0,0),hc.radius=.7071067811865476+gc.distanceTo(e.center),hc.applyMatrix4(e.matrixWorld),this.intersectsSphere(hc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_c.x=r.normal.x>0?e.max.x:e.min.x,_c.y=r.normal.y>0?e.max.y:e.min.y,_c.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_c)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},yc=new H,bc=class e{constructor(){this.coordinateSystem=St,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new vc),n[e].setFromProjectionMatrix(yc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new vc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},xc=class extends cr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sc=class extends cr{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Cc=class extends Sc{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wc=class extends cr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tc=class e extends So{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ec=class e extends So{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},el=class e extends So{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function tl(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(rl(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(rl(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function nl(e){let t={};for(let n=0;n<e.length;n++){let r=tl(e[n]);for(let e in r)t[e]=r[e]}return t}function rl(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function il(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function al(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tn.workingColorSpace}var ol={clone:tl,merge:nl},sl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ll=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sl,this.fragmentShader=cl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tl(e.uniforms),this.uniformsGroups=il(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new lr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new H().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ul=class extends ll{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},dl=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ml(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hl=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gl=class extends hl{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:F,endingEnd:F}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case I:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case I:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_l=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vl=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yl=class extends hl{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sl(n,t,g,y,r);i[p]=bl(x,o,_,b,m)}return i}};function bl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pl(t,this.TimeBufferType),this.values=pl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pl(e.times,Array),values:pl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ml(e.settings)&&(n.settings={inTangents:pl(e.settings.inTangents,Array),outTangents:pl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case P:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case dt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return P;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return dt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ml(this.settings)&&(wl(this.settings.inTangents,e),wl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ml(this.settings)&&(Tl(this.settings.inTangents,e),Tl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&wt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ml(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Tl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cl.prototype.ValueTypeName=``,Cl.prototype.TimeBufferType=Float32Array,Cl.prototype.ValueBufferType=Float32Array,Cl.prototype.DefaultInterpolation=lt;var El=class extends Cl{constructor(e,t,n){super(e,t,n)}};El.prototype.ValueTypeName=`bool`,El.prototype.ValueBufferType=Array,El.prototype.DefaultInterpolation=P,El.prototype.InterpolantFactoryMethodLinear=void 0,El.prototype.InterpolantFactoryMethodSmooth=void 0;var eu=class extends Cl{constructor(e,t,n,r){super(e,t,n,r)}};eu.prototype.ValueTypeName=`color`;var tu=class extends Cl{constructor(e,t,n,r){super(e,t,n,r)}};tu.prototype.ValueTypeName=`number`;var nu=class extends hl{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ru=class extends Cl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nu(this.times,this.values,this.getValueSize(),e)}};ru.prototype.ValueTypeName=`quaternion`,ru.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends Cl{constructor(e,t,n){super(e,t,n)}};iu.prototype.ValueTypeName=`string`,iu.prototype.ValueBufferType=Array,iu.prototype.DefaultInterpolation=P,iu.prototype.InterpolantFactoryMethodLinear=void 0,iu.prototype.InterpolantFactoryMethodSmooth=void 0;var au=class extends Cl{constructor(e,t,n,r){super(e,t,n,r)}};au.prototype.ValueTypeName=`vector`;var ou=new B,su=new yn,cu=new B,lu=class extends gi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new H,this.projectionMatrix=new H,this.projectionMatrixInverse=new H,this.coordinateSystem=St,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ou,su,cu),cu.x===1&&cu.y===1&&cu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,su,cu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ou,su,cu),cu.x===1&&cu.y===1&&cu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ou,su,cu.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},uu=new B,du=new z,fu=new z,pu=class extends lu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return un*2*Math.atan(Math.tan(ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){uu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(uu.x,uu.y).multiplyScalar(-e/uu.z),uu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(uu.x,uu.y).multiplyScalar(-e/uu.z)}getViewSize(e,t){return this.getViewBounds(e,du,fu),t.subVectors(fu,du)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ln*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},mu=class extends lu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends So{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},gu=-90,_u=1,vu=class extends gi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pu(gu,_u,e,t);r.layers=this.layers,this.add(r);let i=new pu(gu,_u,e,t);i.layers=this.layers,this.add(i);let a=new pu(gu,_u,e,t);a.layers=this.layers,this.add(a);let o=new pu(gu,_u,e,t);o.layers=this.layers,this.add(o);let s=new pu(gu,_u,e,t);s.layers=this.layers,this.add(s);let c=new pu(gu,_u,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},yu=class extends pu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bu=RegExp(`[\\[\\]\\.:\\/]`,`g`),xu=`[^\\[\\]\\.:\\/]`,Su=`((?:WC+[\\/:])*)`.replace(`WC`,xu),Cu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,xu),wu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,xu),Tu=RegExp(`^`+Su+`([^\\[\\]:\\/]+)?`+Cu+wu+`$`),Eu=[`material`,`materials`,`bones`,`map`],ed=[`__proto__`,`constructor`,`prototype`],td=class{constructor(e,t,n){let r=n||nd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(bu,``)}static parseTrackName(e){let t=Tu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Eu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(ed.includes(r)||ed.includes(n.objectIndex)||ed.includes(i)||ed.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nd.Composite=td,nd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nd.prototype.GetterByBindingType=[nd.prototype._getValue_direct,nd.prototype._getValue_array,nd.prototype._getValue_arrayElement,nd.prototype._getValue_toArray],nd.prototype.SetterByBindingTypeAndVersioning=[[nd.prototype._setValue_direct,nd.prototype._setValue_direct_setNeedsUpdate,nd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nd.prototype._setValue_array,nd.prototype._setValue_array_setNeedsUpdate,nd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nd.prototype._setValue_arrayElement,nd.prototype._setValue_arrayElement_setNeedsUpdate,nd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nd.prototype._setValue_fromArray,nd.prototype._setValue_fromArray_setNeedsUpdate,nd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function rd(e,t,n,r){let i=id(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case j:case ee:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case te:return e*t*4/i.components*i.byteLength;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case se:return Math.max(e,16)*Math.max(t,8)/4;case ie:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case nt:case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*16;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*8;case st:case ct:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function id(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ad(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function od(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var sd={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},cd=class extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Tc(5,5,5),i=new ll({name:`CubemapFromEquirect`,uniforms:tl(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new nc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new vu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ld=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vu(1,10,null),this._boxMesh=new nc(new Tc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ud(e,t,n){return new cd(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:ht,depthBuffer:n})}function dd(e,t,n){return new ll({name:e,uniforms:t,vertexShader:sd.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fd(e){return dd(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function pd(e){return dd(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var md=256,hd=256,gd=512,_d=class{constructor(e){this._cubeMapGenerator=new ld(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(hn(6/i),16),md),o=Math.min(2*a,hd),s=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-s*s/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ud(a,!1,!1),n.texture.minFilter=c);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=vd());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hn(n),hd),gd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ud(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function vd(){return dd(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var G={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},yd={basic:{uniforms:nl([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:sd.meshbasic_vert,fragmentShader:sd.meshbasic_frag},lambert:{uniforms:nl([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:sd.meshlambert_vert,fragmentShader:sd.meshlambert_frag},phong:{uniforms:nl([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:sd.meshphong_vert,fragmentShader:sd.meshphong_frag},standard:{uniforms:nl([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:sd.meshphysical_vert,fragmentShader:sd.meshphysical_frag},toon:{uniforms:nl([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new U(0)}}]),vertexShader:sd.meshtoon_vert,fragmentShader:sd.meshtoon_frag},matcap:{uniforms:nl([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:sd.meshmatcap_vert,fragmentShader:sd.meshmatcap_frag},points:{uniforms:nl([G.points,G.fog]),vertexShader:sd.points_vert,fragmentShader:sd.points_frag},dashed:{uniforms:nl([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:sd.linedashed_vert,fragmentShader:sd.linedashed_frag},depth:{uniforms:nl([G.common,G.displacementmap]),vertexShader:sd.depth_vert,fragmentShader:sd.depth_frag},normal:{uniforms:nl([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:sd.meshnormal_vert,fragmentShader:sd.meshnormal_frag},sprite:{uniforms:nl([G.sprite,G.fog]),vertexShader:sd.sprite_vert,fragmentShader:sd.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:sd.background_vert,fragmentShader:sd.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:sd.backgroundCube_vert,fragmentShader:sd.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:sd.cube_vert,fragmentShader:sd.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:sd.equirect_vert,fragmentShader:sd.equirect_frag},distance:{uniforms:nl([G.common,G.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:sd.distance_vert,fragmentShader:sd.distance_frag},shadow:{uniforms:nl([G.lights,G.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:sd.shadow_vert,fragmentShader:sd.shadow_frag}};yd.physical={uniforms:nl([yd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:sd.meshphysical_vert,fragmentShader:sd.meshphysical_frag};var bd={r:0,b:0,g:0},xd=new H,Sd=new V;Sd.set(-1,0,0,0,1,0,0,0,1);function Cd(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _d(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(bd,al(e)),n.buffers.color.setClear(bd.r,bd.g,bd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new nc(new Tc(1,1,1),new ll({name:`BackgroundCubeMaterial`,uniforms:tl(yd.backgroundCube.uniforms),vertexShader:yd.backgroundCube.vertexShader,fragmentShader:yd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Sd),l.material.toneMapped=Tn.getTransfer(i.colorSpace)!==_t,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new nc(new Ec(2,2),new ll({name:`BackgroundMaterial`,uniforms:tl(yd.background.uniforms),vertexShader:yd.background.vertexShader,fragmentShader:yd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tn.getTransfer(i.colorSpace)!==_t,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function wd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Td(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ed(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ef(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rs,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var tf=256,nf=3,rf=20,af=256,of=16,sf=3,cf=new B,lf=new U,uf=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ld(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=cf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lf));let h=new vu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tf,hn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?tf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ud(e,!1,!1),n=Math.log2(e)-nf;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ud(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=df(),this._integrationMaterial=ff());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/of);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sf)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(af*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=pf());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function df(){return dd(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${af}u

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
	`)}function ff(){return dd(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:of}},`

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
	`)}function pf(){return dd(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rf}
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
	`)}function mf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new cd(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new uf(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new uf(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gf(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?oo:ao)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _f(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function yf(e,t,n){let r=new WeakMap,i=new lr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fr(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new z(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function bf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var xf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sf(e,t,n,r,i,a){let o=new dr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new So;u.setAttribute(`position`,new so([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new so([0,2,0,0,2,0],2));let d=new ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nc(u,d),p=new mu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new dr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new dr(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Sc(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Tn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xf[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Cf=new cr,wf=new Sc(1,1),Tf=new Cc(1),Ef=new fr,ep=new pr,tp=new xc,np=[],rp=[],ip=new Float32Array(16),ap=new Float32Array(9),op=new Float32Array(4);function sp(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=np[i];if(a===void 0&&(a=new Float32Array(i),np[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function cp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function lp(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function up(e,t){let n=rp[t];n===void 0&&(n=new Int32Array(t),rp[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function dp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cp(n,t))return;e.uniform2fv(this.addr,t),lp(n,t)}}function pp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(cp(n,t))return;e.uniform3fv(this.addr,t),lp(n,t)}}function mp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cp(n,t))return;e.uniform4fv(this.addr,t),lp(n,t)}}function hp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),lp(n,t)}else{if(cp(n,r))return;op.set(r),e.uniformMatrix2fv(this.addr,!1,op),lp(n,r)}}function gp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),lp(n,t)}else{if(cp(n,r))return;ap.set(r),e.uniformMatrix3fv(this.addr,!1,ap),lp(n,r)}}function _p(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),lp(n,t)}else{if(cp(n,r))return;ip.set(r),e.uniformMatrix4fv(this.addr,!1,ip),lp(n,r)}}function vp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function yp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cp(n,t))return;e.uniform2iv(this.addr,t),lp(n,t)}}function bp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cp(n,t))return;e.uniform3iv(this.addr,t),lp(n,t)}}function xp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cp(n,t))return;e.uniform4iv(this.addr,t),lp(n,t)}}function Sp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cp(n,t))return;e.uniform2uiv(this.addr,t),lp(n,t)}}function wp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cp(n,t))return;e.uniform3uiv(this.addr,t),lp(n,t)}}function Tp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cp(n,t))return;e.uniform4uiv(this.addr,t),lp(n,t)}}function Ep(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function em(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Ep(wf):Cf,n.setTexture2D(t||a,i)}function tm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ep,i)}function nm(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Ep(Tf):tp,n.setTextureCube(t||a,i)}function rm(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ef,i)}function im(e){switch(e){case 5126:return dp;case 35664:return fp;case 35665:return pp;case 35666:return mp;case 35674:return hp;case 35675:return gp;case 35676:return _p;case 5124:case 35670:return vp;case 35667:case 35671:return yp;case 35668:case 35672:return bp;case 35669:case 35673:return xp;case 5125:return Sp;case 36294:return Cp;case 36295:return wp;case 36296:return Tp;case 35678:case 36198:case 36298:case 36306:case 35682:return em;case 35679:case 36299:case 36307:return tm;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return rm}}function am(e,t){e.uniform1fv(this.addr,t)}function om(e,t){let n=sp(t,this.size,2);e.uniform2fv(this.addr,n)}function sm(e,t){let n=sp(t,this.size,3);e.uniform3fv(this.addr,n)}function cm(e,t){let n=sp(t,this.size,4);e.uniform4fv(this.addr,n)}function lm(e,t){let n=sp(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function um(e,t){let n=sp(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dm(e,t){let n=sp(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fm(e,t){e.uniform1iv(this.addr,t)}function pm(e,t){e.uniform2iv(this.addr,t)}function mm(e,t){e.uniform3iv(this.addr,t)}function hm(e,t){e.uniform4iv(this.addr,t)}function gm(e,t){e.uniform1uiv(this.addr,t)}function _m(e,t){e.uniform2uiv(this.addr,t)}function vm(e,t){e.uniform3uiv(this.addr,t)}function ym(e,t){e.uniform4uiv(this.addr,t)}function bm(e,t,n){let r=this.cache,i=t.length,a=up(n,i),o;cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Ep(wf):Cf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function xm(e,t,n){let r=this.cache,i=t.length,a=up(n,i);cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ep,a[e])}function Sm(e,t,n){let r=this.cache,i=t.length,a=up(n,i),o;cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Ep(Tf):tp;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Cm(e,t,n){let r=this.cache,i=t.length,a=up(n,i);cp(r,a)||(e.uniform1iv(this.addr,a),lp(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ef,a[e])}function wm(e){switch(e){case 5126:return am;case 35664:return om;case 35665:return sm;case 35666:return cm;case 35674:return lm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return hm;case 5125:return gm;case 36294:return _m;case 36295:return vm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return xm;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return Cm}}var Tm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=im(t.type)}},Em=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wm(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},th=/(\w+)(\])?(\[|\.)?/g;function nh(e,t){e.seq.push(t),e.map[t.id]=t}function rh(e,t,n){let r=e.name,i=r.length;for(th.lastIndex=0;;){let a=th.exec(r),o=th.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){nh(n,l===void 0?new Tm(s,e,t):new Em(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new eh(s),nh(n,e)),n=e}}}var ih=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);rh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ah(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var oh=37297,sh=0;function ch(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var lh=new V;function uh(e){Tn._getMatrix(lh,Tn.workingColorSpace,e);let t=`mat3( ${lh.elements.map(e=>e.toFixed(4))} )`;switch(Tn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case _t:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function dh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+ch(e.getShaderSource(t),r)}return i}var fh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ph=new B;function mh(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function hh(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function gh(e){return e!==``}function _h(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function vh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yh=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(e){return e.replace(yh,xh)}function xh(e,t){let n=sd[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return bh(n)}var Sh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(e){return e.replace(Sh,wh)}function wh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Th(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Eh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},eg={302:`ENVMAP_MODE_REFRACTION`},tg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ng(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return Eh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:eg[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:tg[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(gh).join(`
`),p=mh(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(gh).join(`
`)).length>0&&(g+=`
`)):(h=[Th(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(gh).join(`
`),g=[Th(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:sd.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=fh[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,sd.colorspace_pars_fragment,function(e,t){let n=uh(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tn.getLuminanceCoefficients(ph),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ph.x.toFixed(4)}, ${ph.y.toFixed(4)}, ${ph.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(gh).join(`
`)),o=bh(o),o=_h(o,n),o=vh(o,n),s=bh(s),s=_h(s,n),s=vh(s,n),o=Ch(o),s=Ch(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ah(i,i.VERTEX_SHADER,v),x=ah(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=dh(i,b,`vertex`),n=dh(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ih(i,m),w=hh(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,oh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=sh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var rg=0,ig=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ag(e),t.set(e,n)),n}},ag=class{constructor(e){this.id=rg++,this.code=e,this.usedTimes=0}};function og(e,t,n,r,i,a){let o=new Tr,s=new ig,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=yd[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Tn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&Tn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Tn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=yd[t];n=ol.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ng(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function sg(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function cg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ug(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||cg),r.length>1&&r.sort(t||lg),i.length>1&&i.sort(t||lg)}}}function dg(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ug,e.set(t,[i])):n>=r.length?(i=new ug,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function fg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}function pg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var mg=0;function hg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gg(e){let t=new fg,n=pg(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new H,o=new H;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(hg);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=mg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _g(e){let t=new gg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function vg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _g(e),t.set(n,[a])):r>=i.length?(a=new _g(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`,xg=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Sg=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Cg=new H,wg=new B,Tg=new B;function Eg(e,t,n){let r=new vc,i=new z,o=new z,s=new lr,l=new dl,u=new fl,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ll({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:yg,fragmentShader:bg}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new So;y.setAttribute(`position`,new W(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new nc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new dr(i.x,i.y,{format:j,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Sc(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new cd(i.x),p.map.depthTexture=new Cc(i.x,g)):(p.map=new dr(i.x,i.y),p.map.depthTexture=new Sc(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),wg.setFromMatrixPosition(d.matrixWorld),e.position.copy(wg),Tg.copy(e.position),Tg.add(xg[t]),e.up.copy(Sg[t]),e.lookAt(Tg),e.updateMatrixWorld(),n.makeTranslation(-wg.x,-wg.y,-wg.z),Cg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Cg,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new dr(i.x,i.y,{format:j,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function e_(e,t){let n=new function(){let t=!1,n=new lr,r=null,i=new lr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=on[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new lr().fromArray(ne),ie=new lr().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function t_(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new z,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Tt(`canvas`)}function D(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(t){e.generateMipmap(t)}function j(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ee(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:Tn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function te(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function le(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ae(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function pe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Se(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let me={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},he={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,r){let i=r.magFilter,s=r.minFilter;if(r.type===1015&&r.format!==1026&&r.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((i!==1003||s!==1003&&s!==1004)&&rn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),i=a,s=s!==1003&&s!==1006&&r.mipmaps.length>0?o:a),e.texParameteri(n,e.TEXTURE_WRAP_S,me[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[i]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[s]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,re),ne(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=de(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ce(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ye(r.start,n.width,4),c=ye(t.start,n.width,4);r.start<=i+1&&s===c&&ye(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function xe(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ve(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Tn.getPrimaries(Tn.workingColorSpace),r=n.colorSpace===``?null:Tn.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=D(n.image,!1,p.maxTextureSize);c=rt(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=ee(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);_e(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=M(n,c);if(n.isDepthTexture)f=te(n.format===O,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&be(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=rd(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=rd(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=it(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=it(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,r){if(n.image.length!==6)return;let i=ve(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Tn.getPrimaries(Tn.workingColorSpace),s=n.colorSpace===``?null:Tn.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=rt(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ee(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=M(n,h),C;if(_e(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=te(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=it(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ee(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),nt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,tt(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=te(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ee(a.internalFormat,o,s,a.normalized,a.colorSpace);nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?pe(n.depthTexture,0):fe(n.depthTexture,0);let s=a.__webglTexture,c=tt(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)nt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)nt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Te(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(n.__webglFramebuffer[0],t,0):Te(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),we(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),we(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=pe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Ce(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ie),ne(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&nt(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ee(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),we(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),_e(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Ce(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),_e(s,i),Ce(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),_e(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Ce(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=j(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&et.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function n_(e,t){return{convert:function(n,r=``){let i,a=Tn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var r_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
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

}`,a_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ll({vertexShader:r_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nc(new Ec(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},o_=class extends sn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new a_,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new z,k=null,A=null,j=new pu;j.viewport=new lr;let ee=new pu;ee.viewport=new lr;let te=[j,ee],M=new yu,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getHandSpace()};function re(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new dr(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new Sc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new dr(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=ee.near=j.near=t,M.far=ee.far=j.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,j.layers.mask=M.layers.mask&-5,ee.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(j.projectionMatrix),M.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=un*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new ad;le.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new pu,o.layers.enable(n),o.viewport=new lr,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new wc,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},s_=new H,c_=new V;c_.set(-1,0,0,0,1,0,0,0,1);function l_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(c_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,al(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function u_(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var d_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),f_=null;function p_(){return f_===null&&(f_=new ac(d_,16,16,j,v),f_.name=`DFG_LUT`,f_.minFilter=c,f_.magFilter=c,f_.wrapS=r,f_.wrapT=r,f_.generateMipmaps=!1,f_.needsUpdate=!0),f_}var m_=class{constructor(e={}){let{canvas:t=Et(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([te,ee,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,j=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=mt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new lr,me=new lr,he=null,ge=new U(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new lr(0,0,ve,ye),we=new lr(0,0,ve,ye),Te=!1,Ee=new vc,et=new bc,tt=!1,nt=!1,rt=new H,it=new B,at=new lr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,I,pt,ht,gt,_t,vt,yt,bt,xt,Ct,wt,Tt,en,nn,rn,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ut=new hf(P),ut.init(),sn=new n_(P,ut),dt=new Ed(P,ut,e,sn),F=new e_(P,ut),dt.reversedDepthBuffer&&p&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ft=new vf(P),I=new sg,pt=new t_(P,ut,F,I,dt,sn,ft),ht=new mf(N),gt=new od(P),cn=new wd(P,gt),_t=new gf(P,gt,ft,cn),vt=new bf(P,_t,gt,cn,ft),nn=new yf(P,dt,pt),wt=new ef(I),yt=new og(N,ht,ut,dt,cn,wt),bt=new l_(N,I),xt=new dg,Ct=new vg(ut),en=new Cd(N,ht,F,vt,_,s),Tt=new Eg(N,vt,dt),ln=new u_(P,ft,dt,F),rn=new Td(P,ut,ft),on=new _f(P,ut,ft),ft.programs=yt.programs,N.capabilities=dt,N.extensions=ut,N.properties=I,N.renderLists=xt,N.shadowMap=Tt,N.state=F,N.info=ft}S!==1009&&(ne=new Sf(S,t.width,t.height,o,r,i));let dn=new o_(N,P);this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(en.getClearColor())},this.setClearColor=function(){en.setClearColor(...arguments)},this.getClearAlpha=function(){return en.getClearAlpha()},this.setClearAlpha=function(){en.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=en.getClearColor(),r=en.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),ne!==null&&ne.dispose(),en.dispose(),xt.dispose(),Ct.dispose(),pt.dispose(),I.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),cn.dispose(),ln.dispose(),yt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,vn),dn.removeEventListener(`sessionend`,z),yn.stop()};function fn(e){e.preventDefault(),tn(`WebGLRenderer: Context Lost.`),re=!0}function pn(){tn(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=Tt.enabled,n=Tt.autoUpdate,r=Tt.needsUpdate,i=Tt.type;un(),ft.autoReset=e,Tt.enabled=t,Tt.autoUpdate=n,Tt.needsUpdate=r,Tt.type=i}function mn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=rr(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cn.setup(i,r,s,n,c);let h,g=rn;if(c!==null&&(h=gt.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&wt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),k=Ct.get(n),k.init(t),M.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ie!==null&&ie.updateLights(k.state.lightsArray),nt=this.localClippingEnabled,(tt=wt.init(this.clippingPlanes,nt))===!0&&wt.setGlobalState(this.clippingPlanes,t),ie!==null&&Tt.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),k=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){yn.stop()}function z(){yn.start()}let yn=new ad;yn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&yn.setContext(self),this.setAnimationLoop=function(e){_n=e,dn.setAnimationLoop(e),e===null?yn.stop():yn.start()},dn.addEventListener(`sessionstart`,vn),dn.addEventListener(`sessionend`,z),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),k=Ct.get(e,M.length),k.init(t),k.state.textureUnits=pt.getTextureUnits(),M.push(k),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,St,t.reversedDepth),nt=this.localClippingEnabled,tt=wt.init(this.clippingPlanes,nt),O=xt.get(e,j.length),O.init(),j.push(O),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&bn(e,t,-1/0,N.sortObjects)}bn(e,t,0,N.sortObjects),O.finish(),ie!==null&&ie.updateLights(k.state.lightsArray),N.sortObjects===!0&&O.sort(xe,Se),(st=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&en.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&wt.beginShadows();let i=k.state.shadowsArray;if(Tt.render(i,e,t),tt===!0&&wt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)V(n,r,e,i[t]);st&&en.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(O,e,n,n.viewport)}}else r.length>0&&V(n,r,e,t),st&&en.render(e),xn(O,e,t)}ue!==null&&le===0&&(pt.updateMultisampleRenderTarget(ue),pt.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(k=M[M.length-1],pt.setTextureUnits(k.state.textureUnits),tt===!0&&wt.setGlobalState(N.clippingPlanes,k.state.camera)):k=null,j.pop(),O=j.length>0?j[j.length-1]:null,ie!==null&&ie.renderEnd()};function bn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=vt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,at.z,s,t)}}else a.visible&&O.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)bn(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),tt===!0&&wt.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Sn(i,t,n),a.length>0&&Sn(a,t,n),o.length>0&&Sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function V(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new dr(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tn.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),c=N.getActiveCubeFace(),l=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&en.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),tt===!0&&wt.setGlobalState(N.clippingPlanes,r),Sn(e,n,r),pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(pt.updateMultisampleRenderTarget(a),pt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,c,l),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Cn(o,t,n,s,l,c)}}function Cn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function wn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ot);let r=I.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return nr(e,s),d}else s.uniforms=yt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=wt.uniform),nr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function tr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ih.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function nr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function rr(e,t,n,r,i){t.isScene!==!0&&(t=ot),pt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Tn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=k.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;wt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==wt.numPlanes||v.numIntersection!==wt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===wn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?er(r,t,i,s,h):En(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,pt),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,pt),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,pt),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,pt)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,pt))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,pt),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,pt),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,pt));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&nn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=p_()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&ir(O,T),a&&r.fog===!0&&bt.refreshFogUniforms(O,a),bt.refreshMaterialUniforms(O,r,be,ye,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}ih.upload(P,tr(v),O,pt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ih.upload(P,tr(v),O,pt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,S),ln.bind(n,S)}}return S}function ir(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)pt.setupRenderTarget(e);else if(o.__hasExternalTextures)pt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);pt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&pt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function ar(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=ar(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=ar(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await an(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;pt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(pt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(pt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(pt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&pt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?pt.setTextureCube(e,0):e.isData3DTexture?pt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?pt.setTexture2DArray(e,0):pt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return St}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tn._getUnpackColorSpace()}},h_={"cave.bin":5233150,"child.bin":223780,"falcon.bin":407661,"far.bin":4719063,"far.webp":1890728,"feather.webp":569228,"mirage.webp":177718,"more.bin":3227057,"palace.bin":1584217,"rock.webp":1989488,"rock2.webp":598168,"sky0.webp":79550,"sky1.webp":4462,"snow2.webp":568846,"stuff.webp":627118,"things.bin":2117353,"track.bin":122979},g_=e=>new URL(`./a/${e}`,document.baseURI).href,__=class{names;total;done=0;on=()=>{};kept=new Map;constructor(e){this.names=e,this.total=e.reduce((e,t)=>e+(h_[t]??0),0)||1}async ahead(){for(let e of this.names)await this.get(e).catch(()=>{})}get(e){let t=this.kept.get(e);return t||(t=this.fetch(e),this.kept.set(e,t),t.catch(()=>this.kept.delete(e))),t}drop(){this.kept.clear()}async fetch(e){let t=h_[e]??1;for(let n=0;;n++){let r=0;try{let n=await fetch(g_(e));if(!n.ok||!n.body)throw Error(`${e}: ${n.status}`);let i=[],a=n.body.getReader();for(;;){let{done:e,value:n}=await a.read();if(e)break;i.push(n);let o=Math.min(n.length,t-r);r+=o,this.done+=o,this.on(this.done/this.total)}return this.done+=t-r,this.on(this.done/this.total),new Blob(i)}catch(e){if(this.done-=r,n>2)throw e;await new Promise(e=>setTimeout(e,600*(n+1)))}}}async bytes(e){let t=await this.get(e);return e.endsWith(`.gz`)||e.endsWith(`.bin`)?new Response(t.stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():t.arrayBuffer()}async tex(e,t={}){let i=new cr(await createImageBitmap(await this.get(e),{imageOrientation:t.flip?`flipY`:`none`,premultiplyAlpha:`none`,colorSpaceConversion:`none`}));return i.flipY=!1,i.premultiplyAlpha=!1,i.wrapS=i.wrapT=t.repeat?n:r,i.generateMipmaps=t.mips!==!1,i.minFilter=t.mips===!1?c:u,i.magFilter=c,i.anisotropy=8,i.needsUpdate=!0,i}async layers(e){let t=await createImageBitmap(await this.get(e),{premultiplyAlpha:`none`,colorSpaceConversion:`none`}),r=t.width,i=t.height/r,a=new OffscreenCanvas(r,t.height).getContext(`2d`,{willReadFrequently:!0});a.drawImage(t,0,0);let o=new fr(new Uint8Array(a.getImageData(0,0,r,t.height).data.buffer),r,r,i);return o.format=E,o.type=d,o.wrapS=o.wrapT=n,o.generateMipmaps=!0,o.minFilter=u,o.magFilter=c,o.anisotropy=8,o.needsUpdate=!0,o}async land(e,t,n,r){let i=await this.bytes(e),a=2048,[o,s]=new Float32Array(i,0,2),c=new Uint8Array(i,8,a*a),l=new Uint8Array(i,4194312,a*a),u=new Uint16Array(a*a),d=new Float32Array(a*a),f=(s-o)/65535;for(let e=0,t=0;e<a;e++)for(let n=0;n<a;n++,t++){let r=c[t]|l[t]<<8,i=r>>1^-(r&1);u[t]=i+(n?u[t-1]:0)+(e?u[t-a]:0)-(n&&e?u[t-a-1]:0),d[t]=o+u[t]*f}return{x:t,z:n,c:r,h:d}}},K=(e,t=0,n=1)=>e<t?t:e>n?n:e,q=(e,t,n)=>e+(t-e)*n,J=(e,t,n)=>{let r=K((n-e)/(t-e));return r*r*(3-2*r)},Y=(e,t,n,r)=>t+(e-t)*Math.exp(-n*r),v_=class{el;fwd=0;side=0;rise=0;fast=!1;touch=!1;enabled=!1;hit={go:!1,menu:!1,mute:!1,map:!1,cry:!1};used={look:0,move:0,fast:0,cry:0};keys=new Set;lookX=0;lookY=0;drag=null;stick=null;sx=0;sy=0;held=!1;padWas=[];constructor(e){this.el=e,addEventListener(`keydown`,e=>{if(e.metaKey||e.altKey||(this.enabled&&(e.code===`Space`||e.code.startsWith(`Arrow`)||e.code===`Tab`||e.ctrlKey&&/Key[WASDC]/.test(e.code)&&e.code!==`KeyC`)&&e.preventDefault(),e.repeat))return;this.keys.add(e.code);let t=this.hit;e.code===`Escape`||e.code===`KeyP`?t.menu=!0:e.code===`KeyN`?t.mute=!0:e.code===`KeyM`||e.code===`Tab`?t.map=!0:(t.go=!0,(e.code===`KeyE`||e.code===`KeyF`||e.code===`Enter`)&&(t.cry=!0))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.reset()),e.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`mousemove`,e=>{this.locked&&this.enabled&&this.turn(K(e.movementX,-260,260)*.0021,K(e.movementY,-260,260)*.0021)}),e.addEventListener(`pointerdown`,t=>{if(this.hit.go=!0,t.pointerType===`touch`){this.touch=!0;try{e.setPointerCapture(t.pointerId)}catch{}t.clientX<innerWidth*.42&&!this.stick?this.stick={id:t.pointerId,x:t.clientX,y:t.clientY}:this.drag||={id:t.pointerId,x:t.clientX,y:t.clientY,t:performance.now(),far:0}}else this.touch=!1,t.button===2?this.held=!0:this.locked?t.button===0&&(this.hit.cry=!0):(this.enabled&&this.lock(),this.drag={id:t.pointerId,x:t.clientX,y:t.clientY,t:performance.now(),far:0})}),addEventListener(`pointermove`,e=>{if(this.stick?.id===e.pointerId){let t=this.stick;this.sx=K((e.clientX-t.x)/62,-1,1),this.sy=K((e.clientY-t.y)/62,-1,1);let n=Math.hypot(e.clientX-t.x,e.clientY-t.y);if(n>83.7){let r=1-83.7/n;t.x+=(e.clientX-t.x)*r,t.y+=(e.clientY-t.y)*r}return}if(this.drag?.id!==e.pointerId||this.locked)return;let t=e.clientX-this.drag.x,n=e.clientY-this.drag.y;this.drag.x=e.clientX,this.drag.y=e.clientY,this.drag.far+=Math.abs(t)+Math.abs(n),this.enabled&&this.turn(t*.0046,n*.0046)});let t=e=>{e.button===2&&(this.held=!1),this.stick?.id===e.pointerId&&(this.stick=null,this.sx=this.sy=0),this.drag?.id===e.pointerId&&(this.drag.far<12&&performance.now()-this.drag.t<280&&this.touch&&(this.hit.cry=!0),this.drag=null)};addEventListener(`pointerup`,t),addEventListener(`pointercancel`,t)}turn(e,t){this.lookX+=e,this.lookY+=t,this.used.look+=Math.abs(e)+Math.abs(t)}get locked(){return document.pointerLockElement===this.el}lock(){if(!(this.touch||this.locked))try{this.el.requestPointerLock()?.catch?.(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}reset(){this.held=!1,this.keys.clear(),this.drag=this.stick=null,this.sx=this.sy=this.lookX=this.lookY=0}get finger(){return this.stick?{x:this.stick.x,y:this.stick.y,dx:this.sx,dy:this.sy}:null}update(e){let t=(...e)=>+!!e.some(e=>this.keys.has(e)),n=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`)-this.sy,r=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`)+this.sx,i=t(`Space`)-t(`KeyC`,`ControlLeft`,`KeyQ`),a=!!t(`ShiftLeft`,`ShiftRight`)||this.held||Math.hypot(this.sx,this.sy)>.97,o=navigator.getGamepads?.().find(e=>e&&e.mapping===`standard`);if(o){let t=e=>Math.abs(e)<.14?0:(e-Math.sign(e)*.14)/.86,s=e=>!!o.buttons[e]?.pressed,c=e=>s(e)&&!this.padWas[e];r+=t(o.axes[0]),n-=t(o.axes[1]),(t(o.axes[2])||t(o.axes[3]))&&this.turn(t(o.axes[2])*2.5*e,t(o.axes[3])*2*e),i+=(o.buttons[7]?.value??0)-(o.buttons[6]?.value??0),a||=s(5)||s(4),c(0)&&(this.hit.go=this.hit.cry=!0),(c(3)||c(8))&&(this.hit.map=!0),c(9)&&(this.hit.menu=!0),this.padWas=o.buttons.map(e=>e.pressed)}this.fwd=K(n,-1,1),this.side=K(r,-1,1),this.rise=K(i,-1,1),this.fast=a,this.enabled&&(Math.abs(n)+Math.abs(r)+Math.abs(i)>.3&&(this.used.move+=e),a&&n>0&&(this.used.fast+=e),this.hit.cry&&this.used.cry++)}take(){let e=this.lookX,t=this.lookY;return this.lookX=this.lookY=0,[e,t]}clear(){let e=this.hit;e.go=e.menu=e.mute=e.map=e.cry=!1}},y_=e=>({value:e}),X={uTime:y_(0),uCam:y_(new B),uVP:y_(new H),uInvVP:y_(new H),uRes:y_(new z(1,1)),tDepth:y_(null),tN3:y_(null),tBlue:y_(null),uSun:y_(new B(-.956,.12,-.292).normalize()),uSunC:y_(new U),uSunE:y_(.12),uTerm:y_(-9999),uUp:y_(new U),uSide:y_(new U),uLow:y_(new U),uHaze:y_(new U),uGlow:y_(new U),uAir:y_(new lr(4e-5,700,900,0)),uLamp:y_(new B),uLampC:y_(new U),uLampR:y_(60),uExpo:y_(1),tShade:y_(null)},Z=`
precision highp float; precision highp int; precision highp sampler2D; precision mediump sampler3D;
uniform float uTime, uSunE, uTerm, uLampR, uExpo; uniform vec3 uCam, uSun, uSunC, uUp, uSide, uLow, uHaze, uGlow, uLamp, uLampC; uniform vec4 uAir; uniform vec2 uRes; uniform mat4 uVP, uInvVP;
#define PI 3.14159265
float sq(float x){ return x * x; }
float lum(vec3 c){ return dot(c, vec3(.2126, .7152, .0722)); }
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; return fract(p * (p + p)); }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 h33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float hg(float c, float g){ float g2 = g * g; return (1. - g2) / (12.566 * pow(max(1. + g2 - 2. * g * c, 1e-4), 1.5)); }
// Light from the whole sky and from what lies below
vec3 amb(vec3 n){ vec2 s = normalize(uSun.xz); float up = n.y * .5 + .5; return mix(uLow, uUp, smoothstep(.0, .95, up)) + uSide * sq(max(0., dot(n.xz, s) * .5 + .5)) * (1. - .5 * abs(n.y)); }
// The earth's shadow climbs the peaks as the sun goes
float term(float y){ return smoothstep(uTerm - 60., uTerm + 160., y); }
vec3 lampAt(vec3 p, vec3 n, float wrap, out float f){ vec3 l = uLamp - p; float d2 = dot(l, l), d = sqrt(d2); f = sq(max(0., 1. - sq(d2 / (uLampR * uLampR)))) / (d2 + 1.2); return uLampC * f * max(0., (dot(n, l / d) + wrap) / (1. + wrap)); }
// How much of a point light is caught by the air between the eye and a point
float caught(vec3 o, vec3 d, float far, vec3 l){ vec3 q = o - l; float b = dot(d, q), c = dot(q, q), s = 1. / sqrt(max(c - b * b, .02)); return s * (atan((far + b) * s) - atan(b * s)); }
// Haze: exponential in height, worked out exactly along the ray
float air(vec3 o, vec3 d, float t){ float k = 1. / uAir.z, a = max(o.y - uAir.y, -300.), e = exp(-a * k), v = d.y * k; return uAir.x * e * (abs(v * t) < 1e-3 ? t : (1. - exp(-clamp(v * t, -8., 60.))) / v); }
vec3 hazeCol(vec3 d){ float c = max(0., dot(d, uSun)); return uHaze + uGlow * (pow(c, 3.) * .35 + pow(c, 24.) * .9); }
`,b_=`modulepreload`,x_=function(e,t){return new URL(e,t).href},S_={},C_={},w_=function(e){return e.pathname.endsWith(`.css`)},T_=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},E_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=x_(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=w_(i);return T_(S_,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?C_[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:b_,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete C_[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(C_[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},e1=`
layout(location = 0) out vec4 o; layout(location = 1) out vec4 oI;
uniform sampler2D tDepth, tHist; uniform sampler3D tN3; uniform mat4 uPrev; uniform vec2 uLowRes; uniform float uFrame, uKeep, uSteps; uniform sampler2D tShade;
const float HI = 965., LO = 660.;
float topAt(vec2 p){ p += uTime * vec2(2.4, 1.1); float a = texture(tN3, vec3(p.x * .000105, .37, p.y * .000105)).r, b = texture(tN3, vec3(p.x * .00041, .71, p.y * .00041)).r; return 712. + 150. * a + 90. * (b - .35); }
float dens(vec3 p, float H, bool fine, float far){
  float h = (H - p.y) / 62.; if (h < -1.3) return 0.;
  vec3 w = p + vec3(uTime * 2.4, -uTime * 1.2, uTime * 1.1); float n = texture(tN3, w * vec3(.0026, .0034, .0026)).r; if (far > 0.) n = mix(n, mix(texture(tN3, w * vec3(.00083, .0011, .00083)).r * .8 + .1, .52, smoothstep(.55, 1., far)), smoothstep(0., .5, far)); float d = h + (n - .52) * 3.1; if (d <= 0.) return 0.; d = min(d, 1.);
  if (fine) { vec4 m = texture(tN3, w * .0113); d -= (m.g * .62 + m.b * .38) * .62 * (1. - d * .75); }
  return max(d, 0.);
}
void main(){
  float z = 0.; vec2 e = .25 / uLowRes; for (int i = 0; i < 4; i++) z = max(z, textureLod(tDepth, vUv + vec2(i & 1, i >> 1) * e * 2. - e, 0.).r);
  vec4 q = uInvVP * vec4(vUv * 2. - 1., 1., 1.); vec3 d = normalize(q.xyz / q.w - uCam); float far = 60000.;
  if (z < 1.) { q = uInvVP * vec4(vec3(vUv, z) * 2. - 1., 1.); far = distance(q.xyz / q.w, uCam); }
  float t = 0.; vec3 col = vec3(0.); float T = 1., mt = 0., mw = 0.;
  if (uCam.y > HI) t = d.y < -1e-4 ? (HI - uCam.y) / d.y : 1e9;
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))) + uFrame * .61803399);
  float c = dot(d, uSun), ph = mix(hg(c, .72), hg(c, -.18), .55) * 4.2, ph2 = hg(c, .28) * 6.;
 
  if (t < far && t < 42000. && T > .015) {
    t += j * (10. + t * .02); float n = uSteps; bool hop = false;
    for (float i = 0.; i < n; i++) {
      if (t > far || T < .015 || t > 45000.) break;
      vec3 p = uCam + d * t; if (p.y > HI + 1. && d.y >= 0.) break; if (p.y < LO - 460.) break;
      float H = topAt(p.xz), fr = smoothstep(1800., 26000., t), s = dens(p, H, t < 4200., fr), st = 9. + t * .016;
      if (s > .001) {
        float k = s * .030, tau = 0.; vec3 l = p; float ls = 16.;
        for (int a = 0; a < 4; a++) { l += uSun * ls; tau += dens(l, a < 2 ? H : topAt(l.xz), false, fr) * ls * .030; ls *= 2.3; }
        float dep = clamp((H - p.y) / 150. + .28, 0., 1.);
        float shd = mix(.05, 1., smoothstep(-70., 60., p.y - textureLod(tShade, (p.xz - vec2(-20480., -32000.)) / 40960., 0.).r)); vec3 S = uSunC * term(p.y) * shd * (exp(-tau) * ph + exp(-tau * .22) * .42 * ph2) * (1. - .55 * exp(-s * 5.)) * .95 + mix(uUp * .95 + uSide * .4, uLow * .6, dep * dep);
        float a = 1. - exp(-k * st); col += T * a * S; mt += T * a * t; mw += T * a; T *= 1. - a; t += st;
      } else { float gap = p.y - H - 95.; if (gap > st * .3) { t += max(st, gap * .55 / max(.14, -d.y + .12)); hop = true; } else if (hop) { t += st * (j - .5); hop = false; t += st * .5; } else t += st; }
    }
  }
  float m = mw > .001 ? mt / mw : min(far, 20000.);
  if (mw > .001) { float a = 1. - exp(-air(uCam, d, m)); col = mix(col, hazeCol(d) * (1. - T), a); }
  // Past the last step below the horizon there is only more cloud, lost in haze
  if (z >= 1. && d.y < .004 && T > .015 && uCam.y > 760.) { float k = T * smoothstep(.004, -.012, d.y); col += hazeCol(d) * k; T -= k; }
  vec4 now = vec4(col, T);
  // What is close by (the bird) has no cloud before it, and must not take over what was seen there a moment ago
  if (uKeep > 0. && (far > 60. || mw > .001)) { vec3 wp = uCam + d * m; vec4 h = uPrev * vec4(wp, 1.); vec2 uv = h.xy / h.w * .5 + .5; if (h.w > 0. && all(greaterThan(uv, vec2(0.))) && all(lessThan(uv, vec2(1.)))) { vec4 old = textureLod(tHist, uv, 0.); float df = abs(old.a - now.a); now = mix(now, old, uKeep * (1. - smoothstep(.55, 1., df) * .8)); } }
  o = now; oI = vec4(m, far, 0., 1.);
}`,t1=`out vec4 o; uniform float uZ;
vec3 hh(vec3 p, float n){ p = mod(p, n); p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float wo(vec3 p, float n){ p *= n; vec3 i = floor(p), f = p - i; float m = 1.; for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) for (int z = -1; z < 2; z++) { vec3 g = vec3(x, y, z), r = g + hh(i + g, n) - f; m = min(m, dot(r, r)); } return 1. - sqrt(m); }
float pe(vec3 p, float n){ p *= n; vec3 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6. - 15.) + 10.); float v[8]; for (int k = 0; k < 8; k++) { vec3 c = vec3(k & 1, (k >> 1) & 1, k >> 2); v[k] = dot(hh(i + c, n) * 2. - 1., f - c); } return mix(mix(mix(v[0], v[1], u.x), mix(v[2], v[3], u.x), u.y), mix(mix(v[4], v[5], u.x), mix(v[6], v[7], u.x), u.y), u.z); }
void main(){ vec3 p = vec3(vUv, uZ); float f = 0., a = 1., n = 4.; for (int i = 0; i < 5; i++) { f += a * pe(p + float(i) * .17, n); a *= .52; n *= 2.; } f = clamp(f * .72 + .5, 0., 1.);
  float w = wo(p, 5.) * .62 + wo(p, 11.) * .26 + wo(p, 23.) * .12, w2 = wo(p, 9.) * .62 + wo(p, 18.) * .26 + wo(p, 34.) * .12;
  o = vec4(clamp((f - (1. - w) * .72) / (1. - (1. - w) * .72) * 1.25, 0., 1.), 1. - w2, 1. - wo(p, 30.), f); }`;async function n1(e,t=128){let{Pass:r}=await E_(async()=>{let{Pass:e}=await Promise.resolve().then(()=>a0);return{Pass:e}},void 0,import.meta.url),i=new mr(t,t,t,{format:E,type:d,minFilter:c,magFilter:c,depthBuffer:!1,generateMipmaps:!1}),a=i.texture;a.wrapS=a.wrapT=a.wrapR=n;let o=new r(t1,{uZ:{value:0}});for(let n=0;n<t;n++)o.mat.uniforms.uZ.value=(n+.5)/t,e.setRenderTarget(i,n),e.render(o.scene,r.cam);e.setRenderTarget(null),X.tN3.value=a}var r1={rooms:[{name:`hall`,c:[0,40,30],r:470,h:[-25,105,-48]},{name:`army`,c:[0,-10,950],r:240,h:[0,-28,1086]},{name:`gold`,c:[600,-20,735],r:190,h:[600,16,735]},{name:`bells`,c:[835,6,330],r:110,h:[835,-8,330]},{name:`child`,c:[760,4,-48],r:60,h:[769,4,-49]},{name:`tree`,c:[640,-60,-470],r:330,h:[640,-22,-442]},{name:`rift`,c:[0,-300,-560],r:330,h:[-14,-300,-545]},{name:`fire`,c:[-440,-590,-790],r:190,h:[-440,-622,-790]},{name:`dragons`,c:[-770,-320,-430],r:180,h:[-770,-372,-430]},{name:`stars`,c:[-850,0,150],r:230,h:[-850,-50,150]},{name:`faces`,c:[-570,80,700],r:190,h:[-570,96,700]},{name:`bed`,c:[10,-650,-760],r:290,h:[16,-664,-700]}],ways:[{a:0,b:1,kind:1,p:[[0,-12,330,48],[0,-11.4,336.9,48.6],[0,-10.6,345.8,49.5],[0,-9.6,356.3,50.5],[0,-8.5,368.1,51.7],[0,-7.3,380.9,53],[0,-6.1,394.4,54.3],[0,-4.9,408.1,55.5],[0,-3.7,421.9,56.7],[0,-2.6,435.2,57.8],[0,-1.6,447.9,58.8],[0,-.7,459.6,59.5],[0,0,470,60],[0,.8,483.7,60.3],[0,1.3,496.3,60.1],[0,1.7,507.9,59.6],[0,1.9,518.8,58.9],[0,2,529.2,58.1],[0,2,539.4,57.2],[0,2,549.6,56.5],[0,2,560,56],[0,2,571.9,55.6],[0,1.8,583.4,55.4],[0,1.6,594.7,55.2],[0,1.3,605.8,55],[0,1,617,54.8],[0,.5,628.3,54.5],[0,0,640,54],[0,-.7,652.1,53.3],[0,-1.5,664.5,52.5],[0,-2.4,677.1,51.5],[0,-3.4,689.7,50.5],[0,-4.3,702.1,49.5],[0,-5.2,714.3,48.7],[0,-6,726,48],[0,-6.8,739.9,47.4],[0,-7.6,754.3,47],[0,-8.4,768.4,46.6],[0,-9,781.3,46.4],[0,-9.6,792.1,46.2],[0,-10,800,46]]},{a:1,b:2,kind:1,p:[[190,-30,930,30],[197.7,-29.8,929,29.5],[208,-29.6,927.8,28.8],[220.2,-29.4,926.4,27.9],[233.8,-29.1,924.7,27],[248.1,-28.8,922.7,26.1],[262.7,-28.5,920.5,25.2],[276.8,-28.3,917.9,24.5],[290,-28,915,24],[301.2,-27.8,912.1,23.7],[312.6,-27.5,909,23.4],[324.1,-27.3,905.7,23.3],[335.5,-27,902.2,23.1],[346.9,-26.8,898.4,23.1],[358.1,-26.5,894.3,23.2],[369.1,-26.3,889.8,23.3],[379.8,-26.1,885.1,23.6],[390,-26,880,24],[401.5,-25.9,873.3,24.7],[413.3,-25.9,865.4,25.6],[425,-25.9,856.7,26.8],[436.3,-25.9,847.8,28],[446.7,-25.9,839.2,29.2],[456.1,-26,831.4,30.4],[464,-26,824.8,31.3],[470,-26,820,32]]},{a:2,b:0,kind:2,p:[[490,-46,640,36],[486.5,-46.1,633.4,35.5],[481.9,-46.3,624.9,34.8],[476.6,-46.5,614.8,33.9],[470.6,-46.8,603.4,33],[464.1,-47,591.3,32],[457.2,-47.2,578.6,31],[450.3,-47.5,565.7,30.1],[443.3,-47.7,553.1,29.2],[436.5,-47.9,541.1,28.5],[430,-48,530,28],[423.7,-48.1,519.6,27.6],[417.3,-48.2,509.3,27.4],[410.9,-48.2,499.1,27.2],[404.4,-48.2,489,27.1],[397.8,-48.3,479.1,27.1],[391.2,-48.2,469.2,27.2],[384.7,-48.2,459.3,27.3],[378.1,-48.2,449.5,27.5],[371.5,-48.1,439.8,27.7],[365,-48,430,28],[358.5,-47.9,420.3,28.3],[352,-47.8,410.5,28.8],[345.5,-47.7,400.8,29.2],[339,-47.5,391.2,29.8],[332.4,-47.4,381.6,30.4],[325.9,-47.2,372,31],[319.4,-47,362.6,31.7],[312.9,-46.7,353.3,32.4],[306.5,-46.4,344.1,33.2],[300,-46,335,34],[292.5,-45.5,324.7,35],[284.5,-44.8,313.8,36.1],[276.2,-44.1,302.8,37.4],[268,-43.3,291.9,38.7],[260,-42.5,281.4,40],[252.6,-41.7,271.7,41.3],[245.9,-41,263,42.4],[240.3,-40.4,255.7,43.3],[236,-40,250,44]]},{a:2,b:3,kind:0,p:[[690,8,600,32],[694.9,8.4,594.6,31.5],[701.4,9,587.8,30.7],[709.1,9.7,579.6,29.7],[717.7,10.4,570.5,28.7],[726.9,11.3,560.6,27.6],[736.3,12,550.3,26.6],[745.7,12.7,539.8,25.6],[754.6,13.3,529.4,24.8],[762.9,13.8,519.4,24.3],[770,14,510,24],[777.1,14,499.5,24.1],[784.1,13.7,488.3,24.5],[790.7,13.3,476.7,25.2],[797,12.7,465.1,26],[802.9,12.1,453.8,27],[808.1,11.4,443.3,27.9],[812.8,10.8,434,28.8],[816.8,10.3,426,29.5],[820,10,420,30]]},{a:3,b:4,kind:3,p:[[840,6,240,28],[840,6.3,233.1,27.5],[840.2,6.9,223.8,26.9],[840.5,7.5,212.8,26.1],[840.6,8.1,200.6,25.2],[840.6,8.8,187.7,24.3],[840.2,9.3,174.6,23.4],[839.4,9.8,161.9,22.6],[838,10,150,22],[836,10.1,138.6,21.5],[833.7,10,126.9,21.1],[831,9.8,115.2,20.7],[827.9,9.5,103.5,20.4],[824.4,9.2,92,20.1],[820.6,8.8,80.8,19.8],[816.5,8.4,70.1,19.4],[812,8,60,19],[805.9,7.5,48.9,18.5],[798.7,6.9,38.2,17.8],[790.8,6.2,27.8,17.2],[782.9,5.5,18.1,16.6],[775.4,4.9,9.1,16],[768.9,4.4,1,15.4],[764,4,-6,15],[757.5,3.8,-22.1,14.3],[757,4,-30,14]]},{a:4,b:5,kind:3,p:[[757,4,-66,14],[759.4,4.3,-73.5,14.6],[764,4,-92,16],[766.4,3.7,-101.1,16.8],[769.6,3.4,-112,17.8],[773.3,3.1,-124.2,19],[776.8,2.6,-137.5,20.2],[779.7,2,-151.4,21.3],[781.6,1.1,-165.7,22.3],[782,0,-180,23],[781.2,-1.1,-191.3,23.3],[779.8,-2.3,-203.2,23.5],[777.7,-3.7,-215.4,23.5],[775.1,-5.2,-227.9,23.5],[772,-6.8,-240.6,23.4],[768.5,-8.5,-253.3,23.4],[764.6,-10.3,-265.8,23.4],[760.4,-12.1,-278.1,23.6],[756,-14,-290,24],[751.4,-15.8,-300.9,24.6],[745.8,-17.9,-312.2,25.3],[739.6,-20.2,-323.9,26.1],[733.1,-22.5,-335.5,27.1],[726.4,-24.9,-346.9,28.1],[719.8,-27.2,-357.7,29],[713.6,-29.3,-367.7,30],[708.1,-31.2,-376.6,30.8],[703.5,-32.8,-384.1,31.5],[700,-34,-390,32]]},{a:5,b:0,kind:0,p:[[590,215,-410,32],[585.2,218.2,-406,31.6],[579.2,222.6,-400.9,31.2],[572.2,227.9,-395,30.6],[564.3,233.8,-388.2,29.9],[555.7,240.1,-381,29.2],[546.7,246.5,-373.3,28.5],[537.3,252.9,-365.4,27.8],[527.7,258.8,-357.5,27.2],[518.2,264.2,-349.7,26.7],[508.9,268.6,-342.1,26.3],[500,272,-335,26],[490.4,274.7,-327.5,25.8],[480.8,276.7,-320.1,25.7],[471.1,278.1,-312.7,25.6],[461.2,278.9,-305.2,25.6],[451.3,279.3,-297.8,25.6],[441.2,279.1,-290.4,25.8],[431.1,278.6,-282.9,26.1],[420.8,277.7,-275.3,26.6],[410.4,276.5,-267.7,27.2],[400,275,-260,28],[390.8,273.3,-253.3,28.9],[381,271,-246,30],[370.6,268.1,-238.5,31.4],[360,264.9,-230.7,32.9],[349.3,261.3,-223,34.5],[338.8,257.7,-215.3,36.1],[328.5,254,-207.9,37.8],[318.9,250.5,-200.9,39.3],[310,247.2,-194.5,40.8],[302.1,244.2,-188.8,42.1],[295.3,241.8,-183.9,43.2],[290,240,-180,44]]},{a:5,b:6,kind:0,p:[[570,-372,-500,32],[563.9,-373.2,-503,31.7],[556.4,-374.9,-506.7,31.3],[547.7,-377,-511.2,30.9],[537.9,-379.3,-516.2,30.4],[527.3,-381.7,-521.6,29.9],[515.9,-384.3,-527.4,29.3],[504,-386.9,-533.3,28.7],[491.7,-389.4,-539.2,28.1],[479.1,-391.8,-545.1,27.6],[466.5,-393.9,-550.7,27.1],[454,-395.7,-556,26.7],[441.8,-397.1,-560.8,26.3],[430,-398,-565,26],[419.2,-398.4,-568.5,25.8],[408.1,-398.5,-571.8,25.6],[396.9,-398.3,-574.9,25.5],[385.5,-397.9,-577.9,25.4],[373.9,-397.3,-580.7,25.3],[362.3,-396.5,-583.4,25.3],[350.6,-395.6,-585.9,25.3],[338.9,-394.6,-588.3,25.3],[327.2,-393.5,-590.6,25.3],[315.6,-392.3,-592.7,25.4],[304,-391.2,-594.7,25.5],[292.5,-390.1,-596.6,25.6],[281.2,-389,-598.3,25.8],[270,-388,-600,26],[258,-386.9,-601.6,26.3],[245.8,-385.8,-603,26.6],[233.5,-384.5,-604.2,27],[221.1,-383.2,-605.2,27.5],[208.8,-381.9,-606.1,28],[196.7,-380.5,-606.9,28.5],[184.6,-379.1,-607.5,29],[172.9,-377.8,-608,29.6],[161.4,-376.5,-608.5,30.1],[150.3,-375.2,-608.9,30.6],[139.7,-374,-609.3,31.1],[129.5,-373,-609.6,31.6],[120,-372,-610,32],[105.3,-370.6,-610.5,32.6],[91.2,-369.5,-610.7,33.2],[77.9,-368.4,-610.7,33.8],[65.6,-367.5,-610.6,34.4],[54.5,-366.7,-610.4,34.9],[44.8,-366,-610.2,35.3],[36.5,-365.5,-610.1,35.7],[30,-365,-610,36]]},{a:11,b:7,kind:4,p:[[-60,-630,-800,40],[-67.8,-629.6,-800.5,39.4],[-78.2,-629.2,-801.4,38.5],[-90.6,-628.7,-802.3,37.5],[-104.4,-628.1,-803.4,36.3],[-118.8,-627.5,-804.4,35.1],[-133.4,-626.7,-805.2,34],[-147.3,-625.9,-805.8,32.9],[-160,-625,-806,32],[-171.8,-624,-805.8,31.1],[-183.4,-622.9,-805.3,30.2],[-194.9,-621.7,-804.6,29.2],[-206.3,-620.4,-803.7,28.3],[-217.4,-619,-802.7,27.6],[-228.4,-617.7,-801.7,27.1],[-239.3,-616.3,-800.8,26.8],[-250,-615,-800,27],[-262.7,-613.4,-799.2,27.8],[-275.9,-611.6,-798.4,29.3],[-289.2,-609.8,-797.5,31.2],[-301.8,-608,-796.7,33.2],[-313.3,-606.4,-796,35.2],[-322.9,-605,-795.4,36.9],[-330,-604,-795,38]]},{a:7,b:8,kind:4,p:[[-510,-560,-700,34],[-514.3,-557.1,-695.2,33.5],[-519.7,-553.6,-689.1,32.9],[-526,-549.5,-681.9,32.1],[-533.2,-544.9,-673.9,31.3],[-541,-539.8,-665.2,30.3],[-549.1,-534.5,-656,29.4],[-557.5,-528.8,-646.5,28.5],[-566,-522.9,-637,27.7],[-574.4,-517,-627.6,27],[-582.4,-511,-618.5,26.4],[-590,-505,-610,26],[-596.8,-499.4,-602.4,25.8],[-603.7,-493.3,-594.5,25.7],[-610.8,-487,-586.6,25.7],[-618,-480.4,-578.5,25.8],[-625.1,-473.6,-570.5,25.9],[-632.2,-466.9,-562.5,26.1],[-639.1,-460.1,-554.7,26.4],[-645.9,-453.5,-547,26.7],[-652.5,-447.1,-539.7,27],[-658.7,-441,-532.7,27.3],[-664.6,-435.3,-526.1,27.7],[-670,-430,-520,28],[-678.7,-421.6,-510.3,28.7],[-686.7,-413.6,-501.3,29.6],[-694.1,-406.3,-493.1,30.6],[-700.7,-399.6,-485.8,31.6],[-706.4,-393.7,-479.5,32.6],[-711.2,-388.8,-474.2,33.4],[-715,-385,-470,34]]},{a:8,b:7,kind:4,p:[[-770,-500,-430,40],[-769.2,-505.2,-436.2,39.5],[-768.3,-512.8,-444.5,38.9],[-767,-521.3,-454.7,38.1],[-764.9,-529.5,-466.6,37.1],[-762,-536,-480,36],[-759.8,-539,-489.2,35.1],[-757.4,-541.5,-499.2,34.1],[-754.8,-543.7,-509.9,33],[-751.9,-545.6,-521.3,31.8],[-748.6,-547.3,-533,30.7],[-744.7,-548.9,-545.2,29.6],[-740.2,-550.4,-557.5,28.7],[-735,-552,-570,28],[-730.7,-553.1,-579.3,27.6],[-726,-554.2,-589.1,27.3],[-720.9,-555.1,-599.1,27],[-715.5,-556,-609.4,26.8],[-709.9,-556.8,-619.8,26.6],[-703.9,-557.7,-630.2,26.5],[-697.8,-558.5,-640.6,26.5],[-691.5,-559.3,-650.9,26.5],[-685.1,-560.1,-660.9,26.6],[-678.6,-561,-670.7,26.8],[-672,-562,-680,27],[-664.2,-563.2,-690.2,27.4],[-655.5,-564.5,-700.7,28],[-646.2,-565.8,-711.3,28.7],[-636.6,-567.2,-721.8,29.6],[-627.1,-568.6,-731.9,30.4],[-617.8,-570,-741.4,31.3],[-609.2,-571.2,-750.2,32.2],[-601.5,-572.3,-758.1,32.9],[-595,-573.3,-764.7,33.5],[-590,-574,-770,34]]},{a:8,b:6,kind:1,p:[[-640,-330,-445,32],[-633.5,-329.5,-446.4,31.7],[-625.5,-328.9,-448.1,31.2],[-616.3,-328.2,-450.1,30.7],[-605.9,-327.4,-452.3,30.1],[-594.7,-326.5,-454.7,29.4],[-582.6,-325.6,-457.3,28.7],[-570,-324.6,-460,28],[-557,-323.6,-462.8,27.3],[-543.7,-322.6,-465.7,26.6],[-530.4,-321.6,-468.6,25.9],[-517.2,-320.7,-471.5,25.3],[-504.3,-319.7,-474.4,24.8],[-491.8,-318.8,-477.3,24.3],[-480,-318,-480,24],[-468.6,-317.2,-482.7,23.7],[-457.2,-316.4,-485.5,23.5],[-445.9,-315.7,-488.4,23.4],[-434.6,-314.9,-491.4,23.3],[-423.3,-314.2,-494.3,23.2],[-412,-313.5,-497.3,23.2],[-400.6,-312.8,-500.3,23.3],[-389.3,-312,-503.3,23.3],[-377.9,-311.3,-506.2,23.4],[-366.4,-310.7,-509.2,23.5],[-354.9,-310,-512,23.6],[-343.4,-309.3,-514.8,23.7],[-331.7,-308.6,-517.4,23.9],[-320,-308,-520,24],[-308,-307.4,-522.5,24.2],[-295.7,-306.7,-525,24.3],[-283.2,-306,-527.5,24.6],[-270.4,-305.4,-530,24.8],[-257.6,-304.7,-532.5,25.1],[-244.7,-304.1,-534.9,25.3],[-231.9,-303.5,-537.2,25.6],[-219.2,-302.9,-539.4,25.9],[-206.7,-302.3,-541.5,26.3],[-194.5,-301.8,-543.5,26.6],[-182.6,-301.3,-545.4,26.9],[-171.2,-300.8,-547.1,27.3],[-160.3,-300.4,-548.7,27.6],[-150,-300,-550,28],[-134.5,-299.5,-551.7,28.6],[-119.4,-299.1,-552.9,29.3],[-104.8,-298.8,-553.7,30.1],[-91,-298.6,-554.2,30.9],[-78.1,-298.4,-554.5,31.6],[-66.3,-298.3,-554.6,32.4],[-55.9,-298.2,-554.7,33],[-47.1,-298.1,-554.8,33.6],[-40,-298,-555,34]]},{a:8,b:9,kind:0,p:[[-800,-235,-330,34],[-802.7,-231.3,-324.9,33.7],[-806.1,-226.8,-318.5,33.3],[-810.1,-221.5,-310.9,32.9],[-814.7,-215.6,-302.5,32.4],[-819.6,-209.2,-293.3,31.9],[-824.8,-202.3,-283.6,31.3],[-830.2,-195.1,-273.5,30.7],[-835.5,-187.7,-263.2,30.1],[-840.8,-180,-252.8,29.6],[-845.7,-172.4,-242.7,29.1],[-850.4,-164.8,-232.9,28.7],[-854.5,-157.3,-223.6,28.3],[-858,-150,-215,28],[-861.3,-142,-206.2,27.8],[-864.2,-133.5,-197.3,27.6],[-866.9,-124.6,-188.5,27.5],[-869.3,-115.6,-179.8,27.5],[-871.5,-106.4,-171.2,27.5],[-873.5,-97.2,-162.8,27.5],[-875.3,-88.2,-154.6,27.6],[-876.9,-79.4,-146.6,27.6],[-878.3,-71.1,-138.9,27.7],[-879.7,-63.4,-131.6,27.8],[-880.9,-56.3,-124.6,27.9],[-882,-50,-118,28],[-883.7,-39.4,-106.4,28.1],[-884.5,-30.6,-96.5,28.1],[-884.8,-23.5,-87.8,28.3],[-884.6,-17.9,-79.6,28.5],[-884.3,-13.4,-71.2,29.1],[-884,-10,-62,30],[-883.5,-8,-49,32],[-882.6,-8.6,-34.7,34.7],[-881.6,-10.6,-20.6,37.6],[-880.6,-12.8,-8.5,40.2],[-880,-14,0,42]]},{a:9,b:0,kind:0,p:[[-700,6,130,44],[-693.3,6.6,127.6,43],[-684.5,7.6,124.3,41.5],[-674.1,8.7,120.4,39.8],[-662.4,10,116,37.9],[-649.9,11.2,111.5,35.9],[-637,12.4,107,34],[-624.1,13.3,102.7,32.3],[-611.7,13.9,99,30.9],[-600,14,96,30],[-587.5,13.6,93.5,29.4],[-575,12.7,91.5,29],[-562.5,11.5,90,28.9],[-550,10,88.8,29],[-537.5,8.4,87.7,29.4],[-525,6.8,86.6,30],[-512.5,5.3,85.4,30.9],[-500,4,84,32],[-486.8,2.8,82.3,33.6],[-472.7,1.7,80.3,35.8],[-458.1,.5,78.3,38.4],[-443.8,-.6,76.3,41.1],[-430.2,-1.7,74.3,43.9],[-418,-2.6,72.6,46.4],[-407.7,-3.4,71.1,48.5],[-400,-4,70,50]]},{a:9,b:10,kind:0,p:[[-820,-8,300,40],[-818.6,-6.1,307,39.3],[-817,-3.5,315.8,38.4],[-815.2,-.4,326.2,37.3],[-813.2,3.1,337.9,36.1],[-810.9,6.8,350.6,34.7],[-808.4,10.7,363.9,33.4],[-805.5,14.4,377.6,32.1],[-802.2,18,391.4,30.8],[-798.6,21.2,404.9,29.7],[-794.5,23.9,417.9,28.7],[-790,26,430,28],[-785.3,27.4,440.7,27.5],[-780.1,28.6,451.6,27.1],[-774.4,29.6,462.5,26.7],[-768.3,30.3,473.5,26.5],[-761.9,30.8,484.5,26.3],[-755.3,31.1,495.3,26.2],[-748.5,31.3,506,26.2],[-741.7,31.3,516.5,26.2],[-734.8,31.1,526.7,26.3],[-728,30.8,536.5,26.5],[-721.4,30.5,546,26.7],[-715,30,555,27],[-707.2,29.1,565.5,27.5],[-698.8,27.8,575.9,28.3],[-690.1,26.2,586.1,29.2],[-681.4,24.3,596,30.3],[-672.8,22.3,605.3,31.4],[-664.6,20.2,614,32.6],[-657,18.3,622,33.6],[-650.2,16.5,629.1,34.6],[-644.5,15,635.1,35.4],[-640,14,640,36]]},{a:10,b:0,kind:0,p:[[-480,-8,610,36],[-476,-8,604,35.3],[-470.7,-8,596,34.4],[-464.4,-7.9,586.7,33.3],[-457.3,-7.9,576.2,32.1],[-449.8,-7.9,564.9,30.8],[-442.1,-7.9,553.3,29.6],[-434.4,-7.9,541.7,28.5],[-426.9,-7.9,530.5,27.6],[-420,-8,520,27],[-413.6,-8.1,510.1,26.6],[-407.4,-8.3,500.4,26.3],[-401.4,-8.4,490.7,26],[-395.4,-8.6,481.1,25.9],[-389.3,-8.9,471.4,26],[-383,-9.1,461.5,26.2],[-376.5,-9.4,451.3,26.6],[-369.5,-9.7,440.9,27.2],[-362,-10,430,28],[-355.1,-10.3,420.3,29],[-347.4,-10.7,409.7,30.2],[-339.1,-11.1,398.5,31.7],[-330.5,-11.5,386.8,33.4],[-321.7,-11.9,375.2,35.2],[-313.1,-12.3,363.7,37],[-304.8,-12.8,352.7,38.7],[-297.1,-13.1,342.6,40.4],[-290.2,-13.5,333.6,41.9],[-284.5,-13.8,325.9,43.1],[-280,-14,320,44]]},{a:10,b:0,kind:1,p:[[-520,196,630,32],[-516,198,624.7,31.7],[-511,200.7,618.1,31.2],[-505.2,203.9,610.5,30.7],[-498.6,207.5,601.9,30],[-491.5,211.4,592.6,29.4],[-483.9,215.5,582.6,28.7],[-476,219.7,572.3,28],[-468,223.8,561.6,27.3],[-459.9,227.8,550.9,26.6],[-451.9,231.5,540.2,26.1],[-444.2,234.9,529.7,25.6],[-436.8,237.7,519.6,25.2],[-430,240,510,25],[-423,241.9,500.1,24.9],[-416.2,243.5,490.2,24.7],[-409.5,244.7,480.5,24.7],[-403,245.7,470.7,24.7],[-396.5,246.4,461,24.8],[-390,246.9,451.3,24.9],[-383.5,247.1,441.4,25.2],[-377,247.2,431.5,25.5],[-370.5,247.1,421.4,26],[-363.8,246.8,411.2,26.5],[-357,246.5,400.7,27.2],[-350,246,390,28],[-343.7,245.4,380.3,28.9],[-336.9,244.5,369.8,29.9],[-329.8,243.4,358.8,31.2],[-322.4,242.1,347.4,32.6],[-314.9,240.6,335.7,34.1],[-307.4,239,324.1,35.6],[-300,237.4,312.5,37.2],[-292.8,235.7,301.3,38.8],[-285.9,234.1,290.5,40.3],[-279.4,232.5,280.4,41.7],[-273.5,231.1,271.1,43.1],[-268.2,229.8,262.8,44.2],[-263.7,228.8,255.7,45.2],[-260,228,250,46]]},{a:1,b:10,kind:1,p:[[-190,-30,930,30],[-197.2,-29.7,929.3,29.6],[-206.5,-29.2,928.6,29.1],[-217.5,-28.7,927.9,28.5],[-229.8,-28.1,927,27.7],[-243.1,-27.5,925.9,27],[-257,-26.8,924.6,26.3],[-271,-26.1,922.9,25.5],[-284.7,-25.4,920.8,24.9],[-297.9,-24.7,918.2,24.4],[-310,-24,915,24],[-321.5,-23.3,911.2,23.7],[-333.1,-22.4,907,23.5],[-344.7,-21.6,902.2,23.2],[-356.2,-20.7,897.1,23.1],[-367.5,-19.8,891.6,23],[-378.6,-18.9,885.7,23],[-389.5,-18,879.6,23.1],[-400.1,-17.2,873.2,23.3],[-410.3,-16.6,866.7,23.6],[-420,-16,860,24],[-430.6,-15.5,851.8,24.7],[-441.3,-15.1,842.4,25.7],[-451.9,-14.8,832.2,27],[-462,-14.6,821.8,28.3],[-471.6,-14.4,811.4,29.7],[-480.4,-14.3,801.7,31],[-488.2,-14.2,792.9,32.3],[-494.8,-14.1,785.5,33.3],[-500,-14,780,34]]},{a:0,b:4,kind:0,p:[[400,-12,-36,50],[408.1,-11.4,-36.9,48.1],[419.2,-10.5,-38.1,45.6],[432.5,-9.5,-39.5,42.5],[447,-8.3,-41.1,39.2],[461.9,-7.1,-42.7,35.8],[476.3,-6,-44.1,32.4],[489.3,-4.9,-45.3,29.5],[500,-4,-46,27],[515.8,-2.5,-46.3,23.3],[527.8,-1.1,-45.6,20.3],[537.8,0,-44.6,18],[548,1,-44,16],[563.4,2,-43.9,13.9],[577.9,2.6,-43.9,12.4],[588,3,-44,11.5]]}]},i1=r1.rooms,a1=r1.ways,o1=i1.length+a1.length,[s1,c1,l1,u1,d1,f1,p1,m1,h1,g1,_1,v1]=i1.map((e,t)=>t),y1={x:0,y:-706,z:-986},b1={a:282,b:318,z:46,end:-250},x1=(e,t)=>(e/b1.a)**2+((t-b1.z)/b1.b)**2<1.55&&t>b1.end,S1={x:573,y:-5,z:-48},C1=[1,.47,.17],w1=[{s:[0,0,0,0],c:[1,.5,.2]},{s:[1,0,0,0],c:[1,.44,.15]},{s:[.35,0,0,0],c:[1.15,.6,.2]},{s:[0,.35,0,.6],c:[.085,.24,.5],base:.1},{s:[0,1,0,0],c:[.3,.62,1],base:.2},{s:[0,0,0,.4],c:[.95,.56,.22]},{s:[0,0,0,0],c:[1,.42,.13]},{s:[0,0,1,0],c:[1.5,.36,.06],base:.42},{s:[.5,0,0,0],c:[.42,.95,.52]},{s:[0,0,0,1],c:[.12,.95,.52],base:.1},{s:[.8,0,0,0],c:[1,.52,.2]},{s:[0,0,0,0],c:[1,.42,.14]}],T1=[{s:[0,0,0,.3],c:C1},{s:[1,0,0,0],c:C1},{s:[0,0,0,1],c:[1,.36,.14]},{s:[0,1,0,0],c:[.25,.6,1]},{s:[0,0,1,0],c:[1.35,.36,.08],base:.16}],E1=[...w1,...a1.map(e=>T1[e.kind])],e0={uSkyC:{value:new U(.3,.46,.72)},uWarmC:{value:new U(0,0,0)},uPt:{value:Array.from({length:8},()=>new lr(0,-9999,0,1))},uPtC:{value:Array.from({length:8},()=>new B)},uZone:{value:E1.map(e=>new lr(-99,9999,e.base??0,1))},uFireC:{value:E1.map(e=>new lr(...e.c,0))},uStyle:{value:E1.map(e=>new lr(...e.s))},uCry:{value:new lr(0,0,0,0)},uCryC:{value:new U(0,0,0)},uWatch:{value:new lr(34,0,60,0)},tLast:{value:null},uLastVP:{value:new H},tStuff:{value:null},tAir:{value:null},uAirN:{value:new lr(1,1,1,16)},uAirLo:{value:new B},uPtN:{value:0}},t0={...X,...e0},n0=`
uniform vec4 uZone[${o1}], uFireC[${o1}], uStyle[${o1}];
float burns(int z, float arr){ vec4 q = uZone[z]; float a = smoothstep(arr - 2., arr + 16., q.x), b = smoothstep(q.y - 2., q.y + 16., arr); float edge = exp(-sq((q.x - arr - 12.) / 16.)) + exp(-sq((arr - q.y - 12.) / 16.)); return max(q.z, max(a, b)) * q.w + .9 * edge * max(a, b); }
`,r0=`
uniform mediump sampler3D tAir; uniform vec4 uAirN; uniform vec3 uAirLo;
vec4 airlight(vec3 p){ vec4 c = textureLod(tAir, (p - uAirLo) / (uAirN.w * uAirN.xyz), 0.); return vec4(c.xyz * 2. - 1., c.w * c.w * 3.4); }
`,i0=`
precision highp sampler2DArray;
uniform vec3 uSkyC, uWarmC; uniform vec4 uPt[8]; uniform vec3 uPtC[8]; uniform int uPtN; uniform sampler2D tLast; uniform mat4 uLastVP; uniform sampler2DArray tStuff;
uniform vec4 uCry; uniform vec3 uCryC;
// The ring of a cry on what it passes
vec3 cry(vec3 P, vec3 N){ if (uCryC.b <= 0.) return vec3(0.); vec3 d = P - uCry.xyz; float l = length(d), x = l - uCry.w; return uCryC * (exp(-sq(x / 2.2)) + .22 * exp(-max(0., -x) / 16.) * step(x, 0.)) * (.25 + .75 * max(0., dot(N, -d / max(l, .1)))) / (1. + l * .012); }
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
// Whether something stands between the lamp and this point, judged by what the eye saw a moment ago
float shaded(vec3 P, vec3 N){ vec3 a = P + N * .10, d = uLamp - a; float L = length(d), s = 1.; if (L < 1.6) return 1.; float e = (L - 1.3) / L, j = ign(gl_FragCoord.xy); vec4 c0 = uLastVP * vec4(a, 1.), c1 = uLastVP * vec4(a + d * e, 1.); float hit = 0.;
  for (int i = 0; i < 14; i++) { float t = (float(i) + j) / 14.; t *= t * .4 + .6; vec4 c = mix(c0, c1, t); if (c.w < .3) break; vec2 q = c.xy / c.w * .5 + .5; if (any(lessThan(q, vec2(0.))) || any(greaterThan(q, vec2(1.)))) break; float z = textureLod(tLast, q, 0.).r, g = c.w - z, m = .06 + c.w * .012; if (g > m && g < 2.4 + L * .06) { vec3 at = mix(a, a + d * e, t), oc = uCam + (at - uCam) * (z / c.w); if (dot(oc - uLamp, oc - uLamp) > 3.4) hit += 1.; } }
  return 1. - clamp(hit * .5, 0., 1.); }
vec3 lampOn(vec3 P, vec3 N, vec3 V, float wrap, float gloss, float spec, out float f){ vec3 l = uLamp - P; float d2 = dot(l, l); f = sq(max(0., 1. - sq(d2 / (uLampR * uLampR)))) / (d2 + 26.); if (f * uLampC.r < .0004) return vec3(0.); l *= inversesqrt(d2); float nl = dot(N, l), k = max(0., (nl + wrap) / (1. + wrap)); float e = f * uLampC.r, s = k > 0. && e > .05 ? mix(1., shaded(P, N), smoothstep(.05, .14, e)) : 1.; f *= s; return uLampC * f * k; }
vec3 lampGlint(vec3 P, vec3 N, vec3 V, float gloss, float f){ return uLampC * f * pow(max(0., dot(N, normalize(normalize(uLamp - P) + V))), gloss) * (gloss + 8.) * .04; }
vec3 near8(vec3 P, vec3 N, vec3 V, float wrap, float gloss, float spec){ vec3 c = vec3(0.); for (int i = 0; i < uPtN; i++) {
#ifdef BAKED
 if (uPt[i].w < 0.) continue;
#endif
 vec3 l = uPt[i].xyz - P; float d2 = dot(l, l), r = uPt[i].w; if (d2 > r * r) continue; float f = sq(1. - sq(d2 / (r * r))) / (d2 + 2.); l *= inversesqrt(d2); float k = max(0., (dot(N, l) + wrap) / (1. + wrap)); c += uPtC[i] * f * (k + spec * pow(max(0., dot(N, normalize(l + V))), gloss) * (gloss + 8.) * .04); } return c; }
// Scanned stuff: x brightness, yz slope. Looked up from three sides
vec3 stuff(int k, vec2 uv){ vec3 c = texture(tStuff, vec3(uv, float(k))).rgb; return vec3(c.r, c.gb * 2. - 1.); }
vec3 tri(int k, vec3 p, vec3 n, out vec3 bend){ vec3 w = pow(abs(n), vec3(5.)); w = max(w / (w.x + w.y + w.z) - .02, 0.); w /= w.x + w.y + w.z; vec3 q, s = vec3(0.); bend = vec3(0.); /* a side that hardly counts is not looked up */ if (w.x > 0.) { q = stuff(k, p.zy) * w.x; s += q.x; bend += vec3(0., q.z, q.y); } if (w.y > 0.) { q = stuff(k, p.xz) * w.y; s += q.x; bend += vec3(q.y, 0., q.z); } if (w.z > 0.) { q = stuff(k, p.xy) * w.z; s += q.x; bend += vec3(q.y, q.z, 0.); } return s; }
`,a0=t({Pass:()=>l0}),o0=`precision highp float; in vec3 position; out vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position, 1.); }`,s0=new So().setAttribute(`position`,new W(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),c0=e=>({value:e}),l0=class e{scene=new Ti;mat;static cam=new mu(-1,1,1,-1,0,1);constructor(e,t,n=!1){this.mat=new ul({glslVersion:xt,vertexShader:o0,fragmentShader:(n?Z:`precision highp float;
`)+`in vec2 vUv;
`+e,uniforms:n?{...X,...t}:t,depthTest:!1,depthWrite:!1,blending:0});let r=new nc(s0,this.mat);r.frustumCulled=!1,this.scene.add(r)}draw(t,n){t.setRenderTarget(n),t.render(this.scene,e.cam)}},u0=(e,t,n=1,r=!1)=>new dr(e,t,{type:v,format:E,minFilter:r?a:c,magFilter:r?a:c,depthBuffer:!1,count:n,generateMipmaps:!1}),d0=[{px:1e6,div:4,steps:30,msaa:2},{px:175e4,div:3,steps:40,msaa:4},{px:34e5,div:3.5,steps:48,msaa:4}],f0=class{r;scene=new Ti;over=new Ti;thick=new Ti;tier=1;scale=1;clouds=!0;heavy=1;shadows=!1;main;comp;last;cl=[];down=[];up=[];flip=0;frame=0;prev=new H;w=0;h=0;cw=0;ch=0;pCloud;pComp;pDown;pUp;pGrade;pOut;pLast;seen;fx={uFade:c0(0),uWhite:c0(0),uBlur:c0(0),uShake:c0(new z),uTeal:c0(0),uBloom:c0(.06)};back={tBack:c0(null),tBackD:c0(null)};constructor(e){this.r=e,e.toneMapping=0,e.outputColorSpace=ht,e.autoClear=!1,e.info.autoReset=!1,this.pCloud=new l0(e1,{tHist:c0(null),uPrev:c0(this.prev),uFrame:c0(0),uKeep:c0(0),uSteps:c0(40),uLowRes:c0(new z)},!0),this.pComp=new l0(`
      out vec4 o; uniform sampler2D tMain, tDepth, tCloud, tInf; uniform vec2 uLow2; uniform float uClouds;
      vec3 at(vec2 uv, float z){
        vec4 q = uInvVP * vec4(vec3(uv, z) * 2. - 1., 1.); vec3 P = q.xyz / q.w, d = P - uCam; float t = length(d); d /= t; if (z >= 1.) t = 60000.;
        vec3 c = textureLod(tMain, uv, 0.).rgb; if (z < 1.) c = mix(c, hazeCol(d), 1. - exp(-air(uCam, d, t)));
        if (uClouds > .5) {
          vec2 g = uv * uLow2 - .5, f = fract(g), b = (floor(g) + .5) / uLow2; vec4 s = vec4(0.); float ws = 0.;
          for (int i = 0; i < 4; i++) { vec2 e = vec2(float(i & 1), float(i >> 1)); vec4 k = textureLod(tCloud, b + e / uLow2, 0.); vec2 lm = textureLod(tInf, b + e / uLow2, 0.).rg; float lf = lm.g; if (lm.r > t * 1.4 + 6.) k = vec4(0., 0., 0., 1.); /* cloud that lies behind what is here */ float w = mix(1. - f.x, f.x, e.x) * mix(1. - f.y, f.y, e.y) / (.02 + abs(lf - t) / min(lf, t)) + 1e-5; s += k * w; ws += w; }
          s /= ws; c = c * s.a + s.rgb;
        }
        return max(c, 0.);
      }
      void main(){
        float z = textureLod(tDepth, vUv, 0.).r; vec3 c = at(vUv, z);
        // Clouds are laid on pixel by pixel: where the bird ends before them, the edge is smoothed by hand
        if (uClouds > .5) {
          const float NEAR = .995; vec2 p = 1. / uRes; float zs[8], n = step(z, NEAR); for (int i = 0; i < 8; i++) { int k = i < 4 ? i : i + 1; zs[i] = textureLod(tDepth, vUv + vec2(k % 3 - 1, k / 3 - 1) * p, 0.).r; n += step(zs[i], NEAR); }
          if (n > .5 && n < 8.5) { float w = 4. / (1. + lum(c)); vec3 s = c * w; float ws = w; for (int i = 0; i < 8; i++) { int k = i < 4 ? i : i + 1; vec2 e = vec2(k % 3 - 1, k / 3 - 1); vec3 a = at(vUv + e * p, zs[i]); w = (e.x * e.y == 0. ? 2. : 1.) / (1. + lum(a)); s += a * w; ws += w; } c = s / ws; }
        }
        o = vec4(c, 1.);
      }`,{tMain:c0(null),tCloud:c0(null),tInf:c0(null),uLow2:c0(new z),uClouds:c0(1)},!0),this.pDown=new l0(`out vec4 o; uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 g(vec2 e){ vec3 c = texture(t, vUv + px * e).rgb; if (first > .5) { c = min(c, vec3(40.)); c /= 1. + max(c.r, max(c.g, c.b)) * .12; } return c; }
      void main(){ vec3 a = g(vec2(0.)) * 4. + g(vec2(-1., -1.)) + g(vec2(1., -1.)) + g(vec2(-1., 1.)) + g(vec2(1., 1.)) + (g(vec2(2., 0.)) + g(vec2(-2., 0.)) + g(vec2(0., 2.)) + g(vec2(0., -2.))) * 2.; o = vec4(a / 16., 1.); }`,{t:c0(null),px:c0(new z),first:c0(0)}),this.pUp=new l0(`out vec4 o; uniform sampler2D t, below; uniform vec2 px; void main(){ vec3 s = texture(below, vUv).rgb * .25; for (int i = 0; i < 8; i++) { float a = float(i) * .7854; s += texture(below, vUv + vec2(cos(a), sin(a)) * px * (i % 2 == 0 ? 1.2 : 1.7)).rgb * (i % 2 == 0 ? .125 : .0625); } o = vec4(mix(texture(t, vUv).rgb, s, .62), 1.); }`,{t:c0(null),below:c0(null),px:c0(new z)}),this.pGrade=new l0(`out vec4 o; uniform sampler2D t, bloom; uniform vec2 uShake; uniform float uExpo, uFade, uWhite, uBlur, uTeal, uTime, uBloom;
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      // AgX (Troy Sobotka), the fitted curve by Benjamin Wrensch
      vec3 agx(vec3 v){ const mat3 A = mat3(.842479062253094, .0423282422610123, .0423756549057051, .0784335999999992, .878468636469772, .0784336, .0792237451477643, .0791661274605434, .879142973793104);
        v = A * v; v = clamp((log2(max(v, 1e-10)) + 12.47393) / 16.5, 0., 1.); vec3 x2 = v * v, x4 = x2 * x2; v = 15.5 * x4 * x2 - 40.14 * x4 * v + 31.96 * x4 - 6.868 * x2 * v + .4298 * x2 + .1191 * v - .00232; return v; }
      vec3 agxEnd(vec3 v){ const mat3 B = mat3(1.19687900512017, -.0528968517574562, -.0529716355144438, -.0980208811401368, 1.15190312990417, -.0980434501171241, -.0990297440797205, -.0989611768448433, 1.15107367264116); return B * v; }
      void main(){ vec2 uv = vUv + uShake, q = uv - .5; vec3 c;
        if (uBlur > .002) { c = vec3(0.); float j = h(gl_FragCoord.xy); for (int i = 0; i < 8; i++) c += texture(t, q * (1. - uBlur * dot(q, q) * .5 * (float(i) + j) / 8.) + .5).rgb; c /= 8.; } else c = texture(t, uv).rgb;
        c = mix(c, texture(bloom, uv).rgb, uBloom); c *= uExpo * (1. - dot(q, q) * .62);
        c = agx(c);
        // A stronger picture than the plain curve: deeper darks, more colour, cold shade
        float l = dot(c, vec3(.2126, .7152, .0722)); c = pow(max(c, 0.), vec3(1.22)) * vec3(1.05, 1.03, 1.03); c = mix(vec3(l), c, 1.32); c = mix(c, c * vec3(.84, 1., 1.1), (1. - smoothstep(.0, .5, l)) * (.35 + uTeal));
        c = agxEnd(c); c = max(c, 0.); c = mix(c, vec3(.93, .95, .98), uWhite); c *= 1. - uFade; o = vec4(c, l); }`,{t:c0(null),bloom:c0(null),uExpo:X.uExpo,uTime:X.uTime,...this.fx}),this.pLast=new l0(`out vec4 o; uniform sampler2D tDepth; void main(){ vec4 q = uInvVP * vec4(vec3(vUv, textureLod(tDepth, vUv, 0.).r) * 2. - 1., 1.); o = vec4((uVP * vec4(q.xyz / q.w, 1.)).w, 0., 0., 1.); }`,{},!0),this.pOut=new l0(`out vec4 o; uniform sampler2D t; uniform vec2 px; uniform float uTime, uSharp;
      vec3 cat(vec2 uv){ vec2 p = uv / px - .5, f = fract(p), i = floor(p) + .5; vec2 w0 = f * (-.5 + f * (1. - .5 * f)), w1 = 1. + f * f * (-2.5 + 1.5 * f), w2 = f * (.5 + f * (2. - 1.5 * f)), w3 = f * f * (-.5 + .5 * f), s = w1 + w2, k = w2 / s;
        vec2 a = (i - 1.) * px, b = (i + k) * px, c = (i + 2.) * px; vec3 r = texture(t, vec2(b.x, b.y)).rgb * s.x * s.y + texture(t, vec2(b.x, a.y)).rgb * s.x * w0.y + texture(t, vec2(b.x, c.y)).rgb * s.x * w3.y + texture(t, vec2(a.x, b.y)).rgb * w0.x * s.y + texture(t, vec2(c.x, b.y)).rgb * w3.x * s.y; return max(r / (s.x * s.y + s.x * w0.y + s.x * w3.y + w0.x * s.y + w3.x * s.y), 0.); }
      float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      void main(){ vec3 e = cat(vUv), a = texture(t, vUv + vec2(px.x, 0.)).rgb, b = texture(t, vUv - vec2(px.x, 0.)).rgb, c = texture(t, vUv + vec2(0., px.y)).rgb, d = texture(t, vUv - vec2(0., px.y)).rgb;
        vec3 lo = min(min(a, b), min(c, d)), hi = max(max(a, b), max(c, d)), w = -sqrt(clamp(min(lo, 1. - hi) / max(hi, 1e-4), 0., 1.)) * uSharp; vec3 s = (e + (a + b + c + d) * w) / (1. + 4. * w); s = clamp(s, min(lo, e) - .02, max(hi, e) + .02);
        float l = dot(s, vec3(.3, .55, .15)); s = pow(max(s, 0.), vec3(1. / 1.0)); s += (h(gl_FragCoord.xy + fract(uTime * 7.) * 517.) + h(gl_FragCoord.xy + fract(uTime * 5.) * 311. + 9.) - 1.) * .012 * (1. - l * .7); o = vec4(s, 1.); }`,{t:c0(null),px:c0(new z),uTime:X.uTime,uSharp:c0(.16)})}setTier(e){this.tier=e,this.w=0}get size(){return[this.w,this.h]}resize(e,t){let n=d0[this.tier],r=Math.min(devicePixelRatio||1,2),i=e*t*r*r,o=Math.min(1,Math.sqrt(n.px/i))*this.scale*this.heavy,s=Math.min(1,Math.sqrt(42e5/i)),l=Math.round(e*r*s),u=Math.round(t*r*s),d=Math.max(320,Math.round(e*r*o/2)*2),f=Math.max(200,Math.round(t*r*o/2)*2);if(d===this.w&&f===this.h&&l===this.cw&&u===this.ch)return;this.w=d,this.h=f,this.cw=l,this.ch=u,this.r.setPixelRatio(1),this.r.setSize(l,u,!1),[this.main,this.comp,this.last,this.seen,...this.cl,...this.down,...this.up].forEach(e=>e?.dispose()),this.main=new dr(d,f,{type:v,format:E,samples:n.msaa,minFilter:c,magFilter:c,generateMipmaps:!1}),this.main.depthTexture=new Sc(d,f,_),this.comp=u0(d,f),this.last=new dr(d,f,{minFilter:c,magFilter:c,depthBuffer:!1}),this.seen=u0(d>>1,f>>1,1,!0),e0.tLast.value=this.seen.texture;let p=Math.ceil(d/n.div),m=Math.ceil(f/n.div);this.cl=[u0(p,m,2),u0(p,m,2)];for(let e of this.cl)e.textures[1].minFilter=e.textures[1].magFilter=a;this.down=[],this.up=[];let h=d,g=f;for(let e=0;e<7;e++)h=Math.max(2,h>>1),g=Math.max(2,g>>1),this.down.push(u0(h,g)),e<6&&this.up.push(u0(h,g));X.tDepth.value=this.main.depthTexture,this.back.tBack.value=this.main.texture,X.uRes.value.set(d,f),this.pCloud.mat.uniforms.uSteps.value=n.steps,this.frame=0}cut(){this.frame=0}render(e){let t=this.r;t.info.reset(),e.updateMatrixWorld(),X.uCam.value.setFromMatrixPosition(e.matrixWorld),X.uVP.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),X.uInvVP.value.copy(X.uVP.value).invert(),t.setRenderTarget(this.main),t.clear(),t.render(this.scene,e),this.shadows&&(this.pLast.draw(t,this.seen),e0.uLastVP.value.copy(X.uVP.value));let n=this.pComp.mat.uniforms;if(n.uClouds.value=+!!this.clouds,this.clouds){let e=this.cl[this.flip],r=this.cl[1-this.flip];this.flip=1-this.flip;let i=this.pCloud.mat.uniforms;i.tHist.value=r.textures[0],i.uFrame.value=this.frame%64,i.uKeep.value=this.frame<2?0:.9,i.uLowRes.value.set(e.width,e.height),this.pCloud.draw(t,e),n.tCloud.value=e.textures[0],n.tInf.value=e.textures[1],n.uLow2.value.set(e.width,e.height)}n.tMain.value=this.main.texture,this.pComp.draw(t,this.comp),t.render(this.over,e);let r=this.comp;this.down.forEach((e,n)=>{let i=this.pDown.mat.uniforms;i.t.value=r.texture,i.px.value.set(1/r.width,1/r.height),i.first.value=+!n,this.pDown.draw(t,e),r=e});for(let e=5;e>=0;e--){let n=this.pUp.mat.uniforms;n.t.value=this.down[e].texture,n.below.value=r.texture,n.px.value.set(1/r.width,1/r.height),this.pUp.draw(t,this.up[e]),r=this.up[e]}let i=this.pGrade.mat.uniforms;i.t.value=this.comp.texture,i.bloom.value=r.texture,this.pGrade.draw(t,this.last);let a=this.pOut.mat.uniforms;a.t.value=this.last.texture,a.px.value.set(1/this.w,1/this.h),this.pOut.draw(t,null),this.prev.copy(X.uVP.value),this.frame++}},p0=new wr(0,0,0,`YXZ`),m0=new B,h0=new B,g0=class{bird;pos=new B(0,1015,20);yaw=0;pitch=0;roll=0;speed=40;base=46;vel=new B;yawV=0;pitchV=0;beatAmt=0;lazy=3;bursts=0;t=0;tired=0;guide={yaw:0,pitch:0,k:0};bump=0;still=0;onBeat=()=>{};wasUp=!1;cam={dist:5.6,up:1.35,fov:62};fov=62;constructor(e){this.bird=e}dir(e=new B){return e.set(-Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),-Math.cos(this.yaw)*Math.cos(this.pitch))}eyeYaw=0;eyePitch=0;low=-9999;high=9999;haste=0;hover=0;cruise=22;fast=54;shift=0;onBump=()=>{};fly(e,t,n,r,i,a,o){this.eyeYaw-=t[0],this.eyePitch=K(this.eyePitch-t[1],-1.45,1.38);let s=this.view(this.a1),c=this.vel,l=this.guide,u=Math.abs(n)+Math.abs(r)+Math.abs(i),d=a&&(n>0||u<.1);d&&u<.1&&(u=n=1),this.haste=Y(this.haste,+!!d,d?2.6:1.5,e);let f=s.y<0?1-.55*s.y*(.45+.55*this.haste):1-.28*s.y,p=(n>0?n:n*.6)*q(this.cruise,this.fast,this.haste)*f,m=this.a2.copy(s).multiplyScalar(p);if(m.x+=Math.cos(this.eyeYaw)*r*this.cruise*.8,m.z-=Math.sin(this.eyeYaw)*r*this.cruise*.8,m.y+=i*this.cruise*.75,l.k>0){if(Math.abs(t[0])+Math.abs(t[1])<1e-4){let t=1-Math.exp(-l.k*1.15*e);this.eyeYaw+=Math.atan2(Math.sin(l.yaw-this.eyeYaw),Math.cos(l.yaw-this.eyeYaw))*t,this.eyePitch+=(K(l.pitch,-.5,.4)-.05-this.eyePitch)*t}let n=Math.cos(l.pitch);m.lerp(this.a3.set(-Math.sin(l.yaw)*n,Math.sin(l.pitch),-Math.cos(l.yaw)*n).multiplyScalar(this.cruise*1.15),l.k),u=Math.max(u,l.k)}c.lerp(m,1-Math.exp(-(u>.05?2.5:1.7)*e));let h=c.length(),g=Math.max(1,Math.ceil(h*e/.7)),_=this.a4.copy(this.pos),v=this.a3,y=1.35;for(let t=0;t<g&&!this.free;t++){this.pos.addScaledVector(c,e/g);for(let e=0;e<3;e++){let e=o.near(this.pos,y,v);if(e>=y)break;if(v.lengthSq()<1e-9){this.pos.copy(_);break}this.pos.addScaledVector(v.normalize(),Math.min(1.2,y-e));let t=c.dot(v);t<0&&(c.addScaledVector(v,-t*1.08),t<-9&&(this.bump=Math.max(this.bump,Math.min(1,-t/34)),this.onBump(-t)))}}this.pos.y<this.low&&(this.pos.y=this.low,c.y<0&&(c.y*=-.1)),this.pos.y>this.high&&(this.pos.y=this.high,c.y>0&&(c.y=0));let b=this.pos.distanceTo(_)/Math.max(1e-4,e),x=m.length();if(this.jam=x>6&&b<x*.16?this.jam+e:Math.max(0,this.jam-e*2.5),this.jam>.45){let n=-1,r=this.shoveTo,i=this.a3;if(this.shoveT<=0){for(let e=0;e<30;e++){let t=1-2*(e+.5)/30,a=Math.sqrt(1-t*t),s=e*2.39996;i.set(Math.cos(s)*a,t,Math.sin(s)*a);let c=Math.min(26,o.ray(this.pos,i,26))*(1+.55*i.dot(m)/x);c>n&&(n=c,r.copy(i))}this.shoveT=.7}if(c.addScaledVector(r,34*e),Math.abs(t[0])+Math.abs(t[1])<1e-4){let t=Math.hypot(r.x,r.z),n=1-Math.exp(-2.4*e);if(t>.25){let e=Math.atan2(-r.x,-r.z)-this.eyeYaw;this.eyeYaw+=Math.atan2(Math.sin(e),Math.cos(e))*n}this.eyePitch+=(K(Math.atan2(r.y,t),-.7,.6)-this.eyePitch)*n}}if(this.shoveT-=e,this.jam>2.4&&(this.jam=0,this.free=this.open(this.pos)),this.free){let t=this.a3.subVectors(this.free,this.pos),n=t.length();this.pos.addScaledVector(t,Math.min(1,(n>40?160:20)*e/n)),(n<1||o.near(this.pos,3)>=3&&o.ray(this.pos,t.divideScalar(n),n)>n-.5)&&(this.free=null,this.vel.multiplyScalar(.3))}return this.body(e,n,r,i,u),b}rescue(e){this.free=e.clone()}shoveTo=new B;shoveT=0;a1=new B;a2=new B;a3=new B;a4=new B;jam=0;free=null;open=()=>null;view(e=new B){let t=Math.cos(this.eyePitch);return e.set(-Math.sin(this.eyeYaw)*t,Math.sin(this.eyePitch),-Math.cos(this.eyeYaw)*t)}body(e,t,n,r,i){let a=this.vel,o=a.length(),s=this.yaw,c=Math.atan2(Math.sin(this.eyeYaw-this.yaw),Math.cos(this.eyeYaw-this.yaw));this.yaw+=c*(1-Math.exp(-7.5*e)),this.shift=Y(this.shift,n,4,e);let l=K((this.yaw-s)/Math.max(.001,e),-3.2,3.2)*.42-this.shift*.62;this.yawV=Y(this.yawV,l,9,e),this.speed=o,this.hover=Y(this.hover,J(10,3.5,o)+.55*J(-.2,-.8,t),3.2,e);let u=o>2?Math.asin(K(a.y/o,-1,1))*J(2,12,o)*.8+this.eyePitch*.2:0,d=this.pitch;this.pitch=Y(this.pitch,K(u+this.hover*.55,-1.35,1.1),5.5,e),this.pitchV=Y(this.pitchV,(this.pitch-d)/Math.max(.001,e),6,e)}glide(e,t,n,r,i){this.eyeYaw-=t[0]+n*e*.9,this.eyePitch=K(this.eyePitch-t[1],-.7,.6);let a=this.guide,o=Math.atan2(Math.sin(a.yaw-this.eyeYaw),Math.cos(a.yaw-this.eyeYaw));this.eyeYaw+=o*(1-Math.exp(-a.k*1.1*e)),this.eyePitch+=(a.pitch-this.eyePitch)*(1-Math.exp(-a.k*1.1*e));let s=Math.atan2(Math.sin(this.eyeYaw-this.yaw),Math.cos(this.eyeYaw-this.yaw)),c=this.yaw;this.yaw+=s*(1-Math.exp(-2.6*e)),this.yawV=Y(this.yawV,(this.yaw-c)/Math.max(.001,e),6,e);let l=this.pitch;this.pitch=Y(this.pitch,this.eyePitch,2.6,e),this.pitchV=Y(this.pitchV,(this.pitch-l)/Math.max(.001,e),6,e),this.haste=Y(this.haste,+!!r,2,e),this.hover=0,this.speed=Y(this.speed,this.base*(1-Math.sin(this.pitch)*.5)+24*this.haste,1.2,e),this.dir(this.vel).multiplyScalar(this.speed),this.pos.addScaledVector(this.vel,e),this.pos.y<i+3&&(this.pos.y=i+3,this.eyePitch=Math.max(this.eyePitch,.12))}room=6;at=new B;ready=!1;lean=0;follow(e,t,n,r=!1){let i=this.cam,a=this.view(this.a1),o=m0.copy(this.pos).addScaledVector(a,-(i.dist+1.1*J(18,60,this.speed)));o.y+=i.up+Math.max(0,-a.y)*.7;let s=h0.copy(this.pos);s.y+=.55;let c=this.a2.subVectors(o,s),l=c.length();if(c.divideScalar(l),n){let e=Math.max(.7,n.ray(s,c,l+.7)-.7);this.room=r?e:e<this.room?Y(this.room,e,26,t):Y(this.room,e,3,t),this.room<l&&o.copy(s).addScaledVector(c,this.room)}if(r||!this.ready?(this.at.copy(o),this.ready=!0):(this.at.addScaledVector(this.vel,t),this.at.lerp(o,1-Math.exp(-(this.room<l?20:10.5)*t))),e.position.copy(this.at),n){let t=n.near(e.position,.5,this.a3);t<.5&&this.a3.lengthSq()>1e-9&&e.position.addScaledVector(this.a3.normalize(),.5-t)}this.lean=Y(this.lean,this.roll*.11,4,t),this.fov=r?i.fov:Y(this.fov,i.fov+15*J(20,72,this.speed),3,t),p0.set(this.eyePitch,this.eyeYaw,this.lean),e.quaternion.setFromEuler(p0),e.up.set(0,1,0),e.fov=this.fov}carry(e,t,n=8){if(e<=0)return;m0.copy(t).sub(this.pos).divideScalar(e),this.pos.copy(t);let r=m0.length();if(this.vel.lerp(m0,1-Math.exp(-n*e)),this.speed=r,r<.5){this.yawV=Y(this.yawV,0,3,e);return}let i=Math.atan2(-this.vel.x,-this.vel.z),a=Math.atan2(this.vel.y,Math.hypot(this.vel.x,this.vel.z)),o=Math.atan2(Math.sin(i-this.yaw),Math.cos(i-this.yaw)),s=this.yaw;this.yaw+=o*(1-Math.exp(-n*e)),this.yawV=Y(this.yawV,(this.yaw-s)/e,6,e),this.pitch=Y(this.pitch,a,n,e)}animate(e,t,n,r=1){let i=this.bird;this.t+=e,this.roll=Y(this.roll,K(this.yawV*.95*r,-1.15,1.15),4.2,e),this.lazy-=e,this.lazy<0&&t<.2&&(this.bursts=2+(this.t*7%3|0),this.lazy=4.5+this.t*13%4);let a=Math.max(t,this.bursts>0?.62:0);this.beatAmt=Y(this.beatAmt,a,a>this.beatAmt?7:3.2,e);let o=2.7+1.2*t+.7*this.hover;if(this.beatAmt>.03){let t=i.beat;i.beat+=e*o*Math.PI*2,Math.floor(t/6.283)!==Math.floor(i.beat/6.283)&&(this.bursts>0&&this.bursts--,this.onBeat(this.beatAmt))}else i.beat=Y(i.beat%6.283,0,2,e);i.power=this.beatAmt,i.fold=Y(i.fold,K(n+J(.25,.9,-this.pitch)*.34),3.4,e);let s=K(this.yawV,-1.2,1.2);i.foldR=Y(i.foldR,Math.max(0,-s)*.16,4,e),i.foldL=Y(i.foldL,Math.max(0,s)*.16,4,e),i.load=Y(i.load,.25+Math.abs(s)*.45+K(this.pitchV)*.5-J(.3,1,-this.pitch)*.2,4,e),i.flutter=K((this.speed-40)/60,0,1)*.5+this.bump*.6,i.fan=Y(i.fan,.3+Math.abs(s)*.5+.65*this.hover,3,e),i.tailRoll=Y(i.tailRoll,s*.35,4,e),i.tailPitch=Y(i.tailPitch,-this.pitchV*.35,4,e),i.headRoll=-this.roll*.55,i.headYaw=Y(i.headYaw,s*.32+.05*Math.sin(this.t*.7),3,e),i.headPitch=Y(i.headPitch,-this.pitch*.2+this.pitchV*.12,4,e),this.bump=Y(this.bump,0,2.5,e);let c=Math.sin(i.beat-1.3)*.055*this.beatAmt;i.root.position.copy(this.pos),i.root.position.y-=c*1.9,p0.set(this.pitch*.9+.03,this.yaw,this.roll+this.bump*.25*Math.sin(this.t*19)),i.root.quaternion.setFromEuler(p0),i.pose()}},_0=new B(.05,.03,-.068),v0=new B(.15,.04,-.028),y0=new B(.285,.044,-.086),b0=new B(0,.02,-.1),x0=new B(0,.006,.17),S0=[50,-55,86].map(e=>e*Math.PI/180),C0=new B(0,-.15,.112),w0=`${Z}
in vec4 aP, aV, aN; in vec2 aU; in vec4 aB; uniform mat4 uB[9], modelMatrix; uniform vec4 uPose; uniform vec2 uFold; uniform mat4 uSh; uniform float uPass, uHang; out vec3 vP, vN; out vec2 vU; out vec4 vS; out vec2 vK;
void main(){ vec3 p = aP.xyz, v = aV.xyz, n = aN.xyz; int b = int(aB.x * 255. + .5); bool left = b > 5; float f = aP.w * 4., k = b < 3 ? 1. : left ? uFold.y : uFold.x, w = -f * (b == 2 ? 1. - uPose.x : k);
  // Each feather turns about its own root as the wing shuts; its tip gives way to the air
  if (abs(f) > 0.) { float c = cos(w), s = sin(w); vec3 q = p - v; float r = length(q.xz); p = v + vec3(c * q.x + s * q.z, q.y, -s * q.x + c * q.z); n = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z); if (aB.w > .9) p.y += r * r * (uPose.y * (1. + 1.6 * smoothstep(.2, .34, r)) + .10 * uPose.z * sin(uTime * 31. + v.x * 60. + r * 9.)); }
  // The lamp hangs straight down, however the bird stands
  float kind = (aU.x * 2. - 1.) * 16.; if (uHang != 0. && kind > 4. && kind < 7. && p.y < -.072) { float c = cos(uHang), s = sin(uHang); vec2 q = p.yz - vec2(-.070, .108); p.yz = vec2(-.070, .108) + vec2(c * q.x - s * q.y, s * q.x + c * q.y); n.yz = vec2(c * n.y - s * n.z, s * n.y + c * n.z); }
  mat4 m = uB[b] * aB.z + uB[int(aB.y * 255. + .5)] * (1. - aB.z); m = modelMatrix * m; vP = (m * vec4(p, 1.)).xyz; vN = mat3(m) * n; vU = aU * 2.; vK = vec2(max(aN.w, 0.), aB.w); vS = uSh * vec4(vP, 1.); vS.xyz = vS.xyz * .5 + .5; gl_Position = uPass > .5 ? uSh * vec4(vP, 1.) : uVP * vec4(vP, 1.); }`,T0=`${Z}
in vec3 vP, vN; in vec2 vU; in vec4 vS; in vec2 vK; out vec4 o; uniform sampler2D tF, tSh; uniform float uPass, uGlowL, uTexel; uniform mat4 modelMatrix; uniform vec3 uRoomC, uRoomD;
float shade(vec3 q){ if (any(lessThan(q, vec3(0.))) || any(greaterThan(q, vec3(1.)))) return 1.; float s = 0.; float a = 6.283 * fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))); for (int i = 0; i < 8; i++) { float r = sqrt((float(i) + .5) / 8.) * 2.6, t = a + float(i) * 2.4; s += step(q.z - .006, textureLod(tSh, q.xy + vec2(cos(t), sin(t)) * r * uTexel, 0.).r); } return s / 8.; }
void main(){
  vec3 N = normalize(vN), V = normalize(uCam - vP); bool solid = vU.x > 1.; vec3 alb, em = vec3(0.); float a = 1., gloss = 24., spec = .05, metal = 0.;
  if (solid) { int k = int((vU.x - 1.) * 16.);
    if (k == 0) { alb = vec3(.045, .05, .062); spec = .25; gloss = 60.; } else if (k == 1) { alb = vec3(.62, .43, .10); spec = .12; gloss = 30.; } else if (k == 2) { alb = vec3(.012, .006, .003); spec = 1.6; gloss = 500.; } else if (k == 3) alb = vec3(.62, .60, .56);
    else if (k == 4) { alb = mix(vec3(.30, .17, .06), vec3(.09, .14, .11), smoothstep(.45, .8, h21(floor(vP.xy * 0.) + vU))); alb = vec3(.27, .155, .06); spec = .9; gloss = 40.; metal = 1.; } else if (k == 5) { alb = vec3(.5, .3, .12); em = vec3(9., 4.2, 1.2) * uGlowL; } else alb = vec3(.16, .04, .03); }
  else { vec4 t = texture(tF, vU); vec2 sz = vec2(2048.), dx = dFdx(vU) * sz, dy = dFdy(vU) * sz; float lod = max(0., .5 * log2(max(dot(dx, dx), dot(dy, dy)))); a = t.a * (1. + lod * .22); alb = pow(t.rgb, vec3(2.2)); }
  if (uPass > .5) { if (a < .5) discard; o = vec4(1.); return; }
  if (!solid) a = clamp((a - .5) / max(fwidth(a), .02) + .5, 0., 1.); if (a < .02) discard;
  if (dot(N, V) < 0.) N = -N;
  float ao = vK.x, thin = vK.y, sh = shade(vS.xyz) * term(vP.y), nl = dot(N, uSun); ao = mix(ao, 1., .12);
  vec3 c = alb * (uSunC * sh * max(0., (nl + .12) / 1.12) * .92 + amb(N) * ao * 1.05);
  // Low sun comes through the long feathers
  c += alb * alb * vec3(1.0, .72, .45) * uSunC * sh * max(0., -nl * .8 + .25) * thin * .55;
  vec3 H = normalize(uSun + V); float fr = pow(1. - max(0., dot(N, V)), 4.); c += mix(vec3(1.), alb * 3., metal) * uSunC * sh * step(0., nl) * pow(max(0., dot(N, H)), gloss) * spec; c += amb(reflect(-V, N)) * ao * (fr * .16 + metal * alb * 1.6);
  c += uSunC * sh * fr * .10 * max(0., dot(-V, uSun) * .6 + .4) * (solid ? 0. : 1.);
  float f; vec3 lp = lampAt(vP, N, .25, f); c += alb * lp * ao * (metal > .5 ? .4 : 1.); c += em;
  { // Fires all round, and a cool gleam from above so that every feather can be told from the dark
    vec3 k = uRoomC, cool = vec3(.014, .020, .030); float up = N.y * .5 + .5, edge = pow(1. - max(0., dot(N, V)), 3.); c += alb * ao * (k * (.30 + 1.1 * max(0., dot(N, uRoomD) + .2)) + cool * (.5 + 2.2 * up * up)) * (metal > .5 ? 1.6 : 1.) + (k * .16 + cool * .35 * up) * edge * ao * (.35 + .65 * thin); c += alb * uLampC * .0007 * ao * (1. - up); }
  o = vec4(c, a);
}`,E0=class{root=new _i;lampC={value:X.uLampC.value};mesh;mat;lamp=new B;glow=1;scale=1.9;fold=0;foldL=0;foldR=0;beat=0;power=0;load=0;fan=.35;tailPitch=0;tailRoll=0;headYaw=0;headPitch=0;headRoll=0;raise=.1;flutter=0;lampSwing=0;B=Array.from({length:9},()=>new H);shadow=new dr(768,768,{minFilter:a,magFilter:a});sc=new Ti;cam=new mu;m2;uSh={value:new H};constructor(e,t){let[n,r]=new Uint32Array(e,0,2),i=new So,a=8,o=(t,r,o,s)=>{i.setAttribute(t,new W(new r(e,a,n*o),o,!0)),a+=n*o*s};o(`aP`,Int16Array,4,2),o(`aV`,Int16Array,4,2),o(`aN`,Int8Array,4,1),o(`aU`,Uint16Array,2,2),o(`aB`,Uint8Array,4,1),i.setIndex(new W(new Uint16Array(e,a,r),1)),this.shadow.depthTexture=new Sc(768,768,_),t.anisotropy=8;let s=e=>new ul({glslVersion:xt,vertexShader:w0,fragmentShader:T0,side:2,alphaToCoverage:!e,uniforms:{...X,uLampC:this.lampC,tF:{value:t},tSh:{value:e?null:this.shadow.depthTexture},uSh:this.uSh,uB:{value:this.B},uPose:this.uPose,uFold:this.uFold,uPass:{value:e},uGlowL:this.uGlowL,uTexel:{value:1/768},uHang:this.uHang,uRoomC:this.roomC,uRoomD:this.roomD}});this.mat=s(0),this.mesh=new nc(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1,this.root.add(this.mesh),this.m2=new nc(i,s(1)),this.m2.frustumCulled=!1,this.m2.matrixAutoUpdate=!1,this.sc.add(this.m2)}hang=0;roomC={value:new U(0,0,0)};roomD={value:new B(0,1,0)};uHang={value:0};uPose={value:{x:0,y:0,z:0,w:0}};uFold={value:{x:0,y:0}};uGlowL={value:1};a=new H;b=new H;about(e,t,n,r,i){let a=this.a,o=this.b;return a.makeTranslation(t.x,t.y,t.z),e.multiply(a),e.multiply(o.makeRotationZ(i)),e.multiply(o.makeRotationX(n)),e.multiply(o.makeRotationY(r)),e.multiply(a.makeTranslation(-t.x,-t.y,-t.z)),e}pose(){let e=this.B,t=Math.sin(this.beat),n=Math.cos(this.beat),r=this.power;e[0].identity(),this.about(e[1].identity(),b0,this.headPitch,this.headYaw,this.headRoll),this.about(e[2].identity(),x0,this.tailPitch,0,this.tailRoll);let i=Math.sin(this.beat-.55),a=Math.sin(this.beat-1.05),o=Math.max(0,-Math.cos(this.beat-.35));for(let s of[1,-1]){let c=K(this.fold+(s>0?this.foldR:this.foldL)+r*.42*o),l=s>0?3:6,u=e=>new B(e.x*s,e.y,e.z),d=this.raise*(1-c*.6)+r*(.62*t+.08);this.about(e[l].identity(),u(_0),-r*.3*n*-1*.6+c*.1,-s*S0[0]*c,s*d),this.about(e[l+1].copy(e[l]),u(v0),0,-s*(S0[1]-S0[0])*c,s*(r*.34*i-this.raise*.55-c*.1)),this.about(e[l+2].copy(e[l+1]),u(y0),0,-s*(S0[2]-S0[1])*c,s*(r*.42*a-this.raise*.35+c*.05)),s>0?this.uFold.value.x=c:this.uFold.value.y=c}let s=this.uPose.value;s.x=this.fan,s.y=this.load*1.1+r*(.75*Math.cos(this.beat-1.2)*-1+.15),s.z=this.flutter,this.uGlowL.value=this.glow,this.root.scale.setScalar(this.scale),this.root.updateMatrixWorld(!0),this.uHang.value=this.hang;let c=Math.cos(this.hang),l=Math.sin(this.hang),u=C0.y+.07,d=C0.z-.108;this.lamp.set(C0.x,-.07+c*u-l*d,.108+l*u+c*d).applyMatrix4(this.root.matrixWorld)}shade(e){if(X.uSunC.value.r<.02)return;let t=this.cam,n=this.scale*.78,r=new B().setFromMatrixPosition(this.root.matrixWorld);t.left=-n,t.right=n,t.top=n,t.bottom=-n,t.near=0,t.far=n*2,t.position.copy(r).addScaledVector(X.uSun.value,n),t.lookAt(r),t.updateMatrixWorld(),t.updateProjectionMatrix(),this.uSh.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this.m2.matrixWorld.copy(this.mesh.matrixWorld),this.m2.matrixWorldAutoUpdate=!1,e.setRenderTarget(this.shadow),e.clear(),e.render(this.sc,t),e.setRenderTarget(null)}},ev=class{mesh;wind=new B(6,-.6,2);amount={value:.5};size={value:1};uOff={value:new B};uVel={value:new B};last=new B;box={value:26};constructor(e,t=9e3){let n=new hu;n.setAttribute(`position`,new W(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),n.setIndex([0,1,2,0,2,3]);let r=new Float32Array(t*4),i=9,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<t*4;e++)r[e]=a();n.setAttribute(`iS`,new oc(r,4)),n.instanceCount=t;let o=new ul({glslVersion:xt,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{...X,uOff:this.uOff,uVel:this.uVel,uAmt:this.amount,uSize:this.size,uBox:this.box},vertexShader:`${Z}
in vec2 position; in vec4 iS; uniform vec3 uOff, uVel; uniform float uAmt, uSize, uBox; out vec2 vQ; out vec4 vC; flat out float vD;
      void main(){ vC = vec4(0.); if (iS.w > uAmt) { gl_Position = vec4(2., 2., 2., 1.); return; } vec3 p = fract(iS.xyz + (uOff - uCam) / uBox); p = (p - .5) * uBox; float e = 1. - smoothstep(.36, .5, max(abs(p.x), max(abs(p.y), abs(p.z))) / uBox); p += .35 * sin(uTime * (1. + iS.w * 2.) + iS.yzx * 40.) ; vec3 P = uCam + p;
        vec4 a = uVP * vec4(P, 1.), b = uVP * vec4(P - uVel / 260., 1.); if (a.w < .25 || b.w < .1) { gl_Position = vec4(2., 2., 2., 1.); return; } vec2 A = a.xy / a.w * uRes * .5, B = b.xy / b.w * uRes * .5, d = A - B; float L = length(d); vec2 t = L > .01 ? d / L : vec2(1., 0.), n = vec2(-t.y, t.x);
        float s = (.003 + .006 * iS.w * iS.x * iS.x) * uSize * uRes.y / a.w; float r = max(s, .85), al = min(1., s * s / (r * r) * 2.) * min(1., 3. * r / (L + 3. * r)); L = min(L, uRes.y * .011);
        vec2 q = A - t * L * .5 + t * position.x * (L * .5 + r) + n * position.y * r; gl_Position = vec4(q / uRes * 2. * a.w, a.z, a.w); vQ = position * vec2(L * .5 + r, r) / r; vC.w = L * .5 / r; vD = length(p);
        float c = max(0., dot(normalize(p), uSun)), dl = distance(P, uLamp); vC.rgb = (uSunC * term(P.y) * (.10 + 1.1 * pow(c, 8.)) + uUp * 1.6 + uLampC * .35 / (dl * dl + 2.)) * al * e * smoothstep(1.2, 4., a.w); }`,fragmentShader:`${Z}
in vec2 vQ; in vec4 vC; flat in float vD; out vec4 o; uniform sampler2D tDepth; void main(){ vec2 q = vQ; q.x = max(0., abs(q.x) - vC.w); float a = 1. - smoothstep(.2, 1., length(q)); vec2 uv = gl_FragCoord.xy / uRes; vec4 w = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); if (distance(w.xyz / w.w, uCam) < vD) discard; o = vec4(vC.rgb * a, a * .25 * min(1., lum(vC.rgb))); }`});this.mesh=new nc(n,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,e.add(this.mesh)}update(e,t=!1){let n=X.uCam.value;this.uOff.value.addScaledVector(this.wind,e),t||e<=0?this.uVel.value.copy(this.wind):this.uVel.value.copy(this.wind).sub(n).add(this.last),!t&&e>0&&this.uVel.value.copy(n).sub(this.last).divideScalar(-e).add(this.wind),this.last.copy(n),this.mesh.visible=this.amount.value>.002}},tv=`
vec3 mirrored(vec3 R, vec3 fd, vec3 fire){ float a = dot(R, normalize(fd + 1e-4)); float band = exp(-sq((R.y - .16) / .13)) * (.55 + .45 * sin(atan(R.x, R.z) * 23.) * sin(atan(R.x, R.z) * 9. + 1.)); return fire * (.16 + 1.1 * pow(max(0., a), 3.) + 3.4 * pow(max(0., a), 26.) + 1.5 * band) + uSkyC * .05 * max(0., R.y); }
`,nv=new B(835,0,330),rv=new B,iv=new B,av=new B,ov=new yn,sv=new B(0,1,0),cv=Math.PI*2,lv=()=>{let e=[],t=[],n=[],r=(...r)=>{let[i,a,o]=r.map(e=>new B(...e)),s=a.clone().sub(i).cross(o.clone().sub(i)).normalize();for(let i=1;i+1<r.length;i++)for(let a of[r[0],r[i],r[i+1]])n.push(e.length/3),e.push(...a),t.push(s.x,s.y,s.z)},i=(e,t,n)=>[Math.cos(e/6*cv)*t*(e%2?.92:1.06),n,Math.sin(e/6*cv)*t],a=[.16,1,-.1],o=[.86,.8,.84,.9,.83,.88];for(let e=0;e<6;e++){let t=(e+1)%6;r(i(t,1,-.02),i(e,1,-.02),i(e,.94,o[e]),i(t,.94,o[t])),r(i(t,.94,o[t]),i(e,.94,o[e]),a)}let s=new So,c=new Float32Array(e);s.setAttribute(`position`,new W(c,3)),s.setAttribute(`normal`,new W(new Float32Array(t),3));let l=new Uint32Array(n);return s.setIndex(new W(l,1)),s.boundingSphere=new fo(new B(0,.5,0),.6),{name:`prism`,geo:s,pos:c,index:l,size:1}},uv=()=>new ul({glslVersion:xt,uniforms:t0,vertexShader:`${Z}
${n0}in vec3 position, normal; in mat4 instanceMatrix; in vec4 iW; out vec3 vP, vO; flat out vec3 vN, vC, vA, vB, vZ; flat out vec4 vW; void main(){ vP = (instanceMatrix * vec4(position, 1.)).xyz; vO = position; vec3 a = instanceMatrix[0].xyz, b = instanceMatrix[1].xyz, c = instanceMatrix[2].xyz; vA = a / dot(a, a); vB = b / dot(b, b); vZ = c / dot(c, c); vN = vA * normal.x + vB * normal.y + vZ * normal.z; vW = iW; float on = burns(${u1}, iW.x); float h = fract(iW.z * 7.31); vC = mix(mix(vec3(.10, .50, 1.05), vec3(.16, .85, .95), smoothstep(.50, .82, h)), vec3(.52, .36, 1.10), smoothstep(.86, .94, h)) * (.10 + 1.0 * on); gl_Position = uVP * vec4(vP, 1.); }`,fragmentShader:`${Z}${i0}${r0}${tv}
  in vec3 vP, vO; flat in vec3 vN, vC, vA, vB, vZ; flat in vec4 vW; out vec4 o; uniform sampler3D tN3;
  // The cave as the crystal shows it: bright where its own kind glows, dark in between
  vec3 cave(vec3 d, vec3 al){ float n = texture(tN3, d * .23 + vW.z).a, m = texture(tN3, d * .61 + 3.1 * vW.z).a; return vC * (.05 + .55 * smoothstep(.46, .62, n) * smoothstep(.40, .62, m) + .30 * pow(max(0., dot(d, normalize(al + 1e-4))), 4.) + .10 * max(0., d.y)) + uSkyC * .02 * max(0., d.y); }
  void main(){ vec3 N = normalize(vN), V = uCam - vP; float D = length(V); V /= D; if (dot(N, V) < 0.) N = -N; float nv = max(0., dot(N, V)), fr = .05 + .95 * pow(1. - nv, 5.); vec3 al = airlight(vP + V * 6.).xyz;
    // Straight through the stone to the face on the far side, worked out for a six-sided bar
    vec3 T = refract(-V, N, .645), t = vec3(dot(T, vA), dot(T, vB), dot(T, vZ)); float t1 = 1e6, t2 = 1e6; vec3 n1 = vec3(0., 1., 0.); for (int i = 0; i < 6; i++) { float a = (float(i) + .5) * 1.0472; vec2 k = vec2(cos(a), sin(a)); float v = dot(t.xz, k); if (v < 1e-5) continue; float q = max(0., .845 - dot(vO.xz, k)) / v; if (q < t1) { t2 = t1; t1 = q; n1 = vec3(k.x, 0., k.y); } else t2 = min(t2, q); }
    if (abs(t.y) > 1e-5) { float q = ((t.y > 0. ? .97 : 0.) - vO.y) / t.y; if (q > 0. && q < t1) { t2 = t1; t1 = q; n1 = vec3(0., sign(t.y), 0.); } } float thick = 1. / length(vA), go = t1 * 1.; vec3 far = vP + T * go, n2 = normalize(vA * n1.x + vB * n1.y + vZ * n1.z); float rim = smoothstep(.10 * thick, .0, (t2 - t1));
    vec3 X = refract(T, -n2, 1.55); bool whole = dot(X, X) < .01; if (whole) X = reflect(T, n2); vec3 seen = cave(X, al) * (whole ? 1.25 : .9);
    // Veils and cracks that hang in the depth, whiter towards the root
    float veil = 0.; for (int i = 0; i < 3; i++) { vec3 q = vP + T * go * (.15 + .33 * float(i)); vec4 n = texture(tN3, q * vec3(.055, .034, .055) + vW.z * 3.), m = texture(tN3, q * .21 + vW.z); veil += smoothstep(.50, .70, n.a) * (.35 + .9 * smoothstep(.45, .75, m.a)); } float h = clamp(vO.y, 0., 1.), milk = exp(-h * 3.2), beat = .92 + .08 * sin(uTime * .9 + vW.z * 40.); veil *= .22 + .5 * milk;
    vec3 c = seen * exp(-go * vec3(.10, .035, .022)) + vC * beat * (.03 + .42 * milk + .55 * veil + .75 * rim * (.4 + .6 * milk));
    // Its own edges, worn and bright
    float an = atan(vO.z, vO.x) / 1.0472, e = abs(fract(an + .5) - .5), w1 = fwidth(an) * 1.2, ed = vO.y < .78 ? smoothstep(.030 + w1, .008, e) : 0.; c += vC * ed * .8 + mirrored(reflect(-V, N), al, vC) * fr * 1.5 + vC * pow(1. - nv, 3.) * .30;
    // It answers: a band of light runs from the root to the point
    float w = vW.w; if (w > .002) { float run = (1. - w) * 1.7; c += (vC * 2. + vec3(.30, .45, .60)) * (exp(-sq((h - run) * 5.)) * 1.7 + .40 * w) * (.45 + veil + .8 * rim + .6 * ed) * smoothstep(0., .25, w); }
    // The lamp goes in on one side and comes out on the other
    vec3 l = uLamp - vP; float d2 = dot(l, l); l *= inversesqrt(d2); vec3 g = uLampC / (d2 + 40.); c += g * (vC * .35 + .02) * (1.8 * pow(max(0., dot(X, l)), 6.) + .5 * veil + .6 * rim); float f = sq(max(0., 1. - sq(d2 / (uLampR * uLampR)))) / (d2 + 26.); c += lampGlint(vP, N, V, 180., f) * .55;
    c += cry(vP, N) * (vC * 3. + .2) * (.8 + veil + rim); o = vec4(c, 1.); }`}),dv=class{crowd;on=[];near=new Map;len;mid=[];rest;wait=0;onChime=()=>{};constructor(e){let t=9,n=()=>(t=t*48271%0x7fffffff)/0x7fffffff,r=e.hit,i=[],a=[],o=lv(),s=(e,t,r,o)=>{i.push(new H().compose(e,ov.setFromUnitVectors(sv,t).multiply(new yn().setFromAxisAngle(sv,n()*cv)),av.set(o,r,o))),a.push(r)},c=[nv.clone(),new B(835,-8,330)];for(let e of a1)for(let t of[e.p[0],e.p[e.p.length-1],e.p[1],e.p[e.p.length-2]])if(rv.fromArray(t),rv.distanceTo(nv)<170)for(let e=0;e<=6;e++)c.push(rv.clone().lerp(nv,e/6));let l=(e,t,n)=>{for(let r=0;r<=12;r++){rv.copy(e).lerp(t,r/12);for(let e of c)if(e.distanceToSquared(rv)<n*n)return!1}return!0},u=new B,d=new B,f=new B;for(let e=0,t=0;e<15&&t<900;t++){let t=n()*1.2-.85,i=n()*cv,a=Math.sqrt(Math.max(0,1-t*t));u.copy(nv).add(rv.set((n()-.5)*120,(n()-.5)*60,(n()-.5)*130)),iv.set(Math.cos(i)*a,t*.8,Math.sin(i)*a).normalize();let o=r.ray(u,iv,200);if(o>190)continue;d.copy(u).addScaledVector(iv,o),iv.negate();let c=r.ray(u,iv,200);if(c>190)continue;f.copy(u).addScaledVector(iv,c);let p=o+c,m=3.2+3.4*n();if(p<60||p>175||!l(d,f,21+m))continue;if(d.y>f.y){let e=d.clone();d.copy(f),f.copy(e)}let h=f.clone().sub(d).normalize();s(d.clone().addScaledVector(h,-m-4),h,p+3*m+26,m),e++}let p=(e,t,r,i)=>{for(let a=0;a<r;a++){let r=a*2.4+n(),o=a?.25+.75*n():.12,c=new B(Math.cos(r)*o,0,Math.sin(r)*o);c.addScaledVector(t,-c.dot(t)).add(t).normalize();let u=i*(a?.35+.55*n():1),d=u*(.075+.055*n()),f=e.clone().addScaledVector(c,-1.2).add(rv.set(n()-.5,n()-.5,n()-.5).multiplyScalar(i*.22));l(f,f.clone().addScaledVector(c,u),12)&&s(f,c,u,d)}};for(let t of e.cave.embers)if(t.kind===3){let e=new B(t.x,t.y,t.z),r=new B().copy(nv).sub(e).normalize();p(e.addScaledVector(r,-1),r,8,11+15*n())}for(let t=0;t<80;t++){let r=t*2.39996,i=96*Math.sqrt((t+.5)/80),a=nv.x+Math.cos(r)*i,o=nv.z+Math.sin(r)*i,s=e.floor(a,o,0);s<-70||s>-10||p(new B(a,s,o),new B((n()-.5)*.3,1,(n()-.5)*.3).normalize(),6,5+11*n()**2)}i.forEach((e,t)=>{a[t]>9&&r.add(o.pos,o.index,e)}),this.crowd=e.many(`prism`,i,{levels:[o],mat:uv,solid:!1,key:`crystals`,up:.5,see:700},e=>e*.61803%1),this.len=new Float32Array(a),this.rest=new Float32Array(a.length),i.forEach((e,t)=>{let n=new B(0,.55,0).applyMatrix4(e);this.mid.push(n);let r=this.key(n.x,n.y,n.z),i=this.near.get(r);i?i.push(t):this.near.set(r,[t])})}key(e,t,n){return Math.floor(e/16)+512+(Math.floor(t/16)+64)*2048+(Math.floor(n/16)+256)*2048*256}strike(e,t=0,n=!0){this.rest[e]>0||(this.rest[e]=2.6,this.on.push({i:e,t:-t}),n&&this.onChime(this.mid[e],Math.min(1,Math.max(0,1-(this.len[e]-4)/24))))}update(e,t,n){if(t.distanceTo(nv)<175&&(this.wait-=e,this.wait<0)){this.wait=.07;let e=-1,r=(7.5+n*.1)**2;for(let n=-1;n<2;n++)for(let i=-1;i<2;i++)for(let a=-1;a<2;a++)for(let o of this.near.get(this.key(t.x+n*16,t.y+i*16,t.z+a*16))??[]){if(this.rest[o]>0)continue;let n=this.mid[o].distanceToSquared(t)-this.len[o]*3;n<r&&(r=n,e=o)}if(e>=0){this.strike(e);let t=this.mid[e],n=0;for(let e=-1;e<2;e++)for(let r=-1;r<2;r++)for(let i of this.near.get(this.key(t.x+e*16,t.y,t.z+r*16))??[])n<9&&this.rest[i]<=0&&(this.strike(i,.12+t.distanceTo(this.mid[i])*.03,!1),n++)}}if(!this.on.length&&!this.rest.length)return;for(let t=0;t<this.rest.length;t++)this.rest[t]>0&&(this.rest[t]-=e);let r=0;for(let t of this.on){t.t+=e;let n=t.t<0?0:Math.max(0,1-t.t/1.7);this.crowd.set(t.i,n),t.t<1.7&&(this.on[r++]=t)}this.on.length&&this.crowd.soon(),this.on.length=r}sing(e){this.mid.forEach((t,n)=>{this.rest[n]=0;let r=t.distanceTo(e);this.strike(n,r/55,n%41==0)})}},fv={x:-56,z:-70,r:46,y:420},pv=class{mesh;uni={uShaft:{value:1},uPal:{value:0},uHaze0:{value:.035}};constructor(e){this.mesh=new nc(new So().setAttribute(`position`,new W(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),new ul({glslVersion:xt,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,uniforms:{...t0,...this.uni},vertexShader:`in vec3 position; void main(){ gl_Position = vec4(position, 1.); }`,fragmentShader:`${Z}
      out vec4 o; uniform sampler2D tDepth; uniform sampler3D tN3; uniform vec3 uSkyC, uWarmC; uniform vec4 uPt[8]; uniform vec3 uPtC[8]; uniform float uShaft, uPal, uHaze0; uniform int uPtN;
      float er(float x){ return x / sqrt(1. + x * x * .82); }
      // Light in a soft column, added up along the line of sight
      float col(vec3 d, float D, float S){ vec2 h = uCam.xz - vec2(${fv.x}., ${fv.z}.); float k = max(length(d.xz), .02), t0 = -dot(h, d.xz) / (k * k); vec2 m = h + d.xz * t0; return exp(-dot(m, m) / (S * S)) * S / k * .886 * max(0., er(k * (D - t0) / S) - er(-k * t0 / S)); }
      void main(){ vec2 uv = gl_FragCoord.xy / uRes; float z = textureLod(tDepth, uv, 0.).r; vec4 q = uInvVP * vec4(vec3(uv, z) * 2. - 1., 1.); vec3 d = q.xyz / q.w - uCam; float D = length(d); d /= D; D = min(D, 1400.); vec3 c = vec3(0.);
        // The far side of the hall fades into a little blue, so that what is near stands out against it
        { float y = uCam.y + d.y * min(D, 500.) * .5; c += uSkyC * uHaze0 * (1. - exp(-D * .0024)) * (.22 + .78 * smoothstep(-260., 120., y)); }
        if (uShaft > 0.) { vec2 h = vec2(${fv.x}., ${fv.z}.) - uCam.xz; float k = max(dot(d.xz, d.xz), 1e-4), tm = clamp(dot(h, d.xz) / k, 0., D), y = uCam.y + d.y * tm; float n = 0., j = h21(gl_FragCoord.xy); for (int i = 0; i < 5; i++) { float t = clamp(tm + (float(i) + j - 2.5) * 16., 0., D); vec3 p = uCam + d * t; n += texture(tN3, vec3(p.x * .011, p.y * .0024 + uTime * .006, p.z * .011)).a; } n = smoothstep(.30, .70, n * .2);
          float f = smoothstep(-90., 330., y) * .85 + .15; c += uSkyC * uShaft * f * (col(d, D, 34.) * .00125 * (.35 + 1.1 * n) + col(d, D, 105.) * .00022); if (z >= 1. && d.y > .1) c += uSkyC * uShaft * 1.6; }
        for (int i = 0; i < uPtN; i++) { float g = caught(uCam, d, min(D, 900.), uPt[i].xyz); /* the light of the open gate comes from all of it, not from one point */ if (uPt[i].w > 300.) g /= 1. + g * 12.; c += uPtC[i] * g * .00055; }
        c += uWarmC * uPal * (caught(uCam, d, D, vec3(0., 120., -80.)) * .9 + caught(uCam, d, D, vec3(0., 60., 10.)) * .6);
        o = vec4(c, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,e.add(this.mesh)}},mv={at:new B(1.5,12.4,-204.5),tall:29,turn:.1},hv=-196;async function gv(e){let t=new Uint8Array(e);for(let e=0;e<13824;e++)for(let n=1,r=e*112;n<112;n++)t[r+n]=t[r+n]+t[r+n-1]&255;let n=new pr(t,112,144,96);return n.format=k,n.type=d,n.minFilter=n.magFilter=c,n.wrapS=n.wrapT=n.wrapR=r,n.unpackAlignment=1,n.needsUpdate=!0,n}var _v=(e,t,n)=>{let r=e*374761393+t*668265263+n*0x7fffffff*.37|0;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/0xffffffff},vv=(e,t,n)=>{let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e=>e*e*(3-2*e),s=o(e-r),c=o(t-i),l=o(n-a),u=(e,t,n)=>_v(r+e,i+t,a+n);return q(q(q(u(0,0,0),u(1,0,0),s),q(u(0,1,0),u(1,1,0),s),c),q(q(u(0,0,1),u(1,0,1),s),q(u(0,1,1),u(1,1,1),s),c),l)},yv=e=>7*Math.sin(e/21)*J(0,-22,e)*J(-138,-112,e),bv=e=>q(-3.4+1.1*Math.sin(e/13),-5.5,J(-120,-150,e)),xv=e=>{let t=J(-112,-156,e);return q(6.2+1.1*Math.sin(e/11.3)+1.6*J(-6,14,e),27,t)},Sv=e=>q(15+4*Math.sin(e/17),34,J(-108,-160,e)),Cv=(e,t,n,r=1)=>Math.abs(e)>12&&n<-140&&n>-193&&Math.hypot((n+168)/11.5,(t-8)/10.5)<r,wv=(e,t)=>{let n=e[t],r=e[t+1],i=e[t+2];if(Math.abs(n)<=12)return;let a=(i+168)/11.5,o=(r-8)/10.5,s=Math.hypot(a,o);s>=.925&&s<1&&(e[t+2]=-168+a/s*11.5,e[t+1]=8+o/s*10.5)};function Tv(){let e=new Float32Array(211680),t=new B,n=[];for(let n=0;n<420;n++){let r=n/419,i=r<.86?q(16,-195,r/.86):hv,a=r<.86?1:1-((r-.86)/.14)**.8,o=J(8.5,16,i),s=xv(i)+10*o,c=Sv(i)+14*o,l=bv(i)-6*o,u=yv(i),d=J(-182,hv,i);for(let o=0;o<168;o++){let f=o/168*Math.PI*2-Math.PI/2,p=Math.cos(f),m=Math.sin(f),h=J(-112,-156,i),g=Math.sign(p)*Math.abs(p)**q(.55,.8,h)*s,_=m<0?+m:m;l+c,_=_<0?l+(1+_)*c*.16:l+c*.16+_*c*.84,g*=q(1-.62*J(.35,1,(_-l)/c),1-.25*J(.5,1,(_-l)/c),h);let v=u,y=l+c*.36;g=u+g,g=v+(g-v)*a,_=y+(_-y)*a,t.set(g,_,i);let b=vv(g*.19,_*.15,i*.19),x=vv(g*.55+7,_*.38,i*.55),S=vv(g*1.5,_*1.1+3,i*1.5),C=Math.abs(vv(g*.42+40,_*.3,i*.42)-.5)*2,w=J(l+.4,l+2.4,_),T=((b-.5)*3.4+(x-.5)*1.5+(S-.5)*.36-(1-C)**3*.7)*q(.42,1,w)*q(1,.1,d*J(.2,1,1-Math.abs(a-.5))*+(r>=.86))*q(1,1.5,h);if(r>=.86){T*=.32,e[(n*168+o)*3]=t.x,e[(n*168+o)*3+1]=t.y,e[(n*168+o)*3+2]=i-T*1.6;continue}let E=(g-v)/s,D=(_-y)/c,O=Math.hypot(E,D)||1;e[(n*168+o)*3]=g-E/O*T,e[(n*168+o)*3+1]=_-D/O*T*.7,e[(n*168+o)*3+2]=i+(x-.5)*.8*(1-d)}}for(let t=0;t<70560;t++)wv(e,t*3);let r=t=>Cv(e[t*3],e[t*3+1],e[t*3+2],.9999);for(let e=0;e<419;e++)for(let t=0;t<168;t++){let i=e*168+t,a=e*168+(t+1)%168;for(let[e,t,o]of[[i,i+168,a],[a,i+168,a+168]])r(e)||r(t)||r(o)?n.push(i,i,i):n.push(e,t,o)}let i=new So;return i.setAttribute(`position`,new W(e,3)),i.setIndex(n),i.computeVertexNormals(),i}function Ev(e,t,n){let r=[],i=[],a=new Map,o=1e5,s=t=>Math.abs(e[t*3])>12&&Math.hypot((e[t*3+2]+168)/11.5,(e[t*3+1]-8)/10.5)<1.5&&e[t*3+2]>-192;for(let e=0;e<t.length;e+=3){let n=[t[e],t[e+1],t[e+2]];if(n[0]!==n[1]&&s(n[0])&&s(n[1])&&s(n[2]))for(let e=0;e<3;e++){let t=n[e],r=n[(e+1)%3];a.has(r*o+t)?a.delete(r*o+t):a.set(t*o+r,1)}}let c=new Map;for(let t of a.keys()){let n=Math.floor(t/o),r=t%o,i=t=>Math.hypot((e[t*3+2]+168)/11.5,(e[t*3+1]-8)/10.5);i(n)<1.22&&i(r)<1.22&&c.set(n,r)}for(;c.size;){let t=c.keys().next().value,a=[t],o=c.get(t);for(c.delete(t);o!==void 0&&o!==t&&a.length<4e3;){a.push(o);let e=c.get(o);c.delete(o),o=e}if(a.length<40)continue;let s=Math.sign(e[t*3]),l=[0,0,29,33,36,39.5],u=[1,1,.95,.965,1,1.12],d=a.length,f=r.length/3,p=e=>-168-7*Math.max(0,(e-18)/25)**1.2,m=a.map(t=>Math.atan2((e[t*3+1]-8)/10.5,(e[t*3+2]+168)/11.5)),h=l.map(e=>{if(!e)return null;let t=Math.max(35,e),r=Array.from({length:72},(e,r)=>{let i=r/72*Math.PI*2;return Math.min(22,n(s*t,9,p(t),Math.sin(i),Math.cos(i)))});return r.map((e,t)=>(Math.min(r[t],r[(t+1)%72],r[(t+71)%72])*2+r[(t+2)%72]+r[(t+70)%72])/4)}),g=(e,t)=>{let n=(t/(Math.PI*2)+1)%1*72,r=Math.floor(n);return q(e[r%72],e[(r+1)%72],n-r)};a.forEach((t,n)=>{let i=Math.abs(e[t*3]),a=e[t*3+1],o=e[t*3+2],c=m[n],d=e=>{let t=g(h[e],c)*u[e];return[l[e],9+Math.sin(c)*t,p(l[e])+Math.cos(c)*t]},f=d(2);r.push(s*i,a,o);let _=.45;r.push(s*q(i,Math.max(i+.5,f[0]),_),q(a,f[1],_)-.4*Math.sin(c),q(o,f[2],_)-.4*Math.cos(c));for(let e=2;e<l.length;e++){let t=d(e);r.push(s*Math.max(i+e*.4,t[0]),t[1],t[2])}});let _=l.length;for(let e=0;e<d;e++)for(let t=0;t<_-1;t++){let n=f+e*_+t,r=f+(e+1)%d*_+t;i.push(n,n+1,r,r,n+1,r+1)}}{let t=r.length/3,n=[[1,0],[1.16,.5],[1.4,.8],[1.8,.9],[2.3,.9]],a=[0,0];for(let t=0;t<168;t++)a[0]+=e[t*3]/168,a[1]+=e[t*3+1]/168;for(let t=0;t<168;t++)for(let[i,o]of n)r.push(a[0]+(e[t*3]-a[0])*i,a[1]+(e[t*3+1]-a[1])*i,e[t*3+2]+o);let o=n.length;for(let e=0;e<168;e++)for(let n=0;n<o-1;n++){let r=t+e*o+n,a=t+(e+1)%168*o+n;i.push(r,a,r+1,a,a+1,r+1)}}let l=new So;return l.setAttribute(`position`,new W(new Float32Array(r),3)),l.setIndex(i),l.computeVertexNormals(),l}function ey(e){let t=[],n=[];for(let n=0;n<=14;n++)for(let r=0;r<9;r++){let i=n/14,a=r/9*6.2832,o=.13*(1-i)**1.25*(1+.28*Math.sin(i*38+e*9)*(1-i)+.25*vv(r*1.3+e*7,i*6,0))+.003;t.push(Math.cos(a)*o+.03*Math.sin(i*3+e)*i,-i,Math.sin(a)*o)}for(let e=0;e<14;e++)for(let t=0;t<9;t++){let r=e*9+t,i=e*9+(t+1)%9;n.push(r,i,r+9,i,i+9,r+9)}let r=new So;return r.setAttribute(`position`,new W(new Float32Array(t),3)),r.setIndex(n),r.computeVertexNormals(),r}var ty=e=>`${Z}
in vec3 position, normal; ${e?`in mat4 instanceMatrix;`:``} out vec3 vP, vN; void main(){ ${e?`vP = (instanceMatrix * vec4(position, 1.)).xyz; vN = mat3(instanceMatrix) * normal;`:`vP = position; vN = normal;`} gl_Position = uVP * vec4(vP, 1.); }`,ny=`${Z}
in vec3 vP, vN; out vec4 o; uniform sampler3D tN3, tChild; uniform vec3 uAt, uHeartC; uniform float uTall, uTurn, uHeart, uCrack, uSky1; uniform vec3 uRoomP, uRoomC; const float uClear = CLEAR_;
float kid(vec3 p, out vec3 q){ p -= uAt; float c = cos(uTurn), s = sin(uTurn); p = vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z) / uTall; q = p; vec3 u = p / vec3(.84, 1.08, .72) + .5; vec3 e = max(abs(p) - vec3(.41, .53, .35), 0.); float out1 = length(e); return ((texture(tChild, clamp(u, .004, .996)).r - .5) * .2 + out1) * uTall; }
// Cracks: walls of a loose honeycomb, thin and bright
float crack(vec2 p, float w){ vec2 i = floor(p), f = p - i; vec2 mr = vec2(0.); float md = 8.; vec2 mg = vec2(0.); for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(x, y), r = g + vec2(h21(i + g), h21(i + g + 31.7)) - f; float d = dot(r, r); if (d < md) { md = d; mr = r; mg = g; } } md = 8.; for (int y = -2; y < 3; y++) for (int x = -2; x < 3; x++) { vec2 g = mg + vec2(x, y), r = g + vec2(h21(i + g), h21(i + g + 31.7)) - f; if (dot(mr - r, mr - r) > 1e-5) md = min(md, dot(.5 * (mr + r), normalize(r - mr))); } return 1. - smoothstep(0., w, md); }
void main(){
  vec3 V = uCam - vP; float D = length(V); V /= D; vec3 N = normalize(vN); if (dot(N, V) < 0.) N = -N; vec3 G = N;
  // Its skin: broad scoops are in the mesh, fine ones here
  vec3 s1 = texture(tN3, vP * .07).rga, s2 = texture(tN3, vP * .24 + .2).rga; const vec2 E = vec2(.034, 0.); vec3 a1 = vec3(texture(tN3, vP * .07 + E.xyy).a, texture(tN3, vP * .07 + E.yxy).a, texture(tN3, vP * .07 + E.yyx).a) - s1.z, a2 = vec3(texture(tN3, vP * .24 + E.xyy).a, texture(tN3, vP * .24 + E.yxy).a, texture(tN3, vP * .24 + E.yyx).a) - s2.z;
  float cl = smoothstep(-166., -190., vP.z); float near = 1. - smoothstep(8., 40., D); N = normalize(N - (a1 * 1.3 + a2 * .8 * near) * mix(1., .16, cl)); if (dot(N, V) < .02) N = normalize(N + V * (.03 - dot(N, V)));
  float snow = smoothstep(.50, .80, G.y + (s1.x - .5) * .7 + (s2.x - .5) * .3) * (1. - cl); float rime = smoothstep(.50, 1.05, s1.x * .7 + s2.x * .35 + G.y * .25) * .10 * (1. - snow) * (1. - cl);
  float f; vec3 lit = lampAt(vP, N, .1, f), L = normalize(uLamp - vP), H = normalize(L + V); float nv = max(dot(N, V), .02), fr = .02 + .98 * pow(1. - nv, 5.);
  // Into the ice
  vec3 R = refract(-V, N, .763); float far = mix(6., 17., uClear), T = 1.; vec3 col = vec3(0.), ab = vec3(.46, .125, .045) * mix(1.25, .42, cl); int n = uClear > .5 ? 32 : 7; float st = uClear > .5 ? .55 : far / float(n), j = h21(gl_FragCoord.xy + floor(uTime * 60.) * vec2(17.3, 9.1)), t = st * j; float ldep = max(.25, dot(uLamp - vP, G)); bool hit = false; vec4 b = vec4(.5);
  for (int i = 0; i < n; i++) {
    vec3 p = vP + R * t; vec3 q; if (t > far || T < .025) break; float kd = uClear > .5 ? kid(p, q) : 9.; float dt = uClear > .5 ? clamp(kd * .62, .13, st + max(0., kd - 2.) * .16 + t * .02) : st;
    vec3 dl = uLamp - p; float d2 = dot(dl, dl), d = sqrt(d2), inIce = max(0., -dot(p - vP, G)), path = inIce * d / (ldep + inIce); // how far the lamp's light has come through ice
    vec3 li = uLampC * vec3(.60, .92, 1.62) / (d2 + 2.); vec3 lb = li * exp(-ab * (path + t) * .42); li *= exp(-ab * (path + t));
    if (kd < .04) { // flesh
      vec3 g; vec3 z; float e = .22; g = vec3(kid(p + vec3(e, 0., 0.), z) - kid(p - vec3(e, 0., 0.), z), kid(p + vec3(0., e, 0.), z) - kid(p - vec3(0., e, 0.), z), kid(p + vec3(0., 0., e), z) - kid(p - vec3(0., 0., e), z)); g = normalize(g + 1e-5); float nl = dot(g, dl / d), ve = texture(tN3, p * .16).a; vec3 skin = mix(vec3(.30, .20, .17), vec3(.17, .07, .075), smoothstep(.25, .95, ve));
      col += T * (skin * li * (max(0., nl * .82 + .18) * 2.6) + pow(max(0., dot(g, normalize(dl / d - R))), 18.) * li * .35 + uHeartC * uHeart * exp(-ab * t) * exp(-length((q - vec3(-.02, -.02, 0.)) * vec3(1., 1., .6)) * 4.6) * (.35 + .65 * pow(1. - abs(dot(g, R)), 2.))); hit = true; T = 0.; break; }
    if (uClear < .5 || (i & 1) == 0) b = texture(tN3, p * vec3(.060, .028, .060)); float haze = mix(.018 + .30 * sq(smoothstep(.42, .86, b.a)) + (uClear > .5 ? .02 : .10 * sq(smoothstep(.45, .9, texture(tN3, p * .17 + .4).g))), .016 + .03 * smoothstep(.5, .8, b.a), cl), plane = 0.;
    // Old cracks, healed, that flash as the lamp goes by
    float w1 = abs(fract(dot(p, vec3(.061, .043, .022)) + b.a * .16) - .5), w2 = abs(fract(dot(p, vec3(-.047, .031, .058)) + b.r * .12) - .5); plane = smoothstep(.009, .0, w1) * smoothstep(.45, .65, b.g) + smoothstep(.007, .0, w2) * smoothstep(.42, .6, b.a);
    // Behind the child the ice is milky and gives the light back, so that it stands dark before it
    float milk = uClear > .5 ? smoothstep(uAt.z + 3., uAt.z - 5., p.z) * .13 * (.75 + .5 * b.a) : 0.; col += T * (1. - exp(-milk * dt)) * (lb * 6. + uHeartC * uHeart * .55 * exp(-ab * t * .5) * exp(-length((p - uAt) * vec3(1., .72, .4)) * .16));
    float sc = haze + plane * .8; float a = 1. - exp(-sc * dt * .55);
    col += T * a * li * mix(4.2, 6., cl); col += T * a * uHeartC * uHeart * exp(-ab * t) * exp(-max(kd, 0.) * .22) * .9 * step(.5, uClear); col += T * a * uSky1 * vec3(.10, .24, .34) * exp(-ab * (t + max(0., 24. - p.y) * .35)); T *= (1. - a * .8) * exp(-milk * dt * .8); t += dt;
  }
  vec3 ice = col; vec3 white = vec3(.84, .9, .96); vec3 c = ice * (1. - fr);
  c = mix(c, c * .35 + white * (lit * .9 + amb(N)), max(snow, rime)); float gl = mix(1., .25, max(snow, rime));
  // Wet shine: the lamp itself, and its long smear
  c += uLampC * f * (pow(max(0., dot(N, H)), 420.) * 9. + pow(max(0., dot(N, H)), 48.) * .55) * gl * step(0., dot(G, L)) * mix(.24, .09, cl); c += fr * (uLampC * .006 / (1. + .02 * D * D) + uSky1 * vec3(.08, .16, .22)) * gl + amb(N) * .25;
  if (snow > .01) { vec2 g = vP.xz * 11.; float r = h21(floor(g)); c += snow * step(.93, r) * pow(max(0., dot(normalize(N + (vec3(r, h21(floor(g) + 3.), h21(floor(g) + 9.)) - .5) * 1.4), H)), 60.) * uLampC * f * 3.; }
  if (uCrack > 0. && uClear > .5) { vec2 p = vP.xy - vec2(uAt.x, uAt.y - 2.); float r = length(p), k = smoothstep(uCrack * 46., uCrack * 46. - 7., r + (s1.x - .5) * 14.); vec2 bend = (s2.xy - .5) * .014 + (s1.xy - .5) * .10; float wide = .0035 + .0065 * uCrack;
    // A few long splits, and round them the ice gone white with small ones
    float big = crack(vP.xy * vec2(.085, .060) + bend, wide), halo = crack(vP.xy * vec2(.085, .060) + bend, .16), small = crack(vP.xy * vec2(.42, .29) + bend * 2.6 + 7., .022) * halo * halo * smoothstep(.15, .7, uCrack);
    float fade = exp(-r * .045), dust = halo * halo * halo * smoothstep(.35, .8, s2.z) * .10 * uCrack; c += ((big * 1.5 + small * .45) * (uHeartC * (.10 + uHeart * .55) + vec3(.55, .85, 1.) * (.10 + .55 * uCrack)) + dust * (vec3(.35, .55, .65) + uHeartC * uHeart * .4)) * k * fade; }
  // The light of the great lamp in the whole hall
  { vec3 q = uRoomP - vP; float d2 = dot(q, q), nl = dot(N, q / sqrt(d2)); c += uRoomC * (vec3(.10, .20, .26) * (.5 + .8 * s1.z) * (.45 + .55 * max(0., nl)) + white * .55 * max(snow, rime) * max(0., nl + .2) + vec3(.5, .8, 1.) * pow(max(0., dot(N, normalize(q / sqrt(d2) + V))), 40.) * .5) * mix(1., .30, cl) / (d2 + 160.); }
  o = vec4(max(c, 0.), 1.);
}`,ry=class{pos;group=new _i;uni={tN3:X.tN3,tChild:{value:null},uAt:{value:mv.at},uTall:{value:mv.tall},uTurn:{value:mv.turn},uHeart:{value:0},uHeartC:{value:new B(2.4,.42,.16)},uCrack:{value:0},uSky1:{value:0},uRoomP:{value:new B(0,0,0)},uRoomC:{value:new B(0,0,0)}};neck;index;join;constructor(e,t={},n={}){this.uni.tChild.value=e;let r=(e,r=!1)=>new ul({glslVersion:xt,side:r?2:1,vertexShader:ty(r),fragmentShader:ny.replace(`CLEAR_`,e?`1.`:`0.`),uniforms:{...X,...this.uni,...t,...e?n:{}}}),i=Tv();this.pos=i.attributes.position.array;let a=i.index.array,o=338688,s=i.clone();i.setIndex(new W(new Uint32Array(a.subarray(0,o)),1)),s.setIndex(new W(new Uint32Array(a.subarray(o)),1));let c=new nc(i,r(0)),l=new nc(s,r(1));c.frustumCulled=l.frustumCulled=!1,c.material.side=l.material.side=2,this.group.add(c,l),this.index=a.slice(),this.join=e=>{this.neck=Ev(this.pos,this.index,e);let t=new nc(this.neck,c.material);t.frustumCulled=!1,t.renderOrder=3,this.group.add(t)};let u=new mc(ey(1),r(0,!0),260),d=new H,f=new yn,p=new B,m=new B,h=i.attributes.position,g=i.attributes.normal,_=0;for(let e=0;e<9e3&&_<260;e++){let t=Math.floor(_v(e,3,1)*o/6),n=h.getZ(t),r=h.getY(t);if(Math.abs(g.getY(t))<.45||r<bv(n)+Sv(n)*.45)continue;let i=.5+3.6*_v(e,9,2)**2.2;m.set(h.getX(t)+_v(e,1,7)-.5,r+.25,n+_v(e,2,7)-.5),p.set(.55+i*.42,i,.55+i*.42),d.compose(m,f.setFromAxisAngle(new B(0,1,0),e),p),u.setMatrixAt(_++,d)}u.count=_,u.frustumCulled=!1,this.group.add(u),this.group.traverse(e=>e.renderOrder=3)}},iy=new B,ay=class{ice;toWorld=new H().set(0,0,-1,S1.x+16,0,1,0,S1.y,1,0,0,S1.z,0,0,0,1);back=this.toWorld.clone().invert();vp={value:new H};cam={value:new B};lamp={value:new B};lampC={value:new U};lamp2={value:new B};lampC2={value:new U};pulse=0;near=0;async load(e){let t=(e,t,n)=>({value:new U(e,t,n)});this.ice=new ry(await gv(e),{uVP:this.vp,uCam:this.cam,uLamp:this.lamp,uLampC:this.lampC,uLampR:{value:120},uUp:t(.024,.04,.058),uLow:t(.008,.01,.013),uSide:t(0,0,0),uSunC:t(0,0,0)},{uLamp:this.lamp2,uLampC:this.lampC2}),this.ice.group.traverse(e=>e.frustumCulled=!1)}at(e,t,n){return new B(e,t,n).applyMatrix4(this.toWorld)}static way(){let e=[];for(let t=22;t>-150;t-=11)e.push([S1.x+16-t,bv(t)+S1.y+(t>10?6.5:5.2),S1.z+yv(t)]);return e}static mouth(e,t,n){if(e>S1.x+157&&e<S1.x+216&&Math.abs(n-S1.z)<30&&t>-20&&t<40)return!0;if(e<S1.x+2||e>S1.x+34)return!1;let r=n-S1.z-yv(S1.x+16-e),i=bv(S1.x+16-e)+S1.y;return Math.abs(r)<11&&t>i-3&&t<i+15}solid(e){let t=this.ice.index,n=[];for(let e=0;e+2<420;e+=2)for(let r=0;r<168;r+=2){let i=e*168+r,a=e*168+(r+2)%168,o=i+336,s=a+336,c=i*3,l=this.ice.pos;if(Cv(l[c],l[c+1],l[c+2],1.35)||Cv(l[s*3],l[s*3+1],l[s*3+2],1.35))for(let i of[e,e+1])for(let e of[r,r+1])for(let r=0,a=6*(i*168+e);r<6;r+=3)t[a+r]!==t[a+r+1]&&n.push(t[a+r],t[a+r+1],t[a+r+2]);else n.push(i,o,a,a,o,s)}e.add(this.ice.pos,n,this.toWorld)}join(e){let t=new B,n=new B,r=this.toWorld;this.ice.join((i,a,o,s,c)=>e.ray(t.set(i,a,o).applyMatrix4(r),n.set(0,s,c).transformDirection(r),60)),e.add(this.ice.neck.getAttribute(`position`).array,Array.from(this.ice.neck.index.array),r)}update(e,t,n,r,i=null,a=!0){let o=a;if(this.ice.group.visible=o,!o)return;this.vp.value.multiplyMatrices(X.uVP.value,this.toWorld),this.cam.value.copy(t).applyMatrix4(this.back),iy.copy(X.uLamp.value).applyMatrix4(this.back),this.lamp.value.copy(iy);let s=1-Math.min(1,Math.max(0,(iy.z+165)/45));this.near=s,this.lampC.value.setRGB(1,.6,.29).multiplyScalar((11+30*s)*r),i?(this.lamp2.value.copy(i).applyMatrix4(this.back),this.lampC2.value.setRGB(1,.6,.29).multiplyScalar(46*r)):(this.lamp2.value.copy(iy),this.lampC2.value.copy(this.lampC.value)),i&&this.ice.uni.uRoomP.value.copy(this.lamp2.value);{let t=(n>.9)*900*(.9+.1*r)*(1+.8*this.pulse),i=this.ice.uni.uRoomC.value,a=1-Math.exp(-1.6*e);i.x+=(.62*t-i.x)*a,i.y+=(.88*t-i.y)*a,i.z+=(1.1*t-i.z)*a}this.pulse*=Math.exp(-3*e),this.ice.uni.uHeart.value=n*(.14+1.5*this.pulse),this.ice.uni.uSky1.value=.012}},oy=class{max;thin={value:.0011};mesh;n=0;a;c;A;C;g;constructor(e,t=900){this.max=t;let n=this.g=new hu;n.setAttribute(`position`,new W(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),n.setIndex([0,1,2,0,2,3]),this.a=new Float32Array(t*4),this.c=new Float32Array(t*4),this.A=new oc(this.a,4),this.C=new oc(this.c,4),this.A.setUsage(bt),this.C.setUsage(bt),n.setAttribute(`iA`,this.A),n.setAttribute(`iC`,this.C),this.mesh=new nc(n,new ul({glslVersion:xt,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,uniforms:{...X,uThin:this.thin},vertexShader:`${Z}
in vec2 position; in vec4 iA, iC; out vec2 vQ; flat out vec4 vC; flat out float vD; flat out float vS; void main(){ vec4 c = uVP * vec4(iA.xyz, 1.); vQ = position; vC = iC; vS = fract(dot(iA.xyz, vec3(.13, .37, .71)) * .0 + float(gl_InstanceID) * .618); vD = c.w; float s = abs(iA.w), k = floor(iC.w); if (c.w < .3) { gl_Position = vec4(2., 2., 2., 1.); return; }
        float px = s * uRes.y / c.w; // never smaller than a point one can see, then dimmer instead
        float r = max(px, k > 0. ? 1.1 : 1.6); vC.rgb *= min(1., px * px / (r * r) + (k > 0. ? 0. : .12)); vec2 q = position * r / uRes; if (k < 1.) q.y += r / uRes.y * .3; gl_Position = vec4(c.xy + q * c.w, c.z, c.w); }`,fragmentShader:`${Z}
      in vec2 vQ; flat in vec4 vC; flat in float vD, vS; out vec4 o; uniform sampler2D tDepth; uniform sampler3D tN3; uniform float uThin;
      void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec4 q = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); float w = (uVP * vec4(q.xyz / q.w, 1.)).w, show = smoothstep(-.8, .4, w - vD); if (show <= 0.) discard; float r2 = dot(vQ, vQ), hazy = exp(-vD * uThin); vec3 c;
        if (vC.w < 1.) { // a flame: a drop of light that never holds still, in its own halo
          vec2 p = vQ * 3.4 + vec2(0., .55); float n = texture(tN3, vec3(p.x * .22 + vS * 7., p.y * .16 - uTime * .85, vS)).r - .5; p.x += n * .9 * smoothstep(-.3, 1.2, p.y); float h = clamp((p.y + .55) / 1.9, 0., 1.), wd = .40 * pow(max(h, 1e-3), .42) * pow(1. - h, .85) * 1.7, f = smoothstep(wd, wd * .35, abs(p.x)) * step(-.55, p.y) * step(p.y, 1.35), core = smoothstep(wd * .62, wd * .1, abs(p.x)) * smoothstep(1., .1, h);
          float fl = .85 + .15 * sin(uTime * 9. + vS * 40.) * sin(uTime * 5.3 + vS * 11.); c = vC.rgb * (f * 2.2 + exp(-r2 * 26.) * .8 + exp(-r2 * 5.) * .07 * smoothstep(1., .6, r2)) * fl + vec3(1., .9, .7) * core * lum(vC.rgb) * 2.5; }
        else { float a = exp(-r2 * 7.) + .5 * exp(-r2 * 40.); c = vC.rgb * a * smoothstep(1., .55, r2); }
        o = vec4(c * show * hazy, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=4,e.add(this.mesh)}begin(){this.n=0}put(e,t,n,r=1,i=1){if(this.n>=this.max)return;let a=this.n++*4;this.a[a]=e.x,this.a[a+1]=e.y,this.a[a+2]=e.z,this.a[a+3]=t,this.c[a]=n.r*r,this.c[a+1]=n.g*r,this.c[a+2]=n.b*r,this.c[a+3]=i}end(){this.g.instanceCount=this.n,this.A.clearUpdateRanges(),this.C.clearUpdateRanges(),this.A.addUpdateRange(0,this.n*4),this.C.addUpdateRange(0,this.n*4),this.A.needsUpdate=this.C.needsUpdate=!0,this.mesh.visible=this.n>0}};function sy(e){let t=new Uint32Array(e,0,1)[0],n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),r=new Map;for(let i of n.m){let n=4+t+i.at,{n:a,k:o}=i,s=t=>{let r=new Uint8Array(e,n,t);return n+=t,r},c=()=>{let e=s(a),t=s(a),n=new Int16Array(a);for(let r=0,i=0;r<a;r++){let a=e[r]|t[r]<<8;i=i+(a>>1^-(a&1))<<16>>16,n[r]=i}return n},l=()=>{let e=s(a),t=new Uint8Array(a);for(let n=0,r=0;n<a;n++)t[n]=r=r+e[n]&255;return t},u=[c(),c(),c()],d=[l(),l(),l()],f=[c(),c()],p=l(),m=[l(),l(),l()],h=s(o),g=s(o),_=s(o),v=new Uint32Array(o);for(let e=0,t=0;e<o;e++){let n=h[e]|g[e]<<8|_[e]<<16;t+=n>>1^-(n&1),v[e]=t}let y=new ArrayBuffer(a*20),b=new Int16Array(y),x=new Uint8Array(y),S=new Float32Array(a*3),C=i.s/32767,w=0;for(let e=0;e<a;e++){let t=e*10,n=e*20;for(let r=0;r<3;r++){b[t+r]=u[r][e];let i=u[r][e]*C;S[e*3+r]=i,x[n+10+r]=d[r][e],x[n+14+r]=m[r][e]}b[t+3]=f[0][e],b[t+4]=f[1][e],x[n+13]=0,x[n+17]=p[e],w=Math.max(w,S[e*3]**2+S[e*3+1]**2+S[e*3+2]**2)}let T=new So,E=new Co(b,10),D=new Co(new Int8Array(y),20),O=new Co(x,20);T.setAttribute(`position`,new Eo(E,3,0,!1)),T.setAttribute(`aT`,new Eo(E,2,3,!1)),T.setAttribute(`normal`,new Eo(D,3,10,!0)),T.setAttribute(`aL`,new Eo(O,4,14,!0)),T.setIndex(new W(v,1)),T.boundingSphere=new fo(new B,Math.sqrt(w)),r.set(i.name,{name:i.name,geo:T,pos:S,index:v,size:C})}return{parts:r,put:n.put}}var cy=new yn,ly=new B(0,1,0),uy=e=>new H().compose(new B(e[1],e[2],e[3]),cy.setFromAxisAngle(ly,e[4]),new B(e[5],e[5],e[5])),dy={uLit:{value:new Float32Array(9)}},fy=`
float shaftAt(vec3 p){ float r2 = dot(p.xz - vec2(${fv.x}., ${fv.z}.), p.xz - vec2(${fv.x}., ${fv.z}.)); return (exp(-r2 / 7000.) + .16 * exp(-r2 / 80000.)) * smoothstep(-160., 60., p.y); }
`,py=(e,t,n,r=0,i=0)=>`${Z}
${n0}${r0}in vec3 position, normal; in vec2 aT; in vec4 aL; ${e?`in mat4 instanceMatrix; in vec4 iW;
#define modelMatrix instanceMatrix
`:`uniform mat4 modelMatrix; uniform vec4 uW;
#define iW uW
`} out vec3 vF, vFd; flat out vec4 vW; uniform float uSize; ${i?`uniform vec4 uWatch; out float vEye;`:``} out vec3 vP, vN, vO, vL; out vec2 vT; flat out int vC; void main(){ vN = mat3(modelMatrix) * normal; vO = position * uSize; ${n?`float fl = abs(vO.x), ph = uTime * (7.5 + fract(float(gl_InstanceID) * .618) * 3.) + float(gl_InstanceID) * 2.1; vO.y += fl * .55 * sin(ph) + fl * fl * .30 * sin(ph - 1.1);`:``} ${r?`{ float sw = ${r.toFixed(3)} * (sin(uTime * 1.1 + iW.z * 40.) + max(0., iW.w - 1.) * sin(uTime * 5.6 + iW.z * 9.) * 9.); float cs = cos(sw), sn = sin(sw); vO.xy = vec2(cs * vO.x - sn * vO.y, sn * vO.x + cs * vO.y); }`:``} ${i?`vec3 head = vO; { float tw = smoothstep(${(i-.05).toFixed(3)}, ${(i+.05).toFixed(3)}, vO.y) * step(length(vO.xz), .36); vec3 to = uLamp - instanceMatrix[3].xyz; float sc = length(instanceMatrix[0].xyz), far = length(to), an = atan(dot(to, instanceMatrix[0].xyz), dot(to, instanceMatrix[2].xyz)); an = clamp(an, -1.35, 1.35) * tw * smoothstep(uWatch.x, uWatch.x * .55, far) * (.9 + .1 * iW.z); float cs = cos(an), sn = sin(an); head.xz = vec2(cs * vO.x + sn * vO.z, -sn * vO.x + cs * vO.z); vN = mat3(modelMatrix) * vec3(cs * normal.x + sn * normal.z, normal.y, -sn * normal.x + cs * normal.z); vEye = uWatch.y * smoothstep(uWatch.z, uWatch.z * .4, far); } vP = (modelMatrix * vec4(head, 1.)).xyz;`:`vP = (modelMatrix * vec4(vO, 1.)).xyz;`} vW = iW; { vec4 q4 = airlight(vP + normalize(vN) * 6. + vec3(0., 3., 0.)); vF = uFireC[int(iW.y + .5)].rgb * (q4.w * burns(int(iW.y + .5), iW.x)); vFd = q4.xyz; } vL = aL.xyz; vT = aT / 64.; vC = int(aL.w * 255. + .5); vec3 q = vP; ${t?`q.y = -144. - q.y;`:``} gl_Position = uVP * vec4(q, 1.); }`,my=`${Z}${i0}${fy}${tv}
in vec3 vP, vN, vO, vL, vF, vFd; flat in vec4 vW; in vec2 vT; flat in int vC; out vec4 o; uniform float uLit[9]; uniform int uGroup; uniform float uFar, uGrain, uDust; uniform int uAs;
void main(){ vec3 G = normalize(vN), V = uCam - vP; float D = length(V); V /= D; if (dot(G, V) < 0. && vC != 10) G = -G; vec3 N = G, L = vL * vL; float ao = L.x, close = 1. - smoothstep(25., 110., D); int C = uAs >= 0 && vC != 10 ? uAs : vC; float lit = uGroup < 0 ? min(vW.w, 1.) : uLit[uGroup], gloss = 24., spec = .05, rough = 1.; float metal = 0.; vec3 alb = vec3(.1), em = vec3(0.), b = vec3(0.), b2; float t, t2;
  if (C == 0) { // glazed tiles: rows of round covers, each course lying over the next
    float u = fract(vT.x) - .5, v = vT.y; vec3 T = normalize(dFdx(vO) * dFdy(vT.x) - dFdy(vO) * dFdx(vT.x) + 1e-7), S = normalize(cross(N, T)); float w = fwidth(vT.x), keep = 1. - smoothstep(.25, .7, w), row = floor(vT.x), c = v + .5 * step(.27, abs(u)) + .06 * h11(row), fc = fract(c), id = h21(vec2(row + step(.27, abs(u)) * 57., floor(c)));
    if (uFar > .5) { vec3 Su = normalize(dFdx(vO) * dFdy(v) - dFdy(vO) * dFdx(v) + 1e-7); if (dot(Su, vec3(dFdx(vT.x), 0., 0.)) < 0.) Su = Su; N = normalize(N + Su * sin(u * 6.283) * .8 * keep * sign(dot(cross(T, Su), N))); }
    float lip = smoothstep(.0, .10, fc) * smoothstep(1., .90, fc); t = tri(3, vP / 3.1, G, b).x; t2 = tri(4, vP / 1.7, G, b2).x; float worn = smoothstep(.35, .75, t + (id - .5) * .5); alb = mix(vec3(.030, .055, .046), vec3(.115, .105, .080), worn * .75) * (.65 + .5 * id) * mix(1., .35 + .65 * lip, keep * close); spec = mix(.42, .06, worn); gloss = mix(120., 18., worn); N = normalize(N + (b * .25 + b2 * .16) * close + S * (1. - lip) * .5 * keep * close * (fc < .5 ? 1. : -1.)); }
  else if (C == 2 || C == 6) { t = tri(1, vO / 2.3, G, b).x; alb = C == 2 ? mix(vec3(.022, .016, .012), vec3(.10, .068, .045), t) : mix(vec3(.020, .046, .044), vec3(.10, .13, .10), smoothstep(.2, .9, t)) * (.6 + .4 * step(.5, h21(floor(vO.xz * 1.3)))); N = normalize(N + b * .5 * close); }
  else if (C == 3) { t = tri(0, vO / 3.4, G, b).x; t2 = tri(1, vO / 2.1, G, b2).x; float gone = smoothstep(.58, .80, t * .75 + t2 * .35); alb = mix(vec3(.185, .026, .016) * (.45 + .9 * t2), vec3(.085, .070, .056) * (.4 + 1.1 * t2), gone); spec = mix(.22, .03, gone); gloss = mix(50., 12., gone); N = normalize(N + mix(b * .5, b2 * .7, gone) * close); }
  else if (C == 4) { t = tri(4, vO / 4.2, G, b).x; alb = mix(vec3(.050, .014, .011), vec3(.145, .050, .034), t); N = normalize(N + b * .5 * close); }
  else if (C == 5) { // painted beams: blue and green lozenges with gold lines, most of it flaked away
    vec2 q = abs(G.x) > .6 ? vO.zy : vO.xy; float k = q.x / 4.6, f = abs(fract(k) - .5) * 2., d = f + abs(fract(vO.y / .85 + .1) - .5) * .5, ln = smoothstep(.06, .02, abs(fract(d * 3.) - .5) * .5); t = tri(0, vO / 2.6, G, b).x; alb = mix(vec3(.016, .055, .085), vec3(.020, .075, .048), step(.5, fract(d * 1.5))); alb = mix(alb, vec3(.30, .20, .07), ln * .75); alb = mix(alb, vec3(.085, .066, .05), smoothstep(.45, .70, t)); N = normalize(N + b * .5 * close); spec = .1; }
  else if (C == 10) { vec2 q = abs(vN.x) > .5 ? vO.zy : vO.xy; float id = h21(floor(q / vec2(5.5, 40.)) + float(max(uGroup, 0)) * 7.), fl = .86 + .14 * sin(uTime * (1.7 + id * 2.) + id * 40.) * sin(uTime * 3.1 + id * 90.); t = tri(4, vO / 5.1, G, b).x; float on = uGroup < 0 ? lit : smoothstep(id * .55, id * .55 + .45, lit); alb = vec3(.13, .105, .075) * (.5 + .8 * t); em = vec3(1., .43, .115) * on * fl * (2.1 + 2.4 * smoothstep(.55, .0, fract(vO.y / 14.))) * (.55 + .7 * t); if (uGroup < 0) { float rib = .75 + .25 * abs(sin(vO.y * 9.)); alb = vec3(.22, .05, .025); em = vec3(1.0, .30, .055) * lit * rib * (1.1 + 2.2 * pow(max(0., dot(G, V)), 2.)); } }
  else if (C == 12) { alb = vec3(.012, .010, .010); spec = .2; }
  else if (C == 13) { t = tri(3, vO * uGrain / 2.2, G, b).x; t2 = tri(4, vO * uGrain / 5.1, G, b2).x; alb = mix(vec3(.42, .23, .07), vec3(1., .68, .26), smoothstep(.15, .7, t * .7 + t2 * .4)) * .62; spec = 1.9; gloss = 60.; metal = .85; N = normalize(N + (b * .16 + b2 * .10) * (.3 + .7 * close)); }
  else if (C == 8) { // bronze: green where water stood, brown where hands and air have been
    t = tri(3, vO * uGrain / 3.3, G, b).x; t2 = tri(4, vO * uGrain / 1.4, G, b2).x; float green = smoothstep(.30, .75, t * .8 + (1. - ao) * .55 - .08); alb = mix(vec3(.150, .092, .042) * (.4 + t2), vec3(.058, .098, .080) * (.40 + .9 * t2), green); spec = mix(1.1, .12, green); gloss = mix(38., 12., green); N = normalize(N + (b * .5 + b2 * .3) * (.3 + .7 * close)); }
  else if (C == 18) { t = tri(4, vO * 2.1, G, b).x; alb = mix(vec3(.30, .018, .012), vec3(.72, .10, .055), t * .7 + ao * .3); spec = .7; gloss = 70.; N = normalize(N + b * .12); }
  else if (C == 19) { alb = vec3(.55, .16, .15) * (.5 + .5 * ao); spec = .15; em = vW.w > 0. ? vec3(1.6, .42, .20) * vW.w * (.3 + .7 * smoothstep(.0, .6, vO.y)) * .5 : vec3(0.); }
  else if (C == 14) { t = tri(3, vO / 9., G, b).x; t2 = tri(4, vO / 4., G, b2).x; alb = mix(vec3(.24, .26, .245), vec3(.46, .47, .44), t * .6 + t2 * .4); spec = .35; gloss = 60.; N = normalize(N + b * .25 * close); }
  else if (C == 20) { /* jade: light goes some way into it */ t = tri(3, vO / 7., G, b).x; t2 = tri(4, vO / 3., G, b2).x; alb = mix(vec3(.10, .21, .13), vec3(.34, .46, .33), smoothstep(.2, .8, t * .6 + t2 * .4)); spec = .8; gloss = 80.; em = alb * vF * .35 * pow(1. - abs(dot(G, V)), 2.); N = normalize(N + b * .08 * close); }
  else if (C == 15) { t = tri(4, vO * 3.1, G, b).x; alb = mix(vec3(.13, .10, .075), vec3(.42, .37, .31), ao * .75 + t * .35); spec = .25; gloss = 30.; N = normalize(N + b * .18); }
  else if (C == 16 || C == 17) { vec2 k = C == 17 ? vT : vec2(atan(vO.x, vO.z) * 9., vO.y * 5.5); float r = floor(k.y), f = fract(k.x + .5 * mod(r, 2.)) - .5, tip = fract(k.y); t = smoothstep(.5, .1, abs(f)) * smoothstep(0., .5, tip); alb = mix(vec3(.012, .012, .014), vec3(.075, .070, .068), t * (.4 + .6 * h21(vec2(floor(k.x + .5 * mod(r, 2.)), r)))); spec = .12; gloss = 20.; }
  else { // stone: laid blocks on the walls, slabs on the ground, worn figures
    int k = C == 11 ? 2 : G.y > .8 ? 5 : 2; float big = C == 11 ? 7.5 : 6.2; t = tri(k, vP / big, G, b).x; t2 = tri(4, vP / 2.3, G, b2).x; if (uGrain != 1.) { float gs = clamp(uGrain / 7., 1., 6.); t = tri(3, vP / (5.2 * gs), G, b).x; if (gs > 1.5) { vec3 b4; t = mix(t, tri(4, vP / (1.9 * gs), G, b4).x, .4); b = b * .6 + b4 * .5; if (gs > 3. && close > 0.) { float t5 = tri(4, vP / 2.9, G, b4).x; t += (t5 - .5) * .35 * close; b += b4 * .45 * close; } } } alb = C == 11 ? mix(vec3(.028, .027, .028), vec3(.120, .112, .104), t) : mix(vec3(.045, .046, .047), vec3(.235, .225, .210), t * .7 + t2 * .3); if (C == 1) alb = mix(vec3(.028, .042, .036), vec3(.12, .115, .095), t2); alb *= .75 + .4 * tri(3, vP / 23., G, b2).x; N = normalize(N + b * (C == 1 ? .3 : .75) * mix(.35, 1., close)); spec = .07; }
  /*FACE*/
  // Dust and snow lie on what faces upwards
  float sh = shaftAt(vP), up = L.y, lie = smoothstep(.35, .85, N.y * .6 + G.y * .4) * (C == 10 ? 0. : 1.), sn = lie * smoothstep(.10, .55, up * (.25 + 1.3 * sh) - (1. - ao) * .1 + (texture(tStuff, vec3(vP.xz / 9., 4.)).r - .5) * .35) * smoothstep(-20., 40., vP.y); vec3 dust = vec3(.105, .100, .095); alb = mix(alb, dust, lie * .30 * uDust * (1. - sn)); alb = mix(alb, vec3(.60, .66, .74), sn); spec *= 1. - sn; N = normalize(mix(N, G, sn * .5));
  float nu = clamp(N.y * .8 + .3, 0., 1.);
  vec3 c = alb * (uSkyC * (up * sh * nu * 2.9 + ao * (.030 + .10 * sh) * (1.15 + .85 * N.y)) + vec3(1., .50, .19) * (L.z * 5.5 * lit) + uWarmC * ao * .07 + vF * mix(ao, 1., .3) * (1. - .75 * metal) * (.28 + 1.05 * max(0., dot(N, vFd) + .12))) + em;
  if (metal > 0.) c += alb * metal * mirrored(reflect(-V, N), vFd, vF) * mix(ao, 1., .25) * 1.15;
  c += vF * spec * (1. - metal) * (.25 * pow(max(0., dot(reflect(-V, N), normalize(vFd + 1e-4))), 8.) + .5 * pow(1. - max(0., dot(N, V)), 4.)) + cry(vP, N) * (.3 + 2. * alb);
  c += uSkyC * spec * up * (sh * 1.6 + .10) * pow(max(0., dot(reflect(-V, N), normalize(vec3(${fv.x}., 420., ${fv.z}.) - vP))), 10.) + uSkyC * spec * ao * .05 * pow(1. - max(0., dot(N, V)), 4.);
  float f; vec3 lp = lampOn(vP, N, V, C == 10 ? .5 : .05, gloss, spec, f); c += alb * lp * mix(ao, 1., .55) + lampGlint(vP, N, V, gloss, f) * spec * .6; c += alb * near8(vP, N, V, .1, gloss, spec) * mix(ao, 1., .5);
  { vec3 q = uLamp - vP; float d2 = dot(q, q); c += alb * uLampC * (.042 / (d2 + 16.)) * sq(max(0., 1. - d2 / 2500.)) * (.75 + .25 * N.y) * mix(ao, 1., .35); } // what the lamp's own surroundings throw back
  o = vec4(c, 1.); }`,hy=my.replace(`void main(){`,`in float vEye; void main(){`).replace(`/*FACE*/`,`{ vec2 q = vec2(abs(vO.x), vO.y); float in1 = smoothstep(.128, .108, q.x) * smoothstep(1.535, 1.575, q.y) * smoothstep(1.765, 1.735, q.y) * step(.0, vO.z); alb *= 1. - .90 * in1; spec *= 1. - in1; float e = length((q - vec2(.044, 1.708)) * vec2(1., 1.5)); em += vec3(3.4, 1.15, .22) * vEye * in1 * (smoothstep(.016, .006, e) * 2.4 + exp(-e * 46.) * .8) * (.85 + .15 * sin(uTime * 3. + vW.z * 50.)); }`),gy=my.replace(`shaded(P, N)`,`1.`).replace(`void main(){`,`void main(){ if (vP.y < -72.) discard;`).replace(`V = uCam - vP`,`V = vec3(uCam.x, -144. - uCam.y, uCam.z) - vP`),_y=(e,t={})=>new ul({glslVersion:xt,side:t.flap?2:+!!t.mirror,vertexShader:py(!!t.inst,!!t.mirror,!!t.flap,t.sway??0,t.neck??0),fragmentShader:t.helm?hy:t.mirror?gy:my,uniforms:{...t0,...dy,uSize:{value:e},uGroup:{value:t.group??-1},uFar:{value:t.far??0},uGrain:{value:t.grain??1},uDust:{value:t.dust??1},uW:{value:new lr},uAs:{value:t.as??-1}}}),vy=class{group=new _i;put;parts;all=[];constructor(e){let t=sy(e);this.put=t.put,this.parts=t.parts;for(let e of t.put){let n=uy(e),r=(t,r,i=!1)=>{let a=new nc(t.geo,_y(t.size,{group:e[6],far:r,mirror:i}));return i&&(a.frustumCulled=!1),a.matrixAutoUpdate=!1,a.matrix.copy(n),a.renderOrder=1,this.group.add(a),a},i=t.parts.get(e[0]),a=t.parts.get(e[0]+`_far`),o=r(i,0),s=r(a,1),c=r(a,1,!0);this.all.push({near:o,far:s,low:c,at:new B(e[1],e[2],e[3]),r:i.geo.boundingSphere.radius*e[5],put:e})}}update(e,t=!1){for(let n of this.all){let r=e.distanceTo(n.at)-n.r<70;n.near.visible=r,n.far.visible=!r,n.low.visible=t}}},yy=new B,by=new B,xy=new B,Sy=new B,Cy=new H,wy=class{n;near;far;p=[];v=[];mode=`away`;t=0;rest=0;c=new B;constructor(e,t,n,r=34){this.n=r;let i=t=>{let n=new mc(t.geo,_y(t.size,{inst:!0,grain:2,dust:0,flap:!0}),r);return n.frustumCulled=!1,n.instanceMatrix.setUsage(bt),n.visible=!1,e.add(n),n};this.near=i(t),this.far=i(n);for(let e=0;e<r;e++)this.p.push(new B),this.v.push(new B)}wake(e){if(this.mode!==`away`||this.rest>0||!e.length)return!1;this.mode=`round`,this.t=0;for(let t=0;t<this.n;t++){let n=e[t%e.length];this.p[t].copy(n).add(yy.set(t*.37%1-.5,-(t%3)*.8,t*.71%1-.5).multiplyScalar(5)),this.v[t].set(Math.sin(t*9),-.4,Math.cos(t*7)).multiplyScalar(9)}return!0}update(e,t,n){if(this.rest-=e,this.mode===`away`){this.near.visible=this.far.visible=!1;return}if(this.t+=e,this.mode===`round`&&this.t>11&&(this.mode=`leave`,this.t=0),this.mode===`leave`&&this.t>9){this.mode=`away`,this.rest=40;return}this.c.lerp(t,1-Math.exp(-2.5*e)),this.t<e*2&&this.mode===`round`&&this.c.copy(t);let r=0,i=0;for(let t=0;t<this.n;t++){let a=this.p[t],o=this.v[t],s=this.t*(.9+t%7*.05)*(t%2?1:-1)+t*1.9,c=13+t%9*2.6;this.mode===`round`?yy.set(Math.cos(s)*c,Math.sin(s*.6+t)*9+1,Math.sin(s)*c).add(this.c):yy.set(Math.sin(t)*30,260,Math.cos(t)*60).add(a),yy.sub(a);let l=yy.length();o.addScaledVector(yy.divideScalar(l||1),e*Math.min(52,14+l*2));let u=o.length(),d=27+t%5;u>d&&o.multiplyScalar(d/u),a.addScaledVector(o,e),Sy.copy(o).normalize(),by.set(0,1,0).cross(Sy).normalize(),xy.crossVectors(Sy,by);let f=2.6+t%6*.12;Cy.makeBasis(by.multiplyScalar(f),xy.multiplyScalar(f),Sy.multiplyScalar(f)).setPosition(a),a.distanceToSquared(n)<900?this.near.setMatrixAt(r++,Cy):this.far.setMatrixAt(i++,Cy)}this.near.count=r,this.far.count=i,this.near.visible=r>0,this.far.visible=i>0,this.near.instanceMatrix.needsUpdate=this.far.instanceMatrix.needsUpdate=!0}},Ty=25,Ey=1.56,e2=1.75,t2=.17,n2=.7,r2=50,i2=4,a2=e=>`${Z}${i0}${fy}${tv}
in vec3 vP, vN, vO; in vec2 vT; flat in float vI; flat in int vC; in float vA; out vec4 o; uniform vec3 uRoomC, uRoomD; uniform sampler3D tN3;
void main(){ vec3 G = normalize(vN), V = uCam - vP; float D = length(V); V /= D; if (dot(G, V) < 0.) G = -G; vec3 b, b2; float close = 1. - smoothstep(50., 200., D), t, t2, ao = vA * vA; vec3 N = G, alb, em = vec3(0.); float spec = 1., gloss = 110., thin = 0.;
${e?`  float s = vT.x, kn = vT.y; vec3 q = vec3(s * 7., vO.yz * 3.) + vI * 1.7; t = tri(4, q, vec3(.2, .7, .7), b).x; alb = mix(vec3(.40, .165, .045), vec3(.62, .30, .09), t); alb = mix(alb, vec3(.085, .022, .012), smoothstep(.60, .97, s)); alb = mix(alb, vec3(.10, .028, .012), kn * .85); thin = .8 * (1. - smoothstep(.5, .9, s)); spec = .8; gloss = 70.; N = normalize(N + b * .10 * close); ao = mix(.35, 1., smoothstep(.0, .22, s)); if (vC == 1) { alb = mix(vec3(.30, .085, .028), vec3(.12, .030, .014), kn); alb *= .8 + .5 * t; }`:`  vec3 q = vO + vI * 3.1; t = texture(tN3, q * .31).a; t2 = texture(tN3, q * .11 + .3).a; tri(4, q * .55, G, b); N = normalize(G + b * .045 * close + (texture(tN3, q * .9).rgb - .5) * .10 * close); float under = smoothstep(-.06, -.22, vO.y), rim = smoothstep(.82, 1.0, abs(vO.x)), hind = smoothstep(-.62, -.95, vO.z);
  alb = mix(vec3(.013, .011, .010), vec3(.050, .021, .012), smoothstep(.30, .85, t2 * .6 + t * .4)); alb = mix(alb, vec3(.090, .030, .012), hind * .7); alb = mix(alb, vec3(.34, .105, .025), rim * rim * .85); alb = mix(alb, vec3(.30, .165, .070) * (.5 + .8 * t), under * .85); if (vI < 0.) alb = mix(alb, vec3(.20, .034, .012) * (.6 + .7 * t2), .75); spec = mix(1.35, .45, under) * (.75 + .5 * t); gloss = mix(150., 30., under); thin = rim * .9 + under * .4 + hind * .3;
  if (vC == 10) { alb = vec3(.02, .004, .003); em = vec3(3.4, .28, .05) * (.55 + .45 * sin(uTime * 1.3)); gloss = 300.; spec = 2.5; }`}
  float sh = shaftAt(vP), nv = max(0., dot(N, V)), fr = pow(1. - nv, 4.); vec3 R = reflect(-V, N), T = normalize(vec3(-56., 420., -70.) - vP);
  vec3 c = alb * (uSkyC * (sh * max(0., N.y * .9 + .1) * 3.0 + ao * (.035 + .12 * sh) * (1.1 + .9 * N.y)) + uRoomC * ao * (.25 + max(0., dot(N, uRoomD)) * 1.1)) + em;
  c += spec * ao * (mirrored(R, uRoomD, uRoomC) * (.045 + .5 * fr) + uSkyC * (pow(max(0., dot(R, T)), 14.) * (sh * 1.8 + .10) + fr * (.05 + .5 * sh) * smoothstep(-.6, .7, R.y)));
  float f; vec3 lp = lampOn(vP, N, V, .15, gloss, spec, f); c += alb * lp * ao + lampGlint(vP, N, V, gloss, f) * spec * .24 + lampGlint(vP, N, V, 16., f) * spec * .035 * vec3(1., .75, .5); vec3 l = normalize(uLamp - vP); c += alb * uLampC * f * thin * .8 * pow(max(0., dot(-V, l) * .6 + .5), 2.); c += alb * near8(vP, N, V, .15, gloss, spec * 1.6) * ao + cry(vP, N) * (alb * 2. + fr * .3);
  o = vec4(c, 1.); }`,o2=`${Z}
in vec3 position, normal; in vec2 aT; in vec4 aL; in mat4 instanceMatrix; in float aI; uniform float uSize; out vec3 vP, vN, vO; out vec2 vT; flat out float vI; flat out int vC; out float vA; void main(){ vO = position * uSize; vC = int(aL.w * 255. + .5); vA = aL.x; vT = aT / 64.; vI = aI; vP = (instanceMatrix * vec4(vO, 1.)).xyz; vN = mat3(instanceMatrix) * normal; gl_Position = uVP * vec4(vP, 1.); }`,s2=`${Z}
in vec3 position, normal; in vec4 iA, iB, iC, iD; uniform float uWhip; out vec3 vP, vN, vO; out vec2 vT; flat out float vI; flat out int vC; out float vA; in vec2 aK;
vec3 bow(float t){ float u = 1. - t; return iA.xyz * u * u * u + iB.xyz * 3. * u * u * t + iC.xyz * 3. * u * t * t + iD.xyz * t * t * t; }
const float J[7] = float[7](0., .06, .15, .40, .66, .86, 1.);
void main(){ float t = position.x, a = 0., e = 1.; if (uWhip > .5) { a = min(floor(t * 28.), 27.) / 28.; e = a + 1. / 28.; } else for (int i = 0; i < 6; i++) if (t >= J[i]) { a = J[i]; e = J[i + 1]; } vec3 p = bow(a), q = bow(e), T = normalize(q - p), S = normalize(cross(iD.xyz - iA.xyz, iB.xyz - iA.xyz)), U = cross(S, T); vP = mix(p, q, (t - a) / (e - a)) + (U * position.y + S * position.z) * iA.w; vN = T * normal.x + U * normal.y + S * normal.z; vO = position; vT = aK; vI = iD.w; vC = uWhip > .5 ? 1 : 0; vA = 1.; gl_Position = uVP * vec4(vP, 1.); }`,c2=(e,t,n,r)=>{let i=[],a=[],o=[],s=[];return e.forEach((e,c)=>{let l=.004,u=-(t(Math.min(1,e+l))-t(Math.max(0,e-l)))/(Math.min(1,e+l)-Math.max(0,e-l))/9,d=Math.hypot(1,u);for(let l=0;l<=r;l++){let f=l/r*Math.PI*2,p=Math.cos(f),m=Math.sin(f);if(i.push(e,p*t(e)*.86,m*t(e)*1.1),a.push(u/d,p/d,m/d),o.push(e,n(e)),l&&c){let e=c*(r+1)+l;s.push(e-r-2,e-1,e,e-r-2,e,e-r-1)}}}),{P:new Float32Array(i),N:new Float32Array(a),K:new Float32Array(o),ix:s}},l2=[0,.06,.15,.4,.66,.86,1],u2=e=>{let t=1;for(let n=1;n<6;n++)t=Math.min(t,Math.abs(e-l2[n]));return t},d2=new B,f2=new B,p2=new B,m2=new B,h2=new H,g2=new H,_2=new B,v2=new B,y2=new B,b2=new B,x2=class{size;rings;group=new _i;track;s=-9999;on=!1;head=new B;tail=new B;room={value:new U(0,0,0)};roomD={value:new B(0,1,0)};t=0;bite=.2;near;far;hd;hdF;tl;fang;legs=[];constructor(e,t=5.6,n=Ty){this.size=t,this.rings=n;let r={...t0,uRoomC:this.room,uRoomD:this.roomD},i=(t,n)=>{let i=e.get(t),a=new mc(i.geo.clone(),new ul({glslVersion:xt,side:2,vertexShader:o2,fragmentShader:a2(!1),uniforms:{...r,uSize:{value:i.size}}}),n);return a.geometry.setAttribute(`aI`,new oc(new Float32Array(n),1).setUsage(bt)),a.instanceMatrix.setUsage(bt),a.frustumCulled=!1,this.group.add(a),a};this.near=i(`sring`,n),this.far=i(`sring_far`,n),this.hd=i(`shead`,1),this.hdF=i(`shead_far`,1),this.tl=i(`stail`,1),this.fang=i(`sfang`,2);for(let e of[this.hd,this.hdF,this.fang])e.geometry.getAttribute(`aI`).array.fill(-1);let a=e=>{let t=u2(e),n=.03*Math.exp(-((t/.028)**2)),r=-.034*Math.exp(-((t/.007)**2));return Math.max(.006,(e<.15?.128:.128-.09*((e-.15)/.71))*(e>.86?1-((e-.86)/.14)**.8*.94:1)+n*(1-.6*e)+r*(1-.6*e))},o=[0,.02,.045];for(let e=1;e<6;e++){let t=l2[e],n=l2[e+1];o.push(t-.012,t-5e-4,t+5e-4,t+.012,t+.035);for(let e=1;e<4;e++)o.push(t+.035+(n-.03-t-.035)*e/4);o.push(n-.03)}o.push(1);let s=[...new Set(o)].filter(e=>e>=0&&e<=1).sort((e,t)=>e-t),c=e=>Math.exp(-((u2(e)/.022)**2)),l=[];for(let e=0;e<28;e++)l.push(e/28+5e-4,(e+.35)/28,(e+.85)/28,(e+.999)/28);let u=(e,t,n)=>{let i=new hu;i.setAttribute(`position`,new W(e.P,3)),i.setAttribute(`normal`,new W(e.N,3)),i.setAttribute(`aK`,new W(e.K,2)),i.setIndex(e.ix),i.instanceCount=t;let a=[0,1,2,3].map(()=>new Float32Array(t*4)),o=a.map((e,t)=>{let n=new oc(e,4).setUsage(bt);return i.setAttribute(`i`+`ABCD`[t],n),n}),s=new nc(i,new ul({glslVersion:xt,side:2,vertexShader:s2,fragmentShader:a2(!0),uniforms:{...r,uWhip:{value:n}}}));s.frustumCulled=!1,this.group.add(s),this.legs.push({m:s,g:i,a,b:o})};u(c2(s,a,c,9),r2,0),u(c2(l,e=>(.085-.066*e**.7)*(.8+.32*Math.sin(Math.min(1,e*28%1/.98)*Math.PI)**.6),e=>1-Math.sin(e*28%1*Math.PI)**.5,7),i2,1),this.show(!1)}get length(){return this.rings*Ey*this.size}show(e){this.on=e,this.group.visible=e}set(e,t=0){this.track=e,this.s=t}frame(e,t,n,r=0){let i=Ey*this.size*.42;return this.track.at(e,f2),this.track.at(e+i,d2),this.track.at(e-i,p2),d2.sub(p2).normalize(),this.track.up(e,m2),r&&d2.addScaledVector(m2,r).normalize(),p2.crossVectors(m2,d2).normalize(),m2.crossVectors(d2,p2),t.makeBasis(p2,m2,d2).scale(b2.set(n,n,n)).setPosition(f2)}limb(e,t,n,r,i,a,o,s){let c=this.legs[e].a,l=t*4;[i,a,o,s].forEach((e,t)=>{c[t][l]=e.x,c[t][l+1]=e.y,c[t][l+2]=e.z}),c[0][l+3]=n,c[3][l+3]=r}update(e,t=.016){if(!this.on)return;this.t+=t;let n=this.size,r=Ey*n,i=e2*n,a=this.track;a.at(this.s,this.head),a.at(this.s-this.length,this.tail);let o=0,s=0,c=this.near.geometry.getAttribute(`aI`),l=this.far.geometry.getAttribute(`aI`),u=e=>.055*Math.sin(this.s/i*6.2832*.5-e*.55);for(let t=0;t<this.rings;t++){let d=t===this.rings-1,f=n*(t<2?.86+t*.07:1-.3*Math.max(0,t/this.rings-.62)**1.4*2.4)*(.985+t%2*.03),p=this.s-t*r;this.frame(p,h2,f),h2.multiply(g2.makeRotationY(u(t)));let m=f2.distanceToSquared(e)<5625;d?(this.tl.setMatrixAt(0,h2),this.tl.instanceMatrix.needsUpdate=!0):m?(c.array[o]=t,this.near.setMatrixAt(o++,h2)):(l.array[s]=t,this.far.setMatrixAt(s++,h2));for(let e of[0,1]){let o=e?1:-1,s=e?.5:0,c=this.s/i-t*t2+s,l=Math.floor(c),u=c-l;if(_2.set(o*1.12,-.15,.04).applyMatrix4(h2),this.frame(p,g2,1),p2.multiplyScalar(o),d){for(let[r,i]of[[0,1]])v2.copy(_2).addScaledVector(d2,-13*i).addScaledVector(p2,3+1.5*Math.sin(this.t*.9+e*2)).addScaledVector(m2,-2+1*Math.sin(this.t*1.3+e)),y2.copy(_2).addScaledVector(d2,-4).addScaledVector(p2,3.5).addScaledVector(m2,1.5),b2.copy(v2).addScaledVector(d2,4).addScaledVector(m2,2.2),this.limb(0,t*2+e,n*1.15,t,_2,y2,b2,v2);continue}let f=i*(l+n2*.5+t*t2-s)-t*r+(t<3?2.5-t:0);if(a.foot(f,e,v2),u>n2){let t=(u-n2)/.30000000000000004,n=t*t*(3-2*t);a.foot(f+i,e,y2),v2.lerp(y2,n).addScaledVector(m2,2.9*Math.sin(t*Math.PI))}y2.copy(v2).sub(_2);let m=y2.length(),h=2.6*n;m>h&&v2.copy(_2).addScaledVector(y2,h/m);let g=Math.min(m,h),_=1.9+Math.max(0,1.5*n-g)*.55;y2.copy(_2).addScaledVector(p2,1.2+.26*g).addScaledVector(m2,_),b2.copy(v2).addScaledVector(m2,_*.95+1.3).addScaledVector(p2,.7).addScaledVector(_2,0).lerp(_2,.06),this.limb(0,t*2+e,n*1.05,t,_2,y2,b2,v2)}}this.near.count=o,this.far.count=s,c.needsUpdate=l.needsUpdate=!0,this.near.instanceMatrix.needsUpdate=this.far.instanceMatrix.needsUpdate=!0;let d=this.s+r*.93,f=this.head.distanceToSquared(e)<14400;this.frame(d,h2,n*.95,.1+.05*Math.sin(this.t*1.1)),h2.multiply(g2.makeRotationY(.13*Math.sin(this.t*.8)+u(-1))),(f?this.hd:this.hdF).setMatrixAt(0,h2),this.hd.visible=f,this.hdF.visible=!f,this.hd.instanceMatrix.needsUpdate=this.hdF.instanceMatrix.needsUpdate=!0;for(let e of[0,1]){let t=e?1:-1;g2.makeRotationY(-t*(.1+.34*this.bite*(.6+.4*Math.sin(this.t*2.1)))),g2.setPosition(t*.66,-.34,-.05),g2.scale(b2.set(t,1,1)),this.fang.setMatrixAt(e,g2.premultiply(h2))}this.fang.instanceMatrix.needsUpdate=!0,this.frame(d,g2,1);let p=p2.clone(),m=m2.clone(),h=d2.clone();for(let e of[0,1]){let t=e?1:-1,r=this.t*1.5+e*2.6;_2.set(t*.26,.11,1.1).applyMatrix4(h2);let i=11+4*Math.sin(r*.7),o=Math.max(0,Math.sin(r*1.9));a.foot(d+i+3,e,v2),a.at(d+i+4,b2),v2.lerp(b2,.25+.2*Math.sin(r)).addScaledVector(m,.6+3.4*o),y2.copy(_2).addScaledVector(h,5).addScaledVector(m,5.2+o).addScaledVector(p,t*2.5),b2.copy(v2).addScaledVector(m,5.5+1.5*o).addScaledVector(h,-2),this.limb(1,e,n,e,_2,y2,b2,v2)}for(let e of[2,3])_2.set(0,-900,0),this.limb(1,e,.001,e,_2,y2.set(1,-900,0),b2.set(2,-900,1),v2.set(3,-900,0));for(let e of this.legs)for(let t of e.b)t.needsUpdate=!0}},S2=class{mesh;wake={value:new lr(0,0,0,-999)};A=[];C=[];add(e,t,n,r,i){this.A.push(e.x,e.y,e.z,t),this.C.push(n,r,i,Math.random())}done(e){let t=new hu;t.setAttribute(`position`,new W(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),t.setIndex([0,1,2,0,2,3]),t.setAttribute(`iA`,new oc(new Float32Array(this.A),4)),t.setAttribute(`iC`,new oc(new Float32Array(this.C),4)),t.instanceCount=this.A.length/4,this.mesh=new nc(t,new ul({glslVersion:xt,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,uniforms:{...X,uWake:this.wake},vertexShader:`${Z}
in vec2 position; in vec4 iA, iC; out vec2 vQ; flat out vec3 vC; uniform sampler2D tDepth; uniform vec4 uWake; void main(){ vec4 c = uVP * vec4(iA.xyz, 1.); vQ = position; float D = c.w; vec3 l = iA.xyz - uLamp; float k = smoothstep(9., 34., length(l)) * exp(-D * .0016) * (.55 + .45 * sin(uTime * (.5 + iC.w) + iC.w * 40.)); if (c.w < .4 || k < .01 || D > 900.) { gl_Position = vec4(2., 2., 2., 1.); return; } vec2 uv = c.xy / c.w * .5 + .5; if (any(greaterThan(abs(uv - .5), vec2(.499)))) { gl_Position = vec4(2., 2., 2., 1.); return; } /* whole or not at all: a star cut by the rock it sits on looks like a scrap of paper */ vec4 q = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); if ((uVP * vec4(q.xyz / q.w, 1.)).w < D - 3. - D * .012) { gl_Position = vec4(2., 2., 2., 1.); return; } float px = min(iA.w * uRes.y / c.w, uRes.y * .011), r = max(px, 1.25); float wk = uWake.w - distance(iA.xyz, uWake.xyz); vC = iC.rgb * k * (1. + (wk > 0. ? 7. * exp(-wk / 45.) + .7 : 0.)) * min(1., px * px / (r * r) + .10); gl_Position = vec4(c.xy + position * r / uRes * c.w, c.z, c.w); }`,fragmentShader:`${Z}
in vec2 vQ; flat in vec3 vC; out vec4 o; void main(){ float r2 = dot(vQ, vQ); o = vec4(vC * (exp(-r2 * 6.) + .8 * exp(-r2 * 36.)) * smoothstep(1., .5, r2), 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,e.add(this.mesh),this.A=this.C=[]}},C2=class{p;step;length=0;L=[];n;q=new B;constructor(e,t=48){this.p=e,this.step=t,this.n=(e.length-1)*t;let n=new B,r=new B;this.L.push(0),this.raw(0,n);for(let e=1;e<=this.n;e++)this.raw(e/t,r),this.length+=r.distanceTo(n),this.L.push(this.length),n.copy(r)}raw(e,t){let n=this.p,r=Math.min(n.length-2,Math.max(0,Math.floor(e))),i=e-r,a=n[Math.max(0,r-1)],o=n[r],s=n[r+1],c=n[Math.min(n.length-1,r+2)],l=i*i,u=l*i,d=(e,t,n,r)=>.5*(2*t+(n-e)*i+(2*e-5*t+4*n-r)*l+(3*t-e-3*n+r)*u);return t.set(d(a.x,o.x,s.x,c.x),d(a.y,o.y,s.y,c.y),d(a.z,o.z,s.z,c.z))}at(e,t){if(e<=0)return this.raw(0,t),this.raw(.04,this.q),this.q.sub(t).normalize(),t.addScaledVector(this.q,e);if(e>=this.length){let n=this.p.length-1;return this.raw(n,t),this.raw(n-.04,this.q),this.q.sub(t).negate().normalize(),t.addScaledVector(this.q,e-this.length)}let n=0,r=this.n;for(;r-n>1;){let t=n+r>>1;this.L[t]<=e?n=t:r=t}return this.raw((n+(e-this.L[n])/Math.max(1e-6,this.L[r]-this.L[n]))/this.step,t)}nearest(e,t,n){let r=t,i=1e18;for(let a=t;a<=Math.min(this.length,t+n);a+=2){let t=this.at(a,this.w).distanceToSquared(e);t<i&&(i=t,r=a)}return r}w=new B},w2=new B,T2=new B,E2=new H,e4=new fo,t4=new vc,n4=class{cave;constructor(e){this.cave=e}at(e,t,n){let r=this.cave.air,i=this.cave.lo,a=Math.floor((e-i[0])/16),o=Math.floor((t-i[1])/16),s=Math.floor((n-i[2])/16);for(let[e,t,n]of[[0,0,0],[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,2,0],[0,-1,0]]){let i=((s+n)*r.n[1]+o+t)*r.n[0]+a+e,c=r.zone[i];if(c<254)return[c,r.arr[i]*3]}return[0,0]}air(e,t,n,r){let i=this.cave.air,a=this.cave.lo,o=Math.floor((e-a[0])/16),s=Math.floor((t-a[1])/16),c=Math.floor((n-a[2])/16);if(o<0||s<0||c<0||o>=i.n[0]||s>=i.n[1]||c>=i.n[2])return 0;let l=((c*i.n[1]+s)*i.n[0]+o)*4,u=i.v;return r.set(u[l]/127.5-1,u[l+1]/127.5-1,u[l+2]/127.5-1),(u[l+3]/255)**2*3.4}},r4=class{m=[];at;by=new Map;W;rad;extra;all;reach;see;wait=Math.random()*.1;aW=[];constructor(e,t,n,r,i,a={},o){this.all=n;let s=n.length;this.at=new Float32Array(s*4),this.W=new Float32Array(s*4),this.extra=new Float32Array(s),this.reach=t.length===3?[a.reach??45,a.mid??140]:[a.reach??60],this.see=a.see??9999;let c=t[0].geo.boundingSphere.radius;this.rad=c,n.forEach((e,t)=>{let n=e.elements,s=Math.hypot(n[0],n[1],n[2]);w2.set(0,a.up??c*.5,0).applyMatrix4(e),this.at.set([n[12],n[13],n[14],s*c],t*4);let[l,u]=r.at(w2.x,w2.y+.5,w2.z);this.extra[t]=o?o(t):t*.61803%1,this.W.set([u,l,this.extra[t],0],t*4);let d=i.brick(w2.x,w2.y,w2.z);d<0&&(d=i.brick(n[12],n[13]+2,n[14]));let f=this.by.get(d);f?f.push(t):this.by.set(d,[t])});let l=Math.min(s,6e4),u=t.map((e,n)=>n===t.length-1?l:Math.min(l,n?(a.cap??60)*5:a.cap??60));t.forEach((t,n)=>{let r=new So;r.copy(t.geo);let i=new oc(new Float32Array(u[n]*4),4);i.setUsage(bt),r.setAttribute(`iW`,i),this.aW.push(i);let o=new mc(r,a.mat?a.mat(t.size,n):_y(t.size,{inst:!0,grain:a.grain??2,dust:a.dust??1,sway:a.sway,as:a.as,neck:a.neck,helm:a.helm}),u[n]);o.frustumCulled=!1,o.instanceMatrix.setUsage(bt),o.count=0,e.add(o),this.m.push(o)})}update(e,t,n,r=!1){if(this.wait-=n,this.wait>0&&!r)return;this.wait=.08;let i=this.m.map(()=>0),a=this.m.length-1,o=this.see*this.see;for(let[n,s]of this.by)if(!(n>=0&&!t[n]&&!r))for(let t of s){let n=t*4,s=this.at[n],c=this.at[n+1],l=this.at[n+2],u=this.at[n+3],d=(s-e.x)**2+(c-e.y)**2+(l-e.z)**2;if(d>o&&!r||!r&&(e4.center.set(s,c+u*.4,l),e4.radius=u*1.1+4,!t4.intersectsSphere(e4)))continue;let f=0,p=Math.max(0,Math.sqrt(d)-u*.6);for(;f<a&&(p>this.reach[f]||i[f]>=this.m[f].instanceMatrix.count);)f++;if(i[f]>=this.m[f].instanceMatrix.count)continue;let m=i[f]++;this.all[t].toArray(this.m[f].instanceMatrix.array,m*16),this.aW[f].array.set(this.W.subarray(n,n+4),m*4)}this.m.forEach((e,t)=>{if(e.count=i[t],e.visible=i[t]>0,i[t])for(let[n,r]of[[e.instanceMatrix,16],[this.aW[t],4]])n.clearUpdateRanges(),n.addUpdateRange(0,i[t]*r),n.needsUpdate=!0})}set(e,t){this.W[e*4+3]=t}get(e){return this.W[e*4+3]}place(e,t){this.all[e]=t,this.at[e*4]=t.elements[12],this.at[e*4+1]=t.elements[13],this.at[e*4+2]=t.elements[14]}pos(e,t){return t.set(this.at[e*4],this.at[e*4+1],this.at[e*4+2])}get size(){return this.all.length}soon(){this.wait=0}show(e){e||this.m.forEach(e=>e.visible=!1)}static look(e){t4.setFromProjectionMatrix(E2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse))}},i4=class{reach;mesh;far;b;constructor(e,t,n,r,i,a,o=120,s={}){this.reach=o;let c=t.geo.boundingSphere.radius,l=Math.hypot(r.elements[0],r.elements[1],r.elements[2]);w2.set(0,s.up??c*.4,0).applyMatrix4(r);let[u,d]=i.at(w2.x,w2.y,w2.z),f=(t,n)=>{let i=s.mat?s.mat(t.size,n):_y(t.size,{grain:s.grain??2,dust:s.dust??1,as:s.as});i.uniforms.uW.value.set(d,u,0,0);let a=new nc(t.geo,i);return a.matrixAutoUpdate=!1,a.matrix.copy(r),e.add(a),a};this.mesh=f(t,0),this.far=n?f(n,1):null,this.b=a.ball(w2.x,w2.y,w2.z,c*l*.8)}update(e,t){let n=!this.b.length||t.sees(this.b);T2.setFromMatrixPosition(this.mesh.matrix);let r=!this.far||T2.distanceTo(e)<this.reach;this.mesh.visible=n&&r,this.far&&(this.far.visible=n&&!r)}},a4=new yn,o4=new wr,s4=new B,c4=new B,l4=new B,u4=new B(0,1,0),d4=Math.PI*2,f4=11,p4=()=>(f4=f4*16807%0x7fffffff)/0x7fffffff,m4=(e,t)=>e+(t-e)*p4(),h4=(e,t,n,r,i=0,a=0,o=0)=>new H().compose(s4.set(e,t,n),a4.setFromEuler(o4.set(a,i,o,`YXZ`)),c4.set(r,r,r)),g4=class{hit;cave;corner=new B;group=new _i;parts;crowds={};solos=[];hearts=[];big=[];leaves=[];roosts=[];chains=[];gateHit=[-1,-1];lit;coffin=new B;dragons=[];pillars=[];bearers=[];rings=[];constructor(e,t,n,r){this.hit=n,this.cave=r,this.parts=new Map([...sy(e).parts,...sy(t).parts]),this.lit=new n4(r)}floor(e,t,n,r=0){return n-this.hit.ray(s4.set(e,n,t),l4.set(0,-1,0),700)+r}wall(e,t,n,r,i=400){return this.hit.ray(s4.set(e,t,n),l4.set(Math.sin(r),0,Math.cos(r)),i)}levels(e){let t=this.parts,n=t.get(e),r=t.get(e+`_mid`),i=t.get(e+`_far`);return[n,...r?[r]:[],...i?[i]:[]]}many(e,t,n={},r){let i=n.levels??this.levels(e),a=i[i.length-1];if(n.solid!==!1)for(let e of t)this.hit.add(a.pos,a.index,e);let o=new r4(this.group,i,t,this.lit,this.cave.sight,n,r);return this.crowds[n.key??e]=o,o}one(e,t,n={}){let r=this.parts,i=r.get(e),a=r.get(e+`_far`)??null;if(n.solid!==!1){let e=a??i;this.hit.add(e.pos,e.index,t)}let o=new i4(this.group,i,a,t,this.lit,this.cave.sight,n.near??120,n);return this.solos.push(o),o}bowl(e,t,n,r,i){let a=this.floor(t,n,r);return this.bearers.push(h4(t,a,n,i,p4()*6)),this.hearts[e]=new B(t,a+2.15*i,n),this.big[e]=i/3,a}stand(e){this.hall(),this.army(),this.faces(),this.rift(),this.bed(),this.tree(),this.dragonRoom(),this.fires(),this.hearts[d1]=e,this.big[d1]=.7,this.hearts[u1]=new B(835,this.floor(835,330,0)+14,330),this.big[u1]=1.1,this.bowl(m1,-440,-790,-600,4.6),this.bowl(g1,-850,150,0,3.8),this.many(`brazier`,this.bearers,{key:`great`,grain:3,reach:120,cap:12,see:900})}fires(){let e=[],t=[];for(let n of this.cave.embers)if(n.kind===0){let t=n.zone>11?2:n.zone===s1?3.6:2.3;e.push(h4(n.x,n.y-.1*t,n.z,t,n.turn))}else n.kind===1&&t.push(h4(n.x,n.y-3.1,n.z,1.55,n.x));this.many(`sconce`,e,{grain:2.4,reach:55,cap:40,see:330,solid:!1}),this.many(`brazier`,t,{grain:2,reach:60,cap:24,see:420,solid:!1})}hall(){let e=[];for(let[t,n,r,i]of[[57.3,132.7,-63.3,6],[49.3,143.9,-71.3,5]])for(let a of[-1,1])for(let o=0;o<i;o++){let i=o?2.9+o*1.75:1.55,s=a*(t-i),c=r-i,l=this.floor(s,c,n+7);e.push(h4(s,l-.22,c,o?1.75:2.5,a*Math.PI/4)),!o&&a>0&&n<140&&(this.corner=new B(0,1,-.12).applyMatrix4(e[e.length-1]))}this.many(`beast`,e,{reach:40,grain:5,cap:12,dust:.6});let t=[],n=[];[226,256,286,452,482,512,542,572].forEach((e,r)=>{for(let i of[-1,1]){let a=this.floor(i*16.5,e,-20);a<-72||(r%3==1?n:t).push(h4(i*16.5,a-.2,e+m4(-.6,.6),r%3==1?6.4:6.8,-i*Math.PI/2+m4(-.04,.04)))}}),this.many(`guardian`,t,{reach:75,grain:6,cap:16}),this.many(`horse`,n,{reach:75,grain:6,cap:8}),this.one(`heaven`,h4(0,this.floor(0,604,-20)-.3,604,1.3),{grain:1}),this.bowl(s1,-25,-48,112,3);let r=[],i=[];for(let e=-78;e<78;e+=1.25)for(let t=0;t<7;t++){let n=(e+t%2*.6+m4(-.1,.1))*Math.PI/180,a=.935+.0235*t,o=Math.sin(n)*282*a,s=46+Math.cos(n)*318*a;if(Math.abs(o)<26||p4()<.1||!x1(o,s)||this.floor(o,s,-40)>-75)continue;let c=p4()<.05?m4(.2,.6):m4(0,.05);(p4()<.5?r:i).push(h4(o,-74.7-c*2,s,m4(3.7,4.3),Math.atan2(-o,-(s-46))+m4(-.08,.08),c,m4(-.05,.05)))}this.many(`figure1`,r,{reach:46,grain:4,dust:.5,neck:1.5}),this.many(`figure2`,i,{reach:46,grain:4,dust:.5,neck:1.5})}army(){let e=[-53,53],t=[816,873,930,987,1036];for(let n of e)for(let e of t)this.pillars.push(new B(n,this.floor(n,e,-20),e));let n=this.pillars.map(e=>e.y+this.hit.ray(s4.copy(e).setY(e.y+4),l4.set(0,1,0),300)+4);this.many(`pillar`,this.pillars.map((e,t)=>h4(e.x,e.y-.3,e.z,(n[t]-e.y+1.5)/12,(e.x<0?1:-1)*1.2+t)),{grain:12,reach:170,cap:8});let r=[],i=[];for(let e=800,t=0;e<1046;e+=7,t++)for(let n=-184;n<=184;n+=6.6){if(Math.abs(n)<13||Math.abs(n)>93&&Math.abs(n)<107||this.pillars.some(t=>Math.hypot(t.x-n,t.z-e)<14))continue;let a=this.floor(n,e,-30);if(a>-50||a<-80)continue;let o=h4(n+m4(-.25,.25),a-.06,e+m4(-.25,.25),3.05*m4(.96,1.04),Math.PI+m4(-.05,.05));(t%4==0||Math.abs(n)>176?i:r).push(o)}this.many(`soldier1`,r,{reach:34,mid:95,cap:46,grain:4,solid:!1,key:`soldier1`,neck:1.51,helm:!0}),this.many(`soldier2`,i,{reach:34,mid:95,cap:30,grain:4,solid:!1,key:`soldier2`,neck:1.51,helm:!0});let a=[];for(let e=0;e<6;e++)for(let t of[-1,1]){let n=798+52*e+26;if(Math.abs(n-930)<22)continue;let r=this.wall(t*196,-20,n,t*Math.PI/2,60),i=t*(196+Math.max(2,r-11)),o=this.floor(i,n,-20);a.push(h4(i,o-.3,n,21,-t*Math.PI/2))}this.many(`guardian`,a,{key:`giants`,grain:15,reach:190,cap:8});let o=this.floor(0,1094,0);this.one(`chariot`,h4(0,o,1098,6.6,Math.PI),{grain:4,near:200}),this.many(`horse`,[-1.75,-.6,.6,1.75].map(e=>h4(e*7.4,o,1062,7.6,Math.PI+e*.03)),{key:`team`,grain:6,as:8,reach:150}),this.bowl(c1,0,1040,0,4.2)}faces(){let e=this.floor(-570,700,-10),t=92-e;this.one(`cosmic`,h4(-570,e-1.5,700,(t+1.5)/2,.6),{grain:60,near:260,up:1.2}),this.hearts[_1]=new B(-570,97,700),this.big[_1]=3.2;let n=[];for(let e=0;e<7;e++){let t=[];this.rings.push(t);for(let r=0;r<16;r++){let i=Math.PI/2-(r+.5-e%2*.5)/16*d4,a=-14+34*e,o=Math.sin(i),s=Math.cos(i),c=80+this.hit.ray(s4.set(-570+o*80,a,700+s*80),l4.set(o,0,s),80);if(c<121||c>146)continue;let l=c-5.6,u=-570+o*l,d=700+s*l,f=this.floor(u,d,a+2);a-f>14||(n.push(h4(u,f-.25,d,8.6,i+Math.PI)),t.push(new B(u-o*3,f+4.6,d-s*3)))}}this.many(`sitter`,n,{reach:95,cap:14,grain:9,solid:!0})}tree(){let e=-470,t=[],n=this.floor(640,e,-380);new H;for(let n=0;n<9;n++){let r=-345+62*n-30,i=52-3*n;t.push(new H().compose(s4.set(640,r,e),a4.setFromAxisAngle(u4,-(n*.7)),c4.set(i,62,i)))}this.many(`storey`,t,{grain:40,reach:230,cap:9,up:.5}),this.one(`roots`,new H().compose(s4.set(640,n,e),a4.identity(),c4.set(46,-375-n+2,46)),{grain:40,near:400});let r=new B(0,0,0),i=1e9;for(let t=0;t<5;t++){let n=t*1.2566+3.5;s4.set(640+Math.cos(n)*37,-32.76,e+Math.sin(n)*37),Math.abs(s4.x-640)+Math.abs(s4.z+433)<i&&(i=Math.abs(s4.x-640)+Math.abs(s4.z+433),r.copy(s4))}this.hearts[f1]=r.clone(),this.big[f1]=1.5}dragonRoom(){let e=new B(-770,-372,-430),t=[];this.coffin.copy(e);for(let n=0;n<9;n++){let r=n/9*d4+.2,i=this.wall(e.x,-330,e.z,r,260),a=Math.min(i,175)-12,o=e.x+Math.sin(r)*a,s=e.z+Math.cos(r)*a;t.push(h4(o,-338,s,17,r+Math.PI,.1)),this.dragons.push({at:new B(e.x+Math.sin(r)*(a-24),-334,e.z+Math.cos(r)*(a-24)),dir:new B(-Math.sin(r),0,-Math.cos(r))})}this.many(`gong`,t,{grain:26,reach:160,cap:9,up:1}),this.hearts[h1]=new B(e.x,-385,e.z),this.big[h1]=1.4;let n=Math.PI/2,r=this.floor(-926,-430,-340);this.one(`king`,h4(-930,r-1.5,-430,34,n),{grain:26,near:260})}rift(){let e=[],t=[],n=new B,r=new B,i=new B,a=new H,o=2.5,s=(e,t,s)=>(r.copy(t),i.crossVectors(Math.abs(t.y)>.9?n.set(1,0,0):u4,t).normalize(),n.crossVectors(t,i),s?a.makeBasis(n.clone(),t.clone(),i.clone().negate()):a.makeBasis(i.clone(),t.clone(),n.clone()),a.clone().scale(c4.set(o,o,o)).setPosition(e));for(let r=0;r<74;r++){let i=m4(-400,-955),a=r<12?m4(-120,-220):m4(-200,-600),o=s4.set(34*Math.sin((i+300)/150),a,i).clone();if(this.hit.near(o,8)<8)continue;let c=m4(-.5,.5),l=new B(Math.cos(c),m4(-.22,.22),Math.sin(c)).normalize(),u=this.hit.ray(o,l,260),d=l.clone().negate(),f=this.hit.ray(o,d,260);if(u>250||f>250)continue;let p=o.clone().addScaledVector(l,u+3),m=o.clone().addScaledVector(d,f+3),h=p.distanceTo(m),g=h*m4(.05,.13),_=Math.max(8,Math.round(h*1.02/3.25)),v=[];for(let e=0;e<=_;e++){let t=e/_;v.push(p.clone().lerp(m,t).add(n.set(0,-4*g*t*(1-t),0)))}this.chains.push(v);for(let t=0;t<_;t++)e.push(s(v[t].clone().add(v[t+1]).multiplyScalar(.5),l4.copy(v[t+1]).sub(v[t]).normalize().clone(),t%2>0));if(r%3==0)for(let e=0;e<2;e++){let e=v[Math.floor(_*m4(.25,.75))];t.push(h4(e.x,e.y-2.2,e.z,m4(1.5,3.1),m4(0,6)))}if(a<-250)for(let e=0,t=2+Math.floor(p4()*6),n=m4(.15,.7);e<t;e++){let t=v[Math.floor(_*Math.min(.92,n+e*.035))];this.roosts.push(h4(t.x,t.y-.5,t.z,m4(2.1,2.8),c+(p4()<.5?0:Math.PI)+m4(-.3,.3)))}}this.many(`link`,e,{reach:48,grain:3,cap:700,solid:!1,see:640}),this.many(`bell`,t,{reach:60,grain:3,cap:8,sway:.05,solid:!1}),this.many(`roost`,this.roosts,{reach:42,grain:2,cap:40,solid:!1,see:420,dust:0,sway:.06});{let e=this.chains.flat().filter(e=>e.y<-250&&e.y>-360&&e.z>-700).sort((e,t)=>Math.hypot(e.x+10,e.z+560)-Math.hypot(t.x+10,t.z+560))[0]??new B(-14,-300,-545),t=h4(e.x,e.y-2.4,e.z,3.6);this.one(`bell`,t,{grain:3}),this.hearts[p1]=e.clone().add(new B(0,-13,0)),this.big[p1]=1.3}}bed(){let e=-700,t=this.floor(16,e,-560)-1;this.one(`bed`,h4(16,t,e,1.15),{grain:1}),this.hearts[v1]=new B(16,t+34,e),this.big[v1]=1.6;let n=this.parts.get(`leaf`);for(let e of[-1,1]){let e=new nc(n.geo,_y(n.size,{grain:1.6,dust:.4}));e.matrixAutoUpdate=!1,this.leaves.push(e),this.group.add(e)}this.open(0),this.one(`frame`,h4(y1.x,y1.y,y1.z,1),{dust:.6,grain:1});{let e=this.parts.get(`leaf_far`);this.gateHit=[this.hit.size,0];for(let t of[-1,1])this.hit.add(e.pos,e.index,this.leafAt(t,0));this.gateHit[1]=this.hit.size}}leafAt(e,t){let n=t*1.32;return new H().compose(s4.set(y1.x+e*40,y1.y,y1.z),a4.setFromAxisAngle(u4,e*n),c4.set(-e,1,1))}open(e){[-1,1].forEach((t,n)=>this.leaves[n].matrix.copy(this.leafAt(t,e)))}update(e,t,n=!1){let r=e.position,i=this.cave.sight;r4.look(e);for(let e in this.crowds)this.crowds[e].update(r,i.on,t,n);for(let e of this.solos)e.update(r,i);let a=r.z<-230&&r.y<-120;for(let e of this.leaves)e.visible=a||n}},_4={x:600,z:735,y:-64},v4=Math.PI*2,y4=new B,b4=new yn,x4=new B,S4=new B,C4=`
// One layer of coins, each with a square hole: which lies on top here, how it leans, how much of it is rim
float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec4 coins(vec2 p, float r, out vec3 n, out float edge){ vec2 g = floor(p); float top = -1.; n = vec3(0., 1., 0.); edge = 0.; float id = 0., cover = 0.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 c = g + vec2(x, y); float a = h1(c), b = h1(c + 17.3), k = h1(c + 41.9); vec2 at = c + .5 + (vec2(a, b) - .5) * .9; vec2 lean = (vec2(h1(c + 5.1), h1(c + 9.7)) - .5) * 1.25; vec2 d = p - at; float s = dot(d, lean); /* a tilted disc is seen shortened along its lean */ float tilt = 1. + dot(lean, lean) * .5; float l = length(d + lean * s * .35 * tilt); if (l > r) continue; float an = a * 6.283; vec2 q = mat2(cos(an), -sin(an), sin(an), cos(an)) * d; float hole = max(abs(q.x), abs(q.y)); if (hole < r * .20) continue; float h = k + s * .8; if (h > top) { top = h; id = a + b * 7.; cover = 1.; float rim = smoothstep(r * .80, r * .86, l) + smoothstep(r * .29, r * .25, hole); edge = 1. - smoothstep(r * .97, r * .88, l); vec2 e = normalize(d + 1e-4); float bump = smoothstep(r * .78, r * .84, l) * smoothstep(r * .92, r * .86, l); vec2 sig = vec2(sin(q.x * 22. / r + b * 9.) * sin(q.y * 13. / r), sin(q.y * 19. / r + a * 9.) * sin(q.x * 11. / r)) * .16 * (1. - clamp(rim, 0., 1.)); n = normalize(vec3(lean.x * .75 + sig.x - e.x * bump * .5 + e.x * edge * .9, 1., lean.y * .75 + sig.y - e.y * bump * .5 + e.y * edge * .9)); } } return vec4(id, top, cover, 0.); }
`,w4=class{hit;group=new _i;mesh;H;n=150;step=2.5;x0=_4.x-187;z0=_4.z-187;pool=[];loose;next=0;piles=[];gems;wait=0;pour=0;spouts=[];onCoins=()=>{};constructor(e,t){this.hit=t;let n=5,r=()=>(n=n*48271%0x7fffffff)/0x7fffffff,i=this.n,a=this.H=new Float32Array(i*i);for(let e=0;e<17;e++){let t=e/17*v4+.14*Math.sin(e*2.3),n=142+14*Math.sin(e*1.7);this.piles.push([_4.x+Math.sin(t)*n,_4.z+Math.cos(t)*n*.95,19+15*r()])}for(let e=0;e<9;e++){let t=e/9*v4+.3,n=112+4*Math.sin(e*3);this.piles.push([_4.x+Math.sin(t)*n,_4.z+Math.cos(t)*n,5+5*r()])}for(let e=0;e<7;e++){let t=e/7*v4+.7,n=26+8*r();this.piles.push([_4.x+Math.sin(t)*n,_4.z+Math.cos(t)*n,13+9*r()])}let o=(e,t)=>Math.sin(e*.21+1.7*Math.sin(t*.13))*Math.sin(t*.19+1.3*Math.sin(e*.11))+.5*Math.sin(e*.53+t*.31)*Math.sin(t*.61-e*.27);for(let e=0;e<i;e++)for(let n=0;n<i;n++){let r=this.x0+n*this.step,s=this.z0+e*this.step,c=Math.hypot(r-_4.x,s-_4.z);if(c>186){a[e*i+n]=-999;continue}let l=0;for(let[e,t,n]of this.piles){let i=n-Math.sqrt((r-e)**2+(s-t)**2+26)*.56;i>0&&(l+=i**3)}let u=Math.cbrt(l);u+=1.1+.55*o(r,s)+.5*Math.min(1,u*.2)*o(r*2.3,s*2.1);let d=Math.min(Math.max(0,(c-56)/9),Math.max(0,(101-c)/9));d>0&&(u=u*Math.max(0,1-d)-7*Math.min(1.6,d)),c>48&&c<112&&(u=Math.max(u,t.ray(y4.set(r,_4.y+34,s),S4.set(0,-1,0),80)*-1+34+.5+.3*o(r,s))),a[e*i+n]=_4.y+u}{let e=new Float32Array(i*i).fill(-999);for(let n=0;n<i;n++)for(let r=0;r<i;r++){let a=this.x0+r*this.step,o=this.z0+n*this.step,s=Math.hypot(a-_4.x,o-_4.z);s>28&&s<130&&(e[n*i+r]=_4.y+34-t.ray(y4.set(a,_4.y+34,o),S4.set(0,-1,0),80))}for(let t=1;t<i-1;t++)for(let n=1;n<i-1;n++){if(e[t*i+n]<-900||a[t*i+n]<-900)continue;let r=-999;for(let a=-1;a<2;a++)for(let o=-1;o<2;o++)r=Math.max(r,e[(t+a)*i+n+o]);a[t*i+n]=Math.max(a[t*i+n],r+.35)}}let s=new Float32Array(i*i);for(let e=0;e<i;e++)for(let n=0;n<i;n++){let r=this.x0+n*this.step,o=this.z0+e*this.step,c=Math.hypot(r-_4.x,o-_4.z),l=e*i+n;if(c<138||a[l]<-900)continue;let u=Math.max(a[l]+3,_4.y+6),d=u-t.ray(y4.set(r,u,o),S4.set(0,-1,0),90);if(d>a[l]-.6||t.near(y4,1.5)<.6)continue;let f=Math.min(1,(c-138)/42),p=f*f*(3-2*f);s[l]=(Math.max(d,-78)-1.6-a[l])*p}for(let e=0;e<5;e++){let t=s.slice();for(let n=1;n<i-1;n++)for(let r=1;r<i-1;r++){let o=n*i+r,c=0,l=0;if(!(a[o]<-900)){for(let e=-1;e<2;e++)for(let t=-1;t<2;t++)a[o+e*i+t]>-900&&(c+=s[o+e*i+t],l++);t[o]=e<2?Math.min(s[o],c/l):c/l}}s=t}for(let e=0;e<i*i;e++)a[e]>-900&&(a[e]+=s[e]);let c=new Float32Array(i*i*3),l=[];for(let e=0;e<i;e++)for(let t=0;t<i;t++){let n=e*i+t;if(c[n*3]=this.x0+t*this.step,c[n*3+1]=a[n]<-900?_4.y-8:a[n],c[n*3+2]=this.z0+e*this.step,t&&e&&a[n]>-900&&a[n-1]>-900&&a[n-i]>-900&&a[n-i-1]>-900){let e=n-i-1,t=n-i,r=n,a=n-1;l.push(e,a,r,e,r,t)}}let u=new So;u.setAttribute(`position`,new W(c,3)),u.setIndex(l),u.computeVertexNormals(),t.add(c,l),this.mesh=new nc(u,new ul({glslVersion:xt,uniforms:t0,vertexShader:`${Z}
${n0}in vec3 position, normal; out vec3 vP, vN, vF; void main(){ vP = position; vN = normal; vF = uFireC[${l1}].rgb * burns(${l1}, distance(position, vec3(600., 16., 735.))); gl_Position = uVP * vec4(vP, 1.); }`,fragmentShader:`${Z}${i0}${r0}${C4}${tv}
      in vec3 vP, vN, vF; out vec4 o;
      void main(){ vec3 G = normalize(vN), V = uCam - vP; float D = length(V); V /= D; vec3 T = normalize(vec3(G.y, -G.x, 0.)), B = cross(T, G); vec4 al = airlight(vP + G * 5.); vec3 fire = vF * al.w;
        float w = max(fwidth(vP.x), fwidth(vP.z)), lod = max(0., log2(w * 5.2 + 1e-4)); vec3 c = vec3(0.); float s0 = .84 * exp2(floor(lod)), fr = fract(lod); float f0_; lampOn(vP, G, V, .6, 60., 1., f0_); vec3 lq = uLamp - vP;
        for (int i = 0; i < 2; i++) { float s = s0 * (i == 0 ? 1. : 2.), wt = i == 0 ? 1. - fr : fr; if (lod <= 0. && i == 1) break; if (lod <= 0.) wt = 1.; else { fr = smoothstep(.2, .8, fract(lod)); wt = i == 0 ? 1. - fr : fr; } if (wt < .01) continue; vec3 n1; float edge; vec2 p = vP.xz / s; vec4 k = coins(p, .66, n1, edge); vec3 n2; float e2; if (k.z < .5) { k = coins(p * .93 + 7.7, .72, n2, e2); n1 = n2; edge = e2; k.y = k.y * .5 - .5; } if (k.z < .5) { n1 = vec3(0., 1., 0.); k.y = -1.; }
          vec3 N = normalize(T * n1.x + G * n1.y + B * n1.z); if (dot(N, V) < .03) N = normalize(N + V * (.05 - dot(N, V))); float deep = smoothstep(-1.1, .5, k.y), t = fract(k.x * 5.3); vec3 f0 = mix(vec3(1., .62, .20), vec3(1., .78, .42), t) * mix(.75, 1.05, fract(k.x * 11.7)); f0 = mix(f0, vec3(.95, .52, .24), step(.9, t)); vec3 R = reflect(-V, N);
          float form = .30 + .95 * smoothstep(-.25, .95, dot(G, normalize(al.xyz + 1e-4))); vec3 q = (mirrored(R, al.xyz, fire) * .92 + fire * .08 * max(0., dot(N, al.xyz) + .3)) * form; float f = f0_; vec3 lp = uLampC * f * max(0., (dot(N, normalize(lq)) + .1) / 1.1); q += lp * .22 + lampGlint(vP, N, V, 90., f) * 1.6 + lampGlint(vP, N, V, 14., f) * .25; q += near8(vP, N, V, .1, 60., 2.6) * .55; q += cry(vP, N) * 1.2; q += uSkyC * .012;
          c += wt * f0 * q * mix(.16, 1., deep) * (1. - .35 * edge); }
        // Points that flash as the eye moves
        { vec2 p = vP.xz * 1.9, g = floor(p); float h = h1(g + floor(dot(V, vec3(31., 17., 23.)) + h1(g) * 9.)); float l = length(fract(p) - .5); c += vec3(1., .82, .5) * step(.988, h) * smoothstep(.45, .0, l) * (al.w * lum(vF) * 9. + f_(vP)) * exp(-D * .004); }
        o = vec4(c, 1.); }`.replace(`in vec3 vP, vN, vF; out vec4 o;`,`in vec3 vP, vN, vF; out vec4 o; float f_(vec3 P){ float d2 = dot(uLamp - P, uLamp - P); return uLampC.r * 1.5 / (d2 + 60.); }`)})),this.group.add(this.mesh),this.mesh.matrixAutoUpdate=!1,this.mesh.renderOrder=-1,this.mesh.frustumCulled=!1,e.parts;let d=_4.y+.5;e.one(`boshan`,h4(_4.x,d-3,_4.z,41,.4),{grain:26,as:13,near:230,up:1.2});let f={},p=(e,t,n,i,a,o=.5)=>{let s=this.top(t,n);s<-200||(f[e]??=[]).push(h4(t,s-a*i,n,i,r()*v4,(r()-.5)*o*2,(r()-.5)*o*2))},m=(e,t)=>{for(;;){let n=r()*v4,i=e+(t-e)*r(),a=_4.x+Math.sin(n)*i,o=_4.z+Math.cos(n)*i*.96;if(!(i>54&&i<104))return[a,o]}};this.piles.slice(0,17).forEach(([e,t,n],r)=>{let i=[`gu`,`yi`,`ding`,`jar`,`gu`,`boshan`,`yi`,`vase`][r%8],a=_4.x-e,o=_4.z-t,s=Math.hypot(a,o),c=.25*n;p(i===`boshan`?`censer`:i,e+a/s*c,t+o/s*c,{gu:12,yi:9,ding:13,jar:11,boshan:8,vase:12}[i],.35,.28)});for(let e=0;e<26;e++){let[e,t]=m(16,168);p(`chest`,e,t,2.2+2*r(),.16,.16)}for(let e=0;e<24;e++){let[e,t]=m(20,168);p(`coral`,e,t,5+8*r(),.14,.2)}for(let e=0;e<420;e++){let[e,t]=m(12,172),n=[`ding`,`vase`,`dish`,`ingot`,`gu`,`jar`,`dish`,`ingot`,`coins`,`ingot`][Math.floor(r()*10)];p(n,e,t,(n===`ingot`?1.6:n===`coins`?2.4:1.6)*(1+1.6*r()**3),n===`coins`?.05:.2,.8)}for(let t in f){let n=t===`jar`;e.many(t===`censer`?`boshan`:t,f[t],{key:`hoard_`+t,grain:t===`coins`?3:5,dust:0,as:t===`coral`?void 0:n?20:t===`chest`?void 0:13,reach:85,cap:t===`yi`?6:t===`chest`||t===`coral`?10:30,see:420,solid:[`gu`,`yi`,`jar`,`censer`,`chest`].includes(t)})}{let t=[];for(let n=0;n<16;n++){let r=n/16*v4+.1;for(let n of[-34,8]){let i=e.wall(_4.x,n,_4.z,r,260),a=_4.x+Math.sin(r)*(i-9),o=_4.z+Math.cos(r)*(i-9),s=e.floor(a,o,n+6);n-s>26||s<_4.y+8||t.push(h4(a,s-.3,o,9,r+Math.PI))}}e.many(`sitter`,t,{key:`gilded`,as:13,grain:7,dust:0,reach:90,cap:6,solid:!0})}this.stones(r),this.loose=this.coin();for(let e=0;e<520;e++)this.pool.push({p:new B(0,-9999,0),v:new B,q:new yn,w:new B,t:9});for(let t=0;t<7;t++){let n=t/7*v4+.4,r=e.wall(_4.x,28,_4.z,n,260);this.spouts.push(new B(_4.x+Math.sin(n)*(r-10),30,_4.z+Math.cos(n)*(r-10)))}}top(e,t){let n=this.n,r=(e-this.x0)/this.step,i=(t-this.z0)/this.step,a=Math.floor(r),o=Math.floor(i);if(a<0||o<0||a>=n-1||o>=n-1)return-999;let s=this.H,c=r-a,l=i-o,u=o*n+a,d=[s[u],s[u+1],s[u+n],s[u+n+1]];return Math.min(...d)<-900?-999:(d[0]*(1-c)+d[1]*c)*(1-l)+(d[2]*(1-c)+d[3]*c)*l}stones(e){let t=[],n=[],r=(...e)=>{let r=new B(...e[0]),i=new B(...e[1]),a=new B(...e[2]),o=i.clone().sub(r).cross(a.clone().sub(r)).normalize();for(let r=1;r+1<e.length;r++)for(let i of[e[0],e[r],e[r+1]])t.push(...i),n.push(o.x,o.y,o.z)},i=(e,t,n)=>Array.from({length:8},(r,i)=>{let a=(i+n)/8*v4;return[Math.cos(a)*e,t,Math.sin(a)*e]}),a=i(.55,.42,0),o=i(.85,.24,.5),s=i(1,0,0),c=i(.5,-.45,.5);r(...[...a].reverse());for(let e=0;e<8;e++){let t=(e+1)%8;r(a[e],a[t],o[e]),r(o[e],a[t],o[t]),r(o[e],o[t],s[t]),r(o[e],s[t],s[e]),r(s[e],s[t],c[e]),r(c[e],s[t],c[t]),r(c[e],c[t],[0,-.85,0])}let l=new Float32Array(14400),u=new Float32Array(3600),d=new hu;for(let t=0;t<900;t++){let n=0,r=0,i=-999;do{let t=e()*v4,a=8+160*Math.sqrt(e());n=_4.x+Math.sin(t)*a,r=_4.z+Math.cos(t)*a,i=a>54&&a<103?-999:this.top(n,r)}while(i<-200);let a=.35+1.5*e()**4+(t<26?2.6:0);h4(n,i+a*.15,r,a,e()*v4,(e()-.5)*1.6,(e()-.5)*1.6).toArray(l,t*16);let o=[[1,.03,.06],[.03,.9,.3],[.08,.25,1],[.7,.1,.95],[1,.45,.05],[.6,.95,1]][Math.floor(e()*6)];u.set([o[0],o[1],o[2],e()],t*4)}d.setAttribute(`position`,new W(new Float32Array(t),3)),d.setAttribute(`normal`,new W(new Float32Array(n),3));for(let e=0;e<4;e++){let t=new Float32Array(3600);for(let n=0;n<900;n++)t.set(l.subarray(n*16+e*4,n*16+e*4+4),n*4);d.setAttribute(`m`+e,new oc(t,4))}d.setAttribute(`iC`,new oc(u,4)),d.instanceCount=900,this.gems=new nc(d,new ul({glslVersion:xt,uniforms:t0,vertexShader:`${Z}
${n0}in vec3 position, normal; in vec4 m0, m1, m2, m3, iC; out vec3 vP, vF, vO; flat out vec3 vN; flat out vec4 vC; void main(){ mat4 M = mat4(m0, m1, m2, m3); vP = (M * vec4(position, 1.)).xyz; vN = normalize(mat3(M) * normal); vO = position; vC = iC; vF = uFireC[${l1}].rgb * burns(${l1}, distance(m3.xyz, vec3(600., 16., 735.))); gl_Position = uVP * vec4(vP, 1.); }`,fragmentShader:`${Z}${i0}${r0}${tv}
in vec3 vP, vF, vO; flat in vec3 vN; flat in vec4 vC; out vec4 o; void main(){ vec3 V = normalize(uCam - vP), N = normalize(vN); if (dot(N, V) < 0.) N = -N; vec4 al = airlight(vP + 4.); vec3 fire = vF * al.w; vec3 R = reflect(-V, N); float fr = .06 + .94 * pow(1. - max(0., dot(N, V)), 5.); vec3 c = mirrored(R, al.xyz, fire) * fr * 1.5; vec3 T = refract(-V, N, .56); vec3 k = vec3(0.); for (int i = 0; i < 3; i++) { vec3 n = normalize(sin(T * (9. + 5. * float(i)) + vO * 7. + vC.w * 40.)); vec3 r = reflect(T, n); k += mirrored(r, al.xyz, fire) + uLampC * pow(max(0., dot(r, normalize(uLamp - vP))), 24.) * 3. / (dot(uLamp - vP, uLamp - vP) + 30.); T = r; } c += vC.rgb * (k * 1.3 + fire * .5 + uLampC * .5 / (dot(uLamp - vP, uLamp - vP) + 40.)); float f; lampOn(vP, N, V, .1, 60., 1., f); c += lampGlint(vP, N, V, 200., f) * .8 + cry(vP, N) * (vC.rgb + .2) * 3.; o = vec4(c, 1.); }`})),this.gems.frustumCulled=!1,this.group.add(this.gems)}coin(){let e=[],t=[],n=[],r=(n,r,i)=>{let a=e.length/3;for(let a=0;a<16;a++){let o=a/16*v4;e.push(Math.cos(o)*n(o),r,Math.sin(o)*n(o)),t.push(i?0:Math.cos(o),i,i?0:Math.sin(o))}return a},i=e=>.2/Math.max(Math.abs(Math.cos(e)),Math.abs(Math.sin(e))),a=()=>.66,o=[[r(i,.05,1),r(a,.05,1),!0],[r(a,.05,0),r(a,-.05,0),!0],[r(a,-.05,-1),r(i,-.05,-1),!0]];for(let[e,t]of o)for(let r=0;r<16;r++){let i=(r+1)%16;n.push(e+r,e+i,t+i,e+r,t+i,t+r)}let s=new So;s.setAttribute(`position`,new W(new Float32Array(e),3)),s.setAttribute(`normal`,new W(new Float32Array(t),3)),s.setIndex(n);let c=new mc(s,new ul({glslVersion:xt,side:2,uniforms:t0,vertexShader:`${Z}
${n0}in vec3 position, normal; in mat4 instanceMatrix; out vec3 vP, vN, vF; void main(){ vP = (instanceMatrix * vec4(position, 1.)).xyz; vN = mat3(instanceMatrix) * normal; vF = uFireC[${l1}].rgb * burns(${l1}, 60.); gl_Position = uVP * vec4(vP, 1.); }`,fragmentShader:`${Z}${i0}${r0}${tv}
in vec3 vP, vN, vF; out vec4 o; void main(){ vec3 V = normalize(uCam - vP), N = normalize(vN); if (dot(N, V) < 0.) N = -N; vec4 al = airlight(vP); vec3 fire = vF * al.w; float f; vec3 lp = lampOn(vP, N, V, .1, 60., 1., f); vec3 c = vec3(1., .70, .28) * (mirrored(reflect(-V, N), al.xyz, fire) * 1.6 + lp * .3 + lampGlint(vP, N, V, 40., f) * 1.5 + near8(vP, N, V, .1, 40., 2.)); o = vec4(c, 1.); }`}),520);return c.frustumCulled=!1,c.instanceMatrix.setUsage(bt),c.count=0,this.group.add(c),c}toss(e,t){let n=this.pool[this.next++%this.pool.length];n.p.copy(e),n.v.copy(t),n.q.set(Math.random()-.5,Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),n.w.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(26),n.t=0}burst(){this.pour=7}update(e,t,n,r){if(this.group.visible=r,!r){this.loose.count=0;return}let i=this.top(t.x,t.z),a=t.y-i,o=n.length();if(this.wait-=e,i>-200&&a<5.5&&o>9&&this.wait<0){this.wait=.05;let e=Math.min(1,o/45)*(1-a/6.5),r=2+Math.floor(6*e);for(let i=0;i<r;i++){let r=t.x+(Math.random()-.5)*5,i=t.z+(Math.random()-.5)*5;this.toss(y4.set(r,this.top(r,i)+.4,i),S4.set(n.x*.35+(Math.random()-.5)*9,5+11*e*Math.random(),n.z*.35+(Math.random()-.5)*9))}Math.random()<.5&&this.onCoins(e)}if(this.pour>0){this.pour-=e;for(let t of this.spouts)Math.random()<e*34&&this.toss(y4.copy(t).add(x4.set((Math.random()-.5)*5,0,(Math.random()-.5)*5)),S4.set((_4.x-t.x)*.07+(Math.random()-.5)*4,2,(_4.z-t.z)*.07+(Math.random()-.5)*4));Math.random()<e*6&&this.onCoins(.7)}let s=0,c=this.loose;for(let t of this.pool){if(t.t>6)continue;t.t+=e,t.v.y-=22*e,t.p.addScaledVector(t.v,e);let n=this.top(t.p.x,t.p.z);n>-200&&t.p.y<n+.15&&(t.p.y=n+.15,t.v.y<-3?(t.v.y*=-.38,t.v.x*=.6,t.v.z*=.6,t.w.multiplyScalar(.6)):(t.v.set(0,0,0),t.w.multiplyScalar(.8),t.t=Math.max(t.t,4.6))),b4.set(t.w.x*e*.5,t.w.y*e*.5,t.w.z*e*.5,1).normalize(),t.q.premultiply(b4);let r=.9*Math.min(1,(6-t.t)*2);c.setMatrixAt(s++,T4.compose(t.p,t.q,x4.set(r,r,r)))}c.count=s,c.visible=s>0,s&&(c.instanceMatrix.needsUpdate=!0)}},T4=new H,E4=new B;new B;var e3=new U(1,.62,.26),t3=new U(1,.47,.15),n3=class{fire;zones;sight;great=[];rows=[];pts=[];n=0;onLight=()=>{};onLamp=()=>{};onRow=()=>{};constructor(e,t,n){this.fire=e,this.zones=t,this.sight=n,e0.uPt.value.forEach(e=>e.set(0,-9999,0,1))}heart(e,t,n=1){let r={i:e,at:t,lit:!1,t:0,big:n,c:this.zones.col[e],b:this.sight.brick(t.x,t.y,t.z)};return this.great[e]=r,r}row(e,t,n=1,r=!1){let i=new B;e.forEach(e=>i.add(e)),i.divideScalar(e.length||1);let a=0;e.forEach(e=>a=Math.max(a,e.distanceTo(i)));let o={at:e,on:new Float32Array(e.length).fill(-1),b:e.map(e=>this.sight.brick(e.x,e.y,e.z)),c:t,size:n,float:r,left:e.length,mid:i,r:a,hot:!1};return this.rows.push(o),o}reset(){for(let e of this.great)e.lit=!1,e.t=0;for(let e of this.rows)e.on.fill(-1),e.left=e.at.length,e.hot=!1}settle(e){let t=this.great[e];t.lit=!0,t.t=99}get left(){return this.great.filter(e=>!e.lit).length}get count(){return this.rows.reduce((e,t)=>e+t.at.length-t.left,0)}get state(){return this.rows.map(e=>{let t=``;for(let n=0;n<e.on.length;n+=4){let r=0;for(let t=0;t<4;t++)e.on[n+t]>=0&&(r|=1<<t);t+=r.toString(16)}return t}).join(`.`)}set state(e){e.split(`.`).forEach((e,t)=>{let n=this.rows[t];if(n)for(let t=0;t<n.on.length;t++)parseInt(e[t>>2]??`0`,16)>>(t&3)&1&&(n.on[t]=99,n.left--)})}update(e,t,n){for(let n of this.great)n.lit?n.t+=e:t&&n.at.distanceToSquared(t)<(9+5*n.big)**2&&(n.lit=!0,n.t=0,this.zones.light(n.i),this.onLight(n));for(let r of this.rows){let i=t&&r.left>0&&r.mid.distanceToSquared(t)<(r.r+16)**2;if(i||r.hot){if(i)for(let e=0;e<r.at.length;e++)r.on[e]<0&&r.at[e].distanceToSquared(t)<132+n*1.6&&(r.on[e]=0,r.left--,r.hot=!0,this.onLamp(r,e,r.at[e]));if(r.hot){let t=!1;for(let n=0;n<r.at.length;n++){let i=r.on[n];if(!(i<0)){if(r.on[n]=i+e,i<.16&&i+e>=.16)for(let e of[n-1,n+1])e>=0&&e<r.at.length&&r.on[e]<0&&(r.on[e]=0,r.left--,this.onLamp(r,e,r.at[e]));r.on[n]<2&&(t=!0)}}r.hot=t,!t&&!r.left&&this.onRow(r)}}}}call(e,t){for(let n of this.rows)n.left>0&&n.mid.distanceTo(e)<n.r+t&&n.at.forEach((r,i)=>{n.on[i]<0&&r.distanceToSquared(e)<t*t&&(n.on[i]=0,n.left--,n.hot=!0,this.onLamp(n,i,r))})}glow(e,t,n,r,i,a,o,s=!1){let c=((e-o.x)**2+(t-o.y)**2+(n-o.z)**2+60)/i;if(c>9e3)return;let l=this.pts,u=l[this.n];u?(u.d=c,u.x=e,u.y=t,u.z=n,u.k=i,u.c=a):l[this.n]=u={d:c,x:e,y:t,z:n,r,k:i,c:a},u.r=s?-r:r,this.n++}draw(e,t){let n=this.fire,r=this.sight.on;for(let i of this.great){if(i.b>=0&&!r[i.b])continue;let a=i.at.distanceTo(t),o=i.big,s=.88+.12*Math.sin(e*3.7+i.i*5)*Math.sin(e*2.3+i.i);if(i.lit){let r=1+2.2*Math.exp(-i.t*1.7),a=Math.min(1,i.t*3);n.put(i.at,3.4*o*r,i.c,2.6*s*a,0),E4.copy(i.at).x+=1.3*o,n.put(E4,2.3*o*r,i.c,2*s*a,0),E4.copy(i.at).x-=1.2*o,E4.z+=.8*o,n.put(E4,2.5*o*r,i.c,2*s*a,0),n.put(E4.copy(i.at),17*o*r,i.c,.13*s*a),this.glow(i.at.x,i.at.y+1.5,i.at.z,110,300*s*r*o,i.c,t,!0);for(let t=0;t<12;t++){let r=t*2.4+e*.7,a=(t*.37+e*.23)%1;E4.set(i.at.x+Math.cos(r)*(.6+2.2*a)*o,i.at.y+(1+a*13)*o,i.at.z+Math.sin(r)*(.6+2.2*a)*o),n.put(E4,.12*o,i.c,5*(1-a))}if(i.t<2.6){let e=i.t/2.6,t=1-(1-e)**3;for(let r=0;r<150;r++){let a=1-2*(r+.5)/150,s=Math.sqrt(1-a*a),c=r*2.39996,l=(14+34*(r*.618%1))*t*o;E4.set(i.at.x+Math.cos(c)*s*l,i.at.y+a*l+6*e-16*e*e,i.at.z+Math.sin(c)*s*l),n.put(E4,.16+.12*(r*.37%1),r%3?i.c:e3,9*(1-e)**1.5)}n.put(i.at,60*o*(.4+t),i.c,.5*(1-e)**2)}}else if(a<900){let r=.6+.4*Math.sin(e*1.9+i.i);n.put(i.at,1.1*o,e3,2.2*r),n.put(i.at,.35*o,e3,10*r),n.put(i.at,8*o,t3,.1*r);for(let t=0;t<14;t++){let r=t*2.4+e*(.4+.05*t),a=(t*.61+e*.12)%1,s=(.8+2.6*a)*o;E4.set(i.at.x+Math.cos(r)*s,i.at.y+a*16*o,i.at.z+Math.sin(r)*s),n.put(E4,.15*o,e3,4*(1-a)*Math.min(1,a*6))}this.glow(i.at.x,i.at.y+1,i.at.z,60,70*r,e3,t)}}for(let i of this.rows)if(!(i.mid.distanceTo(t)>i.r+520))for(let a=0;a<i.at.length;a++){if(i.b[a]>=0&&!r[i.b[a]])continue;let o=i.at[a],s=o.distanceToSquared(t);if(s>26e4)continue;let c=i.on[a],l=.86+.14*Math.sin(e*5+a*9.1)*Math.sin(e*3.1+a);if(c>=0){let e=1+1.6*Math.exp(-c*3);if(n.put(o,.75*i.size*e,i.c,2*l,0),n.put(o,3.4*i.size*e,i.c,.17*l*e),o.y<-42&&t.y>-72&&s<9e4&&(E4.copy(o).setY(-144-o.y),n.put(E4,.9*i.size,i.c,.5*l,0)),s<25e3&&this.glow(o.x,o.y,o.z,34,34*l*i.size*e,i.c,t),c<.8)for(let e=0;e<8;e++){let t=e*2.4+a,r=c/.8;E4.set(o.x+Math.cos(t)*3*r,o.y+2.5*r+e%3*r,o.z+Math.sin(t)*3*r),n.put(E4,.09,i.c,6*(1-r))}}else s<4e4&&n.put(o,.16,t3,1.6*l*(1-s/4e4))}}embers(e,t){let n=this.fire,r=this.zones;r.each(t,this.sight.on,620,(i,a,o)=>{let s=r.col[i.zone],c=i.i,l=.85+.15*Math.sin(e*6.1+c*7.7)*Math.sin(e*3.7+c*2.1),u=i.up??9;i.up=u<9?u+.016:a>.5&&r.on[c]===1?(r.on[c]=2,0):9;let d=1+(u<9?1.8*Math.exp(-u*2.2):0),f=Math.min(2.4,.55+.012*i.s);i.kind===3?(E4.set(i.x,i.y,i.z),n.put(E4,7*f,s,.06*a*l)):i.kind!==2&&(E4.set(i.x,i.y,i.z),n.put(E4,1.7*f*d,s,1.9*l*Math.min(1,a),0),o>60&&n.put(E4,5.5*f*d,s,.1*l*a)),o<130&&i.kind!==2&&this.glow(i.x,i.y,i.z,52,60*f*l*a*d,s,t,!0)})}shine(){let e=this.pts,t=this.n;e0.uPtN.value=Math.min(8,t);for(let n=0;n<8;n++){let r=-1;for(let i=n;i<t;i++)(r<0||e[i].d<e[r].d)&&(r=i);let i=e0.uPt.value[n],a=e0.uPtC.value[n];if(r<0){i.set(0,-9999,0,1),a.set(0,0,0);continue}let o=e[r];e[r]=e[n],e[n]=o,i.set(o.x,o.y,o.z,o.r);let s=Math.min(1,Math.max(0,(9e3-o.d)/2500));a.set(o.c.r,o.c.g,o.c.b).multiplyScalar(o.k*s)}this.n=0}},r3=6,i3=new B,a3=new B,o3=new B,s3=new B,c3=new B,l3=new B,u3=new B,d3=new B,f3=(e,t)=>{if(t<=e.length)return e;let n=new e.constructor(Math.max(t,Math.ceil(e.length*1.5)));return n.set(e),n},p3=class{v=new Float32Array(3e6);nv=0;ix=new Uint32Array(56e5);n=0;top=new Int32Array(131072).fill(-1);at=new Uint32Array;list=new Uint32Array;stamp=new Uint32Array;now=0;off=[-1,-1];get size(){return this.n}box(e,t,n){if(e+=256,t+=128,n+=256,e<0||t<0||n<0||e>511||t>255||n>511)return-1;let r=this.top[(e>>3)+(t>>3)*64+(n>>3)*2048];return r<0?-1:r*512+(e&7)+(t&7)*8+(n&7)*64}add(e,t,n){let r=this.nv,i=e.length/3;if(this.v=f3(this.v,(r+i)*3),n)for(let t=0;t<i;t++)i3.fromArray(e,t*3).applyMatrix4(n),this.v[(r+t)*3]=i3.x,this.v[(r+t)*3+1]=i3.y,this.v[(r+t)*3+2]=i3.z;else this.v.set(e,r*3);this.nv+=i;let a=t.length-t.length%3;this.ix=f3(this.ix,this.n*3+a);for(let e=0,n=this.n*3;e<a;e++)this.ix[n+e]=r+t[e];this.n+=a/3}quads(e,t){let n=new Uint32Array(t.length/4*6),r=0;for(let e=0;e<t.length;e+=4)n[r++]=t[e],n[r++]=t[e+1],n[r++]=t[e+2],n[r++]=t[e],n[r++]=t[e+2],n[r++]=t[e+3];this.add(e,n)}done(){let e=this.v,t=this.ix,n=Math.floor,r=this.top.fill(-1),i=0,a=r=>{for(let i=0,a=0;i<this.n;i++,a+=3){let o=t[a]*3,s=t[a+1]*3,c=t[a+2]*3,l=n(Math.min(e[o],e[s],e[c])/r3),u=n(Math.max(e[o],e[s],e[c])/r3),d=n(Math.min(e[o+1],e[s+1],e[c+1])/r3),f=n(Math.max(e[o+1],e[s+1],e[c+1])/r3),p=n(Math.min(e[o+2],e[s+2],e[c+2])/r3),m=n(Math.max(e[o+2],e[s+2],e[c+2])/r3);for(let e=p;e<=m;e++)for(let t=d;t<=f;t++)for(let n=l;n<=u;n++)r(n,t,e,i)}};a((e,t,n)=>{if(e+=256,t+=128,n+=256,e<0||t<0||n<0||e>511||t>255||n>511)return;let a=(e>>3)+(t>>3)*64+(n>>3)*2048;r[a]<0&&(r[a]=i++)});let o=this.at=new Uint32Array(i*512+1);a((e,t,n)=>{let r=this.box(e,t,n);r>=0&&o[r+1]++});for(let e=0;e<o.length-1;e++)o[e+1]+=o[e];this.list=new Uint32Array(o[o.length-1]);let s=o.slice();return a((e,t,n,r)=>{let i=this.box(e,t,n);i>=0&&(this.list[s[i]++]=r)}),this.stamp=new Uint32Array(this.n),this.now=0,this}close(e,t,n){let r=this.v,i=this.ix;a3.fromArray(r,i[e]*3),o3.fromArray(r,i[e+1]*3),s3.fromArray(r,i[e+2]*3),c3.subVectors(o3,a3),l3.subVectors(s3,a3),u3.subVectors(t,a3);let a=c3.dot(u3),o=l3.dot(u3);if(a<=0&&o<=0)return n.copy(a3);u3.subVectors(t,o3);let s=c3.dot(u3),c=l3.dot(u3);if(s>=0&&c<=s)return n.copy(o3);let l=a*c-s*o;if(l<=0&&a>=0&&s<=0)return n.copy(a3).addScaledVector(c3,a/(a-s));u3.subVectors(t,s3);let u=c3.dot(u3),d=l3.dot(u3);if(d>=0&&u<=d)return n.copy(s3);let f=u*o-a*d;if(f<=0&&o>=0&&d<=0)return n.copy(a3).addScaledVector(l3,o/(o-d));let p=s*d-u*c;if(p<=0&&c-s>=0&&u-d>=0)return n.copy(o3).addScaledVector(i3.subVectors(s3,o3),(c-s)/(c-s+u-d));let m=1/(p+f+l);return n.copy(a3).addScaledVector(c3,f*m).addScaledVector(l3,l*m)}q=new B;c=new B;near(e,t,n){let r=t;n?.set(0,0,0);let i=++this.now,a=e=>Math.floor(e/r3);for(let o=a(e.z-t);o<=a(e.z+t);o++)for(let s=a(e.y-t);s<=a(e.y+t);s++)for(let c=a(e.x-t);c<=a(e.x+t);c++){let a=this.box(c,s,o);if(a<0)continue;let l=this.at[a+1];for(let o=this.at[a];o<l;o++){let a=this.list[o];if(this.stamp[a]===i||a>=this.off[0]&&a<this.off[1])continue;this.stamp[a]=i,this.close(a*3,e,this.q);let s=this.q.distanceTo(e);s>=t||(s<r&&(r=s,this.c.copy(this.q)),n&&s>1e-4&&n.addScaledVector(this.q.sub(e),-((1-s/t)**2)/s))}}return r}ray(e,t,n){let r=Math.floor(e.x/r3),i=Math.floor(e.y/r3),a=Math.floor(e.z/r3),o=n,s=t.x>0?1:-1,c=t.y>0?1:-1,l=t.z>0?1:-1,u=Math.abs(r3/(t.x||-1e-9)),d=Math.abs(r3/(t.y||-1e-9)),f=Math.abs(r3/(t.z||-1e-9)),p=((r+ +(s>0))*r3-e.x)/(t.x||-1e-9),m=((i+ +(c>0))*r3-e.y)/(t.y||-1e-9),h=((a+ +(l>0))*r3-e.z)/(t.z||-1e-9),g=0,_=this.v,v=this.ix;for(let n=0;n<900&&g<o;n++){let n=this.box(r,i,a);if(n>=0){let r=this.at[n+1];for(let i=this.at[n];i<r;i++){let n=this.list[i];if(n>=this.off[0]&&n<this.off[1])continue;let r=n*3;a3.fromArray(_,v[r]*3),c3.fromArray(_,v[r+1]*3).sub(a3),l3.fromArray(_,v[r+2]*3).sub(a3),d3.crossVectors(t,l3);let a=c3.dot(d3);if(Math.abs(a)<1e-9)continue;u3.subVectors(e,a3);let s=u3.dot(d3)/a;if(s<0||s>1)continue;u3.cross(c3);let c=t.dot(u3)/a;if(c<0||s+c>1)continue;let l=l3.dot(u3)/a;l>.01&&l<o&&(o=l)}}p<m&&p<h?(g=p,p+=u,r+=s):m<h?(g=m,m+=d,i+=c):(g=h,h+=f,a+=l)}return o}},m3=new B,h3=new B,g3=new B,_3=new U(1,.5,.19),v3=new U(1,.38,.14),y3=new U(.35,1,.55),b3=Math.PI*2,x3=class{t;h;m={toro:[],lantern:[],lotus:[]};crowd;of=new Map;constructor(e,t,n){this.t=e,this.h=t;let r=e.hit,i=(e,t,n,i=60)=>{let a=r.ray(h3.set(e,t,n),g3.set(0,1,0),i);return a<i-1?t+a:NaN},a=(e,t,n,r=1.15)=>this.hang(e.map(e=>{let a=i(e,n,t);return Number.isNaN(a)?null:new B(e,a-1.8*r,t)}),r,v3),o=(e,t)=>Array.from({length:t},(n,r)=>-e+2*e*r/(t-1));a(o(50,13),-64.6,112,1.5),a(o(40,11),3.5,55,1.3),a(o(30,9),77,42,1.3);for(let e of[-1,1])a([44,48,52,56,60].map(t=>e*t),82,30,1);for(let t of[-1,1]){let n=[];for(let r=590;r>100;r-=15){let i=NaN;for(let n of[7.4,9.5,11.5]){let a=e.floor(t*n,r,40);if(a>-66&&a<32){i=n;break}}Number.isNaN(i)||n.push(new B(t*i,e.floor(t*i,r,40),r))}this.stand(n,1.35,_3)}for(let[t,n,r,i,a]of[[-47.5,108,98,102,7],[24.5,60,37,43,6]])for(let o of[-1,1])this.stand(Array.from({length:a},(r,i)=>{let a=o*(13+i*7.5);return new B(a,e.floor(a,t,n),t)}).filter(e=>e.y>r&&e.y<i),1.2,_3);for(let t of[-1,1]){let n=[];for(let r=742;r<1044;r+=13){let i=e.floor(t*8.8,r,-20);i>-90&&i<-30&&n.push(new B(t*8.8,i,r))}this.stand(n,1.7,_3)}for(let e of[-1,1]){let t=[];for(let i=7;i<128;i+=3.1){let a=i*Math.PI/180,o=.885+.02*Math.sin(i*.9),s=e*Math.sin(a)*282*o,c=46+Math.cos(a)*318*o;n.at(s,c)&&r.ray(h3.set(s,-52,c),g3.set(0,-1,0),19)>18&&t.push(new B(s,-72,c))}this.float(t,1.9,_3)}{let e=a1[2].p,t=[],r=0;for(let i=1;i<e.length;i++){if((r+=Math.hypot(e[i][0]-e[i-1][0],e[i][2]-e[i-1][2]))<11)continue;r=0;let a=e[i][0]+5*Math.sin(i*1.7),o=e[i][2]+5*Math.cos(i*2.3);n.at(a,o)&&t.push(new B(a,-72,o))}this.float(t,1.9,_3)}{let e=[];for(let t=0;t<90;t++){let r=t*.42,i=26+t*1.5,a=-850+Math.sin(r)*i,o=150+Math.cos(r)*i;n.at(a,o)&&e.push(new B(a,-72,o))}this.float(e,1.9,y3)}{let t=[];for(let n=0;n<9;n++)for(let r=0;r<5;r++){let i=r*1.25664-n*.7,a=52-3*n;m3.set(640+Math.cos(i)*a,-375+62*n+31.31,-470-Math.sin(i)*a),m3.distanceTo(e.hearts[f1])>12&&t.push(m3.clone())}this.bare(t,1.7,_3)}for(let t of e.rings)this.bare(t,1.1,_3);let s=0;for(let t of e.chains){if(s>=13||t.length<26||t[0].y<-560)continue;s++;let e=[];for(let n=5;n<t.length-4;n+=6)e.push(t[n].clone().add(g3.set(0,-1.9*1.3-.4,0)));this.hang(e,1.3,_3)}{let t=[];for(let n=0;n<26;n++){let r=n/26*b3,i=-770+Math.sin(r)*92,a=-430+Math.cos(r)*92,o=e.floor(i,a,-372);o>-432&&o<-414&&t.push(new B(i,o,a))}this.stand(t,1.7,y3)}for(let t of[-1,1]){let n=[];for(let r=-752;r>y1.z+40;r-=15){let i=(r+752)/(y1.z+40+752),a=16*(1-i)+t*(26+6*i),o=e.floor(a,r,-640);o>-712&&o<-640&&n.push(new B(a,o,r))}this.stand(n,1.9,_3)}let c={reach:45,cap:40,dust:.6,solid:!1};this.crowd={toro:e.many(`toro`,this.m.toro,{...c,grain:1.6,see:420}),lantern:e.many(`lantern`,this.m.lantern,{...c,grain:1.6,see:420,sway:.035,dust:0}),lotus:e.many(`lotus`,this.m.lotus,{...c,grain:1.6,see:380,dust:0})}}get lanterns(){return this.crowd.lantern}add(e,t,n,r){if(t.length<3)return null;let i=this.h.row(t,n,r,e===`lotus`);return this.of.set(i,{kind:e,from:e?this.m[e].length:0}),i}stand(e,t,n){if(this.add(`toro`,e.map(e=>new B(e.x,e.y+2.42*t,e.z)),n,.9))for(let n of e)this.m.toro.push(h4(n.x,n.y-.12,n.z,t))}hang(e,t,n){let r=e.filter(e=>!!e);if(this.add(`lantern`,r.map(e=>e.clone()),n,.9))for(let e of r)this.m.lantern.push(h4(e.x,e.y,e.z,t,e.x))}float(e,t,n){if(this.add(`lotus`,e.map(e=>new B(e.x,e.y+.45*t,e.z)),n,.8))for(let n of e)this.m.lotus.push(h4(n.x,n.y-.02,n.z,t,n.x*3))}bare(e,t,n){this.add(null,e,n,t)}on(e,t,n=1){let r=this.of.get(e);r?.kind&&(this.crowd[r.kind].set(r.from+t,n),this.crowd[r.kind].soon())}sync(){for(let e of this.h.rows)e.on.forEach((t,n)=>this.on(e,n,+(t>=0)))}},S3={x:-440,z:-790,y:-657,r:196},C3=`
uniform sampler3D tN3;
vec3 hot(float h){ return vec3(5.2, .62, .035) * smoothstep(.02, .55, h) + vec3(5., 3.1, .42) * smoothstep(.45, .95, h) + vec3(3., 3., 1.6) * smoothstep(.85, 1.15, h); }
vec2 h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
`,w3=new B,T3=new U(1.4,.42,.08),E3=class{group=new _i;falls=[];constructor(e){let t=[],n=[];for(let e=0;e<=20;e++)for(let r=0;r<=72;r++){let i=r/72*Math.PI*2,a=S3.r*(e/20);if(t.push(S3.x+Math.sin(i)*a,S3.y,S3.z+Math.cos(i)*a),r&&e){let t=e*73+r,i=t-72-2,a=t-72-1,o=t-1;n.push(i,o,t,i,t,a)}}let r=new So;r.setAttribute(`position`,new W(new Float32Array(t),3)),r.setIndex(n);let i=new nc(r,new ul({glslVersion:xt,side:2,uniforms:{...t0},vertexShader:`${Z}
in vec3 position; out vec3 vP; uniform sampler3D tN3; void main(){ vP = position; vP.y += (texture(tN3, vec3(position.xz * .009, uTime * .02)).a - .5) * 1.6; gl_Position = uVP * vec4(vP, 1.); }`,fragmentShader:`${Z}${i0}${C3}
      in vec3 vP; out vec4 o; uniform vec4 uFall[6];
      void main(){ vec3 V = uCam - vP; float D = length(V); V /= D; vec2 p = vP.xz; float t = uTime; vec2 c0 = p - vec2(${S3.x}., ${S3.z}.); float r = length(c0);
        // The whole lake turns slowly; plates of crust ride on it, break apart and close again
        vec3 w1 = texture(tN3, vec3(p * .0052, t * .006)).rgb - .5, w2 = texture(tN3, vec3(p * .019 + 3., t * .012)).rgb - .5; vec2 q = p + w1.xy * 46. + w2.xy * 13. + vec2(t * .55, t * .32); float melt = 0.; for (int i = 0; i < 6; i++) if (uFall[i].w > 0.) melt = max(melt, exp(-length(p - uFall[i].xz) / 26.)); melt = max(melt, .55 * exp(-max(0., r - 34.) / 9.)); melt = clamp(melt + (texture(tN3, vec3(p * .0085, t * .009 + .4)).a - .47) * 1.9, 0., 1.);
        float heat = 0., crust = 1., rough = 0.; vec2 lean = vec2(0.); float fade = 1.;
        for (int k = 0; k < 2; k++) { float s = k == 0 ? 15. : 4.6; vec2 u = q / s + float(k) * 17.3, g = floor(u), f = u - g; float d1 = 9., d2 = 9.; vec2 id = vec2(0.), at = vec2(0.); for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 e = vec2(x, y), h = h2(g + e); h = .5 + .38 * sin(t * .10 + 6.283 * h); vec2 a = e + h - f; float d = dot(a, a); if (d < d1) { d2 = d1; d1 = d; id = g + e; at = a; } else if (d < d2) d2 = d; } float ed = sqrt(d2) - sqrt(d1), wide = mix(.05, .34, melt) * (k == 0 ? 1. : .8), l = exp(-max(0., ed - wide * .25) / wide) * (k == 0 ? 1. : .55 + .4 * melt); fade = k == 0 ? 1. : smoothstep(420., 90., D); heat = max(heat, l * fade); lean += at * (k == 0 ? .10 : .16) * fade; rough += (h2(id).x - .5) * fade; }
        vec4 fine = texture(tN3, vec3(q * .085, t * .02)); float flow = texture(tN3, vec3(q * vec2(.05, .05) + w2.yz * .8, t * .035)).a; heat = clamp(heat * (.72 + .55 * flow) + melt * smoothstep(.40, .72, flow) * .75, 0., 1.2); heat *= .82 + .18 * sin(t * .7 + w1.z * 30.);
        vec3 bb; float st = tri(3, vec3(q.x, 0., q.y) / 9., vec3(0., 1., 0.), bb).x; vec3 N = normalize(vec3(lean.x + bb.x * .7 + (fine.x - .5) * .5, 1., lean.y + bb.z * .7 + (fine.y - .5) * .5)); vec3 skin = vec3(.020, .017, .017) * (.5 + 1.3 * st + rough * .6);
        vec3 c = skin * (vec3(1.5, .34, .06) * (.9 + .9 * max(0., N.y)) + uSkyC * .1) + hot(heat) * (.30 + .75 * heat); float f; vec3 lp = lampOn(vP, N, V, .1, 30., .3, f); c += skin * 2. * lp + lampGlint(vP, N, V, 30., f) * .05; c += vec3(1.3, .30, .04) * pow(1. - max(0., dot(N, V)), 4.) * .25; c += cry(vP, N) * .3; o = vec4(c, 1.); }`}));i.frustumCulled=!1,this.group.add(i);let a=[],o=[],s=[];for(let[t,n,r]of[[.55,13,-532],[2.35,9,-545],[3.05,17,-525],[4.05,10,-548]]){let i=[];for(let n=S3.y-3;n<r;n+=4){let r=400;for(let i of[-.04,0,.04]){let a=Math.sin(t+i),o=Math.cos(t+i);r=Math.min(r,60+e.hit.ray(w3.set(S3.x+a*60,n,S3.z+o*60),new B(a,0,o),260))}i.push({r,y:n})}for(let e=0;e<3;e++)for(let e=1;e<i.length-1;e++)i[e].r=(i[e-1].r+i[e].r*2+i[e+1].r)/4;for(let e=i.length-2;e>=0;e--)i[e].r=Math.min(i[e].r,i[e+1].r+.4);for(let e=0;e<6;e++)i[i.length-1-e].r+=.9*(6-e)**1.6;let c=Math.sin(t),l=Math.cos(t),u=a.length/3;i.forEach((e,d)=>{for(let f=0;f<=8;f++){let p=(f/8-.5)*2,m=n*(1.25-.45*(d/i.length)),h=e.r-2.2+2*p*p;if(a.push(S3.x+c*h+l*p*m,e.y,S3.z+l*h-c*p*m),o.push(p,(e.y-S3.y)/(r-S3.y),t,m),d&&f){let e=u+d*9+f;s.push(e-8-2,e,e-1,e-8-2,e-8-1,e)}}}),this.falls.push({at:new B(S3.x+c*(i[1].r-4),S3.y,S3.z+l*(i[1].r-4)),h:r})}i.material.uniforms.uFall={value:Array.from({length:6},(e,t)=>{let n=this.falls[t];return new lr(n?.at.x??0,0,n?.at.z??0,+!!n)})};let c=new So;c.setAttribute(`position`,new W(new Float32Array(a),3)),c.setAttribute(`aF`,new W(new Float32Array(o),4)),c.setIndex(s);let l=new nc(c,new ul({glslVersion:xt,side:2,uniforms:{...t0},vertexShader:`${Z}
in vec3 position; in vec4 aF; out vec3 vP; out vec4 vF; void main(){ vP = position; vF = aF; gl_Position = uVP * vec4(vP, 1.); }`,fragmentShader:`${Z}${C3}
      in vec3 vP; in vec4 vF; out vec4 o; void main(){ float u = vF.x * vF.w, y = vP.y, t = uTime; float w = texture(tN3, vec3(u * .02 + vF.z, y * .012 + t * .05, .2)).r - .5; u += w * 5.; float a = texture(tN3, vec3(u * .055 + vF.z, y * .0085 + t * .105, .3 + vF.z)).a, b = texture(tN3, vec3(u * .19 + vF.z, y * .024 + t * .26, .7)).a; float edge = 1. - abs(vF.x), k = a * .62 + b * .38; if (edge < .30 * k + .10 * (1. - smoothstep(.0, .08, vF.y))) discard; float heat = smoothstep(.30, .62, k) * smoothstep(.0, .5, edge) * (1.12 - .25 * vF.y) + .18; o = vec4(hot(heat) * (.35 + .8 * heat) + vec3(.02, .012, .01), 1.); }`}));l.frustumCulled=!1,this.group.add(l),e.many(`guardian`,[[.52,34,92],[2.44,32,96],[3.32,36,94],[4.18,31,94]].map(([e,t,n])=>h4(S3.x+Math.sin(e+.32)*n,S3.y-9,S3.z+Math.cos(e+.32)*n,t,e+.32+Math.PI)),{key:`wardens`,grain:30,reach:260,cap:4,up:1.1,solid:!0})}at=1e9;erupt(){this.at=-1}update(e,t,n,r,i){if(this.group.visible=t,t){for(let t of this.falls){r.glow(t.at.x,S3.y+14,t.at.z,90,420,T3,i);for(let r=0;r<16;r++){let i=(e*.7+r*.618)%1,a=r*2.4+Math.floor(e*.7+r*.618)*1.7,o=(3+9*(r*.37%1))*i;w3.set(t.at.x+Math.cos(a)*o,S3.y+(26*i-30*i*i)*(.5+r*.71%1),t.at.z+Math.sin(a)*o),n.put(w3,.22,T3,7*(1-i))}}this.at<0&&(this.at=e);{let t=e-this.at;if(t<13)for(let e=0;e<7;e++){let a=t-e*.55,o=e*2.51+.4,s=62+78*(e*.618%1),c=S3.x+Math.sin(o)*s,l=S3.z+Math.cos(o)*s,u=Math.min(1,Math.max(0,a))*Math.min(1,Math.max(0,(9-a)/3));if(!(u<=0)){r.glow(c,S3.y+22,l,100,900*u,T3,i);for(let e=0;e<110;e++){let t=(a*.55+e*.618)%1,r=e*2.4,i=(3+24*(e*.37%1))*t,o=(70+50*(e*.71%1))*u;w3.set(c+Math.cos(r)*i,S3.y+o*(3.4*t-3.9*t*t),l+Math.sin(r)*i),w3.y>S3.y&&(n.put(w3,(1-.55*t)*(.45+1.1*(e*.53%1)**2),T3,9*(1-t*.75)*u),e%9==0&&n.put(w3,11,T3,.4*u))}}}}for(let t=0;t<130;t++){let r=t*.61803%1,i=(e*(.035+.03*r)+t*.7548)%1,a=t*2.39996+.4*Math.sin(e*.3+t),o=36+140*Math.sqrt((t+.5)/130);w3.set(S3.x+Math.sin(a)*o+6*Math.sin(e*.5+t*3),S3.y+1+115*i,S3.z+Math.cos(a)*o+6*Math.cos(e*.43+t*5)),n.put(w3,.14+.12*r,T3,5*Math.sin(3.14*i)*(.6+.4*Math.sin(e*7+t*9)))}}}},e6=new B,t6=class{hit;at=[];to=[];heart=[];constructor(e,t,n=()=>[]){this.hit=e;let r=e=>(this.at.push(e.clone()),this.to.push([]),this.at.length-1),i=(e,t)=>{if(e===t||this.to[e].some(e=>e.i===t))return;let n=this.at[e].distanceTo(this.at[t]);this.to[e].push({i:t,d:n}),this.to[t].push({i:e,d:n})},a=i1.map(()=>[]);i1.forEach((e,t)=>{let n=new B().fromArray(e.h);this.clear(n,6),this.heart.push(r(n)),a[t].push(this.heart[t])});let o=i1[d1].c;for(let e of a1){let t=-1,s=n(e),c=s.length?e.p.filter(e=>e[0]<s[0][0]-4).concat(s):e.p;for(let n=0;n<c.length;n+=n+3<c.length&&Math.hypot(c[n][0]-o[0],c[n][2]-o[2])>(s.length?200:90)?3:1){let o=new B().fromArray(c[n]);this.clear(o,13);let s=r(o);if(t>=0?i(t,s):a[e.a].push(s),t=s,n+1>=c.length)break}a[e.b].push(t)}i1.forEach((n,i)=>{let o=i===s1?12:8,s=i===s1?[-10,60,150,230]:[-.6,-.2,.25,.6].map(e=>e*n.r);for(let c of s)for(let s of i===s1?[.45,.72]:[.35,.7])for(let l=0;l<o;l++){let u=l/o*Math.PI*2,d=new B(n.c[0]+Math.sin(u)*n.r*s,(i===s1?0:n.c[1])+c,n.c[2]+Math.cos(u)*n.r*s);t(d)||e.near(d,5)<5||!this.known(d,a[i])||(this.clear(d,10),t(d)||a[i].push(r(d)))}});for(let e of a)for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++)this.at[e[t]].distanceTo(this.at[e[n]])<330&&this.see(this.at[e[t]],this.at[e[n]])&&this.wide(this.at[e[t]],this.at[e[n]],4)&&i(e[t],e[n])}known(e,t){for(let n of t)if(this.see(this.at[n],e))return!0;return!1}clear(e,t){let n=e.clone(),r=e.clone(),i=new B,a=this.hit.near(e,t);for(let o=0;o<18;o++){let o=this.hit.near(e,t,i);if(o>a&&(a=o,r.copy(e)),o>=t-.2||i.lengthSq()<1e-9||(e.addScaledVector(i.normalize(),Math.min(1.6,(t-o)*.5)),!this.see(n,e)))break}e.copy(r)}see(e,t){e6.subVectors(t,e);let n=e6.length();return n<.5||this.hit.ray(e,e6.divideScalar(n),n)>=n-2.5}wide(e,t,n){let r=e.distanceTo(t),i=Math.ceil(r/(n*1.5)),a=new B;for(let r=1;r<i;r++)if(this.hit.near(a.copy(e).lerp(t,r/i),n)<n)return!1;return!0}near(e){let t=this.at.map((t,n)=>({i:n,d:t.distanceTo(e)})).sort((e,t)=>e.d-t.d),n=[],r=0;for(let i of t){if(i.d>420||r++>40||n.length>11)break;this.see(e,this.at[i.i])&&n.push(i)}return n.length?n:[t[0]]}open(e){let t=null,n=1e9;for(let r of this.at){let i=r.distanceTo(e);if(i<n&&(i<12||i<90)){let a=this.see(e,r)?i:i+120;a<n&&(n=a,t=r)}}return t}from(e){let t=this.at.length,n=new Float64Array(t).fill(1/0),r=new Int32Array(t).fill(-1),i=new Uint8Array(t);for(let t of this.near(e))n[t.i]=t.d;for(;;){let e=-1;for(let r=0;r<t;r++)!i[r]&&n[r]<(e<0?1/0:n[e])&&(e=r);if(e<0)break;i[e]=1;for(let t of this.to[e])n[e]+t.d<n[t.i]&&(n[t.i]=n[e]+t.d,r[t.i]=e)}return{dist:n,prev:r}}route(e,t){if(e.distanceTo(t)<160&&this.see(e,t))return{p:[e.clone(),t.clone()],d:e.distanceTo(t)};let{dist:n,prev:r}=this.from(e),i=this.near(t),a=i[0];for(let e of i)n[e.i]+e.d<n[a.i]+a.d&&(a=e);let o=[t.clone()];for(let e=a.i;e>=0;e=r[e])o.push(this.at[e].clone());for(o.push(e.clone()),o.reverse();o.length>2&&this.see(o[0],o[2])&&this.wide(o[0],o[2],3);)o.splice(1,1);let s=0;for(let e=1;e<o.length;e++)s+=o[e].distanceTo(o[e-1]);return{p:o,d:s}}},n6=34,r6=9.5,i6=1.46,a6=new B,o6=new B,s6=new B,c6=new B,l6=new H,u6=new yn,d6=new B(0,1,0),f6=new B,p6=new U(.4,1,.5),m6=class{t0;heart;links;box;lid;y=0;open=0;t=99;from=[];to=[];yaw=.35;swing=0;onGrind=()=>{};onLid=()=>{};at=new B;wait=0;constructor(e,t){this.t0=e,this.heart=t;let n=e.coffin;this.at.copy(n),e.dragons.forEach((e,t)=>{this.from.push(e.at.clone()),(t/9<.5?1:-1)*0,Math.atan2(e.dir.x,e.dir.z);let r=a6.copy(e.at).sub(n).setY(0).normalize().clone().applyAxisAngle(d6,-this.yaw),i=1/Math.max(Math.abs(r.x)/.54,Math.abs(r.z)/1.4);this.to.push(new B(r.x*i,.42,r.z*i))});let r=[];for(let e=0;e<306;e++)r.push(new H);this.build(-404,r),this.links=e.many(`link`,r,{key:`nine`,reach:90,grain:4,cap:160,solid:!1,see:520});let i=this.place();this.box=e.one(`coffin`,i,{grain:r6,solid:!1,near:200,up:.4}),this.lid=e.one(`lid`,i,{grain:r6,solid:!1,near:200,up:.2}),this.settle(!1)}place(){return new H().compose(this.at,u6.setFromAxisAngle(d6,this.yaw),f6.set(r6,r6,r6))}build(e,t){this.at.y=e;let n=this.place();for(let e=0;e<9;e++){let r=this.from[e],i=a6.copy(this.to[e]).applyMatrix4(n).clone(),a=r.distanceTo(i),o=a/n6/i6*1.02,s=a*.045,c=r.clone();for(let n=0;n<n6;n++){let a=(n+1)/n6,l=r.clone().lerp(i,a);l.y-=4*s*a*(1-a),o6.copy(l).sub(c).normalize(),s6.crossVectors(d6,o6).normalize(),c6.crossVectors(s6,o6).normalize();let u=t[e*n6+n];n%2?l6.makeBasis(s6,o6,c6):l6.makeBasis(c6,o6,s6.negate()),u.copy(l6).scale(f6.set(Math.min(2.4,o*1.3),o,Math.min(2.4,o*1.3))).setPosition(c.add(l).multiplyScalar(.5)),c=l}}}settle(e){this.t=e?99:-1,this.y=+!!e,this.open=+!!e,this.put()}wake(){this.t=0}put(){let e=-404+52*this.y;this.build(e,this.links.all),this.links.all.forEach((e,t)=>this.links.place(t,e)),this.links.soon();let t=this.place();t.setPosition(this.at.x+Math.sin(this.swing)*.5,e,this.at.z);for(let e of[this.box.mesh,this.box.far])e.matrix.copy(t);l6.compose(a6.set(.6*this.open,.74-.06*this.open,.34*this.open),u6.setFromAxisAngle(c6.set(.05,-.62,-.8).normalize(),.42*this.open),f6.set(1,1,1)),t.multiply(l6);for(let e of[this.lid.mesh,this.lid.far])e.matrix.copy(t);this.heart.y=e+19}shove(e){a6.copy(e).sub(this.at).applyAxisAngle(d6,-this.yaw),a6.y-=5;let t=7.6,n=7.6,r=17.2;if(Math.abs(a6.x)>t||Math.abs(a6.y)>n||Math.abs(a6.z)>r)return;let i=t-Math.abs(a6.x),a=n-Math.abs(a6.y),o=r-Math.abs(a6.z);i<a&&i<o?a6.x=Math.sign(a6.x||1)*t:a<o?a6.y=Math.sign(a6.y||1)*n:a6.z=Math.sign(a6.z||1)*r,a6.y+=5,e.copy(a6.applyAxisAngle(d6,this.yaw)).add(this.at)}update(e,t,n,r,i,a){if(this.t>=0&&this.t<30){let t=this.t;this.t+=e,this.y=J(1.2,10.5,this.t),this.open=J(11.2,14.2,this.t),this.swing=Math.sin(this.t*1.7)*(1-J(10,16,this.t)),this.wait-=e,this.t>1&&this.t<14&&this.wait<0&&(this.wait=1.5,this.onGrind(K(this.t<10.5?.9:.6))),t<11.2&&this.t>=11.2&&this.onLid(),this.put()}if(!n||this.open<.05)return;let o=this.open,s=this.t<30?Math.exp(-Math.max(0,this.t-12)*.35):0;i.glow(this.at.x,this.at.y+11,this.at.z,80,(190+420*s)*o,p6,a);let c=60+Math.floor(160*s);for(let e=0;e<c;e++){let n=e*.61803%1,i=(t*(.07+.05*n+.1*s)+e*.7548)%1,a=e*2.4+t*(.5+n)+i*5,c=(2+22*i*i+2*n)*(1+s);a6.set(this.at.x+Math.cos(a)*c,this.at.y+7+(70+60*s)*i,this.at.z+Math.sin(a)*c),r.put(a6,.14+.16*n,p6,7*o*Math.sin(3.14*Math.min(1,i*1.1)))}r.put(a6.set(this.at.x,this.at.y+8,this.at.z),22,p6,.2*o)}},h6=class{e;bi;bits;on;at;last=-2;bricks;lo;bs;all=!1;constructor(e,t,n,r,i,a){this.e=e,this.bi=t,this.bits=r,this.lo=i,this.bs=a*32,this.bricks=e[8],this.on=new Uint8Array(e[8]).fill(1),this.at=new Int32Array(e[1]*e[2]*e[3]).fill(-1),n.forEach((e,t)=>this.at[e]=t)}brick(e,t,n){let r=this.e,i=Math.floor((e-this.lo[0])/this.bs),a=Math.floor((t-this.lo[1])/this.bs),o=Math.floor((n-this.lo[2])/this.bs);return i<0||a<0||o<0||i>=r[4]||a>=r[5]||o>=r[6]?-1:this.bi[(o*r[5]+a)*r[4]+i]}ball(e,t,n,r){let i=new Set,a=Math.max(1,Math.ceil(2*r/this.bs));for(let o=0;o<=a;o++)for(let s=0;s<=a;s++)for(let c=0;c<=a;c++){let l=this.brick(e+(o/a-.5)*2*r,t+(s/a-.5)*2*r,n+(c/a-.5)*2*r);l>=0&&i.add(l)}return[...i]}look(e){if(this.all)return this.on.fill(1),this.last=-2,!0;let t=this.e,n=Math.floor((e.x-this.lo[0])/t[0]),r=Math.floor((e.y-this.lo[1])/t[0]),i=Math.floor((e.z-this.lo[2])/t[0]),a=n<0||r<0||i<0||n>=t[1]||r>=t[2]||i>=t[3]?-1:this.at[(i*t[2]+r)*t[1]+n];if(a===this.last||a<0&&this.last>=0)return!1;if(this.last=a,a<0)return this.on.fill(1),!0;let o=t[7],s=[a];for(let[e,a,o]of[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){let c=n+e,l=r+a,u=i+o;if(c<0||l<0||u<0||c>=t[1]||l>=t[2]||u>=t[3])continue;let d=this.at[(u*t[2]+l)*t[1]+c];d>=0&&s.push(d)}for(let t of this.more)if(Math.abs(e.x-t.x)<t.r&&Math.abs(e.y-t.y)<t.r&&Math.abs(e.z-t.z)<t.r)for(let e of t.c)s.push(e);for(let e=0;e<this.bricks;e++){let t=0;for(let n of s)t|=this.bits[(e>>5)*o+n]>>>(e&31);this.on[e]=t&1}return!0}more=[];share(e,t,n,r,i){let a=this.e;this.more.push({x:e,y:t,z:n,r,c:i.map(e=>this.at[(Math.floor((e[2]-this.lo[2])/a[0])*a[2]+Math.floor((e[1]-this.lo[1])/a[0]))*a[1]+Math.floor((e[0]-this.lo[0])/a[0])]).filter(e=>e>=0)})}sees(e){for(let t of e)if(this.on[t])return!0;return!1}};function g6(e){let[t,n,r,i]=new Float32Array(e,0,4),[a,o,s,c]=new Int32Array(e,16,4),l=32,u=t=>{let n=new Uint8Array(e,l,t);return l+=t,n},d=u(a),f=u(a),p=u(a),m=u(a),h=u(a),g=[u(a),u(a),u(a),u(a)],_=u(a),v=u(a);l=l+3&-4;let y=new Int32Array(e,l,1)[0],b=new Int32Array(e,l+4,y),x=o*s;l+=4+4*y;let S=new Int32Array(e,l,1)[0],C=new Float32Array(e,l+4,S*8),w=[];l+=4+32*S;let T=new Int32Array(e,l,1)[0],E=new Int16Array(e,l+4,T*2);l+=4+4*T;let D=new Int32Array(e,l,9);l+=36;let O=D[4]*D[5]*D[6],k=new Int32Array(e,l,O);l+=4*O;let A=new Int32Array(e,l,D[7]);l+=4*D[7];let j=new Uint32Array(D[7]*(D[8]+31>>5)),ee=new Uint32Array(e,l,j.length);for(let e=0,t=0;t<j.length;t++)t%D[7]===0&&(e=0),j[t]=e^=ee[t];l+=4*j.length;let te=new h6(D,k,A,j,[n,r,i],t),M=[...new Int32Array(e,l,3)];l+=12;let ne=M[0]*M[1]*M[2],N=()=>{let t=new Uint8Array(e,l,ne);return l+=ne,t},re=N(),ie=new Uint8Array(ne*4),ae=new Uint8Array(ne).fill(255),oe=new Uint8Array(ne);for(let e=0;e<6;e++){let t=0,n=N();for(let r=0;r<ne;r++)re[r]&&(t=t+n[r]&255,e<4?ie[r*4+e]=t:e===4?ae[r]=t:oe[r]=t)}let se={n:M,v:ie,zone:ae,arr:oe};for(let e=0;e<S;e++){let t=e*8;w.push({x:C[t],y:C[t+1],z:C[t+2],zone:C[t+3],arr:C[t+4],s:C[t+5],kind:C[t+6],turn:C[t+7],b:te.brick(C[t],C[t+1],C[t+2])})}let ce=new Int32Array(a),le=new Float32Array(a*3),ue=new Uint8Array(a*4),de=new Uint8Array(a*4);for(let e=0,t=0;e<a;e++)t=t+v[e]&255,de[e*4]=t,de[e*4+1]=_[e];for(let e=0,c=0,l=0;e<a;e++){c+=d[e]===255?b[l++]:d[e],ce[e]=c;let a=c%o,u=(c/o|0)%s,f=c/x|0;le[e*3]=n+(a+p[e]/63)*t,le[e*3+1]=r+(u+m[e]/63)*t,le[e*3+2]=i+(f+h[e]/63)*t}for(let e=0;e<4;e++)for(let t=0,n=0;t<a;t++)n=n+g[e][t]&255,ue[t*4+e]=n;let fe=0;for(let e=0;e<a;e++)fe+=(f[e]&1)+(f[e]>>1&1)+(f[e]>>2&1);let pe=new Uint32Array(fe*4),me=0,he=e=>{let t=0;return n=>{let r=n-e;for(;ce[t]<r;)t++;return ce[t]===r?t:-1}},ge=he(o),_e=he(x),ve=he(o+x),ye=he(1),be=he(1+x),xe=he(1+o);for(let e=0;e<a;e++){let t=f[e],n=ce[e];if(!(t&7))continue;let r=ge(n),i=_e(n),a=ye(n),o=(t,n,r,i)=>{t<0||n<0||r<0||(i?(pe[me++]=e,pe[me++]=n,pe[me++]=r,pe[me++]=t):(pe[me++]=e,pe[me++]=t,pe[me++]=r,pe[me++]=n))};t&1&&o(r,i,ve(n),!!(t&8)),t&2&&o(i,a,be(n),!!(t&16)),t&4&&o(a,r,xe(n),!!(t&32))}let Se=new Float32Array(a*3);for(let e=0;e<me;e+=4){let t=pe[e]*3,n=pe[e+1]*3,r=pe[e+2]*3,i=pe[e+3]*3,a=le[r]-le[t],o=le[r+1]-le[t+1],s=le[r+2]-le[t+2],c=le[i]-le[n],l=le[i+1]-le[n+1],u=le[i+2]-le[n+2],d=o*u-s*l,f=s*c-a*u,p=a*l-o*c;for(let e of[t,n,r,i])Se[e]+=d,Se[e+1]+=f,Se[e+2]+=p}let Ce=new Int8Array(a*4);for(let e=0;e<a;e++){let t=Se[e*3],n=Se[e*3+1],r=Se[e*3+2],i=127/(Math.hypot(t,n,r)||1);Ce[e*4]=t*i,Ce[e*4+1]=n*i,Ce[e*4+2]=r*i}return{pos:le,nor:Ce,light:ue,when:de,quads:pe.subarray(0,me),n:a,embers:w,wet:E,lo:[n,r,i],cell:t,sight:te,air:se}}var _6=`${Z}
#define BAKED
${i0}${r0}
in vec3 vP, vN; in vec3 vL, vF; in vec4 vS; out vec4 o; uniform sampler2D tRock, tRock2, tSnow; uniform sampler3D tN3;
vec3 det(sampler2D t, vec2 uv){ vec3 c = texture(t, uv).rgb; return vec3(c.r, c.gb * 2. - 1.); }
vec3 three(sampler2D t, vec3 p, vec3 w, out vec3 b){ vec3 q, s = vec3(0.); b = vec3(0.); if (w.x > 0.) { q = det(t, p.zy) * w.x; s += q.x; b += vec3(0., q.z, q.y); } if (w.y > 0.) { q = det(t, p.xz) * w.y; s += q.x; b += vec3(q.y, 0., q.z); } if (w.z > 0.) { q = det(t, p.xy) * w.z; s += q.x; b += vec3(q.y, q.z, 0.); } return s; }
void main(){ vec3 G = normalize(vN), V = uCam - vP; float D = length(V); V /= D; vec3 w = pow(abs(G), vec3(4.)); w = max(w / (w.x + w.y + w.z) - .03, 0.); w /= w.x + w.y + w.z; vec3 L = vL * vL;
  vec3 b1, b2, b3; float r0 = three(tRock, vP / 83., w, b3).x, r1 = three(tRock, vP / 21. + .37, w, b1).x, r2 = .5; float close = 1. - smoothstep(30., 140., D); b2 = vec3(0.); if (close > 0.) r2 = three(tRock2, vP / 4.7, w, b2).x; float mid = 1. - smoothstep(160., 520., D);
  float r = r0 * .42 + r1 * .26 + mix(.5, r2, close) * .34; vec3 N = normalize(G + b3 * .75 + b1 * .85 * mid + b2 * .62 * close);
  // Black stone from the fire, brown where water has run over it, pale where it broke
  vec3 alb = mix(vec3(.030, .032, .036), vec3(.165, .158, .150), smoothstep(.22, .84, r)); float stain = smoothstep(.52, .72, r0 * .6 + r1 * .4 + .10 * sin(vP.y * .19 + r1 * 5.)); alb = mix(alb, alb * vec3(1.22, .98, .74), stain * .7);
  // Snow has come in through the crater for a thousand years: deep under it, a dusting further out
  float lie = smoothstep(.40, .82, G.y * .80 + N.y * .20 + (r0 - .5) * .30), deep = smoothstep(.015, .30, L.y) * step(-120., vP.y), sn = lie * smoothstep(.0, .55, deep * 1.25 - .28 * r - .16 * r2 * close - .10 * (1. - deep)); sn = clamp(sn, 0., .96); alb = mix(alb, vec3(.60, .66, .74), sn * mix(.45, 1., deep)); N = normalize(mix(N, G, sn * .65));
  // Hewn by hand: courses of blocks; ice: blue and clear; basalt: black, with fire in the cracks low down; wet: dark and shining
  if (vS.x > .01) { vec3 bb; float q = tri(G.y > .7 ? 5 : 2, vP / (G.y > .7 ? 9.5 : 11.), G, bb).x; vec3 a2 = mix(vec3(.040, .036, .032), vec3(.205, .182, .155), smoothstep(.12, .85, q * .75 + r1 * .25)); float k = vS.x * (1. - sn); alb = mix(alb, a2, k); N = normalize(mix(N, normalize(G + bb * 1.1 * (.35 + .65 * mid) + b1 * .25 + b2 * .25 * close), k)); }
  float ice = vS.y * smoothstep(.25, .6, vS.y + .5 * (r1 - .5)); if (ice > .01) { alb = mix(alb, mix(vec3(.030, .085, .13), vec3(.50, .66, .78), smoothstep(.40, .85, r1 * .5 + r2 * .5 + .25 * N.y)), ice * .9); N = normalize(mix(N, G, ice * .45)); }
  if (vS.z > .01) alb = mix(alb, vec3(.018, .017, .018) + .05 * r, vS.z * .85);
  float ao = L.x * mix(.45 + .9 * r, 1., sn * .7), wet = (1. - sn) * smoothstep(.35, .75, 1. - r + .2 * stain) * (1. + 1.6 * vS.w) + 2.2 * ice;
  // The slope of the stone against the fires it looks at
  vec3 fd = airlight(vP + G * 9.).xyz; float rel = 1.; { float k = clamp(1. - D / 420., .25, 1.); rel = clamp((dot(N, fd) + .20) / (max(dot(G, fd), 0.) + .20), .12, 2.6); rel = mix(1., rel, k); }
  vec3 c = alb * (uSkyC * (L.y * 3.2 * (.4 + .6 * clamp(N.y * .8 + .4, 0., 1.)) + .19 * ao * (1.15 + .85 * N.y)) + uWarmC * L.z * 1.5 + vF * rel);
  c += cry(vP, N) * (.35 + 2. * alb);
  if (vS.z > .01) { vec3 q = vP + (texture(tN3, vP * .021).rgb - .5) * 9.; float n1 = texture(tN3, q * .0093).a, n2 = texture(tN3, q * .031).a, low = smoothstep(-575., -655., vP.y), cr = smoothstep(.035, .004, abs(n1 - .5)) * smoothstep(.40, .55, n2) + .7 * smoothstep(.030, .004, abs(n2 - .47)) * smoothstep(.50, .62, n1) * low; cr *= .35 + .9 * low; c += vec3(3.2, .55, .06) * vS.z * cr * vF.r * .8 * smoothstep(-560., -640., vP.y); }
  c += vF * wet * pow(1. - max(0., dot(N, V)), 4.) * .35;
  float f; vec3 lit = lampOn(vP, N, V, .06, 40., .2, f); c += alb * lit + lampGlint(vP, N, V, 46., f) * wet * .055; c += alb * near8(vP, N, V, .1, 40., wet * .4);
  c += uSkyC * L.y * wet * pow(max(0., dot(reflect(-V, N), normalize(vec3(-56., 420., -70.) - vP))), 14.) * .5;
  o = vec4(c, 1.); }`;function v6(e,t,n){let r=new Uint32Array(e.length),i=0;for(let a=0;a<e.length;a+=4){let o=0,s=0,c=0;for(let n=0;n<4;n++){let r=e[a+n]*3;o+=t[r],s+=t[r+1],c+=t[r+2]}if(!n(o/4,s/4,c/4))for(let t=0;t<4;t++)r[i++]=e[a+t]}return r.slice(0,i)}var y6=class{cave;group=new _i;mat;list=[];brick=[];constructor(e,t,n=()=>!1){this.cave=e;let{pos:r,nor:i,light:a,n:o}=e,s=v6(e.quads,r,n);this.mat=new ul({glslVersion:xt,uniforms:{...t0,tRock:{value:t.tRock},tRock2:{value:t.tRock2},tSnow:{value:t.tSnow}},vertexShader:`${Z}
${n0}in vec3 position; in vec4 normal, aL, aW; out vec3 vP, vN, vL, vF; out vec4 vS; void main(){ vP = position; vN = normal.xyz; vL = aL.xyz; int z = int(aW.y + .5); float a = aW.x * 3.; vS = uStyle[z]; vF = uFireC[z].rgb * (pow(aL.w, 2.7) * 2.9 * burns(z, a)) * (.93 + .07 * sin(uTime * 7. + a * .31 + position.x * .05) * sin(uTime * 4.3 + position.z * .07)); gl_Position = uVP * vec4(position, 1.); }`,fragmentShader:_6});let c=new W(r,3),l=new W(i,4,!0),u=new W(a,4,!0),d=new W(e.when,4,!1),f=t=>e.sight.brick(r[t*3],r[t*3+1],r[t*3+2]),p=new Map;for(let e=0;e<s.length;e+=4){let t=f(s[e]);p.set(t,(p.get(t)??0)+1)}let m=new Map;for(let[e,t]of p)m.set(e,{ix:new Uint32Array(t*6),o:0,lo:new B(1e9,1e9,1e9),hi:new B(-1e9,-1e9,-1e9)});let h=new B;for(let e=0;e<s.length;e+=4){let t=s[e],n=s[e+1],i=s[e+2],a=s[e+3],o=m.get(f(t)),c=o.ix,l=o.o;(r[t*3]-r[i*3])**2+(r[t*3+1]-r[i*3+1])**2+(r[t*3+2]-r[i*3+2])**2<(r[n*3]-r[a*3])**2+(r[n*3+1]-r[a*3+1])**2+(r[n*3+2]-r[a*3+2])**2?(c[l++]=t,c[l++]=n,c[l++]=i,c[l++]=t,c[l++]=i,c[l++]=a):(c[l++]=n,c[l++]=i,c[l++]=a,c[l++]=n,c[l++]=a,c[l++]=t),o.o=l;for(let e of[t,n,i,a])h.fromArray(r,e*3),o.lo.min(h),o.hi.max(h)}for(let[e,t]of m){let n=new So;n.setAttribute(`position`,c),n.setAttribute(`normal`,l),n.setAttribute(`aL`,u),n.setAttribute(`aW`,d),n.setIndex(new W(t.ix,1)),n.boundingSphere=new fo(t.lo.clone().add(t.hi).multiplyScalar(.5),t.lo.distanceTo(t.hi)/2);let r=new nc(n,this.mat);r.matrixAutoUpdate=!1,r.renderOrder=2,this.list.push(r),this.brick.push(e),this.group.add(r)}}see(e){this.list.forEach((t,n)=>t.visible=this.brick[n]<0||e.on[this.brick[n]]>0)}},b6=new B,x6=new B,S6=new B,C6=new B,w6=new B,T6=new B;function E6(e,t,n,r){let i=2.2,a=new B,o=new Map,s=new Map,c=new Map,l=(e,t,n)=>e+26+(t+26)*53+(n+26)*53*53,u=(e,n)=>n.set(e%53-26,Math.floor(e/53)%53-26,Math.floor(e/53/53)-26).multiplyScalar(i).add(t),d=[],f=e=>{let t=d.push(e)-1;for(;t;){let n=t-1>>1;if(d[n][0]<=e[0])break;d[t]=d[n],t=n}d[t]=e},p=()=>{let e=d[0],t=d.pop();if(d.length){let e=0;for(;;){let n=2*e+1;if(n>=d.length||(n+1<d.length&&d[n+1][0]<d[n][0]&&n++,d[n][0]>=t[0]))break;d[e]=d[n],e=n}d[e]=t}return e},m=l(0,0,0);o.set(m,0),f([t.distanceTo(n),m]);for(let t=0;d.length&&t<4e4;t++){let[,t]=p(),d=t%53-26,h=Math.floor(t/53)%53-26,g=Math.floor(t/53/53)-26;if(u(t,a),a.distanceTo(n)<i*1.1){let e=[n.clone()];for(let n=s.get(t);n!==void 0&&n!==m;n=s.get(n))e.push(u(n,new B));return e.reverse()}let _=o.get(t);for(let p=-1;p<2;p++)for(let m=-1;m<2;m++)for(let v=-1;v<2;v++){if(!(p||m||v)||Math.abs(d+p)>26||Math.abs(h+m)>26||Math.abs(g+v)>26)continue;let y=l(d+p,h+m,g+v),b=c.get(y);if(b===void 0&&(b=e.near(u(y,a),r+2.5),c.set(y,b)),b<r-(_<4?.9:.05))continue;let x=_+i*Math.sqrt(p*p+m*m+v*v)*(1+.3*Math.max(0,b-r-1));x>=(o.get(y)??1e9)||(o.set(y,x),s.set(y,t),f([x+u(y,a).distanceTo(n),y]))}}return null}var eb=class e{p;n;f;leaps;length=0;constructor(e,t,n,r=0){this.p=e,this.n=t,this.f=n,this.leaps=r,this.length=e.length/3-1}static load(t){let n=new Int32Array(t,0,4),r=new Int16Array(t,16),i=[],a=0,o=(e,t)=>{let n=new Float32Array(e*3);for(let e=0;e<n.length;e++)n[e]=r[a++]/t;return n};for(let t=0;t<n[0];t++){let r=n[t+1];i.push(new e(o(r,32),o(r,16384),[o(r,32),o(r,32)]))}return i}static pack(e){let t=e.map(e=>e.p.length/3),n=new ArrayBuffer(16+t.reduce((e,t)=>e+t,0)*24),r=new Int16Array(n,16);new Int32Array(n,0,4).set([e.length,...t]);let i=0;for(let t of e)for(let[e,n]of[[t.p,32],[t.n,16384],[t.f[0],32],[t.f[1],32]])for(let t of e)r[i++]=Math.max(-32767,Math.min(32767,Math.round(t*n)));return n}static make(t,n,r,i=4.3,a=10.6){let o=0,s=new C2(n,24),c=(e,t)=>{let n=r.length,i=Math.min(n-1.001,Math.max(0,e/s.length*(n-1))),a=Math.floor(i);return t.copy(r[a]).lerp(r[a+1],i-a).normalize()},l=Math.floor(s.length/3),u=[],d=[],f=new B,p=new B;for(let e=0;e<=l;e++){c(e*3,S6),s.at(e*3,C6).addScaledVector(S6,26),w6.copy(S6).negate();let n=t.ray(C6,w6,70);u.push(C6.clone().addScaledVector(w6,n<69?n-i:26)),d.push(S6.clone())}for(let e=0;e<18;e++)for(let e=1;e<l;e++){let n=u[e];n.addScaledVector(T6.copy(u[e-1]).add(u[e+1]).multiplyScalar(.5).sub(n),.55);let r=t.near(n,13);r<13?(S6.copy(n).sub(t.c).divideScalar(Math.max(r,.01)),n.addScaledVector(S6,Math.max(-1.1,Math.min(2.2,i-r))*(r<i?.9:.45)),d[e].lerp(S6,.35).normalize()):n.addScaledVector(d[e],-.5)}let m=[],h=[];{let e=[0];for(let t=1;t<=l;t++)e.push(e[t-1]+u[t].distanceTo(u[t-1]));let t=0;for(let n=0;n<e[l];n+=1){for(;t<l-1&&e[t+1]<n;)t++;let r=(n-e[t])/Math.max(1e-6,e[t+1]-e[t]);f.copy(u[t]).lerp(u[t+1],r),p.copy(d[t]).lerp(d[t+1],r),m.push(f.x,f.y,f.z),h.push(p.x,p.y,p.z)}}let g=m.length/3;for(let e=0;e<2;e++)for(let[e,t]of[[m,4],[h,6]]){let n=e.slice();for(let r=0;r<g;r++)for(let i=0;i<3;i++){let a=0,o=0;for(let e=Math.max(0,r-t);e<=Math.min(g-1,r+t);e++)a+=n[e*3+i],o++;e[r*3+i]=a/o}}{let e=i*.8,n=new B().fromArray(m),r=()=>{for(let r=0;r<4;r++){let r=t.near(n,e);if(r>=e-.01)return;S6.copy(n).sub(t.c).divideScalar(Math.max(r,.01)),n.addScaledVector(S6,e-r)}},a=[],s=[];r();let c=0,l=(e,t)=>{a.push(e.x,e.y,e.z),s.push(h[t*3],h[t*3+1],h[t*3+2])};for(let i=0;i<g;i++){f.fromArray(m,i*3);for(let e=0;e<7;e++){T6.copy(f).sub(n);let e=T6.length();if(e<.05)break;x6.copy(n),n.addScaledVector(T6,Math.min(1,.9/e)),r();let i=x6.distanceTo(n);if(i<.04)break;if(t.ray(x6,T6.copy(n).sub(x6).normalize(),i)<i-.01){n.copy(x6);break}}l(n,i);let u=n.distanceTo(f);if((c=u>5&&t.ray(n,T6.copy(f).sub(n).divideScalar(u),u)<u-.1?c+1:0)<6&&u<30)continue;c=0;let d=i,p=null;for(let r of[1,24,60,110]){for(d=Math.max(d,i+r);d<g-1&&(f.fromArray(m,d*3),!(t.near(f,e)>=e-.1));d++);if(f.distanceTo(n)<54&&((p=E6(t,n,f,e))||(p=E6(t,n,f,e*.75))))break}if(!p)o++,n.copy(f),r(),i=d;else{for(let e of p){let r=e.distanceTo(n),o=Math.ceil(r);x6.copy(n);for(let r=1;r<=o;r++)n.copy(x6).lerp(e,r/o),a.push(n.x,n.y,n.z),t.near(n,12)<12?T6.copy(n).sub(t.c).normalize():T6.fromArray(h,i*3),s.push(T6.x,T6.y,T6.z)}i=d}}g=a.length/3;for(let e=0;e<2;e++){let e=s.slice();for(let t=0;t<g;t++)for(let n=0;n<3;n++){let r=0,i=0;for(let a=Math.max(0,t-5);a<=Math.min(g-1,t+5);a++)r+=e[a*3+n],i++;s[t*3+n]=r/i}}for(let n=0;n<6;n++){let n=a.slice();for(let r=2;r<g-2;r++){for(let e=0;e<3;e++)f.setComponent(e,(n[r*3-6+e]+n[r*3-3+e]+n[r*3+e]+n[r*3+3+e]+n[r*3+6+e])/5);t.near(f,e)>e*.72&&f.toArray(a,r*3)}}m.length=h.length=0;let u=[0];for(let e=1;e<g;e++)u.push(u[e-1]+Math.hypot(a[e*3]-a[e*3-3],a[e*3+1]-a[e*3-2],a[e*3+2]-a[e*3-1]));let d=0;for(let e=0;e<u[g-1];e+=1){for(;d<g-2&&u[d+1]<e;)d++;let t=(e-u[d])/Math.max(1e-6,u[d+1]-u[d]);for(let e=0;e<3;e++)m.push(a[d*3+e]+(a[d*3+3+e]-a[d*3+e])*t),h.push(s[d*3+e]+(s[d*3+3+e]-s[d*3+e])*t)}g=m.length/3}let _=new e(new Float32Array(m),new Float32Array(h),[new Float32Array(g*3),new Float32Array(g*3)],o);for(let e=0;e<g;e++){_.at(e,f),_.up(e,p),_.dir(e,b6),x6.crossVectors(p,b6).normalize();for(let n of[0,1]){let r=n?1:-1;w6.copy(x6).multiplyScalar(r);let o=t.ray(f,w6,a);if(o<a-.01)C6.copy(f).addScaledVector(w6,o);else{C6.copy(f).addScaledVector(w6,a).addScaledVector(p,4),T6.copy(p).negate();let e=t.ray(C6,T6,17);e<16.9?C6.addScaledVector(T6,e):(T6.copy(f).addScaledVector(p,-i*1.6).sub(C6).normalize(),(e=t.ray(C6,T6,14))<13.9?C6.addScaledVector(T6,e):C6.addScaledVector(p,-4-i*.9).addScaledVector(w6,-1.5))}C6.toArray(_.f[n],e*3)}}return _}mix(e,t,n){let r=this.length,i=Math.min(r-.001,Math.max(0,t)),a=Math.floor(i)*3,o=i-Math.floor(i);return n.set(e[a]+(e[a+3]-e[a])*o,e[a+1]+(e[a+4]-e[a+1])*o,e[a+2]+(e[a+5]-e[a+2])*o)}dir(e,t){return this.mix(this.p,Math.max(0,Math.min(this.length-4,e-2)),T6),this.mix(this.p,Math.min(this.length,Math.max(4,e+2)),t).sub(T6).normalize()}at(e,t){this.mix(this.p,e,t);let n=e<0?e:e>this.length?e-this.length:0;if(n){let r=t.x,i=t.y,a=t.z;this.dir(e<0?0:this.length,t),t.multiplyScalar(n),t.x+=r,t.y+=i,t.z+=a}return t}up(e,t){return this.mix(this.n,e,t).normalize()}foot(e,t,n){this.mix(this.f[t],e,n);let r=e<0?e:e>this.length?e-this.length:0;return r&&(this.dir(e<0?0:this.length,b6),n.addScaledVector(b6,r)),n}},tb=class{mesh;open=new Set;lo;rings={value:Array.from({length:6},()=>new lr(0,0,9,0))};next=0;constructor(e,t,n){this.lo=n.lo;let r=[],i=[],a=new Map,o=(e,t)=>{let i=e+t*4096,o=a.get(i);return o===void 0&&(o=r.length/3,a.set(i,o),r.push(n.lo[0]+e*12,-72,n.lo[2]+t*12)),o},s=n.wet;for(let e=0;e<s.length;e+=2){let t=s[e],n=s[e+1];this.open.add(t+n*4096);let r=o(t,n),a=o(t+1,n),c=o(t+1,n+1),l=o(t,n+1);i.push(r,l,c,r,c,a)}let c=new So().setAttribute(`position`,new W(new Float32Array(r),3));c.setIndex(i),this.mesh=new nc(c,new ul({glslVersion:xt,transparent:!0,side:2,depthTest:!1,depthWrite:!1,blending:0,uniforms:{...t0,tBack:t,uRing:this.rings},vertexShader:`${Z}
in vec3 position; out vec3 vP; void main(){ vP = position; gl_Position = uVP * vec4(position, 1.); }`,fragmentShader:`${Z}
      in vec3 vP; out vec4 o; uniform sampler2D tBack, tDepth; uniform sampler3D tN3; uniform vec3 uSkyC, uWarmC; uniform vec4 uPt[8], uRing[6]; uniform vec3 uPtC[8];
      float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
      // Along the mirrored line of sight until something stands in the way that the eye has in the picture
      vec4 mirror(vec3 p, vec3 r){ float j = ign(gl_FragCoord.xy + fract(uTime) * 61.), t = 1.2 + j * 1.5, last = 0.; vec2 lq = vec2(-1.); vec4 a = uVP * vec4(p, 1.), d = uVP * vec4(r, 0.);
        for (int i = 0; i < 26; i++) { vec4 c = a + d * t; if (c.w < .3) break; vec2 q = c.xy / c.w * .5 + .5; if (q.x < 0. || q.x > 1. || q.y > 1. || q.y < 0.) { if (q.y < 0.) break; vec2 u = clamp(q, .004, .996) - (step(.5, q) * 2. - 1.) * vec2(.03, .04) * vec2(fract(j * 7.3), fract(j * 13.7)); return vec4(textureLod(tBack, u, 0.).rgb, .7); } float z = textureLod(tDepth, q, 0.).r; vec4 e = uInvVP * vec4(vec3(q, z) * 2. - 1., 1.); float w = (uVP * vec4(e.xyz / e.w, 1.)).w; if (z < 1. && w < c.w - .02 && w > c.w - 5. - t * .22) { float lo = last, hi = t; for (int k = 0; k < 4; k++) { float m = (lo + hi) * .5; vec4 f = a + d * m; vec2 u = f.xy / f.w * .5 + .5; vec4 g = uInvVP * vec4(vec3(u, textureLod(tDepth, u, 0.).r) * 2. - 1., 1.); if ((uVP * vec4(g.xyz / g.w, 1.)).w < f.w) { hi = m; q = u; } else lo = m; } float edge = .7 + .3 * smoothstep(0., .06, q.x) * smoothstep(1., .94, q.x) * smoothstep(1., .93, q.y); return vec4(textureLod(tBack, q, 0.).rgb, edge); } last = t; t *= 1.24; t += .6; lq = q; } return lq.x < 0. ? vec4(0.) : vec4(textureLod(tBack, lq, 0.).rgb, .6); }
      void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec3 V = uCam - vP; float D = length(V); V /= D; vec4 q = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); float under = distance(q.xyz / q.w, uCam) - D; if (V.y < 0. || under < -.02) discard;
        vec2 p = vP.xz; vec3 a = texture(tN3, vec3(p * .031 + uTime * vec2(.006, .004), uTime * .021)).rgb, b = texture(tN3, vec3(p * .117 - uTime * vec2(.011, .017), uTime * .043 + .5)).rgb; vec2 s = ((a.xy - .5) * .9 + (b.yz - .5) * .6); s *= smoothstep(520., 40., D);
        for (int i = 0; i < 6; i++) { if (uRing[i].w <= 0.) continue; vec2 e = p - uRing[i].xy; float l = length(e), x = l - uRing[i].z * 9.; s += e / max(l, .3) * sin(x * 2.4) * exp(-x * x * .10) * uRing[i].w * 3. / (1. + uRing[i].z * 1.3); }
        vec3 N = normalize(vec3(s.x * .10, 1., s.y * .10)); vec2 off = s * vec2(.020, .055) * min(1., 14. / D + .22); vec2 w = clamp(uv + off, .002, .998); float dz = textureLod(tDepth, w, 0.).r; vec4 e = uInvVP * vec4(vec3(w, dz) * 2. - 1., 1.); vec3 far = vec3(uSkyC * (.006 + .014 * (1. - exp(-D * .004))));
        vec3 r = textureLod(tBack, w, 0.).rgb; if (dz >= 1. || distance(e.xyz / e.w, uCam) < D) r = far; vec3 Rn = reflect(-V, normalize(vec3(s.x * .055, 1., s.y * .055))); Rn.y = max(Rn.y, .01); vec4 m = mirror(vP, normalize(Rn)); if (dz >= 1.) r = mix(r, m.rgb, m.a); else r = max(r, m.rgb * m.a);
        float nv = max(.02, dot(N, V)), f = .05 + .95 * pow(1. - nv, 4.);
        vec3 c = r * mix(.42, .95, f) + vec3(.0006, .0016, .0019) * (1. + 2. * uSkyC.b); vec3 l = uLamp - vP; float d2 = dot(l, l); vec3 H = normalize(normalize(l) + V); c += uLampC / (d2 + 26.) * (pow(max(0., dot(N, H)), 900.) * .5 + pow(max(0., dot(N, H)), 60.) * .010) * smoothstep(uLampR * uLampR, 0., d2);
        for (int i = 0; i < 8; i++) { vec3 e = uPt[i].xyz - vP; float g = dot(e, e); H = normalize(normalize(e) + V); c += uPtC[i] / (g + 6.) * pow(max(0., dot(N, H)), 260.) * .5; }
        c = mix(hazeCol(-V), c, exp(-air(uCam, -V, D))); o = vec4(c, 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,e.add(this.mesh)}at(e,t){return this.open.has(Math.floor((e-this.lo[0])/12)+Math.floor((t-this.lo[2])/12)*4096)}touch(e,t,n){let r=this.rings.value[this.next++%6];r.x=e,r.y=t,r.z=0,r.w=n}update(e){for(let t of this.rings.value)t.w>0&&(t.z+=e,t.w-=e*.35)}},nb=i1.length,rb=new B,ib=class{lit=Array(nb).fill(!1);x=new Float32Array(o1).fill(-99);y=new Float32Array(o1).fill(9999);far=new Float32Array(o1);mouth;long;col=E1.map(e=>new U(...e.c));by=[];on;all;onFire=()=>{};onThrough=()=>{};way=-1;along=0;room=0;constructor(e){for(let t=0;t<e.n;t++){let n=e.when[t*4+1],r=e.when[t*4]*3;r>this.far[n]&&(this.far[n]=r)}this.all=e.embers,this.on=new Uint8Array(e.embers.length);for(let t=0;t<e.sight.bricks;t++)this.by.push([]);e.embers.forEach((e,t)=>{e.i=t,e.b>=0&&this.by[e.b].push(e)}),this.long=a1.map(e=>e.p.slice(1).reduce((t,n,r)=>t+Math.hypot(n[0]-e.p[r][0],n[1]-e.p[r][1],n[2]-e.p[r][2]),0)),this.mouth=a1.map(e=>[this.arr(e.a,e.p[0]),this.arr(e.b,e.p[e.p.length-1])])}arr(e,t){let n=i1[e].h;return Math.min(this.far[e]-12,Math.hypot(t[0]-n[0],t[1]-n[1],t[2]-n[2]))}reset(){this.lit.fill(!1),this.x.fill(-99),this.y.fill(9999),this.on.fill(0),this.push()}light(e){this.lit[e]||(this.lit[e]=!0,this.x[e]=0)}settle(e,t){e.forEach((e,t)=>{e&&(this.lit[t]=!0,this.x[t]=9e3)}),t.forEach((e,t)=>{e&&(this.x[nb+t]=9e3)}),a1.forEach((t,n)=>{this.x[nb+n]>8e3||(e[t.a]&&(this.x[nb+n]=70),e[t.b]&&(this.y[nb+n]=this.long[n]-70))}),this.all.forEach((e,t)=>this.on[t]=+(this.burns(e.zone,e.arr)>.5)),this.push()}open(e){return this.x[nb+e]>8e3}get rooms(){return this.lit.filter(Boolean).length}burns(e,t){let n=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},r=e0.uZone.value[e];return Math.max(r.z,n(t-2,t+16,this.x[e]),n(this.y[e]-2,this.y[e]+16,t))*r.w}find(e){let t=1,n=-1,r=0;a1.forEach((i,a)=>{let o=i.p,s=0;for(let i=0;i<o.length;i++){let c=o[i];i&&(s+=Math.hypot(c[0]-o[i-1][0],c[1]-o[i-1][1],c[2]-o[i-1][2]));let l=Math.hypot(e.x-c[0],e.y-c[1],e.z-c[2])/(c[3]*1.15+5);l<t&&(t=l,n=a,r=s)}}),this.way=n,this.along=r;let i=-1,a=1e9;i1.forEach((t,n)=>{let r=Math.hypot(e.x-t.c[0],e.y-t.c[1],e.z-t.c[2])/t.r;r<a&&(a=r,i=n)}),this.room=i}update(e,t,n){let r=this.x,i=this.y;for(let t=0;t<nb;t++)this.lit[t]&&r[t]<8e3&&(r[t]+=e*(t===s1?95+r[t]*.25:t===v1||t===m1?60+r[t]*.2:48+r[t]*.25),r[t]>this.far[t]+40&&(r[t]=9e3));a1.forEach((a,o)=>{let s=nb+o,c=this.long[o];if(!(r[s]>8e3)){if(this.lit[a.a]&&r[a.a]>this.mouth[o][0]&&r[s]<70&&(r[s]=Math.max(r[s],0)+e*42),this.lit[a.b]&&r[a.b]>this.mouth[o][1]&&i[s]>c-70&&(i[s]=Math.min(i[s],c)-e*42),t&&this.way===o){let t=e*(n*1.15+26),a=this.along,o=34+n*.55;a-r[s]<i[s]-a?r[s]<a+o&&(r[s]=Math.max(r[s],a-26)+t):i[s]>a-o&&(i[s]=Math.min(i[s],a+26)-t)}(r[s]>=i[s]-4||r[s]>c+18||i[s]<-18)&&(r[s]=9e3,i[s]=9999,this.onThrough(o))}}),this.push()}push(){for(let e=0;e<o1;e++){let t=e0.uZone.value[e];t.x=this.x[e],t.y=this.y[e]}}each(e,t,n,r){for(let i=0;i<t.length;i++)if(t[i])for(let t of this.by[i]){let i=rb.set(t.x,t.y,t.z).distanceTo(e);if(i>n)continue;let a=this.burns(t.zone,t.arr),o=t.i;a>.5&&!this.on[o]&&(this.on[o]=1,i<150&&this.onFire(t)),a>.02&&r(t,a,i)}}},ab=48,ob=new U(.35,.8,.95),sb=class{mesh;k={value:0};uP={value:Array.from({length:ab},()=>new lr)};uL={value:1};length=0;way;p=new B;constructor(e,t,n,r=74){let i=0,a=[0];for(let e=1;e<n.length;e++)a.push(i+=n[e].distanceTo(n[e-1]));this.length=i;for(let e=0;e<ab;e++){let t=e/47*i,r=1;for(;r<n.length-1&&a[r]<t;)r++;let o=(t-a[r-1])/(a[r]-a[r-1]),s=n[r-1].clone().lerp(n[r],o);this.uP.value[e].set(s.x,s.y,s.z,t)}this.uL.value=i;let o=new hu;o.setAttribute(`position`,t.geo.getAttribute(`position`)),o.setAttribute(`normal`,t.geo.getAttribute(`normal`)),o.setIndex(t.geo.getIndex());let s=new Float32Array(r*6*4);for(let e=0;e<r;e++)for(let t=0;t<6;t++){let n=(e*6+t)*.61803%1,i=(e*6+t)*4;s[i]=(e+(e%12==0?.35:0))/r,s[i+1]=(t-2.5)*3.6+(n-.5)*.7,s[i+2]=n,s[i+3]=3.3+.35*(n*7%1)}o.setAttribute(`iA`,new oc(s,4)),o.instanceCount=r*6,this.mesh=new nc(o,new ul({glslVersion:xt,transparent:!0,depthWrite:!1,depthTest:!1,blending:2,uniforms:{...X,uP:this.uP,uL:this.uL,uK:this.k,uSize:{value:t.size}},vertexShader:`${Z}
in vec3 position, normal; in vec4 iA; uniform vec4 uP[${ab}]; uniform float uL, uK, uSize; out vec3 vN, vP; out vec4 vG; out float vD; void main(){ float s = mod(iA.x * uL + uTime * 7.5, uL), f = s / uL * 47., i = floor(min(f, 46.)); vec4 a = uP[int(i)], b = uP[int(i) + 1]; vec3 c = mix(a.xyz, b.xyz, f - i), d = normalize(b.xyz - a.xyz); d = normalize(vec3(d.x, 0., d.z)); vec3 r = vec3(-d.z, 0., d.x); float w = uTime * 5.2 + iA.z * 1.2; vec3 p = position * uSize; float leg = step(p.y, .85); p.z += leg * sin(w + (p.x > 0. ? 0. : 3.14)) * .26 * (1. - p.y / .85); p.y += .035 * abs(sin(w)); p.x += .03 * sin(w) * p.y; p *= iA.w; vP = c + r * (iA.y + p.x) + d * p.z + vec3(0., p.y, 0.); vN = r * normal.x + d * normal.z + vec3(0., normal.y, 0.); vG = vec4(smoothstep(0., 45., s) * smoothstep(uL, uL - 26., s) * uK, p.y, iA.z, s); vec4 q = uVP * vec4(vP, 1.); vD = q.w; gl_Position = q; if (vG.x < .004 || vD > 420.) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:`${Z}
in vec3 vN, vP; in vec4 vG; in float vD; out vec4 o; uniform sampler2D tDepth; uniform sampler3D tN3; void main(){ vec2 uv = gl_FragCoord.xy / uRes; vec4 q = uInvVP * vec4(vec3(uv, textureLod(tDepth, uv, 0.).r) * 2. - 1., 1.); float w = (uVP * vec4(q.xyz / q.w, 1.)).w; if (w < vD - .15) discard; vec3 V = normalize(uCam - vP); float rim = pow(1. - abs(dot(normalize(vN), V)), 1.8), n = texture(tN3, vP * vec3(.05, .035, .05) + vec3(0., -uTime * .06, 0.)).a, foot = smoothstep(.2, 3.4, vG.y) * (.75 + .5 * n); vec3 c = mix(vec3(.06, .26, .34), vec3(.42, .86, .84), rim) * (rim * 1.05 + .10) * (.35 + 1.1 * smoothstep(.3, .7, n)) * foot; c += vec3(1., .55, .2) * .22 * smoothstep(120., 10., uL_(vG.w)) * rim; o = vec4(c * vG.x * exp(-vD * .0042) * smoothstep(1.5, 7., vD), 1.); }`.replace(`uL_(vG.w)`,`(uL - vG.w)`).replace(`uniform sampler3D tN3;`,`uniform sampler3D tN3; uniform float uL;`)})),this.way=new C2(n,6),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.mesh.visible=!1,e.add(this.mesh)}mist(e,t,n){let r=this.length;for(let i=0;i<46;i++){let a=(r/46*i+e*7.5)%r,o=i*.618%1,s=this.way.at(a,this.p),c=this.k.value*J(0,60,a)*J(0,40,r-a);s.distanceToSquared(n)>67600||(s.x+=Math.sin(i*5.3+e*.2)*9,s.y+=1+o*3,t.put(s,10+8*o,ob,.055*c*J(6,40,s.distanceTo(n))))}}},cb=new B,lb=new B,ub=new B,db=new B,fb=new B,pb=new B(0,1,0),mb=new U(1,.86,.62),hb=44,gb=class{fire;hearts;all=[];onWing=()=>{};sees=()=>!0;look=0;clear2=!0;near=0;constructor(e,t){this.fire=e,this.hearts=t}clear(){this.all.length=0}fly(e,t){if(!(e instanceof C2)){if(e.length<2)return;e=new C2(e,10)}this.all.push({path:e,s:0,v:t.v??55,c:t.c,size:(t.size??1)*1.55,wait:t.wait??0,guide:!!t.guide,hist:new Float32Array(132),n:0,k:0,t:Math.random()*9,out:!1,step:0,m:0})}get guide(){return this.all.find(e=>e.guide&&!e.out)??null}dismiss(){for(let e of this.all)e.guide&&(e.out=!0)}update(e,t,n){for(let r=this.all.length-1;r>=0;r--){let i=this.all[r];if((i.wait-=e)>0)continue;i.n||this.onWing(i.path.at(0,cb)),i.t+=e;let a=i.v;if(i.guide){let n=i.path.at(i.s,cb).distanceTo(t),r=this.near=i.path.nearest(t,Math.max(0,i.s-170),200),o=i.s-r;this.look-=e,this.look<0&&(this.look=.2,this.clear2=this.sees(t,cb)),a=o>74?_b(i.v,5,J(74,105,o)):o<36?i.v*1.9:this.clear2?i.v*1.15:4,n>330&&(i.out=!0)}if(i.guide&&i.s>i.path.length-6&&(a=0),i.s+=a*e,i.s>i.path.length&&(i.out=!0),i.k=Y(i.k,+!i.out,i.out?2.2:4,e),i.out&&i.k<.02){this.all.splice(r,1);continue}let o=i.guide?1-J(8,40,a):0;i.path.at(i.s,cb),i.path.at(i.s+2.5,lb).sub(cb).normalize(),ub.crossVectors(lb,pb).normalize(),db.crossVectors(ub,lb);let s=i.t*2.1,c=1.6+5.5*o;cb.addScaledVector(ub,Math.sin(s)*c).addScaledVector(db,Math.cos(s*.8)*c*.55+1),o>.2&&(lb.addScaledVector(ub,Math.cos(s)*o*1.5).normalize(),ub.crossVectors(lb,pb).normalize(),db.crossVectors(ub,lb)),i.step-=e,(i.step<=0||!i.n)&&(i.step=.022,i.m++,i.hist.copyWithin(3,0,129),i.n=Math.min(hb,i.n+1)),i.hist[0]=cb.x,i.hist[1]=cb.y,i.hist[2]=cb.z,i.out||this.hearts.call(cb,13),cb.distanceToSquared(n)>49e4||this.shape(i,cb,n)}}shape(e,t,n){let r=this.fire,i=e.size,a=e.k,o=Math.sin(e.t*11),s=K(t.distanceTo(n)/160,1,2.2);r.put(t,.55*i*s,mb,9*a),r.put(t,3.2*i*s,e.c,.75*a),r.put(t,9*i,e.c,.1*a),this.hearts.glow(t.x,t.y,t.z,60,130*a*i,e.c,n),r.put(fb.copy(t).addScaledVector(lb,+i),.32*i*s,mb,8*a);for(let n of[-1,1])for(let c=1;c<=9;c++){let l=c/9,u=(.35+o*1.15)*l*l*2-.25*l;fb.copy(t).addScaledVector(ub,n*l*3.6*i*(1-.18*Math.abs(o))).addScaledVector(db,u*i).addScaledVector(lb,(.5*Math.sin(l*3.1)-1.9*l*l)*i),r.put(fb,(.46-.26*l)*i*s,c<5?mb:e.c,(7-3*l)*a),c%3==0&&r.put(fb,1.5*i,e.c,.4*a)}let c=e.hist;for(let t=2;t<e.n;t++){let n=t/hb,o=t*3,l=(.25+1.7*n)*i,u=((e.m-t)%997+997)%997,d=Math.sin(u*7.3)*l,f=Math.cos(u*5.1)*l;fb.set(c[o]+d,c[o+1]+f-2.4*n*n,c[o+2]+Math.sin(u*3.7)*l),r.put(fb,(.14+.3*(u*.618%1))*(1-.5*n)*i*s,t<9?mb:e.c,7*(1-n)**1.3*a),t%5==0&&r.put(fb,1.7*i*(1-n*.5),e.c,.28*(1-n)*a)}}},_b=(e,t,n)=>e+(t-e)*n,vb=(e,t,n)=>new B(e,t,n),yb=new U(1,.56,.22),bb=new U(.38,1,.62),xb=new U(.45,.78,1),Sb=Math.PI*2;function Cb(e,t){let n=e.spirits,r=e.things,i=e.hearts.great[t].at;if(e.zones.col[t],t===s1)for(let e of[-1,1]){let t=[i.clone(),vb(e*14,112,-26),vb(e*11,78,26),vb(e*11,52,74)];for(let n=105;n<640;n+=26)t.push(vb(e*9.5,Math.max(r.floor(e*9.5,n,40),-72)+6.5,n));n.fly(t,{v:62,c:yb,wait:.5});let a=[i.clone()];for(let t=0;t<=26;t++){let n=e*(.2+t*.42),r=t<18?1:1-(t-18)/11;a.push(vb(Math.sin(n)*92*r,122+t*5.5,-92+Math.cos(n)*74*r))}n.fly(a,{v:80,c:yb,wait:.9,size:1.25})}if(t===c1)for(let[e,t,a]of[[8.8,6,.3],[40,9,.8],[74,9,1.2],[140,10,1.7]])for(let o of[-1,1]){let s=[i.clone(),vb(o*e*.6,i.y+6,1058)];for(let n=1036;n>738;n-=24)s.push(vb(o*e,r.floor(o*e,n,-20)+t,n));n.fly(s,{v:52,c:yb,wait:a})}if(t===l1&&e.hoard.burst(),t===u1&&e.crystals.sing(i),t===d1&&(e.beats=4),t===f1)for(let e=0;e<5;e++)for(let t of[-1,1]){let r=[i.clone()];for(let n=5;t>0?n<=9.6:n>=-.4;n+=t*.25){let t=e*1.25664-n*.7,i=(52-3*n)*(n>8.4?Math.max(.15,1-(n-8.4)):1)+2;r.push(vb(640+Math.cos(t)*i,-375+62*n+34,-470-Math.sin(t)*i))}n.fly(r,{v:48,c:e%2?yb:bb,wait:.4+e*.22,size:1.2})}if(t===p1){let e=0;for(let t of r.chains){if(e>=13||t.length<26||t[0].y<-560)continue;e++;let r=t.filter((e,t)=>t%3==1).map(e=>e.clone().setY(e.y-1));r[0].distanceTo(i)>r[r.length-1].distanceTo(i)&&r.reverse(),n.fly(r,{v:34,c:yb,wait:.4+r[0].distanceTo(i)/95})}}if(t===m1&&e.lava.erupt(),t===h1){e.nine.wake();for(let e of[-1,1]){let t=[i.clone()];for(let n=0;n<=24;n++){let r=e*(.3+n/24*Sb*.52);t.push(vb(-770+Math.sin(r)*88,-416+n*.6,-430+Math.cos(r)*88))}n.fly(t,{v:60,c:bb,wait:.5})}}if(t===g1){e.glow.wake.value.set(i.x,i.y,i.z,0),e.hearts.call(i,55);for(let e=0;e<14;e++){let t=e/14*Sb,r=Math.sin(t),a=Math.cos(t),o=[i.clone()];for(let e=1;e<=7;e++){let t=e/7;o.push(vb(i.x+r*(30+85*Math.sin(t*2.4)),-66+172*t*t,i.z+a*(30+85*Math.sin(t*2.4))))}n.fly(o,{v:50+e%3*9,c:e%2?bb:xb,wait:.5+e%5*.35})}}if(t===_1&&r.rings.forEach((e,t)=>{if(e.length<6)return;let r=t*5%e.length,a=Math.ceil(e.length/2);for(let o of[-1,1]){let s=[i.clone()];for(let t=0;t<=a;t++){let n=e[(r+o*t+e.length*4)%e.length];s.push(vb(n.x+(-570-n.x)*.06,n.y+3.5,n.z+(700-n.z)*.06))}n.fly(s,{v:58,c:yb,wait:.4+Math.abs(t-3)*.35})}}),t===v1)for(let e of[-1,1]){let t=[i.clone()];for(let n=-752;n>y1.z+30;n-=22){let i=(n+752)/(y1.z+40+752);t.push(vb(16*(1-i)+e*(26+6*i),r.floor(16*(1-i)+e*(26+6*i),n,-640)+9,n))}t.push(vb(e*20,y1.y+60,y1.z+24)),n.fly(t,{v:46,c:yb,wait:.5})}}var wb=class{c;reach;lit;ring;a=[];p=new B;near=[];t=0;constructor(e,t,n,r){this.c=e,this.reach=t,this.lit=n,this.ring=r}update(e,t,n){let r=this.c;if(this.t-=e,this.t<0){this.t=.25,this.near=[];for(let e=0;e<r.size;e++){let n=r.pos(e,this.p).distanceTo(t);n<45&&this.near.push([e,n])}}for(let[e]of this.near)if(r.pos(e,this.p).distanceTo(t)<this.reach&&n>4){let t=Math.min(1,.3+n/45),r=this.a.find(t=>t.i===e);r?(r.k<t*.5&&this.ring?.(this.p,t),r.k=Math.max(r.k,t)):(this.a.push({i:e,k:t}),this.ring?.(this.p,t))}if(this.a.length){for(let t=this.a.length-1;t>=0;t--){let n=this.a[t];n.k*=Math.exp(-.75*e);let i=this.lit?Math.min(1,r.get(n.i)):1;n.k<.02?(r.set(n.i,i),this.a.splice(t,1)):(!this.lit||i>.99)&&r.set(n.i,1+n.k)}r.soon()}}},Tb=[[210,-40,-60,1,.6,0],[170,20,-76,1,.6,0],[120,70,-88,.7,1,0],[88,112,-92,.6,1,0],[58,150,-92,.3,1,0],[30,162,-92,0,1,0],[-10,162,-92,0,1,0],[-48,158,-88,0,1,0],[-74,124,-74,-.7,1,0],[-100,84,-40,-.6,1,.3],[-140,30,0,-.8,1,.3],[-190,-30,10,-1,.7,0],[-215,-52,-60,-.6,1,0],[-170,-66,-190,0,1,0],[-80,-90,-285,0,1,-.3],[-20,-170,-330,0,.6,-1],[10,-280,-350,0,.2,-1],[24,-420,-372,0,.1,-1]],Eb=new B(57.3,132.7,-63.3),e8={[s1]:[.0045,.0085,.015,.0016],[c1]:[.0075,.0052,.004,.0016],[l1]:[.013,.0072,.0024,.0013],[u1]:[.003,.0085,.017,.0015],[d1]:[.003,.008,.012,.0014],[f1]:[.005,.0072,.0068,.0017],[p1]:[.0055,.006,.0125,.002],[m1]:[.023,.0062,.002,.0022],[h1]:[.004,.0085,.006,.0018],[g1]:[.0022,.0125,.0095,.0018],[_1]:[.009,.006,.004,.0016],[v1]:[.0085,.0056,.005,.0022]},t8=new U(1,.62,.26),Q=new B,n8=new B,r8=new B,i8=new yn,a8=new yn,o8=new wr(0,0,0,`YXZ`),s8=`ytg-3`,c8=i1.length,l8=[`things.bin`,`more.bin`,`palace.bin`,`cave.bin`,`child.bin`,`stuff.webp`,`rock.webp`,`rock2.webp`,`snow2.webp`,`feather.webp`,`falcon.bin`,`track.bin`],u8=class{r;pipe;rock;bird;air;drift;palace;giant;hit;things;fire;glow;nav;zones;hearts;child=new ay;water;flock;hoard;lamps;crystals;lava;nine;spirits;march;swings=[];beats=0;lavaB=[];nineB=[];hoardB=[];phase=`wait`;t=0;T=0;done=!1;name=!1;flown=0;idle=0;gateK=0;gateOn=!1;gateT=0;sheet;river;roam=40;roamV=34;perchQ=new yn;launch=9;lampK=1;flare=0;rumble=0;again=!1;quiet=0;own=0;cried=9;crySpeed=150;skim=0;hz=new U(.0045,.0085,.015);thick=.0016;win=Array(9).fill(0);saveIn=0;constructor(e,t){this.r=e,this.pipe=t}async load(e){let[t,n,r,i,a,o,s,l,u,d,f,p]=await Promise.all([e.bytes(`things.bin`),e.bytes(`more.bin`),e.bytes(`palace.bin`),e.bytes(`cave.bin`),e.bytes(`child.bin`),e.layers(`stuff.webp`),e.tex(`rock.webp`,{repeat:!0}),e.tex(`rock2.webp`,{repeat:!0}),e.tex(`snow2.webp`,{repeat:!0}),e.tex(`feather.webp`),e.bytes(`falcon.bin`),e.bytes(`track.bin`)]);this.tex={rock:s,rock2:l,snow2:u};let m=()=>new Promise(e=>setTimeout(e,0)),h=this.pipe.scene,g=this.pipe.over;await n1(this.r),e0.tStuff.value=o,await m();let _=g6(i);{let e=_.air,t=new pr(e.v,e.n[0],e.n[1],e.n[2]);t.format=E,t.minFilter=t.magFilter=c,t.unpackAlignment=1,t.needsUpdate=!0,e0.tAir.value=t,e0.uAirN.value.set(e.n[0],e.n[1],e.n[2],16),e0.uAirLo.value.fromArray(_.lo)}this.water=new tb(g,this.pipe.back.tBack,_);let v=(e,t,n)=>t<-77&&t>-145&&this.water.at(e,n)||ay.mouth(e,t,n);this.rock=new y6(_,{tRock:s,tRock2:l,tSnow:u},v),h.add(this.rock.group),await m(),this.palace=new vy(r),h.add(this.palace.group),await this.child.load(a),h.add(this.child.ice.group),this.bird=new E0(f,d),this.bird.lampC.value=new U,h.add(this.bird.root),await m(),this.hit=new p3,this.hit.quads(_.pos,v6(_.quads,_.pos,v));for(let e of this.palace.put){let t=this.palace.parts.get(e[0]+`_far`);this.hit.add(t.pos,t.index,uy(e))}this.child.solid(this.hit),this.hit.done(),this.child.join(this.hit),this.hit.done(),await m(),this.things=new g4(t,n,this.hit,_),this.things.stand(this.child.at(-1.5,8.5,-186)),this.hoard=new w4(this.things,this.hit),this.things.group.add(this.hoard.group),this.things.hearts[l1]=new B(600,19,735),this.things.big[l1]=3,this.hoardB=_.sight.ball(600,-20,735,150),this.hoard.onCoins=e=>this.snd?.coins(e),this.crystals=new dv(this.things),this.crystals.onChime=(e,t)=>this.snd?.chime(e,t),this.lava=new E3(this.things),this.things.group.add(this.lava.group),this.lavaB=_.sight.ball(S3.x,S3.y+20,S3.z,165),this.nineB=_.sight.ball(-770,-370,-430,60),this.nine=new m6(this.things,this.things.hearts[h1]),this.nine.onGrind=e=>this.snd?.grind(e),this.nine.onLid=()=>this.snd?.door(),this.hit.done(),h.add(this.things.group),await m(),Eb.copy(this.things.corner),this.giant=new x2(this.things.parts),h.add(this.giant.group),this.air=new pv(g),this.drift=new ev(g),this.fire=new oy(g,4200),this.zones=new ib(_),this.hearts=new n3(this.fire,this.zones,_.sight),i1.forEach((e,t)=>this.hearts.heart(t,this.things.hearts[t]??new B().fromArray(e.h),this.things.big[t]??1)),this.lamps=new x3(this.things,this.hearts,this.water),this.nav=new t6(this.hit,e=>e.y<-64&&e.y>-200&&this.water.at(e.x,e.z),e=>e.a===s1&&e.b===d1?ay.way():[]),await m(),this.spirits=new gb(this.fire,this.hearts),this.spirits.sees=(e,t)=>{let n=e.distanceTo(t);return this.hit.ray(e,n8.copy(t).sub(e).divideScalar(n||1),n)>=n-1.5},this.spirits.onWing=e=>this.snd?.wing(e),this.swings=[new wb(this.things.crowds.bell,15,!1,(e,t)=>this.snd?.bell(e,t)),new wb(this.lamps.lanterns,11,!0)];{let e=this.things,t=[];for(let n=-396;n>=-1016;n-=10){let r=J(-720,-800,n),i=(n>-640?34*Math.sin((n+300)/150):-25.5)*(1-r),a=0;for(let[t,r]of[[-7,-5],[0,-5],[7,-5],[-7,5],[0,5],[7,5]])a+=e.floor(i+t,Math.max(-975,n+r),-640)/6;t.push(new B(i,a+.6,n))}this.march=new sb(g,e.parts.get(`soldier1_mid`)??e.parts.get(`soldier1`),t)}this.iceB=_.sight.ball(760,8,-48,22),_.sight.share(757,5,-48,75,[[757,5,-90],[757,5,-6],[764,4,-100],[764,4,4],[785,0,-170],[838,10,130]]),this.flock=new wy(this.things.group,this.things.parts.get(`fly`),this.things.parts.get(`fly_far`)??this.things.parts.get(`fly`)),this.stars(g),[this.over,this.ringWay,this.riftWay]=p.byteLength>99?eb.load(p):this.ways(),this.sheet=new nc(new Ec(82,102),new ul({glslVersion:xt,side:2,uniforms:{...X,uK:this.sheetK},vertexShader:`${Z}
in vec3 position; out vec3 vP; void main(){ vP = position + vec3(${y1.x}., ${y1.y+51}., ${y1.z-5}.); gl_Position = uVP * vec4(vP, 1.); }`,fragmentShader:`${Z}
in vec3 vP; out vec4 o; uniform sampler3D tN3; uniform float uK; void main(){ vec3 d = normalize(vP - uCam), s = normalize(vec3(.05, .075, -1.)); float e = d.y, c = max(0., dot(d, s)); vec3 col = mix(vec3(4.6, 2.3, .85), vec3(1.0, 1.05, 1.35), smoothstep(-.02, .42, e)); float n = texture(tN3, vec3(d.xy * vec2(1.5, 4.5), uTime * .006)).a; col = mix(col, vec3(6., 3.0, 1.3), smoothstep(.45, .75, n) * smoothstep(.0, .12, e) * .7);
        if (e < .015) { float t = 1. / (.03 - e); vec2 q = d.xz * t; float m = texture(tN3, vec3(q * .16 + vec2(0., -uTime * .01), .3)).a * .65 + texture(tN3, vec3(q * .47, uTime * .01)).a * .35; vec3 sea = mix(vec3(.75, .50, .55), vec3(5.4, 2.9, 1.35), smoothstep(.34, .66, m)); col = mix(col, sea, smoothstep(.015, -.05, e)); }
        col += vec3(7.5, 4.2, 1.7) * pow(c, 18.) + vec3(60., 40., 20.) * smoothstep(.9988, .9996, c); o = vec4(col * uK, 1.); }`})),this.sheet.frustumCulled=!1,this.sheet.visible=!1,h.add(this.sheet),this.river=this.stream(new B(0,60,160)),this.hearts.onLight=e=>this.light(e),this.hearts.onLamp=(e,t,n)=>{this.snd?.lamp(n,t),this.idle=0,this.lamps.on(e,t),this.saveIn||=2},this.hearts.onRow=()=>{this.snd?.row(),this.flare=Math.max(this.flare,.6)},this.zones.onFire=e=>this.snd?.catch(e),this.zones.onThrough=()=>{this.saveIn||=1}}tex;sheetK={value:0};snd;stars(e){let t=this.glow=new S2,n=new B,r=new B,i=77,a=()=>(i=i*16807%0x7fffffff)/0x7fffffff,o=(e,t,i,o)=>{for(let s=0;s<e;s++){r.copy(t());let e=a()*6.283,s=q(i,1,a()),c=Math.sqrt(1-s*s);n.set(Math.cos(e)*c,s,Math.sin(e)*c);let l=this.hit.ray(r,n,700);l<690&&l>6&&o(r.addScaledVector(n,l-.5))}};o(4600,()=>Q.set(-850+(a()-.5)*190,12+a()*30,150+(a()-.5)*150),-.35,e=>{a()<.018?t.add(e,2,5,.5,.2):t.add(e,.42+.75*a()**3,.4+1*a(),6.5,3.2+2.6*a())}),o(900,()=>Q.set((a()-.5)*300,120+a()*120,30+(a()-.5)*300),-.1,e=>{e.y>90&&t.add(e,.5+.9*a()**4,.9,2.6,4.2)}),o(620,()=>Q.set(34*Math.sin(-3.2),-150-a()*440,-380-a()*540),-.6,e=>t.add(e,.35+.6*a()**3,.7,2,4));for(let[e,n]of a1.entries())if(n.kind===0)for(let r=0;r<140;r++)o(1,()=>{let e=n.p[Math.floor(a()*n.p.length)];return Q.set(e[0],e[1],e[2])},-.3,n=>t.add(n,.3+.5*a()**3,.4+e%3*.5,3.6,2.8));t.done(e)}ways(){let e=(e,t)=>{let n=[],r=[],i=[],a=[];for(let n=0;n<e;n++){let[e,r]=t(n);a.push([e,r]),i.push(Math.min(560,this.hit.ray(e,r,600)))}for(let t=0;t<3;t++)for(let t=1;t<e-1;t++)i[t]=Math.min(i[t],(i[t-1]+i[t+1])/2+6);for(let t=0;t<e;t++)n.push(a[t][0].clone().addScaledVector(a[t][1],i[t]-5)),r.push(a[t][1].clone().negate());return eb.make(this.hit,n,r)};return[eb.make(this.hit,Tb.map(e=>new B(e[0],e[1],e[2])),Tb.map(e=>new B(e[3],e[4],e[5]))),e(34,e=>{let t=2.6-e*.165;return[new B(0,166+66*Math.sin(e*.42),30),new B(Math.sin(t),0,Math.cos(t))]}),e(18,e=>{let t=-330-e*37;return[new B(34*Math.sin((t+300)/150),-150-e*25,t),new B(e<9?1:Math.cos((e-8)*.35),0,0).normalize()]})]}over;ringWay;riftWay;look(){this.pipe.clouds=!1,this.pipe.shadows=!0,X.uSunC.value.setRGB(0,0,0),X.uUp.value.setRGB(.007,.0115,.018),X.uSide.value.setRGB(0,0,0),X.uLow.value.setRGB(.0048,.0066,.01),X.uTerm.value=-9999,X.uSun.value.set(-.1,.98,-.12).normalize(),X.uGlow.value.setRGB(0,0,0),X.uAir.value.set(.0016,-72,190,0),X.uExpo.value=1.15,X.uLampR.value=170,this.lampLight(720),this.drift.wind.set(.25,-.5,.2),this.drift.amount.value=.16,this.drift.size.value=1;let e=this.pipe.fx;e.uTeal.value=0,e.uBlur.value=0,e.uWhite.value=0,e.uShake.value.set(0,0)}lampLight(e){X.uLampC.value.setRGB(1,.66,.38).multiplyScalar(e),this.bird.lampC.value.setRGB(1,.6,.29).multiplyScalar(16)}show(e){e&&(this.fire.thin.value=.0011);for(let t of[this.rock.group,this.palace.group,this.things.group,this.child.ice.group,this.giant.group])t.visible=e;for(let t of[this.air.mesh,this.water.mesh,this.fire.mesh,this.glow.mesh])t.visible=e;this.sheet.visible=e&&this.gateK>0}windows(e){let t=this.zones.rooms,n=0;for(let r=0;r<9;r++){let i=this.zones.lit[s1]&&r<Math.ceil(t*9/c8)?1:0;this.win[r]=e<0?i:i?Math.min(1,this.win[r]+e*.4):0,dy.uLit.value[r]=this.win[r],n+=this.win[r]}e0.uWarmC.value.setRGB(1,.5,.19).multiplyScalar(n/9),this.air.uni.uPal.value=.05}get enough(){return this.zones.rooms>=9&&this.zones.lit[v1]}get gateOpen(){return this.gateOn}get saved(){try{let e=JSON.parse(localStorage.getItem(s8)??`null`);return e&&e.r>0?e:null}catch{return null}}ward=1;crumbs=[Eb.clone()];back(e){let t=this.crumbs;for(let n=t.length-1;n>=0;n--)if(t[n].distanceTo(e)>1.5&&this.nav.see(e,t[n]))return t[n];return t[t.length-1]}save(){try{let e=0,t=0;this.zones.lit.forEach((t,n)=>e|=t?1<<n:0),a1.forEach((e,n)=>t|=this.zones.open(n)?1<<n:0),localStorage.setItem(s8,JSON.stringify({r:e,w:t,s:this.hearts.state}))}catch{}}forget(){try{localStorage.removeItem(s8)}catch{}}begin(e){this.phase=`wait`,this.t=this.T=0,this.done=this.name=!1,this.flown=0,this.zones.reset(),this.hearts.reset(),this.idle=0,this.spirits.clear(),this.guideIn=0,this.beats=0,this.glow.wake.value.w=-999,this.gate(0,!1),this.gateT=0,this.look(),this.show(!0),this.roam=70,this.sights=null,this.seen=0,this.launch=9,this.own=0,this.flare=0,this.lampK=1,this.again=!1,this.pipe.heavy=1,this.cried=9,e0.uCryC.value.setRGB(0,0,0),this.giant.set(this.over),this.giant.show(!1);let t=this.saved;t&&(this.again=!0,this.zones.settle(i1.map((e,n)=>!!(t.r&1<<n)),a1.map((e,n)=>!!(t.w&1<<n))),this.zones.lit.forEach((e,t)=>e&&this.hearts.settle(t)),this.hearts.state=t.s??``,this.enough&&(this.gate(1,!0),this.gateT=99,this.river=this.stream(Eb),this.riverT=99)),this.lamps.sync(),this.nine.settle(this.zones.lit[h1]),this.windows(-1),e.open=e=>this.back(e),this.crumbs=[Eb.clone()],e.pos.copy(Eb),e.vel.set(0,0,0),e.speed=0,e.roll=0,e.yaw=e.eyeYaw=2.75,e.pitch=e.eyePitch=0,e.guide.k=0,this.stage(0,e,null)}start(e){this.phase=`open`,this.t=0,this.snd=e}perch(e,t,n){let r=e.bird,i=Math.sin(t*1.9);r.root.position.copy(Eb).add(Q.set(0,.32,0)),o8.set(.92+.012*i,e.yaw,.02*Math.sin(t*.7)),r.root.quaternion.setFromEuler(o8),this.perchQ.copy(r.root.quaternion),r.fold=1,r.foldL=r.foldR=0,r.power=0,r.load=0,r.flutter=0,r.fan=.1,r.tailPitch=-.1,r.tailRoll=0,r.raise=.1,r.hang=-.92,r8.copy(n).sub(r.root.position);let a=Math.atan2(-r8.x,-r8.z),o=Math.atan2(r8.y,Math.hypot(r8.x,r8.z)),s=K(Math.atan2(Math.sin(a-e.yaw),Math.cos(a-e.yaw)),-1.5,1.5);r.headYaw=Y(r.headYaw,s*.8,4,1/60),r.headPitch=Y(r.headPitch,-.62+K(o,-.6,1)*.8,4,1/60),r.headRoll=Y(r.headRoll,s*.25,3,1/60),r.pose(),e.pos.copy(r.root.position)}stage(e,t,n){let r=this.giant;r.s=40+56*e,r.show(e>0&&!this.again&&r.s-r.length<r.track.length);let i=n8.set(Eb.x-60,Eb.y+4,Eb.z+22),a=this.again?0:J(2.3,4.2,e)*(1-J(9.8,12.2,e));r.on?r.track.at(r.s-26,r8).lerp(i,1-a):r8.copy(i);let o=r8.clone();if(this.perch(t,e,o),n){let r=t.bird.root.position,i=J(9.2,15.5,e);n.position.set(r.x+q(3.2,7.2,i),r.y+q(1.35,5.5,i),r.z+q(.9,6,i)),n.up.set(0,1,0),Q.set(r.x-30,r.y-3.2-5*i,r.z-5+10*i),Q.sub(n.position).normalize(),o.sub(n.position).normalize(),Q.lerp(o,a*.8).normalize().add(n.position),n.lookAt(Q),n.fov=q(54,62,a),n.rotateZ(-.05*a)}}opening(e,t,n,r,i){let a=this.t,o=this.pipe.fx,s=this.again;n.take(),o.uFade.value=1-J(.2,s?1.4:2.4,a),this.stage(a,t,r),a<=e*1.5&&i.hollow();let c=s?0:J(1,4,a)*(1-J(8,12,a));this.rumble=c,i.giant(c,K((t.pos.x-this.giant.head.x)/120,-1,1)),this.shake(c*.9),this.drift.amount.value=.16+.6*c,this.drift.wind.set(.3,-.5-3.4*c,.3),this.lampLight(190*(.55+.45*J(0,3,a))*this.flick()),s&&a<e*1.5&&(this.name=!0);let l=s?.6:9.4;!this.name&&a>l&&(this.name=!0,i.music(!0)),this.name&&a>l+5.4&&(this.name=!1);let u=s?1.6:10.6,d=Math.abs(n.fwd)+Math.abs(n.side)+Math.abs(n.rise)>.25||n.fast;(a>u&&d||a>u+4.2)&&(this.phase=`free`,this.t=0,this.launch=0,this.guideIn=2.5,t.yaw=t.eyeYaw=2.75,t.pitch=0,t.eyePitch=-.3,t.speed=13,t.view(t.vel).multiplyScalar(13),t.bird.raise=.1,t.pos.copy(Eb).add(Q.set(-.8,1.5,0)),t.cam.dist=5.6,t.cam.up=1.35,t.cam.fov=62,this.camFrom.copy(r.position).sub(t.pos),this.camQ.copy(r.quaternion),this.first=!0,i.flap(1))}camFrom=new B;camQ=new yn;first=!1;flick(){return .95+.05*Math.sin(this.T*11)*Math.sin(this.T*7.3)}shake(e){let t=.003*e;this.pipe.fx.uShake.value.set(t*Math.sin(this.T*41)*Math.sin(this.T*13),t*Math.sin(this.T*37+1)*Math.sin(this.T*9.1+2))}jolt=0;light(e){this.idle=0,this.spirits.dismiss(),this.flare=1.4,this.jolt=1,this.snd?.great(this.zones.rooms),this.ring(e.at,e.c,2.6,85),this.saveIn=.2,this.quake=1,this.event(e.i),this.enough&&!this.gateOn&&(this.gateIn=4.5)}event(e){Cb(this,e),this.guideIn=5.5}quake=0;gateIn=0;ring(e,t,n,r){e0.uCry.value.set(e.x,e.y,e.z,0),this.cryC.copy(t).multiplyScalar(n),this.cried=0,this.crySpeed=r}cryC=new U;cry(e,t){this.cried<.55&&this.crySpeed>100||(t.cry(),(this.cried>1.2||this.crySpeed>100)&&this.ring(e.pos,d8.setRGB(.55,.85,1.15),1,150),this.hearts.call(e.pos,42),e.pos.y<-150&&e.pos.z<-330&&(this.wakeAt=0))}gate(e,t){this.gateK=e,this.gateOn=t,this.things.open(e),this.hit.off=t&&e>.5?this.things.gateHit:[-1,-1],this.sheet.visible=e>0,this.sheetK.value=J(0,.25,e)}update(e,t,n,r,i){this.t+=e,this.T+=e,this.snd=i;let a=this.pipe.fx;if(this.windows(e),i.ear(r.position,t.eyeYaw),this.phase===`wait`){a.uFade.value=1,this.stage(0,t,r),this.lampLight(120),this.after(e,t,r);return}if(this.phase===`open`){this.opening(e,t,n,r,i),this.hearts.update(e,null,0),this.zones.update(e,null,0),this.after(e,t,r);return}let o=t.pos;if(this.flown+=e,this.launch+=e,a.uFade.value=0,this.phase===`free`&&this.t>4&&(this.name=!1),this.zones.find(o),(this.ward-=e)<0&&(this.ward=.5,this.phase===`free`)){let e=0;for(let[t,n,r]of[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]])this.hit.ray(o,Q.set(t,n,r),2500)>2499&&e++;let n=this.crumbs;e>2?t.rescue(n[n.length-1]):!e&&this.hit.near(o,3)>=3&&n[n.length-1].distanceTo(o)>3&&(n.push(o.clone()),n.length>12&&n.shift())}let s=o.y<0&&o.y>-110&&this.water.at(o.x,o.z);if(t.low=s?-70.4:Math.hypot(o.x-S3.x,o.z-S3.z)<S3.r&&o.y<S3.y+60?S3.y+5:-9999,t.high=Math.hypot(o.x-fv.x,o.z-fv.z)<70?430:460,t.guide.k=0,s){let n=o.y- -72;if(this.skim-=e,n<5.5&&this.skim<0){this.skim=.13;let e=t.view(Q);this.water.touch(o.x+e.x*2,o.z+e.z*2,K((5.5-n)/4)*K(t.speed/22,.15,1)),n<3&&t.speed>14&&i.splash(K(t.speed/50))}}if(this.water.update(e),(Math.abs(n.fwd)+Math.abs(n.side)+Math.abs(n.rise)>.2||n.fast||n.used.look>.35)&&(this.own+=e),this.own<.12&&this.launch>.8&&this.zones.room===s1){this.sights??=this.tour(o);let e=this.sights,n=e.nearest(o,this.seen,40);this.seen=n,n>e.length-30&&(this.seen=this.loopAt),e.at(this.seen+17,Q).sub(o);let r=Q.length();t.guide.yaw=Math.atan2(-Q.x,-Q.z),t.guide.pitch=K(Math.asin(Q.y/Math.max(.001,r)),-.8,.7),t.guide.k=.92*J(.8,2.2,this.launch)}if(this.gateOn&&this.gateK>.6){let e=Math.hypot(o.x-y1.x,o.z-y1.z);e<95&&o.y<-560&&(t.guide.yaw=Math.atan2(o.x-y1.x,o.z-(y1.z-30)),t.guide.pitch=K((y1.y+48-o.y)/90,-.4,.4),t.guide.k=.7*J(95,40,e)),this.phase===`free`&&o.z<y1.z+14&&Math.abs(o.x)<42&&o.y<y1.y+106&&(this.phase=`white`,this.t=0,i.white())}if(this.phase===`white`&&(a.uWhite.value=J(0,1.1,this.t),t.guide.k=1,t.guide.yaw=0,t.guide.pitch=.05,this.t>1.5)){this.done=!0;return}n.hit.cry&&this.phase===`free`&&this.cry(t,i),t.fly(e,n.take(),n.fwd,n.side,n.rise,n.fast,this.hit),this.shove(t);let c=K((n.fast?.8:0)+Math.max(0,t.pitch-.05)*1.6+t.hover+ +(this.launch<1.1));if(t.animate(e,c,0),this.launch<.9){let e=J(0,.9,this.launch);t.bird.root.quaternion.copy(a8.copy(this.perchQ).slerp(i8.copy(t.bird.root.quaternion),e)),t.bird.pose()}if(t.follow(r,e,this.hit,this.first),this.first=!1,this.launch<2.2){let e=1-J(0,2.2,this.launch);Q.copy(o).add(this.camFrom),r.position.lerp(Q,e),r.quaternion.slerp(this.camQ,e)}s&&r.position.y<-71.1&&(r.position.y=-71.1);let l=this.hit.near(o,18),u=q(170,720*(1+.05*this.zones.rooms),J(2,18,l));this.lampK=Y(this.lampK,u,2.2,e),this.flare=Y(this.flare,0,1.1,e),this.lampLight(this.lampK*this.flick()*(1+1.2*this.flare)),t.bird.glow=1+1.5*this.flare,this.hearts.update(e,this.phase===`free`?o:null,t.speed),this.zones.update(e,o,t.speed),this.doors(e,i,t),this.lead(e,t),this.beast(e,t,r,i),this.wings(e,t,r,i);for(let n of this.swings)n.update(e,o,t.speed);this.beats>0&&(this.beatIn-=e)<0&&(this.beatIn=1.5,this.beats--,this.child.pulse=1,i.heart(.9),this.ring(this.hearts.great[d1].at,this.zones.col[d1],2.2,34)),i.under(t.speed,o,this.child.near),this.child.near>.3&&(this.quiet-=e,this.quiet<0&&(this.quiet=1.9,this.child.pulse=1,i.heart(.55*this.child.near))),this.saveIn>0&&(this.saveIn-=e)<=0&&this.save(),this.after(e,t,r)}sights=null;seen=0;loopAt=0;tour(e){let t=[e.clone(),this.hearts.great[s1].at,Q.set(0,122,20).clone(),new B(120,95,150),new B(0,40,235),new B(-165,70,120),new B(-150,120,-40),new B(0,150,60),new B(120,95,150)],n=[],r=0;t.forEach((e,i)=>{if(!i||this.zones.lit[s1]&&i===1)return;let a=this.nav.route(t[i-1],e).p;n.push(...n.length?a.slice(1):a),i===3&&(r=n.length-1)});let i=new C2(n,9);return this.seen=0,this.loopAt=i.nearest(n[r],0,i.length*.6),i}doors(e,t,n){this.gateOn&&this.course(e,n.pos),this.gateIn>0&&(this.gateIn-=e)<=0&&(this.gateIn=0,this.gateOn=!0,this.gateT=0,this.river=this.stream(n.pos),this.riverT=-1.5,this.riverIn=6,t.horn(),t.gate(),t.awake(),this.quake=2.4),this.gateOn&&this.gateK<1&&(this.gateT+=e,this.gate(J(.5,9,this.gateT),!0))}shove(e){this.zones.room===h1&&this.nine.shove(e.pos);let t=this.giant;if(!t.on)return;let n=Math.ceil(t.length/14);for(let r=0;r<=n;r++){t.track.at(t.s-r/n*t.length,Q);let i=Q.distanceTo(e.pos),a=9.5;i<a&&i>.01&&e.pos.addScaledVector(n8.copy(e.pos).sub(Q).divideScalar(i),(a-i)*.5)}}guideIn=0;inAt=new B;wasWay=-1;next(e){let{dist:t}=this.nav.from(e),n=-1,r=1/0,i=[];for(let a of this.hearts.great)if(!a.lit){if(t[this.nav.heart[a.i]]+(a.i===v1?3e3:0)>r)continue;let o=this.nav.route(e,a.at),s=o.d;this.zones.way<0&&o.p.some((e,t)=>t<14&&e.distanceTo(this.inAt)<45)&&(s+=420),a.i===v1&&(s+=3e3),s<r&&(r=s,n=a.i,i=o.p)}return n<0?null:{i:n,p:i}}lead(e,t){let n=this.zones.way;if(n<0&&this.wasWay>=0&&this.inAt.copy(t.pos),this.wasWay=n,this.gateOn){this.spirits.guide&&this.spirits.dismiss();return}if(this.spirits.guide){this.idle=0;return}this.idle+=e;let r=this.guideIn>0&&(this.guideIn-=e)<=0,i=this.idle>38;if(!r&&!i)return;this.idle=0;let a=this.next(t.pos);if(!a)return;let o=this.hearts.great,s=o.find(e=>e.lit&&e.t<12);t.view(r8);let c=Math.min(26,this.hit.ray(t.pos,r8,30)-3),l=s&&s.at.distanceTo(t.pos)<90&&r?s.at.clone().setY(s.at.y+6):t.pos.clone().addScaledVector(r8,Math.max(3,c)),u=this.nav.route(l,o[a.i].at).p;this.spirits.fly(u,{v:34,c:t8,size:1.5,guide:!0})}beatIn=0;sparks=[];beast(e,t,n,r){let i=this.giant,a=n.position;if(i.on){let t=this.phase===`free`&&i.track===this.over?56:this.roamV;i.s+=t*e;let n=9999;for(let e=0;e<6;e++)n=Math.min(n,i.track.at(i.s-e/5*i.length,Q).distanceTo(a));this.rumble=Y(this.rumble,J(230,30,n)*.9,3,e),i.s-i.length>i.track.length&&(i.show(!1),this.roam=65+55*Math.random())}else if(this.rumble=Y(this.rumble,0,1,e),this.roam-=e,this.roam<0){let e=this.zones.room===s1&&this.zones.way<0,t=this.zones.room===p1;if(!e&&!t)this.roam=6;else{let t=e?this.ringWay:this.riftWay;i.set(t,-4),this.roamV=e?38:30,Q.copy(t.at(20,n8)).sub(a).length()<150?this.roam=5:i.show(!0)}}this.quake=Y(this.quake,0,.9,e),this.jolt=Y(this.jolt,0,3,e),r.giant(this.rumble,K((i.head.x-a.x)/160,-1,1)),this.shake(this.rumble*.8+this.quake*.9+this.jolt*1.6+t.bump*2.2),t.bump=Y(t.bump,0,5,e)}wings(e,t,n,r){if(t.pos.z<-330&&t.pos.y<-150&&this.flock.mode===`away`&&(this.wakeAt-=e,this.wakeAt<0)){this.wakeAt=.4;let e=this.things.roosts.map(e=>Q.setFromMatrixPosition(e).clone()).filter(e=>e.distanceToSquared(t.pos)<2304);e.length>1&&this.flock.wake(e)&&r.birds()}this.flock.update(e,t.pos,n.position)}wakeAt=0;after(e,t,n){let r=n.position,i=X.uAir.value,a=X.uHaze.value;(this.zones.way<0||this.phase!==`free`)&&this.zones.find(r);let o=this.zones.way,s=e8[this.zones.room],c=o<0?s:[0,1,2,3].map(e=>(e8[a1[o].a][e]+e8[a1[o].b][e])/2),l=this.zones.lit[this.zones.room]?1.7:1,u=1-Math.exp(-1.6*e);if(this.hz.r+=(c[0]*l-this.hz.r)*u,this.hz.g+=(c[1]*l-this.hz.g)*u,this.hz.b+=(c[2]-this.hz.b)*u,this.thick+=(c[3]-this.thick)*u,a.copy(this.hz),i.x=this.thick,i.y=r.y<-110?Math.max(-706,r.y-60):-72,i.z=190,this.gateK>0){let e=this.gateK*J(700,100,Math.hypot(r.x,r.y+660,r.z+986));a.r+=.03*e,a.g+=.017*e,a.b+=.007*e}this.cried+=e;{let e=e0.uCry.value;e.w=this.cried*this.crySpeed;let t=this.crySpeed>100?J(1.7,.2,this.cried):J(6,.5,this.cried);e0.uCryC.value.copy(this.cryC).multiplyScalar(t*t),t<=0&&e0.uCryC.value.setRGB(0,0,0)}{let n=t.pos,r=this.things.lit,[i,a]=r.at(n.x,n.y,n.z),o=r.air(n.x,n.y,n.z,Q)*this.zones.burns(i,a)*.28,s=this.zones.col[i],c=t.bird.roomC.value,l=1-Math.exp(-5*e);c.r+=(s.r*o-c.r)*l,c.g+=(s.g*o-c.g)*l,c.b+=(s.b*o-c.b)*l,t.bird.roomD.value.lerp(Q,l).normalize()}{let t=e0.uWatch.value,n=+!!this.zones.lit[c1],r=1-Math.exp(-.7*e);t.x+=((n?150:32)-t.x)*r,t.y+=((n?1:.45)-t.y)*r,t.z+=((n?260:46)-t.z)*r}if(X.uLamp.value.copy(t.bird.lamp),this.fp.copy(t.pos),this.fv.copy(t.vel),this.giant.on){let t=this.giant,n=t.head,i=this.things.lit,[a,o]=i.at(n.x,n.y,n.z),s=i.air(n.x,n.y,n.z,Q)*this.zones.burns(a,o),c=this.zones.col[a],l=t.room.value,u=1-Math.exp(-3*e);l.r+=(c.r*s-l.r)*u,l.g+=(c.g*s-l.g)*u,l.b+=(c.b*s-l.b)*u,t.roomD.value.lerp(Q,u).normalize(),t.update(r,e)}this.air.uni.uShaft.value=+(this.zones.room===s1||r.y>-40&&Math.hypot(r.x,r.z)<560);let d=this.fire;d.begin(),this.hearts.draw(this.T,r),this.hearts.embers(this.T,r);for(let e of this.sparks)d.put(Q.set(e[0],e[1],e[2]),.13,t8,9*e[3]),d.put(Q,.7,t8,.35*e[3]);this.sparks.length=0;{let t=this.rock.cave.sight;this.lava.update(this.T,this.all||t.sees(this.lavaB),d,this.hearts,r),this.nine.update(e,this.T,this.all||t.sees(this.nineB),d,this.hearts,r)}this.spirits.update(e,t.pos,r);{let t=this.glow.wake.value;t.w>-900&&(t.w+=e*62)}{let e=this.march,t=this.gateOn?J(2,9,this.gateT):0;e.k.value=t,e.mesh.visible=t>0&&r.z<-300&&r.y<-330,e.mesh.visible&&e.mist(this.T,d,r)}this.gateOn&&this.flow(r),this.gateK>0&&(this.hearts.glow(0,y1.y+30,y1.z+26,330,9e3*this.gateK,t8,r),this.hearts.glow(0,y1.y+70,y1.z+40,330,7e3*this.gateK,t8,r)),d.end(),this.hearts.shine()}stream(e){return new C2(this.nav.route(e,new B(0,-655,-975)).p,24)}riverT=0;riverIn=0;course(e,t){if(this.riverT+=e,(this.riverIn-=e)>0)return;this.riverIn=4;let n=this.river,r=n.nearest(t,0,n.length);n.at(r,Q).distanceTo(t)>130&&this.riverT>8&&(this.river=this.stream(t),this.riverT=0)}flow(e){let t=this.river,n=1.25,r=Math.floor(t.length/n),i=108900,a=J(.5,4,this.riverT),o=this.T*34;for(let s=0;s<r;s++){let r=(s*n+o)%t.length;if(s%40==0&&(t.at(r,Q),Q.distanceToSquared(e)>230400)){s+=39;continue}t.at(r,Q);let c=Q.distanceToSquared(e);if(c>i)continue;let l=s*.618034%1,u=s*.754878%1,d=s*2.4+this.T*(.5+.7*u),f=1+8*l*l+1.6*Math.sin(r*.045+s);Q.x+=Math.cos(d)*f,Q.y+=Math.sin(d)*f*.7,Q.z+=Math.sin(d*.7)*f;let p=s%11==0,m=(1-c/i)*a;this.fire.put(Q,p?1:.26+.34*u,t8,(p?9:7)*m),p&&(this.fire.put(Q,5.5,t8,.3*m),s%33==0&&this.hearts.glow(Q.x,Q.y,Q.z,60,90*a,t8,e))}}*warm(e,t){this.giant.show(!0),this.gate(1,!0),this.march.k.value=1,this.march.mesh.visible=!0,this.flock.wake([new B(-30,-330,-500)]),this.all=!0;for(let n=0;n<c8;n++){let r=this.hearts.great[n].at;t.position.copy(r).add(Q.set(20,18,34)),t.up.set(0,1,0),t.lookAt(r),t.updateMatrixWorld(),this.flock.update(.016,t.position,t.position),this.after(.016,e,t),this.child.update(.016,t.position,1,1),yield}this.all=!1,this.gate(0,!1),this.flock.mode=`away`,this.flock.update(0,Eb,Eb),this.giant.show(!1)}fp=new B;fv=new B;all=!1;iceB=[];draw(e,t){let n=e.position,r=this.rock.cave.sight;r.look(n)&&this.rock.see(r);let i=this.all||Math.hypot(n.x,n.z)<620;this.palace.group.visible=i,i&&this.palace.update(n,!1),this.things.update(e,t,this.all),this.hoard.update(t,this.fp,this.fv,this.all||r.sees(this.hoardB)),this.crystals.update(t,this.fp,this.fv.length()),this.water.mesh.visible=n.y>-72,this.drift.update(t);let a=this.hearts.great[d1];this.child.update(t,n,a.lit?1:.3,this.flick(),a.at,this.all||n.x>470&&Math.abs(n.z+44)<60||r.sees(this.iceB))}},d8=new U,f8=[[0,{sun:[11,5.2,1.9],el:.115,term:-9999,up:[.23,.31,.56],side:[.34,.19,.12],low:[.2,.15,.18],haze:[.5,.42,.56],glow:[3.2,1.5,.5],air:34e-6,sky:0,dim:.92,stars:0,expo:.62}],[.5,{sun:[9.5,3.3,1],el:.07,term:300,up:[.19,.24,.47],side:[.3,.12,.1],low:[.15,.11,.17],haze:[.42,.28,.42],glow:[2.8,.95,.36],air:4e-5,sky:.2,dim:.74,stars:0,expo:.62}],[.78,{sun:[8,2,.75],el:.045,term:1900,up:[.2,.25,.48],side:[.2,.09,.12],low:[.11,.1,.17],haze:[.27,.21,.36],glow:[1.1,.4,.3],air:45e-6,sky:.7,dim:.4,stars:.1,expo:.68}],[1,{sun:[6,1.2,.6],el:.03,term:4200,up:[.075,.105,.2],side:[.04,.03,.05],low:[.035,.042,.075],haze:[.07,.085,.16],glow:[.2,.12,.14],air:5e-5,sky:1,dim:.12,stars:.7,expo:.85}],[1.12,{sun:[0,0,0],el:.03,term:5200,up:[.034,.05,.1],side:[.01,.01,.02],low:[.014,.018,.034],haze:[.026,.036,.075],glow:[0,0,0],air:5e-5,sky:1,dim:.05,stars:1.2,expo:1.05}],[1.121,{sun:[0,0,0],el:.42,term:-9999,up:[.034,.05,.1],side:[.01,.01,.02],low:[.014,.018,.034],haze:[.026,.036,.075],glow:[0,0,0],air:5e-5,sky:1,dim:.05,stars:1.2,expo:1.05}],[1.35,{sun:[.36,.5,.78],el:.42,term:-9999,up:[.03,.044,.084],side:[.012,.016,.028],low:[.012,.015,.026],haze:[.022,.032,.062],glow:[.02,.028,.045],air:6e-5,sky:1,dim:.045,stars:1.5,expo:1}],[1.5,{sun:[.36,.5,.78],el:.42,term:-9999,up:[.03,.044,.084],side:[.012,.016,.028],low:[.012,.015,.026],haze:[.022,.032,.062],glow:[.02,.028,.045],air:6e-5,sky:1,dim:.045,stars:1.5,expo:1}]],p8=(e,t,n,r)=>e.setRGB(q(t[0],n[0],r),q(t[1],n[1],r),q(t[2],n[2],r)),m8=new B(-.956,0,-.292).normalize();function h8(e,t){let n=0;for(;n<f8.length-2&&e>f8[n+1][0];)n++;let[r,i]=f8[n],[a,o]=f8[n+1],s=J(0,1,K((e-r)/(a-r)));p8(X.uSunC.value,i.sun,o.sun,s),p8(X.uUp.value,i.up,o.up,s),p8(X.uSide.value,i.side,o.side,s),p8(X.uLow.value,i.low,o.low,s),p8(X.uHaze.value,i.haze,o.haze,s),p8(X.uGlow.value,i.glow,o.glow,s);let c=q(i.el,o.el,s);X.uSunE.value=c,X.uSun.value.copy(m8).multiplyScalar(Math.cos(c)).setY(Math.sin(c)),X.uTerm.value=i.term<-999?o.term<-999?-9999:q(-900,o.term,s):o.term<-999?i.term:q(i.term,o.term,s),X.uAir.value.x=q(i.air,o.air,s),t.uSky.value=q(i.sky,o.sky,s),t.uDim.value=q(i.dim,o.dim,s),t.uStars.value=q(i.stars,o.stars,s),X.uExpo.value=q(i.expo,o.expo,s)}var g8=class{mesh;show={value:0};lit={value:0};constructor(e,t,n,r){let i=new ul({glslVersion:xt,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:{...X,tM:{value:t},uShow:this.show,uLit:this.lit,uAt:{value:n},uW:{value:r}},vertexShader:`${Z}
in vec3 position; uniform vec3 uAt; uniform float uW; out vec2 vU; out vec3 vP; void main(){ vU = position.xy + .5; vec3 f = normalize(vec3(uAt.x - uCam.x, 0., uAt.z - uCam.z)), r = vec3(-f.z, 0., f.x); vP = uAt + r * position.x * uW + vec3(0., position.y * uW * .511, 0.); gl_Position = uVP * vec4(vP, 1.); }`,fragmentShader:`${Z}
      in vec2 vU; in vec3 vP; out vec4 o; uniform sampler2D tM, tDepth; uniform sampler3D tN3; uniform float uShow, uLit;
      void main(){ vec3 d = vP - uCam; float t = length(d); d /= t; float z = textureLod(tDepth, gl_FragCoord.xy / uRes, 0.).r; if (z < 1.) { vec4 q = uInvVP * vec4(vec3(gl_FragCoord.xy / uRes, z) * 2. - 1., 1.); if (distance(q.xyz / q.w, uCam) < t) discard; }
        vec4 c = texture(tM, vec2(vU.x, 1. - vU.y)); vec3 k = c.rgb * c.rgb * 4.; float warm = smoothstep(1.5, 3., (k.r + .004) / (k.b + .004)) * smoothstep(.10, .45, k.r);
        // Cloud drifts by before it and washes round its foot
        float n = texture(tN3, vec3(vU * vec2(2.6, 1.7) + vec2(uTime * .004, 0.), uTime * .006)).a, f = texture(tN3, vec3(vU * vec2(9., 6.) + vec2(uTime * .010, 0.), .3)).r, foot = smoothstep(.13, .36, vU.y + (n - .5) * .34 + (f - .4) * .10);
        float body = c.a * foot * smoothstep(0., 1., uShow * 1.7 - n * .7);
        // The stone takes the colour of the evening from the left, where the sun is, and cold light from above
        vec3 stone = k * (uUp * 5.2 + uLow) + k * uSunC * .42 * smoothstep(1.0, .1, vU.x) + vec3(.6, .5, .5) * uSide * (.03 + .10 * lum(k)); float on = smoothstep(0., .22, uLit * 1.25 - texture(tN3, vec3(vU * vec2(4.1, 6.3), .77)).a * 1.02);
        float a = 1. - exp(-air(uCam, d, t)); vec3 col = mix(stone, hazeCol(d), min(.55, a * .75)); col = mix(col, k * vec3(1.15, .92, .72) * (.05 + 3.4 * on), warm); col += k * vec3(1., .55, .22) * .8 * on * (1. - warm);
        float A = max(body, c.a * foot * warm * on); o = vec4(col * A, A); }`});this.mesh=new nc(new Ec(1,1),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=0,e.add(this.mesh)}update(){this.mesh.visible=this.show.value>.001||this.lit.value>.001}},_8=2048,v8=32,y8=(e,t,n)=>{let r=Math.min(2046.999,Math.max(0,(t-e.x)/e.c)),i=Math.min(2046.999,Math.max(0,(n-e.z)/e.c)),a=r|0,o=i|0,s=r-a,c=i-o,l=o*_8+a,u=e.h;return(u[l]*(1-s)+u[l+1]*s)*(1-c)+(u[l+_8]*(1-s)+u[l+_8+1]*s)*c},b8=`${Z}
in vec2 position; in vec4 iA; uniform sampler2D tH; uniform vec4 uG; uniform vec3 uEye; uniform float uLeaf; out vec3 vP; out vec2 vUv;
float hAt(vec2 xz){ vec2 g = clamp((xz - uG.xy) / uG.z, vec2(0.), vec2(${_8}. - 1.002)); ivec2 i = ivec2(g); vec2 f = g - vec2(i); return mix(mix(texelFetch(tH, i, 0).r, texelFetch(tH, i + ivec2(1, 0), 0).r, f.x), mix(texelFetch(tH, i + ivec2(0, 1), 0).r, texelFetch(tH, i + ivec2(1, 1), 0).r, f.x), f.y); }
// A piece with a negative reach stands for a quarter of the next coarser square: it lies on that square's grid from the start
void main(){ vec2 g = position; float R = abs(iA.w), step = 1.; if (iA.w < 0.) { g -= fract(g * ${v8/2}.) * ${2/v8}; step = 2.; } vec2 p = iA.xy + g * iA.z; float k = clamp((distance(uEye.xz, p) / R - .80) / .17, 0., 1.); vec2 odd = fract(g * ${v8/2}. / step) * ${2/v8} * step; p -= odd * iA.z * k; vP = vec3(p.x, hAt(p), p.y); vUv = (p - uG.xy) / uG.z / ${_8}. + .5 / ${_8}.; gl_Position = uVP * vec4(vP, 1.); }`,x8=class{f;detail;mesh;inst;lo=[];hi=[];leaf;top;mat;count=0;constructor(e,t,n,r,i=2.3){this.f=e,this.detail=i;let o=new ac(e.h,_8,_8,k,_);o.minFilter=o.magFilter=a,o.needsUpdate=!0,this.leaf=e.c*v8;let s=_8/v8;this.top=Math.log2(s);let c=new Float32Array(4096).fill(1e9),l=new Float32Array(4096).fill(-1e9);for(let t=0;t<s;t++)for(let n=0;n<s;n++){let r=t*s+n;for(let i=t*v8,a=Math.min(2047,i+v8);i<=a;i++)for(let t=n*v8,a=Math.min(2047,t+v8);t<=a;t++){let n=e.h[i*_8+t];n<c[r]&&(c[r]=n),n>l[r]&&(l[r]=n)}}this.lo.push(c),this.hi.push(l);for(let e=32;e>=1;e>>=1){let t=new Float32Array(e*e),n=new Float32Array(e*e),r=e*2;for(let i=0;i<e;i++)for(let a=0;a<e;a++){let o=i*2*r+a*2;t[i*e+a]=Math.min(c[o],c[o+1],c[o+r],c[o+r+1]),n[i*e+a]=Math.max(l[o],l[o+1],l[o+r],l[o+r+1])}c=t,l=n,this.lo.push(c),this.hi.push(l)}let u=new hu,d=new Float32Array(2178),f=[];for(let e=0,t=0;e<=v8;e++)for(let n=0;n<=v8;n++)d[t++]=n/v8,d[t++]=e/v8;for(let e=0;e<v8;e++)for(let t=0;t<v8;t++){let n=e*33+t;f.push(n,n+v8+1,n+1,n+1,n+v8+1,n+v8+2)}u.setAttribute(`position`,new W(d,2)),u.setIndex(f),this.inst=new oc(new Float32Array(5600),4),this.inst.setUsage(35048),u.setAttribute(`iA`,this.inst),this.mat=new ul({glslVersion:xt,vertexShader:b8,fragmentShader:`${Z}
in vec3 vP; in vec2 vUv; out vec4 o; uniform sampler2D tM, tNrm;
${n}`,uniforms:{...X,tH:{value:o},tM:{value:t},tNrm:{value:S8(e)},uG:{value:{x:e.x,y:e.z,z:e.c,w:_8}},uEye:X.uCam,uLeaf:{value:this.leaf},...r}}),this.mesh=new nc(u,this.mat),this.mesh.frustumCulled=!1}fr=new vc;m=new H;bx=new pa;update(e,t){this.fr.setFromProjectionMatrix(this.m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let n=0,r=this.inst.array,i=this.f,a=this.bx,o=(e,n,r)=>Math.hypot(Math.max(e-t.x,0,t.x-e-r),Math.max(n-t.z,0,t.z-n-r)),s=(e,t,i,a)=>{n<1400&&(r[n*4]=e,r[n*4+1]=t,r[n*4+2]=i,r[n*4+3]=a,n++)},c=(e,t,n,r)=>{let l=this.leaf*2**e,u=i.x+t*l,d=i.z+n*l,f=_8/v8>>e;if(a.min.set(u,this.lo[e][n*f+t],d),a.max.set(u+l,this.hi[e][n*f+t],d+l),!this.fr.intersectsBox(a))return;let p=l*this.detail,m=o(u,d,l);if(r&&m>p){s(u,d,l,-r);return}if(e===0||m>p/2){s(u,d,l,p);return}let h=t*2,g=n*2;c(e-1,h,g,p),c(e-1,h+1,g,p),c(e-1,h,g+1,p),c(e-1,h+1,g+1,p)};c(this.top,0,0,0),this.mesh.geometry.instanceCount=this.count=n,this.inst.needsUpdate=!0}};function S8(e){let t=new Uint8Array(_8*_8*4),n=e.h,r=2*e.c;for(let i=0;i<_8;i++)for(let a=0;a<_8;a++){let o=a&&a-1,s=a<2047?a+1:a,c=i&&i-1,l=i<2047?i+1:i,u=i*_8,d=(n[u+o]-n[u+s])/r,f=(n[c*_8+a]-n[l*_8+a])/r,p=127/Math.sqrt(d*d+1+f*f),m=(u+a)*4;t[m]=128+d*p,t[m+1]=128+f*p;let h=Math.max(a-5,0),g=Math.min(a+5,2047),_=Math.max(i-5,0),v=Math.min(i+5,2047),y=n[u+a];t[m+2]=Math.max(0,Math.min(255,128+((n[u+o]+n[u+s]+n[c*_8+a]+n[l*_8+a])/4-y)/e.c*160)),t[m+3]=Math.max(0,Math.min(255,128+((n[u+h]+n[u+g]+n[_*_8+a]+n[v*_8+a])/4-y)/e.c*32))}let i=new ac(t,_8,_8,E,d);return i.minFilter=u,i.magFilter=c,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}var C8=`
uniform sampler2D tRock, tRock2, tSnow2;
vec3 det(sampler2D t, vec2 uv){ vec3 c = texture(t, uv).rgb; return vec3(c.r, c.gb * 2. - 1.); }
void main(){
  vec3 m = texture(tM, vUv).rgb; vec4 nr = texture(tNrm, vUv); vec2 e = nr.rg * 2. - 1.; vec3 N = vec3(e.x, sqrt(max(.02, 1. - dot(e, e))), e.y), V = uCam - vP; float D = length(V); V /= D; vec3 G = N;
  // Rock, seen from the side it faces
  vec3 w = pow(abs(N), vec3(4.)); w /= w.x + w.y + w.z; const float r1 = 306., r2 = 65.7;
  vec3 a = det(tRock, vP.zy / r1) * w.x + det(tRock, vP.xy / r1) * w.z + det(tRock2, vP.xz / r1) * w.y, b = det(tRock2, vP.zy / r2 + a.r * .1) * w.x + det(tRock, vP.xy / r2) * w.z + det(tRock2, vP.xz / r2) * w.y;
  float near = 1. - smoothstep(2340., 8100., D), cr = a.r * .65 + b.r * .35 * near + .175 * (1. - near);
  vec3 tu = normalize(cross(vec3(0., 1., 0.01), N)), tv = cross(N, tu); vec2 rn = a.yz * .9 + b.yz * .7 * near;
  // Snow lies where it can, thin over the rock's own shape
  float have = m.b + (cr - .5) * mix(.20, .34, smoothstep(150., 700., D)) + (N.y - .62) * .5 + (nr.b - .5) * .7; float sn = smoothstep(.10 - .05 * near, .24 + .07 * near, have);
  vec3 s1 = det(tSnow2, vP.xz / 369. + .3), s3 = det(tSnow2, vP.zx / 101.7); vec2 snn = s1.yz * .50 + s3.yz * .46 * (1. - smoothstep(1440., 6300., D));
  vec2 dn = mix(rn, snn, sn); N = normalize(N + (tu * dn.x + tv * dn.y) * .65);
  vec3 rock = mix(vec3(.036, .036, .040), vec3(.185, .170, .160), smoothstep(.15, .95, cr)) * (.7 + .5 * smoothstep(.3, .7, nr.a)); rock = mix(rock, rock * vec3(.78, .88, 1.08), smoothstep(.4, .8, a.r));
  vec3 snow = vec3(.86, .885, .92) * (.94 + .1 * s1.r); vec3 alb = mix(rock, snow, sn);
  float hor = min(m.r, uSunE > .4 ? .9 : 1.) * .34 * (uSunE > .4 ? 1.55 : 1.), sh = smoothstep(hor - .010, hor + .010, uSunE) * term(vP.y);
  float nl = dot(N, uSun), gl = dot(G, uSun), lit = mix(max(0., nl), max(0., nl * .8 + .2) * smoothstep(-.12, .1, gl), sn * .55) * smoothstep(-.06, .05, gl + .04);
  float ao = m.g * mix(.55 + .9 * nr.b * .5 + .25, 1., .4); ao = clamp(ao * (1. - .8 * max(0., nr.b - .52) * 2.), .12, 1.);
  vec3 c = alb * (uSunC * sh * lit * .9 + amb(N) * ao * mix(.85, 1.08, sn));
  // Light that has wandered through the snow shows at the edge of shade
  c += snow * sn * uSunC * sh * vec3(.16, .07, .05) * exp(-sq(nl * 6.)) * .6;
  vec3 H = normalize(uSun + V); c += uSunC * sh * mix(.035, .05, sn) * pow(max(0., dot(N, H)), mix(24., 9., sn)) * step(0., gl);
  o = vec4(c, 1.);
}`;function w8(e,t,n){let r={tRock:{value:n.rock},tRock2:{value:n.rock2},tSnow2:{value:n.snow2}},i=new x8(t,n.farM,C8,r,2.6);i.mesh.renderOrder=1,e.add(i.mesh);let a={value:0},o={value:1},s={value:0},l=new nc(new el(1,48,24),new ul({glslVersion:xt,side:1,depthWrite:!1,uniforms:{...X,tA:{value:n.sky0},tB:{value:n.sky1},uSky:a,uDim:o,uStars:s},vertexShader:`${Z}
in vec3 position; out vec3 vD; void main(){ vD = position; vec4 p = uVP * vec4(uCam + position * 100., 1.); gl_Position = p.xyww; }`,fragmentShader:`${Z}
    in vec3 vD; out vec4 o; uniform sampler2D tA, tB; uniform float uSky, uDim, uStars;
    vec3 de(vec3 c){ c = pow(c, vec3(2.2)); return 6. * c / (1.02 - c); }
    void main(){ vec3 d = normalize(vD); float y = max(d.y, .002), az = atan(d.z, d.x) - atan(uSun.z, uSun.x); vec2 uv = vec2(fract(az / 6.2831853 + .5), (.5 - asin(y) / PI) / .53125);
      vec2 gx = dFdx(vec2(az, uv.y)), gy = dFdy(vec2(az, uv.y)); gx.x = abs(gx.x) > 1. ? 0. : gx.x / 6.283; gy.x = abs(gy.x) > 1. ? 0. : gy.x / 6.283;
      vec3 c = mix(de(textureGrad(tA, uv, gx, gy).rgb), de(textureGrad(tB, uv, gx, gy).rgb), uSky) * uDim; c = mix(c, hazeCol(d), exp(-y * 9.) * .75);
      float s = max(0., dot(d, uSun)); c += uSunC * (smoothstep(.99990, .99996, s) * 40. + pow(s, 900.) * .6) * step(0., uSun.y + .02);
      if (uStars > 0.) { vec3 q = d * 210.; vec3 r = h33(floor(q)); float k = smoothstep(.42, .0, length(fract(q) - .3 - .4 * r)) * step(.965, r.x) * (.3 + r.y * r.y * 3.); c += k * uStars * vec3(.8, .9, 1.1) * smoothstep(.02, .3, d.y); }
      o = vec4(c, 1.); }`}));l.frustumCulled=!1,l.renderOrder=5,e.add(l);let u=new l0(`out vec4 o; uniform sampler2D tH; uniform vec4 uG; uniform vec2 uDir; uniform float uTan; void main(){ vec2 p = vUv, d = uDir / (uG.z * 2048.); float h = -9999., s = 60.; for (int i = 0; i < 34; i++) { vec2 q = p + d * s; if (q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1.) h = max(h, textureLod(tH, q, 0.).r - s * uTan); s = s * 1.12 + 40.; } o = vec4(h, 0., 0., 1.); }`,{tH:i.mat.uniforms.tH,uG:i.mat.uniforms.uG,uDir:{value:new z},uTan:{value:0}}),d=new dr(512,512,{type:v,format:k,minFilter:c,magFilter:c,depthBuffer:!1,generateMipmaps:!1});X.tShade.value=d.texture;let f=-1;return{far:i,sky:l,uSky:a,uDim:o,uStars:s,cast:e=>{let t=X.uSun.value,n=X.uSunE.value;if(Math.abs(n-f)<4e-4)return;f=n;let r=Math.hypot(t.x,t.z);u.mat.uniforms.uDir.value.set(t.x/r,t.z/r),u.mat.uniforms.uTan.value=Math.tan(n),u.draw(e,d)}}}var T8=new B,E8=new B,ex=new U(1,.62,.26),tx=new B(-3e3,1075,4e3),nx=new B(-6330,1500,780),rx=[`far.bin`,`far.webp`,`sky0.webp`,`sky1.webp`,`mirage.webp`],ix=class{r;pipe;bird;drift;fire;land;far;mirage;ready=!1;t=0;done=!1;name=!1;H=.1;lights=[];constructor(e,t,n,r,i){this.r=e,this.pipe=t,this.bird=n,this.drift=r,this.fire=i}async load(e,t){if(this.ready)return;let{rock:n,rock2:r,snow2:i}=t,[a,o,s,c,l]=await Promise.all([e.land(`far.bin`,-20480,-32e3,20),e.tex(`far.webp`),e.tex(`sky0.webp`),e.tex(`sky1.webp`),e.tex(`mirage.webp`)]);this.far=a,this.land=w8(this.pipe.scene,a,{farM:o,rock:n,rock2:r,snow2:i,sky0:s,sky1:c}),this.mirage=new g8(this.pipe.over,l,nx,3500),this.show(!1),this.ready=!0}ground(e,t){return y8(this.far,e,t)}show(e){this.land.far.mesh.visible=this.land.sky.visible=e,this.mirage.mesh.visible=e,e&&(this.pipe.clouds=!0)}begin(e,t){this.t=0,this.done=this.name=!1,this.H=.26,this.show(!0),this.pipe.shadows=!1,this.pipe.heavy=1,this.pipe.cut(),e.pos.copy(tx),e.yaw=e.eyeYaw=Math.atan2(tx.x-nx.x,tx.z-nx.z)+.16,e.roll=0,e.pitch=e.eyePitch=.02,e.speed=60,e.base=52,e.guide.k=0,e.cam.dist=4.8,e.cam.up=1.25,e.cam.fov=58,this.bird.hang=0,this.bird.lampC.value.copy(X.uLampC.value),this.bird.glow=1;let n=this.pipe.fx;n.uTeal.value=0,n.uShake.value.set(0,0),n.uFade.value=0,n.uWhite.value=1,X.uExpo.value=1,this.mirage.lit.value=0,this.mirage.show.value=0,this.fire.thin.value=12e-5,this.lights=[];let r=Math.max(60,t)*5,i=T8.set(nx.z-tx.z,0,tx.x-nx.x).normalize().clone();for(let e=0;e<r;e++){let t=e*.618034%1,n=e*.754878%1,a=(t-.5)*2500*(1-.55*n);this.lights.push({a:e*2.39996,r:3+15*Math.sqrt(e%41/41),up:60+330*(e*.56984%1),to:nx.clone().addScaledVector(i,a).add(E8.set(0,-470+820*n,0)),t0:1.2+17*(e/r)**.72,d:7.5+3.5*(e*.29%1)})}}update(e,t,n,r,i){let a=this.t;this.t+=e;let o=this.t,s=this.pipe.fx,c=t.pos;a===0&&i.dawn(),s.uWhite.value=1-J(.2,3.4,o),this.H=q(.26,1.04,J(4,33,o));let l=nx.x-c.x,u=nx.z-c.z,d=Math.atan2(-l,-u)+.14,f=Math.abs(Math.atan2(Math.sin(d-t.eyeYaw),Math.cos(d-t.eyeYaw)));t.guide.yaw=d,t.guide.pitch=K((1062-c.y)/200,-.3,.3),t.guide.k=K(.25+.5*J(.35,1,f)+.5*J(1130,1260,c.y)+.5*J(1020,985,c.y),0,.95)*J(0,1.5,o),t.glide(e,n.take(),n.side,n.fast,this.ground(c.x+t.vel.x*.25,c.z+t.vel.z*.25)),t.animate(e,K(+!!n.fast+Math.max(0,t.pitch-.12)*1.8),0),t.cam.dist=q(4.8,8.5,J(6,20,o)),t.cam.up=q(1.25,1.7,J(6,20,o)),t.follow(r,e,null,a===0),this.mirage.show.value=J(4,17,o),this.mirage.lit.value=K((o-11.5)/17),this.drift.wind.set(7,-.8,5),this.drift.amount.value=.12,this.drift.size.value=1,i.open(t.speed),this.name=o>28&&o<38,s.uFade.value=J(39.5,44,o),o>45&&(this.done=!0),h8(this.H,this.land),X.uLampC.value.setRGB(1,.62,.33).multiplyScalar((9+30*J(.75,1.1,this.H))*.8),this.bird.lampC.value.copy(X.uLampC.value).multiplyScalar(q(1,.3,J(.5,.9,this.H))),X.uLampR.value=90,X.uLamp.value.copy(this.bird.lamp);let p=this.fire;p.begin();for(let e of this.lights){let n=(o-e.t0)/e.d;if(!(n<=-.12||n>=1.06))for(let i=0;i<7;i++){let a=K(n-i*.0026),o=a*a*(.35+.65*a),s=e.a+a*5,l=e.r*(.35+2.6*a+26*o*(1-o));T8.copy(c).addScaledVector(t.vel,.05*(1-a)).lerp(e.to,o),T8.x+=Math.cos(s)*l,T8.z+=Math.sin(s)*l,T8.y+=Math.sin(s*.8+1)*l*.55+e.up*1.7*o*(1-o);let u=T8.distanceTo(r.position),d=J(-.12,.04,n-i*.0026)*(1-J(.97,1.05,n));if(!(u<3)&&(p.put(T8,(.12+u*.004)*(1-i*.1),ex,(i?14/(i+1):26)*d*J(2,7,u)),i||p.put(T8,.5+u*.02,ex,1.1*d*J(4,30,u)),a>=1))break}}{let e=this.mirage.lit.value,t=.9+.1*Math.sin(o*1.3);p.put(T8.copy(nx).setY(nx.y-60),2600,ex,.05*e*t),p.put(T8.setY(nx.y+330),900,ex,.06*e*t)}p.end()}draw(e){this.land.cast(this.r),this.land.far.update(e,e.position),this.mirage.update(),this.bird.shade(this.r)}},ax=24e3,ox=Math.PI*2,sx=(e,t,n)=>typeof e==`number`?e:e(t,n),$=class{sec;d;constructor(e){this.sec=e,this.d=new Float32Array(Math.ceil(e*ax))}tone(e,t,n,r,i=[1]){let a=Math.floor(e*ax),o=Math.min(this.d.length-a,Math.floor(t*ax)),s=0;for(let e=0;e<o;e++){let o=e/ax,c=o/t;s+=sx(n,o,c)/ax;let l=sx(r,o,c);if(l===0)continue;let u=0;for(let e=0;e<i.length;e++)i[e]&&(u+=i[e]*Math.sin(s*ox*(e+1)));this.d[a+e]+=u*l}return this}hiss(e,t,n,r,i){let a=Math.floor(e*ax),o=Math.min(this.d.length-a,Math.floor(t*ax)),s=0,c=0;for(let e=0;e<o;e++){let o=e/ax,l=o/t,u=2*Math.sin(Math.PI*Math.min(.24,sx(n,o,l)/ax));s+=u*c;let d=Math.random()*2-1-s-c/r;c+=u*d,this.d[a+e]+=c/Math.sqrt(r)*sx(i,o,l)}return this}hit(e,t,n,r=1){for(let[i,a,o]of n)this.tone(e,Math.min(this.sec-e,o*5),t*i,e=>r*a*Math.exp(-e/o)*Math.min(1,e*900));return this}pluck(e,t,n,r=.996,i=.5){let a=Math.round(ax/t),o=new Float32Array(a),s=0;for(let e=0;e<a;e++)s+=(Math.random()*2-1-s)*i,o[e]=s;let c=Math.floor(e*ax);for(let e=0,t=0;c+e<this.d.length;e++){let i=(t+1)%a,s=o[t];this.d[c+e]+=s*n,o[t]=(s*.5+o[i]*.5)*r,t=i}return this}growl(e,t,n,r,i,a){let o=Math.floor(e*ax),s=Math.min(this.d.length-o,Math.floor(t*ax)),c=0,l=0,u=a.map(()=>[0,0]);for(let e=0;e<s;e++){let s=e/ax,d=s/t;e%90==0&&(l=(Math.random()*2-1)*i),c+=sx(n,s,d)*(1+l)/ax;let f=(c%1*2-1)*.7+(Math.random()*2-1)*i*.7,p=0;for(let e=0;e<a.length;e++){let t=2*Math.sin(Math.PI*a[e]/ax),n=u[e];n[0]+=t*n[1];let r=f-n[0]-n[1]*.16;n[1]+=t*r,p+=n[1]*(1-e*.22)}this.d[o+e]+=p*.35*sx(r,s,d)}return this}lowpass(e){let t=1-Math.exp(-ox*e/ax),n=0;for(let e=0;e<this.d.length;e++)n+=(this.d[e]-n)*t,this.d[e]=n;return this}done(e=.8,t=0){let n=this.d,r=Math.floor(t*ax);if(r){let e=n.length-r,t=new Float32Array(e);for(let i=0;i<e;i++)t[i]=i<r?n[i]*Math.sqrt(i/r)+n[e+i]*Math.sqrt(1-i/r):n[i];this.d=t}let i=1e-6;for(let e of this.d)i=Math.max(i,Math.abs(e));for(let t=0;t<this.d.length;t++)this.d[t]*=e/i;if(!r){let e=Math.min(400,this.d.length>>1);for(let t=0;t<e;t++)this.d[this.d.length-1-t]*=t/e}return this}},cx=(e,t)=>(n,r)=>Math.min(1,n/e)*Math.min(1,(1-r)/t),lx=e=>440*2**((e-69)/12);function ux(e,t,n,r=1){let i=t;return n.forEach(([t,a],o)=>{let s=lx(t),c=o?lx(n[o-1][0]):s*.86,l=o===n.length-1,u=l?.011:.004,d=(e,t)=>Math.min(1,e/.05)*(l?(1-t)**.8:1-.55*t**3);e.tone(i,a,e=>(c+(s-c)*Math.min(1,e/.07))*(1+u*Math.sin(e*33)*Math.min(1,e*2)),(e,t)=>r*.8*d(e,t),[1,.1,.05]),e.hiss(i,a,s*1.01,9,(e,t)=>r*.35*d(e,t)),e.hiss(i,.09,4200,1.2,(e,t)=>r*.12*(1-t)),i+=a*(l?1:.96)}),e}var dx=[[1,1,2.6],[1.5,.5,2],[2.02,.55,1.3],[2.74,.35,.8],[3.7,.22,.5],[5.2,.14,.25]],fx=[[.5,.7,5],[1,1,3.6],[1.19,.55,3],[1.56,.4,2.2],[2,.5,1.6],[2.66,.3,1],[3.4,.22,.6],[4.8,.14,.3]],px={cry:()=>{let e=new $(1.1);for(let[t,n,r,i]of[[0,.16,2900,.6],[.19,.62,3150,1]])e.tone(t,n,(e,t)=>(r-900*t*t+160*Math.sin(e*480))*.72,(e,t)=>i*cx(.012,.4)(e,t),[1,.55,.38,.12]),e.hiss(t,n,4300,2.4,(e,t)=>.4*i*cx(.01,.4)(e,t));return e.done(.7)},flap:()=>new $(.24).hiss(0,.24,(e,t)=>520-300*t,.8,(e,t)=>Math.sin(Math.PI*t**.6)**2).done(.5),boost:()=>new $(1.1).hiss(0,1.1,(e,t)=>420+1500*Math.sin(Math.PI*t**.5),.9,(e,t)=>Math.sin(Math.PI*t**.45)**1.6).done(.55),bump:()=>new $(.5).tone(0,.4,(e,t)=>120-60*t,e=>Math.exp(-e*13)).hiss(0,.4,900,.7,e=>.8*Math.exp(-e*18)).done(.7),lampon:()=>new $(.9).hiss(0,.05,3e3,.9,(e,t)=>1-t).hiss(.03,.8,(e,t)=>700+900*t,.8,(e,t)=>.7*Math.sin(Math.PI*t**.35)**2).hit(.02,1180,[[1,.25,.2],[2.7,.12,.1]]).done(.5),lampoff:()=>new $(.7).hiss(0,.6,(e,t)=>1500-1100*t,.8,(e,t)=>(1-t)**2).done(.4),whistle:()=>ux(new $(4.4),.05,[[81,.62],[84,.62],[86,2.7]]).done(.6),answer:()=>ux(new $(5.2),.05,[[88,.5],[86,.55],[84,.5],[81,3.2]]).done(.6),coin:()=>{let e=new $(1);for(let t=0;t<16;t++){let t=.55*Math.random()**1.6,n=3400+4600*Math.random();e.hit(t,n,[[1,.5,.05],[1.48,.35,.035],[2.1,.2,.02]],.35+.5*Math.random())}return e.done(.5)},chime:()=>new $(2.6).hit(0,lx(74),[[1,.7,.7],[2.76,.3,.35],[5.4,.16,.16],[8.93,.08,.08],[2.02,.12,.5]],.7).done(.5),splash:()=>{let e=new $(.9);return e.hiss(0,.8,(e,t)=>2600-1700*t,1.1,(e,t)=>.9*Math.min(1,e*60)*(1-t)**2.4),e.hiss(.05,.7,(e,t)=>900-500*t,1.6,(e,t)=>.5*(1-t)**2),e.done(.5)},grind:()=>{let e=new $(3.4);return e.hiss(0,3.4,e=>220+80*Math.sin(e*9)+60*Math.sin(e*23),2.2,(e,t)=>(.5+.5*Math.abs(Math.sin(e*13)))*Math.min(1,e*3)*(1-t)**.8),e.hiss(0,3.4,90,1.5,(e,t)=>.9*Math.min(1,e*2)*(1-t)),e.done(.7)},found:()=>new $(4.2).hit(0,lx(74),dx,.7).hit(.16,lx(81),dx,.55).hit(.36,lx(86),dx,.42).done(.55),relic:()=>new $(5).pluck(0,lx(50),.9,.9985,.35).pluck(.34,lx(57),.7,.998,.4).pluck(.68,lx(62),.7,.9975,.4).pluck(1.2,lx(60),.6,.997,.4).done(.6),ignite:()=>new $(1.6).hiss(0,1.5,(e,t)=>380+700*t**.5,.7,(e,t)=>t<.08?t/.08:(1-t)**1.6).hit(.03,lx(69),dx,.16).done(.45),beacon:()=>new $(6).hiss(0,3.4,(e,t)=>160+900*t**.4,.6,(e,t)=>t<.12?t/.12:(1-t)**1.4).tone(0,2.6,(e,t)=>66-24*t,(e,t)=>.9*(1-t)**2).hit(.25,lx(50),fx,.6).hit(.25,lx(57),fx,.35).done(.85),page:()=>new $(.5).hiss(0,.42,(e,t)=>1800+2600*t,.8,(e,t)=>Math.sin(Math.PI*t)*(.5+.5*Math.sin(e*190))).done(.3),tick:()=>new $(.12).hit(0,1700,[[1,1,.012],[2.3,.5,.008]]).done(.25),crack:()=>{let e=new $(2.6);for(let t=0;t<9;t++){let n=(t/9)**1.7*1.2;e.hiss(n,.1,900+Math.random()*2600,2,e=>(.4+Math.random()*.02)*Math.exp(-e*60))}return e.tone(0,1.8,e=>2600*Math.exp(-e*7)+70,e=>Math.exp(-e*3.2),[1,.3]),e.done(.8)},boom:()=>new $(4).tone(0,3.6,(e,t)=>58-26*t,e=>Math.min(1,e*30)*Math.exp(-e*1.3),[1,.4,.2]).hiss(0,3.6,(e,t)=>500-420*t**.4,.6,e=>Math.exp(-e*1.6)).done(.95),slide:()=>{let e=new $(7);e.hiss(0,7,e=>120+40*Math.sin(e*2.1),.6,1.1).hiss(0,7,e=>420+160*Math.sin(e*3.7),.6,.55).hiss(0,7,2600,.6,.12);for(let t=0;t<34;t++)e.tone(Math.random()*6.3,.6,38+Math.random()*34,e=>1.1*Math.min(1,e*50)*Math.exp(-e*8));return e.done(.9,1)},gust:()=>new $(3.4).hiss(0,3.4,(e,t)=>260+760*Math.sin(Math.PI*t),2.2,(e,t)=>Math.sin(Math.PI*t)**2).done(.6),bell:()=>new $(9).hit(0,98,fx).hiss(0,.05,1400,1,(e,t)=>.5*(1-t)).done(.95),drum:()=>new $(2.4).tone(0,2,e=>64+60*Math.exp(-e*30),e=>Math.exp(-e*4.2),[1,.35,.12]).hiss(0,.16,700,.8,e=>.5*Math.exp(-e*40)).done(.95),gong:()=>{let e=new $(8);for(let t=0;t<22;t++){let n=70*(1+t*.61+Math.random()*.3);e.tone(0,7.6,n*(1+.002*t),e=>1/(1+t*.22)*(1-Math.exp(-e*(18-t*.7)))*Math.exp(-e*(.42+t*.09)))}return e.done(.9)},door:()=>{let e=new $(8);return e.hiss(0,7.6,e=>90+30*Math.sin(e*5),1.4,(e,t)=>Math.sin(Math.PI*t)**.6).growl(0,7.6,e=>41+5*Math.sin(e*1.7),(e,t)=>.9*Math.sin(Math.PI*t)**.5,.35,[180,420,910]),e.hit(0,49,fx,.8).hit(7,41,fx,.8),e.done(.95)},chain:()=>{let e=new $(2.4);for(let t=0;t<13;t++)e.hit(.05+t*.13+Math.random()*.05,520+Math.random()*900,[[1,.6,.12],[2.41,.5,.08],[3.9,.3,.05]],.5+Math.random()*.5);return e.done(.5)},clink:()=>new $(1.2).hit(0,1320,[[1,.6,.3],[2.76,.4,.16],[5.4,.2,.07]]).done(.35),caw:()=>{let e=new $(1.1);for(let t of[0,.42])e.growl(t,.33,(e,t)=>560-120*t,cx(.02,.4),.3,[1250,2100]);return e.done(.5)},honk:()=>new $(.5).growl(0,.38,(e,t)=>330+90*Math.sin(Math.PI*t),cx(.03,.3),.08,[820,1700]).done(.4),hoot:()=>{let e=new $(2.2);for(let[t,n]of[[0,.26],[.4,.9]])e.tone(t,n,e=>330-18*e,cx(.06,.5),[1,.18,.05]);return e.done(.5)},howl:()=>new $(4.6).tone(0,4.4,(e,t)=>260+330*Math.min(1,e*1.4)-200*t**5+9*Math.sin(e*31),(e,t)=>cx(.5,.45)(e,t),[1,.5,.24,.12]).lowpass(1700).done(.5),tiger:()=>new $(4.6).growl(0,4.3,(e,t)=>47+26*Math.sin(Math.PI*t)+4*Math.sin(e*40),(e,t)=>cx(.35,.5)(e,t),.5,[210,520,1150]).tone(0,4.2,34,(e,t)=>.5*Math.sin(Math.PI*t)).done(.95),dragon:()=>new $(7).growl(0,6.8,(e,t)=>30+16*Math.sin(Math.PI*t)+2*Math.sin(e*9),(e,t)=>Math.sin(Math.PI*t)**.8,.3,[130,310,760]).tone(0,6.6,(e,t)=>96+46*Math.sin(Math.PI*t)+3*Math.sin(e*17),(e,t)=>.35*Math.sin(Math.PI*t)**2,[1,.5,.3]).done(.95),bell2:()=>new $(3).hit(0,lx(86),dx).done(.4),deer:()=>new $(1.8).tone(0,1.6,(e,t)=>720+260*Math.sin(Math.PI*t)+14*Math.sin(e*50),cx(.1,.5),[1,.4,.2]).lowpass(2400).done(.35),chitter:()=>{let e=new $(1.9);for(let t=0;t<46;t++)e.hiss(t*.036+Math.random()*.02,.03,1500+Math.random()*3e3,3,(e,n)=>(1-n)*(.4+.6*Math.sin(t/14.6)));return e.done(.5)},scuttle:()=>{let e=new $(3);for(let t=0;t<90;t++)e.hiss(t*.029+Math.random()*.02,.025,700+Math.random()*1300,2,(e,n)=>(1-n)*Math.sin(Math.PI*t/90));return e.growl(0,2.8,38,(e,t)=>.5*Math.sin(Math.PI*t),.4,[160,420]),e.done(.75)},weep:()=>{let e=new $(3.2);for(let t=0;t<5;t++)e.tone(t*.42,.4,(e,n)=>620-40*t+120*(1-n)+12*Math.sin(e*44),(e,n)=>(1-t*.12)*cx(.05,.6)(e,n),[1,.6,.35,.16]);return e.hiss(0,2.6,1400,2,(e,t)=>.12*(1-t)),e.lowpass(2600).done(.45)},screech:()=>new $(1.3).growl(0,1.2,(e,t)=>900+700*Math.sin(Math.PI*t)+90*Math.sin(e*160),cx(.02,.5),.35,[1700,2900,4100]).done(.7),whisper:()=>{let e=new $(3.4);for(let t=0;t<11;t++){let n=t*.27+Math.random()*.08;e.hiss(n,.22,900+Math.random()*2600,3.4,(e,t)=>Math.sin(Math.PI*t)*(.3+Math.random()*.02))}return e.done(.35)},giggle:()=>{let e=new $(1.5);for(let t=0;t<6;t++)e.tone(t*.17,.12,(e,n)=>760+t%2*130-160*n,cx(.02,.5),[1,.35,.2]);return e.done(.3)},heart:()=>{let e=new $(1.5);for(let[t,n]of[[0,1],[.27,.7]])e.tone(t,.42,e=>44+26*Math.exp(-e*22),e=>n*Math.min(1,e*60)*Math.exp(-e*10),[1,.3]);return e.done(.95)},laugh:()=>{let e=new $(4);for(let t=0;t<9;t++)e.growl(t*.36,.3,82-t*2,cx(.04,.5),.12,[320,700]);return e.done(.6)},horn:()=>new $(6.4).tone(0,6.2,e=>73*(1+.006*Math.sin(e*5))*(.94+.06*Math.min(1,e*2)),(e,t)=>Math.sin(Math.PI*t)**.55,[1,.8,.62,.42,.3,.2,.12]).tone(0,6.2,73.8,(e,t)=>.6*Math.sin(Math.PI*t)**.6,[1,.7,.5,.3]).lowpass(900).done(.8),march:()=>{let e=new $(1.25);for(let t=0;t<22;t++){let t=.02+Math.random()*.09;e.tone(t,.3,58+Math.random()*30,e=>.4*Math.exp(-e*20)),e.hiss(t,.14,500+Math.random()*1200,1.2,e=>.25*Math.exp(-e*30))}for(let t=0;t<7;t++)e.hit(.6+Math.random()*.3,1600+Math.random()*1800,[[1,.05,.05],[2.6,.03,.03]]);return e.done(.6)},drip:()=>new $(.5).tone(0,.3,e=>900+1500*e*4,e=>Math.exp(-e*26)).done(.3),xiao:()=>{let e=new $(4.2),t=lx(62);return e.tone(0,4,e=>t*(1+.008*Math.sin(e*30)*Math.min(1,Math.max(0,e-.5)))*(.975+.025*Math.min(1,e*9)),(e,t)=>Math.min(1,e/.14)*(1-t)**.7,[1,.36,.2,.05,.03]),e.hiss(0,4,t*2,3,(e,t)=>.12*Math.min(1,e/.05)*(1-t)),e.done(.6)},qin:()=>new $(6).pluck(0,lx(50),1,.9988,.28).hiss(0,.03,900,1,(e,t)=>.3*(1-t)).lowpass(3400).done(.7),zhong:()=>new $(6).hit(0,lx(62),dx).done(.6),bow:()=>{let e=new $(4.4),t=lx(62);return e.growl(0,4.2,e=>t*(1+.009*Math.sin(e*35)*Math.min(1,e*1.4))*(.97+.03*Math.min(1,e*7)),(e,t)=>Math.min(1,e/.2)*Math.min(1,(1-t)*3),.012,[420,900,1900]),e.done(.5)},pad:()=>{let e=new $(9),t=lx(50);for(let n of[-.006,0,.0065])e.tone(0,9,e=>t*(1+n+.0012*Math.sin(e*2+n*900)),.3,[1,.5,.3,.16,.12,.06,.05]);return e.hiss(0,9,t*4,4,.1),e.lowpass(900).done(.5,1.5)},choir:()=>{let e=new $(9),t=lx(50);for(let n of[-.007,0,.006,.011])e.growl(0,9,e=>t*(1+n+.006*Math.sin(e*(4.6+n*90))),.3,.008,[430,820,2500]);return e.lowpass(1800).done(.5,1.5)},wind:()=>new $(9).hiss(0,9,e=>330+130*Math.sin(e*.9)+60*Math.sin(e*2.3),1.1,e=>.8+.2*Math.sin(e*1.7)).hiss(0,9,130,.7,.9).done(.7,1.5),howlwind:()=>new $(9).hiss(0,9,e=>900+300*Math.sin(e*1.3)+130*Math.sin(e*3.1),12,e=>.6+.4*Math.sin(e*.8)).hiss(0,9,e=>1500+260*Math.sin(e*.9+2),14,e=>.3+.3*Math.sin(e*1.3+1)).done(.6,1.5),deep:()=>{let e=new $(10);return e.hiss(0,10,e=>70+16*Math.sin(e*.6),2,1).tone(0,10,e=>36.7+.3*Math.sin(e*.8),.5,[1,.5,.25]),e.done(.7,1.5)},fire:()=>{let e=new $(5).hiss(0,5,260,.6,.5);for(let t=0;t<60;t++)e.hiss(Math.random()*4.8,.02,1200+Math.random()*3e3,1.6,(e,t)=>(1-t)*(.3+Math.random()*.01));return e.done(.5,.6)}},mx=[[0,69,`xiao`,.9],[1.5,72,`xiao`,.8],[2,74,`xiao`,1],[5,77,`xiao`,.9],[6.5,74,`xiao`,.7],[7,72,`xiao`,.9],[10,69,`xiao`,.8],[11,67,`xiao`,.8],[12,62,`xiao`,.9],[0,38,`qin`,.9],[1,45,`qin`,.5],[2,50,`qin`,.5],[5,34,`qin`,.9],[6,46,`qin`,.5],[10,36,`qin`,.8],[11,43,`qin`,.5],[12,38,`qin`,.9],[13,50,`qin`,.4]],hx=[62,65,67,69,72,74,77,79],gx=[`wind`,`howlwind`,`deep`,`slide`],_x=`flap.zhong.scuttle.xiao.qin.pad.lampon.boom.gust.bell.gong.drip.bump.ignite.heart.screech.choir.horn.door.crack.found.cry.coin.chime.splash.grind`.split(`.`),vx=class{ac=null;muted=!1;raw=new Map;bufs=new Map;master;dry;wet;low;loops=new Map;verb;tuneEnd=0;musicG;playing=!1;full=!1;legs=0;drop=4;lone=20;constructor(){try{this.muted=localStorage.getItem(`ytg-mute`)===`1`}catch{}try{let e=new Worker(new URL(new URL(`worker-CLdDvB0m.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=t=>{this.raw.set(t.data.n,t.data.d),this.raw.size>=gx.length+_x.length&&e.terminate()},e.onerror=()=>{},e.postMessage([...gx,..._x])}catch{}}start(){if(this.ac){this.ac.resume();return}let e=window.AudioContext??window.webkitAudioContext,t;if(!e)return;try{t=new e({latencyHint:`interactive`})}catch{return}this.ac=t,this.master=t.createGain();let n=t.createDynamicsCompressor();n.threshold.value=-10,n.ratio.value=7,n.attack.value=.003,n.release.value=.22,this.low=t.createBiquadFilter(),this.low.type=`lowpass`,this.low.frequency.value=18e3,this.master.connect(this.low).connect(n).connect(t.destination),this.dry=t.createGain(),this.dry.connect(this.master),this.musicG=t.createGain(),this.musicG.gain.value=.75,this.musicG.connect(this.master),this.verb=t.createConvolver(),this.wet=t.createGain(),this.wet.gain.value=.2,this.verb.connect(this.wet).connect(this.master);let r=Math.floor(t.sampleRate*4.5),i=t.createBuffer(2,r,t.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e),n=0;for(let e=0;e<r;e++){let i=e/r,a=.62*(1-i)+.05;n+=(Math.random()*2-1-n)*a,t[e]=n*Math.exp(-i*6)*Math.min(1,e/500)}}this.verb.buffer=i,this.master.gain.value=0;for(let[e,t,n]of[[`wind`,`wind`,1],[`rush`,`wind`,1.9],[`howl`,`howlwind`,1],[`deep`,`deep`,1],[`slide`,`slide`,.8]])this.loop(e,t,n);this.master.gain.setTargetAtTime(this.muted?0:.9,t.currentTime,.5)}mute(e=!this.muted){this.muted=e;try{localStorage.setItem(`ytg-mute`,e?`1`:`0`)}catch{}this.ac&&this.master.gain.setTargetAtTime(e?0:.9,this.ac.currentTime,.08)}hold(e){this.ac&&(e?this.ac.suspend():this.ac.resume())}buf(e){let t=this.bufs.get(e);if(!t){let n=this.raw.get(e)??px[e]().d;(t=this.ac.createBuffer(1,n.length,ax)).getChannelData(0).set(n),this.bufs.set(e,t),this.raw.set(e,n)}return t}loop(e,t,n){let r=this.ac,i=r.createBufferSource(),a=r.createGain();i.buffer=this.buf(t),i.loop=!0,i.playbackRate.value=n,a.gain.value=0,i.connect(a).connect(this.dry),i.start(),this.loops.set(e,{src:i,g:a,want:0,rate:n})}level(e,t,n=.4,r=0){let i=this.loops.get(e);i&&this.ac&&this.ac.state===`running`&&((Math.abs(i.want-t)>.004||t===0&&i.want>0)&&(i.want=t,i.g.gain.setTargetAtTime(t,this.ac.currentTime,n)),r&&Math.abs(r/i.rate-1)>.02&&(i.rate=r,i.src.playbackRate.setTargetAtTime(r,this.ac.currentTime,.25)))}play(e,t=1,n={}){let r=this.ac;if(!r||r.state!==`running`)return;let i=r.createBufferSource(),a=r.createGain();i.buffer=this.buf(e),i.playbackRate.value=n.rate??1,a.gain.value=t;let o=a;if(n.pan&&r.createStereoPanner){let e=r.createStereoPanner();e.pan.value=K(n.pan,-1,1),a.connect(e),o=e}i.connect(a),o.connect(n.music?this.musicG:this.dry);let s=n.wet??.3;if(s>0){let e=r.createGain();e.gain.value=s,o.connect(e).connect(this.verb)}i.start(r.currentTime+(n.at??0))}wetness=0;room(e){this.ac&&Math.abs(e-this.wetness)>.02&&(this.wetness=e,this.wet.gain.setTargetAtTime(e,this.ac.currentTime,.4))}quiet(){for(let e of[`wind`,`rush`,`howl`,`slide`,`deep`])this.level(e,0,.8)}note(e,t,n,r=0){this.play(e,n,{rate:2**((t-(e===`xiao`?62:50))/12),at:r,wet:.9,music:!0})}phrase(e=1,t=!1){let n=this.ac;if(!n||n.currentTime<this.tuneEnd)return;let r=1.05;for(let[t,n,i,a]of mx)this.note(i,n,e*a*(i===`xiao`?.34:.42),.3+t*r);for(let t of[38,45,50])this.play(`pad`,.1*e,{rate:2**((t-50)/12),at:.3,wet:.6,music:!0});if(t){for(let t of[50,57,62])for(let n of[0,7.6])this.play(`choir`,.13*e,{rate:2**((t-50)/12),at:.3+n*r,wet:.8,music:!0});for(let[t,n]of[[0,62],[2,69],[5,58],[7,70],[10,60],[12,62]])this.play(`zhong`,.12*e,{rate:2**((n-62)/12),at:.3+t*r,wet:.9,music:!0})}this.tuneEnd=n.currentTime+17*r,this.lone=22}music(e,t=!1){this.playing=e&&t,this.full=t;let n=this.ac;n&&(this.musicG.gain.setTargetAtTime(e?.75:0,n.currentTime,e?.3:1.2),e&&this.phrase(1,t))}tick(e){if(this.ac){if(this.playing)this.phrase(1,this.full);else if(this.lone-=e,this.lone<0){this.lone=13+Math.random()*14;let e=hx[Math.floor(Math.random()*5)];Math.random()<.55?this.note(`qin`,e-24,.24):(this.note(`xiao`,e+7,.11),this.note(`xiao`,e+5,.09,1.4))}}}flap(e){this.play(`flap`,.16+.22*e,{rate:.85+Math.random()*.2,wet:.12})}hollow(){this.ac&&(this.quiet(),this.room(.55),this.musicG.gain.value=.75,this.level(`deep`,.18,1.6),this.level(`howl`,.03,2),this.play(`lampon`,.35,{wet:.6}))}under(e,t,n){let r=K((e-12)/30),i=J(-90,-260,t.y);this.level(`wind`,.05+.11*r+.05*i),this.level(`rush`,.01+.17*r*r,.3,1.4+r*.7),this.level(`howl`,.022+.075*i,1.2,1-.25*i),this.room(.45+.35*i+.2*n),this.drop-=.016,this.drop<0&&(this.drop=2.5+Math.random()*6,this.play(`drip`,.05+Math.random()*.07,{rate:.7+Math.random()*.7,wet:1,pan:Math.random()*2-1}))}giant(e,t){this.level(`slide`,.62*e*e,.5,.52),this.level(`deep`,.18+.42*e,.6),this.legs-=.016,e>.12&&this.legs<0&&(this.legs=.75+Math.random()*.3,this.play(`scuttle`,.5*e,{rate:.55+Math.random()*.12,pan:t*.7,wet:.7}))}from={e:{x:0,y:0,z:0},rx:1,rz:0};ear(e,t){let n=this.from;n.e.x=e.x,n.e.y=e.y,n.e.z=e.z,n.rx=Math.cos(t),n.rz=-Math.sin(t)}at(e,t,n,r={}){let i=this.from,a=t.x-i.e.x,o=t.y-i.e.y,s=t.z-i.e.z,c=Math.hypot(a,o,s),l=n/(1+(c/(r.reach??22))**1.5);l<.008||this.play(e,l,{rate:r.rate,wet:(r.wet??.4)*(1+c/90),at:(r.at??0)+c/900,pan:.85*(a*i.rx+s*i.rz)/Math.max(8,c)})}lastFire=0;catch(e){let t=performance.now();t-this.lastFire<55||(this.lastFire=t,this.at(`ignite`,e,.34,{rate:.75+Math.random()*.5,wet:.5}))}lamp(e,t){let n=hx[(t*2+(t>>3))%8];this.at(`zhong`,e,.3,{rate:2**((n-62)/12)*(t%16>11?2:1),wet:.8}),this.at(`lampon`,e,.14,{rate:1.4})}row(){[62,69,74,81].forEach((e,t)=>this.play(`zhong`,.2,{rate:2**((e-62)/12),at:.1+t*.09,wet:1}))}cry(){let e=.94+Math.random()*.12;this.play(`cry`,.42,{rate:e,wet:.5}),this.play(`cry`,.13,{rate:e,at:.42,wet:1}),this.play(`cry`,.06,{rate:e*.99,at:.95,wet:1})}wing(e){let t=performance.now();t-this.lastWing<160||(this.lastWing=t,this.at(`gust`,e,.12,{rate:1.7+Math.random()*.5,wet:.8,reach:60}),this.at(`chime`,e,.14,{rate:[1,1.189,1.335,1.498,1.782][Math.floor(Math.random()*5)]*.5,wet:1,reach:60}))}lastWing=0;bell(e,t){this.at(`bell`,e,.1+.3*t,{rate:.75+Math.random()*.35,wet:1,reach:50})}chime(e,t){let n=hx[Math.floor(t*7.99)]+12;this.at(`chime`,e,.22,{rate:2**((n-74)/12),wet:1,reach:40})}coins(e){this.play(`coin`,.1+.16*e,{rate:.8+Math.random()*.5,wet:.35,pan:Math.random()-.5})}splash(e){this.play(`splash`,.06+.16*e,{rate:.8+Math.random()*.5,wet:.4})}grind(e=1){this.play(`grind`,.5*e,{rate:.8,wet:.8})}door(){this.play(`door`,.6,{rate:1.1,wet:.8}),this.play(`choir`,.14,{rate:.8,at:.6,wet:1})}great(e){let t=[0,2,3,5,7,8,10,12][Math.min(7,e)];this.play(`ignite`,.9,{rate:.55,wet:.7}),this.play(`boom`,.55,{rate:.75,wet:.5}),this.play(`gust`,.45,{rate:1.1,at:.05}),[50,57,62,69,74].forEach((e,n)=>this.play(`zhong`,.3-n*.03,{rate:2**((e+t-62)/12),at:.12+n*.13,wet:.95})),this.play(`gong`,.22,{rate:.8,at:.1,wet:1}),this.phrase(.6+.04*e,e>=5)}awake(){this.play(`gong`,.7,{rate:.6,wet:1}),this.play(`boom`,.6,{rate:.7});for(let e of[50,57,62,66])this.play(`choir`,.18,{rate:2**((e-50)/12),at:.8,wet:1})}horn(){this.play(`horn`,.75,{rate:.8,wet:1}),this.play(`horn`,.45,{rate:1.2,at:1.4,wet:1})}gate(){this.play(`door`,.9,{rate:.85,at:.7,wet:.8}),this.play(`boom`,1,{rate:.6,at:.8,wet:.7}),this.play(`gong`,.6,{rate:.5,at:7,wet:1})}birds(){for(let e=0;e<6;e++)this.play(`screech`,.1+Math.random()*.08,{rate:.75+Math.random()*.5,at:e*.22+Math.random()*.2,pan:Math.random()*2-1,wet:.9});for(let e=0;e<9;e++)this.play(`flap`,.35,{rate:.6+Math.random()*.5,at:e*.12,pan:Math.random()*2-1})}heart(e){this.play(`heart`,e,{wet:.5})}bump(e=1){this.play(`bump`,.12+.4*e,{rate:.85+Math.random()*.3})}white(){this.play(`gust`,.7,{rate:.8});for(let e of[50,57,62,66])this.play(`choir`,.2,{rate:2**((e-50)/12),wet:1})}dawn(){this.quiet(),this.room(.25),this.tuneEnd=0,this.music(!0,!0)}open(e){let t=K((e-20)/60);this.level(`wind`,.16),this.level(`rush`,.02+.3*t*t,.3,1.5+t),this.level(`howl`,.03+.05*t),this.level(`deep`,0),this.level(`slide`,0)}},yx=new B,bx=new B,xx=new B,Sx=new U(1,.66,.3),Cx=new U(.55,.78,1),wx=new U(1,.9,.72),Tx=900,Ex=class{r;hol;on=!1;k=0;scene=new Ti;cam=new pu(42,1,5,9e3);rt=new dr(4,4,{type:v,format:E,minFilter:c,magFilter:c,depthBuffer:!1});out;yaw=0;pitch=.6;far=1500;want=1500;at=new B;aim=new B;a=new Float32Array(Tx*4);c=new Float32Array(Tx*4);A;C;g;n=0;uVP={value:new H};uEye={value:new B};uRes={value:new z};uK={value:0};uT={value:0};trail=null;bird=new B;dir=new B;still=9;constructor(e,t){this.r=e,this.hol=t;let n={...t0,uVP:this.uVP,uEye:this.uEye,uT:this.uT,uK:this.uK},r=(e,t,r={})=>new ul({glslVersion:xt,side:2,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,uniforms:{...n,...r},vertexShader:e,fragmentShader:t}),i=`${Z}
uniform vec3 uEye; uniform float uT, uK; in vec3 vP, vN; flat in vec4 vF; out vec4 o; void main(){ vec3 V = normalize(uEye - vP); float nv = abs(dot(normalize(vN), V)), rim = pow(1. - nv, 2.6); float h = vP.y / 24., l = abs(fract(h) - .5) / fwidth(h), line = 1. - smoothstep(.4, 1.3, abs(l - .5 / fwidth(h) + 0.)); line = 1. - smoothstep(.35, 1.2, min(fract(h), 1. - fract(h)) / fwidth(h)); line *= smoothstep(.35, .12, fwidth(h)); float lit = vF.w; vec3 c = mix(vec3(.050, .115, .200), vF.rgb * .62, lit) * (rim * mix(.42, .85, lit) + .020 + line * mix(.10, .22, lit)); o = vec4(c * uK, 1.); }`,a=r(`${Z}
${n0}in vec3 position; in vec4 normal, aW; out vec3 vP, vN; flat out vec4 vF; void main(){ vP = position; vN = normal.xyz; int z = int(aW.y + .5); vF = vec4(uFireC[z].rgb, clamp(burns(z, aW.x * 3.), 0., 1.)); if (uZone[z].x < 0. && uZone[z].y > 9000.) vF.w = 0.; gl_Position = uVP * vec4(position, 1.); }`,i);for(let e of t.rock.list){let t=new nc(e.geometry,a);t.frustumCulled=!1,this.scene.add(t)}for(let e of t.palace.all){let t=new nc(e.far.geometry,r(`${Z}
in vec3 position, normal; uniform mat4 modelMatrix; uniform float uSize; uniform float uLit[9]; out vec3 vP, vN; flat out vec4 vF; void main(){ vP = (modelMatrix * vec4(position * uSize, 1.)).xyz; vN = mat3(modelMatrix) * normal; vF = vec4(1., .50, .20, uLit[${e.put[6]}] * .9); vF.rgb *= .42; gl_Position = uVP * vec4(vP, 1.); }`,i.replace(`line * mix(.10, .22, lit)`,`.0`),{uSize:e.far.material instanceof ul?e.far.material.uniforms.uSize:{value:1},uLit:e.far.material.uniforms.uLit}));t.matrixAutoUpdate=!1,t.matrix.copy(e.far.matrix),t.frustumCulled=!1,this.scene.add(t)}let o=this.g=new hu;o.setAttribute(`position`,new W(new Float32Array([-1,-1,1,-1,1,1,-1,1]),2)),o.setIndex([0,1,2,0,2,3]),o.boundingSphere=new fo(yx.set(0,0,0),9e3),this.A=new oc(this.a,4).setUsage(bt),this.C=new oc(this.c,4).setUsage(bt),o.setAttribute(`iA`,this.A),o.setAttribute(`iC`,this.C);let s=new nc(o,r(`${Z}
in vec2 position; in vec4 iA, iC; out vec2 vQ; flat out vec4 vC; flat out float vA; uniform vec2 uPix; void main(){ vec4 c = uVP * vec4(iA.xyz, 1.); vQ = position; vC = iC; float s = floor(iA.w), an = fract(iA.w) * 6.2832; vA = an; gl_Position = vec4(c.xy / c.w + position * s / uPix * 2., 0., 1.); if (c.w < 1.) gl_Position = vec4(2.); }`,`${Z}
uniform float uT, uK; in vec2 vQ; flat in vec4 vC; flat in float vA; out vec4 o; void main(){ int k = int(vC.w + .5); float r = length(vQ), px = fwidth(r); vec3 c = vec3(0.); if (r > 1.) discard; float fade = smoothstep(1., .6, r);
        if (k == 0) { float a = r; c = vC.rgb * (exp(-a * a * 9.) * 1.3 + exp(-a * a * 90.) * 5.) * fade + vC.rgb * smoothstep(px * 1.6, 0., abs(r - .46)) * .7; }
        else if (k == 1) { float b = .55 + .45 * sin(uT * 2.2), q = fract(uT * .45); c = vC.rgb * (smoothstep(px * 1.8, 0., abs(r - .42)) * 1.0 + smoothstep(px * 1.6, 0., abs(r - .42 - .5 * q)) * (1. - q) * .8 + exp(-r * r * 160.) * 2.6 * b); }
        else if (k == 2) { vec2 q = vec2(abs(vQ.x), vQ.y); float d = max(q.x - .34, abs(q.y) - .5), f = smoothstep(px * 1.8, 0., abs(d)) + smoothstep(px * 1.4, 0., q.x) * step(abs(q.y), .5) + exp(-r * r * 6.) * .6; c = vC.rgb * f * fade; }
        else if (k == 3) { float cs = cos(vA), sn = sin(vA); vec2 q = vec2(cs * vQ.x + sn * vQ.y, -sn * vQ.x + cs * vQ.y) * 2.2; float w = abs(q.y) - (.62 - q.x) * .42, b = -.55 - q.x + abs(q.y) * -.55, d = max(max(w, b), -q.x - .62 + .0); d = max(w, -(q.x + .55 - .45 * (1. - abs(q.y) / .5))); float pu = fract(uT * .8); c = vC.rgb * (smoothstep(px * 2., -px * 2., d) * 3. + exp(-r * r * 7.) * .45 + smoothstep(px * 2., 0., abs(r - pu * .95)) * (1. - pu) * .9); }
        else c = vC.rgb * exp(-r * r * 5.) * fade;
        o = vec4(c * uK, 1.); }`,{uPix:this.uRes}));s.frustumCulled=!1,s.renderOrder=5,this.scene.add(s),this.out=new l0(`out vec4 o; uniform sampler2D tIn; uniform float uK; uniform vec2 uRes; float h(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); } void main(){ vec3 c = vec3(0.), b = vec3(0.); c = texture(tIn, vUv).rgb; vec2 px = 1. / uRes; for (int i = 0; i < 12; i++) { float a = float(i) * 2.4, r = 2.5 * sqrt(float(i) + 1.) * 2.4; b += max(texture(tIn, vUv + vec2(cos(a), sin(a)) * r * px).rgb - .5, 0.); } c += b / 12. * .8; vec2 q = vUv * 2. - 1.; c += vec3(.0045, .0075, .0125) * (1.3 - dot(q, q) * .5); c = 1. - exp(-c * 1.35); c *= smoothstep(2.3, .6, dot(q, q)); c = pow(c, vec3(1. / 2.2)); o = vec4(c * uK + (h(gl_FragCoord.xy) - .5) / 255., 1.); }`,{tIn:{value:this.rt.texture},uK:this.uK,uRes:{value:this.uRes.value}}),e.domElement.addEventListener(`wheel`,e=>{this.on&&(e.preventDefault(),this.want=K(this.want*Math.exp(K(e.deltaY,-120,120)*.0016),200,2700))},{passive:!1})}open(e,t,n){this.on=!0,this.bird.copy(e),this.dir.copy(n),this.yaw=t,this.pitch=.62,this.far=210,this.want=2050,this.at.copy(e),this.aim.copy(e).lerp(yx.set(-40,-230,40),.72),this.still=0,this.trail=null;let r=this.hol,i=r.gateOpen?null:r.next(e),a=r.gateOpen?r.nav.route(e,yx.set(y1.x,y1.y+40,y1.z+40)).p:i?.p;a&&a.length>1&&(this.trail=new C2(a,12))}close(){this.on=!1}put(e,t,n,r,i,a=0){if(this.n>=Tx)return;let o=this.n++*4;this.a[o]=e.x,this.a[o+1]=e.y,this.a[o+2]=e.z,this.a[o+3]=Math.floor(t)+a,this.c[o]=n.r*r,this.c[o+1]=n.g*r,this.c[o+2]=n.b*r,this.c[o+3]=i}update(e,t,n,r){this.k=this.on?Math.min(1,this.k+e*3.2):Math.max(0,this.k-e*5),this.uK.value=J(0,1,this.k),this.uT.value+=e,Math.abs(t[0])+Math.abs(t[1])+Math.abs(r)>.001?this.still=0:this.still+=e,this.yaw-=t[0]*.9-r*e*1.2-(this.still>4?e*.05:0),this.pitch=K(this.pitch+t[1]*.8,-.25,1.45),this.want=K(this.want*Math.exp(-n*e*1.3),200,2700),this.far=Y(this.far,this.want,this.far<900?3.2:5,e);let i=J(1500,300,this.want);xx.copy(this.aim).lerp(this.bird,i),this.at.lerp(xx,1-Math.exp(-3*e))}draw(e,t){let n=this.r,r=this.cam;(this.rt.width!==e||this.rt.height!==t)&&this.rt.setSize(e,t),r.aspect=e/t,r.fov=e<t?62:42,r.updateProjectionMatrix(),yx.set(Math.sin(this.yaw)*Math.cos(this.pitch),Math.sin(this.pitch),Math.cos(this.yaw)*Math.cos(this.pitch)).multiplyScalar(this.far*(e<t?K(.83*t/e,1,2):1)).add(this.at),r.position.copy(yx),r.up.set(0,1,0),r.lookAt(this.at),r.updateMatrixWorld(),this.uVP.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this.uEye.value.copy(yx),this.uRes.value.set(e,t),this.n=0;let i=this.hol,a=t/1e3,o=this.uT.value;for(let e of i.hearts.great)e.lit?this.put(e.at,46*a,e.c,1,0):this.put(e.at,40*a,Cx,.95,1);for(let e of i.hearts.rows)e.at.forEach((t,n)=>{e.on[n]>=0&&n%2==0&&this.put(t,5*a+1,e.c,.5,5)});if(yx.set(y1.x,y1.y+50,y1.z),this.put(yx,50*a,i.gateOpen?Sx:Cx,i.gateOpen?2.2:.7,2),this.trail){let e=this.trail.length,t=Math.max(16,e/130);for(let n=o*34%t;n<e;n+=t)this.trail.at(n,yx),this.put(yx,5.5*a+1.5,Sx,.9*(.5+.5*Math.sin(n*.03-o*4)),5)}yx.copy(this.bird).project(r),bx.copy(this.bird).addScaledVector(this.dir,40).project(r);let s=Math.atan2((bx.y-yx.y)*t,(bx.x-yx.x)*e)/(Math.PI*2);this.put(this.bird,74*a,wx,1.6,3,K(s-Math.floor(s),1e-4,.9999)),this.g.instanceCount=this.n;for(let e of[this.A,this.C])e.clearUpdateRanges(),e.addUpdateRange(0,this.n*4),e.needsUpdate=!0;let c=n.autoClear;n.autoClear=!0,n.setClearColor(0,1),n.setRenderTarget(this.rt),n.clear(),n.render(this.scene,r),n.autoClear=c,this.out.draw(n,null)}},e5=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 3720" fill="currentColor"><path d="M443 454Q457 442 467 455Q472 460 477 460Q481 460 493 476Q506 491 509 501Q514 510 509 524Q504 539 495 545Q487 547 447 581Q408 615 398 625Q391 634 386 634Q380 634 380 637Q380 641 373 650Q360 664 372 665Q383 665 455 655Q514 646 544 625Q559 616 560 612Q562 608 559 596Q555 584 560 565L564 546L590 545Q609 544 616 546Q623 547 641 559Q665 575 690 599Q715 622 721 643Q730 676 729 707Q728 738 717 746Q711 749 711 753Q711 758 703 764Q695 770 686 773Q670 779 632 746Q593 713 593 695Q593 689 588 686Q583 683 581 673Q580 663 575 663Q570 664 566 674Q562 689 548 706Q535 722 521 732Q505 742 476 753Q446 763 434 763Q420 763 410 770Q401 776 356 778Q304 780 286 770Q269 761 264 732Q261 712 258 711Q253 708 254 694Q256 681 262 675Q270 668 270 661Q270 654 281 647Q293 640 302 628Q311 616 331 593L363 555Q375 541 406 500Q437 458 443 454ZM796 345Q800 342 827 344Q854 346 864 352Q875 357 893 365Q918 376 926 398Q935 420 924 440Q913 459 889 465Q874 468 868 467Q862 466 847 458Q803 434 791 431Q778 428 741 425Q684 422 603 423Q522 424 494 429Q462 432 388 442Q272 458 221 482Q202 492 198 492Q193 492 179 514Q165 536 157 538Q133 545 111 525Q99 516 96 516Q92 516 82 504Q72 492 70 483Q69 474 74 460Q80 446 105 433Q147 413 203 404Q240 396 268 391Q346 375 410 370Q449 365 479 361Q508 357 650 353Q793 350 796 345ZM445 134Q487 128 487 125Q487 121 504 123Q509 123 526 125Q563 129 574 133Q584 136 594 147Q603 154 605 161Q608 168 608 189Q608 210 606 217Q604 223 598 228Q578 243 571 245Q564 247 547 243Q526 239 494 243Q459 246 421 267Q404 277 360 237Q321 199 337 172Q350 149 445 134Z"/><path d="M674 1625Q675 1619 682 1618Q689 1616 715 1618Q742 1620 754 1623Q767 1626 793 1640Q853 1671 882 1720Q890 1732 891 1754Q891 1777 884 1782Q877 1789 877 1793Q877 1797 863 1807Q848 1817 837 1820Q824 1821 813 1817Q803 1810 783 1785Q763 1761 755 1743Q745 1723 706 1685Q668 1647 668 1640Q668 1634 674 1625ZM636 1306Q647 1303 666 1318Q685 1333 689 1350Q695 1361 694 1388Q693 1415 690 1419Q686 1423 682 1451Q673 1515 661 1541Q649 1570 634 1595Q619 1620 608 1626Q603 1630 603 1638Q603 1645 595 1655Q587 1664 562 1682Q518 1715 450 1751Q408 1771 406 1775Q401 1780 387 1785Q374 1791 364 1791Q355 1792 355 1789Q355 1784 377 1762Q400 1740 419 1725Q470 1685 495 1648Q515 1619 526 1607Q536 1595 536 1593Q536 1591 548 1576Q566 1552 577 1522Q587 1493 603 1412Q613 1368 610 1364Q607 1361 612 1344Q617 1326 622 1322Q629 1316 629 1311Q629 1307 636 1306ZM352 1070Q375 1069 414 1068Q453 1068 462 1070Q483 1075 476 1108Q470 1129 461 1135Q452 1141 423 1141Q387 1141 367 1146Q347 1152 333 1151Q319 1149 317 1154Q315 1158 327 1166Q346 1179 350 1189Q355 1199 352 1231Q344 1363 349 1438Q353 1489 353 1505Q353 1521 347 1542Q329 1607 275 1658Q236 1696 215 1703Q194 1709 175 1691Q162 1677 162 1672Q162 1667 150 1653Q138 1639 134 1629Q130 1620 106 1601Q72 1573 77 1558Q79 1553 75 1550Q70 1547 70 1540Q70 1534 76 1534Q80 1534 98 1545Q110 1554 119 1556Q129 1557 155 1557Q195 1557 206 1553Q244 1536 252 1492Q254 1474 258 1462Q262 1449 265 1353Q270 1188 277 1163Q280 1156 279 1155Q277 1154 268 1156Q239 1166 202 1172Q181 1175 169 1180Q158 1185 147 1185Q136 1185 136 1189Q136 1194 125 1194Q116 1194 98 1176Q80 1159 79 1147Q77 1140 80 1136Q83 1132 93 1126Q130 1108 173 1100Q190 1097 203 1094Q216 1089 274 1080Q332 1071 352 1070ZM754 961Q855 958 885 963Q948 977 922 1021Q904 1048 876 1037Q851 1026 800 1024Q750 1023 706 1030Q695 1031 693 1034Q691 1038 693 1051Q696 1069 688 1075Q679 1081 657 1102Q635 1123 620 1132Q615 1137 611 1140Q607 1143 608 1143Q611 1146 634 1141Q664 1134 732 1144Q799 1153 819 1166Q849 1185 845 1205Q839 1236 834 1300Q829 1365 829 1408Q830 1494 829 1520Q828 1545 824 1555Q816 1567 814 1574Q812 1582 799 1584Q787 1586 773 1601Q757 1620 747 1615Q738 1610 736 1582Q734 1559 726 1552Q708 1535 726 1531Q731 1528 732 1506Q733 1483 733 1358V1186L687 1182Q643 1176 628 1182Q614 1188 593 1191Q575 1195 564 1202Q554 1210 558 1218Q562 1226 563 1248Q563 1266 559 1311Q556 1356 551 1361Q549 1365 549 1445Q549 1525 543 1530Q536 1535 536 1542Q536 1549 518 1570Q499 1592 494 1590Q489 1587 479 1567Q463 1520 485 1364Q490 1332 494 1284Q498 1236 495 1233Q493 1231 485 1241Q476 1251 470 1251Q463 1251 465 1244Q466 1241 470 1238Q481 1217 518 1168Q549 1123 574 1085Q594 1049 589 1045Q587 1044 576 1044Q558 1044 536 1053Q515 1061 512 1069Q509 1080 488 1076Q479 1075 459 1059Q440 1042 436 1042Q432 1042 432 1035Q432 1029 426 1029Q414 1029 424 1013Q431 1004 483 995Q535 985 555 980Q572 976 644 969Q717 962 754 961Z"/><path d="M439 2046Q443 2036 447 2035Q452 2035 470 2045Q487 2053 492 2060Q498 2067 504 2088Q511 2114 510 2147L509 2165L558 2163Q590 2161 600 2158Q610 2156 614 2151Q620 2145 623 2145Q627 2145 644 2149Q668 2157 691 2155Q711 2153 720 2157Q729 2161 736 2171Q751 2197 735 2213Q725 2222 721 2231Q718 2236 709 2237Q699 2237 659 2236Q600 2234 553 2234Q513 2234 504 2239Q494 2245 493 2267Q493 2283 515 2327Q536 2371 559 2401Q578 2427 620 2467Q661 2507 699 2536Q740 2568 772 2588Q802 2609 814 2620Q827 2632 844 2640Q861 2649 880 2667Q900 2684 900 2692Q900 2707 874 2712Q824 2723 783 2749L767 2760L744 2748Q722 2737 701 2720Q638 2662 626 2647L592 2611Q569 2586 564 2578Q560 2570 535 2536Q511 2503 507 2490Q475 2424 475 2417Q475 2412 469 2405Q463 2397 460 2397Q458 2397 458 2402Q458 2408 450 2425Q442 2441 438 2451Q422 2485 380 2527Q362 2545 362 2548Q362 2550 346 2565Q330 2580 325 2581Q320 2583 300 2603Q282 2619 250 2642Q218 2665 198 2671Q154 2691 118 2691Q83 2691 117 2668Q118 2667 119 2666Q139 2655 144 2651Q148 2646 150 2646Q152 2646 173 2633Q194 2619 205 2613Q227 2603 261 2565Q294 2527 324 2474Q366 2403 366 2387Q366 2383 368 2379Q372 2377 388 2330Q404 2283 406 2267Q409 2259 407 2258Q405 2257 396 2259Q373 2262 327 2279Q280 2296 271 2303Q262 2312 252 2312Q243 2312 225 2302Q214 2293 211 2289Q208 2284 210 2274Q211 2261 213 2257Q216 2252 227 2245Q267 2225 332 2205Q403 2186 414 2179Q419 2177 421 2165Q423 2154 430 2099Q434 2057 439 2046ZM511 1920Q562 1900 575 1900Q588 1900 603 1923L616 1943L604 1977Q592 2008 589 2010Q587 2013 578 2010Q560 2001 511 2023Q490 2031 458 2027Q383 2020 372 2016Q364 2012 338 2010Q309 2008 295 2005Q280 2001 271 1999Q262 1996 261 1995Q260 1993 261 1989Q263 1980 324 1971Q377 1963 415 1953Q453 1943 511 1920Z"/><path d="M298 3428Q329 3413 364 3404Q399 3396 493 3397Q586 3399 612 3405Q641 3409 667 3418Q694 3428 696 3434Q698 3440 703 3450Q706 3457 701 3471Q696 3484 688 3489Q684 3491 684 3501Q684 3511 679 3515Q674 3520 671 3536Q665 3562 647 3604L632 3640Q627 3652 615 3656L594 3665Q586 3668 567 3669Q554 3670 550 3669Q547 3668 546 3661Q543 3649 526 3646Q510 3642 463 3642Q403 3642 386 3647Q370 3652 365 3668Q362 3679 353 3690Q344 3700 336 3700Q328 3700 317 3685Q306 3670 299 3652Q260 3548 256 3516Q254 3497 259 3471L264 3445ZM541 3447Q517 3444 462 3444Q406 3444 379 3447Q342 3452 323 3461Q305 3470 308 3480Q311 3486 314 3486Q318 3486 318 3509Q318 3532 329 3561Q329 3563 331 3565Q338 3585 348 3587Q358 3590 407 3584Q416 3584 420 3583Q468 3578 507 3578Q534 3578 541 3576Q549 3575 556 3566Q567 3555 575 3526Q583 3498 583 3477Q583 3460 578 3456Q573 3452 541 3447ZM398 2952Q396 2937 385 2907Q374 2877 379 2872Q384 2867 384 2859Q384 2850 392 2844Q399 2839 418 2840Q463 2846 475 2860Q488 2874 488 2919Q488 2957 492 2961Q497 2966 553 2970Q658 2977 732 2998Q756 3005 764 3006Q772 3007 793 3020Q813 3033 837 3047Q857 3057 863 3065Q869 3073 873 3089Q875 3102 865 3113Q856 3124 826 3140Q796 3157 784 3153Q743 3137 709 3140Q672 3144 650 3161Q628 3179 609 3220Q592 3256 588 3259Q583 3261 583 3270Q583 3279 573 3292Q557 3310 543 3314Q530 3318 485 3320Q400 3321 396 3331Q377 3367 362 3348Q354 3336 351 3325Q348 3315 342 3308Q338 3302 326 3266Q315 3229 312 3206Q309 3192 299 3185Q289 3178 293 3166Q298 3155 295 3152Q293 3150 302 3142Q311 3134 311 3125Q311 3119 313 3118Q315 3116 326 3118Q341 3121 359 3113Q378 3105 422 3100Q465 3094 498 3096Q575 3103 580 3109Q582 3113 605 3117Q627 3120 633 3125Q638 3129 645 3129Q651 3129 687 3096Q724 3062 724 3055Q724 3029 546 3015Q485 3011 474 3011Q463 3011 457 3018Q450 3025 441 3026Q432 3027 426 3020Q419 3014 385 3017Q282 3030 246 3055Q228 3068 227 3155Q227 3178 225 3184Q223 3191 211 3203Q189 3223 174 3223Q159 3223 144 3201Q126 3174 127 3127Q127 3107 130 3100Q133 3092 146 3075Q165 3052 186 3019Q207 2986 212 2984Q217 2982 228 2992Q237 3002 247 3000Q256 2999 313 2982Q339 2974 357 2974Q375 2974 387 2971Q397 2969 399 2966Q400 2963 398 2952ZM525 3157Q517 3148 442 3151Q367 3154 358 3164Q354 3167 360 3192Q366 3218 372 3223Q375 3226 375 3238Q375 3249 383 3258Q389 3265 397 3266Q405 3267 444 3263Q489 3259 497 3254Q505 3249 505 3226Q505 3211 524 3171Q529 3160 525 3157Z"/></svg>`,t5=e=>document.querySelector(e),n5=(e,t,n)=>`<svg viewBox="0 0 ${e} ${t}" aria-hidden="true">${n}</svg>`,r5={play:`<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>`,again:`<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.500M4.5 4v4.500H9"/>`,on:`<path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.500a7.8 7.8 0 0 1 0 11"/>`,off:`<path d="M4 9.500v5h3.500L12 18.500v-13L7.5 9.500z"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>`,full:`<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>`,hold:`<path d="M9 5.500v13M15 5.500v13"/>`,map:`<path d="M3.500 6.500l5.500-2 6 2 5.500-2v13l-5.500 2-6-2-5.500 2zM9 4.500v13M15 6.500v13"/>`},i5=(e,t=30)=>`<g><rect x="1" y="1" width="${t}" height="30" rx="6"/><text x="${1+t/2}" y="21">${e}</text></g>`,a5=(e,t,n)=>`<g transform="translate(${e} ${t})">${n}</g>`,o5={look:`<circle cx="24" cy="24" r="4.500" class="f"/><path d="M5 24c6-9 12-12 19-12s13 3 19 12c-6 9-12 12-19 12S11 33 5 24z"/>`,move:`<path d="M24 6v36M6 24h36M18 12l6-6 6 6M18 36l6 6 6-6M12 18l-6 6 6 6M36 18l6 6-6 6"/>`,up:`<path d="M24 40V9M13 20l11-11 11 11"/>`,down:`<path d="M24 8v31M13 28l11 11 11-11"/>`,fast:`<path d="M8 12l12 12L8 36M23 12l12 12-12 12"/>`,cry:`<circle cx="12" cy="24" r="3.500" class="f"/><path d="M20 16a12 12 0 0 1 0 16M27 11a20 20 0 0 1 0 26M34 6a28 28 0 0 1 0 36"/>`,map:`<path d="M6 12l12-5 12 5 12-5v29l-12 5-12-5-12 5zM18 7v29M30 12v29"/>`,mute:`<path d="M8 19v10h7l9 8V11l-9 8zM31 18a8.500 8.500 0 0 1 0 12M36 13a16 16 0 0 1 0 22"/>`,hold:`<path d="M18 11v26M30 11v26"/>`},s5=e=>n5(48,48,o5[e]),c5=a5(32,0,i5(`W`))+a5(0,34,i5(`A`))+a5(32,34,i5(`S`))+a5(64,34,i5(`D`)),l5=(e,t,n,r)=>`<span>${n5(t,n,e)}<i>${s5(r)}</i></span>`,u5=`<div class="keys m">${l5(a5(0,14,`<rect x="13" y="1" width="24" height="36" rx="12"/><path d="M25 8v7"/>`),50,66,`look`)}${l5(c5,96,66,`move`)}${l5(a5(0,34,i5(`Space`,84)),86,66,`up`)}${l5(a5(0,34,i5(`C`)),32,66,`down`)}${l5(a5(0,34,i5(`Shift`,54)),56,66,`fast`)}${l5(a5(0,34,i5(`E`)),32,66,`cry`)}${l5(a5(0,34,i5(`M`)),32,66,`map`)}${l5(a5(0,34,i5(`N`)),32,66,`mute`)}${l5(a5(0,34,i5(`Esc`,44)),46,66,`hold`)}</div>`,d5=`<div class="keys t">${l5(`<circle cx="33" cy="33" r="27" stroke-opacity=".5"/><circle cx="33" cy="22" r="11" class="f"/>`,66,66,`move`)}${l5(`<circle cx="33" cy="33" r="9" class="f"/><path d="M14 26l-7 7 7 7M52 26l7 7-7 7"/>`,66,66,`look`)}${l5(`<circle cx="33" cy="33" r="7" class="f"/><circle cx="33" cy="33" r="16"/><circle cx="33" cy="33" r="25" stroke-opacity=".5"/>`,66,66,`cry`)}</div>`,f5=class{onGo=()=>{};onResume=()=>{};onAgain=()=>{};onMute=()=>!1;onHold=()=>{};onMap=()=>{};lit=!1;hints;hintT=[0,0,0];dot;thumb;px=-99;py=-99;idle=9;named=!1;constructor(e){e.insertAdjacentHTML(`beforeend`,`<button id="go" aria-label="开始"><i class="halo"></i><i class="fl a"></i><i class="fl b"></i><i class="fl c"></i></button><div id="tap" aria-hidden="true"><span class="m">${n5(44,66,`<rect x="6" y="10" width="32" height="46" rx="16"/><path d="M22 10v18M6 28h32"/><path class="f lit" d="M8 26v-1a13 13 0 0 1 12-13v14z"/>`)}</span><span class="t">${n5(66,66,`<circle cx="33" cy="33" r="9" class="f"/><circle class="lit" cx="33" cy="33" r="22"/>`)}</span></div>
      <div id="name" role="heading" aria-level="1" aria-label="云顶天宫">${e5}</div>
      <div class="hint" id="h1">${`<span class="m">`+n5(60,66,`<rect x="16" y="10" width="28" height="44" rx="14" class="sway"/><path class="sway" d="M30 18v7"/><path d="M6 25l-5 7 5 7M54 25l5 7-5 7"/>`)+`</span><span class="m keyed">`+n5(96,66,c5)+`</span><span class="m keyed">`+n5(118,66,a5(0,34,i5(`Space`,84))+`<path d="M104 62V38M97 45l7-7 7 7"/>`)+`</span><span class="m keyed">`+n5(62,66,a5(0,34,i5(`C`))+`<path d="M50 37v24M43 54l7 7 7-7"/>`)+`</span><span class="t">`+n5(90,66,`<circle cx="45" cy="33" r="27" stroke-opacity=".5"/><circle cx="45" cy="33" r="11" class="sway f"/><path d="M9 26l-6 7 6 7M81 26l6 7-6 7"/>`)+`</span>`}</div>
      <div class="hint" id="h2"><span class="m keyed">${n5(56,66,a5(0,34,i5(`Shift`,54)))}</span>${n5(48,66,a5(0,24,o5.fast))}<span class="m keyed" style="margin-left:40px">${n5(32,66,a5(0,34,i5(`E`)))}</span><span class="m">${n5(48,66,a5(0,24,o5.cry))}</span></div>
      <div class="hint" id="h3"><span class="m keyed">${n5(32,66,a5(0,34,i5(`M`)))}</span><span class="glowing">${n5(48,66,a5(0,24,o5.map))}</span></div>
      <div id="dot"></div><div id="thumb"><i></i></div><button id="hold" class="btn" aria-label="暂停">${n5(24,24,r5.hold)}</button><button id="mapb" class="btn" aria-label="地图">${n5(24,24,r5.map)}</button>
      <div id="rest"><div class="row"><button class="btn" data-a="again" aria-label="从头开始">${n5(24,24,r5.again)}</button><button class="btn big" data-a="play" aria-label="继续">${n5(24,24,r5.play)}</button><button class="btn" data-a="mute" aria-label="声音">${n5(24,24,r5.on)}</button><button class="btn" data-a="full" aria-label="全屏">${n5(24,24,r5.full)}</button></div>${u5}${d5}</div>`),this.hints=[`#h1`,`#h2`,`#h3`].map(e=>t5(e)),this.dot=t5(`#dot`),this.thumb=t5(`#thumb`),matchMedia(`(pointer: coarse)`).matches&&document.body.classList.add(`touch`),t5(`#go`).addEventListener(`click`,()=>this.onGo()),t5(`#hold`).addEventListener(`click`,()=>this.onHold()),t5(`#mapb`).addEventListener(`click`,()=>this.onMap());let t={play:()=>this.onResume(),again:()=>this.onAgain(),mute:()=>this.sound(this.onMute()),full:()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{})}};t5(`#rest`).addEventListener(`click`,e=>{let n=e.target.closest(`button`);n?t[n.dataset.a]():(e.target===e.currentTarget||e.target.closest(`.keys`))&&this.onResume()}),document.documentElement.requestFullscreen||t5(`[data-a=full]`).remove(),addEventListener(`pointermove`,e=>{e.pointerType!==`touch`&&(this.px=e.clientX,this.py=e.clientY,this.idle=0,document.body.classList.remove(`touch`))}),addEventListener(`pointerdown`,e=>{document.body.classList.toggle(`touch`,e.pointerType===`touch`)})}load(e){t5(`#go`).style.setProperty(`--k`,String(e))}fail(){t5(`#go`).classList.add(`ready`,`dead`),this.lit=!0,this.onGo=()=>location.reload()}ready(){this.lit=!0,t5(`#go`).classList.add(`ready`),t5(`#tap`).classList.add(`on`),t5(`#go`).focus({preventScroll:!0})}ember(e){t5(`#go`).classList.toggle(`gone`,!e),t5(`#tap`).classList.toggle(`on`,e),document.body.classList.toggle(`play`,!e),t5(`#hold`).classList.toggle(`on`,!e),t5(`#mapb`).classList.toggle(`on`,!e);for(let e of this.hints)e.classList.remove(`on`);this.name(!1),e?this.hintT.fill(0):t5(`#go`).blur()}name(e,t=!1){if(e===this.named)return;this.named=e;let n=t5(`#name`);e&&n.classList.toggle(`side`,t),n.classList.toggle(`on`,e)}rest(e,t){t5(`#rest`).classList.toggle(`on`,e),document.body.classList.toggle(`play`,!e),this.sound(t),e?t5(`[data-a=play]`).focus({preventScroll:!0}):document.activeElement?.blur()}sound(e){t5(`[data-a=mute]`).innerHTML=n5(24,24,e?r5.off:r5.on)}update(e,t,n,r,i=0,a=!1){let o=this.hintT,s=r&&t>1.5&&(n.used.look<.6||n.used.move<1.2)&&o[0]<8,c=r&&!s&&t>9&&(n.used.fast<.4||n.used.cry<1&&!n.touch)&&o[1]<6;[s,c,r&&!s&&!c&&i>0&&t>14&&!a&&o[2]<9].forEach((t,n)=>{t&&(o[n]+=e),this.hints[n].classList.toggle(`on`,t)}),this.idle+=e;let l=n.finger;this.dot.style.opacity=r&&!n.touch&&this.idle<2.5?`0.55`:`0`,this.dot.style.transform=`translate(${this.px}px, ${this.py}px)`,this.thumb.style.opacity=l&&r?`1`:`0`,l&&(this.thumb.style.transform=`translate(${l.x}px, ${l.y}px)`,this.thumb.firstElementChild.style.transform=`translate(${l.dx*40}px, ${l.dy*40}px)`)}},p5=document.getElementById(`c`),m5=new f5(document.getElementById(`ui`));(async function(){let e=new m_({canvas:p5,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`}),t=new f0(e),n=new pu(60,1,.3,6e4),r=new __(l8),i=new __(rx),a=new v_(p5),o=new vx,s=new u8(e,t),c=0;r.on=e=>{c=Math.max(c,e),m5.load(c*.9)},await s.load(r),r.drop();let l=new g0(s.bird),u=new ix(e,t,s.bird,s.drift,s.fire);l.onBeat=e=>o.flap(e);let d=`ember`,f=!1,p=0,m=!1,h=0,g=new Ex(e,s),_=(e,t)=>{d===`out`?(u.update(e,l,t,n,o),u.done&&S(!0)):(s.update(e,l,t,n,o),s.done&&d===`under`&&(d=`cross`,v()))},v=async()=>{await new Promise(e=>setTimeout(e,60));try{await u.load(i,s.tex),x()}catch(e){console.error(e),S(!0);return}s.show(!1),u.begin(l,60+s.hearts.count),d=`out`,p=0},y=e=>{t.resize(innerWidth,innerHeight);let r=innerWidth/innerHeight,i=n.fov;n.aspect=r,r<1.25&&(n.fov=Math.min(96,Math.atan(Math.tan(i*Math.PI/360)*Math.min(1.9,(1.25/r)**.62))*360/Math.PI)),n.updateProjectionMatrix(),n.fov=i,n.updateMatrixWorld(),X.uCam.value.copy(n.position),X.uVP.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),d===`out`?(s.drift.update(e),u.draw(n)):s.draw(n,e),t.render(n)},b=e=>{e===g.on||e&&(d!==`under`||s.phase!==`free`||f)||(e?(m=!0,g.open(l.pos,l.eyeYaw,l.view(n.position.clone())),o.play(`gust`,.1,{rate:1.6}),s.name=!1,m5.name(!1)):g.close(),a.take())},x=()=>{for(let e of[t.scene,t.over])e.traverse(e=>{let t=e.geometry;t&&!t.boundingSphere&&(t.boundingSphere=new fo)})},S=e=>{e&&s.forget(),u.ready&&u.show(!1),d=`ember`,s.begin(l),t.cut(),a.enabled=!1,a.used={look:0,move:0,fast:0,cry:0},o.quiet(),o.music(!1),m5.ember(!0)},C=()=>{d===`ember`&&!f&&m5.lit&&(d=`under`,o.start(),s.start(o),a.enabled=!0,a.lock(),m5.ember(!1),i.ahead())},w=e=>{e===f||e&&(d===`ember`||d===`cross`)||(f=e,g.on=!1,g.k=0,a.reset(),a.enabled=!e,e?a.unlock():a.lock(),o.hold(e),m5.rest(e,o.muted),p=0)},T=e=>{a.update(e),a.hit.mute&&(o.mute(),m5.sound(o.muted)),a.hit.menu&&g.on?b(!1):a.hit.menu&&performance.now()-h>400?w(!f):a.hit.map?b(!g.on):a.hit.cry&&g.on?b(!1):a.hit.go&&!f&&C(),(g.on||g.k>0)&&(a.hit.cry=!1,g.update(e,a.take(),a.fwd,a.side),g.on)?(a.clear(),m5.update(e,s.flown,a,!1)):f||d===`cross`?a.clear():(X.uTime.value+=e,_(e,a),a.clear(),o.tick(e),m5.name(d===`out`?u.name:s.name,d===`out`),m5.update(e,s.flown,a,d===`under`&&s.phase===`free`,s.zones.rooms,m))};m5.onGo=C,m5.onHold=()=>w(!0),m5.onMap=()=>b(!g.on),m5.onResume=()=>w(!1),m5.onAgain=()=>{w(!1),S(!0)},m5.onMute=()=>(o.mute(),o.muted);let E=e.getContext(),D=new Uint8Array(4),O=e=>{let t=[];for(let n=0;n<e;n++){let e=performance.now();y(1/60),E.readPixels(0,0,1,1,E.RGBA,E.UNSIGNED_BYTE,D),t.push(performance.now()-e)}return t.sort((e,t)=>e-t)[e>>1]},k=()=>{t.tier>0?t.setTier(t.tier-1):t.scale=Math.max(.5,t.scale*.84)},A=[],j=0,ee=0,te=null,M=!1,ne=e=>{if(M||e>250||++j<=0||(A.push(e),j<50))return;let n=A.sort((e,t)=>e-t)[30];if(A.length=j=0,te){if(n>te.ms*.9){t.scale=te.scale,t.setTier(te.tier),M=!0;return}te=null}(ee=n>23.5?ee+1:0)<2||t.tier===0&&t.scale<.51||(ee=0,te={ms:n,tier:t.tier,scale:t.scale},k(),j=-6)},N=e=>{let n=p?e-p:16;p=e;let r=f;if(T(Math.min(.05,n/1e3)),!(f&&r||d===`cross`)&&d!==`ember`){if(g.k>0){let e=t.size;g.draw(e[0],e[1])}else y(Math.min(.05,n/1e3)),ne(n)}};document.addEventListener(`pointerlockchange`,()=>{a.locked||!a.enabled||f||(h=performance.now(),w(!0))}),x(),s.begin(l),s.update(.016,l,a,n,o),y(0),t.fx.uFade.value=1;for(let e of s.warm(l,n))y(0),await new Promise(e=>setTimeout(e,0)),m5.load(Math.min(.99,c+=.012));s.begin(l),s.update(.016,l,a,n,o),y(0);let re=O(7);re>21?(k(),O(5)>24&&k()):re<6.5&&t.setTier(2),document.addEventListener(`visibilitychange`,()=>{document.hidden&&w(!0),p=0}),p5.addEventListener(`webglcontextlost`,t=>{t.preventDefault(),e.setAnimationLoop(null)}),p5.addEventListener(`webglcontextrestored`,()=>location.reload()),addEventListener(`resize`,()=>{f&&y(0)}),m5.load(1),e.setAnimationLoop(N),requestAnimationFrame(()=>requestAnimationFrame(()=>m5.ready()))})().catch(e=>{console.error(e),m5.fail()});