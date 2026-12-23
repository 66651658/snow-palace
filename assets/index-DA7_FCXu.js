(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,P=2302,lt=2303,ut=2400,dt=2401,F=2402,ft=3200,pt=`srgb`,I=`srgb-linear`,mt=`linear`,ht=`srgb`,gt=7680,_t=35044,vt=35048,yt=`300 es`,bt=2e3;function xt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function St(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ct(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function wt(){let e=Ct(`canvas`);return e.style.display=`block`,e}var Tt={};function Et(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function en(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=en(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function tn(...e){let t=e.join(` `);t in Tt||(Tt[t]=!0,L(...e))}function nn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var rn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},an=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},on=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),sn=Math.PI/180,cn=180/Math.PI;function ln(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(on[e&255]+on[e>>8&255]+on[e>>16&255]+on[e>>24&255]+`-`+on[t&255]+on[t>>8&255]+`-`+on[t>>16&15|64]+on[t>>24&255]+`-`+on[n&63|128]+on[n>>8&255]+`-`+on[n>>16&255]+on[n>>24&255]+on[r&255]+on[r>>8&255]+on[r>>16&255]+on[r>>24&255]).toLowerCase()}function un(e,t,n){return Math.max(t,Math.min(n,e))}function dn(e,t){return(e%t+t)%t}function fn(e,t,n){return(1-n)*e+n*t}function pn(e){return 2**Math.floor(Math.log2(e))}function mn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function hn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function gn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=mn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var _n=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(un(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yn.copy(this).projectOnVector(e),this.sub(yn)}reflect(e){return this.sub(yn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(un(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yn=new z,bn=new vn,B=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return tn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(xn.makeScale(e,t)),this}rotate(e){return tn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(xn.makeRotation(-e)),this}translate(e,t){return tn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(xn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xn=new B,Sn=new B().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cn=new B().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),wn=function(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Tn(e.r),e.g=Tn(e.g),e.b=Tn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:Sn,fromXYZ:Cn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),e}();function Tn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function En(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var er,tr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{er===void 0&&(er=Ct(`canvas`)),er.width=e.width,er.height=e.height;let t=er.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ct(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Tn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Tn(t[e]/255)*255):t[e]=Tn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},nr=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:nr++}),this.uuid=ln(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ir(r[t].image)):e.push(ir(r[t]))}else e=ir(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ir(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?tr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var ar=0,or=new z,sr=class r extends an{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=ln(),this.name=``,this.source=new rr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new _n(0,0),this.repeat=new _n(1,1),this.center=new _n(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new B,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(or).x}get height(){return this.source.getSize(or).y}get depth(){return this.source.getSize(or).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sr.DEFAULT_IMAGE=null,sr.DEFAULT_MAPPING=300,sr.DEFAULT_ANISOTROPY=1;var cr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=un(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=un(this.x,e.x,t.x),this.y=un(this.y,e.y,t.y),this.z=un(this.z,e.z,t.z),this.w=un(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=un(this.x,e,t),this.y=un(this.y,e,t),this.z=un(this.z,e,t),this.w=un(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(un(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lr=class extends an{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new cr(0,0,e,t),this.scissorTest=!1,this.viewport=new cr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new sr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ur=class extends lr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},dr=class extends sr{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},fr=class extends sr{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},pr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/mr.setFromMatrixColumn(e,0).length(),i=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gr,e,_r)}lookAt(e,t,n){let r=this.elements;return br.subVectors(e,t),br.lengthSq()===0&&(br.z=1),br.normalize(),vr.crossVectors(n,br),vr.lengthSq()===0&&(Math.abs(n.z)===1?br.x+=1e-4:br.z+=1e-4,br.normalize(),vr.crossVectors(n,br)),vr.normalize(),yr.crossVectors(br,vr),r[0]=vr.x,r[4]=yr.x,r[8]=br.x,r[1]=vr.y,r[5]=yr.y,r[9]=br.y,r[2]=vr.z,r[6]=yr.z,r[10]=br.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(r[0],r[1],r[2]).length(),o=mr.set(r[4],r[5],r[6]).length(),s=mr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hr.copy(this);let c=1/a,l=1/o,u=1/s;return hr.elements[0]*=c,hr.elements[1]*=c,hr.elements[2]*=c,hr.elements[4]*=l,hr.elements[5]*=l,hr.elements[6]*=l,hr.elements[8]*=u,hr.elements[9]*=u,hr.elements[10]*=u,t.setFromRotationMatrix(hr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=bt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mr=new z,hr=new pr,gr=new z(0,0,0),_r=new z(1,1,1),vr=new z,yr=new z,br=new z,xr=new pr,Sr=new vn,Cr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(un(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-un(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(un(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-un(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(un(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-un(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sr.setFromEuler(this),this.setFromQuaternion(Sr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cr.DEFAULT_ORDER=`XYZ`;var wr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tr=0,Er=new z,ei=new vn,ti=new pr,ni=new z,ri=new z,ii=new z,ai=new vn,oi=new z(1,0,0),si=new z(0,1,0),ci=new z(0,0,1),li={type:`added`},ui={type:`removed`},di={type:`childadded`,child:null},fi={type:`childremoved`,child:null},pi=!0,mi=!0,hi=class e extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=ln(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new Cr,r=new vn,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pr},normalMatrix:{value:new B}}),this.matrix=new pr,this.matrixWorld=new pr,this.matrixAutoUpdate=pi,this.matrixWorldAutoUpdate=mi,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.multiply(ei),this}rotateOnWorldAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.premultiply(ei),this}rotateX(e){return this.rotateOnAxis(oi,e)}rotateY(e){return this.rotateOnAxis(si,e)}rotateZ(e){return this.rotateOnAxis(ci,e)}translateOnAxis(e,t){return Er.copy(e).applyQuaternion(this.quaternion),this.position.add(Er.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oi,e)}translateY(e){return this.translateOnAxis(si,e)}translateZ(e){return this.translateOnAxis(ci,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ni.copy(e):ni.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ri.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ri,ni,this.up):ti.lookAt(ni,ri,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),ei.setFromRotationMatrix(ti),this.quaternion.premultiply(ei.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(R(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,e,ii),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,ai,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),pi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),mi=e}};hi.DEFAULT_UP=new z(0,1,0);var V=class extends hi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},gi={type:`move`},_i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new V,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new V,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new V,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new V;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},yi={h:0,s:0,l:0},bi={h:0,s:0,l:0};function xi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Si=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=wn.workingColorSpace){return this.r=e,this.g=t,this.b=n,wn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=wn.workingColorSpace){if(e=dn(e,1),t=un(t,0,1),n=un(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=xi(i,r,e+1/3),this.g=xi(i,r,e),this.b=xi(i,r,e-1/3)}return wn.colorSpaceToWorking(this,r),this}setStyle(e,t=pt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let n=vi[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return wn.workingToColorSpace(Ci.copy(this),e),Math.round(un(Ci.r*255,0,255))*65536+Math.round(un(Ci.g*255,0,255))*256+Math.round(un(Ci.b*255,0,255))}getHexString(e=pt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wn.workingColorSpace){wn.workingToColorSpace(Ci.copy(this),t);let n=Ci.r,r=Ci.g,i=Ci.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=wn.workingColorSpace){return wn.workingToColorSpace(Ci.copy(this),t),e.r=Ci.r,e.g=Ci.g,e.b=Ci.b,e}getStyle(e=pt){wn.workingToColorSpace(Ci.copy(this),e);let t=Ci.r,n=Ci.g,r=Ci.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+t,yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(yi),e.getHSL(bi),yi.s===0&&(yi.h=bi.h),bi.s===0&&(bi.h=yi.h);let n=fn(yi.h,bi.h,t),r=fn(yi.s,bi.s,t),i=fn(yi.l,bi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ci=new Si;Si.NAMES=vi;var wi=class extends hi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cr,this.environmentIntensity=1,this.environmentRotation=new Cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new z,Ei=new z,ea=new z,ta=new z,na=new z,ra=new z,ia=new z,aa=new z,oa=new z,sa=new z,ca=new cr,la=new cr,ua=new cr,da=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ti.subVectors(r,t),Ei.subVectors(n,t),ea.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(Ei),s=Ti.dot(ea),c=Ei.dot(Ei),l=Ei.dot(ea),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ta)!==null&&ta.x>=0&&ta.y>=0&&ta.x+ta.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ta)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ta.x),s.addScaledVector(a,ta.y),s.addScaledVector(o,ta.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return ca.setScalar(0),la.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(e,t),la.fromBufferAttribute(e,n),ua.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ca,i.x),a.addScaledVector(la,i.y),a.addScaledVector(ua,i.z),a}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),Ei.subVectors(e,t),Ti.cross(Ei).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Ti.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;na.subVectors(r,n),ra.subVectors(i,n),aa.subVectors(e,n);let s=na.dot(aa),c=ra.dot(aa);if(s<=0&&c<=0)return t.copy(n);oa.subVectors(e,r);let l=na.dot(oa),u=ra.dot(oa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(na,a);sa.subVectors(e,i);let f=na.dot(sa),p=ra.dot(sa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ra,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ia.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ia,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(na,a).addScaledVector(ra,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fa=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ma.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ma.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ma.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ma):ma.fromBufferAttribute(r,t),ma.applyMatrix4(e.matrixWorld),this.expandByPoint(ma);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ha.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ma),ma.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Sa),Ca.subVectors(this.max,Sa),ga.subVectors(e.a,Sa),_a.subVectors(e.b,Sa),va.subVectors(e.c,Sa),!eo(Ea,ga,_a,va,Ca)))return!1;ya.subVectors(_a,ga),ba.subVectors(va,_a),xa.subVectors(ga,va);let t=[0,-ya.z,ya.y,0,-ba.z,ba.y,0,-xa.z,xa.y,ya.z,0,-ya.x,ba.z,0,-ba.x,xa.z,0,-xa.x,-ya.y,ya.x,0,-ba.y,ba.x,0,-xa.y,xa.x,0];return eo(t,ga,_a,va,Ca)?(wa.crossVectors(ya,ba),t=[wa.x,wa.y,wa.z],eo(t,ga,_a,va,Ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ma).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ma).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pa=[new z,new z,new z,new z,new z,new z,new z,new z],ma=new z,ha=new fa,ga=new z,_a=new z,va=new z,ya=new z,ba=new z,xa=new z,Sa=new z,Ca=new z,wa=new z,Ta=new z,Ea=[1,0,0,0,1,0,0,0,1];function eo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ta.fromArray(e,a);let o=i.x*Math.abs(Ta.x)+i.y*Math.abs(Ta.y)+i.z*Math.abs(Ta.z),s=t.dot(Ta),c=n.dot(Ta),l=r.dot(Ta);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var to=new z,no=new _n,ro=0,io=class extends an{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ro++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:mn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix3(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyMatrix4(e),this.setXYZ(t,to.x,to.y,to.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.applyNormalMatrix(e),this.setXYZ(t,to.x,to.y,to.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)to.fromBufferAttribute(this,t),to.transformDirection(e),this.setXYZ(t,to.x,to.y,to.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?hn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?gn(e,this.array):Math.round(e*t)}},ao=class extends io{constructor(e,t,n){super(new Uint16Array(e),t,n)}},oo=class extends io{constructor(e,t,n){super(new Uint32Array(e),t,n)}},so=class extends io{constructor(e,t,n){super(new Float32Array(e),t,n)}},co=new fa,lo=new z,uo=new z,fo=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(lo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(uo)),this.expandByPoint(lo.copy(e.center).sub(uo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},po=0,mo=new pr,ho=new hi,go=new z,_o=new fa,vo=new fa,yo=new z,bo=new z,xo=new z,So=class e extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:po++}),this.uuid=ln(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(xt(e)?oo:ao)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new B().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mo.makeRotationFromQuaternion(e),this.applyMatrix4(mo),this}rotateX(e){return mo.makeRotationX(e),this.applyMatrix4(mo),this}rotateY(e){return mo.makeRotationY(e),this.applyMatrix4(mo),this}rotateZ(e){return mo.makeRotationZ(e),this.applyMatrix4(mo),this}translate(e,t,n){return mo.makeTranslation(e,t,n),this.applyMatrix4(mo),this}scale(e,t,n){return mo.makeScale(e,t,n),this.applyMatrix4(mo),this}lookAt(e){return ho.lookAt(e),ho.updateMatrix(),this.applyMatrix4(ho.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(go).negate(),this.translate(go.x,go.y,go.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new so(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_o.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,_o.min),xo.addVectors(this.boundingBox.max,_o.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(xo)):(this.boundingBox.expandByPoint(_o.min),this.boundingBox.expandByPoint(_o.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(_o.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(bo.addVectors(_o.min,vo.min),xo.addVectors(_o.max,vo.max),_o.expandByPoint(bo),_o.expandByPoint(xo)):(_o.expandByPoint(vo.min),_o.expandByPoint(vo.max))}_o.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yo.fromBufferAttribute(a,t),o&&(go.fromBufferAttribute(e,t),yo.add(go)),r=Math.max(r,n.distanceToSquared(yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new io(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new _n,p=new _n,m=new _n,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new io(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yo.fromBufferAttribute(e,t),yo.normalize(),e.setXYZ(t,yo.x,yo.y,yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new io(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Co=new z,wo=new z,To=new B,Eo=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Co.subVectors(n,t).cross(wo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Co),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||To.getNormalMatrix(e),r=this.coplanarPoint(Co).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},es=0,ts=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=ln(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Si(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Si().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Eo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new _n().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _n().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ns=new z,rs=new z,is=new z,as=new z,os=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ns)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ns.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ns.copy(this.origin).addScaledVector(this.direction,t),ns.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){rs.copy(e).add(t).multiplyScalar(.5),is.copy(t).sub(e).normalize(),as.copy(this.origin).sub(rs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(is),o=as.dot(this.direction),s=-as.dot(is),c=as.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(rs).addScaledVector(is,d),f}intersectSphere(e,t){if(e.radius<0)return null;ns.subVectors(e.center,this.origin);let n=ns.dot(this.direction),r=ns.dot(ns)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ns)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Si(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cs=new pr,ls=new os,us=new fo,ds=new z,fs=new z,ps=new z,ms=new z,hs=new z,gs=new z,_s=new z,vs=new _n,ys=new _n,bs=new _n,xs=new cr,Ss=new cr,Cs=new z,ws=new z,H=class extends hi{constructor(e=new So,t=new ss){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Ss.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xs.fromBufferAttribute(a[e],t),o?Ss.addScaledVector(xs,r):Ss.addScaledVector(xs.sub(n),r))}n.add(Ss)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),us.copy(n.boundingSphere),us.applyMatrix4(i),ls.copy(e.ray).recast(e.near),us.containsPoint(ls.origin)===!1&&(ls.intersectSphere(us,ds)===null||ls.origin.distanceToSquared(ds)>(e.far-e.near)**2)||(cs.copy(i).invert(),ls.copy(e.ray).applyMatrix4(cs),(n.boundingBox===null||ls.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Es(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Es(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Es(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Es(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ts(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ws.copy(s),ws.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ws);return c<n.near||c>n.far?null:{distance:c,point:ws.clone(),object:e}}function Es(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fs),e.getVertexAttribute(`position`,c,ps),e.getVertexAttribute(`position`,l,ms);let u=Ts(e,t,n,r,fs,ps,ms,Cs);if(u){let t=new z;da.getBarycoord(Cs,fs,ps,ms,t),i&&(e.getVertexAttribute(`uv`,s,vs),e.getVertexAttribute(`uv`,c,ys),e.getVertexAttribute(`uv`,l,bs),u.uv=new _n().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vs),e.getVertexAttribute(`uv1`,c,ys),e.getVertexAttribute(`uv1`,l,bs),u.uv1=new _n().addScaledVector(vs,t.x).addScaledVector(ys,t.y).addScaledVector(bs,t.z)),o&&(e.getVertexAttribute(`normal`,s,hs),e.getVertexAttribute(`normal`,c,gs),e.getVertexAttribute(`normal`,l,_s),u.normal=new z().addScaledVector(hs,t.x).addScaledVector(gs,t.y).addScaledVector(_s,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new z,materialIndex:0};da.getNormal(fs,ps,ms,n.normal),u.face=n,u.barycoord=t}return u}var ec=class extends sr{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tc=class extends io{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nc=new pr,rc=new pr,ic=[],ac=new fa,oc=new pr,sc=new H,cc=new fo,lc=class extends H{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new tc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,oc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nc),ac.copy(e.boundingBox).applyMatrix4(nc),this.boundingBox.union(ac)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new fo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nc),cc.copy(e.boundingSphere).applyMatrix4(nc),this.boundingSphere.union(cc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(sc.geometry=this.geometry,sc.material=this.material,sc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cc.copy(this.boundingSphere),cc.applyMatrix4(n),e.ray.intersectsSphere(cc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,nc),rc.multiplyMatrices(n,nc),sc.matrixWorld=rc,sc.raycast(e,ic);for(let e=0,n=ic.length;e<n;e++){let n=ic[e];n.instanceId=i,n.object=this,t.push(n)}ic.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new tc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ec(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},uc=new fo,dc=new _n(.5,.5),fc=new z,pc=class{constructor(e=new Eo,t=new Eo,n=new Eo,r=new Eo,i=new Eo,a=new Eo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),uc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),uc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(uc)}intersectsSprite(e){return uc.center.set(0,0,0),uc.radius=.7071067811865476+dc.distanceTo(e.center),uc.applyMatrix4(e.matrixWorld),this.intersectsSphere(uc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fc.x=r.normal.x>0?e.max.x:e.min.x,fc.y=r.normal.y>0?e.max.y:e.min.y,fc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mc=new pr,hc=class e{constructor(){this.coordinateSystem=bt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];mc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pc),n[e].setFromProjectionMatrix(mc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gc=class extends sr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_c=class extends sr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vc=class extends sr{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yc=class extends vc{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bc=class extends sr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xc=class e extends So{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new so(c,3)),this.setAttribute(`normal`,new so(l,3)),this.setAttribute(`uv`,new so(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sc=class e extends So{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new so(p,3)),this.setAttribute(`normal`,new so(m,3)),this.setAttribute(`uv`,new so(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Cc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Tc(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Tc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wc(e){let t={};for(let n=0;n<e.length;n++){let r=Cc(e[n]);for(let e in r)t[e]=r[e]}return t}function Tc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ec(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function el(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wn.workingColorSpace}var tl={clone:Cc,merge:wc},nl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,il=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nl,this.fragmentShader=rl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cc(e.uniforms),this.uniformsGroups=Ec(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Si().setHex(r.value);break;case`v2`:this.uniforms[n].value=new _n().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new cr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new pr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},al=class extends il{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ol=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ft,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sl=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ll(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ul=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},dl=class extends ul{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},fl=class extends ul{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},pl=class extends ul{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ml=class extends ul{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=_l(n,t,g,y,r);i[p]=hl(x,o,_,b,m)}return i}};function hl(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function gl(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function _l(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=hl(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=gl(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var vl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=cl(t,this.TimeBufferType),this.values=cl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cl(e.times,Array),values:cl(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ll(e.settings)&&(n.settings={inTangents:cl(e.settings.inTangents,Array),outTangents:cl(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ml(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ll(this.settings)&&(yl(this.settings.inTangents,e),yl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ll(this.settings)&&(bl(this.settings.inTangents,e),bl(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&St(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ll(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function yl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function bl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}vl.prototype.ValueTypeName=``,vl.prototype.TimeBufferType=Float32Array,vl.prototype.ValueBufferType=Float32Array,vl.prototype.DefaultInterpolation=ct;var xl=class extends vl{constructor(e,t,n){super(e,t,n)}};xl.prototype.ValueTypeName=`bool`,xl.prototype.ValueBufferType=Array,xl.prototype.DefaultInterpolation=st,xl.prototype.InterpolantFactoryMethodLinear=void 0,xl.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends vl{constructor(e,t,n,r){super(e,t,n,r)}};Sl.prototype.ValueTypeName=`color`;var Cl=class extends vl{constructor(e,t,n,r){super(e,t,n,r)}};Cl.prototype.ValueTypeName=`number`;var wl=class extends ul{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Tl=class extends vl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Tl.prototype.ValueTypeName=`quaternion`,Tl.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends vl{constructor(e,t,n){super(e,t,n)}};El.prototype.ValueTypeName=`string`,El.prototype.ValueBufferType=Array,El.prototype.DefaultInterpolation=st,El.prototype.InterpolantFactoryMethodLinear=void 0,El.prototype.InterpolantFactoryMethodSmooth=void 0;var eu=class extends vl{constructor(e,t,n,r){super(e,t,n,r)}};eu.prototype.ValueTypeName=`vector`;var tu=new z,nu=new vn,ru=new z,iu=class extends hi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new pr,this.projectionMatrix=new pr,this.projectionMatrixInverse=new pr,this.coordinateSystem=bt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(tu,nu,ru),ru.x===1&&ru.y===1&&ru.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tu,nu,ru.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(tu,nu,ru),ru.x===1&&ru.y===1&&ru.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tu,nu,ru.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},au=new z,ou=new _n,su=new _n,cu=class extends iu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(sn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cn*2*Math.atan(Math.tan(sn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){au.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(au.x,au.y).multiplyScalar(-e/au.z),au.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(au.x,au.y).multiplyScalar(-e/au.z)}getViewSize(e,t){return this.getViewBounds(e,ou,su),t.subVectors(su,ou)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(sn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lu=class extends iu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uu=class extends So{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},du=-90,fu=1,pu=class extends hi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cu(du,fu,e,t);r.layers=this.layers,this.add(r);let i=new cu(du,fu,e,t);i.layers=this.layers,this.add(i);let a=new cu(du,fu,e,t);a.layers=this.layers,this.add(a);let o=new cu(du,fu,e,t);o.layers=this.layers,this.add(o);let s=new cu(du,fu,e,t);s.layers=this.layers,this.add(s);let c=new cu(du,fu,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mu=class extends cu{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hu=RegExp(`[\\[\\]\\.:\\/]`,`g`),gu=`[^\\[\\]\\.:\\/]`,_u=`((?:WC+[\\/:])*)`.replace(`WC`,gu),vu=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gu),yu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gu),bu=RegExp(`^`+_u+`([^\\[\\]:\\/]+)?`+vu+yu+`$`),xu=[`material`,`materials`,`bones`,`map`],Su=[`__proto__`,`constructor`,`prototype`],Cu=class{constructor(e,t,n){let r=n||wu.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wu=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hu,``)}static parseTrackName(e){let t=bu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Su.includes(r)||Su.includes(n.objectIndex)||Su.includes(i)||Su.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wu.Composite=Cu,wu.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wu.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wu.prototype.GetterByBindingType=[wu.prototype._getValue_direct,wu.prototype._getValue_array,wu.prototype._getValue_arrayElement,wu.prototype._getValue_toArray],wu.prototype.SetterByBindingTypeAndVersioning=[[wu.prototype._setValue_direct,wu.prototype._setValue_direct_setNeedsUpdate,wu.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wu.prototype._setValue_array,wu.prototype._setValue_array_setNeedsUpdate,wu.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wu.prototype._setValue_arrayElement,wu.prototype._setValue_arrayElement_setNeedsUpdate,wu.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wu.prototype._setValue_fromArray,wu.prototype._setValue_fromArray_setNeedsUpdate,wu.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Tu(e,t,n,r){let i=Eu(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Eu(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ed(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function td(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var nd={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},rd=class extends ur{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xc(5,5,5),i=new il({name:`CubemapFromEquirect`,uniforms:Cc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new pu(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},id=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new pu(1,10,null),this._boxMesh=new H(new xc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ad(e,t,n){return new rd(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function od(e,t,n){return new il({name:e,uniforms:t,vertexShader:nd.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function sd(e){return od(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function cd(e){return od(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ld=256,ud=256,dd=512,fd=class{constructor(e){this._cubeMapGenerator=new id(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(pn(6/i),16),ld),s=Math.min(2*a,ud),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ad(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=pd());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(pn(n),ud),dd);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ad(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function pd(){return od(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var U={common:{diffuse:{value:new Si(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new _n(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Si(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Si(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new Si(0xffffff)},opacity:{value:1},center:{value:new _n(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},md={basic:{uniforms:wc([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:nd.meshbasic_vert,fragmentShader:nd.meshbasic_frag},lambert:{uniforms:wc([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new Si(0)},envMapIntensity:{value:1}}]),vertexShader:nd.meshlambert_vert,fragmentShader:nd.meshlambert_frag},phong:{uniforms:wc([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new Si(0)},specular:{value:new Si(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nd.meshphong_vert,fragmentShader:nd.meshphong_frag},standard:{uniforms:wc([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new Si(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nd.meshphysical_vert,fragmentShader:nd.meshphysical_frag},toon:{uniforms:wc([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new Si(0)}}]),vertexShader:nd.meshtoon_vert,fragmentShader:nd.meshtoon_frag},matcap:{uniforms:wc([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:nd.meshmatcap_vert,fragmentShader:nd.meshmatcap_frag},points:{uniforms:wc([U.points,U.fog]),vertexShader:nd.points_vert,fragmentShader:nd.points_frag},dashed:{uniforms:wc([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nd.linedashed_vert,fragmentShader:nd.linedashed_frag},depth:{uniforms:wc([U.common,U.displacementmap]),vertexShader:nd.depth_vert,fragmentShader:nd.depth_frag},normal:{uniforms:wc([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:nd.meshnormal_vert,fragmentShader:nd.meshnormal_frag},sprite:{uniforms:wc([U.sprite,U.fog]),vertexShader:nd.sprite_vert,fragmentShader:nd.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nd.background_vert,fragmentShader:nd.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:nd.backgroundCube_vert,fragmentShader:nd.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nd.cube_vert,fragmentShader:nd.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nd.equirect_vert,fragmentShader:nd.equirect_frag},distance:{uniforms:wc([U.common,U.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nd.distance_vert,fragmentShader:nd.distance_frag},shadow:{uniforms:wc([U.lights,U.fog,{color:{value:new Si(0)},opacity:{value:1}}]),vertexShader:nd.shadow_vert,fragmentShader:nd.shadow_frag}};md.physical={uniforms:wc([md.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new _n(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new Si(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new _n},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new Si(0)},specularColor:{value:new Si(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new _n},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:nd.meshphysical_vert,fragmentShader:nd.meshphysical_frag};var hd={r:0,b:0,g:0},gd=new pr,_d=new B;_d.set(-1,0,0,0,1,0,0,0,1);function vd(e,t,n,r,i,a){let o=new Si(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new fd(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(hd,el(e)),n.buffers.color.setClear(hd.r,hd.g,hd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new xc(1,1,1),new il({name:`BackgroundCubeMaterial`,uniforms:Cc(md.backgroundCube.uniforms),vertexShader:md.backgroundCube.vertexShader,fragmentShader:md.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_d),l.material.toneMapped=wn.getTransfer(i.colorSpace)!==ht,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new Sc(2,2),new il({name:`BackgroundMaterial`,uniforms:Cc(md.background.uniforms),vertexShader:md.background.vertexShader,fragmentShader:md.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=wn.getTransfer(i.colorSpace)!==ht,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function yd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function bd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function xd(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Sd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Eo,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Cd=256,wd=3,Td=20,Ed=256,ef=16,tf=3,nf=new z,rf=new Si,af=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new id(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=nf}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(rf));let h=new pu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cd,pn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ad(e,!1,!1),n=Math.log2(e)-wd;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ad(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=of(),this._integrationMaterial=sf());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ef);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-tf)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ed*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cf());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function of(){return od(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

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
	`)}function sf(){return od(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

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
	`)}function cf(){return od(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Td}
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
	`)}function lf(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new rd(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new af(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new af(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function uf(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&tn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function df(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?oo:ao)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ff(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function pf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function mf(e,t,n){let r=new WeakMap,i=new cr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new dr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new _n(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hf(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gf={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _f(e,t,n,r,i,a){let o=new ur(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new So;u.setAttribute(`position`,new so([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new so([0,2,0,0,2,0],2));let d=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new lu(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ur(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ur(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},wn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gf[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vf=new sr,yf=new vc(1,1),bf=new yc(1),xf=new dr,Sf=new fr,Cf=new gc,wf=[],Tf=[],Ef=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function np(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wf[i];if(a===void 0&&(a=new Float32Array(i),wf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rp(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ip(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ap(e,t){let n=Tf[t];n===void 0&&(n=new Int32Array(t),Tf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function op(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rp(n,t))return;e.uniform2fv(this.addr,t),ip(n,t)}}function cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rp(n,t))return;e.uniform3fv(this.addr,t),ip(n,t)}}function lp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rp(n,t))return;e.uniform4fv(this.addr,t),ip(n,t)}}function up(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rp(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ip(n,t)}else{if(rp(n,r))return;tp.set(r),e.uniformMatrix2fv(this.addr,!1,tp),ip(n,r)}}function dp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rp(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ip(n,t)}else{if(rp(n,r))return;ep.set(r),e.uniformMatrix3fv(this.addr,!1,ep),ip(n,r)}}function fp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rp(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ip(n,t)}else{if(rp(n,r))return;Ef.set(r),e.uniformMatrix4fv(this.addr,!1,Ef),ip(n,r)}}function pp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rp(n,t))return;e.uniform2iv(this.addr,t),ip(n,t)}}function hp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rp(n,t))return;e.uniform3iv(this.addr,t),ip(n,t)}}function gp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rp(n,t))return;e.uniform4iv(this.addr,t),ip(n,t)}}function _p(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rp(n,t))return;e.uniform2uiv(this.addr,t),ip(n,t)}}function yp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rp(n,t))return;e.uniform3uiv(this.addr,t),ip(n,t)}}function bp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rp(n,t))return;e.uniform4uiv(this.addr,t),ip(n,t)}}function xp(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?xp(yf):vf,n.setTexture2D(t||a,i)}function Cp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Sf,i)}function wp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?xp(bf):Cf,n.setTextureCube(t||a,i)}function Tp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xf,i)}function Ep(e){switch(e){case 5126:return op;case 35664:return sp;case 35665:return cp;case 35666:return lp;case 35674:return up;case 35675:return dp;case 35676:return fp;case 5124:case 35670:return pp;case 35667:case 35671:return mp;case 35668:case 35672:return hp;case 35669:case 35673:return gp;case 5125:return _p;case 36294:return vp;case 36295:return yp;case 36296:return bp;case 35678:case 36198:case 36298:case 36306:case 35682:return Sp;case 35679:case 36299:case 36307:return Cp;case 35680:case 36300:case 36308:case 36293:return wp;case 36289:case 36303:case 36311:case 36292:return Tp}}function em(e,t){e.uniform1fv(this.addr,t)}function tm(e,t){let n=np(t,this.size,2);e.uniform2fv(this.addr,n)}function nm(e,t){let n=np(t,this.size,3);e.uniform3fv(this.addr,n)}function rm(e,t){let n=np(t,this.size,4);e.uniform4fv(this.addr,n)}function im(e,t){let n=np(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function am(e,t){let n=np(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function om(e,t){let n=np(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function sm(e,t){e.uniform1iv(this.addr,t)}function cm(e,t){e.uniform2iv(this.addr,t)}function lm(e,t){e.uniform3iv(this.addr,t)}function um(e,t){e.uniform4iv(this.addr,t)}function dm(e,t){e.uniform1uiv(this.addr,t)}function fm(e,t){e.uniform2uiv(this.addr,t)}function pm(e,t){e.uniform3uiv(this.addr,t)}function mm(e,t){e.uniform4uiv(this.addr,t)}function hm(e,t,n){let r=this.cache,i=t.length,a=ap(n,i),o;rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?xp(yf):vf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function gm(e,t,n){let r=this.cache,i=t.length,a=ap(n,i);rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Sf,a[e])}function _m(e,t,n){let r=this.cache,i=t.length,a=ap(n,i),o;rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?xp(bf):Cf;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function vm(e,t,n){let r=this.cache,i=t.length,a=ap(n,i);rp(r,a)||(e.uniform1iv(this.addr,a),ip(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xf,a[e])}function ym(e){switch(e){case 5126:return em;case 35664:return tm;case 35665:return nm;case 35666:return rm;case 35674:return im;case 35675:return am;case 35676:return om;case 5124:case 35670:return sm;case 35667:case 35671:return cm;case 35668:case 35672:return lm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return fm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return hm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return _m;case 36289:case 36303:case 36311:case 36292:return vm}}var bm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ep(t.type)}},xm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ym(t.type)}},Sm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Cm=/(\w+)(\])?(\[|\.)?/g;function wm(e,t){e.seq.push(t),e.map[t.id]=t}function Tm(e,t,n){let r=e.name,i=r.length;for(Cm.lastIndex=0;;){let a=Cm.exec(r),o=Cm.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){wm(n,l===void 0?new bm(s,e,t):new xm(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Sm(s),wm(n,e)),n=e}}}var Em=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Tm(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function eh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var th=37297,nh=0;function rh(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var ih=new B;function ah(e){wn._getMatrix(ih,wn.workingColorSpace,e);let t=`mat3( ${ih.elements.map(e=>e.toFixed(4))} )`;switch(wn.getTransfer(e)){case mt:return[t,`LinearTransferOETF`];case ht:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function oh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+rh(e.getShaderSource(t),r)}return i}var sh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},ch=new z;function lh(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function uh(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function dh(e){return e!==``}function fh(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ph(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mh=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(e){return e.replace(mh,gh)}function gh(e,t){let n=nd[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return hh(n)}var _h=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(e){return e.replace(_h,yh)}function yh(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function bh(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var xh={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},Sh={302:`ENVMAP_MODE_REFRACTION`},Ch={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function wh(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return xh[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:Sh[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:Ch[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(dh).join(`
`),p=lh(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(dh).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(dh).join(`
`)).length>0&&(g+=`
`)):(h=[bh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(dh).join(`
`),g=[bh(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:nd.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=sh[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,nd.colorspace_pars_fragment,function(e,t){let n=ah(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(wn.getLuminanceCoefficients(ch),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ch.x.toFixed(4)}, ${ch.y.toFixed(4)}, ${ch.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(dh).join(`
`)),o=hh(o),o=fh(o,n),o=ph(o,n),s=hh(s),s=fh(s,n),s=ph(s,n),o=vh(o),s=vh(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=eh(i,i.VERTEX_SHADER,v),x=eh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=oh(i,b,`vertex`),n=oh(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Em(i,m),w=uh(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,th)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Th=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eg(e),t.set(e,n)),n}},eg=class{constructor(e){this.id=Th++,this.code=e,this.usedTimes=0}};function tg(e,t,n,r,i,a){let o=new wr,s=new Eh,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=md[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,ne=!!i.map,N=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:wn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:N,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&wn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&wn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=md[t];n=tl.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new wh(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ng(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function rg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ig(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ag(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||rg),r.length>1&&r.sort(t||ig),i.length>1&&i.sort(t||ig)}}}function og(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new ag,e.set(t,[i])):n>=r.length?(i=new ag,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function sg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new Si};break;case`SpotLight`:n={position:new z,direction:new z,color:new Si,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new Si,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new Si,groundColor:new Si};break;case`RectAreaLight`:n={color:new Si,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function cg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _n,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var lg=0;function ug(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function dg(e){let t=new sg,n=cg(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new z,a=new pr,o=new pr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(ug);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=lg++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function fg(e){let t=new dg(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function pg(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new fg(e),t.set(n,[a])):r>=i.length?(a=new fg(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hg=`uniform sampler2D shadow_pass;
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
}`,gg=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],_g=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],vg=new pr,yg=new z,bg=new z;function xg(e,t,n){let i=new pc,a=new _n,s=new _n,c=new cr,l=new ol,u=new sl,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new il({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _n},radius:{value:4}},vertexShader:mg,fragmentShader:hg}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new So;y.setAttribute(`position`,new io(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new H(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){L(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ur(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new vc(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new rd(a.x),p.map.depthTexture=new yc(a.x,m)):(p.map=new ur(a.x,a.y),p.map.depthTexture=new vc(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),yg.setFromMatrixPosition(d.matrixWorld),e.position.copy(yg),bg.copy(e.position),bg.add(gg[t]),e.up.copy(_g[t]),e.lookAt(bg),e.updateMatrixWorld(),n.makeTranslation(-yg.x,-yg.y,-yg.z),vg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(vg,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new ur(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Sg(e,t){let n=new function(){let t=!1,n=new cr,r=null,i=new cr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=rn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Si(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,ee=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),A=ee>=2):(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),A=ee>=1);let te=null,M={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new cr().fromArray(ne),ie=new cr().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),te!==t&&(e.activeTexture(t),te=t)},bindTexture:function(t,n,r){r===void 0&&(r=te===null?e.TEXTURE0+k-1:te);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(te!==r&&(e.activeTexture(r),te=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=M[te];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},te=null,M={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Si(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Cg(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new _n,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ct(`canvas`)}function O(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&((o=u.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?mt:wn.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),se(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),le(e)}function se(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ce(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function ce(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function le(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let ue=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(e,t){let n=f.get(e);if(e.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function pe(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?Se(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let me={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},he={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},ge={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function _e(e,t){let n=t.magFilter,a=t.minFilter;if(t.type===1015&&t.format!==1026&&t.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((n!==1003||a!==1003&&a!==1004)&&tn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),n=r,a=a!==1003&&a!==1006&&t.mipmaps.length>0?i:r),l.texParameteri(e,l.TEXTURE_WRAP_S,me[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,me[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,me[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,he[n]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,he[a]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,ge[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function ve(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=de(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&ce(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=ye(r.start,t.width,4),c=ye(n.start,t.width,4);r.start<=o+1&&s===c&&ye(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function xe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=ve(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=wn.getPrimaries(wn.workingColorSpace),n=t.colorSpace===``?null:wn.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let s=O(t.image,!1,p.maxTextureSize);s=rt(t,s);let c=m.convert(t.format,t.colorSpace),u=m.convert(t.type),f=j(t.internalFormat,c,u,t.normalized,t.colorSpace,t.isVideoTexture);_e(r,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=o.__version===void 0||i===!0,y=a.dataReady,x=M(t,s);if(t.isDepthTexture)f=te(t.format===E,t.type),v&&(_?d.texStorage2D(l.TEXTURE_2D,1,f,s.width,s.height):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,null));else if(t.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data);t.generateMipmaps=!1}else _?(v&&d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height),y&&be(t,s,c,u)):d.texImage2D(l.TEXTURE_2D,0,f,s.width,s.height,0,c,u,s.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,s.depth);for(let e=0,n=g.length;e<n;e++)if(h=g[e],t.format!==1023){if(c!==null){if(_){if(y){if(t.layerUpdates.size>0){let n=Tu(h.width,h.height,t.format,t.type);for(let r of t.layerUpdates){let t=h.data.subarray(r*n/h.data.BYTES_PER_ELEMENT,(r+1)*n/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,h.width,h.height,1,c,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,h.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,h.width,h.height,s.depth,c,u,h.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,f,h.width,h.height,s.depth,0,c,u,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&d.texStorage2D(l.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let e=0,n=g.length;e<n;e++)h=g[e],t.format===1023?_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,u,h.data):d.texImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,c,u,h.data):c===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,h.width,h.height,c,h.data):d.compressedTexImage2D(l.TEXTURE_2D,e,f,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&d.texStorage3D(l.TEXTURE_2D_ARRAY,x,f,s.width,s.height,s.depth),y){if(t.layerUpdates.size>0){let e=Tu(s.width,s.height,t.format,t.type);for(let n of t.layerUpdates){let t=s.data.subarray(n*e/s.data.BYTES_PER_ELEMENT,(n+1)*e/s.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,s.width,s.height,1,c,u,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,f,s.width,s.height,s.depth,0,c,u,s.data)}else if(t.isData3DTexture)_?(v&&d.texStorage3D(l.TEXTURE_3D,x,f,s.width,s.height,s.depth),y&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,s.width,s.height,s.depth,c,u,s.data)):d.texImage3D(l.TEXTURE_3D,0,f,s.width,s.height,s.depth,0,c,u,s.data);else if(t.isFramebufferTexture){if(v){if(_)d.texStorage2D(l.TEXTURE_2D,x,f,s.width,s.height);else{let e=s.width,t=s.height;for(let n=0;n<x;n++)d.texImage2D(l.TEXTURE_2D,n,f,e,t,0,c,u,null),e>>=1,t>>=1}}}else if(t.isHTMLTexture){if(typeof l.texElementSubImage2D==`function`){let n=l.canvas,r;if(n.getAttribute(`content`)!==`drawable`&&n.setAttribute(`content`,`drawable`),s.hasAttribute(`drawable`)||s.setAttribute(`drawable`,``),s.parentNode!==n){n.appendChild(s),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}try{r=n.getElementImageDefaultSize(s)}catch(e){if(e.name!==`InvalidStateError`)throw e;n.requestPaint();return}let i=Math.ceil(r.width),a=Math.ceil(r.height);if(i===0||a===0)return;(v||e.__width!==i||e.__height!==a)&&(d.texImage2D(l.TEXTURE_2D,0,l.RGBA8,i,a,0,l.RGBA,l.UNSIGNED_BYTE,null),e.__width=i,e.__height=a),l.texElementSubImage2D(l.TEXTURE_2D,0,0,0,s,{width:i,height:a}),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=it(g[0]);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?y&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,c,u,h):d.texImage2D(l.TEXTURE_2D,e,f,c,u,h);t.generateMipmaps=!1}else if(_){if(v){let e=it(s);d.texStorage2D(l.TEXTURE_2D,x,f,e.width,e.height)}y&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,c,u,s)}else d.texImage2D(l.TEXTURE_2D,0,f,c,u,s);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Se(e,t,n){if(t.image.length!==6)return;let r=ve(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=wn.getPrimaries(wn.workingColorSpace),o=t.colorSpace===``?null:wn.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=rt(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h),C;if(_e(l.TEXTURE_CUBE_MAP,t),t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=it(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ce(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,tt(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function we(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);nt(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,tt(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,tt(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Te(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?pe(t.depthTexture,0):fe(t.depthTexture,0);let o=i.__webglTexture,s=tt(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)nt(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Te(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Te(t.__webglFramebuffer[0],e,0):Te(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),we(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),we(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(wn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ue;return e>=p.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),ue+=1,e},this.resetTextureUnits=function(){ue=0},this.getTextureUnits=function(){return ue},this.setTextureUnits=function(e){ue=e},this.setTexture2D=fe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?xe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=pe,this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&Ce(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ee(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&nt(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=tt(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),we(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),_e(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ce(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),_e(o,r),Ce(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),_e(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ce(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ce(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ee(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(nt(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(et.length=0,et.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&et.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,et))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}}function wg(e,t){return{convert:function(n,r=``){let i,a=wn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eg=`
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

}`,e_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new il({vertexShader:Tg,fragmentShader:Eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new Sc(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},t_=class extends an{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new e_,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new _n,k=null,A=null,ee=new cu;ee.viewport=new cr;let j=new cu;j.viewport=new cr;let te=[ee,j],M=new mu,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new _i,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ur(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new vc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ur(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=cn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new ed;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new cu,o.layers.enable(n),o.viewport=new cr,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new bc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},n_=new pr,r_=new B;r_.set(-1,0,0,0,1,0,0,0,1);function i_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(r_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,el(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function a_(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),s_=null;function c_(){return s_===null&&(s_=new ec(o_,16,16,k,g),s_.name=`DFG_LUT`,s_.minFilter=o,s_.magFilter=o,s_.wrapS=t,s_.wrapT=t,s_.generateMipmaps=!1,s_.needsUpdate=!0),s_}var l_=class{constructor(e={}){let{canvas:t=wt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=pt;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new cr,me=new cr,he=null,ge=new Si(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new cr(0,0,ve,ye),we=new cr(0,0,ve,ye),Te=!1,Ee=new pc,et=new hc,tt=!1,nt=!1,rt=new pr,it=new z,at=new cr,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return ue===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,I,mt,ht,gt,_t,vt,yt,xt,St,Ct,Tt,en,tn,rn,an,on,sn,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,fn,!1),t.addEventListener(`webglcontextrestored`,pn,!1),t.addEventListener(`webglcontextcreationerror`,mn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ut=new uf(P),ut.init(),sn=new wg(P,ut),dt=new xd(P,ut,e,sn),F=new Sg(P,ut),dt.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ft=new pf(P),I=new ng,mt=new Cg(P,ut,F,I,dt,sn,ft),ht=new lf(N),gt=new td(P),cn=new yd(P,gt),_t=new df(P,gt,ft,cn),vt=new hf(P,_t,gt,cn,ft),rn=new mf(P,dt,mt),Tt=new Sd(I),yt=new tg(N,ht,ut,dt,cn,Tt),xt=new i_(N,I),St=new og,Ct=new pg(ut),tn=new vd(N,ht,F,vt,x,s),en=new xg(N,vt,dt),ln=new a_(P,ft,dt,F),an=new bd(P,ut,ft),on=new ff(P,ut,ft),ft.programs=yt.programs,N.capabilities=dt,N.extensions=ut,N.properties=I,N.renderLists=St,N.shadowMap=en,N.state=F,N.info=ft}S!==1009&&(ne=new _f(S,t.width,t.height,o,r,i));let dn=new t_(N,P);this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(tn.getClearColor())},this.setClearColor=function(){tn.setClearColor(...arguments)},this.getClearAlpha=function(){return tn.getClearAlpha()},this.setClearAlpha=function(){tn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=tn.getClearColor(),r=tn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,fn,!1),t.removeEventListener(`webglcontextrestored`,pn,!1),t.removeEventListener(`webglcontextcreationerror`,mn,!1),ne!==null&&ne.dispose(),tn.dispose(),St.dispose(),Ct.dispose(),mt.dispose(),I.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),cn.dispose(),ln.dispose(),yt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,vn),dn.removeEventListener(`sessionend`,yn),bn.stop()};function fn(e){e.preventDefault(),Et(`WebGLRenderer: Context Lost.`),re=!0}function pn(){Et(`WebGLRenderer: Context Restored.`),re=!1;let e=ft.autoReset,t=en.enabled,n=en.autoUpdate,r=en.needsUpdate,i=en.type;un(),ft.autoReset=e,en.enabled=t,en.autoUpdate=n,en.needsUpdate=r,en.type=i}function mn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=ir(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;cn.setup(i,r,s,n,c);let h,g=an;if(c!==null&&(h=gt.get(c),(g=on).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gn(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),tt===!0&&Tt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,er(e,t,r),e.side=0,e.needsUpdate=!0,er(e,t,r),e.side=2):er(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Ct.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),nt=this.localClippingEnabled,(tt=Tt.init(this.clippingPlanes,nt))===!0&&Tt.setGlobalState(this.clippingPlanes,t),ie!==null&&en.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new ed;bn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){_n=e,dn.setAnimationLoop(e),e===null?bn.stop():bn.start()},dn.addEventListener(`sessionstart`,vn),dn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),j=Ct.get(e,M.length),j.init(t),j.state.textureUnits=mt.getTextureUnits(),M.push(j),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,bt,t.reversedDepth),nt=this.localClippingEnabled,tt=Tt.init(this.clippingPlanes,nt),k=St.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&B(e,t,-1/0,N.sortObjects)}B(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(xe,Se),(st=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&tn.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&Tt.beginShadows();let i=j.state.shadowsArray;if(en.render(i,e,t),tt===!0&&Tt.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Sn(n,r,e,i[t]);st&&tn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];xn(k,e,n,n.viewport)}}else r.length>0&&Sn(n,r,e,t),st&&tn.render(e),xn(k,e,t)}ue!==null&&le===0&&(mt.updateMultisampleRenderTarget(ue),mt.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),cn.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(j=M[M.length-1],mt.setTextureUnits(j.state.textureUnits),tt===!0&&Tt.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function B(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=vt.update(e),a=e.material;a.visible&&k.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,at.z,s,t)}}else a.visible&&k.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)B(i[e],t,n,r)}function xn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),tt===!0&&Tt.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Cn(i,t,n),a.length>0&&Cn(a,t,n),o.length>0&&Cn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Sn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new ur(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),(_e=N.getClearAlpha())<1&&N.setClearColor(0xffffff,.5),N.clear(),st&&tn.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),tt===!0&&Tt.setGlobalState(N.clippingPlanes,r),Cn(e,n,r),mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(mt.updateMultisampleRenderTarget(a),mt.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Cn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function En(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function er(e,t,n){t.isScene!==!0&&(t=ot);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return rr(e,s),d}else s.uniforms=yt.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Tt.uniform),rr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=En(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function tr(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=er(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function nr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Em.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function rr(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ir(e,t,n,r,i){t.isScene!==!0&&(t=ot),mt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:wn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=j.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;Tt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Tt.numPlanes||v.numIntersection!==Tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===En(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?tr(r,t,i,s,h):er(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,mt),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,mt),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,mt),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,mt)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,mt))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,mt),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,mt),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,mt));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&rn.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=c_()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&ar(O,T),a&&r.fog===!0&&xt.refreshFogUniforms(O,a),xt.refreshMaterialUniforms(O,r,be,ye,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}Em.upload(P,nr(v),O,mt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Em.upload(P,nr(v),O,mt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,S),ln.bind(n,S)}}return S}function ar(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)mt.setupRenderTarget(e);else if(o.__hasExternalTextures)mt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);mt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&mt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function or(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,sn.convert(c),sn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,sn.convert(u),sn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await nn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;mt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=sn.convert(t.format),_=sn.convert(t.type),v;t.isData3DTexture?(mt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(mt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(mt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&mt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?mt.setTextureCube(e,0):e.isData3DTexture?mt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?mt.setTexture2DArray(e,0):mt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return bt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wn._getDrawingBufferColorSpace(e),t.unpackColorSpace=wn._getUnpackColorSpace()}},W=(e,t=0,n=1)=>e<t?t:e>n?n:e,G=(e,t,n)=>e+(t-e)*n,u_=(e,t,n)=>{let r=W((n-e)/(t-e));return r*r*(3-2*r)},K=(e,t)=>1-Math.exp(-e*t);function d_(e){let t=e>>>0||1,n=(()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296});return n.range=(e,t)=>e+(t-e)*n(),n.int=e=>Math.floor(n()*e),n.pick=e=>e[Math.floor(n()*e.length)],n}var f_=24e3,p_=Math.PI*2,m_=(e,t,n)=>typeof e==`number`?e:e(t,n),q=class{sec;d;constructor(e){this.sec=e,this.d=new Float32Array(Math.ceil(e*f_))}tone(e,t,n,r,i=[1]){let a=Math.floor(e*f_),o=Math.min(this.d.length-a,Math.floor(t*f_)),s=0;for(let e=0;e<o;e++){let o=e/f_,c=o/t;s+=m_(n,o,c)/f_;let l=m_(r,o,c);if(l===0)continue;let u=0;for(let e=0;e<i.length;e++)i[e]&&(u+=i[e]*Math.sin(s*p_*(e+1)));this.d[a+e]+=u*l}return this}hiss(e,t,n,r,i){let a=Math.floor(e*f_),o=Math.min(this.d.length-a,Math.floor(t*f_)),s=0,c=0;for(let e=0;e<o;e++){let o=e/f_,l=o/t,u=2*Math.sin(Math.PI*Math.min(.24,m_(n,o,l)/f_));s+=u*c;let d=Math.random()*2-1-s-c/r;c+=u*d,this.d[a+e]+=c/Math.sqrt(r)*m_(i,o,l)}return this}hit(e,t,n,r=1){for(let[i,a,o]of n)this.tone(e,Math.min(this.sec-e,o*5),t*i,e=>r*a*Math.exp(-e/o)*Math.min(1,e*900));return this}pluck(e,t,n,r=.996,i=.5){let a=Math.round(f_/t),o=new Float32Array(a),s=0;for(let e=0;e<a;e++)s+=(Math.random()*2-1-s)*i,o[e]=s;let c=Math.floor(e*f_);for(let e=0,t=0;c+e<this.d.length;e++){let i=(t+1)%a,s=o[t];this.d[c+e]+=s*n,o[t]=(s*.5+o[i]*.5)*r,t=i}return this}growl(e,t,n,r,i,a){let o=Math.floor(e*f_),s=Math.min(this.d.length-o,Math.floor(t*f_)),c=0,l=0,u=a.map(()=>[0,0]);for(let e=0;e<s;e++){let s=e/f_,d=s/t;e%90==0&&(l=(Math.random()*2-1)*i),c+=m_(n,s,d)*(1+l)/f_;let f=(c%1*2-1)*.7+(Math.random()*2-1)*i*.7,p=0;for(let e=0;e<a.length;e++){let t=2*Math.sin(Math.PI*a[e]/f_),n=u[e];n[0]+=t*n[1];let r=f-n[0]-n[1]*.16;n[1]+=t*r,p+=n[1]*(1-e*.22)}this.d[o+e]+=p*.35*m_(r,s,d)}return this}lowpass(e){let t=1-Math.exp(-p_*e/f_),n=0;for(let e=0;e<this.d.length;e++)n+=(this.d[e]-n)*t,this.d[e]=n;return this}done(e=.8,t=0){let n=this.d,r=Math.floor(t*f_);if(r){let e=n.length-r,t=new Float32Array(e);for(let i=0;i<e;i++)t[i]=i<r?n[i]*Math.sqrt(i/r)+n[e+i]*Math.sqrt(1-i/r):n[i];this.d=t}let i=1e-6;for(let e of this.d)i=Math.max(i,Math.abs(e));for(let t=0;t<this.d.length;t++)this.d[t]*=e/i;if(!r){let e=Math.min(400,this.d.length>>1);for(let t=0;t<e;t++)this.d[this.d.length-1-t]*=t/e}return this}},h_=(e,t)=>(n,r)=>Math.min(1,n/e)*Math.min(1,(1-r)/t),g_=e=>440*2**((e-69)/12);function __(e,t,n,r=1){let i=t;return n.forEach(([t,a],o)=>{let s=g_(t),c=o?g_(n[o-1][0]):s*.86,l=o===n.length-1,u=l?.011:.004,d=(e,t)=>Math.min(1,e/.05)*(l?(1-t)**.8:1-.55*t**3);e.tone(i,a,e=>(c+(s-c)*Math.min(1,e/.07))*(1+u*Math.sin(e*33)*Math.min(1,e*2)),(e,t)=>r*.8*d(e,t),[1,.1,.05]),e.hiss(i,a,s*1.01,9,(e,t)=>r*.35*d(e,t)),e.hiss(i,.09,4200,1.2,(e,t)=>r*.12*(1-t)),i+=a*(l?1:.96)}),e}var v_=[[1,1,2.6],[1.5,.5,2],[2.02,.55,1.3],[2.74,.35,.8],[3.7,.22,.5],[5.2,.14,.25]],y_=[[.5,.7,5],[1,1,3.6],[1.19,.55,3],[1.56,.4,2.2],[2,.5,1.6],[2.66,.3,1],[3.4,.22,.6],[4.8,.14,.3]],b_={cry:()=>{let e=new q(1.1);for(let[t,n,r,i]of[[0,.16,2900,.6],[.19,.62,3150,1]])e.tone(t,n,(e,t)=>(r-900*t*t+160*Math.sin(e*480))*.72,(e,t)=>i*h_(.012,.4)(e,t),[1,.55,.38,.12]),e.hiss(t,n,4300,2.4,(e,t)=>.4*i*h_(.01,.4)(e,t));return e.done(.7)},flap:()=>new q(.24).hiss(0,.24,(e,t)=>520-300*t,.8,(e,t)=>Math.sin(Math.PI*t**.6)**2).done(.5),boost:()=>new q(1.1).hiss(0,1.1,(e,t)=>420+1500*Math.sin(Math.PI*t**.5),.9,(e,t)=>Math.sin(Math.PI*t**.45)**1.6).done(.55),bump:()=>new q(.5).tone(0,.4,(e,t)=>120-60*t,e=>Math.exp(-e*13)).hiss(0,.4,900,.7,e=>.8*Math.exp(-e*18)).done(.7),lampon:()=>new q(.9).hiss(0,.05,3e3,.9,(e,t)=>1-t).hiss(.03,.8,(e,t)=>700+900*t,.8,(e,t)=>.7*Math.sin(Math.PI*t**.35)**2).hit(.02,1180,[[1,.25,.2],[2.7,.12,.1]]).done(.5),lampoff:()=>new q(.7).hiss(0,.6,(e,t)=>1500-1100*t,.8,(e,t)=>(1-t)**2).done(.4),whistle:()=>__(new q(4.4),.05,[[81,.62],[84,.62],[86,2.7]]).done(.6),answer:()=>__(new q(5.2),.05,[[88,.5],[86,.55],[84,.5],[81,3.2]]).done(.6),found:()=>new q(4.2).hit(0,g_(74),v_,.7).hit(.16,g_(81),v_,.55).hit(.36,g_(86),v_,.42).done(.55),relic:()=>new q(5).pluck(0,g_(50),.9,.9985,.35).pluck(.34,g_(57),.7,.998,.4).pluck(.68,g_(62),.7,.9975,.4).pluck(1.2,g_(60),.6,.997,.4).done(.6),ignite:()=>new q(1.6).hiss(0,1.5,(e,t)=>380+700*t**.5,.7,(e,t)=>t<.08?t/.08:(1-t)**1.6).hit(.03,g_(69),v_,.16).done(.45),beacon:()=>new q(6).hiss(0,3.4,(e,t)=>160+900*t**.4,.6,(e,t)=>t<.12?t/.12:(1-t)**1.4).tone(0,2.6,(e,t)=>66-24*t,(e,t)=>.9*(1-t)**2).hit(.25,g_(50),y_,.6).hit(.25,g_(57),y_,.35).done(.85),page:()=>new q(.5).hiss(0,.42,(e,t)=>1800+2600*t,.8,(e,t)=>Math.sin(Math.PI*t)*(.5+.5*Math.sin(e*190))).done(.3),tick:()=>new q(.12).hit(0,1700,[[1,1,.012],[2.3,.5,.008]]).done(.25),crack:()=>{let e=new q(2.6);for(let t=0;t<9;t++){let n=(t/9)**1.7*1.2;e.hiss(n,.1,900+Math.random()*2600,2,e=>(.4+Math.random()*.02)*Math.exp(-e*60))}return e.tone(0,1.8,e=>2600*Math.exp(-e*7)+70,e=>Math.exp(-e*3.2),[1,.3]),e.done(.8)},boom:()=>new q(4).tone(0,3.6,(e,t)=>58-26*t,e=>Math.min(1,e*30)*Math.exp(-e*1.3),[1,.4,.2]).hiss(0,3.6,(e,t)=>500-420*t**.4,.6,e=>Math.exp(-e*1.6)).done(.95),slide:()=>{let e=new q(7);e.hiss(0,7,e=>120+40*Math.sin(e*2.1),.6,1.1).hiss(0,7,e=>420+160*Math.sin(e*3.7),.6,.55).hiss(0,7,2600,.6,.12);for(let t=0;t<34;t++)e.tone(Math.random()*6.3,.6,38+Math.random()*34,e=>1.1*Math.min(1,e*50)*Math.exp(-e*8));return e.done(.9,1)},gust:()=>new q(3.4).hiss(0,3.4,(e,t)=>260+760*Math.sin(Math.PI*t),2.2,(e,t)=>Math.sin(Math.PI*t)**2).done(.6),bell:()=>new q(9).hit(0,98,y_).hiss(0,.05,1400,1,(e,t)=>.5*(1-t)).done(.95),drum:()=>new q(2.4).tone(0,2,e=>64+60*Math.exp(-e*30),e=>Math.exp(-e*4.2),[1,.35,.12]).hiss(0,.16,700,.8,e=>.5*Math.exp(-e*40)).done(.95),gong:()=>{let e=new q(8);for(let t=0;t<22;t++){let n=70*(1+t*.61+Math.random()*.3);e.tone(0,7.6,n*(1+.002*t),e=>1/(1+t*.22)*(1-Math.exp(-e*(18-t*.7)))*Math.exp(-e*(.42+t*.09)))}return e.done(.9)},door:()=>{let e=new q(8);return e.hiss(0,7.6,e=>90+30*Math.sin(e*5),1.4,(e,t)=>Math.sin(Math.PI*t)**.6).growl(0,7.6,e=>41+5*Math.sin(e*1.7),(e,t)=>.9*Math.sin(Math.PI*t)**.5,.35,[180,420,910]),e.hit(0,49,y_,.8).hit(7,41,y_,.8),e.done(.95)},chain:()=>{let e=new q(2.4);for(let t=0;t<13;t++)e.hit(.05+t*.13+Math.random()*.05,520+Math.random()*900,[[1,.6,.12],[2.41,.5,.08],[3.9,.3,.05]],.5+Math.random()*.5);return e.done(.5)},clink:()=>new q(1.2).hit(0,1320,[[1,.6,.3],[2.76,.4,.16],[5.4,.2,.07]]).done(.35),caw:()=>{let e=new q(1.1);for(let t of[0,.42])e.growl(t,.33,(e,t)=>560-120*t,h_(.02,.4),.3,[1250,2100]);return e.done(.5)},honk:()=>new q(.5).growl(0,.38,(e,t)=>330+90*Math.sin(Math.PI*t),h_(.03,.3),.08,[820,1700]).done(.4),hoot:()=>{let e=new q(2.2);for(let[t,n]of[[0,.26],[.4,.9]])e.tone(t,n,e=>330-18*e,h_(.06,.5),[1,.18,.05]);return e.done(.5)},howl:()=>new q(4.6).tone(0,4.4,(e,t)=>260+330*Math.min(1,e*1.4)-200*t**5+9*Math.sin(e*31),(e,t)=>h_(.5,.45)(e,t),[1,.5,.24,.12]).lowpass(1700).done(.5),tiger:()=>new q(4.6).growl(0,4.3,(e,t)=>47+26*Math.sin(Math.PI*t)+4*Math.sin(e*40),(e,t)=>h_(.35,.5)(e,t),.5,[210,520,1150]).tone(0,4.2,34,(e,t)=>.5*Math.sin(Math.PI*t)).done(.95),dragon:()=>new q(7).growl(0,6.8,(e,t)=>30+16*Math.sin(Math.PI*t)+2*Math.sin(e*9),(e,t)=>Math.sin(Math.PI*t)**.8,.3,[130,310,760]).tone(0,6.6,(e,t)=>96+46*Math.sin(Math.PI*t)+3*Math.sin(e*17),(e,t)=>.35*Math.sin(Math.PI*t)**2,[1,.5,.3]).done(.95),bell2:()=>new q(3).hit(0,g_(86),v_).done(.4),deer:()=>new q(1.8).tone(0,1.6,(e,t)=>720+260*Math.sin(Math.PI*t)+14*Math.sin(e*50),h_(.1,.5),[1,.4,.2]).lowpass(2400).done(.35),chitter:()=>{let e=new q(1.9);for(let t=0;t<46;t++)e.hiss(t*.036+Math.random()*.02,.03,1500+Math.random()*3e3,3,(e,n)=>(1-n)*(.4+.6*Math.sin(t/14.6)));return e.done(.5)},scuttle:()=>{let e=new q(3);for(let t=0;t<90;t++)e.hiss(t*.029+Math.random()*.02,.025,700+Math.random()*1300,2,(e,n)=>(1-n)*Math.sin(Math.PI*t/90));return e.growl(0,2.8,38,(e,t)=>.5*Math.sin(Math.PI*t),.4,[160,420]),e.done(.75)},weep:()=>{let e=new q(3.2);for(let t=0;t<5;t++)e.tone(t*.42,.4,(e,n)=>620-40*t+120*(1-n)+12*Math.sin(e*44),(e,n)=>(1-t*.12)*h_(.05,.6)(e,n),[1,.6,.35,.16]);return e.hiss(0,2.6,1400,2,(e,t)=>.12*(1-t)),e.lowpass(2600).done(.45)},screech:()=>new q(1.3).growl(0,1.2,(e,t)=>900+700*Math.sin(Math.PI*t)+90*Math.sin(e*160),h_(.02,.5),.35,[1700,2900,4100]).done(.7),whisper:()=>{let e=new q(3.4);for(let t=0;t<11;t++){let n=t*.27+Math.random()*.08;e.hiss(n,.22,900+Math.random()*2600,3.4,(e,t)=>Math.sin(Math.PI*t)*(.3+Math.random()*.02))}return e.done(.35)},giggle:()=>{let e=new q(1.5);for(let t=0;t<6;t++)e.tone(t*.17,.12,(e,n)=>760+t%2*130-160*n,h_(.02,.5),[1,.35,.2]);return e.done(.3)},heart:()=>{let e=new q(1.5);for(let[t,n]of[[0,1],[.27,.7]])e.tone(t,.42,e=>44+26*Math.exp(-e*22),e=>n*Math.min(1,e*60)*Math.exp(-e*10),[1,.3]);return e.done(.95)},laugh:()=>{let e=new q(4);for(let t=0;t<9;t++)e.growl(t*.36,.3,82-t*2,h_(.04,.5),.12,[320,700]);return e.done(.6)},horn:()=>new q(6.4).tone(0,6.2,e=>73*(1+.006*Math.sin(e*5))*(.94+.06*Math.min(1,e*2)),(e,t)=>Math.sin(Math.PI*t)**.55,[1,.8,.62,.42,.3,.2,.12]).tone(0,6.2,73.8,(e,t)=>.6*Math.sin(Math.PI*t)**.6,[1,.7,.5,.3]).lowpass(900).done(.8),march:()=>{let e=new q(1.25);for(let t=0;t<22;t++){let t=.02+Math.random()*.09;e.tone(t,.3,58+Math.random()*30,e=>.4*Math.exp(-e*20)),e.hiss(t,.14,500+Math.random()*1200,1.2,e=>.25*Math.exp(-e*30))}for(let t=0;t<7;t++)e.hit(.6+Math.random()*.3,1600+Math.random()*1800,[[1,.05,.05],[2.6,.03,.03]]);return e.done(.6)},drip:()=>new q(.5).tone(0,.3,e=>900+1500*e*4,e=>Math.exp(-e*26)).done(.3),xiao:()=>{let e=new q(4.2),t=g_(62);return e.tone(0,4,e=>t*(1+.008*Math.sin(e*30)*Math.min(1,Math.max(0,e-.5)))*(.975+.025*Math.min(1,e*9)),(e,t)=>Math.min(1,e/.14)*(1-t)**.7,[1,.36,.2,.05,.03]),e.hiss(0,4,t*2,3,(e,t)=>.12*Math.min(1,e/.05)*(1-t)),e.done(.6)},qin:()=>new q(6).pluck(0,g_(50),1,.9988,.28).hiss(0,.03,900,1,(e,t)=>.3*(1-t)).lowpass(3400).done(.7),zhong:()=>new q(6).hit(0,g_(62),v_).done(.6),bow:()=>{let e=new q(4.4),t=g_(62);return e.growl(0,4.2,e=>t*(1+.009*Math.sin(e*35)*Math.min(1,e*1.4))*(.97+.03*Math.min(1,e*7)),(e,t)=>Math.min(1,e/.2)*Math.min(1,(1-t)*3),.012,[420,900,1900]),e.done(.5)},pad:()=>{let e=new q(9),t=g_(50);for(let n of[-.006,0,.0065])e.tone(0,9,e=>t*(1+n+.0012*Math.sin(e*2+n*900)),.3,[1,.5,.3,.16,.12,.06,.05]);return e.hiss(0,9,t*4,4,.1),e.lowpass(900).done(.5,1.5)},choir:()=>{let e=new q(9),t=g_(50);for(let n of[-.007,0,.006,.011])e.growl(0,9,e=>t*(1+n+.006*Math.sin(e*(4.6+n*90))),.3,.008,[430,820,2500]);return e.lowpass(1800).done(.5,1.5)},wind:()=>new q(9).hiss(0,9,e=>330+130*Math.sin(e*.9)+60*Math.sin(e*2.3),1.1,e=>.8+.2*Math.sin(e*1.7)).hiss(0,9,130,.7,.9).done(.7,1.5),howlwind:()=>new q(9).hiss(0,9,e=>900+300*Math.sin(e*1.3)+130*Math.sin(e*3.1),12,e=>.6+.4*Math.sin(e*.8)).hiss(0,9,e=>1500+260*Math.sin(e*.9+2),14,e=>.3+.3*Math.sin(e*1.3+1)).done(.6,1.5),deep:()=>{let e=new q(10);return e.hiss(0,10,e=>70+16*Math.sin(e*.6),2,1).tone(0,10,e=>36.7+.3*Math.sin(e*.8),.5,[1,.5,.25]),e.done(.7,1.5)},fire:()=>{let e=new q(5).hiss(0,5,260,.6,.5);for(let t=0;t<60;t++)e.hiss(Math.random()*4.8,.02,1200+Math.random()*3e3,1.6,(e,t)=>(1-t)*(.3+Math.random()*.01));return e.done(.5,.6)}},x_=[[0,69,`xiao`,.9],[1,72,`xiao`,.9],[2,74,`xiao`,1],[4,77,`xiao`,1],[5.5,74,`xiao`,.7],[6,72,`xiao`,.9],[8,69,`xiao`,.8],[9,72,`xiao`,.8],[10,67,`xiao`,.9],[12,69,`xiao`,.9],[16,69,`bow`,.8],[17,72,`bow`,.8],[18,74,`bow`,.9],[20,79,`bow`,1],[21.5,77,`bow`,.8],[22,74,`bow`,.9],[24,72,`bow`,.8],[25,69,`bow`,.8],[26,72,`bow`,.8],[27,77,`bow`,.8],[28,74,`bow`,1],...[[0,38],[4,34],[8,36],[12,33],[16,38],[20,34],[24,36],[28,38]].flatMap(([e,t])=>[[e,t,`pad`,.9],[e,t+7,`pad`,.7],[e,t+12,`choir`,e>=16?.6:.3],[e,t+24,`qin`,.8],[e+1,t+31,`qin`,.5],[e+2,t+36,`qin`,.5],[e+3,t+31,`qin`,.4]]),[0,50,`zhong`,.5],[16,50,`zhong`,.6],[28,62,`zhong`,.5]],S_=[62,65,67,69,72,74,77,79,81],C_=[62,63,67,68,72,74,75,79],w_={snow:{scale:S_,lead:[`qin`,`qin`,`xiao`],low:[38,34,36],rate:.24,pad:.45,choir:0},crater:{scale:S_,lead:[`zhong`,`qin`,`bow`],low:[38,41,36],rate:.32,pad:.55,choir:.22},ice:{scale:[74,77,79,81,84,86],lead:[`zhong`],low:[38,38,45],rate:.2,pad:.4,choir:.35},cave:{scale:C_,lead:[`qin`],low:[38],rate:.12,pad:.35,choir:0},well:{scale:C_,lead:[`zhong`],low:[38,37],rate:.16,pad:.5,choir:.2},cavern:{scale:C_,lead:[`zhong`,`bow`,`qin`],low:[38,39,36],rate:.24,pad:.5,choir:.35},rift:{scale:C_,lead:[`bow`],low:[33,34,32],rate:.12,pad:.55,choir:.35},gate:{scale:C_,lead:[`zhong`,`bow`],low:[26,27,26],rate:.16,pad:.7,choir:.6},loop:{scale:[86,87],lead:[`zhong`],low:[38],rate:.05,pad:.25,choir:0}},T_={snow:[.14,.4,.1,0],crater:[.24,.3,.05,.05],ice:[.55,.03,.05,.25],cave:[.4,.05,.05,.3],well:[.6,.12,.12,.4],cavern:[.62,.04,.02,.4],rift:[.6,.14,.07,.6],gate:[.7,.04,.02,.75],loop:[.5,0,0,.4]},E_=class{set;ac=null;bufs=new Map;master;music;sound;verb;wetG;loops=new Map;zone=`snow`;beat=0;nextNote=0;chord=0;root=38;quietTill=0;hush=1;tension=0;lastHeart=0;muteMusic=!1;constructor(e){this.set=e}start(){if(this.ac){this.ac.state===`suspended`&&this.ac.resume();return}let e=window.AudioContext??window.webkitAudioContext,t;if(!e)return;try{t=new e({latencyHint:`interactive`})}catch{return}this.ac=t,this.master=t.createGain();let n=t.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=6,n.attack.value=.004,n.release.value=.2,this.master.connect(n).connect(t.destination),this.music=t.createGain(),this.sound=t.createGain(),this.music.connect(this.master),this.sound.connect(this.master),this.verb=t.createConvolver(),this.wetG=t.createGain(),this.verb.connect(this.wetG).connect(this.master);let r=Math.floor(t.sampleRate*4.2),i=t.createBuffer(2,r,t.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e),n=0;for(let e=0;e<r;e++){let i=e/r,a=.62*(1-i)+.06;n+=(Math.random()*2-1-n)*a,t[e]=n*Math.exp(-i*6.2)*Math.min(1,e/500)}}this.verb.buffer=i,this.volumes(),this.master.gain.value=0,this.loop(`wind`,.2),this.loop(`howlwind`,0),this.loop(`deep`,0),this.loop(`slide`,0),this.loop(`fire`,0),this.loop(`rush`,0,`wind`,1.9),t.state===`suspended`&&t.resume(),this.fade(1,1.5);let a=Object.keys(b_),o=()=>{let e=a.shift();e&&(this.buffer(e),setTimeout(o,60))};setTimeout(o,1500)}volumes(){if(!this.ac)return;let e=this.ac.currentTime;this.music.gain.setTargetAtTime(this.set.music*.62,e,.1),this.sound.gain.setTargetAtTime(this.set.sound,e,.1),this.master.gain.setTargetAtTime(this.set.master,e,.1)}fade(e,t){if(!this.ac)return;let n=this.master.gain,r=this.ac.currentTime;n.cancelScheduledValues(r),n.setValueAtTime(n.value,r),n.linearRampToValueAtTime(e*this.set.master,r+t)}suspend(e){this.ac&&(e?this.ac.suspend():this.ac.resume())}buffer(e){let t=this.bufs.get(e);if(!t){let n=b_[e];if(!n)throw Error(`no sound `+e);let r=n().d;(t=this.ac.createBuffer(1,r.length,f_)).getChannelData(0).set(r),this.bufs.set(e,t)}return t}loop(e,t,n=e,r=1){let i=this.ac,a=i.createBufferSource(),o=i.createGain();a.buffer=this.buffer(n),a.loop=!0,a.playbackRate.value=r,o.gain.value=t,a.connect(o).connect(this.sound),a.start(),this.loops.set(e,{src:a,g:o,want:t})}level(e,t,n=.4,r=0){let i=this.loops.get(e);i&&this.ac&&(Math.abs(i.want-t)>.004&&(i.want=t,i.g.gain.setTargetAtTime(t,this.ac.currentTime,n)),r&&i.src.playbackRate.setTargetAtTime(r,this.ac.currentTime,.3))}play(e,t={}){let n=this.ac;if(!n||n.state!==`running`)return;if(t.pos){n.listener;let e=t.pos,r=this.at;if(Math.hypot(e.x-r[0],e.y-r[1],e.z-r[2])>(t.ref??12)*60)return}let r=n.createBufferSource(),i=n.createGain();r.buffer=this.buffer(e),r.playbackRate.value=(t.rate??1)*(t.music?1:.98+Math.random()*.04),i.gain.value=t.gain??1;let a=i;if(r.connect(i),t.pos){let e=n.createPanner();e.panningModel=`HRTF`,e.distanceModel=`inverse`,e.refDistance=t.ref??12,e.rolloffFactor=1,e.positionX.value=t.pos.x,e.positionY.value=t.pos.y,e.positionZ.value=t.pos.z,i.connect(e),a=e}a.connect(t.music?this.music:this.sound);let o=n.createGain();o.gain.value=(t.wet??1)*(t.music?this.set.music:this.set.sound),a.connect(o).connect(this.verb),r.start(n.currentTime+(t.delay??0)),r.onended=()=>{a.disconnect(),o.disconnect(),i.disconnect()}}note(e,t,n,r=0){let i=this.ac;if(!i||i.state!==`running`)return;let a=e===`qin`||e===`pad`||e===`choir`?50:62;if(e===`pad`||e===`choir`){let o=i.createBufferSource(),s=i.createGain(),c=i.currentTime+r;o.buffer=this.buffer(e),o.loop=!0,o.playbackRate.value=2**((t-a)/12),s.gain.setValueAtTime(0,c),s.gain.linearRampToValueAtTime(n*.4,c+1.6),s.gain.setTargetAtTime(0,c+4.2,1.5),o.connect(s),s.connect(this.music),s.connect(this.verb),o.start(c,Math.random()*5),o.stop(c+11),o.onended=()=>s.disconnect()}else this.play(e,{gain:n*.5,rate:2**((t-a)/12),music:!0,wet:.8,delay:r})}theme(e=0,t=32,n=1,r=1.02){if(this.ac){for(let[i,a,o,s]of x_)i>=e&&i<t&&this.note(o,a,s*n,(i-e)*r+.05);this.quietTill=this.ac.currentTime+(t-e)*r}}silence(e){this.ac&&(this.quietTill=this.ac.currentTime+e)}at=[0,0,0];update(e,t,n,r,i){let a=this.ac;if(!a)return;let o=a.currentTime,s=t.matrixWorld.elements,c=a.listener;this.at=[s[12],s[13],s[14]],c.positionX?(c.positionX.value=s[12],c.positionY.value=s[13],c.positionZ.value=s[14],c.forwardX.value=-s[8],c.forwardY.value=-s[9],c.forwardZ.value=-s[10],c.upX.value=s[4],c.upY.value=s[5],c.upZ.value=s[6]):(c.setPosition(s[12],s[13],s[14]),c.setOrientation(-s[8],-s[9],-s[10],s[4],s[5],s[6])),this.zone=n.zone;let l=T_[n.zone];this.wetG.gain.setTargetAtTime(l[0],o,.8),this.level(`wind`,l[1]*(.8+n.storm*1.5)*W(.6+t.position.y/900,.5,1.4),.8),this.level(`howlwind`,l[2]+n.storm*.4,.8),this.level(`deep`,l[3],1);let u=W((r-12)/50);if(this.level(`rush`,u*u*.55,.15,1.4+u*1.3),this.hush+=((o<this.quietTill?0:1)-this.hush)*K(1,e),this.tension>.05&&o-this.lastHeart>1.5-this.tension*.75&&(this.lastHeart=o,this.play(`heart`,{gain:.35+this.tension*.5,wet:.1})),!i||this.muteMusic||o<this.nextNote||(this.nextNote=o+.535,this.beat++,o<this.quietTill))return;let d=w_[this.zone];this.beat%16==0&&(this.root=d.low[this.chord++%d.low.length],this.note(`pad`,this.root,d.pad),this.note(`pad`,this.root+7,d.pad*.7),d.choir&&this.note(`choir`,this.root+12,d.choir),this.tension>.4&&this.note(`choir`,this.root+13,this.tension*.5));let f=Math.floor(this.beat/8);if(Math.sin(f*1.7)+Math.sin(f*.63)>-.1&&Math.random()<d.rate*(this.beat%4==0?1.7:.75)){let e=d.scale,t=d.lead[Math.floor(f/2)%d.lead.length];this.step=W(this.step+Math.floor(Math.random()*5)-2,0,e.length-1),this.note(t,e[Math.round(this.step)]-(t===`qin`?12:0),.4+Math.random()*.25)}}step=3},e1=[],t1=[],n1=0,r1=new Map,i1=new Map,a1=[];function o1(e){let t=new So;return t.setAttribute(`position`,new io(e.pos,3)),t.setAttribute(`normal`,new io(e.nor,3)),t.setAttribute(`aC`,new io(e.c,4)),t.setAttribute(`aJ`,new io(e.j,4)),t.setIndex(new io(e.idx,1)),t.computeBoundingSphere(),t.computeBoundingBox(),t}function s1(e,t,n,r={}){let i=i1.get(e);return i||(i=new Promise(i=>{if(!e1.length)for(let e=0;e<2;e++){let t=new Worker(new URL(new URL(`forge.worker-Cp0fl5d_.js`,import.meta.url).href,``+import.meta.url),{type:`module`});t1.push(0),e1.push(t),t.onmessage=t=>{let n=r1.get(t.data.id);r1.delete(t.data.id),t1[e]--,n(t.data.g)},t.onerror=e=>console.error(`forge`,e.message)}let a=performance.now(),o=t1[0]<=t1[1]?0:1;t1[o]++,r1.set(++n1,t=>{a1.push([e,Math.round(performance.now()-a),t.idx.length/3]),i(o1(t))}),e1[o].postMessage({id:n1,list:t().list,cell:n,blend:r.blend??n*.8,rough:r.rough})}),i1.set(e,i)),i}function c1(e,t,n,r,i={}){let a=new H(new So,r);return a.visible=!1,s1(e,t,n,i).then(e=>{a.geometry=e,a.visible=!0}),a}function l1(e,t,n,r,i){e.beginPath(),e.moveTo(t[0][0],t[0][1]);for(let n=1;n<t.length-1;n++)e.quadraticCurveTo(t[n][0],t[n][1],(t[n][0]+t[n+1][0])/2,(t[n][1]+t[n+1][1])/2);e.lineTo(t[t.length-1][0],t[t.length-1][1]),i&&(e.fillStyle=i,e.fill()),e.lineWidth=n,e.strokeStyle=r,e.lineCap=e.lineJoin=`round`,e.stroke()}var u1=`#1d1512`,d1=`#8e2a1c`,f1=`#2f6a5a`,p1=`#b98436`,m1=`#e9e0cc`;function h1(e,t,n,r,i,a,o){let s=o?`#cfe9df`:i,c=o?`#5fd0b4`:u1;l1(e,[[t-13*r,n],[t-15*r,n-34*r],[t-9*r,n-58*r],[t+9*r,n-58*r],[t+16*r,n-34*r],[t+12*r,n],[t-13*r,n]],2.4*r,c,s);for(let i=0;i<4;i++)l1(e,[[t-13*r,n-(12+i*11)*r],[t,n-(9+i*11)*r],[t+13*r,n-(12+i*11)*r]],1.3*r,c);e.beginPath(),e.ellipse(t+2*r,n-68*r,8*r,9.5*r,0,0,7),e.fillStyle=o?`#10201d`:m1,e.fill(),e.lineWidth=1.8*r,e.strokeStyle=c,e.stroke(),l1(e,[[t-9*r,n-70*r],[t,n-86*r],[t+11*r,n-71*r]],2.6*r,c,o?`#5fd0b4`:u1),l1(e,[[t,n-82*r],[t+(a-.5)*5*r,n-99*r]],2*r,o?c:d1),l1(e,[[t+17*r,n+2*r],[t+18*r,n-112*r]],2*r,c),l1(e,[[t+18*r,n-112*r],[t+27*r,n-104*r],[t+19*r,n-96*r]],2*r,c,o?c:`#7d8078`)}function g1(e,t,n,r,i,a){let o=a?`#f3fff9`:`#f6efdf`,s=a?`#5fd0b4`:u1,c=e=>t+e*r*i,l=e=>n+e*r;l1(e,[[c(-10),l(-4)],[c(-52),l(-46)],[c(-112),l(-52)],[c(-84),l(-24)],[c(-46),l(4)],[c(-8),l(12)],[c(-10),l(-4)]],2.6*r,s,o),l1(e,[[c(8),l(-6)],[c(34),l(-62)],[c(86),l(-92)],[c(70),l(-44)],[c(38),l(2)],[c(10),l(12)],[c(8),l(-6)]],2.6*r,s,o);for(let t=0;t<6;t++)l1(e,[[c(-32-t*12),l(-24-t*4)],[c(-42-t*11),l(-2-t*7)]],1.2*r,s),l1(e,[[c(26+t*8),l(-32-t*9)],[c(40+t*7),l(-10-t*11)]],1.2*r,s);l1(e,[[c(-18),l(20)],[c(-46),l(44)],[c(-24),l(42)],[c(-4),l(26)],[c(22),l(4)],[c(40),l(-8)],[c(52),l(-4)],[c(42),l(-20)],[c(20),l(-18)],[c(-12),l(4)],[c(-18),l(20)]],2.6*r,s,o),e.beginPath(),e.arc(c(36),l(-12),2.4*r,0,7),e.fillStyle=s,e.fill(),l1(e,[[c(2),l(24)],[c(6),l(52)]],1.4*r,s),e.beginPath(),e.ellipse(c(6),l(62),9*r,11*r,0,0,7),e.fillStyle=a?`#7dffd9`:`#f0a63a`,e.fill(),e.lineWidth=1.8*r,e.strokeStyle=s,e.stroke();let u=e.createRadialGradient(c(6),l(62),4,c(6),l(62),120*r);u.addColorStop(0,a?`rgba(120,255,215,.6)`:`rgba(250,170,60,.5)`),u.addColorStop(1,`rgba(0,0,0,0)`),e.fillStyle=u,e.fillRect(c(6)-130*r,l(62)-130*r,260*r,260*r)}function _1(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function v1(e,t,n,r){let i=d_(r);e.globalCompositeOperation=`destination-out`;for(let r=0;r<520;r++){e.globalAlpha=.12+i()*.6,e.beginPath();let r=i()*t,a=i()*n,o=1+i()**5*34;e.ellipse(r,a,o,o*(.3+i()),i()*3,0,7),e.fill()}e.globalAlpha=1,e.globalCompositeOperation=`source-over`}var y1=e=>{let t=new _c(e);return t.colorSpace=pt,t.anisotropy=4,t};function b1(){let e=2048,[t,n]=_1(e,640),[r,i]=_1(e,640),a=d_(12);n.fillStyle=`rgba(150,120,84,.55)`,n.fillRect(0,0,e,640);for(let t of[16,624]){n.fillStyle=d1,n.fillRect(0,t-9,e,18);for(let r=0;r<e;r+=46)l1(n,[[r,t],[r+12,t-10],[r+24,t],[r+36,t+10],[r+46,t]],3,p1)}for(let t=0;t<3;t++){let r=[[-20,640]];for(let n=0;n<=e;n+=90)r.push([n,300+t*60-(a()*130+(n%270==0?90:0))]);r.push([2068,640]),l1(n,r,3,u1,[`#4d6b66`,`#5e6350`,`#6e5a41`][t])}for(let t=0;t<26;t++){let t=a()*e,r=90+a()*210;l1(n,[[t,r],[t+26,r-20],[t+56,r-10],[t+88,r-24],[t+120,r],[t,r]],2,`#6c4a30`,`rgba(233,224,204,.55)`)}let o=(e,t,n,r,i,a)=>{for(let o=0;o<3;o++){let s=(150-o*38)*r,c=n-o*52*r;l1(e,[[t-s*.7,c],[t-s*.7,c-30*r],[t+s*.7,c-30*r],[t+s*.7,c],[t-s*.7,c]],2.4,i,a),l1(e,[[t-s*1.1,c-26*r],[t-s*.8,c-36*r],[t-s*.3,c-56*r],[t+s*.3,c-56*r],[t+s*.8,c-36*r],[t+s*1.1,c-26*r]],4,i,a);for(let n=-3;n<=3;n++)l1(e,[[t+n*s*.19,c],[t+n*s*.19,c-30*r]],2,i)}};o(n,1690,330,1.1,u1,`#a2482c`);for(let e=0;e<3;e++)for(let t=0;t<27;t++)h1(n,90+t*50+e%2*22+a()*6,430+e*78,.92+e*.12,[d1,f1,`#4c4660`][(t+e)%3],a(),!1);g1(n,1520,250,1.35,1,!1),v1(n,e,640,5),i.fillStyle=`rgba(2,12,12,.94)`,i.fillRect(0,0,e,640),i.save(),i.translate(0,332.8),i.scale(1,-1),o(i,1690,-30,1.1,`#5fd0b4`,`#0d3a34`),i.restore(),l1(i,[[40,110],[150,60],[230,80],[260,300],[250,600],[40,600],[40,110]],5,`#7dffd9`,`#04100f`),l1(i,[[146,66],[150,600]],9,`#eafff7`);for(let e=0;e<3;e++)for(let t=0;t<26;t++)h1(i,1928-t*58-e%2*24,430+e*78,.92+e*.12,``,a(),!0);return g1(i,420,250,1.5,-1,!0),l1(i,[[318,590],[300,480],[318,420],[350,420],[372,480],[360,590],[318,590]],3,`#ffd9a0`,`#5a2c12`),i.beginPath(),i.ellipse(334,398,13,16,0,0,7),i.fillStyle=`#ffe9c8`,i.fill(),l1(i,[[350,440],[392,420],[420,400]],9,`#ffb45c`),{first:y1(t),second:y1(r)}}var x1=null,S1=()=>x1??=b1(),C1=1300,w1=-412,T1=-962,E1=((e,t,n)=>{let r=Math.hypot(e,t,n);return[e/r,t/r,n/r]})(.36,.5,-.79),J={hut:[40,1132],hamlet:[250,1010],birch:[-430,960],tiger:[-790,660],snowmen:[420,850],windburial:[690,930],plane:[880,380],icefall:[806,60],spring:[800,-470],army:[-210,-980],beacon:[430,-900],deer:[-960,130],wolves:[-640,-760],glacier:[-770,340],bear:[-1010,-330],ginseng:[1020,-150],tarn:[980,660],grotto:[-150,742],altar:[0,-610]},e0=[[40,92,1132],[34,96,1086],[-14,101,1036],[52,108,978],[-26,116,922],[34,124,868],[-8,133,816],[0,140,770]],t0=(e,t,n,r)=>({x:Math.sin(e*Math.PI/180)*t,z:-Math.cos(e*Math.PI/180)*t,r:n,h:r}),n0=[t0(0,610,440,700),t0(60,600,380,575),t0(-66,610,400,625),t0(124,600,330,520),t0(-127,610,350,560)],r0=[{id:`main`,x:0,z:0,y:226,r:74},{id:`south`,x:0,z:196,y:216,r:27},{id:`bell`,x:118,z:142,y:222,r:27},{id:`drum`,x:-118,z:142,y:222,r:27},{id:`east`,x:206,z:26,y:240,r:30},{id:`west`,x:-206,z:26,y:240,r:30},{id:`feast`,x:146,z:-118,y:246,r:36},{id:`mirror`,x:-146,z:-118,y:246,r:36},{id:`north`,x:0,z:-206,y:264,r:38}],i0={x:0,y:-262,z:0,rx:452,ry:212,rz:404},a0=e=>44*Math.sin(e/150)*Math.min(1,Math.max(0,(600-e)/200)),o0={x:-640,y:34,z:236,rx:128,ry:66,rz:120},s0=[-700,34,160],c0=[0,-404,-196],l0=e=>({value:e}),Y={uTime:l0(0),uCam:l0(new z),uMoonDir:l0(new z(...E1)),uMoonCol:l0(new Si(0,0,0)),uSkyTop:l0(new Si(0,0,0)),uSkyMid:l0(new Si(0,0,0)),uSkyLow:l0(new Si(0,0,0)),uGlow:l0(new Si(0,0,0)),uAmbUp:l0(new Si(0,0,0)),uAmbDown:l0(new Si(0,0,0)),uDay:l0(0),uDark:l0(0),uLampPos:l0(new z),uLampCol:l0(new Si(0,0,0)),uPL:l0(Array.from({length:10},()=>new cr(0,-9999,0,1))),uPC:l0(Array.from({length:10},()=>new Si(0,0,0))),uPing:l0(Array.from({length:4},()=>new cr(0,0,0,-100))),uPingP:l0(Array.from({length:4},()=>0)),uFlash:l0(new cr(0,0,0,0)),uN3:l0(null),uWake:l0(null),uWakeAt:l0(new z(0,0,320)),uAir:l0(new cr(.0012,60,160,1)),uFog:l0(new Si(0,0,0)),uSlab:l0(new cr(-60,216,.06,1)),uSlabCol:l0(new Si(0,0,0)),uAurora:l0(.6),uSnow:l0(1),uExpo:l0(1),uGhost:l0(0),uBreath:l0(0),tDepth:l0(null),uRes:l0(new _n(1,1)),uInvVP:l0(new pr),uVP:l0(new pr)},u0=`
precision highp float;
precision highp sampler3D;
#define LIGHTS 10
#define PINGS 4
uniform float uTime, uDay, uDark, uAurora, uSnow, uGhost, uBreath;
uniform vec3 uCam, uMoonDir, uMoonCol, uSkyTop, uSkyMid, uSkyLow, uGlow, uAmbUp, uAmbDown, uLampPos, uLampCol, uFog, uSlabCol;
uniform vec4 uAir, uSlab;
uniform vec4 uPL[LIGHTS]; uniform vec3 uPC[LIGHTS];
uniform vec4 uPing[PINGS]; uniform float uPingP[PINGS];
uniform vec4 uFlash;
uniform sampler3D uN3;

float hash1(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float hash13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float sat(float x){ return clamp(x, 0., 1.); }

/** The sky without what stands in it. */
vec3 skyCol(vec3 d){
  float h = d.y;
  vec3 c = mix(uSkyMid, uSkyTop, smoothstep(.04, .6, h));
  c = mix(uSkyLow, c, smoothstep(-.08, .3, h));
  float m = max(dot(d, uMoonDir), 0.);
  return c + uGlow * (pow(m, 5.) * .16 + pow(m, 30.) * .34 + pow(m, 240.) * .7);
}
float hazeAt(float y){ return uAir.x * mix(1., exp(-max(y - uAir.y, 0.) / uAir.z), uAir.w); }
float hazeDepth(vec3 a, vec3 b){
  float l = distance(a, b), s = 0.;
  for (int i = 0; i < 4; i++) s += hazeAt(mix(a.y, b.y, (float(i) + .5) / 4.));
  return s / 4. * l;
}
vec3 hazeCol(vec3 d){
  vec3 up = skyCol(normalize(vec3(d.x, max(d.y, 0.) * .5 + .03, d.z)));
  return mix(uFog, up * .8 + uFog, uAir.w);
}
/** Rough transmittance between two points, clouds included: for the glowing things that are drawn on top. */
float seeThrough(vec3 a, vec3 b){
  float t = hazeDepth(a, b), mid = (a.y + b.y) * .5, lo = min(min(a.y, b.y), mid - .5), hi = max(max(a.y, b.y), mid + .5), l = distance(a, b);
  float r = length(b.xz), top = uSlab.w > .5 ? (r < 320. ? 180. : 34.) : uSlab.y - 8., bot = uSlab.w > .5 ? (r < 320. ? 152. : -60.) : uSlab.x;
  float in_ = max(0., min(hi, top) - max(lo, bot)) / (hi - lo);
  return exp(-t - in_ * l * uSlab.z * .7);
}
float lampFall(float d2, float r){ float w = sat(1. - d2 / (r * r)); return w * w / (1. + d2 / 90.) * mix(.46, 1., sat(d2 / 110.)); }

/** What a ring of the whistle draws on whatever it passes. x: the front, y: the trail behind it. */
vec2 pingAt(vec3 p){
  vec2 o = vec2(0.);
  for (int i = 0; i < PINGS; i++) {
    if (uPingP[i] <= 0.) continue;
    float w = uPing[i].w - distance(p, uPing[i].xyz);
    o.x = max(o.x, uPingP[i] * exp(-w * w / 6.));
    o.y = max(o.y, uPingP[i] * smoothstep(0., 3., w) * exp(-max(w, 0.) / 40.));
  }
  return o;
}

/** What hangs right by the lamp takes only a part of it. */
float gLamp = 1.;
/** Moon, sky, lantern and the lamps near by. sh is the baked shadow, sky how much of the sky is seen. */
vec3 inkLight(vec3 p, vec3 n, vec3 v, vec3 alb, float ao, float sh, float sky, float wrap, float gloss){
  float nl = max((dot(n, uMoonDir) + wrap) / (1. + wrap), 0.);
  vec3 amb = mix(uAmbDown, uAmbUp, n.y * .5 + .5) * sky;
  amb += uMoonCol * .07 * max(.5 - n.y * .5, 0.) * sky;
  // Under the earth the light comes from below, off the quicksilver and the mist
  amb += uFog * mix(1.75 - 1.35 * n.y, .22 * (.6 + .4 * n.y), uAir.w);
  amb += vec3(.05, .42, .24) * uAurora * .055 * sky * (n.y * .5 + .5);
  vec3 c = alb * (amb * (.18 + .82 * ao * ao) + uMoonCol * nl * sh);
  float fr = pow(1. - max(dot(n, v), 0.), 4.);
  c += uMoonCol * fr * .16 * sh * (.25 + .75 * max(dot(-v, uMoonDir), 0.)) * (.3 + alb);
  c += uMoonCol * gloss * pow(max(dot(n, normalize(uMoonDir + v)), 0.), mix(10., 120., gloss)) * sh * .8;
  vec3 L = uLampPos - p; float d2 = dot(L, L); L *= inversesqrt(d2 + .01);
  float f = lampFall(d2, 95.) * (.35 + .65 * ao) * exp(-sqrt(d2) * min(uAir.x * 3.2, .07)) * gLamp;
  c += alb * uLampCol * f * max((dot(n, L) + .22 + wrap * .3) / (1.22 + wrap * .3), 0.);
  c += uLampCol * gloss * pow(max(dot(n, normalize(L + v)), 0.), 46.) * f * .6;
  for (int i = 0; i < LIGHTS; i++) {
    vec3 q = uPL[i].xyz - p; float e2 = dot(q, q), r = uPL[i].w;
    if (e2 > r * r) continue;
    float w = 1. - e2 / (r * r);
    q *= inversesqrt(e2 + .01);
    w = w * w / (1. + e2 * 7. / (r * r)) * (.4 + .6 * ao) * mix(.4, 1., sat(e2 / (r * r * .05)));
    c += alb * uPC[i] * w * max((dot(n, q) + .3) / 1.3, 0.);
    c += uPC[i] * gloss * pow(max(dot(n, normalize(q + v)), 0.), 40.) * w * .5;
  }
  vec3 fl = uFlash.xyz - p; float fd = dot(fl, fl);
  c += alb * vec3(.62, .74, 1.) * uFlash.w * max(dot(n, normalize(fl)) * .6 + .4, 0.) / (1. + fd / 26000.);
  return c;
}
`;function d0(){let t=new Uint8Array(1048576),n=d_(99),r=new Uint8Array(512),i=Array.from({length:256},(e,t)=>t);for(let e=255;e>0;e--){let t=n.int(e+1);[i[e],i[t]]=[i[t],i[e]]}for(let e=0;e<512;e++)r[e]=i[e&255];let a=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],s=e=>e*e*e*(e*(e*6-15)+10),u=(e,t,n,i,o,s)=>{let c=a[r[r[r[e]+t]+n]%12];return c[0]*i+c[1]*o+c[2]*s},d=(e,t,n,r)=>{let i=Math.floor(e),a=Math.floor(t),o=Math.floor(n),c=e-i,l=t-a,d=n-o,f=i%r,p=a%r,m=o%r,h=(f+1)%r,g=(p+1)%r,_=(m+1)%r,v=s(c),y=s(l),b=s(d),x=(e,t,n)=>e+(t-e)*n;return x(x(x(u(f,p,m,c,l,d),u(h,p,m,c-1,l,d),v),x(u(f,g,m,c,l-1,d),u(h,g,m,c-1,l-1,d),v),y),x(x(u(f,p,_,c,l,d-1),u(h,p,_,c-1,l,d-1),v),x(u(f,g,_,c,l-1,d-1),u(h,g,_,c-1,l-1,d-1),v),y),b)},f=new Float32Array(1029).map(()=>n()),p=(e,t,n)=>{e*=7,t*=7,n*=7;let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=9;for(let s=-1;s<2;s++)for(let c=-1;c<2;c++)for(let l=-1;l<2;l++){let u=((r+l+7)%7+(i+c+7)%7*7+(a+s+7)%7*7*7)*3,d=(r+l+f[u]-e)**2+(i+c+f[u+1]-t)**2+(a+s+f[u+2]-n)**2;d<o&&(o=d)}return 1-Math.sqrt(o)},m=0;for(let e=0;e<64;e++)for(let n=0;n<64;n++)for(let r=0;r<64;r++){let i=r/64,a=n/64,o=e/64,s=d(i*4,a*4,o*4,4),c=d(i*8,a*8,o*8,8),l=d(i*16,a*16,o*16,16),u=p(i,a,o);t[m++]=Math.max(0,Math.min(255,(.5+.56*s+.27*c+.12*l)*255)),t[m++]=Math.max(0,Math.min(255,(.5+.55*c+.42*l)*255)),t[m++]=Math.max(0,Math.min(255,u*255)),t[m++]=Math.max(0,Math.min(255,(.5+.8*l)*255))}let h=new fr(t,64,64,64);return h.format=w,h.type=l,h.wrapS=h.wrapT=h.wrapR=e,h.minFilter=c,h.magFilter=o,h.generateMipmaps=!0,h.needsUpdate=!0,h}var f0=()=>{let e=new uu;return e.setAttribute(`position`,new io(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e},p0=u0+`
uniform sampler2D tDepth; uniform mat4 uInvVP; uniform vec2 uRes;
float behind(vec3 p, float soft){
  vec2 uv = gl_FragCoord.xy / uRes; float z = textureLod(tDepth, uv, 0.).r; if (z >= 1.) return 1.;
  vec4 q = uInvVP * vec4(vec3(uv, z) * 2. - 1., 1.); return clamp((distance(q.xyz / q.w, uCam) - distance(p, uCam)) / soft, 0., 1.);
}
`;function m0(e){return new il({uniforms:{...Y,...e.uniforms},transparent:!0,depthTest:!1,depthWrite:!1,side:e.side??2,...e.add?{blending:5,blendSrc:201,blendDst:201}:{blending:5,blendSrc:201,blendDst:205},vertexShader:`uniform float uTime; uniform vec3 uCam; uniform vec4 uAir; ${e.decl??``}
${e.vert}`,fragmentShader:p0+(e.decl??``)+e.frag})}var h0=class{all=[];pick=[];geo=f0();a;b;mesh;max=700;constructor(){this.a=new tc(new Float32Array(this.max*4),4).setUsage(vt),this.b=new tc(new Float32Array(this.max*4),4).setUsage(vt),this.geo.setAttribute(`iP`,this.a),this.geo.setAttribute(`iC`,this.b),this.mesh=new H(this.geo,m0({add:!0,decl:`varying vec2 vQ; varying vec3 vP; varying vec3 vK;`,vert:`attribute vec4 iP, iC; void main(){ vQ = position.xy; vK = iC.rgb; vec4 v = viewMatrix * vec4(iP.xyz, 1.); vP = iP.xyz; float d = length(v.xyz); v.xy += position.xy * iP.w * (1. + d * .0022); gl_Position = projectionMatrix * v; }`,frag:`void main(){ float r = length(vQ); if (r > 1.) discard; float g = exp(-r * r * 7.) * .5 + exp(-r * r * 60.) * 2.2 - .0006; g *= behind(vP, 2.5) * seeThrough(uCam, vP); gl_FragColor = vec4(vK * max(g, 0.), 1.); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5}add(e,t,n=30,r=1.4,i=1,a=.12){let o={p:e instanceof z?e:new z(...e),c:new Si(...t),r:n,k:i,g:r,flick:a,seed:Math.random()*99,on:!0};return this.all.push(o),o}drop(e){let t=this.all.indexOf(e);t>=0&&this.all.splice(t,1)}update(e,t,n){let r=this.pick;r.length=0;let i=0,a=this.a.array,o=this.b.array;for(let s of this.all){if(!s.on||s.k<=.003)continue;let c=s.p.x-e.x,l=s.p.y-e.y,u=s.p.z-e.z,d=c*c+l*l+u*u;if(d>17e5)continue;let f=s.k*(1-s.flick*(.5+.5*Math.sin(n*9.1+s.seed)*Math.sin(n*5.3+s.seed*2)));if(s.g>0&&i<this.max&&(a[i*4]=s.p.x,a[i*4+1]=s.p.y,a[i*4+2]=s.p.z,a[i*4+3]=s.g,o[i*4]=s.c.r*f,o[i*4+1]=s.c.g*f,o[i*4+2]=s.c.b*f,i++),s.r<=0)continue;let p=Math.sqrt(d),m=p<s.r*1.4?1:.35+.65*Math.max(0,(c*t.x+l*t.y+u*t.z)/p);r.push({l:s,w:s.r*s.k*m/(p+s.r*.5)})}this.geo.instanceCount=i,this.a.needsUpdate=this.b.needsUpdate=!0,r.sort((e,t)=>t.w-e.w);for(let e=0;e<10;e++){let t=r[e],i=Y.uPL.value[e],a=Y.uPC.value[e];if(!t){i.set(0,-9999,0,1),a.setRGB(0,0,0);continue}let o=t.l,s=r[10]?Math.min(1,(t.w/r[10].w-1)*4):1,c=o.k*s*(1-o.flick*(.5+.5*Math.sin(n*9.1+o.seed)*Math.sin(n*5.3+o.seed*2)));i.set(o.p.x,o.p.y,o.p.z,o.r),a.setRGB(o.c.r*c,o.c.g*c,o.c.b*c)}}},g0=class{mesh;vel={value:new z};amount={value:.3};shift={value:new z};ash={value:0};constructor(e=7e3){let t=f0(),n=new Float32Array(e*4);for(let e=0;e<n.length;e++)n[e]=Math.random();t.setAttribute(`iS`,new tc(n,4)),t.instanceCount=e,this.mesh=new H(t,m0({uniforms:{uVel:this.vel,uAmt:this.amount,uShift:this.shift,uAsh:this.ash},decl:`varying vec2 vQ; varying float vA; varying vec3 vP;`,vert:`attribute vec4 iS; uniform vec3 uVel, uShift; uniform float uAmt;
        void main(){
          vec3 B = vec3(64., 44., 64.); if (iS.w < .4) B *= .42;
          vec3 p = iS.xyz * B + uShift * (.75 + iS.w * .5) + vec3(sin(uTime * 1.3 + iS.w * 60.), 0., cos(uTime * 1.1 + iS.w * 80.)) * .5;
          p = mod(p - uCam + B * .5, B) - B * .5 + uCam; vP = p; vQ = position.xy;
          vA = step(iS.w * 1.6 + .02, uAmt * 1.15 + .02) * smoothstep(1.6, 6., distance(p, uCam)) * smoothstep(B.x * .5, B.x * .36, distance(p, uCam));
          vec4 v = viewMatrix * vec4(p, 1.); vec3 w = mat3(viewMatrix) * uVel; vec2 d = w.xy - v.xy * (w.z / min(v.z, -.5)) ; float L = length(d);
          vec2 ax = L > .01 ? d / L : vec2(1., 0.); float s = .009 + .014 * fract(iS.w * 17.), l = s + min(L * .0075, .7);
          v.xy += ax * position.x * l + vec2(-ax.y, ax.x) * position.y * s; gl_Position = vA > 0. ? projectionMatrix * v : vec4(2., 2., 2., 1.);
        }`,frag:`uniform float uAsh; void main(){ float a = smoothstep(1., .1, length(vQ)) * vA * behind(vP, .8); float d2 = dot(uLampPos - vP, uLampPos - vP);
        vec3 c = uMoonCol * .85 + uAmbUp * 2. + uFog * 2.2 + uLampCol * lampFall(d2, 40.) * .8; c = mix(c, c * vec3(.8, .7, .6), uAsh); gl_FragColor = vec4(c, 1.) * a * mix(.75, .35, uAsh); }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20}},_0=class{mesh;i=0;n;at;lo=1e9;hi=-1;constructor(e=3600){this.n=e;let t=f0();this.at=[`iA`,`iB`,`iC`].map(n=>{let r=new tc(new Float32Array(e*4),4);return r.setUsage(vt),t.setAttribute(n,r),r}),this.at[1].array.fill(-1e6),t.instanceCount=e,this.at.push(new tc(new Float32Array(e*4),4)),t.setAttribute(`iD`,this.at[3]),this.at[0].array.fill(-1e6),this.mesh=new H(t,m0({decl:`varying vec2 vQ; varying vec3 vP, vK; varying vec4 vI;`,vert:`attribute vec4 iA, iB, iC, iD; void main(){
        float t = uTime - iA.w, k = t / iB.w; if (t < 0. || k > 1.) { gl_Position = vec4(2., 2., 2., 1.); return; }
        float e = iD.y; vec3 p = iA.xyz + iB.xyz * (e > 0. ? (1. - exp(-e * t)) / e : t) + vec3(0., iD.x, 0.) * t * t * .5; p += vec3(sin(t * 2.1 + iD.w * 60.), sin(t * 1.7 + iD.w * 30.), cos(t * 1.9 + iD.w * 90.)) * iD.z * t;
        vP = p; float s = iC.w * (floor(iD.w) > .5 ? .35 + 1.65 * sqrt(k) : 1.); float a = iD.w * 40.; float c = cos(a), n = sin(a);
        vQ = position.xy; vK = iC.rgb; vI = vec4(k, floor(iD.w), fract(iD.w), s); vec4 v = viewMatrix * vec4(p, 1.); v.xy += mat2(c, n, -n, c) * position.xy * s; gl_Position = projectionMatrix * v; }`,frag:`void main(){ float r = length(vQ); if (r > 1.) discard; float k = vI.x;
        if (vI.y < .5) { float a = (exp(-r * r * 9.) + exp(-r * r * 70.) * 2.) * (1. - k) * smoothstep(0., .06, k); a *= behind(vP, .5) * seeThrough(uCam, vP); gl_FragColor = vec4(vK * a, 0.); }
        else { float n = texture(uN3, vec3(vQ * .22 + vI.z * 7., k * .25 + vI.z)).r, m = texture(uN3, vec3(vQ * .62 + vI.z * 3., k * .4)).g, a = smoothstep(1., .2, r + (n - .5) * 1.1 + (m - .5) * .5) * smoothstep(1., .74, r) * (1. - k) * smoothstep(0., .1, k); a *= behind(vP, 1.5 + vI.w * .25) * smoothstep(.5 + vI.w * .12, 5. + vI.w * .8, distance(vP, uCam)); float T = seeThrough(uCam, vP);
          float d2 = dot(uLampPos - vP, uLampPos - vP); vec3 c = vK * (uMoonCol * (.6 + .5 * n) + uAmbUp * 2.2 + uFog * 3. + uLampCol * lampFall(d2, 60.) * .26); c *= .72 + .7 * smoothstep(.3, .75, m) * smoothstep(-.8, .7, vQ.y); if (vK.g > 1.2) { T = sqrt(T); c = vK * vec3(.3, .325, .37) * (.22 + 1.05 * smoothstep(-.75, .8, vQ.y + (m - .5) * 1.7)) * (.6 + .8 * fract(vI.z * 7.3)); } a *= vK.g > 1.2 ? .82 : .62; gl_FragColor = vec4(mix(hazeCol(normalize(vP - uCam)), c, T) * a, a); } }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10}one(e,t,n,r,i,a,o,s,c,l=!1,u=0,d=0,f=0,p=0){let m=this.i;this.i=(m+1)%this.n,this.at[0].setXYZW(m,e,t,n,Y.uTime.value+p),this.at[1].setXYZW(m,r,i,a,o),this.at[2].setXYZW(m,c[0],c[1],c[2],s),this.at[3].setXYZW(m,u,d,f,+!!l+Math.random()*.999),this.lo=Math.min(this.lo,m),this.hi=Math.max(this.hi,m)}burst(e,t,n,r,i,a,o=!1,s=0,c=1.5){for(let l=0;l<t;l++){let t=Math.random()*6.283,l=Math.random()*2-1,u=Math.sqrt(1-l*l),d=n*(.3+.7*Math.random());this.one(e.x,e.y,e.z,Math.cos(t)*u*d,l*d,Math.sin(t)*u*d,r*(.5+Math.random()*.5),i*(.6+.8*Math.random()),a,o,s,c,.2)}}flush(){if(!(this.hi<0)){for(let e of this.at)e.clearUpdateRanges(),this.hi-this.lo<this.n*.6&&e.addUpdateRange(this.lo*4,(this.hi-this.lo+1)*4),e.needsUpdate=!0;this.lo=1e9,this.hi=-1}}};function X(e={}){return new il({side:e.double?2:0,uniforms:{...Y,uSkyHere:{value:e.sky??1},...e.uniforms},defines:{...e.instanced?{INST:1}:{},...e.snow?{SNOW:1}:{}},vertexShader:`
      uniform float uTime, uBreath, uGhost; uniform vec3 uCam;
      attribute vec4 aC; attribute vec4 aJ;
      #ifdef INST
      attribute vec4 iA; varying vec4 vI;
      #endif
      varying vec3 vP, vN, vO; varying vec4 vC, vJ;
      ${e.decl??``}
      void main(){
        vec3 pos = position, nrm = normal; vC = aC; vJ = aJ; vO = position;
        #ifdef INST
        vI = iA;
        #endif
        ${e.vert??``}
        #ifdef INST
        mat4 M = modelMatrix * instanceMatrix;
        #else
        mat4 M = modelMatrix;
        #endif
        vec4 w = M * vec4(pos, 1.);
        // Uneven scales are rare here and small
        vN = mat3(M) * nrm; vP = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:u0+`
      uniform float uSkyHere;
      #ifdef INST
      varying vec4 vI;
      #endif
      varying vec3 vP, vN, vO; varying vec4 vC, vJ;
      ${e.decl??``}
      void main(){
        vec3 p = vP, op = vO, n = normalize(vN), v = normalize(uCam - p);
        ${e.double?`if (!gl_FrontFacing) n = -n;`:``}
        vec3 alb = vC.rgb, glow = vC.rgb * vC.a; float gloss = ${(e.gloss??.12).toFixed(3)}, ao = 1., sky = uSkyHere, wrap = ${(e.wrap??.2).toFixed(3)};
        ${e.frag??``}
        #ifdef SNOW
        { vec3 k = texture(uN3, p * .13).rgb; float s = smoothstep(.45, .72, n.y + (k.r - .5) * .55) * uSnow * step(.5, sky); alb = mix(alb, vec3(.78, .85, .95), s); gloss = mix(gloss, .06, s); glow *= 1. - s; }
        #endif
        ${e.lamp===void 0?``:`gLamp = ${e.lamp.toFixed(3)};`}
        vec3 c = inkLight(p, n, v, alb, ao, sky, sky, wrap, gloss) + glow;
        vec2 g = pingAt(p);
        c += vec3(1., .66, .3) * (g.x * .5 + g.y * pow(1. - max(dot(n, v), 0.), 2.) * .8) * ${(e.lines??1).toFixed(2)};
        gl_FragColor = vec4(c, 1.);
      }`})}function v0(){return new il({uniforms:Y,vertexShader:`
      attribute vec4 aN, aBake; varying vec3 vP, vN; varying vec4 vB;
      void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; vN = aN.xyz; vB = aBake; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:u0+`
      varying vec3 vP, vN; varying vec4 vB;
      void main(){
        vec3 p = vP, n = normalize(vN), v = uCam - p; float dist = length(v); v /= dist;
        float ao = vB.x, sh = vB.y, m = vB.z * 6.375, sky = vB.w;
        vec4 k0 = texture(uN3, p * .017), k1 = texture(uN3, p * vec3(.09, .05, .09)), k2 = texture(uN3, p * .37);
        vec4 k3 = texture(uN3, p * 1.7);
        float near = smoothstep(120., 20., dist);
        vec3 bump = (k1.rga - .5) * .9 + (k2.gra - .5) * .55 + (k3.gra - .5) * .35 * near;
        float w0 = sat(1. - m), wi = sat(1. - abs(m - 1.)), wc = sat(1. - abs(m - 2.)), wr = sat(1. - abs(m - 3.)), wd = sat(m - 3.);
        // Basalt: columns that split along straight lines
        float up = n.y + (k1.r - .5) * .5 + (k2.r - .5) * .28 + (k0.g - .5) * .2;
        float cover = smoothstep(.47, .63, up) * smoothstep(.3, .7, sky);
        vec3 nr = normalize(n + bump * 1.15 * (1. - cover));
        float flute = texture(uN3, vec3(p.x * .115, p.y * .006, p.z * .115)).g, crack = smoothstep(.12, .02, abs(flute - .5));
        vec3 rock = mix(vec3(.030, .034, .042), vec3(.085, .088, .098), k1.r) * (1. - .55 * crack);
        rock = mix(rock, vec3(.11, .085, .07), smoothstep(.55, .8, k0.b) * .5);
        // Snow: soft, with the marks of the wind
        vec3 r2 = texture(uN3, vec3(p.x * .05 + p.z * .02, p.y * .05, p.z * .17 - p.x * .03)).rgb - .5;
        vec3 ns = normalize(n + vec3(r2.x, 0., r2.y) * .42 + (k3.rga - .5) * .12 * near);
        vec3 alb = rock; vec3 N = nr; float gloss = .22, wrap = .05; vec3 glow = vec3(0.);
        alb = mix(alb, vec3(.70, .78, .90), cover); N = normalize(mix(nr, ns, cover)); gloss = mix(gloss, .05, cover); wrap = mix(wrap, .28, cover);
        // The rock is frosted in its cracks
        alb += vec3(.12, .15, .19) * (1. - cover) * smoothstep(.45, .8, k2.r) * w0 * .7;
        if (wi > .01) {
          float ve = smoothstep(.06, .0, abs(k0.r - .5)) + smoothstep(.05, .0, abs(k1.g - .5)) * .5;
          vec3 ia = mix(vec3(.10, .27, .36), vec3(.42, .66, .76), sat(k1.r * .8 + ve * .35));
          vec3 L = uLampPos - p; float d2 = dot(L, L);
          vec3 ig = uLampCol * vec3(.32, .5, .5) * lampFall(d2, 60.) * (.35 + ve) * .55 + vec3(.012, .07, .10) * (.35 + ve * .8) * (.5 + uBreath * 1.6) * smoothstep(.2, .9, k0.b + .2);
          alb = mix(alb, ia, wi); N = normalize(mix(N, normalize(n + bump * .4), wi)); gloss = mix(gloss, .85, wi); glow += ig * wi;
        }
        if (wc > .01) {
          float vx = abs(k0.g - .5 + (k1.r - .5) * .16 + (k2.g - .5) * .035 + (k3.r - .5) * .014 * near), ve = smoothstep(.016, .0, vx) * smoothstep(.36, .56, k2.r) + smoothstep(.05, .0, vx) * .14;
          vec3 ca = mix(vec3(.030, .026, .026), vec3(.10, .078, .062), k1.r);
          ca = mix(ca, vec3(.42, .25, .08), ve * .6);
          alb = mix(alb, ca, wc); N = normalize(mix(N, normalize(n + bump * .9), wc)); gloss = mix(gloss, .4 + ve * .4, wc);
        }
        if (wr > .01) {
          float vx = abs(k0.r - .5 + (k1.g - .5) * .2 + (k2.g - .5) * .04), ve = smoothstep(.02, .0, vx) * smoothstep(.34, .56, k2.r) + smoothstep(.06, .0, vx) * .18;
          vec3 ra = mix(vec3(.016, .022, .022), vec3(.05, .066, .06), k1.r); ra = mix(ra, vec3(.06, .22, .17), ve * .7);
          alb = mix(alb, ra, wr); N = normalize(mix(N, normalize(n + bump * 1.1), wr)); gloss = mix(gloss, .45, wr);
        }
        if (wd > .01) {
          float a = atan(p.z, p.x) / 6.2832 * 48., y = p.y / 3.2; float row = floor(y); float b = a + .5 * mod(row, 2.);
          float jx = min(fract(b), 1. - fract(b)), jy = min(fract(y), 1. - fract(y)) * 1.3; float j = smoothstep(.02, .07, min(jx, jy));
          vec3 da = mix(vec3(.05, .045, .042), vec3(.13, .115, .10), hash1(vec2(floor(b), row))) * (.35 + .65 * j);
          float gl = step(.62, hash1(vec2(floor(b), row) + 7.)) * smoothstep(.1, .0, abs(length(vec2(fract(b) - .5, (fract(y) - .5))) - .26)) ;
          da = mix(da, vec3(.5, .34, .14), gl * .6);
          alb = mix(alb, da, wd); N = normalize(mix(N, normalize(n + (k3.rga - .5) * .3), wd)); gloss = mix(gloss, .35, wd);
          glow += vec3(1., .5, .16) * gl * wd * pingAt(p).y * 2.;
        }
        ao *= mix(1., .55 + .9 * k1.r, .5);
        vec3 c = inkLight(p, N, v, alb, ao, sh, sky, wrap, gloss) + glow;
        // Light goes a little way into snow
        c += uLampCol * vec3(.5, .34, .3) * cover * lampFall(dot(uLampPos - p, uLampPos - p), 40.) * .07;
        // Sparks in the snow
        if (cover > .3 && dist < 60.) {
          vec3 id = floor(p * 21.); float h = hash13(id);
          float s = smoothstep(.9955, 1., h) * pow(sat(sin(h * 9000. + dot(v, vec3(31., 17., 23.)) * 3.)), 6.);
          c += (uMoonCol * sh * 2.2 + uLampCol * lampFall(dot(uLampPos - p, uLampPos - p), 40.) * 1.6) * s * cover * smoothstep(60., 15., dist);
        }
        vec2 g = pingAt(p);
        if (g.x + g.y > .002) {
          float s = p.y / 4.5 + (k0.r - .5) * 3., f = abs(fract(s) - .5), wd2 = fwidth(s) * 1.3;
          float line = smoothstep(wd2 + .02, .0, f) * .9 + smoothstep(.06, 0., abs(k1.r - .5)) * .25;
          c += vec3(1., .62, .26) * (g.x * .55 + g.y * line * .75);
        }
        gl_FragColor = vec4(c, 1.);
      }`})}var y0=new Uint8Array(512);{let e=d_(20261),t=Array.from({length:256},(e,t)=>t);for(let n=255;n>0;n--){let r=e.int(n+1);[t[n],t[r]]=[t[r],t[n]]}for(let e=0;e<512;e++)y0[e]=t[e&255]}var b0=(e,t,n,r)=>{e&=15;let i=e<8?t:n,a=e<4?n:e===12||e===14?t:r;return(e&1?-i:i)+(e&2?-a:a)};function x0(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=r&255,s=i&255,c=a&255;e-=r,t-=i,n-=a;let l=e*e*e*(e*(e*6-15)+10),u=t*t*t*(t*(t*6-15)+10),d=n*n*n*(n*(n*6-15)+10),f=y0[o]+s,p=y0[f]+c,m=y0[f+1]+c,h=y0[o+1]+s,g=y0[h]+c,_=y0[h+1]+c,v=e-1,y=t-1,b=n-1,x=b0(y0[p],e,t,n),S=b0(y0[g],v,t,n),C=b0(y0[m],e,y,n),w=b0(y0[_],v,y,n),T=b0(y0[p+1],e,t,b),E=b0(y0[g+1],v,t,b),D=b0(y0[m+1],e,y,b),O=b0(y0[_+1],v,y,b),k=x+l*(S-x),A=C+l*(w-C),ee=T+l*(E-T),j=D+l*(O-D),te=k+u*(A-k);return te+d*(ee+u*(j-ee)-te)}var S0=(e,t)=>x0(e,37.17,t);function C0(e,t,n=4){let r=.5,i=0;for(let a=0;a<n;a++)i+=r*S0(e,t),e=e*2.03+17.1,t=t*2.03+9.2,r*=.5;return i}var w0=[0,0,0,0],T0=class e{list=[];c=[.5,.5,.5];k=0;cone(e,t,n,r,i={}){Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2])<1e-5&&(t=[e[0],e[1]+.001,e[2]]);let a=t[0]-e[0],o=t[1]-e[1],s=t[2]-e[2],c=a*a+o*o+s*s,l=n-r;return this.list.push({cone:!0,cut:!!i.cut,k:i.k??this.k,ax:e[0],ay:e[1],az:e[2],bx:a,by:o,bz:s,r1:n,r2:r,ll:c,rr:l,a2:c-l*l,il2:1/c,m:null,sx:e[0]+a/2,sy:e[1]+o/2,sz:e[2]+s/2,sr:Math.sqrt(c)/2+Math.max(n,r),c:i.c??this.c,e:i.e??0,j:i.j??w0}),this}chain(e,t={},n){for(let r=0;r+1<e.length;r++){let i=e[r],a=e[r+1];this.cone([i[0],i[1],i[2]],[a[0],a[1],a[2]],i[3],a[3],n?{...t,j:n((r+.5)/(e.length-1))}:t)}return this}ball(e,t,n={}){return this.egg(e,[t,t,t],n)}egg(e,t,n={},r){let i=null;if(r){let[e,t,n]=r,a=Math.cos(e),o=Math.sin(e),s=Math.cos(t),c=Math.sin(t),l=Math.cos(n),u=Math.sin(n),d=a*s,f=-a*c*l+o*u,p=a*c*u+o*l,m=c,h=s*l,g=-s*u;i=[d,m,-o*s,f,h,o*c*l+a*u,p,g,-o*c*u+a*l]}return this.list.push({cone:!1,cut:!!n.cut,k:n.k??this.k,ax:e[0],ay:e[1],az:e[2],bx:t[0],by:t[1],bz:t[2],r1:Math.min(t[0],t[1],t[2]),r2:0,ll:0,rr:0,a2:0,il2:0,m:i,sx:e[0],sy:e[1],sz:e[2],sr:Math.max(t[0],t[1],t[2]),c:n.c??this.c,e:n.e??0,j:n.j??w0}),this}one(e,t,n,r){let i=t-e.ax,a=n-e.ay,o=r-e.az;if(e.cone){let t=i*e.bx+a*e.by+o*e.bz,n=t-e.ll,r=i*e.ll-e.bx*t,s=a*e.ll-e.by*t,c=o*e.ll-e.bz*t,l=r*r+s*s+c*c,u=t*t*e.ll,d=n*n*e.ll,f=Math.sign(e.rr)*e.rr*e.rr*l;return Math.sign(n)*e.a2*d>f?Math.sqrt(l+d)*e.il2-e.r2:Math.sign(t)*e.a2*u<f?Math.sqrt(l+u)*e.il2-e.r1:(Math.sqrt(l*e.a2*e.il2)+t*e.rr)*e.il2-e.r1}if(e.m){let t=e.m,n=t[0]*i+t[1]*a+t[2]*o,r=t[3]*i+t[4]*a+t[5]*o,s=t[6]*i+t[7]*a+t[8]*o;i=n,a=r,o=s}let s=i/e.bx,c=a/e.by,l=o/e.bz,u=Math.sqrt(s*s+c*c+l*l);if(u<1e-6)return-e.r1;let d=s/e.bx,f=c/e.by,p=l/e.bz;return u*(u-1)/Math.sqrt(d*d+f*f+p*p)}sdf(e,t,n){let r=1e9;for(let i of this.list){let a=Math.sqrt((e-i.sx)**2+(t-i.sy)**2+(n-i.sz)**2)-i.sr;if(i.cut){if(-a+i.k<r)continue;let o=-this.one(i,e,t,n),s=i.k,c=s>0?Math.max(s-Math.abs(r-o),0)/s:0;r=Math.max(r,o)+c*c*s*.25;continue}if(a>r+i.k)continue;let o=this.one(i,e,t,n),s=i.k,c=s>0?Math.max(s-Math.abs(r-o),0)/s:0;r=Math.min(r,o)-c*c*s*.25}return r}paint(e,t,n,r,i,a){let o=0;for(let e=0;e<8;e++)i[a+e]=0;for(let s of this.list){if(s.cut)continue;let c=this.one(s,e,t,n),l=Math.exp(-Math.max(c,0)/Math.max(1e-4,r+s.k*.12))+1e-9;o+=l,i[a]+=s.c[0]*l,i[a+1]+=s.c[1]*l,i[a+2]+=s.c[2]*l,i[a+3]+=s.e*l,i[a+4]+=s.j[0]*l,i[a+5]+=s.j[1]*l,i[a+6]+=s.j[2]*l,i[a+7]+=s.j[3]*l}for(let e=0;e<8;e++)i[a+e]/=o}within(t,n,r){let i=new e;return i.list=this.list.filter(e=>{let i=Math.max(t[0]-e.sx,0,e.sx-n[0]),a=Math.max(t[1]-e.sy,0,e.sy-n[1]),o=Math.max(t[2]-e.sz,0,e.sz-n[2]);return Math.hypot(i,a,o)<e.sr+r}),i}bounds(e=0){let t=[1e9,1e9,1e9],n=[-1e9,-1e9,-1e9];for(let e of this.list)if(!e.cut){if(e.cone){let r=[e.ax+e.bx,e.ay+e.by,e.az+e.bz],i=[e.ax,e.ay,e.az];for(let a=0;a<3;a++)t[a]=Math.min(t[a],i[a]-e.r1,r[a]-e.r2),n[a]=Math.max(n[a],i[a]+e.r1,r[a]+e.r2)}else{let r=e.m?[e.sr,e.sr,e.sr]:[e.bx,e.by,e.bz],i=[e.sx,e.sy,e.sz];for(let e=0;e<3;e++)t[e]=Math.min(t[e],i[e]-r[e]),n[e]=Math.max(n[e],i[e]+r[e])}}return{lo:t.map(t=>t-e),hi:n.map(t=>t+e)}}},E0=(e,t,n)=>{let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},ev=(e,t,n)=>-E0(-e,-t,n),tv=(e,t,n,r,i)=>u_(t,n,e)*(1-u_(r,i,e)),nv=(e,t,n)=>{let r=0,i=.55;for(let a=0;a<n;a++){let n=1-Math.abs(S0(e,t))*1.7;r+=i*n*Math.abs(n),e=e*2.07+5.3,t=t*2.07-3.1,i*=.46}return r},rv=[{p:J.hut,r:34,h:92},{p:J.hamlet,r:74,h:104},{p:J.snowmen,r:46,h:112},{p:J.army,r:110,h:118},{p:J.beacon,r:30,h:176},{p:J.windburial,r:66,h:110},{p:J.tarn,r:150,h:53},{p:J.spring,r:62,h:70},{p:J.deer,r:120,h:96},{p:J.birch,r:90,h:106},{p:J.altar,r:21,h:668},{p:J.bear,r:30,h:120},{p:J.ginseng,r:60,h:112}];function iv(e,t){let n=1e9,r=100;for(let i=0;i+1<e0.length;i++){let a=e0[i],o=e0[i+1],s=o[0]-a[0],c=o[2]-a[2],l=W(((e-a[0])*s+(t-a[2])*c)/(s*s+c*c)),u=Math.hypot(e-a[0]-s*l,t-a[2]-c*l);u<n&&(n=u,r=G(a[1],o[1],l))}return{d:n,y:r}}function av(e,t){let n=Math.hypot(e,t),r=e+42*S0(e/190+3,t/190),i=t+42*S0(e/190,t/190+7),a=Math.hypot(r,i),o=92+52*C0(e/330,t/330,3)+9*S0(e/64,t/64);o+=190*Math.max(0,nv(e/460+9,t/460,4)-.3)*u_(790,990,n);let s=u_(-.2,.5,t/(n+1)),c=.5+.5*Math.max(s,u_(0,.5,S0(e/300+40,t/300)));o=G(o,-44+22*S0(e/90,t/90),tv(n,600,690,752,850)*c);let l=W((704-a)/330);if(l>0){let n=-48+384*l**1.18+nv(r/150,i/150,4)*92*Math.sin(Math.PI*W(l*.92+.08))+26*u_(.8,1,l)*S0(e/38,t/38);o=ev(o,n,46)}for(let n of n0){let a=Math.hypot(r-n.x,i-n.z)/n.r;if(a>=1)continue;let s=nv((e+n.h)/210,t/210,4),c=nv(e/62,(t+n.h)/62,3),l=-90+(n.h+90)*(1-a)**1.16+(s-.42)*250*(a*(1-a)*4)**.75+(c-.4)*46*Math.min(1,a*5)*(1-a);o=ev(o,l,34)}a<372&&(o=G(o,106+6*S0(e/40,t/40),1-u_(300,362,a)));{let n=u_(92,58,Math.abs(e+5*S0(t/24,3)))*tv(t,282,318,404,480);o=G(o,Math.min(o,214),n)}if(t>720&&Math.abs(e)<430){let n=tv(t,762,792,1050,1118)*(1-u_(250,420,Math.abs(e))),r=iv(e,t);o=G(o,196+40*nv(e/80,t/80,3)+14*S0(e/26,t/26),n);let i=19+7*S0(e/50,t/50);t>764&&(o=G(Math.min(o,r.y-1.5+.0016*r.d*r.d),o,u_(i,i+27,r.d)))}{let n=tv(t,-190,-90,170,270);n>0&&e>600&&(o=G(o,e>830?o+6:G(8,176,u_(790,822,e+7*S0(e/20,t/20)))-u_(822,1010,e)*70,n*u_(640,740,e)*(1-u_(1e3,1100,e))))}for(let n of rv){let r=Math.hypot(e-n.p[0],t-n.p[1]);r<n.r*1.9&&(o=G(n.h+1.2*S0(e/15,t/15),o,u_(n.r*.75,n.r*1.9,r)))}{let n=Math.hypot(e-J.spring[0],t-J.spring[1])*(1+.32*S0(e/19,t/19));n<40&&(o-=6*u_(33,18,n))}return o+=(150+120*nv(e/160,t/160,3))*u_(C1-90,C1+120,n)}var ov=NaN,sv=NaN,cv=0;function lv(e,t){return(e!==ov||t!==sv)&&(cv=av(e,t),ov=e,sv=t),cv}var uv=new T0;uv.k=16;{let e=J.glacier;uv.chain([[e[0]-40,190,e[1]+34,17],[e[0]-12,104,e[1]+14,12],[e[0]+24,62,e[1]-18,13],[o0.x-60,40,o0.z+52,19]]),uv.chain([[o0.x+84,6,o0.z-34,15],[-520,-34,160,14],[-468,-96,96,17],[-436,-170,20,17],[-392,-224,-20,20]]),uv.chain([[J.grotto[0]+6,58,J.grotto[1]-34,13],[J.grotto[0],60,J.grotto[1],11],[J.grotto[0]+4,60,J.grotto[1]+30,10],[J.grotto[0]+8,64,J.grotto[1]+58,17]]),uv.chain([[-90,-300,-330,13],[-90,-300,-420,11]]),uv.chain([[90,-300,-330,13],[90,-300,-420,11]])}var dv=uv.bounds(20);function fv(e,t,n){let r=1e9;if(t<120){let i=(e-i0.x)/i0.rx,a=(t-i0.y)/i0.ry,o=(n-i0.z)/i0.rz,s=Math.hypot(i,a,o);if((r=(s-1)*i0.ry*(s<.6?1:.95))<80){let i=u_(-300,-140,t);r+=17*x0(e/74,t/74,n/74)+9*x0(e/27,t/90,n/27)+7*i*x0(e/13,t/70,n/13);let a=Math.abs(Math.hypot(e/1.12,n)-282-26*S0(e/110,n/110)),o=w1+13+6*S0(e/50,n/50)-24*(1-u_(20,50,a));r=ev(r,o-t,12)}if(t<-340&&e>-300){let i=a0(e),a=u_(470,590,e),o=W((t-T1)/(w1-T1)),s=G(62+26*Math.sin(o*Math.PI),128,a*(1-u_(.62,.95,o)))+15*x0(e/60,t/90,n/60)+6*x0(e/21,t/34,n/21),c=Math.abs(n-i)-s;c=ev(c,-(e+130-26*S0(t/60,3)),30),c=ev(c,e-668,5),c=ev(c,t-G(w1+40,-640+50*Math.cos((n-i)/90),u_(420,560,e)),20),c=ev(c,T1+5*S0(e/24,n/24)*(1-u_(560,620,e))-t,14),r=E0(r,c,22)}let c=(e-o0.x)/o0.rx,l=(t-o0.y)/o0.ry,u=(n-o0.z)/o0.rz,d=(Math.hypot(c,l,u)-1)*o0.ry*.95;d<60&&(r=E0(r,d+9*x0(e/32,t/26,n/32),10))}return e>dv.lo[0]&&e<dv.hi[0]&&t>dv.lo[1]&&t<dv.hi[1]&&n>dv.lo[2]&&n<dv.hi[2]&&(r=E0(r,uv.sdf(e,t,n)+3.4*x0(e/17,t/17,n/17),9)),r}function pv(e,t,n){let r=1e9;if(t>80&&t<292&&Math.abs(e)<270&&Math.abs(n)<290){let i=5*x0(e/15,t/46,n/15)+2*x0(e/6,t/15,n/6);for(let a of r0){let o=Math.hypot(e-a.x,n-a.z);if(o>a.r+60)continue;let s=W((a.y-t)/(a.y-96)),c=o-(a.r+3)*(1-.34*Math.sin(Math.PI*Math.min(1,s*1.35))**.8)+i*Math.min(1,a.r/50)*u_(0,.08,s);r=Math.min(r,ev(c,t-a.y,3)*.86)}}if(t<0&&t>-330&&Math.abs(e)<280&&Math.abs(n)<290){let i=5*x0(e/15,t/40,n/15)+2*x0(e/6,t/15,n/6);for(let a of r0){let o=Math.hypot(e-a.x,n-a.z);if(o>a.r+70)continue;let s=34-a.y,c=W((t-s)/(-34-s)),l=o-(a.r+3)*(1-.4*Math.sin(Math.PI*Math.min(1,c*1.3))**.8)-30*c**3+i*u_(0,.08,c);r=Math.min(r,ev(l,s-t,3)*.86)}}return r}var mv=700,hv=4,gv=new Float32Array(mv*mv).fill(NaN);function _v(e,t){let n=Math.round(e/hv)+mv/2,r=Math.round(t/hv)+mv/2;if(n<0||r<0||n>=mv||r>=mv)return 300;let i=n+r*mv,a=gv[i];return a!==a&&(a=gv[i]=av((n-mv/2)*hv,(r-mv/2)*hv)),a}var vv=new Float32Array(mv*mv).fill(NaN);function yv(e,t){let n=Math.round(e/hv)+mv/2,r=Math.round(t/hv)+mv/2;if(n<0||r<0||n>=mv||r>=mv)return .4;let i=n+r*mv,a=vv[i];if(a!==a){let e=(n-mv/2)*hv,t=(r-mv/2)*hv,o=0;for(let n of[8,22])o=Math.max(o,Math.hypot(_v(e+n,t)-_v(e-n,t),_v(e,t+n)-_v(e,t-n))/(2*n));a=vv[i]=Math.max(.16,.92/Math.sqrt(1+o*o))}return a}function bv(e,t,n){let r=(t-lv(e,n))*yv(e,n);if(Math.abs(r)<40){let i=5.2*x0(e/26,t/40,n/26)+2.2*x0(e/9,t/13,n/9),a=.12+.88*Math.max(tv(Math.hypot(e,n),296,320,620,760),n>760&&n<1070&&Math.abs(e)<330?u_(24,46,iv(e,n).d):0,+(e>740&&e<850&&n>-200&&n<260));r+=i*a*.62}if(r=Math.min(r,pv(e,t,n)),t<210){let i=fv(e,t,n);if(i<1e8){let a=-i;t<0&&(a=E0(a,pv(e,t,n),14)),r=ev(r,a,7)}}if(t>-205&&t<240&&Math.abs(e)<40&&Math.abs(n)<40){let i=Math.max(0,Math.sin(Math.atan2(n,e)-t/13))**8*2.6;r=Math.max(r,19+.5*x0(e/5,t/5,n/5)-i-Math.hypot(e,n))}return r}function xv(e,t,n){return t>-205&&t<222&&Math.hypot(e,n)<23&&t<224?4:t<-400&&e>-160?t<-416?3:2:t<60&&Math.hypot(e/1.05,n)<520&&t<lv(e,n)-30?2:Math.hypot((e-o0.x)/210,(n-o0.z)/200)<1&&t<lv(e,n)-6?1:t<lv(e,n)-26?2:0}function Sv(e,t,n=720){let r=n;for(let n=0;n<400&&r>-980;n++){let n=bv(e,r,t);if(n<.04)return r;r-=Math.max(.1,n*.9)}return r}function Cv(e,t,n,r,i,a,o,s,c){let l=i+2,u=a+2,d=o+2,f=new Float32Array(l*u*d),p=0;for(let i=0;i<d;i++)for(let a=0;a<l;a++)for(let o=0;o<u;o++){let c=e(t+(a-1)*s,n+(o-1)*s,r+(i-1)*s);c<0&&p++,f[a+o*l+i*l*u]=c}if(!p||p===f.length)return;let m=i+1,h=a+1,g=o+1,_=new Int32Array(m*h*g).fill(-1),v=l,y=l*u;for(let e=0;e<g;e++)for(let i=0;i<h;i++)for(let a=0;a<m;a++){let o=a+i*v+e*y,l=f[o],u=f[o+1],d=f[o+v],p=f[o+1+v],g=f[o+y],b=f[o+1+y],x=f[o+v+y],S=f[o+1+v+y],C=+(l<0)+ +(u<0)+ +(d<0)+ +(p<0)+ +(g<0)+ +(b<0)+ +(x<0)+ +(S<0);if(C===0||C===8)continue;let w=0,T=0,E=0,D=0,O=(e,t,n,r,i,a,o,s)=>{if(e<0==t<0)return;let c=e/(e-t);w+=n+a*c,T+=r+o*c,E+=i+s*c,D++};O(l,u,0,0,0,1,0,0),O(d,p,0,1,0,1,0,0),O(g,b,0,0,1,1,0,0),O(x,S,0,1,1,1,0,0),O(l,d,0,0,0,0,1,0),O(u,p,1,0,0,0,1,0),O(g,x,0,0,1,0,1,0),O(b,S,1,0,1,0,1,0),O(l,g,0,0,0,0,0,1),O(u,b,1,0,0,0,0,1),O(d,x,0,1,0,0,0,1),O(p,S,1,1,0,0,0,1),_[a+i*m+e*m*h]=c.pos.length/3,c.pos.push(t+(a-1+w/D)*s,n+(i-1+T/D)*s,r+(e-1+E/D)*s)}let b=(e,t,n)=>_[e+t*m+n*m*h],x=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||(i?c.idx.push(e,n,t,e,r,n):c.idx.push(e,t,n,e,n,r))};for(let e=1;e<g;e++)for(let t=1;t<h;t++)for(let n=1;n<m;n++){let r=n+t*v+e*y,i=f[r]<0;i!==f[r+1]<0&&x(b(n,t-1,e-1),b(n,t,e-1),b(n,t,e),b(n,t-1,e),!i),i!==f[r+v]<0&&x(b(n-1,t,e-1),b(n-1,t,e),b(n,t,e),b(n,t,e-1),!i),i!==f[r+y]<0&&x(b(n-1,t-1,e),b(n,t-1,e),b(n,t,e),b(n-1,t,e),!i)}}function wv(e,t,n,r){let i=e.pos.length/3,a=new Float32Array(e.pos),o=new Float32Array(i*3);for(let e=0;e<i;e++){let i=a[e*3],s=a[e*3+1],c=a[e*3+2],l=t(i,s,c),u=t(i+r,s-r,c-r),d=t(i-r,s-r,c+r),f=t(i-r,s+r,c-r),p=t(i+r,s+r,c+r),m=u-d-f+p,h=-u-d+f+p,g=-u+d-f+p,_=Math.hypot(m,h,g)||1;m/=_,h/=_,g/=_;let v=W(l*4*r/_,-n*.5,n*.5);a[e*3]=i-m*v,a[e*3+1]=s-h*v,a[e*3+2]=c-g*v,o[e*3]=m,o[e*3+1]=h,o[e*3+2]=g}return{pos:a,nor:o,idx:i>65535?new Uint32Array(e.idx):new Uint16Array(e.idx)}}function Tv(e,t,n,r,i=16,a=1.15){let o={pos:[],idx:[]},s=i*r,c=s*Math.sqrt(3)/2+r*2;for(let l=t[2];l<n[2]-1e-6;l+=s)for(let u=t[1];u<n[1]-1e-6;u+=s)for(let d=t[0];d<n[0]-1e-6;d+=s)Math.abs(e(d+s/2,u+s/2,l+s/2))>c*a||Cv(e,d,u,l,i,i,i,r,o);return o}function Ev(e,t,n,r){let i=t*14,a=i+n,o=new Map,s=NaN,c=NaN,l=NaN,u=e,d=(t,n,r)=>{let d=Math.floor(t/i),f=Math.floor(n/i),p=Math.floor(r/i);if(d===s&&f===c&&p===l)return u;let m=(d+512)*1048576+(f+512)*1024+p+512,h=o.get(m);return h||(h=e.within([d*i,f*i,p*i],[d*i+i,f*i+i,p*i+i],a),o.set(m,h)),s=d,c=f,l=p,u=h},f=(e,t,n)=>{let r=d(e,t,n);return r.list.length?Math.min(r.sdf(e,t,n),a):a},p=r?(e,t,n)=>f(e,t,n)+r.a*x0(e*r.f,t*r.f,n*r.f)+(r.b?r.b*x0(e*r.g,t*r.g,n*r.g):0):f,m=e.bounds(t*2.5+(r?.a??0)),{pos:h,nor:g,idx:_}=wv(Tv(p,m.lo,m.hi,t,8,1.35),p,t,t*.25),v=h.length/3,y=new Float32Array(v*4),b=new Float32Array(v*4),x=new Float32Array(8),S=t*12,C=new Map;for(let r=0;r<v;r++){let i=h[r*3],a=h[r*3+1],o=h[r*3+2],s=Math.floor(i/S),c=Math.floor(a/S),l=Math.floor(o/S),u=s+`,`+c+`,`+l,d=C.get(u);d||(d=e.within([s*S,c*S,l*S],[s*S+S,c*S+S,l*S+S],n*6+t*4),C.set(u,d)),(d.list.length?d:e).paint(i,a,o,n,x,0);for(let e=0;e<4;e++)y[r*4+e]=x[e],b[r*4+e]=x[e+4]}return{pos:h,nor:g,c:y,j:b,idx:_}}var ey=[0,0,0,0],ty=new z,ny=new z,Z=class e{p=[];n=[];c=[];j=[];i=[];m=new pr;stack=[];push(e){if(this.stack.push(this.m.clone()),e){let t=new pr;e(t),this.m.multiply(t)}return this}pop(){return this.m=this.stack.pop(),this}move(e,t,n){return this.push(r=>r.makeTranslation(e,t,n))}turn(e){return this.push(t=>t.makeRotationY(e))}vert(e,t,n,r,i,a,o,s=0,c=ey){return ty.set(e,t,n).applyMatrix4(this.m),ny.set(r,i,a).transformDirection(this.m),this.p.push(ty.x,ty.y,ty.z),this.n.push(ny.x,ny.y,ny.z),this.c.push(o[0],o[1],o[2],s),this.j.push(c[0],c[1],c[2],c[3]),this.p.length/3-1}quad(e,t,n,r,i,a=0,o=0,s,c=0){let l=t[0]-e[0],u=t[1]-e[1],d=t[2]-e[2],f=r[0]-e[0],p=r[1]-e[1],m=r[2]-e[2],h=u*m-d*p,g=d*f-l*m,_=l*p-u*f,v=Math.hypot(h,g,_)||1;h/=v,g/=v,_/=v;let y=s??[0,0,Math.hypot(l,u,d),Math.hypot(f,p,m)],b=[this.vert(...e,h,g,_,i,a,[o,y[0],y[1],c]),this.vert(...t,h,g,_,i,a,[o,y[2],y[1],c]),this.vert(...n,h,g,_,i,a,[o,y[2],y[3],c]),this.vert(...r,h,g,_,i,a,[o,y[0],y[3],c])];return this.i.push(b[0],b[1],b[2],b[0],b[2],b[3]),this}box(e,t,n,r,i,a,o,s=0,c=0){let l=e-r/2,u=e+r/2,d=t-i/2,f=t+i/2,p=n-a/2,m=n+a/2;return this.quad([l,d,m],[u,d,m],[u,f,m],[l,f,m],o,c,s),this.quad([u,d,p],[l,d,p],[l,f,p],[u,f,p],o,c,s),this.quad([u,d,m],[u,d,p],[u,f,p],[u,f,m],o,c,s),this.quad([l,d,p],[l,d,m],[l,f,m],[l,f,p],o,c,s),this.quad([l,f,m],[u,f,m],[u,f,p],[l,f,p],o,c,s),this.quad([l,d,p],[u,d,p],[u,d,m],[l,d,m],o,c,s),this}lathe(e,t,n,r,i,a,o=0,s=0){for(let c=0;c+1<r.length;c++){let[l,u]=r[c],[d,f]=r[c+1],p=f-u,m=d-l,h=Math.hypot(p,m)||1,g=-m/h,_=p/h,v=this.p.length/3;for(let r=0;r<=i;r++){let c=r/i*Math.PI*2,p=Math.cos(c),m=Math.sin(c);this.vert(e+p*l,t+u,n+m*l,p*_,g,m*_,a,s,[o,r/i*Math.PI*2*Math.max(l,d),u,0]),this.vert(e+p*d,t+f,n+m*d,p*_,g,m*_,a,s,[o,r/i*Math.PI*2*Math.max(l,d),f,0])}for(let e=0;e<i;e++){let t=v+e*2;this.i.push(t,t+1,t+2,t+2,t+1,t+3)}}return this}cyl(e,t,n,r,i,a,o,s,c=0,l=0,u=!1){return this.lathe(e,t,n,u?[[0,0],[r,0],[i,a],[0,a]]:[[r,0],[i,a]],o,s,c,l)}sheet(e,t,n,r,i={}){let a=this.p.length/3,o=.001;for(let a=0;a<=n;a++)for(let s=0;s<=t;s++){let c=s/t,l=a/n,u=e(c,l),d=Math.max(0,c-o),f=Math.min(1,c+o),p=Math.max(0,l-o),m=Math.min(1,l+o),h=e(d,l),g=e(f,l),_=e(c,p),v=e(c,m),y=g[0]-h[0],b=g[1]-h[1],x=g[2]-h[2],S=v[0]-_[0],C=v[1]-_[1],w=v[2]-_[2],T=b*w-x*C,E=x*S-y*w,D=y*C-b*S,O=(Math.hypot(T,E,D)||1)*(i.flip?-1:1),k=i.uv?i.uv(c,l):[c,l];this.vert(u[0],u[1],u[2],T/O,E/O,D/O,typeof r==`function`?r(c,l):r,i.e??0,i.j?i.j(c,l):[i.kind??0,k[0],k[1],i.w??0])}for(let e=0;e<n;e++)for(let n=0;n<t;n++){let r=a+n+e*(t+1),o=r+t+1;i.flip?this.i.push(r,o,r+1,r+1,o,o+1):this.i.push(r,r+1,o,r+1,o+1,o)}return this}tube(e,t,n,r={}){let i=e.length,a=this.p.length/3,o=new z,s=new z,c=new z,l=new z;for(let a=0;a<i;a++){let u=e[a],d=e[Math.max(0,a-1)],f=e[Math.min(i-1,a+1)];o.set(f[0]-d[0],f[1]-d[1],f[2]-d[2]).normalize(),a===0&&s.set(+(Math.abs(o.y)>.9),Math.abs(o.y)>.9?0:1,0),c.crossVectors(s,o).normalize(),l.crossVectors(o,c).normalize(),s.copy(l);let p=r.j?r.j(a/(i-1)):[r.kind??0,0,a/(i-1),0];for(let e=0;e<=t;e++){let i=e/t*Math.PI*2,a=Math.cos(i),o=Math.sin(i),s=c.x*a+l.x*o,d=c.y*a+l.y*o,f=c.z*a+l.z*o;this.vert(u[0]+s*u[3],u[1]+d*u[3],u[2]+f*u[3],s,d,f,n,r.e??0,p)}}for(let e=0;e+1<i;e++)for(let n=0;n<t;n++){let r=a+n+e*(t+1),i=r+t+1;this.i.push(r,r+1,i,r+1,i+1,i)}for(let[s,c]of[[0,-1],[i-1,1]]){let l=e[s];if(l[3]<.045)continue;let u=e[s?i-2:1];o.set(l[0]-u[0],l[1]-u[1],l[2]-u[2]).normalize();let d=r.j?r.j(s/(i-1)):[r.kind??0,0,s/(i-1),0],f=this.vert(l[0],l[1],l[2],o.x,o.y,o.z,n,r.e??0,d),p=this.p.length/3;for(let e=0;e<=t;e++){let i=(a+e+s*(t+1))*3;this.p.push(this.p[i],this.p[i+1],this.p[i+2]),this.n.push(this.n[f*3],this.n[f*3+1],this.n[f*3+2]),this.c.push(n[0],n[1],n[2],r.e??0),this.j.push(d[0],d[1],d[2],d[3])}for(let e=0;e<t;e++)c>0?this.i.push(f,p+e,p+e+1):this.i.push(f,p+e+1,p+e)}return this}add(t){let n=t instanceof e?t.geo():t,r=this.p.length/3,i=n.getAttribute(`position`),a=n.getAttribute(`normal`),o=n.getAttribute(`aC`),s=n.getAttribute(`aJ`),c=n.index;for(let e=0;e<i.count;e++)this.vert(i.getX(e),i.getY(e),i.getZ(e),a.getX(e),a.getY(e),a.getZ(e),[o.getX(e),o.getY(e),o.getZ(e)],o.getW(e),[s.getX(e),s.getY(e),s.getZ(e),s.getW(e)]);for(let e=0;e<c.count;e++)this.i.push(r+c.getX(e));return this}geo(){let e=new So;return e.setAttribute(`position`,new io(new Float32Array(this.p),3)),e.setAttribute(`normal`,new io(new Float32Array(this.n),3)),e.setAttribute(`aC`,new io(new Float32Array(this.c),4)),e.setAttribute(`aJ`,new io(new Float32Array(this.j),4)),e.setIndex(new io(this.p.length/3>65535?new Uint32Array(this.i):new Uint16Array(this.i),1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function ry(e,t,n={}){return o1(Ev(e,t,n.blend??t*.8))}var Q=(e=0,t=0,n=0)=>new z(e,t,n),iy=(e,t,n=0)=>Q(e,Sv(e,t,_v(e,t)+40)+n,t),ay=[.13,.135,.145],oy=[.11,.17,.135],sy=[.085,.055,.04],cy=[.46,.41,.32],ly=[.09,.085,.09],uy=[.72,.79,.9],dy=[.42,.03,.02],fy=[.55,.35,.08],py=[.018,.018,.022],my=(e={})=>X({sky:e.sky??1,snow:e.snow??!0,gloss:e.gloss??.15,instanced:e.instanced,double:e.double,decl:e.decl,uniforms:e.uniforms,vert:e.vert,frag:`{ vec3 q = texture(uN3, op * .19).rgb, q2 = texture(uN3, op * .9).rgb; alb *= .55 + .9 * q.r; alb *= 1. - .45 * smoothstep(.09, .0, abs(q2.g - .5)); n = normalize(n + (q2.rgb - .5) * .55); ao = .6 + .6 * q.r; }`+(e.frag??``)}),hy=(e={})=>X({sky:e.sky??0,snow:e.snow,gloss:.6,instanced:e.instanced,decl:e.decl,uniforms:e.uniforms,vert:e.vert,double:e.double,frag:`{ vec3 q = texture(uN3, op * .23).rgb, q2 = texture(uN3, op * 1.1).rgb; alb = mix(alb, vec3(.04, .19, .15), smoothstep(.45, .75, q.r) * .8); alb = mix(alb, vec3(.42, .25, .08), smoothstep(.62, .8, q2.b) * .35); alb *= .6 + .8 * q2.r; n = normalize(n + (q2.rgb - .5) * .35); }`+(e.frag??``)});function gy(e,t,n,r={}){let i=new So,a=e.length,o=new Float32Array(a*12),s=new Float32Array(a*16),c=[];e.forEach((e,n)=>{let r=typeof t==`number`?t:t(n),i=Math.random();for(let t=0;t<4;t++)o.set(e,(n*4+t)*3),s.set([t===0||t===3?-1:1,t<2?-1:1,r,i],(n*4+t)*4);c.push(n*4,n*4+1,n*4+2,n*4,n*4+2,n*4+3)}),i.setAttribute(`position`,new tc(o,3)),i.attributes.position.isInstancedBufferAttribute=!1,i.setAttribute(`aQ`,new tc(s,4)),i.attributes.aQ.isInstancedBufferAttribute=!1,i.setIndex(c);let l=new H(i,m0({add:!0,uniforms:{uK:r.k??{value:1},uCol:{value:Q(...n)},uW:r.wave??{value:1e9},uFl:{value:r.flick??.25}},decl:`varying vec2 vQ; varying vec3 vP; varying float vR;`,vert:`attribute vec4 aQ; uniform float uW; void main(){ vQ = aQ.xy; vR = aQ.w; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; if (float(gl_VertexID / 4) > uW) { gl_Position = vec4(2.,2.,2.,1.); return; } vec4 v = viewMatrix * w; v.xy += aQ.xy * aQ.z * (1. + length(v.xyz) * .0025); gl_Position = projectionMatrix * v; }`,frag:`uniform float uK, uFl; uniform vec3 uCol; void main(){ float r = length(vQ); if (r > 1.) discard; float a = exp(-r * r * 7.) * .45 + exp(-r * r * 70.) * 2.4 - .0005; a *= uK * (1. - uFl * (.5 + .5 * sin(uTime * (3. + vR * 5.) + vR * 90.))) * behind(vP, 1.) * seeThrough(uCam, vP); gl_FragColor = vec4(uCol * max(a, 0.), 0.); }`}));return l.frustumCulled=!1,l.renderOrder=4,l}function _y(e,t={},n=[0,0,0],r=1){let i=t.c??ly,a=t.skin??i,o=n[0],s=n[1],c=n[2],l=t.lean??0,u=(e,t,n)=>[o+e*r,s+t*r,c+(n+l*t)*r],d=.035*r,f=t.robe??.15;if(t.legs)for(let t of[-1,1])e.cone(u(t*.055,.47,0),u(t*.06,.24,.01),.062*r,.045*r,{c:i,k:d,j:[.5,t,0,0]}),e.cone(u(t*.06,.24,.01),u(t*.06,.03,0),.044*r,.032*r,{c:i,k:d,j:[1,t,0,0]}),e.egg(u(t*.06,.02,.03),[.035*r,.022*r,.065*r],{c:i,k:d*.5,j:[1,t,0,0]});f>0&&e.cone(u(0,.52,0),u(0,t.legs?.32:.06,0),.1*r,f*r,{c:i,k:d}),e.cone(u(0,.52,0),u(0,.74,0),.098*r,.112*r,{c:t.armour??i,k:d}),e.egg(u(0,.76,0),[.145*r,.062*r,.08*r],{c:t.armour??i,k:d}),e.cone(u(0,.8,0),u(0,.86,.005),.042*r,.038*r,{c:a,k:d*.6}),e.egg(u(0,.915,.012),[.062*r,.08*r,.071*r],{c:a,k:d*.4});for(let[n,o]of[[-1,t.armL??[.17,.42,.04]],[1,t.armR??[.17,.42,.04]]]){let s=[n*.14,.77,0],c=[n*o[0],o[1],o[2]],l=[(s[0]+c[0])/2+n*.045,(s[1]+c[1])/2-.02,(s[2]+c[2])/2-.05];e.cone(u(s[0],s[1],s[2]),u(l[0],l[1],l[2]),.046*r,.042*r,{c:t.armour??i,k:d}),e.cone(u(l[0],l[1],l[2]),u(c[0],c[1],c[2]),.044*r,f>.1?.056*r:.03*r,{c:i,k:d*.6}),e.ball(u(c[0],c[1]-.01,c[2]+.02),.03*r,{c:a,k:d*.4})}let p=t.hatC??i;return t.hat===`helm`&&e.egg(u(0,.955,0),[.078*r,.07*r,.085*r],{c:p,k:d*.2}).cone(u(0,1,0),u(0,1.09,0),.022*r,.008*r,{c:p,k:d*.5}).cone(u(0,.93,-.05),u(0,.82,-.07),.07*r,.085*r,{c:p,k:d*.4}),t.hat===`fur`&&e.egg(u(0,.965,-.005),[.088*r,.055*r,.09*r],{c:p,k:d*.5}).cone(u(-.07,.95,0),u(-.075,.86,0),.03*r,.024*r,{c:p,k:d}).cone(u(.07,.95,0),u(.075,.86,0),.03*r,.024*r,{c:p,k:d}),t.hat===`crown`&&e.cone(u(0,.97,0),u(0,1.09,-.02),.07*r,.045*r,{c:p,k:d*.2}).egg(u(0,1.1,.01),[.075*r,.012*r,.13*r],{c:p,k:.004*r}),t.hat===`cap`&&e.egg(u(0,.975,.005),[.07*r,.045*r,.075*r],{c:p,k:d*.3}),t.pack&&e.egg(u(0,.68,-.14),[.12*r,.15*r,.08*r],{c:[.16,.12,.05],k:d*.3}),e}function vy(e,t){let{L:n,H:r,body:i,c:a}=t,o=i*.55,s=n/2;e.cone([0,r,-s*.75],[0,r+i*.06,s*.65],i*.86,i,{c:a,k:o}),e.egg([0,r-i*.25,s*.35],[i*.8,i*.95,i*1.1],{c:a,k:o}),t.belly&&e.egg([0,r-i*.62,0],[i*.6,i*.5,s*.7],{c:t.belly,k:o});let c=[0,r+t.neck[1],s*.8+t.neck[2]];if(e.cone([0,r+i*.35,s*.7],c,i*.72,t.head*.9,{c:a,k:o,j:[0,0,0,.5]}),e.egg(c,[t.head*.86,t.head*.92,t.head*1.1],{c:a,k:o*.4,j:[0,0,0,1]}),e.cone([c[0],c[1]-t.head*.15,c[2]+t.head*.6],[c[0],c[1]-t.head*.5,c[2]+t.head*.7+t.snout],t.head*.55,t.head*.34,{c:a,k:o*.35,j:[0,0,0,1]}),t.ear)for(let n of[-1,1])e.cone([n*t.head*.5,c[1]+t.head*.6,c[2]-t.head*.2],[n*t.head*.85,c[1]+t.head*.7+t.ear,c[2]-t.head*.4],t.head*.24,t.head*.07,{c:a,k:o*.2,j:[0,0,0,1]});for(let[n,c,l]of[[-1,1,0],[1,1,3.14],[-1,-1,3.6],[1,-1,.46]]){let u=n*i*.52,d=c*s*.68,f=t.leg,p=e=>[e,l,r,0],m=c<0?-1:.25;e.cone([u,r-i*.1,d],[u,r*.52,d+m*-f*1.4],i*(c<0?.62:.5),f*1.15,{c:a,k:o*.7,j:p(.45)}),e.cone([u,r*.52,d+m*-f*1.4],[u,r*.2,d+m*f*1.3],f*1.1,f*.8,{c:a,k:f*.5,j:p(.8)}),e.cone([u,r*.2,d+m*f*1.3],[u,f*.5,d+f*.3],f*.78,f*.85,{c:a,k:f*.4,j:p(1)}),e.egg([u,f*.45,d+f*.6],[f*.95,f*.5,f*1.3],{c:a,k:f*.4,j:p(1)})}return t.tail&&e.chain([[0,r+i*.4,+-s,i*.3],[0,r-t.tail*.15,-s-t.tail*.55,i*.24],[0,r-t.tail*.5,-s-t.tail,i*.1]],{c:a,k:o*.4}),c}var yy=e=>`{ float ph = ${e?`uTime * iA.y + iA.x`:`uGait`} + aJ.y, w = aJ.x; float a = sin(ph) * w * ${e?`iA.z`:`uStride`}; float lift = max(cos(ph), 0.) * w * w * ${e?`iA.z`:`uStride`} * .35 * aJ.z; pos.z += a * (aJ.z - pos.y) * .8; pos.y += lift; pos.y += sin(ph * 2.) * .02 * aJ.z * (1. - w) ; }`,by=class{n;gap;path;size;mesh;head=new V;m=new pr;x=Q();y=Q();z=Q();p=Q();q=Q();constructor(e,t,n,r,i,a){this.n=n,this.gap=r,this.path=i,this.size=a,this.mesh=new lc(new So,t,n),this.mesh.instanceMatrix.setUsage(vt),this.mesh.frustumCulled=!1,this.mesh.visible=!1;let o=new Float32Array(n*4);for(let e=0;e<n;e++)o[e*4]=e,o[e*4+1]=e/n,o[e*4+2]=Math.random();let s=e=>{let t=new So;for(let n in e.attributes)t.setAttribute(n,e.attributes[n]);t.setIndex(e.index),t.setAttribute(`iA`,new tc(o,4)),this.mesh.geometry=t,this.mesh.visible=!0};e instanceof So?s(e):e.then(s)}lay(e){let t=this.y;for(let n=0;n<this.n;n++){let r=e-n*this.gap;this.path(r,this.p,t),this.path(r+.6,this.q,this.x),this.z.copy(this.q).sub(this.p).normalize(),this.x.crossVectors(t,this.z).normalize(),t.crossVectors(this.z,this.x);let i=this.size(n/this.n);this.m.makeBasis(this.x,t,this.z).scale(this.q.set(i,i,i)).setPosition(this.p),this.mesh.setMatrixAt(n,this.m),n===0&&(this.head.position.copy(this.p),this.head.quaternion.setFromRotationMatrix(new pr().makeBasis(this.x,t,this.z)),this.head.scale.setScalar(i))}this.mesh.instanceMatrix.needsUpdate=!0}},xy=new hi;function Sy(e,t,n,r=!0){let i=new lc(new So,t,n.length),a=new Float32Array(n.length*4);i.visible=!1,n.forEach((e,t)=>{xy.position.set(e.x,e.y,e.z),xy.rotation.set(e.rx??0,e.ry??0,e.rz??0,`YXZ`),xy.scale.setScalar(e.s??1),xy.updateMatrix(),i.setMatrixAt(t,xy.matrix),a.set(e.a??[Math.random(),Math.random(),Math.random(),Math.random()],t*4)});let o=e=>{let t=new So;for(let n in e.attributes)t.setAttribute(n,e.attributes[n]);t.setIndex(e.index),t.setAttribute(`iA`,new tc(a,4)),i.geometry=t,i.visible=!0,i.computeBoundingSphere(),i.frustumCulled=r};return e instanceof So?o(e):e.then(o),i}function Cy(e,t,n={}){let r=new Z,i=n.span??1,a=n.neck??.2;r.tube([[0,0,-.34,.02],[0,.01,-.15,.085],[0,0,.1,.1],[0,.02,.27,.055],[0,.03,.3+a*.6,.032],[0,.03,.32+a,.045],[0,.02,.36+a,.035],[0,.005,.47+a,.004]],6,e);for(let n of[-1,1])r.sheet((e,t)=>{let r=t*i;return[n*r,.03*Math.sin(t*3),(e-.5)*(.42-.28*t*t)-.1*t*t-(t>.85?(e-.5)*.1:0)]},2,6,(n,r)=>r>.62?t:e,{flip:n<0,j:(e,t)=>[t,n,0,0]});if(r.sheet((e,t)=>[(e-.5)*(.07+.2*t),0,-.28-t*(n.tail??.24)],2,1,t,{flip:!0}),n.legs)for(let e of[-1,1])r.tube([[e*.04,-.05,-.1,.012],[e*.04,-.06,-.25-n.legs,.008]],4,t);return r.geo()}var wy=`{ float w = aJ.x, ph = uTime * iA.y + iA.x * 60.; float a = (sin(ph) * .75 + sin(ph - w * 1.4) * .35) * iA.z; float c_ = cos(a), s_ = sin(a); float x = abs(pos.x); pos.y += w * x * a * .8; pos.x *= mix(1., c_ * .3 + .7, w); }`,Ty=class{n;scale;mesh;pos;vel;m=new pr;q=new vn;s=Q();t=Q();o=new hi;constructor(e,t,n,r,i=9,a=.8){this.n=n,this.scale=r,this.mesh=Sy(e,t,Array.from({length:n},()=>({x:0,y:0,z:0,a:[Math.random(),i*(.85+Math.random()*.3),a,Math.random()]})),!1),this.mesh.instanceMatrix.setUsage(vt),this.pos=Array.from({length:n},()=>Q()),this.vel=Array.from({length:n},()=>Q(0,0,1))}set(e,t,n,r=0,i=1){let a=this.o;a.position.copy(t),this.t.copy(t).add(n),a.up.set(0,1,0),a.lookAt(this.t),r&&a.rotateZ(r),a.scale.setScalar(this.scale*i),a.updateMatrix(),this.mesh.setMatrixAt(e,a.matrix)}done(){this.mesh.instanceMatrix.needsUpdate=!0,this.m,this.q,this.s}},Ey=e=>d_(e),e2=(e,t,n)=>1-W((e-t)/(n-t)),t2=e=>({value:e}),n2=(e=!0,t=1)=>X({snow:e,sky:t,gloss:.08,frag:`alb *= .5 + .9 * texture(uN3, op * vec3(.6, 2.2, .6)).r; glow *= .8 + .2 * sin(uTime * 7. + op.x);`});function r2(e,t,n,r,i,a,o,s=0){e.push(e=>e.makeRotationY(i).setPosition(t,n-s,r)).push(e=>e.makeScale(a,a,a));for(let t=0;t<8;t++){let n=.24+t*.42;for(let t of[-1,1])e.tube([[-3.5,n,t*2.4,.23],[3.5,n,t*2.4,.23]],6,sy),e.tube([[t*3.1,n+.2,-2.8,.23],[t*3.1,n+.2,2.8,.23]],6,sy)}for(let t of[-1,1])e.quad([-3.9,3.2,t*3.3],[3.9,3.2,t*3.3],[3.9,5.3,0],[-3.9,5.3,0],uy),e.quad([3.9,3.2,t*3.3],[-3.9,3.2,t*3.3],[-3.9,5.3,0],[3.9,5.3,0],uy),e.tube([[-3.95,3.25,t*3.35,.24],[3.95,3.25,t*3.35,.24]],6,uy),e.quad([t*3.15,3.3,-2.5],[t*3.15,3.3,2.5],[t*3.15,5.2,0],[t*3.15,5.2,0],sy),e.quad([t*3.15,3.3,2.5],[t*3.15,3.3,-2.5],[t*3.15,5.2,0],[t*3.15,5.2,0],sy);e.tube([[-4,5.35,0,.34],[4,5.35,0,.34]],7,uy),e.box(1.9,5.6,-.9,.8,1.5,.8,ay),e.box(-1.5,1.25,2.72,1.3,2.3,.12,[.05,.03,.022]),o>0?e.box(1.2,1.9,2.72,1.5,1.05,.06,[1.6,.72,.2],0,o):e.box(1.2,1.9,2.72,1.5,1.05,.06,py),e.box(1.2,1.9,2.77,.1,1.1,.06,sy),e.box(1.2,1.9,2.77,1.6,.1,.06,sy),e.pop().pop()}function i2(e,t,n,r,i,a=4,o,s=.75){let c=Ey(t),l=(t,n,r,u,d,f,p,m,h)=>{let g=[[t,n,r,m]];for(let e=1;e<=3;e++){u+=(c()-.5)*.24,f+=(c()-.5)*.24,d+=.03;let i=Math.hypot(u,d,f);t+=u/i*p/3,n+=d/i*p/3,r+=f/i*p/3,g.push([t,n,r,G(m,m*.6,e/3)])}if(e.tube(g,h>2?7:h>0?5:4,i,{j:e=>[a-h+e,0,0,0]}),h===0){o?.push([t,n,r]);return}let _=2+ +(c()<.45),v=c()*6.28;for(let e=0;e<_;e++){let i=v+e/_*6.28+c()*.6,a=s*(.7+c()*.6);l(t,n,r,u+Math.cos(i)*a,d*.8+.12,f+Math.sin(i)*a,p*(.62+c()*.22),m*.6,h-1)}};l(0,-r,0,0,1,0,n*.4,r,a)}var a2=(e,t=0)=>iy(e[0],e[1],t);function o2(){let e=[];e.push({id:`hut`,at:a2(J.hut,3),see:420,r:0,make:()=>{let e=a2(J.hut),t=new Z;t.push(t=>t.makeTranslation(e.x,e.y,e.z)),r2(t,9,-.2,9,.35+Math.PI,1.25,2.4);for(let e of[0,1])t.tube([[-9+e*5,-1,2,.1],[-9+e*5,2.6,2,.09]],5,sy);t.tube([[-9.4,2.5,2,.08],[-3.6,2.5,2,.08]],5,sy);for(let e=0;e<7;e++)t.box(-8.6+e*.75,1.85,2,.34,1.1,.05,[.22,.12,.07]);for(let e=0;e<13;e++)t.tube([[-13+e*1.7,-.6,17-.02*e*e,.09],[-13+e*1.7,1.1,17-.02*e*e,.08]],4,sy);return t.pop(),{solid:[new H(t.geo(),n2())],glow:[gy([[e.x+5,e.y+2.6,e.z+6.4]],5,[.9,.42,.13],{k:t2(.5)})]}}});let t=e0.slice(0,7).map((e,t)=>{let n=e0[t+1],r=.72,i=G(e[0],n[0],r),a=G(e[2],n[2],r),o=n[0]-e[0],s=n[2]-e[2],c=Math.hypot(o,s),l=(t%2?1:-1)*6;return iy(i-s/c*l,a+o/c*l)});e.push({id:`flags`,at:Q(0,110,940),see:420,r:0,make:e=>{let n=new Z,r=new Z;t.forEach((e,t)=>{n.tube([[e.x,e.y-1,e.z,.09],[e.x+.2,e.y+8.4,e.z,.06]],5,sy),n.lathe(e.x+.55,e.y+5.1,e.z,[[.07,0],[.24,.1],[.27,.45],[.1,.62]],7,[.3,.16,.05]),r.sheet((t,n)=>[e.x+.2+t*3.6,e.y+8.3-n*2.1-t*.2,e.z],12,5,(e,t)=>[.62*(e>.92||t>.94?.6:1),.03,.02],{both:!0,j:(e,n)=>[e,n,t,0]})});let i=Array.from({length:7},()=>t2(.25)),a=X({double:!0,wrap:.5,decl:``,vert:`{ float w = aJ.x; float a = uTime * 9. + aJ.z * 3. - w * 7.; pos.z += sin(a) * w * .8 + w * 1.4; pos.y += cos(a * .7) * w * .35; }`,frag:`alb *= .8 + .4 * texture(uN3, op).r; glow = alb * .1;`}),o=i.map((e,n)=>gy([[t[n].x+.55,t[n].y+5.35,t[n].z]],5.5,[1.5,.5,.14],{k:e})),s=t.map(t=>e.lamps.add(Q(t.x+.55,t.y+5.3,t.z),[1.5,.52,.14],34,0,0));s.forEach(t=>e.lamps.drop(t));let c=0;return{solid:[new H(n.geo(),n2()),new H(r.geo(),a)],glow:o,lamps:s,update:n=>{let r=-1;for(let a=0;a<7;a++){let o=e.save.flag(`flag`+a);if(!o&&r<0&&(r=a),i[a].value+=((o?1:a===r?.62+.38*Math.sin(e.time*5):.16)-i[a].value)*K(5,n),s[a].k=o?1:.12,!o&&e.me.pos.distanceTo(t[a])<24){for(let t=0;t<=a;t++)e.save.d.flags[`flag`+t]=1;e.audio.play(`ignite`,{pos:t[a],gain:.9}),e.puffs.burst(s[a].p,26,4,1.4,.2,[1.7,.7,.2]),a===6&&e.after(1,()=>e.journal.find(`flags`,t[6],e.story.stage===`gorge`))}}c-=n,r>=0&&c<0&&(c=2.1,e.audio.play(`bell2`,{pos:t[r],gain:.9,ref:16}))}}}}),e.push({id:`crows`,at:a2(J.hamlet,24),see:520,r:74,make:e=>{let t=a2(J.hamlet),n=new Z,r=Ey(4);n.push(e=>e.makeTranslation(t.x,0,t.z));for(let e=0;e<9;e++){let i=e/9*6.28+.3,a=26+r()*32,o=Math.cos(i)*a,s=Math.sin(i)*a;r2(n,o,Sv(t.x+o,t.z+s,200),s,r()*6.28,1.05+r()*.35,e===4?.7:0,.4+r()*2.6)}n.tube([[0,t.y-1,0,.3],[.1,t.y+11,0,.24],[0,t.y+23,0,.13]],7,[.32,.06,.03]),n.lathe(0,t.y+21.4,0,[[.3,0],[1.25,.8],[1.3,1.1],[1.1,.9]],12,[.35,.36,.38]),n.pop();let i=new Ty(Cy(py,py,{neck:.08}),X({instanced:!0,double:!0,vert:wy,gloss:.4}),90,1.25,11,.9),a=i.pos,o=Q(),s=a.map(()=>[r()*6.28,7+r()*26,r()*24-6,.5+r()*.6]),c=0;return{solid:[new H(n.geo(),n2()),i.mesh],heard:()=>{c=1,e.audio.play(`caw`,{pos:Q(t.x,t.y+26,t.z),ref:20})},update:(n,r)=>{c=Math.max(0,c-n*.25);for(let n=0;n<90;n++){let[r,l,u,d]=s[n],f=e.time*d*(.7+c)+r,p=l*(1+c*1.6);a[n].set(t.x+Math.cos(f)*p,t.y+24+u*(1+.4*Math.sin(f*.7))+c*14,t.z+Math.sin(f)*p),o.set(-Math.sin(f),Math.cos(f*.7)*.2,Math.cos(f)),i.set(n,a[n],o,.5)}i.done(),Math.random()<n*.55*e2(r,60,260)&&e.audio.play(`caw`,{pos:a[Math.random()*90|0],gain:.6,ref:14})}}}}),e.push({id:`birch`,at:a2(J.birch,6),see:460,r:78,ping:!0,make:e=>{let t=new Z,n=Ey(21),r=t2(0),i=a2(J.birch);t.tube([[0,-1.5,0,.42],[.1,4,.05,.34],[-.1,9,0,.26],[.15,14,.1,.17],[.1,19,0,.05]],9,[.68,.68,.66],{kind:1});for(let e=0;e<13;e++){let n=7+e*.85,r=e*2.4,i=3.2-e*.14;t.tube([[0,n,0,.09],[Math.cos(r)*i*.5,n+1.1,Math.sin(r)*i*.5,.05],[Math.cos(r)*i,n+1.1,Math.sin(r)*i,.015]],4,[.12,.09,.09])}let a=Array.from({length:150},()=>{let t=n()*6.28,r=4+84*Math.sqrt(n()),a=i.x+Math.cos(t)*r,o=i.z+Math.sin(t)*r;return{x:a,z:o,y:Sv(a,o,220),ry:Math.atan2(e.me.pos.x-a,e.me.pos.z-o)+(n()-.5)*.9,s:.8+n()*.6}}),o=Sy(t.geo(),X({instanced:!0,sky:1,gloss:.1,uniforms:{uOpen:r},decl:`uniform float uOpen;`,frag:`if (vJ.x > .5) { float a = atan(op.x, op.z); vec4 q = texture(uN3, vec3(a * .5, op.y * 1.3, vI.x)); alb *= .7 + .5 * q.a; alb = mix(alb, vec3(.03), smoothstep(.6, .7, texture(uN3, vec3(a * .16 + vI.y, op.y * .62, vI.x)).g) * .85);
      float row = floor(op.y / 2.3), y = fract(op.y / 2.3) - .5, x = a / .95 + (hash1(vec2(row, vI.x * 90.)) - .5) * .8; if (op.y > 1. && op.y < 13.) { float o = .05 + .24 * uOpen * smoothstep(0., .3, uOpen * 1.6 - hash1(vec2(row, vI.y * 50.)) * .5), l = 1. - x * x * 1.8; float e = abs(y) - o * max(l, 0.); float lid = smoothstep(.05, .0, abs(e)) * step(0., l), in_ = smoothstep(.02, -.02, e) * step(.02, l); alb = mix(alb, vec3(.02), lid); float ir = length(vec2(x * .62, y)); vec3 eye = mix(vec3(.75, .72, .62), vec3(.42, .2, .02), smoothstep(.2, .18, ir)); eye = mix(eye, vec3(.0), smoothstep(.09, .07, ir)); alb = mix(alb, eye, in_); glow += in_ * uOpen * vec3(1., .55, .15) * smoothstep(.2, .1, ir) * smoothstep(.06, .1, ir) * 1.2; } }`}),a),s=0;return{solid:[o],heard:t=>{t<130&&(s=7,e.audio.play(`whisper`,{gain:.8,delay:.5}))},update:e=>{s-=e,r.value+=(+(s>0)-r.value)*K(s>0?3:1,e)}}}}),e.push({id:`tiger`,at:a2(J.tiger,34).add(Q(56,0,-30)),see:900,r:120,hold:.8,make:e=>{let t=t2(0),n=new V,r=t2(0),i=a2(J.tiger);n.position.set(i.x,i.y-6,i.z),n.rotation.y=1.08;let a=c1(`tiger`,()=>{let e=new T0;e.k=9,e.c=[.09,.075,.065];let t=[.2,.18,.16];e.chain([[0,14,-84,16],[0,26,-56,25],[0,28,-20,24],[0,30,14,26]]),e.egg([-20,14,-58],[13,22,26]).egg([20,14,-58],[13,22,26]),e.cone([0,34,20],[0,44,44],24,19),e.egg([0,50,54],[21,19,20]),e.cone([0,43,64],[0,40,80],12.5,9.5,{c:t,k:5}),e.egg([0,47,84],[5.4,3.6,4],{c:py,k:2}),e.egg([-7,38,78],[6.5,5,7],{c:t,k:3}).egg([7,38,78],[6.5,5,7],{c:t,k:3});for(let n of[-1,1])e.cone([n*15,64,48],[n*19,72,45],6.5,3.6,{k:3}),e.egg([n*9.5,56.5,66],[6.6,2.8,5],{k:3}),e.cone([n*17,12,22],[n*17,7,86],10,8),e.egg([n*17,6,92],[9.5,6.5,12],{c:t,k:4}),e.egg([n*16,44,56],[9,10,10],{c:t,k:5});return e.chain([[10,10,-98,9],[44,8,-100,7.5],[66,7,-78,6.5],[60,7,-54,5]],{k:6}),e},1.9,X({snow:!0,gloss:.1,uniforms:{uEye:t,uBr:r},decl:`uniform float uEye, uBr;`,vert:`{ float b = smoothstep(-70., 0., position.z) * smoothstep(40., 0., position.z); pos += nrm * b * uBr * 1.6; }`,frag:`{ vec3 q = texture(uN3, op * .021).rgb, q2 = texture(uN3, op * .12).rgb; float st = sin(op.z * .42 + q.r * 9. + abs(op.x) * .1); alb = mix(alb * (1.1 + q2.r), vec3(.012), smoothstep(.35, .7, st)); n = normalize(n + (q2.rgb - .5) * .7); ao = .55 + .7 * q2.g;
        vec3 e = vec3(abs(op.x) - 9.6, op.y - 52.6, op.z - 70.); e.y -= e.x * .22; float lid = 1.8 * uEye; float d = length(e.xy * vec2(.36, 1.)); if (op.z > 63. && abs(e.x) < 6.) { float in_ = smoothstep(lid, lid - .5, d) * step(.05, uEye); float pu = smoothstep(.9, .4, abs(e.x) / max(.2, 1. - uEye * .25)); alb = mix(alb, vec3(0.), in_); glow += in_ * mix(vec3(2.4, 1.15, .1), vec3(0.), pu) * (.7 + .5 * q2.b); sky *= 1. - in_; } }`}),{rough:{a:1.3,f:.11}});n.add(a);let o=e.lamps.add(Q(0,0,0),[1.4,.7,.1],60,0,0);e.lamps.drop(o);let s=0,c=Q();return{solid:[n],lamps:[o],heard:t=>{t<260&&(s=9,e.audio.play(`tiger`,{pos:n.localToWorld(Q(0,44,80)),gain:1,ref:60}),e.me.shake=.7)},update:(i,a)=>{if(a<105&&s<=0&&t.value<.1&&(e.audio.play(`tiger`,{pos:n.localToWorld(Q(0,44,80)),gain:.8,ref:60,rate:.8}),s=6),s-=i,t.value+=(+(s>0||a<105)-t.value)*K(1.3,i),r.value=Math.sin(e.time*.9),n.localToWorld(c.set(0,47,96)),o.p.copy(c),o.k=t.value,Math.sin(e.time*.9)<-.3&&Math.random()<i*16)for(let t of[-3,3])c.set(t,45,88),n.localToWorld(c),e.puffs.one(c.x,c.y,c.z,5*Math.sin(1.08),-1,5*Math.cos(1.08),4,7,[.9,.95,1],!0,.6,.5,.3)}}}});let n=a2(J.snowmen),r={id:`snowmen`,at:n.clone().add(Q(0,2,0)),see:330,r:40,make:e=>{let t=new T0;t.k=.16,t.c=[.74,.8,.9],t.ball([0,.75,0],.98).ball([0,2.05,0],.7);let r=new T0;r.k=.03,r.c=[.74,.8,.9],r.ball([0,0,0],.5);for(let e of[-1,1])r.ball([e*.17,.09,.44],.075,{c:py});for(let e=-3;e<=3;e++)r.ball([e*.08,-.2+e*e*.012,.44],.035,{c:py});r.cone([0,0,.48],[.02,-.03,.85],.07,.02,{c:[.5,.12,.03]}),r.cone([0,.33,0],[0,.72,-.05],.36,.3,{c:[.2,.05,.04],k:.02});let i=X({gloss:.05,wrap:.35,frag:`n = normalize(n + (texture(uN3, op * 1.4).rgb - .5) * .3);`}),a=new V,o=[],s=new Z,c=[];for(let e of[-1,1])s.tube([[e*.6,2.2,0,.05],[e*1.2,2.6,.15,.04],[e*1.6,2.45,.3,.02]],4,sy).tube([[e*1.2,2.6,.15,.03],[e*1.4,2.95,.2,.012]],4,sy);for(let e=0;e<8;e++){let l=e/7*6.28,u=e===7?0:9,d=n.x+Math.cos(l)*u,f=n.z+Math.sin(l)*u,p=new V;p.position.set(d,Sv(d,f,180)-.2,f),p.rotation.y=Math.atan2(-Math.cos(l),-Math.sin(l)),p.scale.setScalar(e===7?1.35:.95+e%3*.12),p.add(c1(`snowbody`,()=>t,.09,i),new H(s.geo(),i));let m=c1(`snowhead`,()=>r,.045,i);m.position.y=3.05,p.add(m),o.push(m),c.push(p),a.add(p)}let l=0,u=Q();return c[7].visible=!1,{solid:[a],ready:()=>!0,update:(t,r)=>{let i=e.journal.has(`snowmen`);i&&r>120&&(l=1),i&&(l||e.save.flag(`eight`))&&!c[7].visible&&r>60&&(c[7].visible=!0,e.save.d.flags.eight=1,e.audio.play(`giggle`,{pos:n,ref:30,gain:.6})),c.forEach((t,n)=>{if(u.copy(t.position).sub(e.me.pos),u.dot(e.me.fwd)<u.length()*.35){let r=Math.atan2(e.me.pos.x-t.position.x,e.me.pos.z-t.position.z)-t.rotation.y;o[n].rotation.y=r,o[n].rotation.z=.16*Math.sin(n*7)}}),c[7].visible&&r<24&&!e.journal.has(`eighth`)&&e.journal.find(`eighth`,n)}}}};e.push(r),e.push({id:`burial`,at:a2(J.windburial,22),see:620,r:66,make:e=>{let t=a2(J.windburial),n=new Z,r=[],i=Ey(6);i2(n,31,46,2.1,[.07,.055,.05],4,r,.95);let a=new Z,o=new Z,s=r.filter((e,t)=>t%3==0).slice(0,26);for(let[e,t,n]of s){let r=i()*6.28,s=2+i()*5;for(let i of[-.8,.8])a.tube([[e,t,n,.03],[e+Math.cos(r)*i,t-s,n+Math.sin(r)*i,.03]],3,ly);a.push(i=>i.makeRotationY(-r).setPosition(e,t-s-.5,n)),a.box(0,0,0,2.5,.8,.85,[.1,.055,.035]),a.box(0,.45,0,2.7,.16,1,uy),a.pop();for(let a=0;a<3;a++){let a=(i()-.5)*2,c=1+i()*2.4;o.sheet((i,o)=>[e+Math.cos(r)*a+(i-.5)*.2,t-s-.9-o*c,n+Math.sin(r)*a],1,6,[.42,.41,.4],{j:(e,t)=>[t,i(),0,0]})}}let c=new V;c.position.copy(t),c.add(new H(n.geo(),n2()),new H(a.geo(),n2()),new H(o.geo(),X({double:!0,wrap:.6,vert:`{ float w = aJ.x; pos.x += sin(uTime * 2.4 + position.z + aJ.y * 6.) * w * .9; pos.z += cos(uTime * 1.9 + position.x) * w * .5; }`})));let l=gy(s.slice(0,12).map(([e,n,r])=>[t.x+e,t.y+n-4,t.z+r]),2.6,[.12,.5,.62],{flick:.8});return{solid:[c],glow:[l],update:(n,r)=>{r<120&&Math.random()<n*.4&&e.audio.play(`page`,{pos:Q(t.x,t.y+20,t.z),gain:.7,ref:20}),r<60&&Math.random()<n*.12&&e.audio.play(`whisper`,{pos:Q(t.x,t.y+16,t.z),gain:.5})}}}}),e.push({id:`plane`,at:a2(J.plane,5),see:520,r:52,make:e=>{let t=a2(J.plane),n=new Z,r=[.2,.21,.2];n.sheet((e,t)=>{let n=G(-15,13,t),r=Math.sqrt(Math.max(.004,t<.16?1-((.16-t)/.16)**2:1-((t-.16)/.84)**2.4*.93)),i=e*6.2832;return[Math.cos(i)*1.75*r,Math.sin(i)*2*r+(t>.5?(t-.5)*1.6:0),n]},20,24,(e,t)=>Math.abs(e-.25)<.05&&t<.13&&t>.05?[.01,.02,.03]:r,{flip:!0,uv:(e,t)=>[e*11,t*28],kind:1});for(let e of[-1,1]){let t=e>0?16:9;n.sheet((n,r)=>{let i=1-.55*r;return[e*(1.4+r*t),-.6+r*1.5+.34*i*Math.sin(n*6.2832),-4+Math.cos(n*6.2832)*.5*5*i]},14,10,r,{flip:e>0,uv:(e,n)=>[e*9,n*t],kind:1}),n.lathe(e*5.4,-.2,-7.4,[[0,0],[1,.3],[1,1.6],[.6,2]],10,[.06,.06,.06]),n.sheet((t,n)=>[e*(.3+n*5.2),1.1,11+Math.cos(t*6.28)*1.2*(1-.4*n)],8,3,r,{both:!0}),n.sheet((t,n)=>[e*(.3+n*5.2),1.12,11+Math.cos(t*6.28)*1.2*(1-.4*n)],8,3,r,{flip:!0})}n.sheet((e,t)=>[Math.sin(e*6.28)*.12,1.2+t*4.6,11.4+Math.cos(e*6.28)*1.5*(1-.45*t)],10,4,r,{flip:!1});for(let e of[.3,2.4,4.5])n.tube([[-5.4,.7,-8.6,.16],[-5.4+Math.cos(e)*1.9,.7+Math.sin(e)*1.9,-8.7+ +(e>4),.08]],4,[.05,.05,.05]);let i=new V;i.position.copy(t).y+=.9,i.rotation.set(.14,2.3,.22,`YXZ`),i.add(new H(n.geo(),X({snow:!0,double:!0,gloss:.45,frag:`if (vJ.x > .5) { vec2 f = abs(fract(vJ.yz / 1.6) - .5); alb *= 1. - .45 * smoothstep(.47, .5, max(f.x, f.y)); vec3 q = texture(uN3, op * .4).rgb; alb = mix(alb, vec3(.2, .07, .02), smoothstep(.55, .75, q.r) * .7); }`})));let a=t2(0),o=i.localToWorld.bind(i);i.updateMatrixWorld();let s=o(Q(0,1.2,-11.5)),c=e.lamps.add(s,[.7,1.4,.5],22,0,0,0);e.lamps.drop(c);let l=-1;return{solid:[i],glow:[gy([[s.x,s.y+.9,s.z]],4,[.35,1.2,.4],{k:a,flick:0})],lamps:[c],update:(t,n)=>{let r=e.time*1.6%16,i=Math.floor(r),o=i<8&&i!==7?+(r%1<.4):0;a.value=o,c.k=o,i!==l&&(l=i,i<7&&n<130&&e.audio.play(`tick`,{pos:s,gain:.9,rate:.55,ref:14}),i===9&&n<70&&e.audio.play(`whisper`,{pos:s,gain:.7,rate:1.15}))}}}}),e.push({id:`icefall`,at:Q(796,100,40),see:620,r:120,make:e=>{let t=new Z;t.lathe(0,-1,0,[[0,0],[.12,.1],[.5,.42],[.78,.72],[1,.9],[.86,.96],[.5,1],[0,1.02]],9,[.3,.5,.6]);let n=Ey(9),r=[],i=(e,t)=>{let n=760;for(let r=0;r<90&&n<850;r++){let r=bv(n,e,t);if(r<.4)break;n+=Math.max(.7,Math.min(3,r*.3))}return n};for(let e=0;e<250;e++){let t=-88+e/250*246+n()*3,a=1-Math.abs(t-35)/150,o=104+n()*62,s=Math.min(o+6-26,34+n()*110*Math.max(.2,a)),c=i(o,t),l=i(o-s*.55,t),u=2+n()*3.8;if(Math.abs(t-34)<11&&n()<.86)continue;let d=0;for(let e=1;e<7;e++){let n=e/6,r=o-s*n;d=Math.min(d,i(r,t)-(c+(l-c)*n/.55))}r.push({x:c+d-n()*1.8,y:o+4,z:t,s:1,rz:Math.max(-.6,Math.min(.2,Math.atan2(l-c,s*.55))),a:[u,s,n(),n()]})}let a=Sy(t.geo(),X({instanced:!0,gloss:.9,wrap:.5,vert:`pos.xz *= iA.x; pos.y *= iA.y; nrm = normalize(vec3(nrm.x, nrm.y * .1, nrm.z)); pos.xz += vec2(sin(pos.y * .21 + iA.z * 60.), cos(pos.y * .27 + iA.w * 50.)) * .7;`,frag:`{ vec3 q = texture(uN3, vec3(p.x * .1, p.y * .017, p.z * .1)).rgb; n = normalize(n + (q - .5) * 1.1); alb *= .5 + q.r; float dp = .3 + .7 * vI.w; alb *= dp; glow += vec3(.016, .075, .115) * dp * (.2 + q.g * q.g * 1.5) * (.35 + .65 * pow(1. - max(dot(n, v), 0.), 1.5)) * (.75 + .25 * uBreath) * 1.7 + uLampCol * vec3(.3, .55, .6) * lampFall(dot(uLampPos - p, uLampPos - p), 60.) * .4 * (.4 + q.r); ao = .4 + .8 * q.r; }`}),r,!1),o=new V;o.position.set(i(96,34)-9,84,34),o.rotation.set(.75,-1.5,0,`YXZ`);let s=X({gloss:.8,sky:.8,uniforms:{uGait:t2(2.2),uStride:t2(1)},decl:`uniform float uGait, uStride;`,vert:yy(!1),frag:`alb = mix(alb, vec3(.3, .48, .56), .35 + .5 * texture(uN3, op * .3).r); glow += vec3(.01, .05, .065);`});return o.add(c1(`horse`,s2,.12,s),c1(`rider`,()=>_y(new T0,{c:[.09,.05,.04],hat:`helm`,armour:[.1,.1,.11],armR:[.3,1.1,.1],legs:!0,robe:.13},[0,1.9,-.2],2.1),.09,X({gloss:.8,frag:`alb = mix(alb, vec3(.3, .48, .56), .4); glow += vec3(.01, .05, .065);`}))),o.scale.setScalar(6.4),{solid:[a,o],heard:t=>{t<160&&(e.audio.play(`crack`,{pos:Q(792,110,30),ref:40}),e.me.shake=.3)}}}}),e.push({id:`spring`,at:a2(J.spring,5),see:560,r:60,make:e=>{let t=a2(J.spring),n=69.6,r=new Z;r.lathe(t.x,n,t.z,[[36,0],[0,.02]],40,[.02,.05,.05]);let i=X({gloss:.9,frag:`{ vec3 q = texture(uN3, vec3(p.xz * .06, uTime * .04)).rgb, q2 = texture(uN3, vec3(p.xz * .21, uTime * .09)).rgb; n = normalize(vec3((q.x + q2.x - 1.) * .3, 1., (q.y + q2.y - 1.) * .3)); vec3 r = reflect(-v, n); alb = vec3(.015, .05, .05); glow = skyCol(r) * .5 + vec3(.5, .2, .06) * smoothstep(.9, .2, length(p.xz - vec2(${t.x.toFixed(1)}, ${t.z.toFixed(1)})) / 27.) * .22; }`}),a=new T0;a.k=.12,a.c=[.7,.72,.76],a.egg([0,2,0],[.42,.44,.78]).cone([0,2.05,-.5],[0,1.75,-1.1],.3,.07,{c:py}).chain([[0,2.2,.55,.2],[0,2.75,.75,.12],[.12,2.8,.4,.1],[.24,2.45,.05,.1]],{c:py,k:.05}).ball([.25,2.44,.02],.13,{c:[.6,.05,.03],k:.03}).cone([.1,1.7,0],[.1,0,.05],.06,.035,{c:py,k:.05}).cone([-.12,1.7,0],[-.1,1.1,.35],.055,.03,{c:py,k:.05});let o=Ey(3),s=Array.from({length:17},()=>{let e=o()*6.28,n=5+o()*15;return{x:t.x+Math.cos(e)*n,y:69.25,z:t.z+Math.sin(e)*n,ry:o()*6.28,s:1.05+o()*.35}}),c=Sy(s1(`crane`,()=>a,.055),X({instanced:!0,wrap:.4,vert:`pos.y += sin(uTime * 1.1 + iA.x * 60.) * .03 * step(1.2, pos.y);`}),s),l=[e.lamps.add(Q(t.x,72.6,t.z),[.75,.36,.13],60,0,1,.05)];return l.forEach(t=>e.lamps.drop(t)),{solid:[new H(r.geo(),i),c],lamps:l,update:r=>{if(Math.random()<r*11){let r=Math.random()*6.28,i=Math.random()*22;e.puffs.one(t.x+Math.cos(r)*i,n,t.z+Math.sin(r)*i,.6,3.4,.6,9,7+Math.random()*7,[.8,.8,.85],!0,.3,.1,.3)}}}}});let i=a2(J.army).add(Q(20,2,92));e.push({id:`army`,at:a2(J.army,10),see:640,r:120,make:e=>{let t=a2(J.army),n=Math.atan2(210,980),r=Ey(17),a=[[],[]],o=Math.cos(n),s=Math.sin(n),c=t2(0);for(let e=0;e<18;e++)for(let c=0;c<20;c++){if(e===0&&c===10)continue;let l=(c-9.5)*7.4+(r()-.5)*.7,u=68-e*8.6,d=t.x+l*o+u*s,f=t.z-l*s+u*o;c===10&&e===1&&i.set(d+s*8.6,0,f+o*8.6),a[e<5||r()<.4?0:1].push({x:d,y:Sv(d,f,200)-.3,z:f,ry:n+(r()-.5)*.12,rz:r()<.08?(r()-.5)*.5:0,s:4.6+r()*.7})}let l=()=>my({instanced:!0,uniforms:{uE:c},decl:`uniform float uE;`,frag:`{ float e = smoothstep(.016, .008, length(vec2(abs(op.x) - .024, op.y - .925))) * step(.03, op.z); glow += e * uE * vec3(2., .8, .2); alb *= 1. - e * .8; alb *= .7 + .6 * vI.x; }`}),u=Sy(s1(`stoneguard`,()=>{let e=_y(new T0,{robe:.17,armour:ay,c:ay,hat:`helm`,hatC:ay,armL:[.07,.6,.16],armR:[.07,.56,.16]});return e.cone([0,.04,.17],[0,.62,.17],.018,.024,{c:ay,k:.01}),e.egg([0,0,0],[.24,.045,.22],{c:ay,k:.01}),e},.021),l(),a[0]),d=Sy(s1(`stonesage`,()=>{let e=_y(new T0,{robe:.2,c:ay,hat:`crown`,hatC:ay,armL:[.05,.62,.15],armR:[.05,.62,.15]});return e.cone([0,.6,.17],[0,.82,.16],.03,.022,{c:ay,k:.01}),e.egg([0,0,0],[.24,.045,.22],{c:ay,k:.01}),e},.021),l(),a[1]),f=0;return{solid:[u,d],heard:n=>{n<170&&(f=6,e.audio.play(`march`,{pos:t,ref:40,gain:1,delay:.7}))},update:e=>{f-=e,c.value+=(+(f>0)-c.value)*K(2,e)}}}}),e.push({id:`fire`,at:a2(J.beacon,21),see:760,r:0,make:e=>{let t=a2(J.beacon),n=new Z;n.push(e=>e.makeTranslation(t.x,t.y-2,t.z)),n.lathe(0,0,0,[[9.6,0],[7.4,15],[8.3,15.6],[8.3,17],[7.2,17],[7.2,15.8],[0,15.8]],20,ay);for(let e=0;e<14;e++){let t=e/14*6.28;n.box(Math.cos(t)*7.8,17.6,Math.sin(t)*7.8,1.3,1.5,1.3,ay)}n.lathe(0,15.8,0,[[1.4,0],[1,2],[2.9,4.2],[2.7,4.2],[0,3.4]],12,[.07,.055,.05]);for(let e=0;e<9;e++){let t=e*1.7;n.tube([[Math.cos(t)*1.7,19,Math.sin(t)*1.7,.2],[-Math.cos(t)*.4,21.6,-Math.sin(t)*.4,.12]],5,sy)}n.box(0,2.6,9,2.4,4.4,1.4,py),n.pop();let r=Q(t.x,t.y+19,t.z),i=e.lamps.add(r,[2.8,1.2,.34],170,14,0,.3);e.lamps.drop(i);let a=e.save.flag(`beacon`);return{solid:[new H(n.geo(),my({frag:`{ vec2 q = vec2(atan(op.z - ${t.z.toFixed(1)}, op.x - ${t.x.toFixed(1)}) * 7., op.y / 1.1); q.x += .5 * mod(floor(q.y), 2.); vec2 f = abs(fract(q) - .5); alb *= 1. - .5 * smoothstep(.42, .5, max(f.x, f.y)); }`}))],lamps:[i],walls:[{c:Q(t.x,t.y+7,t.z),r:18,d:(e,n,r)=>Math.max(Math.hypot(e-t.x,r-t.z)-8.2,n-t.y-15)}],update:(t,n)=>{!a&&n<11&&e.me.lampOn&&e.me.flame>.5&&(a=e.save.d.flags.beacon=1,e.audio.play(`beacon`,{pos:r,ref:40}),e.journal.find(`fire`,r),e.puffs.burst(r,90,12,2,.5,[2,.8,.2]),e.whistle.ring(r,1,140,700)),i.k+=(a-i.k)*K(.8,t),a&&Math.random()<t*34&&(e.puffs.one(r.x+(Math.random()-.5)*3,r.y,r.z+(Math.random()-.5)*3,1,9+Math.random()*6,0,1.4,1.6+Math.random(),[1.4,.5,.12],!1,0,.6,1),Math.random()<.2&&e.puffs.one(r.x,r.y+6,r.z,3,8,1,7,9,[.12,.1,.1],!0,0,.2,1))}}}});let a=a2(J.deer,10);e.push({id:`deer`,at:a,see:680,r:85,make:e=>{let t=[],n=t2(0),r=t2(.8),i=[],o=new Z;for(let e of[-1,1]){o.push(t=>t.makeRotationZ(-e*.62).setPosition(e*.32,5.85,2.95));let t=[];i2(o,40+e,5.6,.16,[.36,.3,.24],4,t,.72);for(let e of t)i.push(Q(...e).applyMatrix4(o.m).toArray());o.pop()}let s=X({snow:!0,wrap:.35,gloss:.06,uniforms:{uGait:n,uStride:r},decl:`uniform float uGait, uStride;`,vert:yy(!1),frag:`alb *= .75 + .5 * texture(uN3, op * vec3(1.2, .4, 1.2)).r;`});for(let e=0;e<6;e++){let n=new V,r=e===0?3:1+e%3*.2;n.add(c1(`deer`,()=>{let e=new T0;return vy(e,{L:3.7,H:3.1,body:.86,neck:[0,2.2,.75],head:.42,snout:.62,leg:.17,c:[.5,.5,.52],belly:[.62,.62,.64],tail:.5,ear:.42}),e.cone([0,4.2,1.9],[0,3.1,1.75],.45,.3,{c:[.6,.6,.62],k:.3}),e},.1,s)),e<3&&n.add(new H(o.geo(),X({snow:!0,frag:`alb *= .7 + .6 * texture(uN3, op).r;`}))),n.scale.setScalar(r),t.push(n)}let c=gy(i.filter((e,t)=>t%2==0),e=>.34+e%3*.2,[.95,.6,.24],{flick:.5}),l=t[0],u=new V;u.add(c);let d=e.lamps.add(Q(),[.95,.6,.25],70,0,.8,.1);e.lamps.drop(d);let f=0,p=0,m=(e,t)=>{let n=t/118-(e?.16+e*.055:0),r=104+(e?Math.sin(e*2.7)*15:0);return[J.deer[0]+Math.cos(n)*r,J.deer[1]+Math.sin(n)*r,n]};return{solid:t,glow:[u],lamps:[d],heard:t=>{t<160&&(f=1,e.audio.play(`deer`,{pos:a,ref:26}))},update:e=>{f=Math.max(0,f-e*.12);let i=3.6+f*12;p+=i*e,n.value+=e*(2+f*3.4),r.value=.6+f*.5,t.forEach((t,n)=>{let[r,i,a]=m(n,p);t.position.set(r,G(t.position.y||1e3,_v(r,i)-.1,t.position.y?K(3,e):1),i),t.position.y>900&&(t.position.y=_v(r,i)),t.rotation.y=-a}),a.copy(l.position),a.y+=12,u.position.copy(l.position),u.rotation.copy(l.rotation),u.scale.copy(l.scale),d.p.copy(l.position),d.p.y+=24}}}}),e.push({id:`wolves`,at:a2(J.wolves,6),see:420,r:0,make:e=>{let t=Sy(s1(`wolf`,()=>{let e=new T0;return vy(e,{L:1.7,H:1.05,body:.3,neck:[0,.3,.42],head:.2,snout:.28,leg:.08,c:[.6,.63,.7],tail:.8,ear:.13}),e},.05),X({instanced:!0,wrap:.35,gloss:.05,vert:yy(!0),frag:`alb *= .8 + .4 * texture(uN3, op * 3.).r; { vec3 e = vec3(abs(op.x) - .09, op.y - 1.4, op.z - 1.22); glow += smoothstep(.05, .02, length(e)) * vec3(.5, 1.5, 1.2); }`}),Array.from({length:11},(e,t)=>({x:0,y:0,z:0,a:[t*1.7,13,.85,0]})),!1),n=new Ty(new Z().box(0,0,0,.01,.01,.01,py).geo(),n2(),1,1);n.mesh=t,n.scale=1.7;let r=Ey(5),i=Array.from({length:11},(e,t)=>Q(J.wolves[0]+r()*60,0,J.wolves[1]+t*6)),a=i.map(()=>Q(0,0,1)),o=Q(),s=0;return{solid:[t],update:(t,r)=>{let c=e.me.pos.y-_v(e.me.pos.x,e.me.pos.z),l=Math.atan2(e.me.vel.x,e.me.vel.z),u=1e9;i.forEach((i,s)=>{let c=(s%5-2)*7,d=Math.floor(s/5)*9+3+Math.sin(e.time*.6+s)*3;o.set(e.me.pos.x+Math.cos(l)*c-Math.sin(l)*(d-12),0,e.me.pos.z-Math.sin(l)*c-Math.cos(l)*(d-12)),Math.hypot(o.x-J.wolves[0],o.z-J.wolves[1])>300&&o.set(J.wolves[0]+Math.cos(e.time*.12+s*.3)*(70+s*4),0,J.wolves[1]+Math.sin(e.time*.12+s*.3)*(70+s*4)),o.sub(i).setY(0);let f=o.length(),p=W(f*1.6,6,30);o.multiplyScalar(1/Math.max(f,.1)),a[s].lerp(o,K(3,t)).normalize(),i.addScaledVector(a[s],p*t),i.y=_v(i.x,i.z),u=Math.min(u,i.distanceTo(e.me.pos)),n.set(s,i,a[s]),Math.random()<t*9&&r<340&&e.puffs.one(i.x,i.y+.3,i.z,-a[s].x*3,2,-a[s].z*3,1.5,2,[.9,.95,1],!0,-2,.8,.3)}),n.done(),u<26&&c<26&&e.me.vel.length()>10&&(s+=t)>2.2&&e.journal.find(`wolves`,i[0]),Math.random()<t*.05&&r<300&&e.audio.play(`howl`,{pos:i[0],gain:.8,ref:30})}}}}),e.push({id:`bear`,at:a2(J.bear,4),see:380,r:34,hold:1.2,make:e=>{let t=a2(J.bear),n=t2(0),r=c1(`bear`,()=>{let e=new T0;e.k=2.4,e.c=[.72,.79,.9],e.egg([0,0,0],[10,6.5,13]).egg([2,1,9],[6,4.6,6]).egg([-5,1.4,-4],[6,6.6,7]);let t=[.075,.048,.034];e.egg([2.4,2.7,13.4],[3.5,3,3.2],{c:t,k:1.3}).cone([2.5,1.9,15.6],[2.6,1.55,17.7],1.75,1.25,{c:[.16,.105,.07],k:1}).egg([2.62,2.15,18.75],[.7,.46,.4],{c:py,k:.12});for(let n of[-1,1])e.egg([2.4+n*2.5,5.2,12.7],[1.05,1.05,.5],{c:t,k:.5}).egg([2.45+n*1.5,3.15,16.05],[.52,.12,.3],{c:py,k:.05});return e},.34,X({snow:!0,gloss:.05,wrap:.3,uniforms:{uBr:n},decl:`uniform float uBr;`,vert:`pos += nrm * uBr * .5 * smoothstep(12., -2., pos.z);`,frag:`n = normalize(n + (texture(uN3, op * .3).rgb - .5) * .4 * step(.3, alb.r));`}));r.position.copy(t),r.position.y-=1.4,r.rotation.y=1;let i=0,a=Q(2.6,2.1,19.4).applyAxisAngle(Q(0,1,0),1).add(r.position);return{solid:[r],update:(t,r)=>{let o=Math.sin(e.time*.57);n.value=o,o<-.2&&o<i&&Math.random()<t*20&&e.puffs.one(a.x,a.y,a.z,2.4,.5,1.4,3,2.6,[.9,.95,1],!0,.5,.6,.4),i>=0&&o<0&&r<60&&e.audio.play(`tiger`,{pos:a,gain:.4,rate:.6,ref:10}),i=o}}}});let o=a2(J.ginseng,1);e.push({id:`ginseng`,at:o,see:260,r:0,make:e=>{let t=c1(`ginseng`,()=>{let e=new T0;e.k=.07,e.c=[.62,.42,.2],e.egg([0,.62,0],[.2,.3,.18]).egg([0,1.05,0],[.19,.2,.18]);for(let t of[-1,1])e.chain([[t*.08,.4,0,.1],[t*.13,.18,0,.07],[t*.16,0,.05,.03]]).chain([[t*.16,.78,0,.07],[t*.36,.72,.06,.045],[t*.5,.82,.1,.012]]),e.ball([t*.07,1.08,.165],.026,{c:py,k:.005});e.chain([[0,1.2,0,.05],[.02,1.45,0,.025],[0,1.7,-.02,.02]],{c:[.1,.25,.06]});for(let t=0;t<5;t++){let n=t*1.257;e.egg([Math.cos(n)*.24,1.62,Math.sin(n)*.24],[.17,.02,.07],{c:[.12,.34,.08],k:.02},[-n,0,0])}for(let t=0;t<7;t++){let n=t*2.4;e.ball([Math.cos(n)*.07,1.78+t%3*.05,Math.sin(n)*.07],.05,{c:[.8,.03,.02],e:1.6,k:.004})}return e.cone([.1,1.21,.1],[.24,1.26,.14],.03,.05,{c:[.8,.02,.02],k:.01}),e},.035,X({wrap:.5})),n=new V;n.add(t),n.scale.setScalar(1.5);let r=e.lamps.add(o,[1.3,.16,.08],16,1.1,1,.3);e.lamps.drop(r);let i=0,a=1,s=0;return{solid:[n],lamps:[r],update:(t,c)=>{s+=t;let l=e.me.lampOn;if(i>0){if(i-=t,n.scale.setScalar(Math.max(.001,1.5*u_(.7,0,i))),i<.7&&i+t>=.7){let t=Math.random()*6.28,n=22+Math.random()*26,r=W(e.me.pos.x+Math.cos(t)*n,J.ginseng[0]-90,J.ginseng[0]+90),i=W(e.me.pos.z+Math.sin(t)*n,J.ginseng[1]-90,J.ginseng[1]+90);o.set(r,_v(r,i),i),e.audio.play(`giggle`,{pos:o,ref:12,gain:.8})}}else l&&c<17?(i=2.4,e.puffs.burst(o,16,3,1,1,[.9,.95,1],!0,-3),e.audio.play(`giggle`,{pos:o,ref:12,gain:.6}),e.save.flag(`ginhint`)||(e.save.d.flags.ginhint=1,e.ui.say(`它怕光。`))):(a+=Math.sin(s*.7)*t,o.x+=Math.sin(a)*1.7*t,o.z+=Math.cos(a)*1.7*t,o.y=_v(o.x,o.z),n.rotation.y=a,n.rotation.z=Math.sin(s*9)*.16,!l&&c<11&&e.journal.find(`ginseng`,o),!l&&c<20&&(n.rotation.y=s*4));n.position.set(o.x,o.y+Math.abs(Math.sin(s*9))*.28-(i>.7?3:0),o.z),r.p.set(o.x,o.y+2.6,o.z),r.k=i>.7?0:1,r.p=r.p===o?o.clone():r.p}}}}),e.push({id:`fishing`,at:Q(J.tarn[0],64,J.tarn[1]),see:420,r:44,make:e=>{let t=J.tarn[0],n=J.tarn[1],r=new Z;r.lathe(t,62,n,[[1.5,.02],[1.3,.16],[1.05,.1],[0,-.05]],16,[.5,.6,.68]),r.box(t+2.9,62.62,n+.4,.9,.1,.9,sy);for(let e of[-1,1])for(let i of[-1,1])r.box(t+2.9+e*.38,62.3,n+.4+i*.38,.09,.62,.09,sy);r.box(t+3.35,63.15,n+.4,.08,1.1,.9,sy),r.tube([[t+2.4,62.7,n,.04],[t+1.2,63.7,n,.03],[t+.1,63.55,n,.016]],5,sy),r.tube([[t+.1,63.55,n,.01],[t,62,n,.01]],3,[.7,.7,.7]),r.tube([[t+2.3,62,n+2,.05],[t+2.3,63.9,n+2,.04],[t+2,63.95,n+2,.03]],5,sy),r.lathe(t+2,63.4,n+2,[[.14,0],[.18,.06],[.18,.34],[.05,.48]],8,[1.8,.8,.22],0,1.4);let i=e.lamps.add(Q(t+2,63.7,n+2),[1.7,.75,.22],42,2.2,1,.2);e.lamps.drop(i);let a=0;return{solid:[new H(r.geo(),n2())],lamps:[i],update:(r,i)=>{(a-=r)<0&&i<60&&(a=7+Math.random()*8,e.audio.play(`crack`,{pos:Q(t,62,n),gain:.5,ref:14}),e.audio.play(`dragon`,{pos:Q(t,56,n),gain:.35,rate:1.4,ref:16}))}}}}),e.push({id:`altar`,at:Q(J.altar[0],676,J.altar[1]),see:700,r:58,make:e=>{let[t,n]=J.altar,r=Sv(t,n,740),i=new Z,a=[.4,.42,.46];for(let e=0;e<3;e++)i.lathe(t,r-1+e*1.5,n,[[19-e*5,0],[19-e*5,1.5],[0,1.5]],48,a,0);for(let e=0;e<24;e++){let o=e/24*6.28;i.box(t+Math.cos(o)*18,r+1.3,n+Math.sin(o)*18,.5,2.4,.5,a)}for(let e=0;e<34;e++){let o=e*1.05,s=1-e/44;i.box(t,r+4+o,n-9-e*1.55,5*s,.45,1.5,a)}let o=[];for(let e=0;e<28;e++){let i=e/28*6.28;o.push([t+Math.cos(i)*8,r+4,n+Math.sin(i)*8])}o.push([t,r+41,n-62]);let s=t2(.4);return{solid:[new H(i.geo(),my())],glow:[gy(o,e=>e===28?5:.7,[.3,.8,.95],{k:s})],update:(t,n)=>{s.value=.35+.9*e2(n,20,120),e.me.pos.y>r+60&&(Y.uAurora.value=Math.min(1.1,Y.uAurora.value+.004))}}}});let s=Q(0,480,640),c=Q();e.push({id:`geese`,at:s,see:900,r:0,make:e=>{let t=new Ty(Cy([.26,.23,.2],[.1,.09,.08],{neck:.55,tail:.1}),X({instanced:!0,double:!0,vert:wy,wrap:.4}),9,1.9,6.5,.7),n=Q(),r=Q(),i=e.time*.03,a=0,o=0;return{solid:[t.mesh],update:(l,u)=>{i+=l*(.0245-a*.003);let d=(e,t)=>t.set(Math.cos(e)*640,452+42*Math.sin(e*3),Math.sin(e)*640);d(i,s),d(i+.01,n).sub(s).normalize();let f=0;for(let i=0;i<10;i++){let a=Math.ceil(i/2),o=i%2?1:-1;r.copy(s).addScaledVector(n,-a*5.4),r.x+=n.z*a*o*5,r.z-=n.x*a*o*5,r.y+=Math.sin(e.time+i)*.5,i===4?c.copy(r):t.set(f++,r,n)}t.done(),c.distanceTo(e.me.pos)<6.5?(a+=l,e.me.vel.lerp(r.copy(n).multiplyScalar(16.5),K(1.4,l)),a>1.4&&e.journal.find(`geese`,s)):a=0,(o-=l)<0&&u<420&&(o=.8+Math.random()*2.6,e.audio.play(`honk`,{pos:s,ref:34,gain:.8,rate:.9+Math.random()*.2}))}}}});let l=Q(230,178,0);return e.push({id:`dragon`,at:l,see:760,r:90,hold:.8,make:e=>{let t=new by(s1(`scale`,()=>{let e=new T0;e.k=.2,e.c=[.02,.026,.032],e.egg([0,0,0],[1,.94,.86]).cone([0,.8,.1],[0,1.6,-.5],.24,.03,{c:[.05,.06,.07]});for(let t of[-1,1])e.egg([t*.78,.2,0],[.32,.5,.6]);return e.egg([0,-.7,0],[.6,.35,.7],{c:[.1,.1,.09]}),e},.09),X({instanced:!0,gloss:.75,frag:`{ vec2 q = vec2(atan(op.x, op.y) * 3.2, op.z * 3.6); q.x += .5 * mod(floor(q.y), 2.); vec2 f = fract(q) - .5; float d = length(f * vec2(1., .8)); alb *= .5 + 1.4 * smoothstep(.5, .2, d); n = normalize(n + vec3(f.x, 0., f.y) * .5); }`}),74,4.1,(e,t,n)=>{let r=e/236;t.set(Math.cos(r)*(236+22*Math.sin(r*5)),169+22*Math.sin(e/31)*(.75+.25*Math.sin(r*2)),Math.sin(r)*(236+22*Math.sin(r*5))),n.set(0,1,0)},e=>4.7*Math.min(1,.72+e*6)*(e>.55?1-(e-.55)*1.15:1)),n=c1(`drakehead`,()=>{let e=new T0;e.k=.3,e.c=[.024,.03,.036],e.egg([0,.1,.3],[.85,.75,1.1]).cone([0,0,1.1],[0,-.1,2.4],.6,.42).egg([0,.06,2.6],[.42,.25,.3],{k:.1}).cone([0,-.5,.8],[0,-.55,2.2],.34,.26,{k:.1});for(let t of[-1,1]){e.chain([[t*.4,.6,.1,.16],[t*.75,1.3,-.8,.11],[t*.8,2,-1.7,.03]],{c:cy,k:.05}).cone([t*.62,1.05,-.45],[t*1.2,1.4,-.6],.08,.02,{c:cy,k:.03}).ball([t*.5,.42,1],.17,{c:[1.2,.85,.2],e:2,k:.01}).chain([[t*.35,.05,2.6,.06],[t*1.3,.3,2.4,.04],[t*2.2,.1,1.2,.012]],{k:.03});for(let n=0;n<5;n++)e.cone([t*.7,.3-n*.2,-.2],[t*(1.4+.1*n),.6-n*.3,-1.6],.18,.02,{c:[.06,.07,.08],k:.08})}return e},.075,X({gloss:.7}));t.head.add(n);let r=e.time*11+200,i=6,a=Q();return{solid:[t.mesh,t.head],update:(n,o)=>{r+=n*13,t.lay(r),t.path(r-60,a,Q()),l.copy(t.head.position),a.distanceTo(e.me.pos)<l.distanceTo(e.me.pos)&&l.copy(a),(i-=n)<0&&o<260&&(i=16+Math.random()*14,e.audio.play(`dragon`,{pos:t.head.position,gain:.85,ref:60}))}}}}),e.push({id:`grotto`,at:Q(J.grotto[0],60,J.grotto[1]),see:190,r:13,under:`both`,hold:1,make:e=>{let t=new Z,n=S1(),[r,i]=J.grotto;return t.sheet((e,t)=>{let n=G(-2.3,2.3,e)-Math.PI/2+3.14159;return[r+Math.cos(n)*8.2,54.4+t*8.6,i+Math.sin(n)*11.5]},40,6,[.3,.24,.17],{both:!0,uv:(e,t)=>[1-e,t]}),{solid:[new H(t.geo(),X({double:!0,sky:0,gloss:.08,uniforms:{tA:t2(n.first),tB:t2(n.second)},decl:`uniform sampler2D tA, tB;`,frag:`{ vec2 q = vJ.yz; vec4 a = texture(tA, q), b = texture(tB, q); vec3 st = vec3(.09, .075, .06) * (.6 + .8 * texture(uN3, op * .4).r); float edge = texture(uN3, op * .22).g; a.a *= smoothstep(.02, .07, min(min(q.x, 1. - q.x), min(q.y, 1. - q.y) * .4) + (edge - .5) * .05); vec3 one = mix(st, a.rgb * .62, a.a * .9); float g = smoothstep(.1, .8, uGhost * lampFall(dot(uLampPos - p, uLampPos - p), 40.) * 2.4); alb = mix(one, b.rgb * .5, g * a.a); glow += b.rgb * b.rgb * g * a.a * .9; }`}))],update:(t,n)=>{n<14&&e.me.horn>.7&&e.journal.has(`grotto`)&&e.journal.find(`under`,Q(r,60,i))}}}}),e.push({id:`owl`,at:Q(0,-9999,0),see:0,r:0,make:()=>({})}),e}function s2(){let e=new T0;return vy(e,{L:2.1,H:1.5,body:.42,neck:[0,.95,.5],head:.2,snout:.42,leg:.085,c:[.06,.045,.04],tail:.85,ear:.14}),e}var c2=()=>{let e=Math.atan2(210,980),t=3.7,n=J.army;return iy(n[0]+t*Math.cos(e)+68*Math.sin(e),n[1]-t*Math.sin(e)+68*Math.cos(e))},l2=e=>({value:e}),u2=Object.fromEntries(r0.map(e=>[e.id,e])),d2=[{id:`south`,name:`南`,p:Q(0,216,214)},{id:`east`,name:`东`,p:Q(183,240,30)},{id:`west`,name:`西`,p:Q(-183,240,30)},{id:`north`,name:`北`,p:Q(17,264,-181)}].map(e=>({...e,fire:e.p.clone().add(Q(0,7.6,0))})),f2=()=>s1(`plate`,()=>{let e=new T0;e.k=.14,e.c=[.055,.018,.012],e.egg([0,.05,0],[1,.42,.62]).egg([0,.24,-.1],[.82,.32,.56],{c:[.085,.022,.012]}).egg([0,-.2,0],[.7,.24,.5],{c:[.3,.2,.1]});for(let t of[-1,1])e.chain([[t*.85,-.05,0,.13],[t*1.5,.3,.08,.1],[t*2.05,-.15,0,.065],[t*2.3,-.75,-.12,.012]],{c:[.42,.2,.05],k:.06},e=>[e,t,0,0]);return e},.062),p2=(e,t)=>X({instanced:!0,sky:e,snow:t,gloss:.85,vert:`{ float w = aJ.x, ph = uTime * 7. - iA.x * .85 + (aJ.y > 0. ? 1.6 : 0.); pos.z += sin(ph) * w * .55; pos.y += max(cos(ph), 0.) * w * .4; }`,frag:`alb *= .6 + .8 * texture(uN3, op * .8 + vI.z).r;`}),m2=(e=X({gloss:.85}))=>c1(`centihead`,()=>{let e=new T0;e.k=.16,e.c=[.1,.02,.012],e.egg([0,.1,.4],[.95,.5,.85]).egg([0,-.12,.7],[.6,.3,.6],{c:[.3,.16,.06]});for(let t of[-1,1]){e.chain([[t*.7,-.1,.8,.22],[t*.95,-.2,1.5,.15],[t*.5,-.25,2.1,.08],[t*.16,-.25,2.25,.02]],{c:[.03,.01,.01],k:.07}),e.chain([[t*.35,.4,1,.07],[t*.9,1.1,2.2,.05],[t*1.8,1,3.4,.03],[t*2.6,.3,4,.012]],{c:[.2,.05,.02],k:.03});for(let n=0;n<4;n++)e.ball([t*(.45+n*.1),.42-n*.07,.95-n*.14],.08,{c:[1.4,.12,.04],e:2.2,k:.01})}return e},.065,e);function h2(){let e=[];e.push({id:`face`,at:Q(o0.x-30,34,o0.z-46),see:330,r:88,under:!0,hold:1,make:e=>{let t=l2(0),n=new V;n.position.set(s0[0],s0[1]-8,s0[2]),n.rotation.y=Math.atan2(o0.x-s0[0],o0.z-s0[2]);let r=X({sky:0,wrap:.75,gloss:.8,uniforms:{uEye:t},decl:`uniform float uEye;`,vert:`pos += nrm * uBreath * .7;`,frag:`{ vec3 q = texture(uN3, op * .028).rgb, q2 = texture(uN3, op * .13).rgb; n = normalize(n + (q2.rgb - .5) * .28); alb = mix(vec3(.2, .4, .46), vec3(.5, .62, .64), q.r); float ve = smoothstep(.035, 0., abs(q.g - .5)); float in_ = pow(max(dot(n, v), 0.), 1.4);
      glow = vec3(.02, .1, .13) * (.35 + in_) * (.6 + .5 * q.r) + (vec3(1.1, .2, .1) * in_ * (.15 + .55 * uBreath) + ve * vec3(.6, .06, .05) * (.35 + uBreath)) * smoothstep(-26., 6., -op.y) * .5; glow += ve * vec3(.35, .06, .08) * (.1 + uBreath * .5);
      vec3 e = vec3(abs(op.x) - 8.6, op.y - 14.2, 0.); float cur = e.y + e.x * e.x * .045 + .3; float slit = smoothstep(.35, .12, abs(cur)) * step(abs(e.x), 5.2) * step(6., op.z); float open = smoothstep(uEye * 2.7, uEye * 2.7 - .6, abs(e.y - .2) + e.x * e.x * .09) * step(.03, uEye) * step(6., op.z); alb *= 1. - .8 * slit * (1. - uEye); glow *= 1. - .6 * slit; float iris = length(e.xy - vec2(0., .2)); glow = mix(glow, mix(vec3(.9, 2.2, 2.4), vec3(.0), smoothstep(1.35, 1.0, iris)) * smoothstep(3.4, 1.2, iris), open); }`});n.add(c1(`face`,()=>{let e=new T0;e.k=6,e.c=[.4,.6,.65],e.egg([0,21,-5],[21,21.5,20.5]).egg([0,9,2],[17,15,14.5]);for(let t of[-1,1])e.egg([t*9.6,5.4,9.6],[7.4,7,6.4],{k:5}),e.egg([t*8.6,14.2,11.4],[5.6,3.6,3.9],{k:2.4}),e.egg([t*8.8,19.6,12.4],[6.4,1.8,3],{k:4}),e.egg([t*20.4,11,-5],[3,6.4,4.6],{k:2}).egg([t*22.2,11,-4],[1.6,3.8,2.6],{cut:!0,k:1.4});e.egg([0,9.2,16.8],[3.1,2.6,3],{k:2.4}).egg([0,13,14.4],[2,5,2.6],{k:3});for(let t of[-1,1])e.egg([t*2.4,8.7,16.5],[1.5,1.3,1.5],{k:1});e.egg([0,3.7,15.6],[4,1.2,2.4],{k:1}).egg([0,1.7,15.2],[3.1,1.35,2.3],{k:.9}).egg([0,2.75,18.4],[3.6,.32,1.7],{cut:!0,k:.6}),e.egg([0,-3.4,11.6],[5.4,4,4.4],{k:4}),e.chain([[0,-6,-10,15],[4,-24,-18,20],[8,-40,-8,17]],{k:9}),e.chain([[17,-14,-4,7],[21,-20,13,6],[9,-11.5,20,4.8]],{k:4});for(let t=0;t<4;t++)e.chain([[7.6-t*.4,-9.4-t*2.2,22,1.5],[3.4,-8.8-t*2.1,23.6,1.35],[1.2,-9.4-t*2,21.4,1.2]],{k:.9});return e.chain([[-10,-34,-4,10],[-11,-22,17,8.5],[-8,-40,20,6]],{k:4}),e},.95,r));let i=0,a=0;return{solid:[n],heard:()=>{i=6,e.audio.play(`crack`,{pos:n.position,ref:40})},update:(r,o)=>{i-=r,t.value+=(+(i>0&&i<5.2)-t.value)*K(1.6,r);let s=e.time*.42%1;s<a&&o<260&&e.audio.play(`heart`,{pos:n.position,gain:1,ref:50,rate:.62}),a=s}}}});let t=[Q(o0.x+84,6,o0.z-34),Q(-520,-34,160),Q(-468,-96,96),Q(-436,-170,20),Q(-392,-224,-20)];return e.push({id:`sleepers`,at:Q(-505,-52,142),see:260,r:46,under:!0,make:e=>{let n=Ey(8),r=new V,i=[[`s1`,()=>_y(new T0,{c:[.04,.05,.1],hat:`cap`,hatC:[.3,.04,.03],robe:.17,skin:[.4,.42,.42]})],[`s2`,()=>_y(new T0,{c:[.2,.13,.08],hat:`fur`,hatC:[.16,.1,.06],legs:!0,robe:.13,skin:[.4,.42,.42],armR:[.2,.5,.1]})],[`s3`,()=>_y(new T0,{c:[.12,.15,.09],hat:`fur`,hatC:[.2,.16,.1],legs:!0,robe:.1,pack:!0,skin:[.4,.42,.42]})],[`s4`,()=>_y(new T0,{c:[.1,.09,.09],armour:[.12,.11,.1],hat:`helm`,robe:.17,skin:[.38,.42,.42]})],[`s5`,()=>_y(new T0,{c:[.3,.05,.05],robe:.19,hat:`none`,skin:[.42,.44,.44],armL:[.05,.6,.14],armR:[.05,.6,.14]})]],a=i.map(()=>X({instanced:!0,sky:0,gloss:.75,wrap:.5,frag:`{ vec3 q = texture(uN3, op * 2.3 + vI.x * 9.).rgb; alb = mix(alb, vec3(.3, .5, .56), .18 + .5 * smoothstep(.5, .7, q.r)); glow += vec3(.004, .03, .038) * (.6 + q.g); float e = smoothstep(.013, .006, length(vec2(abs(op.x) - .025, op.y - .925))) * step(.05, op.z); glow += e * vec3(.4, 2., 1.8) * smoothstep(30., 12., distance(uCam, p)); }`})),o=i.map(()=>[]),s=[],c=Q(),l=Q();for(let e=0;e<64;e++){let r=e/64*3.98,i=Math.floor(r),a=t[i],u=t[i+1];l.lerpVectors(a,u,r-i),c.subVectors(u,a).normalize();let d=e%2?1:-1,f=-c.z*d,p=c.x*d,m=3;for(;m<26&&bv(l.x+f*m,l.y,l.z+p*m)>1.2;m+=.8);let h=l.x+f*(m-.6),g=l.z+p*(m-.6),_=Sv(h-f*1.6,g-p*1.6,l.y+2);if(l.y-_>26)continue;let v=2.9+n()*.5;o[n()*5|0].push({x:h,y:_-.1,z:g,ry:Math.atan2(c.x,c.z)+(n()-.5)*.3,s:v}),s.push({x:h+f*.8,y:_,z:g+p*.8,ry:Math.atan2(f,p),s:v*1.12})}i.forEach(([e,t],n)=>{o[n].length&&r.add(Sy(s1(e,t,.021),a[n],o[n]))});let u=new Z;u.sheet((e,t)=>{let n=(e-.5)*3.4;return[Math.sin(n)*.42,t*1.12,-Math.cos(n)*.2]},12,6,[.2,.42,.5],{both:!0}),r.add(Sy(u.geo(),X({instanced:!0,double:!0,sky:0,gloss:.9,frag:`{ vec3 q = texture(uN3, op * 1.3 + vI.x).rgb; n = normalize(n + (q - .5)); alb *= .4 + q.r; glow += vec3(.004, .03, .04) * q.g; }`}),s));let d=[1,2,3].map(n=>{let r=e.lamps.add(t[n].clone().add(Q(0,5,0)),[.1,.62,.74],58,0,.8,.05);return e.lamps.drop(r),r});return{solid:[r],lamps:d,update:(n,r)=>{r<60&&Math.random()<n*.16&&e.audio.play(`whisper`,{pos:t[Math.random()*4|0],gain:.8,ref:16})}}}}),e.push({id:`ship`,at:Q(o0.x+26,o0.y+44,o0.z+42),see:300,r:60,under:!0,make:()=>{let e=new Z,t=(e,t)=>{let n=G(-24,26,t),r=7.4*Math.sin(Math.PI*W(t*.93+.05))**.55,i=(e-.5)*3;return[Math.sin(i)*r,-Math.cos(i)*7.4*(.75+.25*Math.sin(Math.PI*t))+7*(2*t-1)**2+(t>.9?(t-.9)*30:0),n]};e.sheet(t,18,26,sy,{both:!0}),e.sheet((e,n)=>{let r=t(e,n);return[r[0]*.96,r[1]+.3,r[2]]},18,26,sy,{flip:!0});for(let n=0;n<11;n++){let r=[];for(let e=0;e<=10;e++){let i=t(e/10,.08+n*.083);r.push([i[0]*1.01,i[1],i[2],.24])}e.tube(r,5,[.05,.035,.03])}for(let[t,n]of[[-6,24],[10,19]])e.tube([[0,-5,t,.55],[0,n,t-1,.26]],7,sy),e.tube([[-7,n*.72,t,.16],[7,n*.76,t,.16]],5,sy),e.sheet((e,r)=>[(e-.5)*13,n*.74-r*n*.5*(.7+.3*Math.sin(e*9)),t+Math.sin(e*3.1)*2.2*r],14,6,[.2,.17,.13],{both:!0}),e.sheet((e,r)=>[(e-.5)*13,n*.74-r*n*.5*(.7+.3*Math.sin(e*9)),t+.03+Math.sin(e*3.1)*2.2*r],14,6,[.2,.17,.13],{flip:!0});let n=new H(e.geo(),X({double:!0,sky:0,gloss:.6,frag:`{ vec3 q = texture(uN3, op * .13).rgb; alb = mix(alb * (.5 + texture(uN3, op * vec3(.5, 1.6, .2)).r), vec3(.24, .45, .52), smoothstep(.45, .7, q.r) * .75); glow += vec3(.004, .03, .042) * (.4 + q.g); }`}));return n.position.set(o0.x+26,o0.y+40,o0.z+42),n.rotation.set(-.5,2.2,.35,`YXZ`),n.scale.setScalar(1.35),{solid:[n]}}}),e.push({id:`mammoth`,at:Q(o0.x+74,-2,o0.z+62),see:240,r:48,under:!0,make:e=>{let t=Sv(o0.x+78,o0.z+66,10),n=c1(`mammoth`,()=>{let e=new T0;e.k=.5;let t=[.14,.075,.04];vy(e,{L:5.4,H:4.1,body:1.7,neck:[0,1.3,.8],head:1.15,snout:.5,leg:.52,c:t,tail:1.3,ear:.2}),e.egg([0,6.6,2.5],[.8,.75,.9],{c:t}).egg([0,5.6,.6],[1.2,.9,1.4],{c:t}),e.chain([[0,4.7,4.5,.5],[0,3.2,5.2,.36],[0,1.7,5.1,.26],[.1,.9,5.7,.17]],{c:t,k:.3});for(let n of[-1,1])e.chain([[n*.6,4.4,4.2,.27],[n*1.3,3.1,5.6,.24],[n*1.7,2.6,7.2,.19],[n*1.2,3.4,8.4,.12],[n*.6,4.3,8.6,.03]],{c:cy,k:.08}),e.egg([n*1.25,5.1,2.5],[.22,.75,.6],{c:t,k:.1});return e.ball([.1,4,4.55],.16,{c:[.9,.6,.05],k:.02}),e},.17,X({sky:0,gloss:.5,wrap:.4,frag:`{ float h = texture(uN3, op * vec3(1.4, .16, 1.4)).g; alb *= .45 + 1.1 * h; vec3 q = texture(uN3, op * .16).rgb; alb = mix(alb, vec3(.26, .47, .54), smoothstep(.52, .7, q.r) * .7); glow += vec3(.004, .028, .038) * q.g; }`}));return n.position.set(o0.x+80,t-.4,o0.z+68),n.rotation.y=-2.5,n.scale.setScalar(2.6),{solid:[n]}}}),e.push({id:`silk`,at:Q(o0.x+8,10,o0.z+86),see:240,r:44,under:!0,make:e=>{let t=Ey(14),n=new Z,r=[],i=Q(o0.x+8,8,o0.z+88);for(let e=0;e<90;e++){let a=i.x+(t()-.5)*64,o=i.z+(t()-.5)*22,s=i.y+26+t()*16,c=14+t()*26;n.tube([[a,s,o,.03],[a+.6*Math.sin(e),s-c*.6,o,.022],[a,s-c,o,.03]],3,[.25,.75,.8],{e:.55}),e%2&&r.push([a,s-c,o])}n.sheet((e,t)=>[i.x-24+e*48,i.y+16-t*21-3.5*Math.sin(e*3.14),i.z+3*Math.sin(e*9+t*2)],50,16,(e,t)=>e>.86&&t>.72?[0,0,0]:[.5,.75,.78],{j:(e,t)=>[e,t,0,0]});let a=Sy(s1(`worm`,()=>{let e=new T0;e.k=.07;for(let t=0;t<7;t++)e.ball([0,0,t*.2-.6],.17-Math.abs(t-3)*.012,{c:[.75,.85,.8]});return e},.045),X({instanced:!0,sky:0,wrap:.9,frag:`glow = vec3(.12, .5, .5) * (.6 + .4 * sin(uTime * 2. + vI.x * 40.));`}),r.map(([e,n,r])=>({x:e,y:n,z:r,rx:1.57,ry:t()*6,s:1.3+t()}))),o=e.lamps.add(i.clone().add(Q(0,5,-6)),[.16,.7,.72],48,0,.8,.05);return e.lamps.drop(o),{solid:[new H(n.geo(),X({sky:0,double:!0,wrap:.9,gloss:.7,vert:`if (aJ.x > 0.) pos.z += sin(uTime * .7 + aJ.x * 9. + aJ.y * 4.) * aJ.y * 1.4;`,frag:`if (alb.r < .02) discard; if (vJ.x > 0.) { float w = texture(uN3, vec3(vJ.x * 5., vJ.y * 2., 0.)).r; float pat = smoothstep(.04, .0, abs(fract(length(fract(vJ.xy * vec2(9., 4.)) - .5) * 5.) - .5) - .1); glow = vec3(.03, .12, .13) * (.5 + w) + pat * vec3(.05, .2, .2); }`})),a],glow:[gy(r,.8,[.15,.65,.7])],lamps:[o]}}}),e}var g2=`{ vec2 q = vJ.yz; float r = length(q); vec3 d = reflect(-v, n), nz = texture(uN3, vec3(q * .16, uTime * .02)).rgb; float ring = smoothstep(.02, 0., abs(r - 7.3)) + smoothstep(.03, 0., abs(r - 7.9)); if (r < 7.2) { alb = vec3(.02, .03, .03); glow = skyCol(normalize(d + (nz - .5) * .14)) * 1.3 + vec3(.012, .03, .032) * nz.g;
  vec2 b = (q - uB.xy) / uB.z; float ca = cos(uB.w), sa = sin(uB.w); b = mat2(ca, sa, -sa, ca) * b; float f = sin(uTime * 7.) * .35; float body = length(b * vec2(3.2, 1.25)) - .3; float w = abs(b.y - abs(b.x) * f - .05 * abs(b.x) * (1. - abs(b.x))) - .2 * (1. - smoothstep(0., 1.25, abs(b.x))); w = max(w, abs(b.x) - 1.25); float s = min(body, w); glow = mix(glow, vec3(.0), smoothstep(.05, -.02, s) * uK); float ey = smoothstep(.05, .02, length(vec2(abs(b.x) - .035, b.y - .14))); glow += ey * uK * vec3(1.6, .1, .05); } else { alb = mix(alb, vec3(.5, .3, .1), ring); } }`;function _2(){let e=[];e.push({id:`guards`,at:Q(0,246,340),see:900,r:96,hold:1,make:e=>{let t=l2(.2),n=new V,r=[],i=[];for(let a of[-1,1]){let o=a*47,s=Math.min(Sv(o,344,420),236)-6,c=c1(`guard`+a,()=>{let e=_y(new T0,{c:ay,armour:[.16,.165,.17],hat:`crown`,hatC:ay,robe:.19,armL:a>0?[.08,.66,.17]:[.2,.92,.12],armR:a>0?[.2,.92,.12]:[.08,.66,.17]});a*.2*(a>0?1:-1)*a;let t=a>0?.23:-.23;e.cone([t,.02,.15],[t,1.16,.12],.014,.014,{c:ay,k:.01}),e.egg([t+.02,1.2,.12],[.06,.13,.016],{c:ay,k:.01}),e.egg([0,.86,.075],[.05,.07,.03],{c:ay,k:.03});for(let t of[-1,1])e.egg([t*.025,.928,.072],[.018,.012,.014],{k:.008,c:ay}).egg([t*.12,.74,.1],[.055,.06,.035],{c:ay,k:.02});return e.egg([0,.6,.08],[.1,.1,.05],{c:ay,k:.03}),e.egg([0,0,.01],[.27,.06,.25],{c:ay,k:.01}),e},.0135,my({uniforms:{uE:t},decl:`uniform float uE;`,frag:`{ { vec2 q = vec2(atan(op.x, op.z) * 9., op.y * 30.); q.x += .5 * mod(floor(q.y), 2.); vec2 f = abs(fract(q) - .5); float in_ = step(op.y, .8) * step(.12, op.y); alb *= mix(1., (1. - .55 * smoothstep(.36, .48, max(f.x * .9, f.y))) * (.85 + .3 * fract(sin(dot(floor(q), vec2(12.9, 78.2))) * 43758.)), in_); alb = mix(alb, vec3(.1, .13, .1), smoothstep(.5, .75, texture(uN3, op * 2.3).r) * .5); } float k = smoothstep(.013, .008, length(vec2(op.x - ${(a*.025).toFixed(3)}, op.y - .928))) * step(.07, op.z); glow += k * uE * ${a<0?`vec3(2.4, 1., .22)`:`vec3(0.)`}; }`}),{blend:.012});c.position.set(o,s,344),c.rotation.y=-a*.35,c.scale.setScalar(74),n.add(c),r.push(e.lamps.add(Q(o*.62,s+34,366),[1.5,.62,.17],95,0,.7,.2)),i.push([o*.62,s+34,366])}r.forEach(t=>e.lamps.drop(t));let a=[-1,1].map(e=>({c:Q(e*47,270,344),r:46,d:(t,n,r)=>Math.max(Math.hypot(t-e*47,r-344)-13,n-312)}));return{solid:[n],lamps:r,walls:a,heard:t=>{t<160&&e.audio.play(`gong`,{pos:Q(0,270,344),ref:60,gain:.9})},update:(e,n)=>{t.value+=((n<190?1:.25)-t.value)*K(1,e)}}}}),e.push({id:`hall`,at:Q(0,262,40),see:500,r:150,hold:1.2,make:()=>({})}),e.push({id:`shadows`,at:Q(0,242,20),see:200,r:46,hold:3,make:e=>({update:(t,n)=>{n<70&&Math.random()<t*.1&&e.audio.play(`whisper`,{pos:Q(30,240,20),gain:.5})}})}),e.push({id:`cranes`,at:Q(0,232,62),see:330,r:0,make:e=>{let t=Array.from({length:12},(e,t)=>Q((t%2?1:-1)*13.5,229.4,48+Math.floor(t/2)*5.2)),n=new Ty(Cy(oy,oy,{neck:.75,legs:.5,tail:.14,span:1.25}),hy({instanced:!0,sky:1,double:!0,vert:wy,frag:`glow += alb * vI.w * 1.2;`}),12,2.5,5,.7),r=new Z;for(let e of t)r.lathe(e.x,226,e.z,[[1,0],[1,.5],[.7,.7],[.62,1.9],[.85,2.2],[0,2.2]],10,oy);let i=0,a=0,o=Q(),s=Q(),c=Q();return{solid:[n.mesh,new H(r.geo(),hy({sky:1,snow:!0}))],update:(r,l)=>{!i&&l<24&&e.me.lampOn&&(i=1,a=0,e.audio.play(`clink`,{gain:1}),e.audio.play(`gong`,{pos:Q(0,232,62),gain:.5,ref:30,rate:1.6}),e.after(1.8,()=>e.journal.find(`cranes`,Q(0,232,62)))),i&&(a+=r);let u=a>70;a>78&&(i=0,a=0);let d=n.mesh.geometry.getAttribute(`iA`);for(let e=0;e<12;e++){let r=t[e],l=i?W((a-e*.22)/4)*(u?W(1-(a-70)/7):1):0,f=a*.34+e*.52,p=l*l*(3-2*l);c.set(Math.cos(f)*(62+e%3*7),262+14*Math.sin(f*1.3+e),Math.sin(f)*(56+e%3*7)),o.lerpVectors(r,c,p),s.set(-Math.sin(f),.1,Math.cos(f)).multiplyScalar(p).add(c.set(e%2?-1:1,.55,.2).multiplyScalar(1-p)),n.set(e,o,s,0,1),d&&(d.setZ(e,p>.02?.75:0),d.setY(e,5),d.setW(e,p))}d&&(d.needsUpdate=!0),n.done()}}}});let t=Q(0,276,-176);e.push({id:`sphere`,at:t,see:420,r:40,make:e=>{let n=(e,t,n=60)=>{let r=new Z;r.sheet((n,r)=>{let i=n*6.2832,a=r*6.2832;return[Math.cos(i)*(e+Math.cos(a)*t*.4),Math.sin(a)*t,Math.sin(i)*(e+Math.cos(a)*t*.4)]},n,6,oy,{flip:!0});for(let n=0;n<36;n++){let i=n/36*6.28;r.box(Math.cos(i)*e,t*1.05,Math.sin(i)*e,.12,.16,.12,fy)}return new H(r.geo(),hy({sky:1}))},r=new V,i=[n(8,.62),n(7,.5),n(6.1,.42),n(5.2,.36)];i[0].rotation.x=1.5708,r.position.copy(t),r.add(...i);let a=new Z;a.lathe(0,0,0,[[0,-1.2],[.8,-.8],[1.15,0],[.8,.8],[0,1.2]],18,fy,0,.4);for(let e of[.78,2.36,3.93,5.5])a.tube([[Math.cos(e)*7,-12,Math.sin(e)*7,.7],[Math.cos(e)*8.6,-7,Math.sin(e)*8.6,.5],[Math.cos(e)*7.4,-3.4,Math.sin(e)*7.4,.42],[Math.cos(e)*8.6,-.4,Math.sin(e)*8.6,.26]],8,oy);r.add(new H(a.geo(),hy({sky:1})));let o=[],s=Ey(77);for(let e=0;e<90;e++){let e=s()*6.28,t=s()*2-1,n=Math.sqrt(1-t*t)*4.2;o.push([Math.cos(e)*n,t*4.2,Math.sin(e)*n])}let c=gy(o,.36,[.7,.85,1.1]);c.position.copy(t);let l=.2,u=0;return{solid:[r],glow:[c],heard:n=>{n<90&&(l=5,e.audio.play(`chain`,{pos:t,ref:20,rate:.6}))},update:e=>{l+=(.2-l)*K(.5,e),u+=e*l,i[1].rotation.set(.41,u,0),i[2].rotation.set(1.2,0,u*.7),i[3].rotation.set(u*.9,.5,.4),c.rotation.set(.41,u*.6,0)}}}});let n=(e,t,n)=>{for(let r of[-1,1]){e.tube([[r*t,0,0,.75],[r*t,n,0,.62]],10,dy),e.box(r*t,.5,0,2.2,1,2.2,ay);for(let i of[-1,1])e.tube([[r*t,n*.35,0,.3],[r*t,.3,i*3.2,.36]],6,dy)}e.box(0,n+.2,0,t*2+4,1,1.2,dy),e.box(0,n+1.6,0,t*2+5.4,.7,1.5,dy),e.sheet((e,r)=>[(e-.5)*(t*2+8.4)*(1-.2*r),n+2.2+r*2+1.1*Math.abs(e-.5)**3*8,2.4*(1-r)],14,3,[.2,.11,.03]),e.sheet((e,r)=>[(e-.5)*(t*2+8.4)*(1-.2*r),n+2.2+r*2+1.1*Math.abs(e-.5)**3*8,-2.4*(1-r)],14,3,[.2,.11,.03],{flip:!0})},r=Q(u2.bell.x-13,222,u2.bell.z+14),i=Q(u2.drum.x+13,222,u2.drum.z+14);e.push({id:`bell`,at:r.clone().add(Q(0,7,0)),see:380,r:0,make:e=>{let t=new Z;n(t,5.4,12.6);let i=new Z;i.lathe(0,0,0,[[3.5,-9.4],[3.25,-9],[2.95,-7.4],[2.8,-4],[2.55,-2],[1.7,-.7],[0,-.35]],36,oy),i.lathe(0,0,0,[[3,-9.3],[2.6,-6],[2.4,-2],[0,-.9]].map(([e,t])=>[e,t]).reverse(),30,py),i.tube([[-.8,-.5,0,.3],[-.6,.6,0,.3],[.6,.6,0,.3],[.8,-.5,0,.3]],7,oy);let a=new V,o=new V;a.position.copy(r),a.rotation.y=.7,o.position.y=12;let s=l2(0);o.add(new H(i.geo(),hy({sky:1,double:!0,uniforms:{uK:s},decl:`uniform float uK;`,frag:`{ vec2 q = vec2(atan(op.x, op.z) * 6.366, op.y * 1.6); vec2 f = fract(q) - .5; float w = smoothstep(.3, .22, length(f)) * step(-3.2, op.y) * step(op.y, -1.9); alb = mix(alb, vec3(.42, .26, .08), w); float t = smoothstep(.06, .0, abs(fract(op.y * .7) - .5)); alb *= 1. - .4 * t; float ch = step(.55, texture(uN3, vec3(q.x * .4, op.y * .8, .2)).g) * step(op.y, -4.); glow += ch * uK * vec3(1.6, .8, .2); }`}))),a.add(new H(t.geo(),n2()),o);let c=0,l=0,u=9;return{solid:[a],heard:t=>{t<46&&u>5&&(u=0,e.after(.45,()=>{e.audio.play(`bell`,{pos:r.clone().add(Q(0,7,0)),ref:60,gain:1.1}),c=1.4,e.me.shake=.8,e.whistle.ring(r.clone().add(Q(0,7,0)),1.2,170,620),e.journal.find(`bell`,r)}))},update:e=>{u+=e,c+=-l*5*e,c*=Math.exp(-.35*e),l+=c*e,o.rotation.x=l*.14,s.value=Math.max(0,1-u/7)}}}}),e.push({id:`drum`,at:i.clone().add(Q(0,7,0)),see:380,r:30,make:e=>{let t=new Z;n(t,6,13);let r=new V;r.position.copy(i),r.rotation.y=-.7;let a=new Z;a.lathe(0,0,0,[[3.7,-2.6],[4.5,-1.4],[4.7,0],[4.5,1.4],[3.7,2.6]],32,dy),a.lathe(0,0,0,[[3.72,2.62],[0,2.7]],32,[.5,.4,.3],1),a.lathe(0,0,0,[[0,-2.7],[3.72,-2.62]],32,[.5,.4,.3],1);for(let e=0;e<40;e++){let t=e/40*6.28;for(let e of[-2.35,2.35])a.box(Math.cos(t)*3.95,e,Math.sin(t)*3.95,.26,.26,.26,fy)}let o=l2(0),s=new H(a.geo(),X({snow:!1,gloss:.25,uniforms:{uK:o},decl:`uniform float uK;`,vert:`if (aJ.x > .5) pos.y += (1. - length(pos.xz) / 3.8) * uK * .5 * sin(uTime * 60.);`,frag:`if (vJ.x > .5) { vec3 q = texture(uN3, op * .2).rgb, q2 = texture(uN3, op * .7).rgb; alb *= .5 + .8 * q.r; alb = mix(alb, vec3(.14, .02, .015), smoothstep(.1, 0., abs(length(op.xz) - 2.5)) + smoothstep(.62, .7, q2.r) * .5); float ink_ = smoothstep(.03, 0., abs(q.g - .5)); alb *= 1. - ink_ * .6; }`}));s.rotation.x=Math.PI/2,s.position.y=7,r.add(new H(t.geo(),n2()),s);let c=2,l=0,u=i.clone().add(Q(0,7,0));return{solid:[r],update:(t,n)=>{c-=t,o.value*=Math.exp(-5*t),c<0&&n<170&&(l=(l+1)%7,c=l<4?.62:l===6?5:1.4,o.value=1,e.audio.play(`drum`,{pos:u,ref:34,gain:.95}),n<60&&(e.me.shake=Math.max(e.me.shake,.25),e.puffs.burst(u,6,5,1,.8,[.5,.45,.4],!0)))}}}}),e.push({id:`feast`,at:Q(u2.feast.x-12,250,u2.feast.z+14),see:330,r:34,hold:1,make:e=>{let t=Q(u2.feast.x-16,246,u2.feast.z+16),n=new Z,r=Ey(12),i=[],a=[],o=Math.atan2(-u2.feast.x,-u2.feast.z),s=Math.cos(o),c=Math.sin(o),l=(e,n)=>[t.x+e*s+n*c,t.z-e*c+n*s],u=(e,r,i,a)=>{let[s,c]=l(e,r);n.push(e=>e.makeRotationY(o).setPosition(s,t.y,c)),n.box(0,1.5,0,i,.18,a,[.16,.03,.02]);for(let e of[-1,1])for(let t of[-1,1])n.box(e*i*.45,.75,t*a*.4,.2,1.5,.2,[.12,.02,.015]);for(let e=0;e<i*1.1;e++){let t=-i/2+.6+e*.9;for(let e of[-1,1])n.lathe(t,1.6,e*a*.3,[[.1,0],[.24,.18],[.2,.18],[0,.06]],8,[.55,.58,.6]),n.tube([[t+.3,1.62,e*a*.3-.2,.015],[t+.3,1.62,e*a*.3+.2,.015]],3,cy)}n.pop()};u(0,-7,8,2.4);for(let e=0;e<8;e++){let[n,r]=l(-3.5+e%4*2.3,e<4?-9.2:-4.8);e!==5&&i.push({x:n,y:t.y,z:r,ry:o+(e<4?0:Math.PI),s:3})}for(let e of[-8,8])for(let n of[1.5,8]){u(e,n,5,2.2);for(let a=0;a<5;a++){let[s,c]=l(e-2+a*1,n+(a%2?2.1:-2.1));i.push({x:s,y:t.y,z:c,ry:o+(a%2?Math.PI:0),s:2.6+r()*.4})}}for(let e of[-12,-4,4,12])for(let r of[-10,1,12]){let[i,o]=l(e,r);n.tube([[i,t.y,o,.1],[i,t.y+6.6,o,.08]],5,dy),n.lathe(i,t.y+5,o,[[.3,0],[.62,.3],[.68,.7],[.6,1.1],[.28,1.4]],10,e*r%3==0?[.9,.86,.75]:[.9,.09,.04],0,.9),a.push([i,t.y+5.7,o])}let d=s1(`paperman`,()=>{let e=new T0;e.k=.02,e.egg([0,.3,0],[.2,.3,.05],{c:[.5,.06,.08]}).egg([0,.56,0],[.15,.16,.045],{c:[.12,.3,.26]}).egg([0,.86,.01],[.1,.12,.045],{c:[.78,.76,.7]}).egg([0,.97,-.01],[.1,.05,.05],{c:py,k:.004}).egg([0,1.03,-.01],[.045,.045,.04],{c:py,k:.01});for(let t of[-1,1])e.cone([t*.14,.62,0],[t*.2,.42,.12],.045,.03,{c:[.12,.3,.26]}).egg([t*.055,.83,.05],[.026,.026,.008],{c:[.8,.12,.1],k:.003}).egg([t*.042,.89,.052],[.02,.007,.006],{c:py,k:.001});return e.egg([0,.79,.052],[.026,.01,.006],{c:[.7,.03,.03],k:.001}),e},.0115),f=l2(0),p=Sy(d,X({instanced:!0,wrap:.7,gloss:.03,uniforms:{uPose:f},decl:`uniform float uPose;`,vert:`{ float r = fract(sin(iA.x * 91.7 + uPose * 12.9) * 437.5) - .5, r2 = fract(sin(iA.y * 71.3 + uPose * 7.7) * 917.1) - .5; float hd = smoothstep(.7, .76, pos.y), a = r * 2.6; pos.xz = mix(pos.xz, vec2(pos.x * cos(a) + pos.z * sin(a), pos.z * cos(a) - pos.x * sin(a)), hd); nrm.xz = mix(nrm.xz, vec2(nrm.x * cos(a) + nrm.z * sin(a), nrm.z * cos(a) - nrm.x * sin(a)), hd); pos.x += r2 * .5 * pos.y * pos.y; pos.z += (r + r2) * .22 * pos.y; pos.x += sin(uTime * 2. + iA.x * 40.) * .006 * pos.y; }`,frag:`alb *= .85 + .25 * texture(uN3, op * 2.).r; alb *= 1. - .3 * smoothstep(.02, .0, abs(fract(op.y * 5. + op.x * 2.) - .5));`}),i),m=[0,5,7,11].map(t=>{let n=e.lamps.add(Q(...a[t]),[1.5,.32,.14],30,0,.8,.25);return e.lamps.drop(n),n}),h=!1,g=0,_=Q();return{solid:[new H(n.geo(),n2(!1)),p],glow:[gy(a,2.4,[1,.24,.1],{k:l2(.5)})],lamps:m,update:(n,r)=>{_.copy(t).sub(e.me.pos);let i=_.dot(e.me.fwd)<0;i&&!h?(h=!0,f.value=++g,r<60&&e.audio.play(`page`,{pos:t,gain:1})):i||(h=!1),r<40&&Math.random()<n*.12&&e.audio.play(`giggle`,{pos:t,gain:.35,rate:.7})}}}}),e.push({id:`mirror`,at:Q(u2.mirror.x+14,256,u2.mirror.z+14),see:330,r:34,hold:1.2,make:e=>{let t=Q(u2.mirror.x+16,256.5,u2.mirror.z+16),n=Math.atan2(-t.x,-t.z),r=l2(new cr(0,0,1,0)),i=l2(0),a=new Z;a.sheet((e,t)=>[Math.cos(e*6.2832)*8.2*t,Math.sin(e*6.2832)*8.2*t,.5*(1-t*t)],60,10,oy,{j:(e,t)=>[0,Math.cos(e*6.2832)*8.2*t,Math.sin(e*6.2832)*8.2*t,0],flip:!1});let o=new Z;o.sheet((e,t)=>{let n=e*6.2832,r=t*6.2832;return[Math.cos(n)*(8.3+Math.cos(r)*.55),Math.sin(n)*(8.3+Math.cos(r)*.55),Math.sin(r)*.7]},60,8,oy,{both:!0});for(let e of[-1,1])o.tube([[e*8.6,-10.4,0,1],[e*9.2,-4,0,.6],[e*8.6,2,0,.5],[e*9.6,5,0,.2]],8,oy);o.box(0,-9.8,0,21,1.4,4,ay),o.lathe(0,0,-.5,[[8.2,0],[0,.01]],40,oy);let s=new V;s.position.copy(t),s.rotation.y=n,s.add(new H(a.geo(),X({gloss:.9,double:!0,uniforms:{uB:r,uK:i},decl:`uniform vec4 uB; uniform float uK;`,frag:g2})),new H(o.geo(),hy({sky:1,double:!0})));let c=[],l=Q(),u=r.value,d=0;return{solid:[s],update:(n,r)=>{s.updateMatrixWorld(),l.copy(e.me.pos),s.worldToLocal(l),c.push([l.x,l.y,Math.max(l.z,1),e.me.bird.root.rotation.z]),c.length>40&&c.shift();let a=c[0],o=9/(9+a[2]*.5);u.x=a[0]*o,u.y=a[1]*o,u.z=3.4*o,u.w=-a[3],i.value+=(+(r<60&&l.z>0)-i.value)*K(2,n),r<13&&d===0&&l.z>0&&(d=1,e.audio.play(`screech`,{pos:t,gain:.7,rate:.7}),e.me.shake=.5)}}}});let a=Q(u2.west.x,215,u2.west.z);e.push({id:`centipede`,at:a,see:480,r:70,hold:.8,make:e=>{let t=e=>33.2+10*W((240-e)/100)*0-9.6*Math.sin(Math.PI*Math.min(1,W((240-e)/144)*1.35))**.8+3,n=0,r=new by(f2(),p2(1,!0),64,3.1,(e,r,i)=>{let a=226+13*Math.sin(e/60)-W(-(e-n)/190)*80,o=e/36,s=t(a)+1.8;r.set(u2.west.x+Math.cos(o)*s,a,u2.west.z+Math.sin(o)*s),i.set(Math.cos(o),.15,Math.sin(o))},e=>3.5*(e>.7?1-(e-.7)*1.9:1)*Math.min(1,.8+e*5));r.head.add(m2(X({snow:!1,gloss:.85})));let i=400,o=2.2,s=3;return{solid:[r.mesh,r.head],heard:t=>{t<120&&(o=26,e.audio.play(`scuttle`,{pos:r.head.position,ref:24}),e.audio.play(`screech`,{pos:r.head.position,ref:24,rate:.5,gain:.7}))},update:(t,c)=>{o+=((e.save.flag(`b_west`)?11:2.6)-o)*K(.5,t),n=i+=o*t,r.lay(i),a.copy(r.head.position),(s-=t)<0&&c<150&&(s=2.6/Math.max(.6,o/6),e.audio.play(`scuttle`,{pos:r.head.position,ref:16,gain:.7})),c<8&&e.me.lampOn&&(e.story.hurt(r.head.position,26,`scuttle`),o=26)}}}});let o=Q(150,262,40);return e.push({id:`ash`,at:o,see:420,r:0,make:e=>{let t=new Z;t.quad([-1,-1,0],[1,-1,0],[1,1,0],[-1,1,0],[.014,.012,.014]);let n=Array.from({length:520},()=>({x:0,y:0,z:0})),r=Sy(t.geo(),m0({decl:`varying vec2 vQ; varying vec3 vP;`,vert:`attribute vec4 iA; void main(){ vQ = position.xy; vec4 w = instanceMatrix * vec4(0., 0., 0., 1.); vP = w.xyz; vec4 v = viewMatrix * w; float f = sin(uTime * 40. + iA.x * 90.); v.xy += position.xy * vec2(.16 + .1 * f, .1) * (.8 + iA.y); gl_Position = projectionMatrix * v; }`,frag:`void main(){ float a = smoothstep(1., .5, length(vQ)) * behind(vP, .5) * seeThrough(uCam, vP); gl_FragColor = vec4(uLampCol * lampFall(dot(uLampPos - vP, uLampPos - vP), 30.) * .02, a * .95); }`}),n,!1),i=[],a=Q(6,0,0),s=o.clone(),c=Q(),l=n.map(()=>Q(Math.random()-.5,Math.random()-.5,Math.random()-.5));for(let e=0;e<90;e++)i.push(s.clone());let u=0,d=0,f=0,p=0,m=r.instanceMatrix.array;return{glow:[r],update:(t,n)=>{d-=t;let h=e.me.lampOn&&e.me.horn<.5&&d<0;for(h&&n<105?c.copy(e.me.pos).sub(s).setLength(17+6*Math.sin(e.time)):c.set(150+Math.cos(e.time*.24)*74,262+Math.sin(e.time*.5)*16,40+Math.sin(e.time*.24)*90).sub(s).clampLength(0,15),a.lerp(c,K(1.7,t)),s.addScaledVector(a,t),s.x+=Math.sin(e.time*5)*t*5,s.y+=Math.cos(e.time*4.1)*t*5,o.copy(s),u+=t;u>.035;)u-=.035,i.unshift(i.pop().copy(s));for(let t=0;t<520;t++){let n=i[Math.min(89,Math.floor(t/520*90))],r=.7+t/520*2.6,a=l[t],o=e.time*3+t;m[t*16+12]=n.x+(a.x+.3*Math.sin(o))*r,m[t*16+13]=n.y+(a.y+.3*Math.cos(o*1.1))*r,m[t*16+14]=n.z+(a.z+.3*Math.sin(o*.9))*r}r.instanceMatrix.needsUpdate=!0,(p-=t)<0&&n<60&&(p=1.5,e.audio.play(`chitter`,{pos:s,gain:.7})),n<45&&(f+=t)>1.4&&e.journal.find(`ash`,s),h&&n<2.6&&(d=9,e.story.hurt(s,9,`chitter`,!0))}}}}),d2.forEach(t=>e.push({id:`b_`+t.id,entry:null,at:t.p,see:700,r:0,make:e=>{let n=new Z,r=t.p;n.push(e=>e.makeTranslation(r.x,r.y,r.z)),n.lathe(0,0,0,[[4.4,0],[4.4,.8],[3.7,1],[3.7,1.6],[0,1.6]],24,ay);for(let e=0;e<3;e++){let t=e*2.094+.5;n.tube([[Math.cos(t)*2.9,1.5,Math.sin(t)*2.9,.5],[Math.cos(t)*2.5,3.4,Math.sin(t)*2.5,.34],[Math.cos(t)*2.2,4.6,Math.sin(t)*2.2,.5]],8,oy),n.tube([[Math.cos(t)*3,6.4,Math.sin(t)*3,.2],[Math.cos(t)*3.7,7.6,Math.sin(t)*3.7,.24],[Math.cos(t)*3.1,8.5,Math.sin(t)*3.1,.12]],6,fy)}n.lathe(0,0,0,[[0,4],[1.9,4.2],[3,5.2],[3.3,6.6],[3.6,6.9],[3.3,7],[2.9,6.3],[0,5.6]],28,oy),n.pop();let i=e.lamps.add(t.fire,[1.25,.53,.15],125,0,0,.3);e.lamps.drop(i);let a=l2(0),o=new Z;o.lathe(r.x,r.y+6,r.z,[[2.4,0],[3.6,260]],20,[1,1,1]);let s=new H(o.geo(),m0({add:!0,uniforms:{uK:a},decl:`varying vec3 vP, vN2; varying float vH; uniform float uK;`,vert:`void main(){ vP = position; vN2 = normalize(normal); vH = (position.y - ${(r.y+6).toFixed(1)}) / 260.; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,frag:`void main(){ vec3 v = normalize(uCam - vP); float e = pow(abs(dot(normalize(vN2), normalize(vec3(v.x, 0., v.z)))), 2.); float n = texture(uN3, vec3(vP.xz * .06, vP.y * .02 - uTime * .22)).r; gl_FragColor = vec4(vec3(1.5, .62, .17) * e * uK * (1. - vH) * (1. - vH) * smoothstep(0., .03, vH) * (.4 + n) * .2 * smoothstep(6., 60., distance(vP, uCam)) * behind(vP, 6.) * sqrt(seeThrough(uCam, vP)), 0.); }`}));s.frustumCulled=!1;let c=l2(1),l=new Z;l.lathe(r.x,r.y+6.2,r.z,[[1,0],[1,40],[1,120],[1,230]],10,[1,1,1]);let u=new H(l.geo(),m0({add:!0,uniforms:{uW:c},decl:`varying vec3 vP, vN2; varying float vH; uniform float uW;`,vert:`void main(){ vec3 a = vec3(${r.x.toFixed(1)}, position.y, ${r.z.toFixed(1)}); vN2 = normalize(vec3(position.x - a.x, 0., position.z - a.z)); vP = a + vN2 * (.2 + distance(a, uCam) * .0027); vH = (position.y - ${(r.y+6.2).toFixed(1)}) / 230.; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,frag:`void main(){ vec3 v = normalize(uCam - vP); float e = pow(abs(dot(vN2, normalize(vec3(v.x, 0., v.z)))), 2.8); float run = smoothstep(.55, 1., fract(vH * 1.6 - uTime * .3)); gl_FragColor = vec4(vec3(.62, .86, 1.) * e * uW * pow(1. - vH, 1.3) * (.34 + .5 * run) * behind(vP, 6.) * sqrt(seeThrough(uCam, vP)), 0.); }`}));u.frustumCulled=!1;let d=l2(1),f=[gy([[t.fire.x,t.fire.y,t.fire.z]],11,[.8,.31,.085],{k:a,flick:.2}),gy([[t.fire.x,t.fire.y-.6,t.fire.z]],5,[.5,.72,.9],{k:d,flick:.3}),s,u],p=`b_`+t.id,m=l2(0);s.material.uniforms.uK=m;let h=0,g=e.save.flag(p),_=g?99:0;return{solid:[new H(n.geo(),hy({sky:1,snow:!0}))],glow:f,lamps:[i],walls:[{c:Q(r.x,r.y+3,r.z),r:7,d:(e,t,n)=>Math.max(Math.hypot(e-r.x,n-r.z)-3.2,t-r.y-6.4)}],update:n=>{g=e.save.flag(p);let r=t.fire.distanceTo(e.me.pos);g&&(_+=n),d.value+=((g?0:.8+.2*Math.sin(e.time*2))-d.value)*K(3,n),c.value+=(+!g-c.value)*K(2,n),g||(h=W(h+(r<24?n:-n)),r<24&&e.story.relight(),h>.05&&Math.random()<n*60&&e.puffs.one(e.me.pos.x,e.me.pos.y-1,e.me.pos.z,(t.fire.x-e.me.pos.x)*1.6,(t.fire.y-e.me.pos.y)*1.6,(t.fire.z-e.me.pos.z)*1.6,.6,.3,[2,.8,.2]),h>=.3&&(g=e.save.d.flags[p]=1,e.story.brazier(t.id,t.fire))),i.k+=(g-i.k)*K(1,n),a.value=i.k,m.value=i.k*G(1,.3,W((_-5)/6)),g&&Math.random()<n*26&&e.puffs.one(t.fire.x+(Math.random()-.5)*4,t.fire.y-1,t.fire.z+(Math.random()-.5)*4,.6,6+Math.random()*5,0,1.3,1.5+Math.random(),[1.5,.55,.13],!1,0,.7,1)}}}})),e.push({id:`iris`,entry:null,at:Q(0,232,0),see:260,under:`both`,r:0,make:e=>{let t=new V,n=new Z;n.sheet((e,t)=>{let n=(e-.5)*(6.2832/9)*1.12,r=.3+t*21;return[Math.cos(n)*r,.7-.02*r+(e-.5)*.5,Math.sin(n)*r]},8,10,oy,{flip:!0,j:(e,t)=>[0,e,t,0]}),n.sheet((e,t)=>{let n=(e-.5)*(6.2832/9)*1.12,r=.3+t*21;return[Math.cos(n)*r,.3-.02*r,Math.sin(n)*r]},8,10,py,{});let r=l2(0),i=n.geo(),a=hy({double:!0,uniforms:{uK:r},decl:`uniform float uK;`,frag:`{ vec2 q = vJ.yz; float e = smoothstep(.03, .0, abs(q.x - .5) - .44) ; float ring = smoothstep(.02, .0, abs(fract(q.y * 5.) - .5) - .42); float line = 1. - smoothstep(.0, .05, abs(q.x - .5 - .14 * sin(q.y * 26.))); alb *= .6 + .5 * e; alb = mix(alb, vec3(.5, .32, .1), line * .6); glow += (line * .8 + (1. - ring) * .5) * uK * vec3(1.3, .55, .14) * .42; }`}),o=Array.from({length:9},(e,n)=>{let r=new H(i,a),o=new V;return o.rotation.y=n/9*6.2832,o.add(r),t.add(o),r});t.position.y=230.6;let s=e.save.flag(`open`),c={c:Q(0,231,0),r:24,d:(e,t,n)=>s>.5?99:Math.max(Math.abs(t-232+.9)-.8,Math.hypot(e,n)-21)},l=new Z;return l.lathe(0,230.8,0,[[24,0],[24,1.9],[22.6,2.2],[20,2],[19.4,0]],60,oy),{solid:[t,new H(l.geo(),hy())],walls:[c],update:n=>{let i=e.save.flag(`open`),a=0;for(let t of d2)a+=e.save.flag(`b_`+t.id);if(r.value+=(a/4-r.value)*K(1,n),s+=Math.sign(i-s)*Math.min(Math.abs(i-s),n/6.5),o.forEach(e=>{e.position.x=s*s*23,e.rotation.x=s*1.25,e.position.y=-s*2}),t.rotation.y=s*1.2,s>0&&s<1&&(e.me.shake=Math.max(e.me.shake,.12),Math.random()<n*30)){let t=Math.random()*6.28;e.puffs.one(Math.cos(t)*19,232,Math.sin(t)*19,0,3,0,3,3,[.4,.33,.25],!0,0,.6,.6)}t.visible=s<.995}}}}),e}var v2=e=>({value:e});function y2(e,t,n,r,i=700){let a=e.clone(),o=e=>{a.x+=t*e,a.y+=n*e,a.z+=r*e};for(let e=0,t=0;t<400&&e<i;t++){let t=bv(a.x,a.y,a.z);if(t<.25)break;let n=Math.max(.35,Math.min(5,t*.6));o(n),e+=n}for(let e=0;e<24&&bv(a.x,a.y,a.z)<0;e++)o(-.25);return a}var b2={y:1500,L:90,w:5.2,h:5.4},x2=(e,t,n)=>{let r=t-b2.y;return Math.min(b2.w-Math.abs(e),b2.h-Math.abs(r))},S2=Q(...c0),C2=Q(c0[0]+25,c0[1]+37,c0[2]+27);Q(0,b2.y-1.2,0);var w2=T2(46,96);function T2(e,t){return Q(e,Sv(e,t,-318),t)}var E2=T2(-212,176);function e4(){let e=[];e.push({id:`flip`,at:Q(0,-205,60),see:500,r:230,under:!0,hold:1.4,make:()=>({})}),e.push({id:`stars`,at:Q(150,-120,130),see:700,r:190,under:!0,hold:1.6,make:e=>{let t=Ey(19),n=[],r=[],i=Q(),a=new Z,o=(e,t)=>{let n=y2(i.set(e,-260,t).clone(),0,1,0,300);return[n.x,n.y-2,n.z]};for(let e=0;e<640;e++){let e=t()*6.28,r=380*Math.sqrt(t()),i=o(Math.cos(e)*r*1.06,Math.sin(e)*r*.94);i[1]>-240&&n.push(i)}for(let e=0;e<13;e++){let n=e/13*6.28+t()*.3,i=170+t()*150,s=Math.cos(n)*i,c=Math.sin(n)*i,l=null,u=3+(t()*5|0);for(let e=0;e<u;e++){let e=o(s,c);r.push(e),l&&Math.abs(l[1]-e[1])<26&&a.tube([[...l,.16],[(l[0]+e[0])/2,Math.min(l[1],e[1])-1.4,(l[2]+e[2])/2,.16],[...e,.16]],4,[.35,.6,.62],{e:.32}),l=e,s+=(t()-.5)*80,c+=(t()-.5)*80}}let s=v2(.75),c=v2(.8),l=0;return{solid:[new H(a.geo(),X({sky:0}))],glow:[gy(n,e=>.9+e%7*.16,[.42,.72,.78],{k:s,flick:.6}),gy(r,3,[.75,.95,.95],{k:c,flick:.3})],heard:()=>{l=1},update:e=>{l=Math.max(0,l-e*.25),s.value=.7+l*1.4,c.value=.85+l*1.6}}}}),e.push({id:`mercury`,at:Q(0,w1,0),see:620,r:0,under:!0,make:e=>{let t=new Z;t.sheet((e,t)=>{let n=e*6.2832,r=G(205,372,t);return[Math.cos(n)*r*1.12,w1,Math.sin(n)*r]},120,10,[.3,.32,.34],{flip:!0});let n=new H(t.geo(),X({sky:0,gloss:1,frag:`float rim = 0.; if (p.x > -130.) { float cz = 44. * sin(p.x / 150.) * clamp((600. - p.x) / 200., 0., 1.), g = abs(p.z - cz) - 58. - 16. * texture(uN3, vec3(p.xz * .02, .4)).r; if (g < 0.) discard; rim = exp(-g * .16); } { vec3 a = texture(uN3, vec3(p.xz * .013, uTime * .012)).rgb, b = texture(uN3, vec3(p.zx * .05, uTime * .03)).rgb; n = normalize(vec3((a.x + b.x * .4 - .7) * .34, 1., (a.y + b.y * .4 - .7) * .34)); vec3 r = reflect(-v, n); alb = vec3(.02); float up = texture(uN3, vec3(p.xz * .004 + r.xz * .35, .3)).r; vec3 sk = mix(vec3(.02, .035, .04), vec3(.16, .3, .31), smoothstep(.45, .8, up)) + vec3(.12, .5, .48) * pow(max(r.y, 0.), 3.) * smoothstep(.55, .75, texture(uN3, vec3(p.xz * .008 + r.xz * .5, .7)).g) * .8; float fr = .35 + .65 * pow(1. - max(dot(n, v), 0.), 3.); glow = sk * fr + vec3(.12, .2, .21) * rim * (.5 + texture(uN3, vec3(p.xz * .06, uTime * .2)).r); if (v.y < 0.) glow *= .2; gloss = 1.; }`})),r=0,i=new Z;for(let e of[-1,1]){let t=[];for(let n=0;n<=15;n++){t.push([]);for(let r=0;r<=13;r++){let i=262+r*8,a=w1+1-n*12,o=a0(i);t[n].push(n===0?o+e*66:y2(Q(i,a,o),0,0,e,130).z-e*2.2)}}for(let n=1;n<=15;n++)for(let r=0;r<=13;r++){let i=t[n-1][r],a=t[n][r];(a-i)*e>0&&(t[n][r]=i+Math.min(e*(a-i),3)*e)}i.sheet((e,n)=>{let r=Math.min(12,Math.floor(e*13)),i=Math.min(14,Math.floor(n*15)),a=e*13-r,o=n*15-i;return[262+e*13*8,w1+1-n*15*12,G(G(t[i][r],t[i][r+1],a),G(t[i+1][r],t[i+1][r+1],a),o)]},40,40,[1,1,1],{both:!0})}let a=new H(i.geo(),m0({decl:`varying vec3 vP; varying vec2 vU;`,vert:`attribute vec4 aJ; void main(){ vP = position; vU = aJ.yz; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,frag:`void main(){ float y = vP.y + uTime * 26.; float a = texture(uN3, vec3(vP.x * .06, y * .012, .2)).r, b = texture(uN3, vec3(vP.x * .21, y * .03, .6)).g; float k = smoothstep(.42 + vU.y * .3, .9, a * .62 + b * .5) * smoothstep(0., .14, vU.x) * smoothstep(1., .86, vU.x) * smoothstep(1., .3, vU.y); k *= behind(vP, 1.5) * seeThrough(uCam, vP); vec3 c = vec3(.34, .5, .54) + uLampCol * lampFall(dot(uLampPos - vP, uLampPos - vP), 60.) * .6; gl_FragColor = vec4(c * k * .7, k * .6); }`}));return a.frustumCulled=!1,{solid:[n],glow:[a],update:t=>{let n=e.me.pos,i=Math.hypot(n.x/1.12,n.z);n.y<-397&&n.y>-442&&Math.abs(i-285)<40&&((r+=t)>1&&e.journal.find(`mercury`,n.clone()),e.me.vel.length()>14&&n.y<-407&&e.puffs.one(n.x,w1+.2,n.z,(Math.random()-.5)*3,2.4,(Math.random()-.5)*3,.7,.16,[.7,.9,.95],!1,-9)),!(n.x>-130&&Math.abs(n.z-a0(n.x))<66)&&n.y<-410.8&&n.y>-426&&Math.abs(i-282)<26&&(n.y=w1+1.2,e.me.vel.y=Math.abs(e.me.vel.y)*.3)}}}});let t=Q(300,w1+2,0);return e.push({id:`boat`,at:t,see:420,r:24,under:!0,make:e=>{let n=new Z,r=(e,t)=>{let n=G(-5.4,5.4,t),r=1.5*Math.sin(Math.PI*W(t*.96+.02))**.6,i=(e-.5)*3;return[Math.sin(i)*r,-Math.cos(i)*.9+.9+1.7*Math.abs(2*t-1)**3,n]};n.sheet(r,10,18,sy,{both:!0}),n.sheet((e,t)=>{let n=r(e,t);return[n[0]*.93,n[1]+.12,n[2]]},10,18,sy,{flip:!0}),n.box(0,1.2,0,1.5,.9,3.6,[.16,.03,.02]),n.box(0,1.7,0,1.7,.16,3.9,[.2,.04,.02]),n.tube([[0,1,4.6,.08],[0,4.2,4.9,.06],[0,4.4,5.7,.04]],5,sy),n.lathe(0,3.4,5.7,[[.12,0],[.34,.2],[.34,.6],[.12,.85]],8,[.3,.9,.8],0,.8);let i=new V;i.add(new H(n.geo(),n2(!1,0)));let a=e.lamps.add(Q(),[.25,1.3,1.1],60,3.4,1,.2);e.lamps.drop(a);let o=.4,s=i.clone(),c=i.clone(),l=e.lamps.add(Q(),[.25,1.3,1.1],50,3,1,.2),u=e.lamps.add(Q(),[.25,1.3,1.1],50,3,1,.2);return e.lamps.drop(l),e.lamps.drop(u),{solid:[i,s,c],lamps:[a,l,u],update:n=>{o+=n*4/290,[i,s,c].forEach((t,n)=>{let r=o+n*2.1;t.position.set(Math.cos(r)*282*1.12,w1+.05+.08*Math.sin(e.time+n),Math.sin(r)*282),t.rotation.set(.02*Math.sin(e.time*.8+n),-r,.05*Math.sin(e.time*.7+n)),t.updateMatrixWorld(),[a,l,u][n].p.set(0,3.8,5.7),t.localToWorld([a,l,u][n].p)}),t.copy(i.position).y+=3}}}}),e.push({id:`fish`,at:Q(250,-372,120),see:480,r:80,under:!0,hold:1,make:e=>{let t=new Z;t.sheet((e,t)=>{let n=e*6.2832,r=Math.sin(Math.PI*W(t*.94+.03))**.7*(1-t*.35);return[Math.cos(n)*.13*r,Math.sin(n)*.24*r,.9-t*1.6]},7,10,[.55,.6,.6],{flip:!0,j:(e,t)=>[t,0,0,0]});for(let e of[-1,1])t.sheet((t,n)=>[e*(.08+n*.62),.02-n*.12,.42-t*.36-n*.5],3,4,[.4,.55,.55],{flip:e<0,j:()=>[.3,e,0,0]}),t.sheet((t,n)=>[0,t*.32*e*(.3+n),-.66-n*.55-t*.2],2,4,[.4,.55,.55],{flip:e>0,j:(e,t)=>[1+t*.4,0,0,0]});let n=new Ty(t.geo(),X({instanced:!0,double:!0,sky:0,wrap:.7,gloss:.6,vert:`{ float w = aJ.x; pos.x += sin(uTime * iA.y - w * 4. + iA.x * 60.) * w * w * .28; }`,frag:`glow += alb * vec3(.05, .16, .17);`}),190,2.6,6,0),r=Ey(2),i=Q(),a=Q(),o=Array.from({length:190},(e,t)=>[t%5,(r()-.5)*30,(r()-.5)*18,(r()-.5)*60,.9+r()*.3,.6+r()*.9]),s=0,c=(e,t,n)=>{let r=t*.05+e*1.257;return n.set(Math.cos(r)*(292+24*Math.sin(t*.13+e)),-374+18*Math.sin(t*.21+e*2),Math.sin(r)*(262+20*Math.sin(t*.17+e)))};return{solid:[n.mesh],heard:()=>{s=1},update:t=>{s=Math.max(0,s-t*.3);for(let t=0;t<190;t++){let[r,l,u,d,f,p]=o[t],m=e.time*f+d*.16;c(r,m,i),c(r,m+.4,a).sub(i).normalize();let h=1+s*1.4;i.x+=a.z*l*h,i.z-=a.x*l*h,i.y+=u*h+Math.sin(e.time+t)*.6,n.set(t,i,a,0,p)}n.done()}}}}),e.push({id:`king`,at:Q(S2.x,S2.y+44,S2.z+18),see:620,r:130,under:!0,hold:1.2,make:e=>{let t=v2(0),n=new V;n.position.copy(S2),n.position.y=Sv(S2.x,S2.z+6,S2.y+60)-2;let r=n.position.y,i=c1(`king`,()=>{let e=new T0;e.k=3,e.c=oy,e.egg([0,5,2],[27,7,20]).egg([0,1,4],[31,4,25],{k:1});for(let t of[-1,1])e.chain([[t*6,13,0,7.5],[t*21,12,9,6.4],[t*7,10.5,17,5]],{k:3});e.cone([0,13,-2],[0,30,-3],11,9.4).cone([0,30,-3],[0,42,-2],10,12.4).egg([0,45,-2],[16,6.4,8]),e.cone([0,48,-1],[0,53,0],4.6,4.2,{k:2}),e.egg([0,60,1],[7,8.6,7.6],{k:1.6}),e.egg([0,67,0],[7.6,3,8],{c:fy,k:.6});for(let t=0;t<9;t++){let n=(t-4)*.36;e.cone([Math.sin(n)*7,68,Math.cos(n)*7-.5],[Math.sin(n)*9,75-Math.abs(t-4)*.8,Math.cos(n)*8.6-1],1.2,.3,{c:fy,k:.5})}for(let t of[-1,1])e.egg([t*2.7,61,7.4],[1.9,.85,1.1],{k:.7}).egg([t*7.2,58.6,0],[1,4,1.8],{k:.8});e.egg([0,58.6,8.6],[1.2,2,1.3],{k:.9}).egg([0,55.4,7.7],[2.6,.7,.9],{k:.5});for(let t of[-1,1])for(let n=0;n<6;n++){let r=t>0&&n===1,i=1.25-n*.46,a=t*(13+13*Math.cos(i*.8)),o=44+14*Math.sin(i),s=t*(19+24*Math.cos(i)),c=45+32*Math.sin(i)+3,l=6+n*2.6;if(r){e.chain([[t*12,44,-1,4],[24,40,5,3.4],[25,34,21,2.7]],{k:1.6}),e.egg([25,34.6,27],[4.6,1.3,5],{k:1.2});for(let t=0;t<5;t++)e.chain([[21.6+t*1.7,34.7,31,.9],[21+t*2,35.4,34.6,.75],[21+t*2,37.2,36.4,.5]],{k:.4});continue}e.chain([[t*12,44,-1-n*.7,3.9],[a,o-2,-3+n,3.2],[s,c,l,2.3]],{k:1.5}),e.ball([s,c,l+1],2.9,{k:1});let u=(n+(t>0?6:0))%6;u===0&&e.cone([s,c-9,l+2],[s+t*2,c+22,l+1],.55,.5,{c:fy,k:.3}).cone([s+t*2,c+20,l+1],[s+t*3,c+27,l+1],1.7,.1,{c:fy,k:.3}),u===1&&e.egg([s+t*3,c+3,l+3],[5,5,1],{c:fy,k:.4}),u===2&&e.cone([s,c,l+2],[s+t*9,c+16,l+2],.9,.2,{c:fy,k:.3}),u===3&&e.ball([s,c+5,l+2],3.2,{c:fy,k:.4}),u===4&&e.cone([s,c-2,l+3],[s,c+8,l+3],2,3.1,{c:fy,k:.4}),u===5&&e.chain([[s,c,l+3,.8],[s+t*3,c-7,l+5,.8],[s-t,c-13,l+3,.8]],{c:fy,k:.3})}return e},.8,hy({uniforms:{uE:t},decl:`uniform float uE;`,frag:`{ // Cast bronze a thousand years old: dark, streaked with green, the gilding left in the folds
        vec3 a = texture(uN3, op * .021).rgb, b = texture(uN3, vec3(op.x * .11, op.y * .017, op.z * .11)).rgb, d2 = texture(uN3, op * .083).rgb; float gold = step(.3, vC.r); float pat = smoothstep(.42, .66, a.r * .55 + b.g * .5);
        vec3 base = mix(vec3(.062, .05, .036), vec3(.06, .2, .165), pat); base = mix(base, vec3(.16, .34, .28), smoothstep(.6, .8, b.g) * .6);
        float cl = abs(fract(a.g * 5.) - .5), robe = step(op.y, 47.) * step(abs(op.x), 14.) + step(op.y, 20.); float groove = smoothstep(.1, .03, cl) * min(robe, 1.); float band = smoothstep(.42, .5, abs(fract(op.y / 5.4) - .5)) * step(op.y, 46.) * step(22., op.y) * step(abs(op.x), 14.);
        base = mix(base, vec3(.4, .25, .08), max(groove, band) * .75); alb = mix(base, vec3(.46, .3, .09) * (.45 + .8 * d2.r), gold); alb *= .55 + .9 * d2.g; ao = .35 + .75 * smoothstep(.25, .7, d2.r); n = normalize(n + (d2 - .5) * .5 + (b - .5) * .35); gloss = mix(.55, .16, pat); }
        { vec3 e = vec3(abs(op.x) - 2.7, op.y - 61., 0.); float o = smoothstep(.62 * uE, .62 * uE - .3, abs(e.y) + e.x * e.x * .16) * step(.04, uE) * step(6.4, op.z); glow += o * vec3(2.6, 1.05, .2); if (length(op - vec3(25., 35.9, 27.)) < 3.4) { vec2 q = op.xz - vec2(25., 27.); float t = 9.; for (int i = 0; i < 4; i++) { float a = float(i) * .7 - 1.05; if (i == 3) a = 3.14; vec2 d = vec2(sin(a), cos(a)); float l = clamp(dot(q, d), 0., 1.5); t = min(t, length(q - d * l)); } alb *= 1. - .75 * smoothstep(.22, .12, t); glow += vec3(.4, .9, .7) * smoothstep(.22, .12, t) * .25; } }`}));n.add(i),C2.set(S2.x+25,r+36.6,S2.z+27);let a=0,o=[-1,1].map(t=>{let n=e.lamps.add(Q(S2.x+t*34,r+9,S2.z+34),[.3,1.15,.95],80,5,1,.3);return e.lamps.drop(n),n});return{solid:[n],lamps:o,walls:[{c:Q(S2.x,r+34,S2.z),r:48,d:(e,t,n)=>{let i=e-S2.x,a=t-r,o=n-S2.z;return Math.min(Math.max(Math.hypot(i,o)-13,a-66),Math.max(Math.hypot(i/1.4,o)-20,a-17),Math.max(Math.hypot(i-25,o-27)-4.4,Math.abs(a-34.6)-1.2))}}],heard:t=>{t<170&&(a=6,e.audio.play(`laugh`,{pos:Q(S2.x,r+60,S2.z),ref:70,gain:1,delay:.6}),e.audio.play(`gong`,{pos:Q(S2.x,r+60,S2.z),ref:60,gain:.7,rate:.7,delay:.3}))},update:(e,n)=>{a-=e,t.value+=(+(a>0||n<56)-t.value)*K(1.2,e)}}}}),e.push({id:`thousand`,at:Q(372,-286,30),see:520,r:120,ping:!0,under:!0,make:e=>{let t=Ey(41),n=[],r=new Z;for(let e=0;e<1150;e++){let i=-96+t()*250,a=-368+t()*170,o=y2(Q(210,a,i),1,0,0,330);o.x<300||o.x>520||(n.push([o.x-1.7,a,i]),e%2&&r.lathe(o.x-1.2,a-.55,i,[[.12,0],[.42,.22],[.36,.26],[0,.18]],6,oy))}let i=Q(300,-290,20);n.sort((e,t)=>i.distanceTo(Q(...e))-i.distanceTo(Q(...t)));let a=v2(26),o=gy(n,1,[.14,.5,.5],{k:v2(.6),flick:.6}),s=gy(n,1.7,[1.3,.62,.2],{wave:a,flick:.35}),c=[-60,20,100].map(t=>{let n=e.lamps.add(Q(330,-290,t),[1.2,.55,.18],120,0,0,.1);return e.lamps.drop(n),n}),l=+!!e.journal.has(`thousand`);return l&&(a.value=n.length),{solid:[new H(r.geo(),hy())],glow:[o,s],lamps:c,heard:t=>{if(t<150&&!l&&(l=1,e.audio.play(`whisper`,{gain:1,delay:.8})),t<150)for(let t=0;t<9;t++)e.audio.play(`zhong`,{pos:Q(360,-290,-80+t*25),gain:.25,ref:60,rate:1.5+t%5*.25,delay:.8+t*.27})},update:e=>{l&&(a.value=Math.min(n.length,a.value+e*(30+a.value*.9)));let t=a.value/n.length;c.forEach(e=>e.k=t*.85)}}}}),e.push({id:`seven`,at:w2.clone().add(Q(0,2,0)),see:260,r:26,under:!0,hold:1.2,make:e=>{let t=new V,n=new Z,r=w2,i=Ey(3),a=[[.13,.16,.09],[.2,.14,.09],[.09,.1,.15],[.17,.12,.1],[.1,.12,.1],[.22,.17,.1],[.12,.09,.08]];for(let e=0;e<8;e++){let i=e/8*6.2832+.39,o=r.x+Math.cos(i)*4.6,s=r.z+Math.sin(i)*4.6,c=Sv(o,s,r.y+6);if(e<7){let n=c1(`sit`+e,()=>{let t=new T0;t.k=.12,t.c=a[e],t.egg([0,.4,0],[.5,.42,.46]).cone([0,.5,0],[0,1.25,.12+e%3*.05],.4,.33).egg([0,1.35,.14],[.5,.2,.28]);for(let e of[-1,1])t.chain([[e*.24,.35,.2,.2],[e*.4,.75,.75,.15],[e*.3,.1,.95,.12]],{k:.08}).chain([[e*.46,1.3,.12,.16],[e*.52,.86,.36,.12],[e*.18,.8,.72,.08]],{k:.07});t.egg([.03*(e-3),1.72,.3],[.19,.24,.22],{c:cy,k:.05}).egg([.03*(e-3),1.84,.26],[.27,.19,.28],{c:[.17,.12,.07],k:.04});for(let n of[-1,1])t.ball([.03*(e-3)+n*.075,1.73,.5],.05,{c:py,k:.01});return e%2&&t.egg([0,.95,-.42],[.4,.5,.28],{c:[.16,.13,.06],k:.04}),t},.06,X({sky:0,gloss:.08,frag:`alb *= .5 + .9 * texture(uN3, op * 1.7).r; alb = mix(alb, vec3(.24, .26, .26), smoothstep(.3, .9, n.y) * .5);`}));n.position.set(o,c,s),n.rotation.y=Math.atan2(r.x-o,r.z-s)+(e===0?.5:e===6?-.5:0),n.scale.setScalar(1.25),t.add(n)}n.lathe(r.x+Math.cos(i)*2.6,Sv(r.x+Math.cos(i)*2.6,r.z+Math.sin(i)*2.6,r.y+4),r.z+Math.sin(i)*2.6,[[.1,0],[.3,.2],[.26,.2],[0,.06]],9,[.5,.52,.52])}for(let e=0;e<7;e++){let t=e*.9;n.tube([[r.x+Math.cos(t)*1.1,r.y+.1,r.z+Math.sin(t)*1.1,.14],[r.x,r.y+.5,r.z,.1]],5,py)}for(let e=0;e<26;e++){let t=i()*6.28,a=7+i()*9,o=r.x+Math.cos(t)*a,s=r.z+Math.sin(t)*a,c=Sv(o,s,r.y+6),l=.5+i()*.8;n.push(e=>e.makeRotationY(i()*6).setPosition(o,c+l*.35,s)),n.box(0,0,0,l*1.5,l*.8,l,e%3?oy:fy),n.pop()}let o=v2(.5);return{solid:[t,new H(n.geo(),X({sky:0,gloss:.4,frag:`alb *= .6 + .8 * texture(uN3, op * .9).r;`}))],glow:[gy([[r.x,r.y+.4,r.z]],1.6,[.9,.2,.06],{k:o,flick:.8})],update:(t,n)=>{n<30&&Math.random()<t*.14&&e.audio.play(`whisper`,{pos:r,gain:.7})}}}}),e.push({id:`tree`,at:E2.clone().add(Q(0,44,0)),see:460,r:76,under:!0,hold:1,make:e=>{let t=E2,n=new Z,r=new Z,i=[],a=v2(.35);n.push(e=>e.makeTranslation(t.x,t.y,t.z)),n.lathe(0,-2,0,[[11,0],[9.4,3],[5,6],[2.4,9]],20,oy),n.tube([[0,4,0,1.9],[.5,26,.3,1.5],[-.3,48,0,1.1],[0,70,0,.7],[0,80,0,.3]],12,oy),n.tube([[7,0,3,.8],[3.2,12,4,.7],[-2.6,22,2.6,.6],[-2.4,32,-2.2,.55],[2.2,42,-1.8,.45],[2.4,50,1.8,.3]],8,fy);for(let e=0;e<10;e++){let a=Math.floor(e/3),o=26+a*17,s=e*2.094+a*.7,c=15-a*1.6;if(e===9){i.push([t.x,t.y+82,t.z]);break}let l=Math.cos(s),u=Math.sin(s);n.tube([[0,o,0,.8],[l*c*.45,o+6,u*c*.45,.6],[l*c*.9,o+3,u*c*.9,.42],[l*c*1.1,o-5,u*c*1.1,.34],[l*c*.98,o-7,u*c*.98,.2]],8,oy),n.lathe(l*c*.62,o+6,u*c*.62,[[.2,0],[1.5,.7],[1.2,.8],[0,.4]],9,fy),i.push([t.x+l*c*.62,t.y+o+7.6,t.z+u*c*.62]);for(let e=0;e<4;e++)n.sheet((t,n)=>[l*(c*(.9+.05*e))+(t-.5)*1.5*Math.sin(n*3.1),o+2-e*1.7-n*2.4,u*(c*(.9+.05*e))+(t-.5)*.5],2,4,fy,{both:!0});r.push(e=>e.makeRotationY(-s+1.57).setPosition(t.x+l*c*.62,t.y+o+8.6,t.z+u*c*.62)),r.push(e=>e.makeScale(3.4,3.4,3.4)),r.add(Cy(oy,fy,{neck:.35,span:.55,tail:.5})),r.pop().pop()}n.pop();let o=e.lamps.add(t.clone().add(Q(0,50,0)),[1.3,.72,.22],90,0,.3,.1);return e.lamps.drop(o),{solid:[new H(n.geo(),hy({double:!0})),new H(r.geo(),hy({double:!0}))],glow:[gy(i,e=>e===9?7:3.4,[1.4,.8,.26],{k:a,flick:.2})],lamps:[o],update:n=>{let r=e.me.perched&&e.me.pos.distanceTo(Q(t.x,t.y+82,t.z))<6?1:e.save.flag(`sun`);r&&!e.save.flag(`sun`)&&(e.save.d.flags.sun=1,e.audio.play(`beacon`,{gain:.8}),e.ui.say(`第十个太阳回来了。`)),a.value+=((r?1.5:.35)-a.value)*K(1,n),o.k=a.value*.8}}}}),e.push({id:`mouth`,entry:null,at:Q(-90,-300,-345),see:420,r:0,under:!0,make:e=>{let t=new Z;for(let e of[-90,90]){let n=-332;for(let r of[-1,1])t.tube([[e+r*11.5,-313,n,2.1],[e+r*11,-291,n,1.7]],10,ay),t.lathe(e+r*11,-291,n,[[1.7,0],[2.6,1.4],[2.6,2.4],[0,3]],10,ay);t.box(e,-286,n,30,3.4,4.6,ay),t.sheet((t,r)=>[e+(t-.5)*36*(1-.3*r),-284.4+r*6+Math.abs(t-.5)**3*16,n+4.4*(1-r)],18,4,ay),t.box(e,-290.4,-330.2,9,3.4,.6,py)}let n=e.lamps.add(Q(-90,-296,-322),[.9,.34,.12],60,3.6,1,.3),r=e.lamps.add(Q(90,-296,-322),[.14,.7,.62],50,3,1,.3);return e.lamps.drop(n),e.lamps.drop(r),{solid:[new H(t.geo(),my({sky:0,snow:!1}))],lamps:[n,r]}}}),e.push({id:`corridor`,entry:null,at:Q(0,b2.y,0),see:400,r:0,under:!0,make:e=>{let t=new Z,{w:n,h:r,L:i,y:a}=b2,o=[.11,.075,.055];for(let e=-5;e<=5;e++){let s=e*i-i/2,c=s+i;for(let e of[-1,1])t.sheet((t,i)=>[e*n,a-r+i*r*2,G(s,c,t)],30,6,o,{flip:e<0,uv:(t,n)=>[(e>0?t:1-t)*1,n],kind:2});t.quad([-n,a-r,c],[n,a-r,c],[n,a-r,s],[-n,a-r,s],o,0,1),t.quad([-n,a+r,s],[n,a+r,s],[n,a+r,c],[-n,a+r,c],o,0,1);for(let e=0;e<6;e++){let i=s+e*15;for(let e of[-1,1])t.box(e*(n-.35),a,i,.7,r*2,1.2,dy);t.box(0,a+r-.45,i,n*2,.9,1.1,dy)}}let s=S1(),c=v2(1),l=v2(0),u=new H(t.geo(),X({sky:0,gloss:.12,uniforms:{tA:v2(s.first),tB:v2(s.second),uDoor:l},decl:`uniform sampler2D tA, tB; uniform float uDoor;`,frag:`alb *= .5 + .9 * texture(uN3, p * .5).r; if (vJ.x > 1.5) { vec2 q = vec2(vJ.y, (vJ.z - .14) / .72); if (q.y > 0. && q.y < 1.) { vec4 a = texture(tA, q); alb = mix(alb, a.rgb * .45, a.a * .8 * smoothstep(.3, .5, texture(uN3, p * .2).g + .1)); } float zz = mod(p.z + 45., 90.) - 45.; float dd = max(abs(zz - 22.) - 3.2, abs(p.y - 1499.) - 4.4); if (p.x < -5.) { float ln = smoothstep(.16, .0, abs(dd)); glow += (vec3(.1, .9, .75) * ln * 1.6 + vec3(.02, .2, .17) * step(dd, 0.)) * uDoor; } } else if (vJ.x > .5) { vec2 f = abs(fract(p.xz / vec2(2.4, 2.4)) - .5); alb *= 1. - .5 * smoothstep(.46, .5, max(f.x, f.y)); gloss = .5; }`})),d=[],f=[];for(let t=-2;t<=2;t++)for(let r=0;r<3;r++){let o=t*i-30+r*30,s=r%2?1:-1;f.push([s*(n-1),a+1.6,o]);let c=e.lamps.add(Q(s*(n-1),a+1.6,o),[1.1,.42,.13],27,0,1,.35);e.lamps.drop(c),d.push(c)}let p=c1(`child`,()=>{let e=_y(new T0,{robe:.17,c:ay,armR:[.14,.62,.26],armL:[.1,.45,.05]});return e.ball([0,1,-.02],.045,{c:ay,k:.02}),e.cone([.14,.62,.28],[.14,.62,.4],.012,.012,{c:ay,k:.004}).egg([.14,.5,.4],[.05,.07,.05],{c:ay,k:.004}),e},.017,my({sky:0,snow:!1}));p.scale.setScalar(2.5);let m=-34,h=!0,g=Q(),_=Q(-n,a-1,22),v=!1,y=e.lamps.add(Q(),[.5,.9,.7],14,1.6,.9,.3);return e.lamps.drop(y),{solid:[u,p],glow:[gy(f,1.6,[1.2,.5,.15],{k:c})],lamps:[...d,y],update:t=>{let n=e.story.loop;if(!n)return;let i=e.me.pos;c.value+=(n.light-c.value)*K(2,t),d.forEach(e=>e.k=c.value),l.value+=(+(!e.me.lampOn&&n.turns>=2||n.turns>=5)-l.value)*K(1.4,t),g.set(0,a-2,m).sub(i);let o=g.dot(e.me.fwd)>g.length()*.5;!o&&g.length()<26&&(h=!1),!h&&!o?(m=i.z+e.me.fwd.z*34,h=!0,e.audio.play(`giggle`,{pos:Q(0,a,m),gain:.4})):o&&g.length()<8&&(m+=Math.sign(e.me.fwd.z||-1)*t*26),p.position.set(.8,a-r,m),p.rotation.y=e.me.fwd.z<0?Math.PI:0,y.p.set(1.15,a-r+1.3,m+(e.me.fwd.z<0?-1:1)),Math.abs(i.z-m)<14&&e.journal.find(`child`,t4),l.value>.3&&!v?(v=!0,e.audio.play(`door`,{pos:_,gain:.5,rate:1.5,ref:30}),e.ui.say(Math.sign(e.me.fwd.z||-1)<0?`左边的墙里，有风。`:`右边的墙里，有风。`,3.4),e.story.sawDoor(_)):l.value<.05&&(v=!1),l.value>.5&&(i.distanceTo(_)<7.5||n.turns>=5&&Math.abs(i.z-_.z)<4)&&e.story.leaveLoop()}}}}),e}var t4=Q(-90,-300,-440);function n4(){let e=[],t=Q(210,-610,0);e.push({id:`masks`,at:t,see:460,r:95,under:!0,hold:.8,make:e=>{let n=Cy([.03,.028,.034],[.05,.045,.05],{neck:.02,span:1.35,tail:.3}),r=Ey(23),i=new Ty(n,X({instanced:!0,double:!0,sky:0,vert:wy,gloss:.2,frag:`glow += vec3(.004, .012, .013);`}),13,3.6,4.6,.8),a=Sy(s1(`mask`,()=>{let e=new T0;e.k=.05;let t=[.7,.7,.66];e.egg([0,0,0],[.26,.34,.13],{c:t}).egg([0,-.02,.12],[.04,.1,.05],{c:t});for(let t of[-1,1])e.egg([t*.1,.06,.11],[.062,.03,.03],{c:py,k:.01},[0,t*-.35,0]).egg([t*.1,.13,.1],[.08,.016,.02],{c:py,k:.01},[0,t*-.4,0]),e.cone([t*.11,.02,.125],[t*.13,-.24,.075],.012,.018,{c:[.3,.02,.02],k:.004});return e.egg([0,-.18,.1],[.07,.035,.04],{c:py,k:.01}),e},.02),X({instanced:!0,sky:0,wrap:.6,gloss:.5,frag:`glow += alb * .05 + vec3(.01, .03, .03) * alb;`}),Array.from({length:13},()=>({x:0,y:0,z:0})),!1),o=Array.from({length:13},(e,t)=>{let n=90+t/13*270,i=t%2?1:-1;return y2(Q(n,-520-r()*210,a0(n)),0,0,i,200).add(Q(0,0,-i*3))}),s=o.map(e=>e.clone()),c=s.map(()=>Q()),l=s.map(()=>0),u=Q(),d=Q();i.mesh.instanceMatrix;let f=0;return{solid:[i.mesh,a],update:(n,r)=>{let p=e.me.lampOn&&e.me.horn<.5&&e.me.flame>.4,m=1e9,h=i.mesh.geometry.getAttribute(`iA`);for(let r=0;r<13;r++){let f=s[r],g=d.copy(e.me.pos).sub(f),_=g.length();if(l[r]>=0&&p&&_<105?l[r]=1:l[r]===1&&(!p||_>170)&&(l[r]=0),l[r]<0&&(l[r]=Math.min(0,l[r]+n)),l[r]===1)u.copy(g).setLength(24+9*Math.sin(e.time*1.3+r*2)),u.y+=Math.sin(e.time*2+r)*6,u.x+=Math.sin(e.time*1.1+r*4)*9,c[r].lerp(u,K(1.5,n));else{u.copy(o[r]).sub(f);let e=u.length();u.clampLength(0,17),e<1.4&&u.multiplyScalar(.5),c[r].lerp(u,K(1.4,n))}f.addScaledVector(c[r],n);let v=e.world.solid(f.x,f.y,f.z);v<1.6&&(e.world.normal(f.x,f.y,f.z,u),f.addScaledVector(u,1.6-v)),_<m&&(m=_,t.copy(f)),_<3.4&&l[r]===1&&(e.story.hurt(f,30,`screech`,!0),l.fill(-5));let y=c[r].length();y>2.5?u.copy(c[r]).normalize():u.copy(e.me.pos).sub(f).normalize(),i.set(r,f,u,0,1),i.mesh.getMatrixAt(r,r4),i4.makeTranslation(0,.06,.38).multiply(a4.makeScale(.8,.8,.8)),a.setMatrixAt(r,r4.multiply(i4)),h&&h.setZ(r,y>2.5?.85:.05)}h&&(h.needsUpdate=!0),i.done(),a.instanceMatrix.needsUpdate=!0,(f-=n)<0&&m<190&&(f=p&&m<110?1.6:4+Math.random()*3,e.audio.play(`weep`,{pos:t,ref:22,gain:.9})),e.story.danger(p?e2(m,8,70):0)}}}});let n=Q(360,-745,0);e.push({id:`nine`,at:n,see:560,r:100,under:!0,hold:1,make:e=>{let t=f2(),r=p2(0,!1),i=X({gloss:.85,sky:0}),a=Array.from({length:9},(e,n)=>{let a=Math.ceil(n/2),s=n?n%2?1:-1:0,c=new by(t,r,24,1.75,(e,t,r)=>{o(e,t),t.z+=s*a*8.5+Math.sin(e/9+n)*2.4,t.y+=Math.sin(e/7+n*1.7)*2.6+6-a*1.4,r.set(0,1,0)},e=>2.05*(e>.6?1-(e-.6)*1.7:1));return c.head.add(m2(i)),{q:c,row:a,e:s}}),o=(e,t)=>{let n=(e%900+900)%900/900*6.2832,r=330+Math.cos(n)*205;return t.set(r,-742+26*Math.sin(n*2),a0(r)+Math.sin(n)*26)},s=new Z;s.box(0,0,0,6.4,5.2,15,oy,0),s.box(0,3.1,0,7.4,1.1,16.4,oy),s.box(0,4,0,6.2,.9,15,oy),s.box(0,-2.9,0,7.2,.8,16,oy);for(let e of[-1,1])for(let t of[-1,1])s.lathe(e*3.3,3.7,t*7.2,[[.7,0],[.7,.7],[0,1.2]],8,fy);let c=new V,l=v2(0);c.add(new H(s.geo(),hy({uniforms:{uK:l},decl:`uniform float uK;`,frag:`{ vec2 q = abs(n.x) > .5 ? op.zy : abs(n.y) > .5 ? op.xz : op.xy; vec2 f = fract(q / 2.2) - .5; float r = length(f); float t = smoothstep(.05, .0, abs(r - .3)) + smoothstep(.05, 0., abs(max(abs(f.x), abs(f.y)) - .44)) + smoothstep(.07, .04, length(vec2(abs(f.x) - .12, f.y - .05))); alb = mix(alb, vec3(.38, .24, .08), sat(t) * .7); glow += sat(t) * uK * vec3(.2, 1.6, 1.2); }`})));let u=new Z;u.lathe(0,0,0,[[.16,0],[.16,1]],6,oy,0);let d=a.map(()=>{let e=new H(u.geo(),hy());return e.frustumCulled=!1,e});c.position.copy(n);let f=e.time*7,p=2,m=Q(),h=Q(0,1,0),g=Q(),_=e.lamps.add(Q(),[.15,1,.75],70,0,.5,.2);return e.lamps.drop(_),{solid:[c,...d,...a.flatMap(e=>[e.q.mesh,e.q.head])],lamps:[_],update:(t,r)=>{if(f+=t*7.5,o(f-76,n),o(f-70,m),c.position.copy(n),c.position.y-=13-Math.sin(e.time*.8)*.8,c.rotation.y=Math.atan2(m.x-n.x,m.z-n.z),c.rotation.z=.05*Math.sin(e.time*.9),c.updateMatrixWorld(),_.p.copy(c.position),_.k=.35+l.value,a.forEach(({q:e,row:t,e:n},r)=>{e.lay(f-t*5),e.path(f-t*5-40,m,g);let i=d[r];i.position.set(n*3,4,6-t),c.localToWorld(i.position),g.copy(m).sub(i.position),i.scale.set(1.8,g.length(),1.8),i.quaternion.setFromUnitVectors(h,g.normalize())}),n.y-=6,l.value*=Math.exp(-2.4*t),(p-=t)<0&&r<200){p=3.6;for(let t of[0,.32,.64])e.audio.play(`drum`,{pos:c.position,gain:.7,ref:22,rate:1.7,delay:t});l.value=1,e.audio.play(`chain`,{pos:c.position,gain:.6,ref:26})}r<90&&Math.random()<t*.4&&e.audio.play(`scuttle`,{pos:c.position,gain:.6,ref:20}),r<6&&e.story.hurt(c.position,22,`chain`)}}}});let r=[[230,-668,.12],[420,-800,-.1],[520,-720,.2]];e.push({id:`chains`,at:Q(420,-800,a0(420)),see:700,r:60,under:!0,hold:1,make:()=>{let e=new Z;e.sheet((e,t)=>{let n=e*6.2832,r=t*6.2832,i=Math.cos(n)*.62,a=Math.sin(n)*1.25,o=Math.hypot(Math.cos(n)/.62,Math.sin(n)/1.25),s=Math.cos(n)/.62/o,c=Math.sin(n)/1.25/o;return[i+s*Math.cos(r)*.24,a+c*Math.cos(r)*.24,Math.sin(r)*.24]},22,8,oy,{flip:!0});let t=[];for(let[e,n,i]of r){let r=y2(Q(e,n,a0(e)),i,.12,-1,220),a=y2(Q(e,n,a0(e)),-i,.1,1,220),o=r.distanceTo(a),s=Math.round(o/7.2);for(let e=0;e<=s;e++){let n=e/s,i=r.clone().lerp(a,n);i.y-=Math.sin(Math.PI*n)*o*.13;let c=a.clone().sub(r);t.push({x:i.x,y:i.y,z:i.z,ry:Math.atan2(c.x,c.z),rx:Math.PI/2+Math.cos(Math.PI*n)*.38,rz:0,s:4*(e%2,1),a:[e%2,0,0,0]})}}return{solid:[Sy(e.geo(),hy({instanced:!0,vert:`if (iA.x > .5) { pos = vec3(pos.z, pos.y, -pos.x); nrm = vec3(nrm.z, nrm.y, -nrm.x); }`}),t,!1)]}}}),e.push({id:`falls`,at:Q(500,-780,a0(500)+74),see:520,r:90,under:!0,hold:1,make:e=>{let t=new Z,n=Q(500,-700,a0(500)),r=(e,t)=>y2(Q(e,t,n.z),0,0,1,260).z-1.4,i=[];for(let e=0;e<=26;e++){i.push([]);for(let t=0;t<=8;t++)i[e].push(r(484+t*4,-958+e*12))}t.sheet((e,t)=>{let n=Math.min(7,Math.floor(e*8)),r=Math.min(25,Math.floor(t*26)),a=e*8-n,o=t*26-r;return[484+e*32+3*Math.sin(t*9),-958+t*312,G(G(i[r][n],i[r][n+1],a),G(i[r+1][n],i[r+1][n+1],a),o)-1.2*Math.sin(e*3.14)]},16,60,[1,1,1],{both:!0});let a=new H(t.geo(),m0({decl:`varying vec3 vP; varying vec2 vU;`,vert:`attribute vec4 aJ; void main(){ vP = position; vU = aJ.yz; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`,frag:`void main(){ float a = texture(uN3, vec3(vU.x * 1.6, vP.y * .021 - uTime * .32, .2)).r, b = texture(uN3, vec3(vU.x * 5., vP.y * .05 - uTime * .7, .6)).g; float k = smoothstep(.3, .95, a * .62 + b * .5) * smoothstep(0., .16, vU.x) * smoothstep(1., .84, vU.x) * smoothstep(0., .05, vU.y) * smoothstep(1., .8, vU.y); k *= behind(vP, 1.5) * seeThrough(uCam, vP); vec3 c = vec3(.1, .34, .36) + uLampCol * lampFall(dot(uLampPos - vP, uLampPos - vP), 60.) * .5; gl_FragColor = vec4(c * k * .8, k * .6); }`}));a.frustumCulled=!1;let o=e.lamps.add(Q(500,-860,n.z+50),[.1,.62,.6],110,0,.8,.05);return e.lamps.drop(o),{glow:[a],lamps:[o],update:(t,r)=>{Math.random()<t*14&&e.puffs.one(486+Math.random()*28,-950+Math.random()*40,n.z+60+Math.random()*6,0,16,-2,6,.3,[.2,.7,.7],!1,3,.1,.3)}}}}),e.push({id:`lantern`,at:Q(-6,-860,a0(-6)),see:460,r:90,under:!0,hold:.8,make:e=>{let t=new Z;t.lathe(0,0,0,[[.5,0],[.72,.5],[.8,1.2],[.62,1.8],[0,2.05]],10,[1,.42,.13],0,.7);let n=Ey(8),r=Array.from({length:70},()=>[-70+n()*210,n()*260,(n()-.5)*84,n()*9]),i=r.map(()=>({x:0,y:0,z:0})),a=Sy(t.geo(),X({instanced:!0,sky:0,double:!0,vert:`pos.xz *= 1. + .03 * sin(uTime + iA.x * 50.);`,frag:`glow *= (.35 + .9 * smoothstep(1.8, .0, op.y)) * (.75 + .25 * sin(uTime * 5. + vI.x * 80.)); float w = smoothstep(.02, .0, abs(fract(atan(op.x, op.z) * 1.6) - .5) - .42); glow *= .6 + .4 * w;`}),i,!1),o=new Ty(t.geo(),X(),1,1.7);o.mesh=a;let s=Q(),c=Q(0,0,1),l=[0,1,2,3].map(()=>{let t=e.lamps.add(Q(),[1.2,.52,.16],55,0,.9,.2);return e.lamps.drop(t),t});return{solid:[a],lamps:l,update:()=>{r.forEach(([t,n,r,i],a)=>{let u=((n-e.time*.75)%260+260)%260;s.set(t+Math.sin(e.time*.3+i)*3,T1+8+u,a0(t)+r+Math.cos(e.time*.23+i)*3),c.set(Math.sin(i),0,Math.cos(i)),o.set(a,s,c),a%18==3&&l[a/18|0]&&l[a/18|0].p.copy(s)}),o.done()}}}});let i=a0(663),a=T1;return e.push({id:`gate`,at:Q(638,a+80,i),see:780,r:210,under:!0,hold:1.4,make:e=>{let t=new V,n=e=>{let t=new Z;return t.sheet((t,n)=>[0,n*214,e*t*62],24,60,oy,{flip:e>0,uv:(t,n)=>[e*t*62,n*214],kind:7}),t.sheet((e,t)=>[6*e,t*214,0],1,1,py,{both:!0}),t.sheet((e,t)=>[6*e,t*214,0],1,1,py,{flip:!0}),t},r=v2(0),o=hy({double:!0,uniforms:{uS:r},decl:`uniform float uS;`,frag:`if (vJ.x > 6.5) { vec2 q = vJ.yz; vec2 c1 = q / vec2(15.5, 17.8); vec2 id = floor(c1), f = fract(c1) - .5; vec2 g_ = abs(f); float fr = smoothstep(.47, .44, max(g_.x, g_.y)); alb *= .45 + .75 * fr; vec2 m = f * vec2(1., 1.); m.x = abs(m.x);
      float eye = length((m - vec2(.17, .08)) * vec2(1., 1.5)); float brow = abs(m.y - .2 - m.x * .35) ; float horn_ = abs(length(m - vec2(.26, .3)) - .1); float nose = abs(m.x - .035 - .03 * step(m.y, -.05)); float mouth = abs(m.y + .2 - .5 * m.x * m.x) ; float tooth = abs(fract(m.x * 13.) - .5); float rel = smoothstep(.1, .06, eye) + smoothstep(.03, .01, brow) * step(m.x, .34) + smoothstep(.035, .015, horn_) + smoothstep(.02, .006, nose) * step(abs(m.y), .16) + smoothstep(.05, .02, mouth) * step(m.x, .36) * (.5 + tooth); rel = sat(rel); vec2 sp = fract(q / 1.9) - .5; float spi = smoothstep(.06, .0, abs(length(sp) - .28 - .1 * sin(atan(sp.y, sp.x) + 2.))) * (1. - rel) * fr; alb = mix(alb, alb * 1.7 + vec3(.05, .035, .012), rel); alb *= 1. + spi * .7; n = normalize(n + vec3(0., (rel - .5) * .3 * sign(f.y), (rel - .5) * .3 * sign(f.x)) * fr); ao *= .6 + .5 * rel; float pu = smoothstep(.045, .02, eye); glow += pu * uS * vec3(.12, 1.3, 1.) * step(.4, hash1(id + 3.)); }`}),s=new H(n(-1).geo(),o),c=new H(n(1).geo(),o),l=new V,u=new V;l.position.set(0,0,62),u.position.set(0,0,-62),s.position.set(0,0,0),c.position.set(0,0,0),l.add(s),u.add(c),t.add(l,u);let d=new Z;for(let e of[-1,1]){d.box(-3,107,e*71,18,214,18,ay),d.box(-6,5,e*71,26,10,26,ay);for(let t=0;t<9;t++)d.box(-4,20+t*22,e*71,22,2.4,22,oy);d.lathe(-22,0,e*96,[[9,0],[8,6],[6.4,8],[6,120],[8.6,126],[9,134],[2,142],[0,150]],16,ay);for(let t=0;t<5;t++)d.sheet((n,r)=>{let i=n*6.2832,a=16-4*r-t*.6;return[-22+Math.cos(i)*a,30+t*22+r*6+1.6*Math.abs(Math.sin(i*2))**5,e*96+Math.sin(i)*a]},30,3,[.07,.09,.09],{flip:!0})}d.box(-3,223,0,22,20,168,ay),d.sheet((e,t)=>[-14*(1-t)-3,233+t*26+9*Math.abs(2*e-1)**5*(1-t),(e-.5)*204*(1-.25*t)],40,6,[.07,.09,.09],{both:!0}),d.sheet((e,t)=>[-14*(1-t)-3,233+t*26+9*Math.abs(2*e-1)**5*(1-t),(e-.5)*204*(1-.25*t)],40,6,[.07,.09,.09],{flip:!0}),t.add(new H(d.geo(),my({sky:0,snow:!1}))),t.position.set(659,a-1,i),t.updateMatrixWorld();let f=new Z;f.sheet((e,t)=>[0,t*214,(e-.5)*62*2],1,1,[0,0,0],{both:!0});let p=new H(f.geo(),X({double:!0,sky:0,uniforms:{uS:r},decl:`uniform float uS;`,frag:`{ alb = vec3(0.); gloss = 0.; vec3 d = -v; vec3 c_ = vec3(0.); for (int i = 0; i < 4; i++) { float z = 14. + float(i) * 22.; vec3 q = p + d * z; vec4 a = texture(uN3, q * .011 + vec3(uTime * .004 * float(i + 1))); c_ += vec3(.05, .32, .34) * smoothstep(.56, .85, a.r) * .5; vec3 id = floor(q * .32); c_ += vec3(.7, 1., 1.) * smoothstep(.985, 1., hash13(id)) * smoothstep(.45, .1, length(fract(q * .32) - .5)) * 1.8; } glow = c_ * uS + vec3(.002, .01, .012); }`}));p.position.set(3.5,0,0),t.add(p);let m=[-1,1].map(t=>e.lamps.add(Q(608,a+26,i+t*96),[.14,1,.85],130,9,1,.25));m.forEach(t=>e.lamps.drop(t));let h=e.lamps.add(Q(642,a+70,i),[.35,1.5,1.5],190,0,0,.1);e.lamps.drop(h);let g=v2(0),_=new Z;_.sheet((e,t)=>[-9,t*214,(e-.5)*46],1,1,[1,1,1],{both:!0});let v=new H(_.geo(),m0({add:!0,uniforms:{uK:g},decl:`varying vec3 vP; varying vec2 vU; uniform float uK;`,vert:`attribute vec4 aJ; void main(){ vU = aJ.yz; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,frag:`void main(){ float x = abs(vU.x - .5) * 2.; float a = exp(-x * x * 9.) * smoothstep(0., .04, vU.y) * smoothstep(1., .7, vU.y) - exp(-9.) ; gl_FragColor = vec4(vec3(.12, .62, .62) * max(a, 0.) * uK * behind(vP, 4.) * seeThrough(uCam, vP), 0.); }`}));v.position.copy(t.position);let y=0;return{solid:[t],glow:[v],lamps:[...m,h],walls:[{c:Q(659,a+100,i),r:150,d:(e,t,n)=>y>.25&&Math.abs(n-i)<y*26?9:658-e}],update:t=>{let n=e.story.gate;y+=(n-y)*K(.35,t),Math.abs(n-y)>.02&&n>y&&(e.me.shake=Math.max(e.me.shake,.15)),l.rotation.y=y*.62,u.rotation.y=-y*.62,r.value=W(y*1.6),g.value=W(y*2)*(.8+.2*Math.sin(e.time*.8)),h.k=W(y*1.7)}}}}),e.push({id:`bones`,at:Q(606,a+104,i-20),see:620,r:130,under:!0,hold:1.2,make:e=>{let t=v2(0),n=new V;n.position.set(644,a+2,i-34),n.rotation.y=-Math.PI/2;let r=c1(`bones`,()=>{let e=new T0;e.c=[.3,.27,.21],e.k=2.4;let t=[.2,.18,.14];e.egg([0,14,4],[15,8,9]).egg([0,15,5],[8,5,11],{cut:!0,k:2});let n=[];for(let e=0;e<=14;e++){let t=e/14;n.push([1.5*Math.sin(t*3),18+t*74,2+9*Math.sin(t*2.6),2.7+e%2*.5])}e.chain(n,{k:1.2});for(let r=1;r<14;r++)e.cone([n[r][0],n[r][1],n[r][2]-2],[n[r][0],n[r][1]-1,n[r][2]-6.5],1.5,.7,{k:.8,c:t});for(let t=0;t<10;t++){let r=46+t*4.7,i=17-Math.abs(t-4.5)*1.35,a=n[Math.min(14,Math.round((r-18)/5.3))];for(let t of[-1,1])e.chain([[a[0],r,a[2],1.5],[t*i*.8,r+1.5,a[2]-1,1.4],[t*i,r-3,a[2]+9,1.3],[t*i*.62,r-7,a[2]+17,1.15],[t*2,r-7.6,a[2]+19,1]],{k:.8})}e.cone([0,42,26],[0,88,27],2,3,{k:1.4});for(let t of[-1,1]){e.cone([t*3,93,26],[t*23,98,9],1.6,2.3),e.egg([t*19,88,0],[8,12,1.8],{k:1.5}),e.chain([[t*23,97,8,4],[t*40,106,-2,2.6],[t*45,108,-4,3.6]],{k:1.6}),e.chain([[t*45,108,-4,3],[t*48,128,-8,2],[t*47,144,-11,2.4]],{k:1.2}),e.chain([[t*46,108,-1,2.4],[t*50,128,-6,1.6],[t*48.5,143,-10,2]],{k:1});for(let n=0;n<5;n++)e.chain([[t*47,145,-11,1.4],[t*47+(n-2)*3,153,-13,1.25],[t*47+(n-2)*4.6,160,-13.4,1.1],[t*47+(n-2)*5.2,165,-12,.7]],{k:.8});e.chain([[t*11,13,6,5],[t*24,40,34,3.2],[t*25,44,38,5]],{k:1.8}),e.chain([[t*25,43,39,4],[t*25,20,41,2.6],[t*25,3,40,3.6]],{k:1.4});for(let n=0;n<5;n++)e.chain([[t*25,3,42,2.4],[t*25+(n-2)*2.6,2,53,1.7],[t*25+(n-2)*3.6,1,62,1.1]],{k:1})}e.egg([4,112,22],[12,13.4,14],{k:2}).egg([5,104,31],[8.4,8,7.4],{k:3});for(let t of[-1,1])e.egg([5+t*4.6,109,36],[3.5,3.1,4.6],{cut:!0,k:.9});e.egg([5,103,39],[1.5,2.4,3],{cut:!0,k:.5}),e.chain([[-3,104,21,2],[-1.4,94,26,2.2],[5,91.5,38,2.5],[11.4,94,26,2.2],[13,104,21,2]],{k:1});for(let t=-4;t<=4;t++)e.cone([5+t*1.5,99,38-t*t*.25],[5+t*1.5,96.4,38.4-t*t*.25],.8,.62,{k:.15,c:cy}),e.cone([5+t*1.5,93.5,38.6-t*t*.25],[5+t*1.5,95.8,38.6-t*t*.25],.8,.6,{k:.15,c:cy});return e},1.15,X({sky:0,gloss:.2,wrap:.3,uniforms:{uE:t},decl:`uniform float uE;`,frag:`{ vec3 q = texture(uN3, op * .05).rgb, q2 = texture(uN3, op * .32).rgb; alb *= .45 + .9 * q.r; alb = mix(alb, vec3(.05, .16, .12), smoothstep(.5, .75, q.g) * .7); alb *= 1. - .5 * smoothstep(.07, .0, abs(q2.g - .5)); n = normalize(n + (q2.rgb - .5) * .5); ao = .4 + .9 * q2.r; float e = smoothstep(2.4, .4, length(op - vec3(sign(op.x - 5.) * 4.6 + 5., 109., 33.))); glow += e * uE * vec3(.2, 1.9, 1.6) * 1.4; }`}));n.add(r);let o=e.lamps.add(Q(594,a+120,i-30),[.16,.8,.74],120,0,.8,.05),s=e.lamps.add(Q(572,a+18,i-30),[.1,.55,.5],110,0,.8,.05);return e.lamps.drop(o),e.lamps.drop(s),{solid:[n],lamps:[o,s],heard:t=>{t<240&&e.audio.play(`boom`,{pos:n.position,ref:60,gain:.8})},update:n=>{t.value+=(e.story.gate-t.value)*K(.8,n)}}}}),e.push({id:`army2`,at:Q(520,a+14,a0(520)),see:620,r:150,under:!0,horn:!0,hold:1.4,make:e=>{let t=v2(0),n=Ey(6),r=Array.from({length:330},(e,t)=>({x:0,y:0,z:0,a:[t/330,n(),+Math.floor(t/6),t%6-2.5]})),i=e=>m0({uniforms:{uK:t,uGo:o},decl:`varying vec3 vP, vN2, vO; varying float vA; uniform float uK;`,vert:`attribute vec4 aC, aJ, iA; uniform float uGo; void main(){ float row = iA.z, x = mod(uGo - row * 7.2, 400.); float X = ${654 .toFixed(1)} - 400. + x; float zc = 44. * sin(X / 150.) * min(1., max(0., (600. - X) / 200.)); float squeeze = mix(1., .26, smoothstep(${538 .toFixed(1)}, ${648 .toFixed(1)}, X)); vec3 q = position * ${e?`4.4`:`4.2`}; float ph = uGo * 1.6 + iA.y * .8, w = aJ.x * ${e?`0.`:`1.`}; q.z += sin(ph + aJ.y * 1.57) * w * .9; q.y += max(cos(ph + aJ.y * 1.57), 0.) * w * .3 + abs(sin(ph)) * .14; vec3 p = vec3(q.z, q.y, -q.x) + vec3(X + iA.y * 1.4, ${(a+1.5).toFixed(1)}, zc + iA.w * 6.2 * squeeze + sign(iA.w) * 8. * exp(-pow((X - ${622 .toFixed(1)}) / 20., 2.))); vP = p; vO = position; vN2 = vec3(normal.z, normal.y, -normal.x); vA = smoothstep(0., 40., x) * smoothstep(400., 386., x); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,frag:`void main(){ vec3 v = normalize(uCam - vP), n = normalize(vN2); float f = pow(1. - abs(dot(n, v)), 1.6); float see = max(uK, uGhost * smoothstep(120., 30., distance(uLampPos, vP))); float w = texture(uN3, vP * .12 + vec3(0., -uTime * .1, 0.)).r; float a = (f * .75 + .16) * see * vA * smoothstep(5., 17., distance(uCam, vP)) * smoothstep(0., .32, vO.y + w * .2) * behind(vP, 1.) * seeThrough(uCam, vP); float e = smoothstep(.014, .006, length(vec2(abs(vO.x) - .025, vO.y - .925))) * step(.04, vO.z); vec3 c = vec3(.1, .72, .62) * (.6 + w) + e * vec3(.8, 2.6, 2.2); gl_FragColor = vec4(c * a, a * .35); }`}),o=v2(0),s=Sy(s1(`ghost`,()=>{let e=_y(new T0,{legs:!0,robe:.13,hat:`helm`,armour:ay,c:ay,armR:[.16,.66,.16]});return e.cone([.19,.12,.17],[.19,1.5,.14],.011,.011,{c:ay,k:.003}).egg([.19,1.56,.14],[.02,.11,.035],{c:ay,k:.004}),e},.024),i(0),r,!1);s.renderOrder=6;let c=0;return{glow:[s],ready:()=>e.me.horn>.6,update:(n,r)=>{let i=e.story.march;t.value+=(i-t.value)*K(.6,n),o.value+=n*(1.5+i*3.2),(c-=n)<0&&r<330&&(i>.1||e.me.horn>.5)&&(c=1.05,e.audio.play(`march`,{pos:Q(W(e.me.pos.x,330,640),a+4,a0(e.me.pos.x)),ref:34,gain:.5+i*.6})),i>.5&&Math.random()<n*.09&&e.audio.play(`horn`,{pos:Q(420,a+10,0),ref:90,gain:.9})}}}}),e.push({id:`slit`,at:Q(654,a+60,i),see:400,r:130,under:!0,hold:1.2,when:()=>!0,make:e=>({ready:()=>e.story.gate>.5})}),e}var r4=new pr,i4=new pr,a4=new pr,o4=[.3,.3,.3],s4=[.17,.09,.045];function c4(){return[{id:`watch`,at:iy(14,790,.35),make:e=>{e.lathe(0,0,0,[[0,0],[.55,.02],[.6,.1],[.55,.2],[.44,.2],[0,.17]],22,fy),e.lathe(0,.175,0,[[.42,0],[0,.01]],22,[.8,.78,.7]),e.box(.1,.2,.08,.3,.015,.035,py),e.box(.04,.2,.14,.03,.015,.3,py);for(let t=0;t<12;t++)e.lathe(.6+t*.14,.04+.03*Math.sin(t),.2*Math.sin(t*.8),[[.05,0],[.05,.05]],5,fy)}},{id:`camera`,at:iy(J.plane[0]-22,J.plane[1]+14,.1),make:e=>{e.box(0,.4,0,1.1,.75,.5,py),e.box(0,.8,0,.5,.18,.4,o4),e.push(e=>e.makeRotationX(Math.PI/2).setPosition(0,.42,.25)),e.lathe(0,0,0,[[.3,0],[.3,.3],[.24,.34],[.2,.22],[0,.2]],16,o4),e.pop(),e.tube([[-.55,.7,0,.03],[-.9,.1,.4,.03],[.2,.05,.8,.03],[.9,.1,.3,.03],[.55,.7,0,.03]],4,s4)}},{id:`kit`,at:Q(-722,0,292),under:!0,make:e=>{e.box(0,.45,0,1.4,.85,.8,[.5,.5,.46]),e.box(0,.45,.41,.5,.15,.03,[.7,.04,.03]),e.box(0,.45,.41,.15,.5,.03,[.7,.04,.03]),e.tube([[-.35,.88,0,.05],[-.3,1.1,0,.05],[.3,1.1,0,.05],[.35,.88,0,.05]],5,o4)}},{id:`tube`,at:Q(24,226.1,64),make:e=>{e.push(e=>e.makeRotationZ(1.45).setPosition(.8,.3,0)),e.lathe(0,0,0,[[0,0],[.24,0],[.24,1.7],[.28,1.7],[.28,2.1],[0,2.1]],12,s4),e.pop(),e.sheet((e,t)=>[-.4-e*1.5,.12+.12*Math.sin(e*5),-.5+t],8,2,[.65,.55,.36],{flip:!0})}},{id:`pot`,at:c2().add(Q(0,.1,0)),make:e=>{e.lathe(0,0,0,[[.2,0],[.7,.2],[.95,.65],[1.02,.7],[.88,.7],[.62,.28],[0,.14]],20,py),e.tube([[-.95,.66,0,.04],[-.7,1.4,0,.04],[.7,1.4,0,.04],[.95,.66,0,.04]],5,o4)}},{id:`flask`,at:Q(3.6,b2.y-b2.h+.1,-12),under:!0,make:e=>{e.lathe(0,0,0,[[0,0],[.42,.05],[.46,.5],[.3,.9],[.13,1],[.13,1.2],[.18,1.2],[.18,1.34],[0,1.34]],14,s4),e.tube([[.4,.8,0,.03],[.9,.2,.3,.03],[.4,.05,.7,.03]],4,s4)}},{id:`glove`,at:Q(518,T1+1,a0(518)),under:!0,make:e=>{e.tube([[0,.25,-1.2,.42],[0,.28,-.4,.34],[0,.26,.2,.36],[0,.2,.5,.2]],9,s4);for(let t=-1;t<=2;t++)e.tube([[t*.16-.08,.22,.4,.1],[t*.19-.09,.24,.85,.09],[t*.2-.1,.14,1.1,.06]],6,s4);e.tube([[-.3,.2,0,.11],[-.55,.2,.35,.09],[-.6,.12,.6,.05]],6,s4)}},{id:`eighth2`,at:w2.clone().add(Q(Math.cos(5.888)*4.6,.2,Math.sin(5.888)*4.6)),under:!0,make:e=>{e.lathe(0,0,0,[[.4,0],[.42,.1],[.3,.14],[.36,.7],[.44,.8],[.2,1],[.06,1.2],[0,1.2]],6,fy),e.lathe(0,.16,0,[[.1,0],[.22,.2],[.05,.5]],8,[.3,1,.8],0,1.4)}}].map(e=>{(e.id===`kit`||e.id===`glove`)&&(e.at.y=Sv(e.at.x,e.at.z,e.at.y+(e.id===`kit`?8:12))+.15);let t=e.at.clone().add(Q(0,1.2,0));return{id:e.id,at:t,see:230,r:9,under:e.id===`flask`?`both`:!!e.under,hold:.25,make:n=>{let r=new Z;e.make(r);let i=new H(r.geo(),X({gloss:.5,sky:+!e.under,double:!0,frag:`alb *= .6 + .7 * texture(uN3, op * 1.3).r;`}));i.position.copy(e.at),i.rotation.y=e.id.length,i.scale.setScalar(1.25);let a=v2(1),o=n.lamps.add(t.clone(),[1.2,.72,.28],11,0,.8,.1);return n.lamps.drop(o),{solid:[i],lamps:[o],glow:[gy([[t.x,t.y+.6,t.z]],2.6,[1.1,.66,.24],{k:a,flick:.5})],update:(r,i)=>{let o=n.journal.has(e.id);a.value+=((o?.12:.8)-a.value)*K(2,r),!o&&i<60&&Math.random()<r*.7&&(n.puffs.one(t.x,t.y,t.z,0,1.2,0,2.4,.16,[1.3,.8,.3],!1,.3,0,.3),Math.random()<.3&&n.audio.play(`clink`,{pos:t,gain:.6,ref:8}))}}}}})}var l4=[.34,.17,.035],u4=[.03,.12,.11],d4=[.24,.028,.018],f4=[.42,.42,.42],p4=[.52,.33,.08],m4=[1,.62,.26],h4=[.06,.035,.03],g4=[.03,.1,.16],_4=`
  float kind = floor(vJ.x + .5); vec2 uv = vJ.yz;
  vec3 g3 = texture(uN3, p * .21).rgb;
  alb *= .72 + .5 * g3.r;
  if (kind == 1.) {
    float s = fract(uv.x / .62) - .5, r = cos(s * 6.2832), l = fract(uv.y / .8);
    vec3 side = normalize(cross(n, vec3(0., 1., 0.)) + 1e-4);
    n = normalize(n + side * s * 1.5 * step(abs(s), .36));
    alb *= (.5 + .5 * smoothstep(-.4, .6, r)) * (.72 + .28 * smoothstep(0., .16, l)); gloss = .55;
  } else if (kind == 2.) {
    vec2 q = uv / vec2(.62, .62); vec2 f = abs(fract(q) - .5); vec2 f2 = abs(fract(q * .5 + .25) - .5);
    float bar = max(smoothstep(.41, .45, max(f.x, f.y)), smoothstep(.47, .485, max(f2.x, f2.y)));
    float lit = vI.x;
    // Someone walks past behind the paper
    float who = 0.;
    { float x = uv.x - mod(uTime * (.5 + fract(vI.y * 7.) * .5) + vI.y * 40., 60.) + 20.; float y = uv.y; who = smoothstep(.62, .5, length(vec2(x, (y - 1.5) * .45))) + smoothstep(.3, .24, length(vec2(x, y - 3.1))); who = sat(who) * step(.5, fract(vI.y * 13.)) * .8; }
    alb = mix(vec3(.12, .08, .05), vec3(.05, .025, .015), bar);
    float blur = smoothstep(50., 240., distance(uCam, p)); bar = mix(bar, mix(.62, .3, smoothstep(.46, .3, abs(fract(uv.x / 3.1) - .5))) + .16 * smoothstep(.36, .5, abs(fract(uv.y / 1.3) - .5)), blur * .9);
    glow = WIN * lit * (1. - bar) * (.5 + .5 * smoothstep(5., 1., uv.y)) * (.86 + .14 * sin(uTime * 3. + vI.y * 50.)) * (1. - who);
  } else if (kind == 3.) {
    vec2 q = uv / vec2(2.2, 1.); float a = abs(fract(q.x) - .5); float v_ = fract(q.y);
    vec3 b = mix(vec3(.02, .09, .2), vec3(.02, .16, .11), step(.5, fract(q.x * .5)));
    float ln = smoothstep(.035, .015, abs(a - .28 - .12 * sin(v_ * 6.28))) + smoothstep(.05, .02, abs(v_ - .1)) + smoothstep(.05, .02, abs(v_ - .9));
    alb = mix(b, vec3(.6, .38, .1), sat(ln)); alb = mix(alb, vec3(.3, .03, .02), smoothstep(.12, .1, length(vec2(a, v_ - .5)))); gloss = .3;
  } else if (kind == 4.) {
    vec2 q = uv / vec2(2.4, 1.2); q.x += .5 * mod(floor(q.y), 2.); vec2 f = abs(fract(q) - .5);
    alb *= 1. - .5 * smoothstep(.47, .5, max(f.x, f.y)); gloss = .18;
  } else if (kind == 5.) {
    vec2 f = fract(uv / 1.1) - .5; float d = length(f); alb = mix(alb, vec3(.55, .36, .1), smoothstep(.2, .17, d)); n = normalize(n + (d < .2 ? vec3(f * 2., 0.) : vec3(0.))); gloss = .5;
  }
  #ifndef SNOW
  alb *= .8; alb = mix(alb, alb * vec3(.5, .62, .6), g3.b * .6);
  #endif
`;function v4(e,t,n,r,i,a,o,s,c=0){let l=e=>a*(.42*e+.58*e*e),u=e=>(a,s)=>{let u=a*2-1,d=e?n:r,f=e?i:c,p=e?r:n,m=e?c:i,h=G(d,Math.max(f,.01),s),g=G(p,m,s),_=o*Math.abs(u)**5*(1-s)**2.2,v=1+.045*Math.abs(u)**6*(1-s)**2;return[u*h*v,t+l(s)+_,g*v]};for(let t=0;t<4;t++){e.turn(t*Math.PI/2);let o=t%2==0,l=u(o),d=o?n:r,f=o?i:c,p=Math.hypot(a,(o?r:n)-(o?c:i));e.sheet(l,12,6,s,{kind:1,uv:(e,t)=>[(e*2-1)*G(d,Math.max(f,.01),t)+200,t*p+.2],flip:!1}),e.sheet((e,t)=>{let n=l(e,0);return[n[0],n[1]-.55*(1-t),n[2]-.05*(1-t)]},12,1,p4,{kind:0}),e.sheet((e,t)=>{let n=l(e,0),r=1-t*.24;return[n[0]*r,n[1]-.55+t*.7,n[2]*r]},12,1,h4,{flip:!0,kind:3,uv:(e,t)=>[e*d*2,t]});let m=[];for(let e=0;e<=7;e++){let t=l(1,e/7);m.push([t[0],t[1]+.3,t[2],.34+a*.008])}if(e.tube(m,5,s,{}),e.pop(),a>5){e.turn(t*Math.PI/2);for(let t=0;t<5;t++){let n=l(1,.03+t*.045);e.cyl(n[0],n[1]+.5,n[2],.26,.1,.9,5,s,0,0,!0)}e.pop()}}if(i>.5){e.box(0,t+a+.45,0,i*2+1,1.3,.9,s);for(let n of[-1,1])e.tube([[n*i,t+a+.6,0,.75],[n*(i+.4),t+a+2.1,0,.8],[n*(i-.3),t+a+3.3,0,.5],[n*(i-1.3),t+a+3.5,0,.18]],6,p4)}else e.lathe(0,t+a-.2,0,[[1,0],[.8,.7],[.35,1],[.8,1.7],[.85,2.3],[.3,3.1],[.12,4.4],[0,4.6]],8,p4)}function y4(e,t,n,r,i,a=1){for(let o=0;o<4;o++){let s=o%2?r:n,c=o%2?n:r,l=Math.max(2,Math.round(s*2/i));e.turn(o*Math.PI/2);for(let n=0;n<=l;n++){let r=-s+n/l*s*2,i=n%2?[.02,.12,.1]:[.025,.07,.17];e.box(r,t+.3*a,c+.25*a,.45*a,.5*a,.9*a,i),e.box(r,t+.8*a,c+.65*a,1.3*a,.42*a,1.5*a,i),e.box(r,t+1.25*a,c+1*a,1.9*a,.4*a,2.1*a,p4)}e.pop()}}function b4(e,t,n,r,i,a,o,s,c=0,l=!0){for(let u=0;u<4;u++){let d=u%2?r:n,f=u%2?n:r,p=u%2?o:a,m=d*2/p;e.turn(u*Math.PI/2);for(let n=0;n<=p;n++){let r=-d+n*m;e.cyl(r,t,f,s,s*.92,i,9,d4),l&&e.cyl(r,t,f,s*1.6,s*1.15,s*.9,9,f4)}e.box(0,t+i-.9,f,d*2+1,1.5,s*1.3,g4,3),e.box(0,t+i-2.3,f,d*2+.6,.8,s,g4,3);for(let n=0;n<p;n++){let r=-d+(n+.5)*m,a=Math.abs(n-(p-1)/2)<c/2;if(u===0&&a)continue;let o=i-2.7,l=f-s*.4,h=r-m/2+s,g=r+m/2-s,_=u===0&&Math.abs(n-(p-1)/2)<1.1;e.quad([h,t,l],[g,t,l],[g,t+(_?.6:1.7),l],[h,t+(_?.6:1.7),l],d4),e.quad([h,t+(_?.6:1.7),l],[g,t+(_?.6:1.7),l],[g,t+o,l],[h,t+o,l],m4,0,2),e.quad([g,t,l-.3],[h,t,l-.3],[h,t+o,l-.3],[g,t+o,l-.3],m4,0,2),e.box(r,t+o+.2,l,m-s,.5,.4,d4);for(let n of[h,g])e.box(n,t+o/2,l+.1,.3,o,.4,d4)}e.pop()}}function x4(e,t,n,r,i,a=1,o=!0){for(let s=0;s<a;s++){let c=r+(a-1-s)*2.6,l=i+(a-1-s)*2.6,u=(n-t)/a,d=t+s*u;if(e.box(0,d+u/2,0,c*2,u,l*2,f4,4),e.box(0,d+u-.2,0,c*2+.8,.4,l*2+.8,f4),e.box(0,d+.3,0,c*2+.6,.6,l*2+.6,f4),o)for(let t=0;t<4;t++){let n=t%2?l:c,r=t%2?c:l,i=Math.max(2,Math.round(n*2/2.8));e.turn(t*Math.PI/2);for(let a=0;a<=i;a++){let o=-n+a/i*n*2;t===0&&Math.abs(o)<4.6||(e.box(o,d+u+.75,r-.2,.34,1.5,.34,f4),e.cyl(o,d+u+1.5,r-.2,.22,.1,.42,5,f4))}for(let t of[-1,1])e.box(t*(n+4.6)/2,d+u+.72,r-.2,n-4.6,.85,.14,f4);e.pop()}}let s=n-t,c=Math.max(3,Math.round(s/.45)),l=i+(a-1)*2.6;for(let n=0;n<c;n++)e.box(0,t+(n+.5)*s/c,l+(c-n)*s*1.5/c/2,8,s/c,(c-n)*s*1.5/c,f4,4)}function S4(){let e=new Z;return x4(e,0,3.4,19,12,1),b4(e,3.4,15,8.5,8,7,3,.55),y4(e,11.4,15,8.5,2.9),v4(e,13,20,13.4,13.4,3.4,1.5,l4,6.6),b4(e,15.6,12.6,6.2,4.6,7,3,.45,0,!1),y4(e,20.2,12.6,6.2,2.9,.9),v4(e,21.6,17.4,11,9.4,8.6,1.9,l4),e.geo()}function C4(){let e=new Z;x4(e,0,4,9.5,9.5,1);let t=4,n=7;for(let r=0;r<5;r++)b4(e,t,n,n,5.4,3,3,.4,0,!1),t+=5.4,y4(e,t,n,n,2.7,.75),t+=1.1,r<4?(v4(e,t,n+3.6,n+3.6,n-.5,1.9,1.3,u4,n-.5),t+=1.5,n*=.88):v4(e,t,n+3.4,n+3.4,0,8,1.6,u4);return e.geo()}function w4(){let e=new Z;e.cyl(0,0,0,6.4,6.2,1.6,8,f4,4,0,!0);for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.cyl(Math.cos(n)*4.8,1.6,Math.sin(n)*4.8,.3,.27,5,7,d4)}e.lathe(0,5.6,0,[[5.1,0],[5.1,1]],8,g4,3),e.lathe(0,6.6,0,[[7.8,.25],[6.2,.75],[4.2,1.9],[2.2,3.7],[.8,5.9],[.3,6.2]],8,l4,1),e.lathe(0,6.5,0,[[4.6,0],[7.8,.3]],8,h4,3);for(let t=0;t<8;t++){let n=t/8*Math.PI*2,r=Math.cos(n),i=Math.sin(n);e.tube([[r*8.5,7.7,i*8.5,.14],[r*7.6,7,i*7.6,.25],[r*4.2,8.6,i*4.2,.25],[r*.8,12.5,i*.8,.22]],5,l4)}return e.lathe(0,12.4,0,[[.6,0],[.25,.5],[.6,1],[.2,1.7],[0,2.4]],8,p4),e.geo()}function T4(){let e=new Z;return e.cyl(0,0,0,.75,.6,.35,6,f4,0,0,!0),e.cyl(0,.35,0,.26,.22,1.7,8,f4),e.lathe(0,2.05,0,[[.22,0],[.62,.3],[.62,.42]],6,f4),e.lathe(0,2.45,0,[[.42,0],[.46,.78]],6,m4,6),e.lathe(0,3.2,0,[[.86,0],[.5,.36],[.12,.62],[.16,.9],[0,1]],6,f4),e.geo()}var E4={A:40,B:27,h:25};function e3(){let e=new Z,{A:t,B:n,h:r}=E4;for(let r=0;r<3;r++){let i=t+6+(2-r)*5,a=n+6+(2-r)*5,o=r*6/3-(r?0:3),s=(r+1)*6/3;for(let t=0;t<4;t++){let n=t%2?a:i,r=t%2?i:a;e.turn(t*Math.PI/2),e.quad([-n,o,r],[n,o,r],[n,s,r],[-n,s,r],f4,0,4),e.box(0,s-.25,r,n*2+.9,.5,.9,f4);let c=Math.round(n*2/3.2);for(let i=0;i<=c;i++){let a=-n+i/c*n*2;t===0&&Math.abs(a)<9||(e.box(a,s+.8,r-.3,.4,1.6,.4,f4),e.cyl(a,s+1.6,r-.3,.28,.12,.5,5,f4))}for(let i of[-1,1])t===0?e.box(i*(n+9)/2,s+.75,r-.3,n-9,.9,.16,f4):i<0&&e.box(0,s+.75,r-.3,n*2,.9,.16,f4);e.pop()}e.sheet((e,t)=>{let n=e*Math.PI*2,r=Math.cos(n),o=Math.sin(n),c=G(19,Math.min(i/Math.max(1e-6,Math.abs(r)),a/Math.max(1e-6,Math.abs(o))),t);return[r*c,s,o*c]},96,3,f4,{kind:4,uv:(e,t)=>{let n=e*Math.PI*2;return[Math.cos(n)*G(19,i,t)+90,Math.sin(n)*G(19,a,t)+90]},flip:!0})}for(let t=0;t<24;t++)e.box(0,-3+(t+.5)*.375,n+16+(24-t)*.35-.5,17,.375,(24-t)*.7,f4,4);e.lathe(0,5.8,0,[[20.6,0],[20.5,1.3],[19.1,1.3],[18.9,-1.5]],64,[.1,.17,.13]),b4(e,6,t,n,r,11,5,1.15,3);for(let t=0;t<12;t++){let n=(t+.5)/12*Math.PI*2,i=Math.cos(n)*27,a=Math.sin(n)*21.5;e.cyl(i,6,a,1.5,1.4,r+9,12,d4),e.cyl(i,6,a,2.3,1.7,1.2,12,f4);let o=[];for(let e=0;e<=40;e++){let t=e/40;o.push([i+Math.cos(t*26)*1.62,8+t*(r+4),a+Math.sin(t*26)*1.62,.2+.08*Math.sin(t*60)])}e.tube(o,4,p4)}return y4(e,6+r,t,n,4.4,1.5),e.sheet((e,i)=>{let a=e*Math.PI*2,o=Math.cos(a),s=Math.sin(a),c=G(12,Math.min(t/Math.max(1e-6,Math.abs(o)),n/Math.max(1e-6,Math.abs(s))),i);return[o*c,6+r+1.5+(1-i)*2,s*c]},64,2,g4,{kind:3,uv:(e,r)=>{let i=e*Math.PI*2;return[Math.cos(i)*G(12,t,r)+90,Math.sin(i)*G(12,n,r)/2.2+90]}}),e.lathe(0,6+r+3.5,0,[[12,0],[12,2],[9.5,2.2],[9.5,4.4],[7,4.6],[7,6.6],[4.5,6.8],[4.5,8.6],[0,9]].map(([e,t])=>[e,t]),8,p4,3),v4(e,6+r+2.6,t+9,n+9,t-5,6.4,3.2,l4,n-5),b4(e,6+r+7.4,t-5.5,n-5.5,8,11,5,.9,0,!1),y4(e,6+r+15.4,t-5.5,n-5.5,4.1,1.35),v4(e,6+r+17.6,t+3,n+3,t-11,6,3,l4,n-11),b4(e,6+r+22,t-11.5,n-11.5,6.4,9,3,.8,0,!1),y4(e,6+r+28.4,t-11.5,n-11.5,4,1.3),v4(e,6+r+30.4,t-2,n-2,t-20,16,3.6,l4),e.geo()}function t3(){let e=new Z,t=Object.fromEntries(r0.map(e=>[e.id,e])),n=(t,n,r=5,i=.12)=>{let a=n.x-t.x,o=n.z-t.z,s=Math.hypot(a,o),c=a/s,l=o/s,u=t.x+c*(t.r-2),d=t.z+l*(t.r-2),f=s-t.r-n.r+4,p=Math.max(8,Math.round(f/4)),m=(e,r,a)=>{let o=G(t.y,n.y,e)+Math.sin(Math.PI*e)*f*i;return[u+c*f*e-l*r,o+a,d+l*f*e+c*r]},h=r/2;e.sheet((e,t)=>m(t,(e-.5)*r,.35),2,p,f4,{kind:4,uv:(e,t)=>[e*r,t*f],flip:!0}),e.sheet((e,t)=>m(t,(e-.5)*r,-1-1.4*Math.sin(e*Math.PI)-4*(2*t-1)**4),3,p,f4,{kind:4,uv:(e,t)=>[e*r,t*f]});for(let t of[-1,1]){e.sheet((e,n)=>m(n,t*h,G(-1-4*(2*n-1)**4,.9,e)),1,p,f4,{kind:4,uv:(e,t)=>[t*f,e*3],flip:t>0});for(let n=0;n<=p;n++){let r=m(n/p,t*(h-.2),.35);e.box(r[0],r[1]+.8,r[2],.4,1.6,.4,f4),e.cyl(r[0],r[1]+1.6,r[2],.27,.1,.5,5,f4)}let n=[];for(let e=0;e<=p;e++){let r=m(e/p,t*(h-.2),1.4);n.push([r[0],r[1],r[2],.16])}e.tube(n,5,f4)}};n({x:0,z:322,y:216,r:6},t.south,9,.1),n(t.south,t.main,9,.1);for(let e of[`bell`,`drum`,`east`,`west`,`feast`,`mirror`,`north`])n(t.main,t[e]);n(t.south,t.bell),n(t.south,t.drum),n(t.bell,t.east),n(t.drum,t.west),n(t.feast,t.north),n(t.mirror,t.north),n(t.east,t.feast),n(t.west,t.mirror);for(let t of r0){let n=Math.round(t.r*1.7);for(let r=0;r<n;r++){let i=r/n*Math.PI*2,a=t.r-1.6;e.box(t.x+Math.cos(i)*a,t.y+.7,t.z+Math.sin(i)*a,.45,1.9,.45,f4)}}return e.geo()}var n3=class e{down;group=new V;lamps=[];lampMesh;lit;halls=[];colliders=[];static geos=null;constructor(t){this.down=t;let n=e.geos??={hall:S4(),tower:C4(),pavilion:w4(),lamp:T4(),grand:e3(),bridges:t3()},r=+!t,i=!t,a=t?`#define WIN vec3(.10, .85, .78)
`:`#define WIN vec3(1.15, .47, .115)
`,o=X({instanced:!0,snow:i,sky:r,frag:a+_4+`if (kind == 6.) { alb = vec3(.1); glow = vec3(2.6, 1.15, .36) * vI.x * (.85 + .15 * sin(uTime * 9. + vI.y * 80.)); }`}),s=(e,t)=>X({snow:i,sky:r,decl:`#ifndef INST
uniform vec4 uI;
#define vI uI
#endif`,uniforms:{uI:{value:[e,t,0,0]}},frag:a+_4}),c=new pr;t&&c.makeRotationX(Math.PI).premultiply(new pr().makeTranslation(0,34,0));let l=d_(t?8:7),u=new hi,d=(e,t,n)=>{let r=new lc(e,o,t.length),i=new Float32Array(t.length*4);t.forEach((e,t)=>{u.position.set(e.x,e.y,e.z),u.rotation.set(0,e.ry,0),u.scale.setScalar(e.s??1),u.updateMatrix(),r.setMatrixAt(t,c.clone().multiply(u.matrix)),i[t*4]=n(t),i[t*4+1]=l()});let a=e.clone(),s=new tc(i,4);return a.setAttribute(`iA`,s),r.geometry=a,r.frustumCulled=!1,this.group.add(r),{m:r,at:s}},f=[],p=[],m=[],h=[],g=Object.fromEntries(r0.map(e=>[e.id,e])),_=e=>Math.atan2(-e.x,-e.z);f.push({...g.feast,ry:_(g.feast),s:1.15},{...g.mirror,ry:_(g.mirror),s:1.15},{...g.north,ry:0,s:1.25}),p.push({...g.bell,ry:.4},{...g.drum,ry:-.4},{...g.east,ry:0,s:1.18},{...g.west,ry:0,s:1.18});for(let e of[-1,1])f.push({x:e*56,y:g.main.y,z:14,ry:-e*Math.PI/2,s:.55},{x:e*52,y:g.main.y,z:-34,ry:-e*1.1,s:.5}),m.push({x:e*40,y:g.main.y,z:54,ry:0,s:.95},{x:e*14,y:g.south.y,z:g.south.z+8,ry:0,s:.8}),p.push({x:e*27,y:g.main.y,z:-58,ry:0,s:.7});for(let e of[g.feast,g.mirror,g.north])for(let t of[-1,1])m.push({x:e.x+t*26,y:e.y,z:e.z+14,ry:0,s:.62});for(let e of r0){let t=Math.round(e.r/3.6);for(let n=0;n<t;n++){let r=(n+.5)/t*Math.PI*2;h.push({x:e.x+Math.cos(r)*(e.r-3.4),y:e.y,z:e.z+Math.sin(r)*(e.r-3.4),ry:r})}}for(let e=0;e<9;e++)for(let t of[-1,1])h.push({x:t*7.4,y:g.main.y,z:47+e*0+e*2.8,ry:0,s:1.1});this.halls.push(d(n.hall,f,()=>.35+l()*.65).at,d(n.tower,p,()=>.3+l()*.5).at),d(n.pavilion,m,()=>0);let v=d(n.lamp,h,()=>0);this.lampMesh=v.m,this.lit=v.at;let y=new z,b=new pr;h.forEach((e,t)=>{v.m.getMatrixAt(t,b),this.lamps.push({p:y.set(0,2.9,0).applyMatrix4(b).clone(),lit:0})});let x=new H(n.grand,s(1,.31));x.position.set(0,g.main.y,0),x.updateMatrix(),x.matrix.premultiply(c),x.matrixAutoUpdate=!1,this.group.add(x);let S=new H(n.bridges,s(0,0));S.matrix.copy(c),S.matrixAutoUpdate=!1,this.group.add(S);let C=c.clone().invert(),w=new z,T=(e,t,n,r,i,a,o,s=0)=>{let l=new z(e,t,n).applyMatrix4(c),u=Math.cos(r),d=Math.sin(r);this.colliders.push({c:l,r:Math.hypot(i,a,o),d:(r,c,l)=>{w.set(r,c,l).applyMatrix4(C);let f=w.x-e,p=w.y-t,m=w.z-n,h=f*u-m*d,g=f*d+m*u,_=s?1-s*W(p/a*.5+.5):1,v=Math.abs(h)-i*_,y=Math.abs(p)-a,b=Math.abs(g)-o*_;return Math.hypot(Math.max(v,0),Math.max(y,0),Math.max(b,0))+Math.min(Math.max(v,y,b),0)}})};for(let e of f){let t=e.s??1;T(e.x,e.y+7*t,e.z,e.ry,17*t,7*t,10*t),T(e.x,e.y+21*t,e.z,e.ry,19*t,8*t,12.5*t,.75)}for(let e of p){let t=e.s??1;T(e.x,e.y+21*t,e.z,e.ry,9*t,21*t,9*t,.3)}for(let e of m){let t=e.s??1;T(e.x,e.y+9.5*t,e.z,e.ry,6.5*t,3*t,6.5*t,.7)}let{A:E,B:D,h:O}=E4;T(0,232+O/2,-D,0,E,O/2,1.2),T(-E,232+O/2,0,0,1.2,O/2,D),T(E,232+O/2,0,0,1.2,O/2,D);for(let e of[-1,1])T(e*(E/2+5.4),232+O/2,D,0,E/2-5.4,O/2,1.2);T(0,232+O+17,0,0,E+7,15.5,D+7,.62),T(0,232+O+38,0,0,E-8,9,D-6,.85),this.colliders.push({c:new z(0,227,0).applyMatrix4(c),r:78,d:(e,t,n)=>{w.set(e,t,n).applyMatrix4(C);let r=Math.hypot(w.x,w.z);return Math.max(w.y-232,223-w.y,Math.abs(w.x)-E-12,Math.abs(w.z)-D-12,19-r)}})}touch(e,t,n,r){let i=!1;this.lamps.forEach((a,o)=>{a.lit===0?a.p.distanceToSquared(e)<t*t&&(a.lit=.01,r(o),i=!0):a.lit<1&&(a.lit=Math.min(1,a.lit+n*1.3),this.lit.setX(o,a.lit),i=!0)}),i&&(this.lit.needsUpdate=!0)}light(e,t=.01){let n=this.lamps[e];n&&n.lit===0&&(n.lit=t,this.lit.setX(e,t),this.lit.needsUpdate=!0)}lightAll(e=1){this.lamps.forEach((t,n)=>{t.lit=e,this.lit.setX(n,e)}),this.lit.needsUpdate=!0}setHalls(e){for(let t of this.halls){for(let n=0;n<t.count;n++)t.setX(n,e*(.4+.6*t.getY(n)));t.needsUpdate=!0}}},r3=class{m=new Map;on(e,t){let n=this.m.get(e);return n||this.m.set(e,n=new Set),n.add(t),()=>{n.delete(t)}}emit(e,t){this.m.get(e)?.forEach(n=>{try{n(t)}catch(t){console.error(e,t)}})}},i3=class{el;fwd=0;side=0;rise=0;boost=!1;lookX=0;lookY=0;touch=!1;enabled=!0;pad=!1;sense=1;invert=!1;hit={ping:!1,lamp:!1,map:!1,menu:!1,form:0,any:!1,skip:!1};keys=new Set;drag=null;stick=null;sx=0;sy=0;touches={up:!1,down:!1,boost:!1};padWas=[];active=0;constructor(e){this.el=e,addEventListener(`keydown`,e=>{(e.code===`Tab`||e.code===`Space`||e.code.startsWith(`Arrow`))&&e.preventDefault(),e.repeat||(this.keys.add(e.code),this.hit.any=!0,this.active++,e.code===`KeyE`&&(this.hit.ping=!0),e.code===`KeyF`&&(this.hit.lamp=!0),(e.code===`KeyM`||e.code===`Tab`)&&(this.hit.map=!0),e.code===`Escape`&&(this.hit.menu=!0),/^Digit[1-9]$/.test(e.code)&&(this.hit.form=+e.code[5]))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>{this.keys.clear(),this.drag=this.stick=null,this.sx=this.sy=0}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`mousemove`,t=>{document.pointerLockElement===e&&(this.lookX+=t.movementX*.0021,this.lookY+=t.movementY*.0021)}),e.addEventListener(`pointerdown`,t=>{this.hit.any=!0,this.active++,t.pointerType===`touch`?(this.touch=!0,e.setPointerCapture(t.pointerId),t.clientX<innerWidth*.42&&!this.stick?this.stick={id:t.pointerId,x:t.clientX,y:t.clientY}:this.drag||={id:t.pointerId,x:t.clientX,y:t.clientY,t:performance.now(),far:0}):document.pointerLockElement===e?(t.button===0&&(this.hit.ping=!0),t.button===2&&(this.hit.lamp=!0)):(this.enabled&&this.lock(),this.drag={id:t.pointerId,x:t.clientX,y:t.clientY,t:performance.now(),far:0})}),e.addEventListener(`pointermove`,t=>{if(this.stick?.id===t.pointerId){this.sx=W((t.clientX-this.stick.x)/62,-1,1),this.sy=W((t.clientY-this.stick.y)/62,-1,1);return}if(this.drag?.id!==t.pointerId||document.pointerLockElement===e)return;let n=t.clientX-this.drag.x,r=t.clientY-this.drag.y;this.drag.x=t.clientX,this.drag.y=t.clientY,this.drag.far+=Math.abs(n)+Math.abs(r),this.lookX+=n*.0046,this.lookY+=r*.0046});let t=e=>{this.stick?.id===e.pointerId&&(this.stick=null,this.sx=this.sy=0),this.drag?.id===e.pointerId&&(e.pointerType===`touch`&&this.drag.far<12&&performance.now()-this.drag.t<280&&(this.hit.ping=!0),this.drag=null)};e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t)}lock(){try{this.el.requestPointerLock()?.catch?.(()=>{})}catch{}}unlock(){document.pointerLockElement&&document.exitPointerLock()}button(e,t){this.touches[e]=t}update(){let e=(...e)=>+!!e.some(e=>this.keys.has(e)),t=e(`KeyW`,`ArrowUp`)-e(`KeyS`,`ArrowDown`)-this.sy,n=e(`KeyD`,`ArrowRight`)-e(`KeyA`,`ArrowLeft`)+this.sx,r=e(`Space`)-e(`KeyC`,`ControlLeft`,`KeyQ`);r+=+!!this.touches.up-!!this.touches.down;let i=!!e(`ShiftLeft`,`ShiftRight`)||this.touches.boost||this.touch&&Math.hypot(this.sx,this.sy)>.97,a=navigator.getGamepads?.().find(e=>e&&e.mapping===`standard`);if(this.pad=!!a,a){let e=e=>Math.abs(e)<.14?0:(e-Math.sign(e)*.14)/.86;n+=e(a.axes[0]),t-=e(a.axes[1]),this.lookX+=e(a.axes[2])*.042,this.lookY+=e(a.axes[3])*.034;let o=e=>!!a.buttons[e]?.pressed,s=e=>o(e)&&!this.padWas[e];r+=(a.buttons[7]?.value??0)-(a.buttons[6]?.value??0),i||=o(5)||o(4),s(0)&&(this.hit.ping=this.hit.any=!0),s(2)&&(this.hit.lamp=!0),(s(3)||s(8))&&(this.hit.map=!0),s(9)&&(this.hit.menu=!0),this.padWas=a.buttons.map(e=>e.pressed)}this.fwd=W(t,-1,1),this.side=W(n,-1,1),this.rise=W(r,-1,1),this.boost=i}take(){let e=this.lookX*this.sense,t=this.lookY*this.sense*(this.invert?-1:1);return this.lookX=this.lookY=0,[e,t]}clear(){let e=this.hit;e.ping=e.lamp=e.map=e.menu=e.any=e.skip=!1,e.form=0}},a3={snow:{air:[72e-5,70,170,1],fog:[0,0,0],slab:[-64,216,.06,1],slabCol:[0,0,0],moon:1,amb:1,aurora:.62,snow:.35,expo:1.35},crater:{air:[6e-4,190,150,1],fog:[5e-4,6e-4,.001],slab:[-64,216,.06,1],slabCol:[0,0,0],moon:1,amb:1,aurora:.55,snow:.25,expo:1.4},ice:{air:[.0052,0,100,0],fog:[.0016,.0088,.0125],slab:[0,0,0,0],slabCol:[0,0,0],moon:0,amb:0,aurora:0,snow:.05,expo:1.5},cave:{air:[.004,0,100,0],fog:[.0068,.0078,.0095],slab:[0,0,0,0],slabCol:[0,0,0],moon:0,amb:0,aurora:0,snow:0,expo:1.5},well:{air:[.0034,0,100,0],fog:[.0046,.003,.0024],slab:[0,0,0,0],slabCol:[0,0,0],moon:0,amb:0,aurora:0,snow:0,expo:1.5},cavern:{air:[.00125,0,100,0],fog:[.0135,.04,.05],slab:[-430,-384,.03,0],slabCol:[.03,.058,.066],moon:0,amb:0,aurora:0,snow:0,expo:1.85},rift:{air:[.0016,0,100,0],fog:[.0062,.0245,.029],slab:[-985,-900,.034,0],slabCol:[.008,.045,.046],moon:0,amb:0,aurora:0,snow:0,expo:1.85},gate:{air:[.0013,0,100,0],fog:[.0066,.029,.036],slab:[-985,-916,.017,0],slabCol:[.006,.042,.05],moon:0,amb:0,aurora:0,snow:0,expo:1.85},loop:{air:[.006,0,100,0],fog:[.005,.0022,.0014],slab:[0,0,0,0],slabCol:[0,0,0],moon:0,amb:0,aurora:0,snow:0,expo:1.5}},o3=[.2,.29,.46],s3=[.0022,.0055,.0165],c3=[.0055,.0165,.041],l3=[.019,.043,.079],u3=[.12,.18,.28],d3=[.011,.021,.043],f3=[.004,.0075,.0135],p3=class{zone=`snow`;below=0;storm=0;wind=new z(.6,-.1,.8);flakes=.3;dim=1;eyes=1;slabIs=new cr(-64,216,.06,1);fog=new Si(0,0,0);air=new cr(8e-4,70,170,1);forced=null;at(e){if(this.forced)return this.forced;let t=Math.hypot(e.x,e.z);return t<22&&e.y<224&&e.y>-192?`well`:e.y>_v(e.x,e.z)-14||t<330&&e.y>120?t<345&&e.y<470?`crater`:`snow`:Math.hypot((e.x-o0.x)/220,(e.z-o0.z)/210)<1&&e.y>-90?`ice`:e.y<-640&&e.x>418?`gate`:e.y<-432?`rift`:e.y<20&&t<520?`cavern`:`cave`}update(e,t,n=!1){this.zone=this.at(e);let r=a3[this.zone],i=n?1:K(1.5,t),a=n?1:K(3,t);this.below+=(+!r.moon-this.below)*a;let o=this.storm,s=this.air;s.x=G(s.x,r.air[0]+o*.0165,i),s.y=G(s.y,r.air[1]+o*400,i),s.z=r.air[2],s.w=G(s.w,r.air[3],a),Y.uAir.value.copy(s),this.fog.r=G(this.fog.r,r.fog[0]+o*.017,i),this.fog.g=G(this.fog.g,r.fog[1]+o*.03,i),this.fog.b=G(this.fog.b,r.fog[2]+o*.05,i),Y.uFog.value.copy(this.fog).multiplyScalar(this.dim);let c=this.slabIs;c.w===r.slab[3]&&Math.abs(c.x-r.slab[0])<1&&Math.abs(c.y-r.slab[1])<1?c.z=G(c.z,r.slab[2]*(1-o*.9),i):(c.z=Math.max(0,c.z-t*.12),(c.z<=0||n)&&c.set(r.slab[0],r.slab[1],n?r.slab[2]:1e-4,r.slab[3])),Y.uSlab.value.copy(c);let l=Y.uSlabCol.value;l.r=G(l.r,r.slabCol[0],i),l.g=G(l.g,r.slabCol[1],i),l.b=G(l.b,r.slabCol[2],i);let u=Y.uDay.value,d=(1-o*.72)*this.dim,f=(e,t,n,r)=>e.setRGB(G(t[0],n[0],u)*r,G(t[1],n[1],u)*r,G(t[2],n[2],u)*r);f(Y.uMoonCol.value,o3,[1.9,1.05,.56],d),f(Y.uSkyTop.value,s3,[.05,.13,.3],d),f(Y.uSkyMid.value,c3,[.3,.3,.42],d),f(Y.uSkyLow.value,l3,[.95,.45,.24],d),f(Y.uGlow.value,u3,[1.1,.6,.3],d),f(Y.uAmbUp.value,d3,[.12,.15,.24],d),f(Y.uAmbDown.value,f3,[.09,.06,.06],d),Y.uAurora.value=G(Y.uAurora.value,r.aurora*(1-o)*(1-u),i),this.flakes=G(this.flakes,r.snow+o*1.4,i),Y.uExpo.value=G(Y.uExpo.value,r.expo*G(1,.72,u)*this.eyes,i),Y.uSnow.value=1}},m3=`{ float rim = pow(1. - max(dot(n, v), 0.), 2.5); glow += alb * (uMoonCol * (.34 + .9 * rim * (.4 + .6 * n.y)) * uAir.w + uLampCol * vec3(.05, .055, .07) + uFog * (.55 + 1.5 * rim)); }`,h3={white:[.8,.8,.82],grey:[.2,.21,.25],horn:[.05,.05,.06],yellow:[.62,.4,.08],bars:1,size:1.35},g3=h3.white,_3=h3.grey,v3=h3.horn,y3=h3.yellow,b3=1;function x3(e,t,n,r,i,a,o,s,c){let l=Math.sin(i),u=Math.cos(i);e.sheet((e,i)=>{let c=(e-.5)*2,d=c*(o*(.55+.75*i)*Math.sqrt(Math.max(0,1-Math.max(0,(i-.72)/.28)**2.2))+.002),f=i*a;return[t+l*f+u*d,n-.028*c*c-.05*i*i*a+s*.003,r+u*f-l*d]},2,6,(e,t)=>{let n=.5+.5*Math.sin(t*a*34+s*2.1),r=W((t>.8?.75:0)*c+(n>.72?.62*b3:0)*c*(.35+.65*t));return[G(g3[0],_3[0],r),G(g3[1],_3[1],r),G(g3[2],_3[2],r)]},{flip:!0,j:(e,t)=>[t*a,0,e,0]})}var S3=class e{root=new V;body=new V;L;R;feet;tail;head;lamp=new V;fold=new V;flap=0;rate=0;tuck=0;spread=0;bank=0;bob=new z(0,-1,0);bobV=new z;flame={value:1};hue={value:0};size=1.35;constructor(e=h3){g3=e.white,_3=e.grey,v3=e.horn,y3=e.yellow,b3=e.bars,this.size=e.size,this.L=this.wing(1),this.R=this.wing(-1);let t=e.neck??0,n=e.bars.toFixed(2),r=X({double:!0,wrap:.6,gloss:.08,lines:.5,lamp:.36,decl:`float sc(vec2 q, out float tip, out float shaft){ float row = floor(q.y); q.x += .5 * mod(row, 2.); vec2 f = vec2(fract(q.x) - .5, fract(q.y)); float id = hash1(vec2(floor(q.x), row)); float e = f.y - (1. - 1.7 * f.x * f.x * 1.6); tip = smoothstep(.06, -.12, e); shaft = smoothstep(.13, .05, abs(f.x)) * smoothstep(.42, .62, f.y) * smoothstep(1., .86, f.y) * step(.3, id); return mix(.74, 1.08, smoothstep(.1, .85, f.y)) * mix(.7, 1., tip) * (.94 + .12 * id); }`.replace(/hash1/g,`h1_`).replace(`float sc`,`float h1_(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float sc`),frag:`{ float tip = 1., sh = 0., k = 1.; vec3 dark = vec3(${e.grey.map(e=>e.toFixed(3)).join(`,`)});
      if (vJ.x < -.5) { // the body: rows of small feathers, each with a dark arrow
        vec2 q = vec2(atan(op.x, op.y) * 5.73, op.z * 21.); k = sc(q, tip, sh); float up = smoothstep(-.3, .5, op.y * 6.); sh *= .85 * ${n}; alb = mix(alb, dark, sh * smoothstep(-.42, -.2, op.z)); n = normalize(n + vec3(0., 0., (tip - .5) * .3)); }
      else if (vJ.x > 1.5) { // the folded wing
        float a = vJ.y, t = vJ.z; if (t < .46) { k = sc(vec2(a * 8., t * 26.), tip, sh); alb = mix(alb, dark, (sh * .9 + (1. - tip) * .16) * ${n}); } else { float f = a * 8. + (t - .46) * 3.2; float r = fract(f); k = mix(.62, 1.05, smoothstep(0., .3, r)); float b = smoothstep(.4, .6, fract(t * 19. + r * .5)) * smoothstep(.1, .5, r); alb = mix(alb, dark, (b * .34 + smoothstep(.86, 1., t) * .7) * ${n}); n = normalize(n + vec3((r - .5) * .4, 0., 0.)); } }
      else { alb *= .86 + .28 * texture(uN3, op * 1.9).r; }
      if (vJ.x < -.5) k = mix(1., k, smoothstep(-.44, -.2, op.z)); alb *= k; }`+m3}),i=new T0;i.k=.07,i.c=g3;let a=[-1,0,0,0];i.cone([0,0,-.14],[0,.03,.34],.162,.08,{j:a}).cone([0,.03,.2],[0,.045,.56],.085,.035,{j:a}),i.egg([0,.045,-.02],[.14,.118,.26],{j:a}),i.cone([-.07,-.09,.1],[-.075,-.17,.17],.056,.026,{j:a}).cone([.07,-.09,.1],[.075,-.17,.17],.056,.026,{j:a}),i.cone([0,.03,-.22],[0,.085+t*.1,-.36-t],t?.1:.122,t?.055:.094,{j:a}),this.body.add(new H(ry(i,.028),r));let o=new Z;for(let e of[-1,1])o.sheet((t,n)=>{let r=G(-.24,.72,n),i=t*(G(2.05,.42,n**1.25)*(.55+.45*Math.min(1,n*7)))-.1*n,a=G(.192,.075,W((n-.08)*1.12)**.9)*(.8+.2*Math.min(1,n*9))+.012*Math.sin(t*3.1);return[e*(Math.sin(i)*a+.004),.025+Math.cos(i)*a*.98+.018*n,r]},14,26,g3,{flip:e>0,j:(e,t)=>[2,e,t,0]});this.fold.add(new H(o.geo(),r)),this.fold.visible=!1,this.body.add(this.fold);let s=new T0;s.k=.04,s.c=g3,s.egg([0,-.055,.05],[.094,.1,.1],{k:.06}).egg([0,-.11,.075],[.088,.08,.1],{k:.06}),s.egg([0,.004,0],[.098,.094,.118]).egg([0,.05,-.04],[.07,.04,.08]).cone([0,0,-.07],[0,-.008,-.112],.05,.038);for(let e of[-1,1])s.cone([e*.062,.05,-.098],[e*.088,.05,-.02],.015,.012,{c:g3,k:.02}).cone([e*.082,-.005,-.055],[e*.08,-.07,-.02],.016,.01,{c:_3,k:.02}).egg([e*.088,.02,-.055],[.02,.024,.03],{cut:!0,k:.012});if(s.cone([0,0,.03],[0,-.04,.12],t?.07:.092,t?.055:.1),e.face===`owl`){s.egg([0,0,-.05],[.14,.135,.09],{c:g3,k:.03});for(let e of[-1,1])s.ball([e*.058,.022,-.125],.034,{c:[.9,.62,.05],k:.004}).ball([e*.058,.022,-.146],.018,{c:[.01,.01,.01],k:.002})}if(e.face===`mask`){s.egg([0,-.01,-.1],[.13,.17,.05],{c:[.72,.72,.68],k:.01});for(let e of[-1,1])s.egg([e*.05,.03,-.147],[.03,.013,.012],{c:[.01,.01,.01],k:.003}).cone([e*.055,.01,-.15],[e*.062,-.12,-.125],.006,.009,{c:[.35,.02,.02],k:.002});s.egg([0,-.1,-.142],[.035,.014,.012],{c:[.01,.01,.01],k:.003})}this.head=new V,this.head.position.set(0,.125+t*.1,-.42-t),this.head.add(new H(ry(s,.012),X({wrap:.6,gloss:.06,lines:.5,lamp:.36,frag:`{ float st = texture(uN3, vec3(op.x * 7., op.y * 7., op.z * 1.6)).g; alb *= .84 + .3 * st; alb = mix(alb, vec3(${e.grey.map(e=>e.toFixed(3)).join(`,`)}), smoothstep(.6, .74, st) * smoothstep(-.03, .05, op.z) * smoothstep(-.05, .04, op.y) * .55 * ${n}); }`+m3})));let c=new Z,l=(e,t,n,r,i,a=0)=>c.lathe(e,t,n,Array.from({length:9},(e,t)=>[Math.sin(t/8*Math.PI)*r,-Math.cos(t/8*Math.PI)*r]),14,i,a);if(!e.face){for(let e of[-1,1])c.push(t=>t.makeRotationZ(-e*1.35).setPosition(e*.079,.02,-.06)),c.sheet((e,t)=>{let n=e*6.2832,r=t*6.2832;return[Math.cos(n)*(.0245+Math.cos(r)*.0055),Math.sin(r)*.0055+.004,Math.sin(n)*(.0245+Math.cos(r)*.0055)]},16,6,y3,{flip:!0}),c.pop(),l(e*.0755,.02,-.06,.0245,[.012,.008,.006]);let e=t?1.7:1;c.tube([[0,0,-.085,.036],[0,.003,-.115,.034],[0,-0,-.13-.004*e,.03]],12,y3),c.tube([[0,0,-.13-.002*e,.0295],[0,-.004,-.13-.026*e,.024],[0,t?-.008:-.02,-.13-.046*e,.0155],[0,t?-.012:-.045,-.13-.053*e,.003]],12,v3),c.tube([[0,-.022,-.1,.022],[0,-.026,-.13-.02*e,.014],[0,-.024,-.13-.034*e,.004]],9,v3)}this.head.add(new H(c.geo(),X({gloss:.85,wrap:.2}))),this.body.add(this.head);let u=new Z;for(let e of[-1,1]){u.tube([[.075*e,-.19,.19,.017],[.07*e,-.25,.25,.013],[.06*e,-.27,.3,.012]],5,y3);for(let t of[-.5,0,.5])u.tube([[.06*e,-.27,.3,.011],[(.06+t*.05)*e,-.3,.35,.009],[(.06+t*.07)*e,-.325,.345,.004]],4,y3)}this.feet=new H(u.geo(),X({gloss:.3})),this.feet.position.set(0,-.19,.19),this.feet.geometry.translate(0,.19,-.19),this.body.add(this.feet),this.tail=new V,this.tail.position.set(0,.04,.48);let d=new Z;for(let e=0;e<12;e++){let t=(e-5.5)/5.5;x3(d,t*.05,.012-Math.abs(t)*.012,0,t*.24,.52-Math.abs(t)*.06,.04,e%3,.9)}this.tail.add(new H(d.geo(),r)),this.body.add(this.tail),this.root.add(this.body),this.body.add(this.L.root,this.R.root);for(let e of[this.L,this.R])e.inner.material=r,e.outer.material=r;this.makeLamp(),this.root.scale.setScalar(this.size)}wing(e){let t=new Z,n=new Z,r=(t,n,r,i,a,o,s,c,l)=>x3(t,n*e,r,i,a*e,o,s*e,c,l);for(let e=0;e<13;e++){let n=e/12;r(t,.02+n*.62,0,.05-.1*Math.sin(n*2.4),G(-.12,.2,n),G(.36,.44,n),.046,e%3,.8)}for(let e=0;e<12;e++){let n=e/11;r(t,.02+n*.62,.02,-.01-.1*Math.sin(n*2.4),G(-.1,.18,n),.23,.045,e%3,.55)}for(let e=0;e<11;e++){let n=e/10;r(t,.02+n*.62,.036,-.06-.1*Math.sin(n*2.4),.1,.13,.044,e%2,.3)}t.tube([[0,.01,0,.058],[.2*e,.02,-.07,.046],[.42*e,.022,-.13,.036],[.65*e,.015,-.085,.03]],7,g3);for(let e=0;e<10;e++){let t=e/9;r(n,.02+t*.2,-.004*e,.02-t*.02,G(.24,1.22,t**.85),G(.46,.84,Math.sin(t*2)*.98),.043,e%3,1)}for(let e=0;e<8;e++){let t=e/7;r(n,.02+t*.2,.02,-.02-t*.02,G(.24,1.15,t),G(.24,.32,t),.042,e%3,.6)}n.tube([[0,.012,0,.032],[.12*e,.01,-.03,.026],[.26*e,0,-.02,.012]],6,g3);let i=new V,a=new V;i.position.set(.12*e,.07,-.1),a.position.set(.64*e,.012,-.08);let o=new H(t.geo()),s=new H(n.geo());return i.add(o,a),a.add(s),{root:i,hand:a,inner:o,outer:s,s:e}}makeLamp(){let e=new Z,t=[.42,.26,.09];e.cyl(0,-.125,0,.07,.078,.02,6,t,0,0,!0),e.cyl(0,.045,0,.09,.05,.028,6,t,0,0,!0),e.cyl(0,.073,0,.05,.012,.03,6,t,0,0,!0);for(let n=0;n<6;n++){let r=n/6*Math.PI*2;e.tube([[Math.cos(r)*.072,-.11,Math.sin(r)*.072,.007],[Math.cos(r)*.078,-.03,Math.sin(r)*.078,.006],[Math.cos(r)*.07,.05,Math.sin(r)*.07,.007]],4,t)}e.tube([[0,.1,0,.008],[.018,.122,0,.007],[0,.145,0,.007],[-.018,.122,0,.007],[0,.1,0,.007]],4,t),this.lamp.add(new H(e.geo(),X({gloss:.7})));let n=new Z;n.lathe(0,-.1,0,[[.02,0],[.052,.03],[.054,.09],[.03,.14]],10,[1,1,1]),this.lamp.add(new H(n.geo(),X({uniforms:{uF:this.flame,uH:this.hue},decl:`uniform float uF, uH;`,frag:`alb = vec3(.02); glow = mix(vec3(3.4, 1.5, .42), vec3(.35, 2.2, 1.7), uH) * uF * (.8 + .2 * sin(uTime * 13.) * sin(uTime * 7.3));`})));let r=new Z;r.tube([[0,0,0,.006],[0,-1,0,.006]],4,[.2,.08,.05]),this.cord=new H(r.geo(),X()),this.cord.frustumCulled=!1,this.lamp.children.forEach(e=>e.frustumCulled=!1)}cord;foot=new z;q=new vn;tmp=new z;static DOWN=new z(0,-1,0);update(e,t){let n=W((t.speed-.7)*1.2)*W(1-t.effort)*W(1-t.climb*3),r=W(-t.climb*1.7-.35)*W(t.speed-.6);this.tuck+=(r-this.tuck)*K(5,e);let i=t.perched?0:G(G(2.9,1.9,W(t.speed)),.12,Math.max(n*.94,this.tuck))+t.effort*1.4;this.rate+=(i-this.rate)*K(4,e),this.flap+=e*this.rate*Math.PI*2;let a=t.perched?0:G(.72,.14,Math.max(n,this.tuck))*(.75+.35*t.effort);this.spread+=((t.speed<.45?1:.2)-this.spread)*K(3,e);let o=Math.sin(this.flap),s=Math.sin(this.flap-.95);this.fold.visible=t.perched;for(let e of[this.L,this.R]){if(e.root.visible=!t.perched,t.perched)continue;e.root.scale.set(1,1,1),e.root.rotation.order=`XYZ`,e.root.position.x=.12*e.s;let n=.16+o*a*(o>0?1:.72)-this.tuck*.1;e.root.rotation.set(-.1*Math.cos(this.flap)*a,-e.s*(this.tuck*.85+.05),n*e.s),e.hand.rotation.set(0,-e.s*(this.tuck*.98+.12+.34*W(o)*a),(s*a*.75-.05)*e.s)}this.tail.scale.set(G(.75,1.9,this.spread*(1-this.tuck)),1,1),this.tail.rotation.set(-.12*this.spread+(t.perched?-.7:0),0,t.bank*-.3),this.body.position.y=t.perched?.09:-o*a*.075,this.body.rotation.x=t.perched?.95:G(.42*this.spread,0,W(t.speed)),this.head.rotation.x=-this.body.rotation.x*.9,this.bank=t.bank,this.feet.rotation.x+=((t.perched?-.1:t.speed<.3?0:1.15)-this.feet.rotation.x)*K(t.perched?30:4,e)}swing(t,n,r=.62){let i=this.tmp.set(-n.x*.055,-1,-n.z*.055-n.y*0).normalize();this.bobV.addScaledVector(i.sub(this.bob),34*t).multiplyScalar(Math.exp(-2.6*t)),this.bob.addScaledVector(this.bobV,t).normalize(),this.foot.set(0,-.3,.33),this.body.localToWorld(this.foot);let a=r*this.size;this.cord.position.copy(this.foot),this.q.setFromUnitVectors(e.DOWN,this.bob),this.cord.quaternion.copy(this.q),this.cord.scale.set(this.size,a-.14*this.size,this.size),this.lamp.position.copy(this.foot).addScaledVector(this.bob,a),this.lamp.quaternion.copy(this.q),this.lamp.scale.setScalar(this.size),Y.uLampPos.value.copy(this.lamp.position)}static rnd=d_(3)},C3={snow:`雪岭`,ice:`冰下`,palace:`天宫`,below:`倒悬`,abyss:`裂谷`,relic:`遗物`},w3=(e,t)=>t.map(([t,n,r,i,a])=>({id:t,g:e,n,t:r,c:i,form:a})),T3=[...w3(`snow`,[[`hut`,`猎户屋`,`灯油添满了，炕是冷的。门槛上的雪，十二年没人扫过。`,`出发的地方。`],[`flags`,`七面红旗`,`一人插一面。第七面插得最深，像是怕它倒。`,`峡谷里，一面接着一面。`],[`slide`,`白毛龙`,`山里人不说“雪崩”。他们说，是龙翻身。`,`峡谷尽头，它在你身后醒来。`],[`crows`,`索伦杆上的鸦`,`杆顶的锡斗里原本放着祭肉。如今斗空了，乌鸦还在等。`,`雪埋的屯子上空，有一团黑在转。`,`crow`],[`birch`,`看人的林子`,`白桦的疤长成眼睛的样子。哨声一响，它们一齐睁开。`,`西南的白桦林，在里面吹一声哨。`],[`tiger`,`山君`,`猎人绕着这道岭走了三代，没人说破：岭会呼吸。`,`西边有一道山岭，形状太像一只趴着的虎。`],[`snowmen`,`七个雪人`,`堆它们的人早就走了。你一背过身，它们就转过脸来。`,`东南的空地上，七个影子排成一圈。`],[`eighth`,`第八个雪人`,`刚才明明是七个。`,`再去看一次那些雪人。`],[`burial`,`风葬树`,`人睡在树上，离天近些。纸条响的时候，是他们翻身。`,`东南角有一棵挂满木匣的老树。`],[`plane`,`没有降落的飞机`,`仪表停在四点四十四分。无线电还亮着，里面有人数数。`,`冻瀑布以南，雪里露出一截铁翅膀。`],[`icefall`,`冻瀑布`,`它是一瞬间冻住的。所以那匹马还在往下跳。`,`东边断崖上挂着一整面冰。`],[`spring`,`鹤汤`,`整座山都冻着，只有这一池水记得地下有火。`,`东北方，雪里升起一根白汽。`],[`army`,`石人阵`,`三百六十个石人，全都面朝火山。最前排空着一个位置。`,`五峰背后的平地上站着许多人。`],[`fire`,`烽火台`,`最后一次点它，是为了告诉山外的人：别来。`,`北面的高台。你脚上正好有火。`],[`deer`,`角上长林的鹿`,`老鹿的角一年分一次杈。这一头，已经分成了一片林子。`,`西边的雪原上，有几盏慢慢移动的灯。`],[`wolves`,`追影子的狼`,`白得和雪分不开。它们不追你，只追你落在雪上的影子。`,`西北雪原，贴着地飞。`],[`bear`,`冬眠的山`,`雪包每过十一秒，叹一口气。`,`极西的林边，有个会冒白汽的雪包。`],[`ginseng`,`参娃`,`挖参的人要用红绳拴住它。它把红绳系在头上，当作花。`,`东边林子里，有个小红点躲着光走。`],[`fishing`,`冰上的钓座`,`椅子还在，鱼竿还在。线的那一头，绷得笔直。`,`东南的冰湖中央，有一盏没灭的马灯。`],[`altar`,`摘星坛`,`建它的人相信，天是可以走上去的。最后一级台阶，通向空气。`,`五峰里最高的那一座，峰顶。`],[`geese`,`缺了一只的雁阵`,`它们把那个位置空了十二年。你飞进去，队伍就齐了。`,`云海之上，听见雁叫就往上飞。`,`goose`],[`owl`,`没有声音的鸟`,`它从你头顶过去。你没听见，灯先听见了。`,`灭了灯，在林子里待一会儿。`,`owl`],[`dragon`,`秃尾巴老李`,`断了尾的黑龙，回来看过一次他娘的坟，就再也没走。`,`火山口的云层下面，有东西在绕着柱子游。`,`dragon`],[`grotto`,`画洞`,`墙上画着一支送葬的队伍。领路的，是一只脚上有灯的白鹰。`,`峡谷西侧，悬崖的下面，有个洞口。`],[`under`,`画底下的画`,`换一种光再看：白鹰不是在领路。它在把他们领回去。`,`带着犀角的光，回到最初的画洞。`]]),...w3(`ice`,[[`face`,`冰胎`,`山怀过一个孩子，没有生下来。它的心跳，比雪崩还慢。`,`西边冰川的裂缝里，往深处去。`],[`sleepers`,`悬眠阁`,`清兵，猎人，穿皮袄的，穿胶靴的。他们不是冻死的，他们在排队。`,`冰窟东侧，一条往下的走廊。`],[`ship`,`冰里的船`,`船头朝着山顶。那时候，海还在那么高的地方。`,`冰窟的顶上，抬头。`],[`mammoth`,`长毛的祖母`,`嘴里还含着一口草。花是黄的。`,`冰窟里，一双弯牙从墙里伸出来。`],[`silk`,`雪蚕`,`一匹能盖住月亮的绸子，它们织了一千年，还差一个角。`,`冰窟的角落挂着发光的线。`]]),...w3(`palace`,[[`guards`,`门神`,`一个睁眼，一个闭眼。闭眼的那个，才是在看你。`,`火山口南面的缺口，两边站着人。`],[`hall`,`天宫`,`盖它的人没留下名字，只留下一句话：给天上看的，要盖在地下。`,`火山口，云海正中。`],[`cranes`,`铜鹤`,`殿前十二只铜鹤。灯火一近，铜就想起自己会飞。`,`正殿前的台阶上。`],[`sphere`,`浑天仪`,`它转得很准。只是指的不是今天的天。`,`最北边的石台。`],[`bell`,`哑钟`,`撞它没有声音。要用哨声叫它。`,`东南的钟楼。`],[`drum`,`自己响的鼓`,`鼓皮是谁的，册子上写得很清楚。撕掉的正是那一页。`,`西南的鼓楼。`],[`feast`,`纸人宴`,`主位上放着八副碗筷。纸人不动，只是每次看，坐法都不一样。`,`东北的殿外，灯笼底下摆着酒席。`],[`mirror`,`照不见你的镜子`,`镜子里飞着一只鸟。它没有灯。它比你晚一步。`,`西北的石台上，立着一面大铜镜。`],[`centipede`,`雪蜈龙`,`它绕着柱子睡，一节一节都落了雪。九十九对脚里，有一对是人手。`,`西边那座楼的柱子上，缠着什么。`],[`ash`,`灰线`,`远看是一缕烟。烟不会躲开风，也不会跟着灯。`,`天宫东侧，有烟在逆风走。`],[`shadows`,`窗里的人`,`每扇窗后都有人影走过。推开门，屋里只有积了一寸的灰。`,`贴近正殿的窗，看一会儿。`],[`braziers`,`四方灯`,`四盏都亮了，中间的地就开了。`,`东南西北，四座石台上的大铜灯。`],[`hundred`,`百灯`,`点到第一百盏的时候，倒影里也亮了一百盏。`,`石灯只要你飞近，就会亮。`]]),...w3(`below`,[[`well`,`天井`,`往下看，是井。往上看，也是井。`,`正殿的地板打开以后。`],[`flip`,`倒悬宫`,`上面是给天看的。下面这座，是给住的。`,`井的另一头。`],[`mercury`,`银河`,`水银的河面照出一切，除了你的灯。`,`大窟的底下，有一条不起浪的河。`],[`boat`,`渡船`,`船上没有船夫。灯座上刻着一行小字：等鹰。`,`水银河上，有条小船在走。`],[`loop`,`死循环`,`你往前飞了很久，前面有一盏灯。那是你自己的灯。`,`大窟北壁有两个洞口。走左边那个。`],[`child`,`引路童`,`石头刻的小人，提着石头刻的灯笼。你一眨眼，他就走远了一步。`,`回廊里，跟着那个小小的背影。`],[`seven`,`宝库里的七个人`,`他们围着火堆坐着，火早灭了。每个人都看着空出来的第八个位置。`,`倒悬宫下方的石台上，有一堆灭了的火。`],[`king`,`十二臂王`,`十二只手，十一只握着东西。最后一只张开着，手心里有鹰的爪印。`,`大窟北面，王座。`],[`thousand`,`千灯壁`,`一盏灯是一个名字。你吹一声哨，他们一个一个答应。`,`大窟的东壁。在墙前吹哨。`],[`horn`,`犀角灯`,`古书上说：点燃犀角，能看见水底下的东西。没说它们也看得见你。`,`死循环的尽头。`],[`fish`,`盲鱼`,`它们在雾里游，以为这里还是海。`,`水银河上空，有成群的影子在漂。`],[`stars`,`地下的星`,`洞顶嵌着八千颗夜明珠，按的是人死那一夜的星图。`,`在倒悬宫外面，抬头看洞顶。`],[`tree`,`铜树`,`九根枝，九只鸟。传说里这样的树上有十个太阳，少的那一个，你带着。`,`大窟的西南，绿色的枝子。`]]),...w3(`abyss`,[[`masks`,`哭面枭`,`脸是人的脸，哭是人的哭，扑下来的时候，才是鸟。它们只认火光。`,`裂谷上段。灭了灯，再飞过去。`,`mask`],[`nine`,`九蜈抬棺`,`九条蜈龙抬着一口铜棺，在裂谷里走了一千年。棺材里，有人在敲。`,`裂谷中段，听见铁链声就抬头。`],[`chains`,`锁链桥`,`每一环都比你大。这么粗的链子，是用来拴什么的？`,`横过裂谷的那几根黑线。`],[`falls`,`往上流的瀑布`,`在这么深的地方，水也想回家。`,`裂谷东段的崖壁。`],[`bones`,`撑门的人`,`他用背抵着门，死了以后，也没有让开。`,`裂谷的尽头。看清楚那不是山。`],[`gate`,`铜阙`,`两百尺高，没有锁，没有门环。它不是用来进去的。`,`最深处。`],[`army2`,`阴兵`,`他们走得很齐。甲是旧的，脚步声比人晚半步。`,`门前的雾里。先点上犀角灯。`],[`slit`,`门缝`,`从那条缝里漏出来的，不是光。是黑得发亮的东西。`,`等门自己开。`],[`lantern`,`往下沉的天灯`,`人们把愿望写在灯上放走。有的愿望太重，就落到了这里。`,`裂谷西段的底部，有暖色的光点。`,`lantern`]]),...w3(`relic`,[[`watch`,`领队的怀表`,`“四点四十四分，哨响了第一遍。我说是风。”`,`七面旗之后，悬崖边的雪里。`],[`camera`,`摄影的相机`,`底片还能洗。合影里有八个人。我们是七个人上的山。`,`飞机残骸旁边。`],[`kit`,`医生的药箱`,`“七个人的脉都量过了。第八个，没有脉。”`,`冰窟的入口附近。`],[`tube`,`测绘的图筒`,`图上画着天宫，画了两遍。第二遍是倒着的。`,`钟楼和正殿之间，石台的边上。`],[`pot`,`炊事的铁锅`,`锅底刻着字：“今天又多做了一份。又吃完了。”`,`石人阵的空位旁边。`],[`flask`,`向导的酒壶`,`“我爹说过，这山里要是听见有人叫你，就学鸟叫。”`,`死循环里，墙角。`],[`glove`,`养鹰人的手套`,`虎口磨穿了。那是你的爪子磨的。`,`裂谷底，王道的尽头。`],[`eighth2`,`第八个人的灯`,`样式是一千年前的。灯座上的爪痕，和你脚上那只一模一样。`,`宝库里，空着的那个位置。`]])],E3=new Map(T3.map(e=>[e.id,e])),e6=class{c;where=new Map;constructor(e){this.c=e}get count(){return this.c.save.d.found.length}total=T3.length;has(e){return this.c.save.has(e)}find(e,t=null,n=!1){let r=E3.get(e);if(!r||this.has(e))return!1;let i=this.c;i.save.d.found.push(e),i.save.write(),n||(i.audio.play(r.g===`relic`?`relic`:`found`,{gain:.75,wet:.7,music:!0}),i.ui.found(r,this.count,this.total),r.form&&i.after(3.4,()=>i.ui.say(`按 ${t6[r.form]}，借它的翅膀。`,5)));let a=t??i.me.pos;return i.events.emit(`found`,{id:e,pos:a}),!0}},t6={falcon:1,crow:2,owl:3,goose:4,mask:5,lantern:6,dragon:7},n6=class extends S3{g=new V;t=0;constructor(){super(),this.root.clear();let e=new Z;e.lathe(0,-.7,0,[[.42,0],[.62,.35],[.7,.95],[.55,1.5],[0,1.75]],14,[1,.42,.13],0,.85),e.lathe(0,-.72,0,[[.44,0],[.44,.07]],14,[.2,.08,.04]),this.g.add(new H(e.geo(),X({double:!0,frag:`glow *= (.4 + 1.1 * smoothstep(.9, -.5, op.y)) * (.9 + .1 * sin(uTime * 11.)); float w = smoothstep(.03, .0, abs(fract(atan(op.x, op.z) * 1.91) - .5) - .44); glow *= .55 + .45 * w;`}))),this.root.add(this.g),this.root.scale.setScalar(1),this.lamp.scale.setScalar(0)}update(e,t){this.t+=e,this.g.rotation.set(-this.root.rotation.x+.12*Math.sin(this.t),this.t*.3,-this.root.rotation.z+.1*Math.sin(this.t*1.3)),this.g.position.y=.1*Math.sin(this.t*1.7)}swing(){this.lamp.visible=this.cord.visible=!1,Y.uLampPos.value.copy(this.root.position)}},r6=class extends S3{seg=[];trail=[];grp=new V;constructor(){super(),this.root.clear();let e=new Z,t=[.03,.037,.045],n=[.46,.41,.32];e.tube([[0,0,.4,.2],[0,.05,.1,.27],[0,.06,-.2,.25],[0,0,-.5,.17],[0,-.03,-.8,.13],[0,-.04,-.92,.04]],9,t);for(let t of[-1,1])e.tube([[t*.12,.2,0,.05],[t*.24,.45,.25,.035],[t*.25,.65,.55,.008]],5,n),e.tube([[t*.19,.35,.14,.025],[t*.4,.45,.2,.006]],4,n),e.tube([[t*.1,0,-.86,.02],[t*.45,.08,-.6,.014],[t*.7,.02,0,.004]],4,n),e.lathe(t*.15,.13,-.33,[[.05,0],[0,.05]],6,[1.4,.9,.2],0,2);this.root.add(new H(e.geo(),X({gloss:.7})));let r=new Z;r.tube([[0,0,-.32,.2],[0,0,0,.26],[0,0,.32,.2]],9,t),r.tube([[0,.2,.05,.06],[0,.45,.24,.008]],4,[.07,.08,.09]);let i=r.geo(),a=X({gloss:.75,frag:`alb *= .6 + 1.2 * step(.5, fract(op.z * 6. + atan(op.x, op.y) * 1.5));`});for(let e=0;e<26;e++){let e=new H(i,a);e.frustumCulled=!1,this.seg.push(e),this.grp.add(e)}for(let e=0;e<160;e++)this.trail.push(new z(0,-9999,0));this.lamp.add(this.grp),this.size=1.1}update(){}swing(e,t){super.swing(e,t,.5);let n=this.trail,r=this.root.position;n[0].distanceTo(r)>40&&n.forEach((e,t)=>e.set(r.x,r.y,r.z+t*.2)),n[0].distanceTo(r)>.2&&n.unshift(n.pop().copy(r));let i=0,a=0,o=this.lamp;o.updateMatrixWorld(!0),this.seg.forEach((e,t)=>{let r=.5+t*.5;for(;i<n.length-2&&a<r;)a+=n[i].distanceTo(n[i+1]),i++;let s=n[i],c=n[Math.max(0,i-2)],l=Y.uTime.value*5-t*.45;e.position.set(s.x+Math.sin(l)*.12,s.y+Math.cos(l*.8)*.14,s.z),o.worldToLocal(e.position),this.tmp2.copy(c),o.worldToLocal(this.tmp2),this.tmp2.distanceToSquared(e.position)>1e-4&&(e.up.set(0,1,0),e.lookAt(this.tmp2.applyMatrix4(o.matrixWorld)),e.rotateY(Math.PI)),e.scale.setScalar(1-(t/26)**2*.85)})}tmp2=new z},i6={falcon:{name:`海东青`,line:``,cruise:19,fast:46},crow:{name:`乌鸦`,line:`没人会多看乌鸦一眼。`,cruise:21,fast:44,look:{white:[.02,.021,.026],grey:[.03,.032,.04],horn:[.02,.02,.02],yellow:[.03,.03,.03],bars:0,size:1.15}},owl:{name:`雪鸮`,line:`夜里，它比你看得清。`,cruise:16,fast:38,look:{white:[.84,.84,.83],grey:[.12,.1,.08],horn:[.03,.03,.03],yellow:[.6,.55,.45],bars:.6,size:1.6,face:`owl`}},goose:{name:`大雁`,line:`它认得很远的路。`,cruise:24,fast:52,look:{white:[.27,.23,.19],grey:[.08,.07,.06],horn:[.05,.04,.03],yellow:[.5,.2,.05],bars:.3,size:1.6,neck:.42}},mask:{name:`哭面枭`,line:`它们不会扑自己人。`,cruise:20,fast:48,look:{white:[.05,.045,.055],grey:[.02,.02,.025],horn:[.02,.02,.02],yellow:[.04,.04,.04],bars:.2,size:1.7,face:`mask`}},lantern:{name:`天灯`,line:`飞得慢。照得远。`,cruise:12,fast:27,make:()=>new n6},dragon:{name:`黑龙`,line:`云是它的路。`,cruise:26,fast:66,make:()=>new r6}},a6=class{c;now=`falcon`;made=new Map;constructor(e){this.c=e,this.made.set(`falcon`,e.me.bird)}has(e){return e===`falcon`||T3.some(t=>t.form===e&&this.c.journal.has(t.id))}key(e){let t=Object.keys(t6).find(t=>t6[t]===e);t&&(this.has(t)?this.take(t):this.c.ui.say(`还没有见过它。`,1.8))}take(e,t=!1){if(e===this.now)return;let n=this.c,r=i6[e],i=n.me.bird,a=this.made.get(e);a||(a=r.make?r.make():new S3(r.look??h3),this.made.set(e,a)),n.scene.remove(i.root,i.lamp,i.cord),n.scene.add(a.root,a.lamp,a.cord),a.flame.value=i.flame.value,n.me.bird=a,n.me.cruise=r.cruise,n.me.fast=r.fast,this.now=e,n.me.camDist=e===`dragon`?9.5:e===`lantern`?7.5:6.6,t||(n.puffs.burst(n.me.pos,26,5,1.1,.24,[1.4,.85,.35]),n.puffs.burst(n.me.pos,8,3,1,1.4,[.5,.55,.6],!0),n.audio.play(`boost`,{gain:.6,rate:1.3}),n.ui.say(r.name+(r.line?`。`+r.line:``),2.6),n.events.emit(`form`,{id:e}))}update(e){let t=this.now===`owl`&&this.c.env.zone!==`loop`?1.5:1;this.eyes+=(t-this.eyes)*K(1.5,e)}eyes=1},$=(e,t,n)=>new z(e,t,n),o6=()=>{let e=[],t=n0.map(e=>Math.atan2(e.x,-e.z)).sort((e,t)=>e-t);t.forEach((n,r)=>{let i=(n+(r+1<t.length?t[r+1]:t[0]+Math.PI*2))/2;for(let[t,n]of[[330,400],[560,470],[820,470]])e.push($(Math.sin(i)*t,n,-Math.cos(i)*t))});for(let t of r0)t.id!==`main`&&e.push($(t.x,325,t.z),$(t.x*.62,268,t.z*.62));e.push($(0,380,0),$(0,250,130),$(0,241,96),$(0,241,62),$(0,240,34),$(0,238,6),$(0,200,0),$(0,110,0),$(0,20,0),$(0,-80,0),$(0,-178,0),$(0,-205,0));for(let t=0;t<8;t++){let n=t/8*Math.PI*2;e.push($(Math.sin(n)*250,-330,Math.cos(n)*230))}e.push($(0,-330,90),$(-90,-298,-300),$(-90,-300,-365),$(90,-298,-300),$(90,-300,-365),$(90,-300,-404),$(0,-350,-110),$(60,-380,-60),$(60,-440,a0(60)),$(60,-520,a0(60)));for(let[t,n]of[[80,-640],[150,-720],[240,-770],[330,-800],[420,-830],[500,-880],[560,T1+40],[608,T1+26]])e.push($(t,n,a0(t)));let n=J.glacier;e.push($(n[0]-60,280,n[1]+50),$(n[0]-40,200,n[1]+34),$(n[0]-12,104,n[1]+14),$(n[0]+24,62,n[1]-18),$(o0.x-60,40,o0.z+52),$(o0.x,44,o0.z),$(o0.x+84,6,o0.z-34),$(-520,-34,160),$(-468,-96,96),$(-436,-170,20),$(-392,-224,-20),$(-300,-260,-20));let r=J.grotto;return e.push($(r[0]+6,58,r[1]-30),$(r[0],60,r[1]),$(r[0]+4,60,r[1]+30),$(r[0]+8,66,r[1]+58),$(r[0]+8,210,r[1]+90)),e},s6=620,c6=class{world;way=null;left=0;goal=null;at=$(0,0,0);wait=0;n=o6();link=this.n.map(()=>[]);job=0;cost=[];from=[];old=$(0,0,0);constructor(e){this.world=e}clear(e,t,n=1.3,r=5){let i=t.x-e.x,a=t.y-e.y,o=t.z-e.z,s=Math.hypot(i,a,o),c=s-r;for(let t=1.5,r=0;t<c&&r<700;r++){let r=this.world.reach(e.x+i*t/s,e.y+a*t/s,e.z+o*t/s);if(r<n)return!1;t+=Math.max(.7,r*.72)}return!0}aim(e){e?this.goal&&this.old.equals(e)||(this.goal=e,this.old.copy(e),this.from=[],this.wait=0,this.solve()):(this.goal=this.way=null,this.left=0)}solve(){let e=this.n,t=this.goal;if(!t)return;this.from.length||(this.from=e.map(e=>{let n=e.distanceTo(t);return n<s6&&this.clear(e,t,1.6,7)?n:1/0}));let n=this.cost=this.from.slice(),r=e.map(()=>!1);for(;;){let t=-1;for(let i=0;i<e.length;i++)!r[i]&&n[i]<1/0&&(t<0||n[i]<n[t])&&(t=i);if(t<0)break;r[t]=!0;for(let r=0;r<e.length;r++){let e=this.link[t][r];e&&n[t]+e<n[r]&&(n[r]=n[t]+e)}}}learn(e){let t=this.n,n=t.length,r=n*n;if(this.job>=r)return;let i=performance.now();for(;this.job<r&&performance.now()-i<e;){let e=Math.floor(this.job/n),r=this.job%n;if(this.job++,r<=e)continue;let i=t[e].distanceTo(t[r]);i<s6&&this.clear(t[e],t[r],1.6,0)&&(this.link[e][r]=this.link[r][e]=i)}this.job>=r&&(this.solve(),this.wait=0)}update(e,t,n){if(this.world.elsewhere){this.goal&&(this.way=this.at.copy(this.goal),this.left=t.distanceTo(this.goal));return}if(this.learn(n?1.2:8),!this.goal||(this.wait-=e)>0)return;this.wait=.3;let r=this.goal,i=t.distanceTo(r);if(this.job<this.n.length**2||i<9||i<900&&this.clear(t,r)){this.way=this.at.copy(r),this.left=i;return}let a=[];this.n.forEach((e,n)=>{if(this.cost[n]===1/0)return;let r=e.distanceTo(t);r>6&&r<1100&&a.push({i:n,d:r,k:r*.96+this.cost[n]})}),a.sort((e,t)=>e.k-t.k);for(let e=0;e<a.length&&e<26;e++)if(this.clear(t,this.n[a[e].i])){this.way=this.at.copy(this.n[a[e].i]),this.left=a[e].d+this.cost[a[e].i];return}let o=$(t.x,t.y+70,t.z);t.y<640&&this.clear(t,o,1,0)?this.way=this.at.copy(o):a.length?(a.sort((e,t)=>e.d-t.d),this.way=this.at.copy(this.n[a[0].i]),this.left=a[0].d+this.cost[a[0].i]):(this.way=this.at.copy(r),this.left=i)}},l6=new z(0,1,0),u6=class{world;events;pos=new z;vel=new z;yaw=0;pitch=0;byaw=0;bpitch=0;bank=0;bird=new S3;lampOn=!0;flame=1;horn=0;hornWanted=!1;perched=null;still=0;radius=.75;cruise=19;fast=46;frozen=!1;tied=!1;boosting=0;shove=new z;camDist=8.8;camKick=0;shake=0;fwd=new z(0,0,-1);camPos=new z;camReady=!1;fov=60;n=new z;a=new z;b=new z;q=new vn;lastBump=0;wasBoost=!1;jam=0;jamAt=new z;hitWall=0;round=new z;roundT=0;safe=new z;safeT=0;wall=new z;hidden=!1;roll=0;posts=[];leftAt=0;onPerch=null;constructor(e,t){this.world=e,this.events=t}put(e,t,n,r=0,i=0){this.pos.set(e,t,n),this.vel.set(0,0,0),this.yaw=this.byaw=r,this.pitch=this.bpitch=i,this.camReady=!1,this.perched=null,this.shove.set(0,0,0),this.safe.set(e,t,n),this.jam=0,this.jamAt.set(e,t,n)}update(e,t,n){let[r,i]=t.take();this.frozen||(this.yaw-=r,this.pitch=W(this.pitch-i,-1.45,1.3));let a=Math.cos(this.pitch),o=this.fwd.set(-Math.sin(this.yaw)*a,Math.sin(this.pitch),-Math.cos(this.yaw)*a),s=t.enabled&&!this.frozen,c=s?t.fwd:0,l=s?t.side:0,u=s?t.rise:0,d=s&&t.boost&&(c>0||Math.abs(l)+Math.abs(u)<.1);if(this.perched&&(s&&!this.tied&&(c>.1||u>.1||d)?(this.perched=null,this.leftAt=n,this.vel.set(0,5,0).addScaledVector(o,6)):(this.pos.lerp(this.perched,K(4,e)),this.vel.multiplyScalar(Math.exp(-6*e)))),!this.perched){this.boosting+=(+!!d-this.boosting)*K(d?2.4:1.4,e);let r=o.y<0?1+.75*-o.y*(.45+.55*this.boosting):1-.34*o.y,i=(c>0?c:c*.5)*G(this.cruise,this.fast,this.boosting)*r,a=this.boosting>.5&&c<=0&&s&&t.boost?this.fast*.8*r:i;this.a.copy(o).multiplyScalar(a),this.b.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),this.a.addScaledVector(this.b,l*this.cruise*.72),this.a.y+=u*this.cruise*.72;let f=Math.abs(c)+Math.abs(l)+Math.abs(u)>.05||d;this.vel.lerp(this.a,K(f?1.9:1.15,e)),this.vel.addScaledVector(this.shove,e),this.shove.multiplyScalar(Math.exp(-2.2*e));let p=Math.hypot(this.pos.x,this.pos.z);if(p>1230&&!this.world.elsewhere){let t=u_(C1-70,C1+40,p)*60*e;this.vel.x-=this.pos.x/p*t,this.vel.z-=this.pos.z/p*t}this.pos.y>900&&!this.world.elsewhere&&(this.vel.y-=(this.pos.y-900)*.4*e);let m=Math.max(1,Math.ceil(this.vel.length()*e/.45));for(let t=0;t<m;t++){this.pos.addScaledVector(this.vel,e/m);let t=this.world.solid(this.pos.x,this.pos.y,this.pos.z);if(t<this.radius){this.world.normal(this.pos.x,this.pos.y,this.pos.z,this.n),this.pos.addScaledVector(this.n,Math.min(1.6,this.radius-t));let e=this.vel.dot(this.n);e<0&&(this.vel.addScaledVector(this.n,-e*1.12),Math.abs(this.n.y)<.65&&o.dot(this.n)<-.45&&(this.hitWall=.25,this.wall.copy(this.n)),e<-7&&n-this.lastBump>.3&&(this.lastBump=n,this.shake=Math.min(1,-e/40),this.events.emit(`bump`,{speed:-e,pos:this.pos})))}}this.unstick(e,f&&s),d!==this.wasBoost&&(this.wasBoost=d,d&&this.events.emit(`boost`,{on:!0}))}if(!this.perched&&s&&!d&&n-this.leftAt>2.4&&this.vel.lengthSq()<170)for(let e=0;e<this.posts.length;e++){let t=this.posts[e].p;if(t.distanceToSquared(this.pos)<7.5){this.perched=t.clone(),this.vel.set(0,0,0),this.onPerch?.(e);break}}let f=this.vel.length();this.still=f<1.6?this.still+e:0;let p=this.yaw-this.byaw;p-=Math.round(p/(Math.PI*2))*Math.PI*2;let m=K(7,e);this.byaw+=p*m,this.bpitch+=(W(f>2?Math.asin(W(this.vel.y/f,-1,1))*.75+this.pitch*.25:0,-1.4,1.1)-this.bpitch)*K(5,e);let h=W(p*2.4-(this.perched?0:l*.55),-1.15,1.15);this.bank+=(h-this.bank)*K(5,e);let g=this.bird;g.root.position.copy(this.pos),g.root.rotation.set(this.bpitch,this.byaw,this.bank,`YXZ`),g.root.visible=g.lamp.visible=g.cord.visible=!this.hidden,g.update(e,{speed:f/this.cruise,climb:f>3?this.vel.y/f:0,bank:this.bank,effort:this.boosting*W(1+o.y*2),vel:this.vel,perched:!!this.perched}),g.root.updateMatrixWorld(!0),g.swing(e,this.vel,this.perched?.3:.62);let _=this.lampOn?this.flame:0;this.horn+=(+!!this.hornWanted-this.horn)*K(4,e);let v=1+.07*Math.sin(n*11)*Math.sin(n*6.1);g.flame.value+=(_*v-g.flame.value)*K(9,e),g.hue.value=this.horn;let y=+g.flame.value;Y.uLampCol.value.setRGB(G(2.7,.35,this.horn)*y,G(1.32,1.9,this.horn)*y,G(.44,1.5,this.horn)*y),Y.uGhost.value=this.horn*_}unstick(e,t){let n=this.pos,r=this.world,i=(e,t)=>r.solid(n.x+this.wall.x*1.2+e.x*t,n.y+this.wall.y*1.2+e.y*t,n.z+this.wall.z*1.2+e.z*t);if((this.safeT-=e)<0&&(this.safeT=.7,r.solid(n.x,n.y,n.z)>2.6&&this.safe.copy(n)),this.hitWall-=e,this.roundT-=e,!t||n.distanceToSquared(this.jamAt)>6?(this.jam=0,this.jamAt.copy(n)):this.jam+=e,t&&this.hitWall>0&&(this.jam>.35||this.roundT>0)){if(this.roundT<=0||i(this.round,5)<1.2){let e=this.wall,t=new z(e.z,0,-e.x).normalize(),n=[[l6,1.25],[t,1],[t.clone().negate(),1],[new z(0,-1,0),.6]],r=-1e9;for(let[e,t]of n){let n=Math.min(i(e,5),6)*t+Math.min(i(e,14),9)*t+this.fwd.dot(e)*3;n>r&&(r=n,this.round.copy(e))}}this.roundT=.9,this.vel.addScaledVector(this.round,30*e)}if(this.jam>3.2){let t=new z,i=new z(0,1,0),a=-1e9;for(let e=0;e<26;e++){let o=1-e/25*2,s=Math.sqrt(1-o*o),c=e*2.4;t.set(Math.cos(c)*s,o,Math.sin(c)*s);let l=r.solid(n.x+t.x*3,n.y+t.y*3,n.z+t.z*3)+r.solid(n.x+t.x*7,n.y+t.y*7,n.z+t.z*7);l>a&&(a=l,i.copy(t))}this.vel.addScaledVector(i,60*e)}if((this.jam>6||r.solid(n.x,n.y,n.z)<-4)&&this.safe.lengthSq()>0){this.jam=0;let{yaw:e,pitch:t}=this;this.put(this.safe.x,this.safe.y,this.safe.z,e,t)}}jump(e){this.camPos.z+=e,this.bird.root.position.z+=e,this.bird.lamp.position.z+=e,this.bird.cord.position.z+=e,Y.uLampPos.value.z+=e}camera(e,t,n){let r=this.fwd,i=this.vel.length(),a=this.camDist+W(i/46)*1.6+this.camKick,o=this.a.copy(this.pos).addScaledVector(r,-a).addScaledVector(l6,1.9+W(-r.y)*.8);this.b.copy(this.pos).addScaledVector(l6,.7);let s=o.x-this.b.x,c=o.y-this.b.y,l=o.z-this.b.z,u=Math.hypot(s,c,l),d=1;for(let e=.6;e<u;){let t=this.world.solid(this.b.x+s*e/u,this.b.y+c*e/u,this.b.z+l*e/u);if(t<.42){d=Math.max(.12,(e-.3)/u);break}e+=Math.max(.3,t*.7)}o.set(this.b.x+s*d,this.b.y+c*d,this.b.z+l*d),this.camReady?(this.camPos.addScaledVector(this.vel,t),this.camPos.lerp(o,K(d<.98?16:8.5,t))):(this.camPos.copy(o),this.camReady=!0),e.position.copy(this.camPos),this.shake=Math.max(0,this.shake-t*1.4);let f=this.shake*this.shake*.5,p=performance.now()/1e3;e.position.x+=Math.sin(p*61)*f,e.position.y+=Math.sin(p*47+1)*f,e.rotation.set(this.pitch,this.yaw,this.roll+this.bank*.09+Math.sin(p*53)*f*.02,`YXZ`),this.fov+=(60+17*u_(20,74,i)-this.fov)*K(3,t),e.fov=this.fov*(e.aspect<1?1.25:1),e.updateProjectionMatrix(),e.updateMatrixWorld(),this.q}},d6=class{c;slots=[];byId=new Map;wait=0;constructor(e){this.c=e,e.events.on(`ping`,()=>{for(let t of this.slots)if(t.on&&t.live){let n=t.t.at.distanceTo(e.me.pos);t.live.heard?.(n),t.t.ping&&n<t.t.r&&(!t.live.ready||t.live.ready())&&this.find(t,.9)}})}add(...e){for(let t of e){let e={t,live:null,on:!1,held:0};this.slots.push(e),this.byId.set(t.id,e),t.entry!==null&&this.c.journal.where.set(t.entry??t.id,t.at)}}get(e){return this.byId.get(e)?.live??null}thing(e){return this.byId.get(e)?.t??null}find(e,t=0){let n=e.t.entry??e.t.id;e.t.entry===null||this.c.journal.has(n)||(t?this.c.after(t,()=>this.c.journal.find(n,e.t.at)):this.c.journal.find(n,e.t.at))}show(e,t){if(e.on===t||!e.live)return;e.on=t;let{scene:n,over:r,lamps:i,world:a}=this.c,o=e.live;for(let e of o.solid??[])t?n.add(e):n.remove(e);for(let e of o.glow??[])t?r.add(e):r.remove(e);for(let e of o.lamps??[])t?i.all.push(e):i.drop(e);for(let e of o.walls??[])if(t)a.colliders.push(e);else{let t=a.colliders.indexOf(e);t>=0&&a.colliders.splice(t,1)}}update(e,t,n){let{me:r,journal:i}=this.c,a=n>.5;this.wait-=e;for(let n of this.slots){let o=n.t,s=o.at.distanceTo(r.pos),c=Math.min(s,o.at.distanceTo(t)),l=(o.under===`both`||!!o.under===a)&&(!o.when||o.when())&&c<o.see*(n.on?1.08:1);if(l&&!n.live){if(this.wait>0&&s>60)continue;let e=performance.now();n.live=o.make(this.c);let t=performance.now()-e;this.wait=.05+t/200,t>60&&console.log(`slow to make`,o.id,Math.round(t))}if(this.show(n,l),n.on&&(n.live.update?.(e,s),o.r>0&&!o.ping&&s<o.r&&!i.has(o.entry??o.id)&&o.entry!==null)){let t=r.fwd;(((o.at.x-r.pos.x)*t.x+(o.at.y-r.pos.y)*t.y+(o.at.z-r.pos.z)*t.z)/Math.max(s,1)>.45||s<o.r*.28)&&(!o.horn||r.horn>.6)&&(!n.live.ready||n.live.ready())?(n.held+=e,n.held>(o.hold??.6)&&this.find(n)):n.held=Math.max(0,n.held-e)}}}},f6=`xuexia-tiangong.save.v1`,p6=`xuexia-tiangong.settings.v1`,m6=()=>({v:1,stage:`intro`,found:[],heard:[],flags:{},pos:[0,0,0,0],seen:``,lamps:[],time:0,perch:0}),h6=class{d=m6();set={master:.8,music:.7,sound:.9,sense:1,invert:!1,tier:`auto`,gentle:!1};off=!1;returning=!1;constructor(){try{let e=localStorage.getItem(f6);if(e){let t=JSON.parse(e);t?.v===1&&(this.d={...m6(),...t},this.returning=![`intro`,`perch`,`gorge`,`slide`,`leap`].includes(this.d.stage))}let t=localStorage.getItem(p6);t&&(this.set={...this.set,...JSON.parse(t)})}catch{}}write(){if(!this.off)try{localStorage.setItem(f6,JSON.stringify(this.d))}catch{}}writeSettings(){try{localStorage.setItem(p6,JSON.stringify(this.set))}catch{}}wipe(){this.d=m6(),this.returning=!1;try{localStorage.removeItem(f6)}catch{}}has(e){return this.d.found.includes(e)}flag(e){return this.d.flags[e]??0}},g6=Q(40,0,1120),_6=Q(90,-300,-410),v6=e0.map(()=>0);for(let e=1;e<e0.length;e++)v6[e]=v6[e-1]+Math.hypot(e0[e][0]-e0[e-1][0],e0[e][2]-e0[e-1][2]);var y6=e=>{let t=1e9,n=0;for(let r=0;r+1<e0.length;r++){let i=e0[r],a=e0[r+1],o=a[0]-i[0],s=a[2]-i[2],c=W(((e.x-i[0])*o+(e.z-i[2])*s)/(o*o+s*s)),l=Math.hypot(e.x-i[0]-o*c,e.z-i[2]-s*c);l<t&&(t=l,n=v6[r]+c*Math.hypot(o,s))}return n},b6=(e,t)=>{let n=0;for(;n<e0.length-2&&v6[n+1]<e;)n++;let r=(e-v6[n])/(v6[n+1]-v6[n]);return t.set(G(e0[n][0],e0[n+1][0],r),G(e0[n][1],e0[n+1][1],r),G(e0[n][2],e0[n+1][2],r))},x6=class{c;stage;target=null;gate=0;march=0;loop=null;slow=1;fade=1;fadeTo=1;fadeRate=1;t=0;cool=0;outT=0;calls=0;wave=-200;still=0;threat=0;threatIn=0;last=0;said=new Set;asleep=0;flash=0;lead=0;fell=0;lost=0;best=1e9;callIn=0;dark=0;due=0;kind=0;fails=0;gateT=0;pick=0;shot=null;stones=[];master=null;birdOver=null;owlWait=0;constructor(e){this.c=e,this.stage=e.save.d.stage;let{me:t,whistle:n}=e,r=(e,n)=>t.posts.push({p:e,name:n});r(Q(g6.x,Sv(g6.x,g6.z,180)+3.85,g6.z),`猎户屋`),r(iy(0,786,4),`断崖`),r(Q(0,220.4,176),`南台`),r(Q(24,236,14),`天井边`),r(iy(J.hamlet[0]+8,J.hamlet[1]-6,4),`屯子`),r(iy(J.spring[0]-34,J.spring[1],4),`鹤汤`),r(iy(J.deer[0],J.deer[1],4),`鹿原`),r(iy(J.army[0],J.army[1],4),`石人阵`),r(Q(-14,-196,34),`倒悬宫`),r(C2,`掌心`),r(E2.clone().add(Q(0,82,0)),`铜树`),r(Q(120,Sv(120,a0(120),-500)+4,a0(120)),`裂谷底`),r(Q(468,T1+5,a0(468)+30),`铜阙前`),r(iy(-640,262,4),`冰川`),t.onPerch=t=>{(e.save.d.perch!==t||this.stage!==`intro`)&&(e.save.d.perch=t,e.save.write(),e.audio.play(`clink`,{gain:.6}),this.once(`perch`,()=>e.ui.say(`歇脚的地方，它会记得。`,3)))},n.onAnswer=()=>{this.stage!==`choice`&&(this.c.save.flag(`told`)||this.stage===`free`&&(e.save.d.flags.told=1,e.ui.say(`哨声从山肚子里传出来。`,3.2)))},e.events.on(`ping`,()=>this.ping()),e.events.on(`bump`,t=>{e.audio.play(`bump`,{gain:W(t.speed/30,.2,1)})}),this.build()}once(e,t){this.said.has(e)||this.c.save.flag(`s_`+e)||(this.said.add(e),this.c.save.d.flags[`s_`+e]=1,t())}fadeOut(e,t){this.fadeTo=e,this.fadeRate=1/Math.max(t,.01)}look(e,t,n,r,i=!1){this.shot={p:e,l:t,k:+!!i,to:1,rate:1.1,move:r,t:0},n&&this.c.after(n,()=>{this.shot&&(this.shot.to=0)})}build(){let e=this.c,t=new Z,n=new Z,r=[];e.me.posts.forEach((e,i)=>{if(e.name===`掌心`||e.name===`铜树`)return;let a=e.p;t.tube([[a.x,a.y-4.8,a.z,.14],[a.x+.04,a.y-.65,a.z,.11]],6,sy),t.tube([[a.x-.9,a.y-.62,a.z,.09],[a.x+.9,a.y-.58,a.z,.09]],6,sy);for(let e of[-.75,.75])n.sheet((t,n)=>[a.x+e+(t-.5)*.28,a.y-.65-n*1.5,a.z+.1],2,6,dy,{j:(t,n)=>[n,i+e,0,0]});t.lathe(a.x+.45,a.y-1.1,a.z,[[.13,0],[.11,.2],[.03,.32]],8,fy),r.push([a.x+.45,a.y-1.05,a.z])});let i=new H(t.geo(),n2(!1,.6)),a=new H(n.geo(),X({double:!0,sky:.6,wrap:.5,vert:`pos.z += sin(uTime * 3. + aJ.x * 3. + aJ.y * 9.) * aJ.x * .35;`}));i.frustumCulled=a.frustumCulled=!1,e.scene.add(i,a),e.over.add(gy(r,1.1,[1,.55,.18],{flick:.4}));let o=Sv(_6.x,_6.z,_6.y+2),s=[{id:`horn`,at:Q(_6.x,o+3.4,_6.z),see:260,r:0,under:!0,make:e=>{let t=new Z;t.lathe(_6.x,o-.4,_6.z,[[1.5,0],[1.4,.7],[.75,1],[.7,2.1],[1.1,2.4],[0,2.4]],8,[.13,.13,.14]);let n=new Z;n.tube([[0,0,0,.34],[.05,.4,.05,.28],[.18,.8,.1,.19],[.42,1.15,.12,.09],[.66,1.34,.12,.02]],10,cy);let r=new H(n.geo(),X({wrap:.8,gloss:.6,frag:`glow = vec3(.12, .8, .62) * (.5 + .5 * sin(uTime * 1.4 + op.y * 3.)) * .7;`}));r.position.set(_6.x,o+2.05,_6.z);let i=e.lamps.add(Q(_6.x,o+3.4,_6.z),[.3,1.7,1.35],40,3.6,1,.2);return e.lamps.drop(i),{solid:[new H(t.geo(),X({frag:`alb *= .6 + .8 * texture(uN3, op * .8).r;`})),r],lamps:[i],update:(t,n)=>{let a=e.save.flag(`horn`);r.visible=!a,i.k+=(+!a-i.k)*K(2,t),r.rotation.y+=t*.5,!a&&n<9&&this.takeHorn(i.p)}}}},{id:`master`,entry:null,at:Q(622,T1+6,a0(622)),see:420,r:0,under:!0,make:e=>{let t=c1(`master`,()=>_y(new T0,{c:[.2,.11,.07],hat:`fur`,hatC:[.3,.24,.18],robe:.16,skin:[.5,.35,.26],armL:[.27,.78,.22],legs:!0,pack:!0}),.017,X({sky:0,wrap:.4,uniforms:{},frag:`{ float q = texture(uN3, op * 3.1).r, q2 = texture(uN3, op * vec3(26., 9., 26.)).r; float y = op.y; alb = mix(alb, vec3(.075, .05, .042), step(.2, y) * step(y, .84)); alb = mix(alb, vec3(.30, .035, .025), smoothstep(.022, .014, abs(y - .53))); float fur = max(max(smoothstep(.034, .02, abs(y - .22)), smoothstep(.034, .022, abs(y - .83))), smoothstep(.95, .97, y)); alb = mix(alb, vec3(.34, .27, .20) * (.35 + 1.1 * q2), fur * .9); alb *= .65 + .7 * q; n = normalize(n + (texture(uN3, op * 21.).rgb - .5) * .5 * fur + (texture(uN3, op * 5.).rgb - .5) * .25); float fr = smoothstep(.35, .8, n.y + (q - .5) * .7); alb = mix(alb, vec3(.62, .72, .8), fr * .85); glow += alb * vec3(1., .5, .2) * .07; }`}));t.scale.setScalar(4.4);let n=a0(622);t.position.set(622,Sv(622,n,T1+20),n),t.rotation.y=Math.PI/2;let r=e.lamps.add(Q(624.4,t.position.y+4.6,n-3.4),[2.6,1.15,.38],64,1.9,0,.15);return e.lamps.drop(r),this.master=t,{solid:[t],lamps:[r],update:(e,n)=>{let i=+(this.stage===`choice`);r.k+=(i-r.k)*K(.8,e),t.visible=r.k>.02,t.rotation.y=G(Math.PI/2,-Math.PI/2,u_(0,3,this.calls))}}}}];e.realm.add(...s),e.realm.thing(`horn`).id}begin(e){let t=this.c;if(e&&(t.save.wipe(),this.stage=`intro`,this.said.clear()),this.stage===`intro`||this.stage===`perch`||this.stage===`gorge`||this.stage===`slide`||this.stage===`leap`){t.save.d.flags={},this.stage=`intro`,this.t=0,this.fade=this.fadeTo=1,t.ui.hud(!1),t.me.lampOn=!1,t.env.storm=.8,t.input.enabled=!1;let e=t.me.posts[0].p;t.me.put(e.x,e.y,e.z,0,.05),t.me.perched=e.clone(),t.audio.silence(60),t.audio.muteMusic=!0,t.after(.9,()=>t.ui.say(`十二年前，七个人进了这座山。`,3)),t.after(4.6,()=>t.ui.say(`养鹰的那个把灯系在你脚上，说：天黑透了，就来找我。`,4.6)),t.after(10,()=>this.stage===`intro`&&this.wake())}else this.resume()}nearPost(){let e=this.c,t=e.me.pos,n=e.save.d.perch,r=1e9;return e.me.posts.forEach((i,a)=>{if((a===11||a===12)&&!e.save.flag(`horn`)||a===3&&!e.save.flag(`open`))return;let o=i.p.distanceTo(t)*(i.p.y<0==t.y<0?1:3);o<r&&(r=o,n=a)}),n}get canRest(){return![`intro`,`perch`,`gorge`,`slide`,`leap`,`choice`].includes(this.stage)&&!this.asleep&&!this.shot}rest(){this.canRest&&this.fall(`歇一歇，再飞。`)}relight(){let e=this.c.me;e.lampOn&&e.flame>.5||(e.lampOn=!0,e.flame=1,this.outT=0,this.c.audio.play(`lampon`,{gain:.8}))}resume(){let e=this.c;this.fade=1,this.fadeOut(0,1.8),e.me.lampOn=!0,this.stage===`palace`&&e.save.d.perch<2&&(e.save.d.perch=2);let t=e.me.posts[e.save.d.perch]??e.me.posts[0];e.me.put(t.p.x,t.p.y,t.p.z,Math.atan2(t.p.x,t.p.z)),e.me.perched=t.p.clone(),e.env.storm=0,e.save.d.lamps.forEach(t=>{e.up.light(t,1),e.down.light(t,1),this.stone(t)}),this.stage===`choice`&&(this.stage=`gate`),this.stage===`loop`&&(this.stage=`below`),e.ui.hud(!0),this.aim(),e.save.flag(`sawtitle`)||(e.save.d.flags.sawtitle=1)}wake(){let e=this.c;this.set(`perch`),e.ui.hush(),e.audio.play(`answer`,{gain:.8,wet:2,rate:.98}),e.after(2.4,()=>e.ui.say(`今晚，山里有人吹哨。`,3.2)),this.fadeOut(0,3.6);let t=e.me.posts[0].p,n=0;this.look(Q(),Q(),0,(e,r,i)=>{n=-.62+i*.03;let a=6.6-Math.min(2.6,i*.17);e.set(t.x+Math.sin(n)*a,t.y+.75-Math.min(.5,i*.03),t.z-Math.cos(n)*a),r.set(t.x+.9,t.y+.5,t.z)},!0),e.after(4.4,()=>{e.input.enabled=!0,e.ui.hint(`e`,`E`,e.input.touch?`点「哨」，应一声`:`应一声`)})}set(e){this.stage=e,this.t=0,this.still=0;let t={palace:2,below:8,gate:12}[e];t!==void 0&&(this.c.save.d.perch=t),this.c.save.d.stage=e,this.aim(),this.c.save.write()}aim(){let e=this.c,t=(t,n)=>{n&&this.target&&n.equals(this.target)||(this.lost=0,this.best=1e9),this.target=n,e.whistle.answer=n,e.guide.aim(n),e.ui.goal(t)};if(this.stage===`perch`)t(null,Q(0,200,300));else if(this.stage===`gorge`||this.stage===`slide`)t(`跟着红旗，穿过峡谷`,Q(0,150,700));else if(this.stage===`leap`)t(null,null);else if(this.stage===`free`)t(`哨声在五峰中间，火山口里`,Q(0,262,200));else if(this.stage===`palace`){let n=this.unlit(),r=d2.filter(t=>e.save.flag(`b_`+t.id)).length;t(n?`点亮四方的大铜灯　${`一两三四`[r-1]?`已亮`+`一两三四`[r-1]+`盏`:``}`:`正殿的地开了，往下飞`,n?n.fire:Q(0,120,0))}else this.stage===`well`?t(`顺着天井往下`,Q(0,-200,0)):this.stage===`below`?t(`哨声从北壁的门洞里传出来`,Q(-90,-300,-406)):this.stage===`loop`?t(`往前飞`,null):this.stage===`horn`?t(`石台上有一点青光`,e.realm.thing(`horn`).at):this.stage===`rift`?t(`点着犀角，下到裂谷里去`,Q(578,T1+60,a0(578))):this.stage===`gate`?t(`点上犀角灯，看清楚`,Q(608,T1+40,0)):this.stage===`choice`?t(`飞进门里。或者，对她吹三声哨`,Q(622,T1+8,a0(622))):this.stage===`after`&&t(null,null)}unlit(){let e=this.c,t=null,n=1e9;for(let r of d2)if(!e.save.flag(`b_`+r.id)){let i=r.fire.distanceTo(e.me.pos)*(this.target===r.fire?.7:1);i<n&&(n=i,t=r)}return t}ping(){let e=this.c;this.still=0,this.stage===`perch`&&e.input.enabled?(e.ui.unhint(`e`),e.me.lampOn=!0,e.audio.play(`lampon`,{gain:.9}),e.me.flame=1,e.puffs.burst(Y.uLampPos.value,24,3,1.2,.18,[1.8,.8,.2]),this.shot&&(this.shot.to=0,this.shot.rate=.75),e.after(3.8,()=>{e.ui.hud(!0),this.set(`gorge`),e.ui.hint(`w`,e.input.touch?``:`W`,e.input.touch?`推左边，起飞；划右边，转头`:`起飞　鼠标转头`)})):this.stage===`choice`&&this.master&&e.me.pos.distanceTo(this.master.position)<130&&(this.calls++,this.calls<3?(e.audio.play(`answer`,{pos:this.master.position.clone().add(Q(0,5,0)),gain:.5+this.calls*.3,delay:1.2,rate:1}),e.ui.say(this.calls===1?`她的手指动了一下。`:`她侧过了脸。`,2.6)):this.end(`home`))}brazier(e,t,n=!1){let r=this.c,i=d2.filter(e=>r.save.flag(`b_`+e.id)).length;r.audio.play(`beacon`,{pos:t,ref:60,gain:1}),r.puffs.burst(t,110,15,2.2,.5,[2,.8,.2]),r.whistle.ring(t,1.1,150,800),r.me.shake=.6,this.kind=9,this.due=0,r.ui.say(n?`第四盏，不是你点的。`:[`第一盏。远处的窗，一扇一扇地亮了。`,`第二盏。脚下的石头沉了一寸。`,`第三盏。影子都转向了正殿。`,`第四盏。`][i-1]??``,3.4),this.stage===`free`&&this.set(`palace`),this.aim(),r.save.write(),i===1&&r.after(4.6,()=>this.once(`thread`,()=>r.ui.say(`没点的灯，都立着一线白光。`,3.6)))}lastLamp(){let e=this.c,t=this.unlit();if(!t)return;let n=t.fire,r={south:Q(4,5,40),north:Q(9,5,40),east:Q(-38,5,7),west:Q(38,5,7)}[t.id];e.me.frozen=!0,this.look(n.clone().add(r),n.clone().add(Q(0,3,0)),5.4,e=>{e.addScaledVector(r,-.0011)}),this.shot&&(this.shot.rate=.9),e.after(2.3,()=>{e.save.flag(`b_`+t.id)||(e.save.d.flags[`b_`+t.id]=1,this.brazier(t.id,n,!0))}),e.after(6.2,()=>{e.me.frozen=!1})}openFloor(){let e=this.c;e.save.d.flags.open=1,e.save.d.perch=3,e.save.write(),e.journal.find(`braziers`,Q(0,232,0)),e.audio.play(`door`,{pos:Q(0,232,0),ref:160,gain:1}),e.audio.theme(16,24,.8),e.me.frozen=!0,this.look(Q(0,253,25),Q(0,226,-1),7.4,(e,t,n)=>{e.z=25-n}),e.after(3.4,()=>{e.me.put(0,242,31,0,-.42),this.relight()}),e.after(6.6,()=>e.ui.say(`地开了。`,2.4)),e.after(7.6,()=>{e.me.frozen=!1}),this.aim()}takeHorn(e){let t=this.c;t.save.d.flags.horn=1,t.journal.find(`horn`,e),t.audio.play(`gong`,{gain:.6,rate:1.3}),t.puffs.burst(e,60,6,1.8,.3,[.3,1.7,1.3]),t.me.lampOn=!0,t.me.hornWanted=!0,t.after(4,()=>t.ui.hint(`f`,`F`,`换灯：火光 → 犀角 → 灭灯`)),t.after(12,()=>t.ui.unhint(`f`)),t.after(7,()=>t.ui.say(`犀角的光，照得见不该在这里的东西。`,4)),this.set(`rift`)}hurt(e,t,n,r=!1){let i=this.c;this.cool>0||this.kind>0||this.asleep||this.shot||i.me.frozen||[`intro`,`perch`,`gorge`,`slide`,`leap`].includes(this.stage)||(this.cool=5.6,i.me.shove.copy(i.me.pos).sub(e).setLength(t*2.6),i.me.perched=null,i.me.shake=i.save.set.gentle?.4:1,this.flash=.7,i.audio.play(n,{gain:1}),i.audio.play(`bump`,{gain:.9}),(r||t>20)&&this.blowOut(`灯灭了。`),i.save.flag(`horn`)&&!i.me.hornWanted&&(i.env.zone===`rift`||i.env.zone===`gate`)&&i.after(2,()=>{i.me.hornWanted=i.me.lampOn=!0,i.ui.say(`它们只认火光。灯换成了犀角。`,3)}))}blowOut(e){let t=this.c;this.outT=4.2,t.me.flame=0,t.audio.play(`lampoff`,{gain:1}),t.ui.say(e,2),t.puffs.burst(Y.uLampPos.value,8,1.4,1.6,.6,[.3,.3,.32],!0,1)}fall(e){let t=this.c;this.asleep||(this.asleep=1,this.fadeOut(1,.7),t.audio.play(`gust`,{gain:.5}),t.after(1.1,()=>{t.ui.say(e,2.4),this.leaveSpace();let n=t.me.posts[this.nearPost()];t.me.put(n.p.x,n.p.y,n.p.z,Math.atan2(n.p.x,n.p.z)),t.me.perched=n.p.clone(),t.me.flame=1,t.me.lampOn=!0,t.me.roll=0,this.outT=0,t.after(1.6,()=>{this.asleep=0,this.fadeOut(0,1.6)})}))}danger(e){this.threatIn=Math.max(this.threatIn,e)}enterLoop(){let e=this.c;this.set(`loop`),this.loop={turns:0,light:1},this.fadeOut(1,.35),e.audio.silence(120),e.after(.4,()=>{e.world.elsewhere=x2,e.env.forced=`loop`;let t=e.me.vel.length();e.me.put(0,b2.y,30,0,0),e.me.vel.set(0,0,-t),e.env.update(e.me.pos,.1,!0),this.last=30,this.fadeOut(0,.8)})}leaveSpace(){this.c.world.elsewhere=null,this.c.env.forced=null,this.loop&&(this.loop=null,this.stage===`loop`&&this.set(`below`))}sawDoor(e){this.target=e,this.c.guide.aim(e),this.c.ui.compass(e,4)}leaveLoop(){let e=this.c;this.loop&&!this.asleep&&(this.asleep=1,e.journal.find(`loop`,Q(-90,-300,-420)),this.fadeOut(1,.3),e.audio.play(`door`,{gain:.5,rate:1.7}),e.ui.clearHints(),e.after(.8,()=>{this.leaveSpace(),this.set(`horn`),e.me.put(_6.x,_6.y,_6.z+34,0,-.05),e.env.update(e.me.pos,.1,!0),this.asleep=0,this.fadeOut(0,1.4),e.after(1.2,()=>e.ui.say(`你看见它的时候，它已经在看你了。`,3))}))}end(e){let t=this.c;if(this.asleep)return;this.asleep=1,t.input.enabled=!1,t.ui.hush(),t.save.d.flags[`end_`+e]=1,this.fadeOut(1,e===`in`?2.6:4),e===`home`?(this.calls=3,t.audio.theme(0,32,1,1.15)):(t.audio.play(`gong`,{gain:.9,rate:.6}),t.after(3,()=>t.audio.theme(16,32,.8,1.3)));let n=e===`in`?[`你飞进去的时候，风停了。`,`队伍跟在你后面，一个接一个，熄了灯笼。`,`他们等的从来不是门开。他们等的，是有人把门带上。`,`最后进来的是她。她摘下手套，铺在你落脚的地方。`,`门合上以前，你听见山外有人吹哨。`,`第十三年，猎户屋的窗，又亮了一夜。`]:[`第三声哨，她回了头。`,`她看了你很久，像在认一件自己放下的东西。`,`队伍从她身边走过去。没有人停，也没有人等她。`,`门合上的时候，她戴上手套，抬起了手腕。`,`你们走了一整夜。她走，你飞。`,`天亮的时候，炕是热的。`,`那张合影里的人，剩下七个。`];t.after(e===`in`?3:4.4,()=>t.ui.ending(e,n,()=>{this.gate=this.march=0,this.calls=0,this.set(`after`),t.save.d.perch=0,t.save.write(),e===`home`&&(Y.uDay.value=1),this.asleep=0,t.input.enabled=!0,t.me.hornWanted=!1,this.fade=1,this.resume(),t.me.put(g6.x,t.me.posts[0].p.y,g6.z,0),t.me.perched=t.me.posts[0].p.clone(),t.after(3,()=>t.ui.say(e===`home`?`天亮了。山还在那儿，慢慢看。`:`天还没亮。山里还有你没见过的东西。`,5))}))}stone(e){let t=this.c,n=t.up.lamps[e].p,r=t.down.lamps[e].p;this.stones.push(t.lamps.add(n,[1.35,.6,.17],21,1.5,.75,.2),t.lamps.add(r,[.14,.95,.82],21,1.5,.75,.2))}avalanche(e){let t=this.c,n=y6(t.me.pos),r=v6[v6.length-1];this.wave+=e*(n-this.wave>95?34:n-this.wave>45?25.5:21)*Math.max(.5,1-this.fails*.2),this.fails>2&&(this.wave=Math.min(this.wave,n-9));let i=n-this.wave,a=Q();t.audio.level(`slide`,W(1.25-i/130,.25,1)*.95,.2),t.me.shake=Math.max(t.me.shake,W(.62-i/160)*(t.save.set.gentle?.4:1)),this.danger(W(1-i/55)*.8);let o=[1.5,1.6,1.78];for(let e=0;e<7;e++){let e=Math.random()*30;b6(W(this.wave-e,0,r),a);let n=(Math.random()-.5)*62;t.puffs.one(a.x+n,a.y-2+Math.random()*(14+e),a.z+(Math.random()-.5)*8,n*.16,5+Math.random()*11,-22-Math.random()*14,1.5+Math.random(),8+Math.random()*12,o,!0,-9,.3,1.5)}for(let e=0;e<3;e++)b6(W(this.wave+10,0,r),a),t.puffs.one(a.x+(Math.random()-.5)*50,a.y+4+Math.random()*26,a.z,(Math.random()-.5)*8,6+Math.random()*8,-36,1.4,.35+Math.random()*1.3,o,!0,-24,.1,.4);if((this.fell-=e)<0){this.fell=.45+Math.random()*.5;let e=Math.random()<.5?-1:1,i=b6(W(n+26+Math.random()*44,0,r),Q()),a=b6(W(n+90,0,r),Q()).sub(i).setY(0).normalize(),o=i.x-a.z*e*21,s=i.z+a.x*e*21,c=i.y+34;t.audio.play(Math.random()<.3?`crack`:`slide`,{pos:Q(o,c,s),ref:22,gain:.7,rate:.8+Math.random()*.5});for(let n=0;n<26;n++){let n=Math.random();t.puffs.one(o+(Math.random()-.5)*12,c-n*10,s+(Math.random()-.5)*12,a.z*e*(3+Math.random()*7),-4-n*8,-a.x*e*(3+Math.random()*7),1.8+Math.random()*1.2,2.5+Math.random()*5,[1,1.06,1.16],!0,-13,.25,1.2,n*.5)}}if(i<3&&this.stage===`slide`&&!this.asleep&&(this.asleep=1,this.fails++,this.fadeOut(1,.25),t.audio.play(`boom`,{gain:1}),t.after(1,()=>{b6(v6[2]+60,a);let e=b6(v6[2]+90,Q());t.me.put(a.x,a.y+9,a.z,Math.atan2(a.x-e.x,a.z-e.z),.05),this.wave=v6[2]-50-this.fails*20,t.ui.say(this.fails>1?`按住疾飞，跟着谷底。`:`雪没有埋住你。再来。`,2.4),t.after(.9,()=>{this.asleep=0,this.fadeOut(0,.7)})})),t.me.pos.z<769&&this.stage===`slide`){this.set(`leap`),t.me.frozen=!0,this.lead=0;let e=t.me.pos;this.look(Q(),Q(),0,(t,n,r)=>{let i=u_(.2,4.2,r),a=u_(.6,4.4,r);t.set(G(e.x*.9+1.5,Math.sin(r*.16)*9,i),e.y+G(2.2,13,i),e.z+G(8,40,i)),n.set(e.x*(1-a),G(e.y+1,338,a),G(e.z-30,0,a))}),this.shot&&(this.shot.rate=1.6),t.ui.clearHints(),t.audio.play(`boom`,{gain:.9}),t.audio.level(`slide`,0,.7),this.slow=.4,t.audio.silence(40),t.journal.find(`slide`,Q(0,150,790),!0)}}update(e,t,n){let r=this.c,{me:i,env:a,ui:o,input:s,save:c}=r;this.t+=t,this.cool-=e,this.flash=Math.max(0,this.flash-e*1.6),this.kind-=e,r.save.d.time+=t;let l=a.zone,u=i.pos;if(this.fade+=Math.sign(this.fadeTo-this.fade)*Math.min(Math.abs(this.fadeTo-this.fade),t*this.fadeRate),this.threat+=(this.threatIn-this.threat)*K(3,t),this.threatIn=0,r.audio.tension=Math.max(this.threat,this.outT>0&&l!==`snow`?.5:0),this.outT>0&&(this.outT-=e,this.outT<=0&&(this.outT=0,i.flame=1,i.lampOn&&r.audio.play(`lampon`))),s.hit.lamp&&!i.frozen&&s.enabled){if(this.outT>0)r.audio.play(`tick`);else{let e=c.flag(`horn`);i.lampOn?e&&!i.hornWanted?(i.hornWanted=!0,r.audio.play(`zhong`,{gain:.5,rate:1.5})):(i.lampOn=!1,i.hornWanted=!1,r.audio.play(`lampoff`,{gain:.8})):(i.lampOn=!0,i.hornWanted=!1,r.audio.play(`lampon`,{gain:.8})),r.events.emit(`lamp`,{on:i.lampOn}),o.unhint(`f`)}}if(s.hit.ping&&s.enabled&&!i.frozen&&r.whistle.blow(),s.hit.form&&s.enabled&&r.forms.key(s.hit.form),this.stage===`intro`&&s.hit.any&&this.t>1.2&&this.wake(),i.tied=this.stage===`intro`||this.stage===`perch`,this.stage===`perch`&&(a.storm=.55,i.pitch=.05,i.yaw=0,s.enabled&&this.calls===0&&this.t>6.5&&(s.fwd>.3||s.rise>.3||s.hit.lamp)&&(this.calls=-1,r.whistle.blow())),this.stage===`gorge`){a.storm+=(.86-a.storm)*K(.5,e),i.cruise=16,i.fast=22,i.perched||(o.unhint(`w`),this.t>1&&this.once(`fly`,()=>{o.hint(`m`,r.input.touch?``:`空格 C`,r.input.touch?`「升」「降」`:`升高　降低`),r.after(6,()=>o.unhint(`m`))}));let t=[0,1,2,3,4,5,6].filter(e=>c.flag(`flag`+e)).length;t>=1&&this.once(`g1`,()=>o.say(`旗是他们插的，一人一面。`,3)),t>=2&&this.once(`g2`,()=>o.say(`第二面旗上写着：别数我们。`,3.4)),this.still+=e,t!==this.last&&(this.last=t,this.still=0),this.still>13&&(this.still=0,o.hint(`e2`,`E`,`鸣叫，照出前面的路`),r.after(6,()=>o.unhint(`e2`))),(t>=3||y6(u)>v6[3]-30)&&(this.set(`slide`),this.wave=y6(u)-66,r.audio.play(`crack`,{gain:1}),r.after(.5,()=>r.audio.play(`boom`,{gain:1})),i.shake=.8,this.lead=2.9,this.look(Q(),Q(),2.3,(e,t,n)=>{let r=i.fwd;e.set(u.x+r.x*(9.5-n*.7)+r.z*2.6,u.y+.9+n*.3,u.z+r.z*(9.5-n*.7)-r.x*2.6);let a=b6(Math.max(0,y6(u)-26),Q());t.set(a.x,u.y+6,a.z)},!0),r.after(.7,()=>o.say(`山动了。`,1.6)),r.after(2.5,()=>{o.hint(`s`,`Shift`,r.input.touch?`按住「疾」`:`疾飞`)}))}if(this.stage===`slide`&&(i.cruise=18,i.fast=28.5,a.storm=.9,this.asleep||this.avalanche(e),this.lead>0)){this.lead-=e,i.frozen=this.lead>0;let t=b6(y6(u)+24,Q());t.y+=13,t.sub(u).normalize();let n=Math.atan2(-t.x,-t.z)-i.yaw;n-=Math.round(n/6.2832)*6.2832,i.yaw+=n*K(3,e),i.pitch+=(Math.asin(t.y)-i.pitch)*K(3,e),i.vel.lerp(t.multiplyScalar(25),K(5,e))}if(this.stage===`leap`){a.storm=Math.max(0,a.storm-t*.5);for(let e=0;e<4&&this.t<5;e++)r.puffs.one((Math.random()-.5)*70,150+Math.random()*26,774,(Math.random()-.5)*10,2,-14-Math.random()*18,5,9+Math.random()*12,[1,1.05,1.15],!0,-9,.2,1.5);if(this.slow=G(this.slow,this.t<1.7?.4:1,K(1.8,t)),i.cruise=19,i.fast=46,this.t<9.6){i.frozen=!0;let t=u_(.4,2.2,this.t)*u_(355,315,u.y),n=-i.yaw;if(n-=Math.round(n/6.2832)*6.2832,i.yaw+=n*K(1.6,e),i.pitch+=(.02-i.pitch)*K(1.4,e),i.vel.lerp(Q(-u.x*.4,t*34+ +(u.y<335),-G(24,9,u_(1,5,this.t))),K(1.8,e)),this.t>.8&&this.t<7)for(let e=0;e<2;e++)r.puffs.one(u.x+(Math.random()-.5)*30,u.y-26-Math.random()*12,u.z+(Math.random()-.5)*30-8,0,30+Math.random()*14,-5,1.8,.16,[.6,.75,1],!1,0,0,2)}this.t>.9&&this.once(`theme`,()=>{r.audio.muteMusic=!1,r.audio.theme(0,32,1),r.audio.play(`gust`,{gain:1})}),this.t>4&&this.t<9.4&&o.title(!0),this.t>9.4&&o.title(!1),this.t>9.6&&this.shot&&(this.shot.to=0,this.shot.rate=.7,i.frozen=!1),this.t>11&&(this.slow=1,i.camKick=0,c.d.flags.sawtitle=1,c.d.perch=1,this.set(`free`),r.after(1.6,()=>{o.chapter(`第一章`,`雪夜`,`循着哨声`)}),r.after(8,()=>{o.hint(`e3`,`E`,`问路，远处的哨会应你`),r.after(8,()=>o.unhint(`e3`))}))}if(this.stage===`free`&&l===`crater`&&(this.set(`palace`),o.chapter(`第二章`,`天宫`,`灯火通明，没有一个人`),r.audio.theme(16,32,.9)),this.stage===`palace`&&l===`well`&&u.y<206&&this.set(`well`),l===`well`?(u.y<130&&r.journal.find(`well`,Q(0,120,0)),i.roll=u_(52,4,u.y)*Math.PI*2):i.roll=0,(this.stage===`well`||this.stage===`palace`)&&l===`cavern`&&(this.set(`below`),o.chapter(`第三章`,`倒悬`,`上面的给天看，下面的给住`),r.audio.play(`gong`,{gain:.7,rate:.7}),c.d.perch<8&&(c.d.perch=8)),!this.loop&&!this.asleep&&Math.abs(u.x+90)<16&&u.z<-374&&u.y<-280&&u.y>-320&&!c.flag(`horn`)&&this.enterLoop(),this.loop&&r.world.elsewhere){let e=b2.L/2;if(u.z<-e||u.z>e){let e=Math.sign(u.z);u.z-=e*b2.L,n.position.z-=e*b2.L,i.jump(-e*b2.L);let t=this.loop;t.turns++,t.light=[1,.8,.55,.3,.14][Math.min(4,t.turns)],t.turns<4&&o.say([``,`前面有一盏灯。`,`这面墙，你刚才见过。`,`灯越亮，路越长。把灯灭了，再看。`][t.turns],3),t.turns===3&&i.lampOn&&o.hint(`f`,`F`,`灭灯`),t.turns===4&&i.lampOn&&(i.lampOn=!1,o.unhint(`f`),r.audio.play(`lampoff`,{gain:1}),o.say(`有谁替你吹灭了灯。`,2.6)),t.turns>2&&r.audio.play(`whisper`,{gain:.6})}}if(l===`rift`&&!c.flag(`horn`)&&u.y<-452&&(i.vel.y+=e*120,i.shove.y=Math.max(i.shove.y,40),this.cool<=0&&(this.cool=5,this.blowOut(`底下的黑，把火压灭了。得换一盏灯。`),r.audio.play(`gust`,{gain:1}))),this.stage===`rift`&&(u.y<-470&&this.once(`rift`,()=>{o.chapter(`第四章`,`裂谷`,`它们只认火光`),c.d.perch=11}),l===`gate`&&this.set(`gate`)),l===`gate`&&this.stage===`gate`&&(this.once(`gate`,()=>{o.chapter(`第五章`,`铜阙`,`哨声停了`),r.audio.play(`horn`,{gain:.7})}),this.gateT+=e,this.gateT>7&&!this.march&&!(i.hornWanted&&i.lampOn)&&(i.lampOn=i.hornWanted=!0,this.outT=0,i.flame=1,r.audio.play(`zhong`,{gain:.5,rate:1.5}),o.say(`犀角自己亮了。`,2.6)),i.horn>.6&&!this.march&&(this.march=1,r.audio.play(`horn`,{gain:1}),r.after(2.5,()=>r.audio.play(`horn`,{gain:1,rate:1.12})),r.after(5,()=>{o.say(`他们从你身边走过去。没有一个人看你。`,4)}),r.after(9,()=>{this.gate=1,r.audio.play(`door`,{pos:Q(648,T1+60,0),ref:220,gain:1.2})}),this.gateT=100)),this.stage===`gate`&&this.gate&&!this.asleep&&!this.shot&&l===`gate`&&this.gateT>117&&this.master&&u.distanceTo(this.master.position)<330){this.set(`choice`),o.clearHints(),i.frozen=!0;let e=this.master.position;this.look(Q(),Q(),6.4,(t,n,r)=>{let i=u_(0,7,r);t.set(e.x-G(22,10.5,i),e.y+G(3.2,4.6,i),e.z+G(9,3.2,i)),n.set(e.x+6,e.y+G(9,5.4,i),e.z)}),r.after(6.6,()=>{i.frozen=!1}),r.after(1.4,()=>o.say(`她站在门前。十二年，一步也没有挪。`,4.6)),r.after(8,()=>{this.stage===`choice`&&o.hint(`e4`,`E`,`吹哨`)})}if(this.stage===`choice`&&u.x>648&&this.end(`in`),i.lampOn&&i.flame>.5&&(l===`crater`||l===`cavern`)){let t=e=>t=>{r.up.light(t),r.down.light(t),r.audio.play(`ignite`,{pos:r[e].lamps[t].p,gain:.8,ref:10}),r.puffs.burst(r[e].lamps[t].p,10,2.4,.9,.13,e===`up`?[1.7,.7,.18]:[.2,1.4,1.2]),this.stone(t),c.d.lamps.push(t),c.d.lamps.length>=100&&r.journal.find(`hundred`,r[e].lamps[t].p.clone()),this.once(`stone`,()=>o.say(`灯认得灯。`,2.4))};r.up.touch(Y.uLampPos.value,9,e,t(`up`)),r.down.touch(Y.uLampPos.value,9,e,t(`down`))}else r.up.touch(S6,0,e,()=>{}),r.down.touch(S6,0,e,()=>{});if(this.stage===`palace`&&!c.flag(`open`)&&!this.asleep&&!this.shot&&!i.frozen){let e=d2.filter(e=>c.flag(`b_`+e.id)).length;if(e<3?this.due=0:(this.due+=t)>(e===3?3.6:1.2)&&(this.due=0,e===3?this.lastLamp():this.openFloor()),e<3&&(this.pick-=t)<0){this.pick=1.5;let e=this.unlit();e&&e.fire!==this.target&&this.aim()}}this.lead1(t),this.owl(e,n),a.dim=1,r.pipe.final.uFade.value=this.fade,r.pipe.final.uFlashW.value=this.flash*(c.set.gentle?.05:.13),r.pipe.final.uCold.value+=((l===`gate`||this.threat>.4?.22:0)-r.pipe.final.uCold.value)*K(1,e),r.pipe.final.uBlur.value=u_(38,74,i.vel.length())*.55,Y.uBreath.value=.5+.5*Math.sin(r.time*2.64)**3}lead1(e){let t=this.c,{ui:n,me:r,guide:i}=t;if(this.stage===`gorge`||this.stage===`slide`){let e=b6(y6(r.pos)+46,this.ahead);e.y+=14,t.whistle.answer=e,this.stage===`gorge`&&this.still>7&&n.compass(e,1),this.fails>0&&!this.shot&&n.compass(e,1);return}let a=this.target?i.way??this.target:null;t.whistle.answer=a;let o=t.input.enabled&&!r.frozen&&!this.shot&&!this.asleep;if(a&&o&&this.stage!==`perch`){let r=i.left;r<this.best-14?(this.best=r,this.lost=Math.max(0,this.lost-3)):this.best>1e8?this.best=r:this.lost=Math.min(60,this.lost+e),this.lost>9&&n.compass(a,1.1),this.lost>36&&(this.callIn-=e)<0&&(this.callIn=32,n.remind(),t.whistle.reply(!0)),this.lost<30?this.callIn=0:this.lost>59&&(this.lost=40)}this.dark=!r.lampOn&&o&&!this.loop&&this.stage!==`after`?this.dark+e:0,this.dark>22&&(this.dark=-40,n.hint(`f2`,`F`,`点灯`),t.after(7,()=>n.unhint(`f2`))),r.lampOn&&n.unhint(`f2`)}ahead=Q();frame(e,t){let n=this.shot;if(!n)return;n.t+=t,n.move?.(n.p,n.l,n.t),n.k+=Math.sign(n.to-n.k)*Math.min(Math.abs(n.to-n.k),t*n.rate);let r=n.k*n.k*(3-2*n.k);if(n.to===0&&n.k<=0){this.shot=null;return}let i=e.quaternion.clone();e.position.lerp(n.p,r),e.up.set(0,1,0),e.lookAt(n.l),e.quaternion.slerpQuaternions(i,e.quaternion.clone(),r),e.updateMatrixWorld()}get led(){return!!this.shot&&this.shot.k>.5}owl(e,t){let n=this.c,r=n.me.pos;if(!this.birdOver){if(n.journal.has(`owl`)||n.env.zone!==`snow`||n.me.lampOn||[`intro`,`perch`,`gorge`,`slide`,`leap`].includes(this.stage)||r.y-_v(r.x,r.z)>45){this.owlWait=0;return}if(this.owlWait+=e,this.owlWait<4)return;let t=new Ty(Cy(uy,uy,{neck:0,span:1.25,tail:.3}),X({instanced:!0,double:!0,vert:wy,wrap:.5}),1,3,3.4,.6);n.scene.add(t.mesh),this.birdOver={f:t,t:0}}let i=this.birdOver;i.t+=e;let a=n.me.yaw,o=-46+i.t*15,s=Q(r.x-Math.sin(a)*o+Math.cos(a)*3,r.y+5+Math.cos(i.t*.5),r.z-Math.cos(a)*o-Math.sin(a)*3);i.f.set(0,s,Q(-Math.sin(a),.03,-Math.cos(a))),i.f.done(),o>8&&n.journal.find(`owl`,s),o>110&&(n.scene.remove(i.f.mesh),this.birdOver=null)}},S6=Q(0,9999,0),C6=class{c;since=99;rings=Array.from({length:4},()=>({r:0,v:0,p:0,max:0}));k=0;answer=null;due=-1;echo=new z;onAnswer=null;constructor(e){this.c=e}ring(e,t=1,n=90,r=330){let i=this.k=(this.k+1)%4;this.rings[i]={r:0,v:n,p:t,max:r},Y.uPing.value[i].set(e.x,e.y,e.z,0),Y.uPingP.value[i]=t}blow(){if(this.since<1.1)return!1;this.since=0;let e=this.c.me.pos;return this.ring(e,1),this.c.audio.play(`cry`,{gain:.8}),this.c.events.emit(`ping`,{pos:e,power:1}),this.answer&&(this.due=1.5+Math.min(1.8,e.distanceTo(this.answer)/500)),!0}update(e){this.since+=e,this.rings.forEach((t,n)=>{if(t.p<=0)return;t.r+=t.v*e,Y.uPing.value[n].w=t.r;let r=1-t.r/t.max;r<=0?(t.p=0,Y.uPingP.value[n]=0):Y.uPingP.value[n]=t.p*Math.min(1,r*1.6)}),this.due>0&&(this.due-=e)<=0&&this.answer&&this.reply()}reply(e=!1){let t=this.answer;if(!t)return;let n=this.c.me.pos,r=this.echo.copy(t).sub(n),i=r.length();r.multiplyScalar(1/Math.max(i,.001)),this.c.audio.play(`answer`,{pos:this.echo.clone().multiplyScalar(Math.min(i,46)).add(n),gain:e?.5:1,ref:30}),this.c.ui.compass(t);for(let e=0;e<26;e++){let t=5+e*2.1;if(t>i)break;let a=Math.sin(e*.9)*.5;this.c.puffs.one(n.x+r.x*t+a*r.z,n.y+r.y*t+Math.cos(e*1.3)*.4,n.z+r.z*t-a*r.x,r.x*5,r.y*5+.3,r.z*5,2.6,.42,[1.3,.82,.34],!1,0,.8,.12,e*.05)}this.onAnswer?.()}},w6=`
in vec2 vUv;
layout(location = 0) out vec4 oCol;
layout(location = 1) out vec4 oInf;
uniform sampler2D tDepth, tHist, tHistInf;
uniform mat4 uInvVP, uPrevVP;
uniform float uFrame, uKeep, uSteps;
uniform sampler2D uWake; uniform vec3 uWakeAt;

vec3 world(vec2 uv, float z){ vec4 q = uInvVP * vec4(vec3(uv, z) * 2. - 1., 1.); return q.xyz / q.w; }
float halo(vec3 ro, vec3 rd, vec3 l, float a, float b, float soft){
  vec3 q = l - ro; float m = dot(q, rd); float h = sqrt(max(dot(q, q) - m * m, 0.) + soft);
  return (atan((b - m) / h) - atan((a - m) / h)) / h;
}
/** Top and bottom of the layer over a point. */
float cloudTop(vec2 xz, out float bot){
  vec4 n = textureLod(uN3, vec3(xz.x * .0024 + uTime * .0006, .37 + uTime * .0011, xz.y * .0024), 0.);
  float m = textureLod(uN3, vec3(xz.x * .0093 - uTime * .0014, .71, xz.y * .0093), 0.).r;
  float top;
  if (uSlab.w > .5) {
    float r = length(xz);
    float in_ = 1. - smoothstep(300., 350., r);
    top = mix(36. + (n.r - .5) * 64. + (m - .5) * 24., 184. + (n.r - .5) * 26. + (m - .5) * 13., in_);
    // Over the forest only a thin breath of it
    top -= 70. * smoothstep(800., 960., r);
    bot = mix(-64., 147., in_);
  } else { top = uSlab.y - 10. + (n.r - .5) * 26. + (m - .5) * 10.; bot = uSlab.x; }
  vec2 w = (xz - uWakeAt.xy) / uWakeAt.z; float e = max(abs(w.x), abs(w.y));
  if (e < .5) top -= texture(uWake, w + .5).r * 13. * smoothstep(.5, .42, e);
  return top;
}
float cloudDensity(vec3 p, float top, float bot){
  float d = smoothstep(top + 2., top - 12., p.y) * smoothstep(bot, bot + 9., p.y);
  if (d <= 0.) return 0.;
  vec4 n = textureLod(uN3, p * vec3(.021, .028, .021) + vec3(uTime * .0035, -uTime * .004, 0.), 0.);
  d = sat(d - (1. - d) * n.r * 1.3 - (1. - d) * (1. - n.b) * .45);
  return d * uSlab.z * mix(.1, 1., smoothstep(4., 34., distance(p, uCam)));
}
void main(){
  float z = textureLod(tDepth, vUv, 0.).r;
  vec3 wp = world(vUv, z), far = world(vUv, 1.);
  vec3 ro = uCam, rd = normalize(far - ro);
  float hit = z >= 1. ? 6000. : distance(wp, ro);
  float end = min(hit, 3400.);
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * uFrame, vec2(.06711056, .00583715))));

  float inv = abs(rd.y) < 1e-4 ? 1e4 * (rd.y < 0. ? -1. : 1.) : 1. / rd.y;
  float t1 = (uSlab.x - ro.y) * inv, t2 = (uSlab.y + 4. - ro.y) * inv;
  float in0 = max(min(t1, t2), 0.), in1 = min(max(t1, t2), end);
  if (uSlab.z <= 0.) in1 = -1.;

  vec3 S = vec3(0.); float T = 1., mean = 0., wsum = 0.;
  vec3 hz = hazeCol(rd);
  float lampMist = .26 * min(1., .0022 / max(uAir.x, .0004) + .06);
  float seg = in1 > in0 ? in0 : end;
  { float k = exp(-hazeDepth(ro, ro + rd * seg)); S += hz * (1. - k); T *= k; }

  if (in1 > in0) {
    float mu = max(dot(rd, uMoonDir), 0.);
    float ph = .55 + .5 * pow(mu, 5.) + 1.5 * pow(mu, 42.);
    float t = in0;
    vec3 ambHi = mix(uAmbUp * .9 + skyCol(normalize(vec3(uMoonDir.x, .25, uMoonDir.z))) * .5, uSlabCol, 1. - uSlab.w), ambLo = mix(uAmbDown * .5, uSlabCol * .35, 1. - uSlab.w);
    int steps = int(uSteps);
    for (int i = 0; i < steps; i++) {
      float dt = clamp(t * .05, 1.8, 60.);
      vec3 p = ro + rd * (t + dt * ign);
      float bot, top = cloudTop(p.xz, bot);
      // High above the billows there is nothing to look at
      float gap = p.y - top - 4.;
      if (gap > 0.) dt = max(dt, min(gap * .55 / max(abs(rd.y), .12), 90.));
      dt = min(dt, in1 - t);
      if (dt < .05) break;
      p = ro + rd * (t + dt * ign);
      top = gap > 0. ? cloudTop(p.xz, bot) : top;
      float hzd = hazeAt(p.y), d = cloudDensity(p, top, bot);
      float ka = exp(-(d + hzd) * dt);
      vec3 l;
      if (d > 0.) {
        float bg, up = cloudTop(p.xz + uMoonDir.xz * 26., bg);
        float lean = sat(.5 - (up - top) * .05), deep = max(top - p.y, 0.);
        l = uMoonCol * uSlab.w * exp(-deep * .12) * (.12 + .95 * lean) * ph * .5;
        l += mix(ambLo, ambHi, exp(-deep * .055)) * (.5 + .5 * lean);
        l = mix(hz, l, d / (d + hzd));
      } else l = hz;
      vec3 q = uLampPos - p; float d2 = dot(q, q);
      l += uLampCol * lampFall(d2, 60.) * lampMist;
      for (int k = 0; k < PINGS; k++) if (uPingP[k] > 0.) {
        float w = uPing[k].w - distance(p, uPing[k].xyz);
        l += vec3(1., .66, .3) * uPingP[k] * exp(-w * w / 18.) * .8;
      }
      float g = T * (1. - ka);
      S += l * g; T *= ka;
      mean += (t + dt * ign) * g; wsum += g;
      t += dt;
      if (T < .015 || t >= in1 - .01) break;
    }
    if (t < in1 - 1. && T > .015) { float k = exp(-(in1 - t) * uSlab.z * .08); S += T * (1. - k) * ambHi * .8; T *= k; }
    if (end > in1 && T > .01) {
      float k = exp(-hazeDepth(ro + rd * in1, ro + rd * end));
      S += hz * (1. - k) * T; T *= k;
    }
  }
  // Every lamp gets its own breath of light
  // In a storm the light does not carry: the glow stays close and the night stays blue
  float thick = .0018 + min(uAir.x, .0042) * .36;
  S += uLampCol * halo(ro, rd, uLampPos, 0., end, 2.) * thick;
  for (int i = 0; i < LIGHTS; i++) {
    if (uPL[i].y < -9000.) continue;
    float dl = distance(uPL[i].xyz, ro);
    S += uPC[i] * halo(ro, rd, uPL[i].xyz, 0., end, 2. + uPL[i].w * .05) * thick * .8 * exp(-hazeDepth(ro, uPL[i].xyz));
  }
  if (uFlash.w > .001) S += vec3(.5, .62, 1.) * uFlash.w * halo(ro, rd, uFlash.xyz, 0., end, 400.) * .9;

  float dist = wsum > .02 ? mix(end, mean / wsum, sat(wsum * 1.4)) : end;
  vec4 now = vec4(S, T);
  vec4 c = uPrevVP * vec4(ro + rd * min(dist, 3000.), 1.);
  vec2 pv = c.xy / c.w * .5 + .5;
  if (c.w > 0. && all(greaterThan(pv, vec2(0.))) && all(lessThan(pv, vec2(1.)))) {
    float same = 1. - smoothstep(.04, .16, abs(texture(tHistInf, pv).x - hit) / hit);
    now = mix(now, texture(tHist, pv), uKeep * same);
  }
  oCol = now;
  oInf = vec4(hit, dist, 0., 1.);
}
`,T6=`in vec3 position; out vec2 vUv; void main(){ vUv = position.xy * .5 + .5; gl_Position = vec4(position, 1.); }`,E6=new So().setAttribute(`position`,new io(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),eb=class e{scene=new wi;mat;static cam=new lu(-1,1,1,-1,0,1);constructor(e,t,n=!1){this.mat=new al({glslVersion:yt,vertexShader:`precision highp float;
${T6}`,fragmentShader:(n?u0:`precision highp float;
`)+e,uniforms:n?{...Y,...t}:t,depthTest:!1,depthWrite:!1,blending:0});let r=new H(E6,this.mat);r.frustumCulled=!1,this.scene.add(r)}draw(t,n){t.setRenderTarget(n),t.render(this.scene,e.cam)}},tb=e=>({value:e}),nb=(e,t,n=1,r=o)=>new ur(e,t,{type:g,format:w,minFilter:r,magFilter:r,depthBuffer:!1,count:n,generateMipmaps:!1}),rb={low:{px:8e5,div:3,steps:26,msaa:0},mid:{px:15e5,div:2.5,steps:34,msaa:4},high:{px:26e5,div:2,steps:44,msaa:4}},ib=class{r;scene=new wi;over=new wi;tier=`mid`;scale=1;main;comp;cloud=[];down=[];up=[];flip=0;frame=0;prevVP=new pr;w=0;h=0;pCloud;pComp;pDown;pUp;pFinal;final={uFade:tb(0),uTint:tb(0),uCold:tb(0),uBlur:tb(0),uFlashW:tb(0),uGrain:tb(1)};constructor(e){this.r=e,e.toneMapping=0,e.outputColorSpace=I,e.autoClear=!1,e.info.autoReset=!1,this.pCloud=new eb(w6,{tHist:tb(null),tHistInf:tb(null),uPrevVP:tb(this.prevVP),uFrame:tb(0),uKeep:tb(.88),uSteps:tb(40)},!0),this.pComp=new eb(`
      in vec2 vUv; out vec4 o;
      uniform sampler2D tMain, tDepth, tCloud, tInf; uniform mat4 uInvVP; uniform vec2 uRes, uLow;
      float dist(vec2 uv){ float z = textureLod(tDepth, uv, 0.).r; if (z >= 1.) return 6000.; vec4 q = uInvVP * vec4(vec3(uv, z) * 2. - 1., 1.); return distance(q.xyz / q.w, uCam); }
      void main(){
        vec3 c = textureLod(tMain, vUv, 0.).rgb;
        float d = dist(vUv);
        // The clouds were drawn small: of the four nearest take those that lie at the same depth
        vec2 g = vUv * uLow - .5, f = fract(g), b = (floor(g) + .5) / uLow, s = 1. / uLow;
        vec4 sum = vec4(0.); float ws = 0.;
        for (int i = 0; i < 4; i++) {
          vec2 e = vec2(float(i & 1), float(i >> 1)), uv = b + e * s;
          float dd = textureLod(tInf, uv, 0.).x;
          float w = mix(1. - f.x, f.x, e.x) * mix(1. - f.y, f.y, e.y) / (.0006 + abs(dd - d) / min(d, dd)) + 1e-5;
          sum += textureLod(tCloud, uv, 0.) * w; ws += w;
        }
        sum /= ws;
        // A thin dark line where near things stand before far ones, as if drawn with a brush
        if (d < 900.) {
          vec2 px = 1.15 / uRes; float m = 0.;
          m = max(max(dist(vUv + vec2(px.x, 0.)), dist(vUv - vec2(px.x, 0.))), max(dist(vUv + vec2(0., px.y)), dist(vUv - vec2(0., px.y))));
          c *= 1. - .42 * smoothstep(.03, .16, (m - d) / d) * smoothstep(900., 100., d) * smoothstep(1.2, 4., d);
        }
        o = vec4(c * sum.a + sum.rgb, 1.);
      }`,{tMain:tb(null),tCloud:tb(null),tInf:tb(null),uLow:tb(new _n)},!0),this.pDown=new eb(`
      in vec2 vUv; out vec4 o; uniform sampler2D t; uniform vec2 px; uniform float first;
      void main(){
        vec3 a = texture(t, vUv + px * vec2(-1., -1.)).rgb, b = texture(t, vUv + px * vec2(1., -1.)).rgb, c = texture(t, vUv + px * vec2(-1., 1.)).rgb, d = texture(t, vUv + px).rgb, e = texture(t, vUv).rgb;
        if (first > .5) { a /= 1. + max(a.r, max(a.g, a.b)) * .25; b /= 1. + max(b.r, max(b.g, b.b)) * .25; c /= 1. + max(c.r, max(c.g, c.b)) * .25; d /= 1. + max(d.r, max(d.g, d.b)) * .25; e /= 1. + max(e.r, max(e.g, e.b)) * .25; }
        vec3 s = (a + b + c + d) * .19 + e * .24;
        if (first > .5) { float l = max(s.r, max(s.g, s.b)); s *= smoothstep(.12, 1.1, l); }
        o = vec4(max(s, 0.), 1.);
      }`,{t:tb(null),px:tb(new _n),first:tb(0)}),this.pUp=new eb(`
      in vec2 vUv; out vec4 o; uniform sampler2D t, below; uniform vec2 px;
      void main(){
        vec3 s = texture(below, vUv).rgb * .25;
        for (int i = 0; i < 4; i++) { float a = float(i) * 1.5708; s += texture(below, vUv + vec2(cos(a), sin(a)) * px * 1.4).rgb * .125; s += texture(below, vUv + vec2(cos(a + .7854), sin(a + .7854)) * px * 1.7).rgb * .0625; }
        o = vec4(texture(t, vUv).rgb + s * .92, 1.);
      }`,{t:tb(null),below:tb(null),px:tb(new _n)}),this.pFinal=new eb(`
      in vec2 vUv; out vec4 o; uniform sampler2D t, bloom; uniform vec2 px; uniform float uFade, uTint, uCold, uBlur, uFlashW, uGrain, uExpo, uTime;
      float h1(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
      // A film with a dark toe: night must stay night
      vec3 film(vec3 x){ x = max(x, 0.) * 1.25; return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
      void main(){
        vec2 q = vUv - .5;
        vec3 c;
        if (uBlur > .001) { c = vec3(0.); for (int i = 0; i < 7; i++) { float k = 1. - uBlur * .09 * float(i) / 6.; c += texture(t, q * k + .5).rgb; } c /= 7.; }
        else {
          float ca = dot(q, q) * .0022;
          c = vec3(texture(t, vUv + q * ca).r, texture(t, vUv).g, texture(t, vUv - q * ca).b);
        }
        c += texture(bloom, vUv).rgb * .085;
        c *= uExpo;
        c = mix(c, vec3(dot(c, vec3(.3, .5, .2))) * vec3(.55, .8, 1.25), uCold);
        c *= mix(1., 1. - dot(q, q) * 1.15, .8);
        c = film(c);
        float l = dot(c, vec3(.3, .55, .15));
        // Cold shadows, warm lights
        c = mix(c, c * vec3(.9, .98, 1.12), (1. - smoothstep(0., .4, l)) * .55);
        c = mix(vec3(l), c, 1.1);
        c = pow(c, vec3(1. / 2.2));
        c += (h1(gl_FragCoord.xy + fract(uTime) * 619.) - .5) * .022 * uGrain * (1. - l * .6);
        c = mix(c, vec3(1.), uFlashW);
        c *= 1. - uFade;
        o = vec4(c, 1.);
      }`,{t:tb(null),bloom:tb(null),px:tb(new _n),uExpo:Y.uExpo,uTime:Y.uTime,...this.final})}setTier(e){this.tier=e,this.w=0}resize(e,t){let n=rb[this.tier],i=Math.min(devicePixelRatio||1,2),a=e*t*i*i,s=Math.min(1,Math.sqrt(n.px/a))*this.scale,c=Math.max(320,Math.round(e*i*s/2)*2),l=Math.max(200,Math.round(t*i*s/2)*2);if(c===this.w&&l===this.h)return;this.w=c,this.h=l,this.r.setPixelRatio(1),this.r.setSize(c,l,!1),[this.main,this.comp,...this.cloud,...this.down,...this.up].forEach(e=>e?.dispose()),this.main=new ur(c,l,{type:g,format:w,samples:n.msaa,minFilter:o,magFilter:o,depthBuffer:!0,generateMipmaps:!1}),this.main.depthTexture=new vc(c,l,h),this.comp=nb(c,l);let u=Math.round(c/n.div),d=Math.round(l/n.div);this.cloud=[nb(u,d,2),nb(u,d,2)];for(let e of this.cloud)e.textures[1].minFilter=e.textures[1].magFilter=r;this.down=[],this.up=[];let f=c,p=l;for(let e=0;e<6;e++)f=Math.max(2,f>>1),p=Math.max(2,p>>1),this.down.push(nb(f,p)),e<5&&this.up.push(nb(f,p));Y.tDepth.value=this.main.depthTexture,Y.uRes.value.set(c,l),this.pCloud.mat.uniforms.uSteps.value=n.steps,this.frame=0}get size(){return[this.w,this.h]}render(e){let t=this.r;t.info.reset(),e.updateMatrixWorld(),Y.uCam.value.setFromMatrixPosition(e.matrixWorld),Y.uVP.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),Y.uInvVP.value.copy(Y.uVP.value).invert(),t.setRenderTarget(this.main),t.clear(),t.render(this.scene,e);let n=this.cloud[this.flip],r=this.cloud[1-this.flip];this.flip=1-this.flip;let i=this.pCloud.mat.uniforms;i.tHist.value=r.textures[0],i.tHistInf.value=r.textures[1],i.uFrame.value=this.frame%64,i.uKeep.value=this.frame<2?0:.88,this.pCloud.draw(t,n);let a=this.pComp.mat.uniforms;a.tMain.value=this.main.texture,a.tCloud.value=n.textures[0],a.tInf.value=n.textures[1],a.uLow.value.set(n.width,n.height),this.pComp.draw(t,this.comp),t.render(this.over,e);let o=this.comp;this.down.forEach((e,n)=>{let r=this.pDown.mat.uniforms;r.t.value=o.texture,r.px.value.set(1/o.width,1/o.height),r.first.value=+!n,this.pDown.draw(t,e),o=e});for(let e=4;e>=0;e--){let n=this.pUp.mat.uniforms;n.t.value=this.down[e].texture,n.below.value=o.texture,n.px.value.set(1/o.width,1/o.height),this.pUp.draw(t,this.up[e]),o=this.up[e]}let s=this.pFinal.mat.uniforms;s.t.value=this.comp.texture,s.bloom.value=o.texture,s.px.value.set(1/this.w,1/this.h),this.pFinal.draw(t,null),this.prevVP.copy(Y.uVP.value),this.frame++}};function ab(){let e=new H(new So().setAttribute(`position`,new io(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),new il({uniforms:Y,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vP; void main(){ vP = position.xy; gl_Position = vec4(position.xy, 1., 1.); }`,fragmentShader:u0+`
      uniform mat4 uInvVP; varying vec2 vP;
      float ridge(float a, float k, float s){ float n = textureLod(uN3, vec3(cos(a) * k, sin(a) * k, s), 0.).r, m = textureLod(uN3, vec3(cos(a) * k * 3.7, sin(a) * k * 3.7, s + .4), 0.).r; return n * .72 + (1. - abs(m * 2. - 1.)) * .28; }
      vec3 stars(vec3 d){
        vec3 c = vec3(0.);
        for (int i = 0; i < 2; i++) {
          vec3 q = d * (i == 0 ? 150. : 320.), id = floor(q), f = fract(q) - .5;
          float h = hash13(id + float(i) * 71.);
          if (h > (i == 0 ? .987 : .972)) {
            vec3 o = vec3(hash13(id + 3.), hash13(id + 7.), hash13(id + 11.)) - .5;
            float r = length(f - o * .5), tw = .65 + .35 * sin(uTime * (1. + h * 3.) + h * 900.);
            c += mix(vec3(.7, .82, 1.), vec3(1., .86, .7), hash13(id + 19.)) * smoothstep(.17, 0., r) * (i == 0 ? 1.5 : .5) * tw;
          }
        }
        return c;
      }
      vec3 aurora(vec3 d){
        if (d.y < .02) return vec3(0.);
        vec3 c = vec3(0.); float j = hash1(gl_FragCoord.xy + fract(uTime) * 91.);
        for (int i = 0; i < 16; i++) {
          float h = (float(i) + j) / 16.;
          vec2 p = d.xz / (d.y + .13) * (1. + h * .55);
          vec2 w = vec2(textureLod(uN3, vec3(p * .10, uTime * .004), 0.).r, textureLod(uN3, vec3(p * .10 + .5, uTime * .004 + .3), 0.).r) - .5;
          float n = textureLod(uN3, vec3(p * vec2(.055, .11) + w * .34 + vec2(uTime * .0011, 0.), .22 + uTime * .0016), 0.).r;
          float b = pow(sat(1. - abs(n - .52) * 9.), 3.);
          b *= .35 + .65 * textureLod(uN3, vec3(p * 1.1 + w * 2., uTime * .02), 0.).g * 1.6;
          vec3 k = mix(vec3(.10, 1., .48), vec3(.42, .22, 1.), smoothstep(.12, .85, h));
          c += k * b * exp(-h * 2.4) * smoothstep(0., .1, h + .04);
        }
        return c / 16. * smoothstep(.02, .22, d.y) * uAurora;
      }
      void main(){
        vec4 q = uInvVP * vec4(vP, 1., 1.); vec3 d = normalize(q.xyz / q.w - uCam);
        vec3 c = skyCol(d);
        float mu = dot(d, uMoonDir);
        c += stars(d) * smoothstep(-.02, .25, d.y) * (1. - smoothstep(.975, .999, mu)) * .5;
        // The river of stars
        float band = dot(d, normalize(vec3(.72, .42, .55))); float g = exp(-band * band * 16.);
        vec3 gn = textureLod(uN3, d * 1.3, 0.).rgb, gm = textureLod(uN3, d * 4.1, 0.).rgb;
        c += vec3(.36, .46, .72) * g * sat(gn.r * 1.6 - .5) * (.35 + gm.g) * .10 * smoothstep(-.05, .3, d.y);
        c += aurora(d) * 2.6;
        // The moon
        float r = acos(clamp(mu, -1., 1.)) / .043;
        if (r < 1.3) {
          vec3 u_ = normalize(cross(vec3(0., 1., 0.), uMoonDir)), v_ = cross(uMoonDir, u_);
          vec2 s = vec2(dot(d, u_), dot(d, v_)) / .043;
          float n = textureLod(uN3, vec3(s * .16 + .3, .5), 0.).r * .7 + textureLod(uN3, vec3(s * .5, .1), 0.).g * .3;
          c = mix(c, vec3(1.0, 1.02, .98) * (1.9 - .9 * smoothstep(.45, .66, n)) * (.72 + .28 * sqrt(max(1. - r * r, 0.))), smoothstep(1.02, .97, r));
        }
        // Range behind range, each paler than the one before it
        float a = atan(d.x, -d.z), e = d.y + .006 * (uCam.y - 100.) / 120.;
        for (int i = 0; i < 4; i++) {
          float f = float(i), h = .010 + (3. - f) * .021 + (ridge(a, .55 + f * .32, f * .23 + .1) - .42) * (.24 - f * .035);
          float w = smoothstep(h + .0018, h - .0018, e);
          vec3 k = mix(skyCol(normalize(vec3(d.x, .05, d.z))) * .92, uSkyTop * .8 + uSkyLow * .16, .26 + f * .15);
          k = mix(k, k * 1.35 + uMoonCol * .016, sat((h - e) * -30. + .9) * .5);
          c = mix(c, mix(skyCol(normalize(vec3(d.x, .02, d.z))), k, smoothstep(-.05, h, e) * .85 + .1), w);
        }
        float k = exp(-uAir.x * 1500. * mix(1., .25 + .75 * exp(-max(d.y, 0.) * 5.), uAir.w));
        c = mix(uFog, c, uAir.w);
        gl_FragColor = vec4(c, 1.); // the mist is laid over this by the clouds
      }`}));return e.frustumCulled=!1,e.renderOrder=-1e3,e}var ob=44,sb=C1*2/ob,cb=28,lb=-1e3,ub=62,db=e=>new Uint8Array(e?(e.match(/../g)??[]).map(e=>parseInt(e,16)):[]),fb=class{c;seen=new Uint8Array(397);land=null;cut=null;bark=null;constructor(e){this.c=e;let t=db(e.save.d.seen);t.length===this.seen.length&&(this.seen=t)}mark(e){let t=1<<(e&7);return this.seen[e>>3]&t?!1:(this.seen[e>>3]|=t,!0)}is(e){return!!(this.seen[e>>3]&1<<(e&7))}look(){let e=this.c.me.pos,t=Math.floor((e.x+C1)/sb),n=Math.floor((e.z+C1)/sb),r=e.y>300?3:2,i=!1;if(this.c.env.below<.5)for(let e=-r;e<=r;e++)for(let a=-r;a<=r;a++)e*e+a*a<=r*r+1&&t+e>=0&&n+a>=0&&t+e<ob&&n+a<ob&&(i=this.mark(t+e+(n+a)*ob)||i);else{let n=Math.floor((e.y-lb)/ub);for(let e=-2;e<=2;e++)for(let r=-1;r<=1;r++)t+e>=0&&t+e<ob&&n+r>=0&&n+r<cb&&(i=this.mark(1936+t+e+(n+r)*ob)||i)}i&&(this.c.save.d.seen=Array.from(this.seen,e=>e.toString(16).padStart(2,`0`)).join(``))}canvas(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n}build(){let e=(this.bark=this.canvas(1500,900)).getContext(`2d`),t=e.createLinearGradient(0,0,0,900);t.addColorStop(0,`#d9c3a0`),t.addColorStop(.5,`#cbb089`),t.addColorStop(1,`#b8986e`),e.fillStyle=t,e.fillRect(0,0,1500,900);for(let t=0;t<900;t++){let t=Math.random()*900,n=20+Math.random()**3*260;e.fillStyle=`rgba(${Math.random()<.5?`86,58,34`:`244,228,198`},${.03+Math.random()*.08})`,e.fillRect(Math.random()*1500-60,t,n,.6+Math.random()*1.6)}for(let t=0;t<90;t++)e.fillStyle=`rgba(70,42,22,${.16+Math.random()*.25})`,e.beginPath(),e.ellipse(Math.random()*1500,Math.random()*900,7+Math.random()*30,1+Math.random()*2,0,0,7),e.fill();let n=e.createRadialGradient(750,450,300,750,450,900);n.addColorStop(0,`rgba(60,30,10,0)`),n.addColorStop(1,`rgba(46,20,6,.72)`),e.fillStyle=n,e.fillRect(0,0,1500,900);let r=(this.land=this.canvas(760,760)).getContext(`2d`),i=r.createImageData(760,760),a=new Float32Array(36481);for(let e=0;e<=190;e++)for(let t=0;t<=190;t++)a[t+e*191]=_v((t/190-.5)*2*C1,(e/190-.5)*2*C1);let o=(e,t)=>{let n=Math.min(189,e|0),r=Math.min(189,t|0),i=e-n,o=t-r,s=n+r*191;return(a[s]*(1-i)+a[s+1]*i)*(1-o)+(a[s+190+1]*(1-i)+a[s+190+2]*i)*o};for(let e=0;e<760;e++)for(let t=0;t<760;t++){let n=t/760*190,r=e/760*190,a=Math.hypot(t/760-.5,e/760-.5)*2;if(a>1)continue;let s=o(n,r),c=o(Math.min(190,n+.5),r)-s,l=o(n,Math.min(190,r+.5))-s,u=Math.hypot(c,l)/6.8,d=s/36,f=Math.abs(d-Math.round(d))*36/Math.max(1.2,u*7),p=Math.max(0,1-f*1.1),m=Math.max(0,(c-l)/26),h=s<0?.13*((t+e)%7<1.2?1:.2):0,g=Math.min(1,p*.62+m*.5*((t*2+e)%5<2?1:.35)+h+(a>.985?.6:0)),_=(t+e*760)*4;i.data[_]=58,i.data[_+1]=30,i.data[_+2]=14,i.data[_+3]=g*235}r.putImageData(i,0,0);let s=(this.cut=this.canvas(560,760)).getContext(`2d`),c=s.createImageData(560,760),l=new Float32Array(26600);for(let e=0;e<190;e++)for(let t=0;t<140;t++){let n=t/140*1500-720,r=760-e/190*1760,i=1e9;for(let e of[0,60,-60,150])i=Math.min(i,Math.max(fv(n,r,e),0)===0?-1:fv(n,r,e));Math.hypot(n,0)<20&&r>-200&&r<230&&(i=-1),l[t+e*140]=r>_v(n,0)?-2:i}for(let e=0;e<760;e++)for(let t=0;t<560;t++){let n=t/4|0,r=e/4|0,i=l[n+r*140],a=i>0&&(l[Math.max(0,n-1)+r*140]<0||l[Math.min(139,n+1)+r*140]<0||l[n+Math.max(0,r-1)*140]<0||l[n+Math.min(189,r+1)*140]<0),o=(t+e*560)*4;c.data[o]=50,c.data[o+1]=25,c.data[o+2]=12,c.data[o+3]=i>0?a?225:(t+e)%6<2?104:62:i===-1?14:0}s.putImageData(c,0,0)}fog(e,t,n,r){let i=e.width,a=e.height,o=this.canvas(t,n),s=o.getContext(`2d`);s.fillStyle=`#000`;for(let e=0;e<n;e++)for(let n=0;n<t;n++)r(n,e)&&s.fillRect(n,e,1,1);let c=this.canvas(i,a),l=c.getContext(`2d`);return l.filter=`blur(9px)`,l.drawImage(o,0,0,i,a),l.filter=`none`,l.globalCompositeOperation=`source-in`,l.drawImage(e,0,0),c}draw(e){this.land||this.build();let t=this.c;e.width=1500,e.height=900;let n=e.getContext(`2d`);n.drawImage(this.bark,0,0);let r=e=>70+(e/C1*.5+.5)*760,i=e=>70+(e/C1*.5+.5)*760,a=e=>890+(e+720)/1500*560,o=e=>70+(760-e)/1760*760;n.drawImage(this.fog(this.land,ob,ob,(e,t)=>this.is(e+t*ob)),70,70),n.drawImage(this.fog(this.cut,50,60,(e,t)=>{let n=e/50*1500-720,r=760-t/60*1760,i=Math.floor((n+C1)/sb),a=Math.floor((r-lb)/ub);return r>170&&this.is(i+968)||a>=0&&a<cb&&this.is(1936+i+a*ob)}),890,70),n.strokeStyle=`rgba(58,28,12,.5)`,n.setLineDash([3,7]),n.beginPath(),n.moveTo(860,90),n.lineTo(860,810),n.stroke(),n.setLineDash([]);let s=`rgba(52,24,10,.92)`,c=`rgba(158,34,22,.95)`;if(n.fillStyle=s,n.textAlign=`center`,n.font=`30px "MaShan", serif`,n.fillText(`山 外`,130,56),n.fillText(`山 里`,930,56),t.save.has(`hall`))for(let e of r0)n.beginPath(),n.arc(r(e.x),i(e.z),e.r/C1*760*.5,0,7),n.lineWidth=1.4,n.strokeStyle=c,n.stroke();for(let e of n0)if(this.is(Math.floor((e.x+1300)/sb)+Math.floor((e.z+1300)/sb)*ob)){n.beginPath();let t=r(e.x),a=i(e.z);n.moveTo(t-9,a+7),n.lineTo(t,a-9),n.lineTo(t+9,a+7),n.lineWidth=2,n.strokeStyle=s,n.stroke()}n.setLineDash([2,5]),n.strokeStyle=c,n.beginPath(),e0.forEach((e,t)=>t?n.lineTo(r(e[0]),i(e[2])):n.moveTo(r(e[0]),i(e[2]))),n.stroke(),n.setLineDash([]),n.font=`15px "WenKai", serif`,n.textAlign=`left`;let l=[];for(let e of T3){let u=t.journal.where.get(e.id);if(!u||!t.save.has(e.id))continue;let d=u.y<_v(u.x,u.z)-24,f=d?a(u.x):r(u.x),p=d?o(u.y):i(u.z);n.fillStyle=e.g===`relic`?c:s,n.beginPath(),n.arc(f,p,3.4,0,7),n.fill();let m=p+5;for(let e=0;e<12&&l.some(e=>Math.abs(e[0]-f)<90&&Math.abs(e[1]-m)<15);e++)m+=15;l.push([f,m]),n.fillText(e.n,f+8,m)}let u=t.me.pos,d=(e,t,r)=>{n.save(),n.translate(e,t),n.rotate(r),n.fillStyle=c,n.beginPath(),n.moveTo(0,-13),n.lineTo(8,9),n.lineTo(0,4),n.lineTo(-8,9),n.fill(),n.restore()};t.env.below<.5?d(r(u.x),i(u.z),-t.me.yaw):d(a(u.x),o(u.y),0);let f=t.story.target;if(f){let e=f.y<_v(f.x,f.z)-24,t=e?a(f.x):r(f.x),s=e?o(f.y):i(f.z);n.strokeStyle=c,n.lineWidth=2;for(let e of[9,15])n.beginPath(),n.arc(t,s,e,0,7),n.stroke()}}},pb=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.innerHTML=n),r},mb=class{root=document.getElementById(`ui`);sayBox=pb(`div`,`say`);goalBox=pb(`div`,`goal`);chap=pb(`div`,`chap`);big=pb(`div`,`big`);toast=pb(`div`,`toast`);hintBox=pb(`div`,`hints`);comp=pb(`div`,`comp`,`<i></i>`);count=pb(`div`,`count`);sheet=pb(`div`,`sheet`);touchBox=pb(`div`,`touch`);vign=pb(`div`,`vign`);queue=[];left=0;page=`none`;get open(){return this.page}set open(e){this.page=e,this.root.classList.toggle(`shut`,e!==`none`)}c;chart;compAt=null;compT=0;v=new z;goalText=``;onQuality=()=>{};constructor(){this.root.append(this.vign,this.comp,this.goalBox,this.count,this.chap,this.big,this.toast,this.hintBox,this.sayBox,this.touchBox,this.sheet)}bind(e){this.c=e,this.chart=new fb(e),matchMedia(`(pointer: coarse)`).matches&&this.touches()}say(e,t=0){this.queue.length>4&&this.queue.shift(),this.queue.push({t:e,s:t||2+e.length*.17})}hush(){this.queue.length=0,this.left=Math.min(this.left,.3)}goal(e){e!==this.goalText&&(this.goalText=e??``,this.goalBox.classList.remove(`on`,`dim`),e&&setTimeout(()=>{this.goalBox.textContent=this.goalText,this.goalText&&this.goalBox.classList.add(`on`),setTimeout(()=>this.goalBox.classList.add(`dim`),7e3)},700))}remind(){this.goalBox.classList.remove(`dim`),setTimeout(()=>this.goalBox.classList.add(`dim`),4e3)}chapter(e,t,n=``){this.chap.innerHTML=`<b>${t}</b><span>${e}</span><em>${n}</em>`,this.chap.classList.add(`on`),setTimeout(()=>this.chap.classList.remove(`on`),6200)}title(e){e!==this.big.classList.contains(`on`)&&(e&&(this.big.innerHTML=`<b><i>雪</i><i>下</i><i>天</i><i>宫</i></b><span>一盏灯，一声哨，十二年</span>`),this.big.classList.toggle(`on`,e))}toastT=0;waiting=[];busy=0;found(e,t,n){this.waiting.push([e,t,n])}showFound(e,t,n){this.busy=3.4,this.toast.className=`toast `+e.g,this.toast.offsetWidth,this.toast.innerHTML=`<b>${e.n}</b><p>${e.t}</p><u>${C3[e.g]}<br>${t}／${n}</u>`,this.toast.classList.add(`on`),clearTimeout(this.toastT),this.toastT=window.setTimeout(()=>this.toast.classList.remove(`on`),5200+e.t.length*70)}hints=new Map;hint(e,t,n){if(this.hints.has(e))return;let r=pb(`div`,`hint`,`${(this.c.input.touch?``:t).split(` `).filter(Boolean).map(e=>`<kbd>${e}</kbd>`).join(``)}<span>${n}</span>`);this.hintBox.append(r),this.hints.set(e,r),requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.add(`on`)))}unhint(e){let t=this.hints.get(e);t&&(this.hints.delete(e),t.classList.remove(`on`),setTimeout(()=>t.remove(),700))}clearHints(){for(let e of[...this.hints.keys()])this.unhint(e)}compass(e,t=4.2){this.compAt=e,this.compT=Math.max(this.compT,t)}update(e,t,n){if(this.left>0)this.left-=e,this.left<=0&&(this.sayBox.classList.remove(`on`),this.left=-.55);else if(this.left<0)this.left=Math.min(0,this.left+e);else if(this.queue.length){let e=this.queue.shift();this.sayBox.textContent=e.t,this.sayBox.classList.add(`on`),this.left=e.s}(this.busy-=e)<0&&this.waiting.length&&!this.big.classList.contains(`on`)&&!this.c.story.led&&this.showFound(...this.waiting.shift()),this.vign.style.opacity=String(n),this.compT-=e;let r=this.comp.style;if(this.compT>0&&this.compAt){let e=this.v.copy(this.compAt).project(t),n=e.z>1,i=e.x,a=e.y;n&&(i=-i,a=-a);let o=n||Math.abs(i)>.86||Math.abs(a)>.8;if(o){let e=Math.max(Math.abs(i)/.86,Math.abs(a)/.8,.001);i/=e,a/=e}r.left=(i*.5+.5)*100+`%`,r.top=(.5-a*.5)*100+`%`,r.opacity=String(Math.min(1,this.compT/1.4)),this.comp.classList.toggle(`edge`,o),this.comp.firstElementChild.style.transform=`rotate(${Math.atan2(i*t.aspect,a)}rad)`}else r.opacity=`0`}start(e,t,n,r){this.open=`start`,this.sheet.className=`sheet first on`,this.sheet.innerHTML=`<div class="wick"></div><h1>雪下天宫</h1><p>${e?`你飞到过 ${t} 处，还有 ${n-t} 处没有见过。`:`戴上耳机。把屋里的灯关掉。`}</p><div class="btns">${e?`<button data-a="go">接着飞</button><button data-a="new" class="low">从头开始</button>`:`<button data-a="go">点灯</button>`}</div><small>键盘鼠标 / 手柄 / 触屏　·　内容含黑暗、虫类与惊吓</small>`;let i=!1;this.sheet.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let n=t.dataset.a;n===`new`&&!i?(i=!0,t.textContent=`真的从头？`):(this.sheet.onclick=null,this.sheet.classList.remove(`on`),this.open=`none`,r(n===`new`))}}loading(e){let t=this.sheet.querySelector(`.wick`);t&&t.style.setProperty(`--k`,String(e))}close(){this.open!==`none`&&this.open!==`start`&&(this.open=`none`,this.sheet.classList.remove(`on`),this.c.input.enabled=!0,this.c.audio.play(`page`,{gain:.5,wet:0}))}menu(){this.open=`menu`,this.c.input.enabled=!1,this.c.input.unlock();let e=this.c.save.set,t=(t,n,r,i)=>`<label>${n}<input type="range" min="${r}" max="${i}" step="0.01" value="${e[t]}" data-k="${t}"></label>`;this.sheet.className=`sheet pause on`,this.sheet.innerHTML=`<div class="card"><h2>歇一歇</h2><div class="btns"><button data-a="go">继续飞</button><button data-a="map">地图</button><button data-a="book">见闻</button>${this.c.story.canRest?`<button data-a="home">回到歇脚处</button>`:``}</div><div class="cols"><section><h3>设置</h3>${t(`master`,`总音量`,0,1)}${t(`music`,`音乐`,0,1)}${t(`sound`,`声响`,0,1)}${t(`sense`,`视角速度`,.3,2.2)}
      <label>画质<select data-k="tier"><option value="auto">自动</option><option value="low">流畅</option><option value="mid">均衡</option><option value="high">精细</option></select></label><label class="ck"><input type="checkbox" data-k="invert"${e.invert?` checked`:``}>上下反转</label><label class="ck"><input type="checkbox" data-k="gentle"${e.gentle?` checked`:``}>减少惊吓与晃动</label></section>
      <section><h3>操作</h3><dl><dt>W A S D</dt><dd>飞</dd><dt>鼠标</dt><dd>朝向</dd><dt>空格 / C</dt><dd>升 / 降</dd><dt>Shift</dt><dd>疾飞</dd><dt>E 或左键</dt><dd>鸣叫，照出轮廓，远处的哨会应</dd><dt>F 或右键</dt><dd>灭灯 / 点灯</dd><dt>M</dt><dd>地图与见闻</dd><dt>1–7</dt><dd>换翅膀</dd></dl><button data-a="reset" class="low">从头开始</button></section></div></div>`,this.sheet.querySelector(`select`).value=e.tier;let n=!1;this.sheet.oninput=t=>{let n=t.target,r=n.dataset.k;e[r]=n.type===`checkbox`?n.checked:n.type===`range`?+n.value:n.value,this.apply()},this.sheet.onclick=e=>{let t=e.target.closest(`button`);if(!t)return;let r=t.dataset.a;if(r===`go`||r===`home`)this.close(),this.c.input.lock(),r===`home`&&this.c.story.rest();else if(r===`map`||r===`book`)this.book(r);else if(r===`reset`){if(!n){n=!0,t.textContent=`真的从头？`;return}this.c.save.wipe(),this.c.save.off=!0,location.reload()}}}apply(){let e=this.c.save.set;this.c.input.sense=e.sense,this.c.input.invert=e.invert,this.c.audio.volumes(),this.c.save.writeSettings(),this.onQuality()}book(e=`map`){let t=this.c;this.open=`book`,t.input.enabled=!1,t.input.unlock(),t.audio.play(`page`,{gain:.6,wet:0});let n=`<nav><button data-a="map" class="${e===`map`?`on`:``}">地图</button><button data-a="book" class="${e===`book`?`on`:``}">见闻 ${t.journal.count}／${t.journal.total}</button><button data-a="x" aria-label="关上">合上</button></nav>`;this.sheet.className=`sheet book on`,e===`map`?(this.sheet.innerHTML=n+`<canvas></canvas>`,t.ui.chart.draw(this.sheet.querySelector(`canvas`))):(T3.filter(e=>!t.journal.has(e.id)),this.sheet.innerHTML=n+`<div class="list">${Object.keys(C3).map(e=>{let n=T3.filter(t=>t.g===e),r=n.filter(e=>t.journal.has(e.id)).length;return`<section><h3>${C3[e]}<small>${r}／${n.length}</small></h3>${n.map(e=>t.journal.has(e.id)?`<article><b>${e.n}</b><p>${e.t}</p></article>`:`<article class="no"><b>？</b><p>${e.c}</p></article>`).join(``)}</section>`}).join(``)}</div>`),this.sheet.oninput=null,this.sheet.onclick=n=>{let r=n.target.closest(`button`);if(!r)return;let i=r.dataset.a;i===`x`?(this.close(),t.input.lock()):i!==e&&this.book(i)}}ending(e,t,n){this.clearHints(),this.goal(null);let r=this.c;this.open=`start`,this.sheet.className=`sheet end `+e,this.sheet.innerHTML=`<div class="roll">${t.map((e,t)=>`<p style="animation-delay:${1+t*3.4}s">${e}</p>`).join(``)}<div class="fin" style="animation-delay:${2.5+t.length*3.4}s"><h1>雪下天宫</h1><p>见闻 ${r.journal.count}／${r.journal.total}</p><div class="btns"><button>飞回去</button></div></div></div>`,this.sheet.offsetWidth,this.sheet.classList.add(`on`),r.input.unlock(),this.sheet.onclick=e=>{e.target.closest(`button`)&&(this.sheet.onclick=null,this.sheet.classList.remove(`on`),this.open=`none`,n())}}touches(){this.c.input.touch=!0;let e=(e,t,n)=>{let r=pb(`button`,e,t);r.addEventListener(`pointerdown`,e=>{e.preventDefault(),r.setPointerCapture(e.pointerId),r.classList.add(`on`),n(!0)});let i=()=>{r.classList.remove(`on`),n(!1)};r.addEventListener(`pointerup`,i),r.addEventListener(`pointercancel`,i),this.touchBox.append(r)},t=this.c.input;e(`t-w`,`哨`,e=>e&&(t.hit.ping=t.hit.any=!0)),e(`t-l`,`灯`,e=>e&&(t.hit.lamp=!0)),e(`t-u`,`升`,e=>t.button(`up`,e)),e(`t-d`,`降`,e=>t.button(`down`,e)),e(`t-b`,`疾`,e=>t.button(`boost`,e)),e(`t-m`,`图`,e=>e&&(t.hit.map=!0)),e(`t-e`,`歇`,e=>e&&(t.hit.menu=!0)),this.touchBox.classList.add(`on`)}hud(e){this.root.classList.toggle(`bare`,!e)}},hb=[.022,.05,.042],gb=[.055,.04,.032],_b=150;function vb(e,t){let n=new Z,r=d_(t);if(n.cyl(0,-1.2,0,.34,.05,15.4,e?6:3,gb),e)for(let e=0,t=74;e<74;e++){let t=(e/74)**.92,i=1.9+t*12.4,a=((1-t)**.8*3.7+.35)*(.78+.4*r()),o=e*2.39996+r()*.5,s=Math.cos(o),c=Math.sin(o),l=a*.36+.16,u=.3+.32*(1-t);n.sheet((e,t)=>{let n=(e-.5)*2,r=n*l*(.35+.65*Math.sin(Math.min(1,t*1.25)*1.9)),o=a*t,d=i+a*.12*t-u*a*t*t-n*n*l*.34;return[s*o-c*r,d,c*o+s*r]},2,4,hb,{flip:!0,j:(t,n)=>[1,n,t,e*.137]})}else for(let e=0;e<4;e++){let t=e/4,i=1.7+t*12.2,a=(1-t)**.85*3.5+.35,o=r()*6;n.sheet((e,t)=>{let n=e*6.2832+o;return[Math.cos(n)*a*t,i+4.4*(1-t)-.23*t*t*a,Math.sin(n)*a*t]},5,1,hb,{both:!0,j:(t,n)=>[0,.45+.55*n,t,e]})}return n.geo()}var yb=`{ float q = distance(p, uCam); if (q < 7. && hash1(gl_FragCoord.xy) > smoothstep(2., 7., q)) discard;
  if (vJ.x > .5) { float u = abs(vJ.z - .5) * 2., k = vJ.y, id = vJ.w; float f = k * 21. + u * 4.6 + id * 9., w = fwidth(f), nd = abs(fract(f) - .5) * 2., keep = mix(smoothstep(.95, .0, u) * .95 + .12, .8 - u * .35, clamp(w * 1.3, 0., 1.)); float tw = texture(uN3, vec3(k * 1.3 + id, u * .6, id * .7)).g;
    if (u > .1 && (nd > keep + .25 || u > (.62 + .75 * tw) * (1.12 - k * k * .55))) discard; alb *= .55 + .7 * nd * (1. - u * .4) + .3 * k; ao = .3 + .7 * k; n = normalize(n + (tw - .5) * .7); } else ao = .35 + .65 * vJ.y; alb *= .6 + .9 * vI.z; }`,bb=class{group=new V;cells=new Map;geo;low;mat;empty=new Set;at=new z(1e9,0,0);fish={value:new z(0,0,0)};constructor(){this.geo=[vb(!0,1),vb(!0,5)],this.low=vb(!1,2),this.mat=X({instanced:!0,double:!0,snow:!0,wrap:.35,gloss:.03,vert:`{ float w = pos.y / 15.; pos.x += sin(uTime * 1.1 + iA.x * 60.) * w * w * .35; pos.z += cos(uTime * .9 + iA.y * 60.) * w * w * .25; }`,frag:yb});let e=new Z;e.lathe(J.tarn[0],62,J.tarn[1],[[190,0],[0,.02]],64,[.1,.2,.25]),this.group.add(new H(e.geo(),X({gloss:.9,uniforms:{uFish:this.fish},decl:`uniform vec3 uFish;`,frag:Sb+`{ vec2 c = vec2(${J.tarn[0].toFixed(1)}, ${J.tarn[1].toFixed(1)}); float a = uTime * .11; vec2 q = p.xz - c - vec2(cos(a), sin(a)) * 26.; q = mat2(-sin(a), cos(a), cos(a), sin(a)) * q; q.y += sin(q.x * .16 - uTime * 1.2) * 1.6 * smoothstep(8., -20., q.x); float w = 4.6 * sqrt(max(0., 1. - pow(abs(q.x - 2.) / 17., 2.))) * smoothstep(-17., 4., q.x) + .7 * smoothstep(-24., -16., q.x) * step(q.x, -8.) * 3.; float s = smoothstep(1.6, -1.2, abs(q.y) - w); alb *= 1. - .85 * s; glow *= 1. - .9 * s; glow += s * smoothstep(.9, .3, length(q - vec2(12.5, 2.4))) * vec3(.8, .5, .1); }`})));let t=new Z;t.lathe(0,131,0,[[332,0],[0,.02]],72,[.07,.13,.17]),this.group.add(new H(t.geo(),X({gloss:.8,frag:Sb})))}make(e,t){let n=e+`,`+t,r=d_(e*7349+t*9151^23505),i=[];for(let n=0;n<74;n++){let n=(e+r())*_b,a=(t+r())*_b,o=Math.hypot(n,a),s=r(),c=.62+r()**2*1.15;if(o>1310||o<700||C0(n/170+5,a/170,3)+u_(900,1050,o)*.16<-.02+s*.34)continue;let l=_v(n,a);if(l>236||l<40||Math.hypot(_v(n+6,a)-_v(n-6,a),_v(n,a+6)-_v(n,a-6))/12>.72)continue;let u=!0;for(let e in J){let t=J[e];if(Math.hypot(n-t[0],a-t[1])<(e===`tarn`?188:e===`army`?132:e===`deer`?150:e===`wolves`?130:e===`tiger`?98:e===`hut`?15:e===`hamlet`?44:e===`windburial`?34:e===`bear`?24:48)){u=!1;break}}u&&((xb(n,a)<15||e0.some(e=>Math.hypot(n-e[0],a-e[2])<24))&&(u=!1),u&&i.push([n,l-.3,a,c*(1-.4*u_(150,236,l)),r()*6.28]))}if(!i.length){this.empty.add(n);return}let a=new hi,o=new Float32Array(i.length*4).map(()=>r()),s=e=>{let t=new So;for(let n in e.attributes)t.setAttribute(n,e.attributes[n]);t.setIndex(e.index),t.setAttribute(`iA`,new tc(o,4));let n=new lc(t,this.mat,i.length);return i.forEach((e,t)=>{a.position.set(e[0],e[1],e[2]),a.rotation.set(0,e[4],0),a.scale.setScalar(e[3]),a.updateMatrix(),n.setMatrixAt(t,a.matrix)}),n.computeBoundingSphere(),n.matrixAutoUpdate=!1,this.group.add(n),n};this.cells.set(n,{near:s(this.geo[e+t&1]),far:s(this.low),n:i.length})}update(e,t){if(this.group.visible=t<.5,!this.group.visible||e.distanceToSquared(this.at)<64)return;let n=0,r=Math.floor(e.x/_b),i=Math.floor(e.z/_b);for(let e=0;e<=7&&n<4;e++)for(let t=-e;t<=e;t++)for(let a=-e;a<=e;a++){if(Math.max(Math.abs(t),Math.abs(a))!==e||n>=4)continue;let o=r+t+`,`+(i+a);!this.cells.has(o)&&!this.empty.has(o)&&(this.make(r+t,i+a),n++)}n||this.at.copy(e);for(let[t,n]of this.cells){let[r,i]=t.split(`,`).map(Number),a=Math.hypot(Math.max(r*_b-e.x,0,e.x-(r+1)*_b),Math.max(i*_b-e.z,0,e.z-(i+1)*_b));n.near.visible=a<95,n.far.visible=a>=95&&a<1050}}},xb=(e,t)=>{let n=1e9;for(let r=0;r+1<e0.length;r++){let i=e0[r],a=e0[r+1],o=a[0]-i[0],s=a[2]-i[2],c=Math.max(0,Math.min(1,((e-i[0])*o+(t-i[2])*s)/(o*o+s*s)));n=Math.min(n,Math.hypot(e-i[0]-o*c,t-i[2]-s*c))}return n},Sb=`{ vec3 a = texture(uN3, vec3(p.xz * .012, .1)).rgb, b = texture(uN3, vec3(p.xz * .06, .4)).rgb; float cr = smoothstep(.02, .0, abs(a.r - .5)) + smoothstep(.03, .0, abs(b.g - .5)) * .5; float sn = smoothstep(.5, .68, a.g * .7 + b.r * .4); n = normalize(vec3((b.r - .5) * .1, 1., (b.g - .5) * .1)); vec3 r = reflect(-v, n); alb = mix(alb + cr * vec3(.16, .2, .22), vec3(.66, .74, .86), sn); glow = skyCol(r) * (.25 + .7 * pow(1. - max(dot(n, v), 0.), 3.)) * (1. - sn); gloss = mix(.9, .05, sn); }`,[Cb,wb,Tb]=E1;function Eb(e,t,n,r,i,a){let o=0;for(let[s,c]of[[3,.36],[10,.36],[27,.32]])o+=c*W(1-bv(e+r*s,t+i*s,n+a*s)*1.5/s,0,1.4);return W(1-o)}function e8(e,t,n,r,i,a){if(r*Cb+i*wb+a*Tb<-.1)return 0;let o=1;e+=r*5,t+=i*5,n+=a*5;for(let r=10;r<900;){let i=t+wb*r;if(i>720)break;let a=i-_v(e+Cb*r,n+Tb*r);if(a<0)return 0;o=Math.min(o,11*a/r),r+=W(a*.7,9,70)}return W(o)}var t8=(e,t,n)=>{let r=Math.imul(Math.round(e*8),374761393)^Math.imul(Math.round(n*8),668265263)^Math.imul(Math.round(t*8),0x41c64e6d);return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296};function n8(e){let t=e.fine?3:8,n={pos:[],idx:[]},r=e.fine?3:0,i=96/t+r*2,a=i>20?2:1,o=Math.ceil(i/a),s=o*t;for(let i=0;i<a;i++)for(let c=0;c<a;c++)for(let l=0;l<a;l++){let a=e.x-r*t+l*s,u=e.y-r*t+c*s,d=e.z-r*t+i*s;if(e.fine&&Math.abs(bv(a+s/2,u+s/2,d+s/2))>s*1.2){let e=1e9,t=-1e9;for(let n=0;n<9;n++){let r=_v(a+n%3*s/2,d+Math.floor(n/3)*s/2);e=Math.min(e,r),t=Math.max(t,r)}if(u>t+12||u+s<e-12)continue}Cv(bv,a,u,d,o,o,o,t,n)}let{pos:c,nor:l,idx:u}=wv(n,bv,t,t*.34),d=c.length/3,f=new Int8Array(d*4),p=new Uint8Array(d*4),m=[];for(let t=0;t<d;t++){let n=c[t*3],r=c[t*3+1],i=c[t*3+2],a=l[t*3],o=l[t*3+1],s=l[t*3+2],u=u_(-34,-8,r-_v(n,i));if(f[t*4]=a*127,f[t*4+1]=o*127,f[t*4+2]=s*127,p[t*4]=Eb(n,r,i,a,o,s)*255,p[t*4+1]=u>0?e8(n,r,i,a,o,s)*u*255:0,p[t*4+2]=xv(n,r,i)*40,p[t*4+3]=u*255,e.fine&&Math.abs(o)>.7){let t=t8(n,r,i);t<.16&&n>=e.x&&n<e.x+96&&r>=e.y&&r<e.y+96&&i>=e.z&&i<e.z+96&&m.push(n,r,i,o,t/.16,xv(n,r,i))}e.fine||(c[t*3]-=a*.9,c[t*3+1]-=o*.9,c[t*3+2]-=s*.9)}return{id:e.id,fine:e.fine,pos:c,nor:f,bake:p,idx:u,spots:new Float32Array(m)}}self.onmessage=e=>{let t=n8(e.data);self.postMessage(t,[t.pos.buffer,t.nor.buffer,t.bake.buffer,t.idx.buffer,t.spots.buffer])};var r8=236,i8=330,a8=class{group=new V;mat=v0();workers=[];idle=[];queue=[];jobs=new Map;id=0;tiles=[];colliders=[];total=0;done=0;onSpots=null;at=new z(1e9,0,0);focus=new z;start(e){let t=Math.max(2,Math.min(5,(navigator.hardwareConcurrency||4)-2));for(let e=0;e<t;e++){let e=new Worker(new URL(new URL(`worker-CjnNZXG3.js`,import.meta.url).href,``+import.meta.url),{type:`module`});e.onmessage=t=>{this.take(t.data),this.idle.push(e),this.feed()},e.onerror=e=>console.error(`worker`,e.message),this.workers.push(e),this.idle.push(e)}this.focus.copy(e);let n=96*Math.sqrt(3)/2+10;for(let e=-15;e<15;e++)for(let t=-15;t<15;t++){let r=e*96,i=t*96,a=r+48,o=i+48;if(Math.hypot(a,o)>1430)continue;let s=1e9,c=-1e9;for(let e=0;e<=4;e++)for(let t=0;t<=4;t++){let n=_v(r+e*24,i+t*24);s=Math.min(s,n),c=Math.max(c,n)}for(let e=Math.floor((T1-30)/96)*96;e<740;e+=96){let t=e+48;!(e<c+16&&e+96>s-16)&&Math.abs(bv(a,t,o))>n||this.tiles.push({x:r,y:e,z:i,coarse:null,fine:null,state:0,empty:!1,under:e+96<s-14,spots:null})}}let r=t=>(t.x+48-e.x)**2+(t.z+48-e.z)**2+(t.under?4e6:0);for(let e of[...this.tiles].sort((e,t)=>r(e)-r(t)))this.ask(e,!1);this.total=this.tiles.length,this.feed()}ask(e,t){let n=++this.id;this.jobs.set(n,e),t?(e.state=1,this.queue.unshift({id:n,fine:t,x:e.x,y:e.y,z:e.z})):this.queue.push({id:n,fine:t,x:e.x,y:e.y,z:e.z})}feed(){for(;this.idle.length&&this.queue.length;){let e=0;if(this.queue[0].fine){let t=1e18;for(let n=0;n<this.queue.length&&this.queue[n].fine;n++){let r=this.queue[n],i=(r.x+48-this.focus.x)**2+(r.y+48-this.focus.y)**2+(r.z+48-this.focus.z)**2;i<t&&(t=i,e=n)}}let t=this.queue.splice(e,1)[0],n=this.jobs.get(t.id);t.fine&&this.dist(n)>i8?(n.state=0,this.jobs.delete(t.id)):this.idle.pop().postMessage(t)}}dist(e){let t=this.focus,n=Math.max(e.x-t.x,0,t.x-e.x-96),r=Math.max(e.y-t.y,0,t.y-e.y-96),i=Math.max(e.z-t.z,0,t.z-e.z-96);return Math.hypot(n,r,i)}take(e){let t=this.jobs.get(e.id);if(this.jobs.delete(e.id),e.fine||this.done++,!e.idx.length){e.fine?t.state=2:t.empty=!0,e.fine&&t.coarse&&(t.coarse.visible=!0);return}let n=new So;n.setAttribute(`position`,new io(e.pos,3)),n.setAttribute(`aN`,new io(e.nor,4,!0)),n.setAttribute(`aBake`,new io(e.bake,4,!0)),n.setIndex(new io(e.idx,1)),n.boundingSphere=new fo(new z(t.x+48,t.y+48,t.z+48),96*.95),n.boundingBox=new fa;let r=new H(n,this.mat);r.matrixAutoUpdate=!1,this.group.add(r),e.fine?(t.fine=r,t.state=2,t.spots=e.spots,t.coarse&&(t.coarse.visible=!1),this.onSpots?.(t,!0)):(t.coarse=r,t.fine&&(r.visible=!1))}update(e,t){if(this.focus.copy(e),!(e.distanceToSquared(this.at)<100)){this.at.copy(e);for(let e of this.tiles){let n=this.dist(e);e.state===0&&!e.empty&&n<r8?this.ask(e,!0):e.state===2&&n>i8&&(e.fine&&(this.onSpots?.(e,!1),this.group.remove(e.fine),e.fine.geometry.dispose(),e.fine=null,e.spots=null),e.state=0,e.coarse&&(e.coarse.visible=!0));let r=t>.5?e.under||n<160:!e.under||n<200;e.coarse&&(e.coarse.visible=r&&!e.fine),e.fine&&(e.fine.visible=r)}this.feed()}}pending(){let e=0;for(let t of this.tiles)(t.state===1||t.state===0&&!t.empty&&this.dist(t)<100)&&e++;return e}elsewhere=null;reach(e,t,n){if(this.elsewhere)return this.elsewhere(e,t,n);let r=bv(e,t,n);for(let i of this.colliders){let a=e-i.c.x,o=t-i.c.y,s=n-i.c.z,c=Math.sqrt(a*a+o*o+s*s)-i.r;c<r&&(r=Math.min(r,c>14?c:i.d(e,t,n)))}return r}solid(e,t,n){if(this.elsewhere)return this.elsewhere(e,t,n);let r=bv(e,t,n);for(let i of this.colliders){let a=e-i.c.x,o=t-i.c.y,s=n-i.c.z,c=Math.sqrt(a*a+o*o+s*s)-i.r;c>r||c>14||(r=Math.min(r,i.d(e,t,n)))}return r}normal(e,t,n,r,i=.35){let a=this.solid(e+i,t-i,n-i),o=this.solid(e-i,t-i,n+i),s=this.solid(e-i,t+i,n-i),c=this.solid(e+i,t+i,n+i);return r.set(a-o-s+c,-a-o+s+c,-a+o-s+c).normalize()}},o8=document.getElementById(`c`),s8=new URLSearchParams(location.search).has(`debug`);if(s8){let e=window.__log=[],t=t=>{e.length<40&&e.push(t.map(e=>e instanceof Error?e.stack:String(e)).join(` `).slice(0,900))};for(let e of[`error`,`warn`]){let n=console[e];console[e]=(...e)=>{t(e),n(...e)}}addEventListener(`error`,e=>t([e.message,e.filename,e.lineno]))}function c8(){let e=new l_({canvas:o8,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:`high-performance`}),t=new ib(e);Y.uN3.value=d0();let n=ab();t.scene.add(n);let r=new a8,i=new r3,a=new i3(o8),o=new p3,s=new u6(r,i),c=new h6,l=new mb;s8&&location.search.includes(`fresh`)&&c.wipe(),t.scene.add(r.group,s.bird.root,s.bird.lamp,s.bird.cord);let u=new n3(!1),d=new n3(!0);t.scene.add(u.group,d.group),r.colliders.push(...u.colliders,...d.colliders);let f=[],p=new h0,m=new _0,h=new g0,g=new bb;t.scene.add(g.group),t.over.add(p.mesh,m.mesh,h.mesh);let _={time:0,scene:t.scene,over:t.over,pipe:t,world:r,events:i,input:a,env:o,me:s,lamps:p,puffs:m,flakes:h,audio:new E_(c.set),ui:l,save:c,up:u,down:d,after:(e,t)=>{f.push({t:e,f:t})}};l.bind(_),_.journal=new e6(_),_.whistle=new C6(_),_.realm=new d6(_),_.forms=new a6(_),_.guide=new c6(r),_.realm.add(...o2(),...h2(),..._2(),...e4(),...n4(),...c4()),_.story=new x6(_);let v=new cu(60,1,.25,5200),y=!1,b=!1,x=0,S=0,C=0,w=0,T=1,E=0,D=0,O=null,k=()=>{let e=c.set.tier;e===`auto`?t.setTier(A):t.setTier(e)},A=matchMedia(`(pointer: coarse)`).matches?`low`:`mid`;l.onQuality=k,k(),l.apply();let ee=c.returning?s.posts[c.d.perch]?.p??s.posts[0].p:s.posts[0].p;s.put(ee.x,ee.y,ee.z,0),o.update(s.pos,.1,!0),r.start(s.pos),l.start(c.returning,_.journal.count,_.journal.total,e=>{_.audio.start(),b=!0,e&&(c.wipe(),_.save.d.stage=`intro`),a.lock(),_.story.begin(e)}),addEventListener(`visibilitychange`,()=>{_.audio.suspend(document.hidden),document.hidden&&c.write()}),addEventListener(`pagehide`,()=>c.write()),document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&b&&l.open===`none`&&!a.touch&&!a.pad&&document.hasFocus()&&!s8&&l.menu()});for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>{b&&_.audio.ac?.state===`suspended`&&_.audio.start()});let j=performance.now(),te=e=>{let i=l.open===`menu`||l.open===`book`,c=i?0:e*_.story.slow;if(Y.uTime.value+=c,_.time=Y.uTime.value,a.update(),a.hit.menu&&(l.open===`none`&&b?l.menu():l.open!==`start`&&(l.close(),a.lock())),a.hit.map&&b&&(l.open===`book`?(l.close(),a.lock()):l.open===`none`&&a.enabled&&l.book()),!i)for(let t=f.length-1;t>=0;t--){let n=f[t];if(n.t-=e,n.t<=0){f.splice(t,1);try{n.f()}catch(e){console.error(e)}}}if(!i){b||y?_.story.update(c,e,v):t.final.uFade.value=1,s.update(c,a,_.time),y?(v.updateProjectionMatrix(),v.updateMatrixWorld()):(s.camera(v,c,a),_.story.frame(v,e)),o.update(y||_.story.led?v.position:s.pos,c),_.forms.update(c),o.eyes=_.forms.eyes,r.update(v.position,o.below),g.update(v.position,o.below);let i=!!r.elsewhere;r.group.visible=!i,n.visible=o.below<.5,u.group.visible=!i&&(o.below<.5||v.position.y>0),d.group.visible=!i&&v.position.y<60,_.realm.update(c,v.position,o.below),_.guide.update(c,s.pos,b),_.whistle.update(c),p.update(v.position,s.fwd,_.time);let f=o.storm;h.amount.value=o.flakes,h.vel.value.set(s.vel.x*-1+3+f*26,s.vel.y*-1-2.4-f*5,s.vel.z*-1+2+f*30),h.shift.value.x+=(3+f*26)*c,h.shift.value.y-=(2.4+f*5)*c,h.shift.value.z+=(2+f*30)*c,h.mesh.visible=o.flakes>.03,m.flush(),(D-=e)<0&&b&&(D=.5,i||l.chart.look())}l.update(e,v,_.audio.tension*.7),_.audio.update(e,v,o,s.vel.length(),b&&!i),b||l.loading(r.total?Math.min(1,r.done/(r.total*.55)):0)};e.setAnimationLoop(e=>{let n=(e-j)/1e3;if(j=e,t.resize(innerWidth,innerHeight),v.aspect=innerWidth/innerHeight,te(Math.min(.05,n)),t.render(v),a.clear(),x++,(S+=n)>1){let e=x/S;window.fps=e,x=0,S=0,c.set.tier===`auto`&&b&&r.done>=r.total&&!document.hidden&&document.hasFocus()?(O&&--O.wait<=0&&(e<O.fps*1.06&&(t.scale=O.scale,E=45),O=null),C=e<51?C+1:0,w=e>57?w+1:0,--E<0&&!O&&C>=2?(C=0,T=Math.min(T,t.scale-.01),t.scale>.73?(O={fps:e,scale:t.scale,wait:3},t.scale=Math.max(.72,t.scale-(e<40?.14:.07))):e<42&&A!==`low`&&(A=A===`high`?`mid`:`low`,t.scale=T=1,k())):w>=12&&t.scale<T&&(w=0,t.scale=Math.min(T,t.scale+.05))):c.set.tier!==`auto`&&(t.scale=1)}}),setInterval(()=>{b&&c.write()},15e3),s8&&(window.G={times:a1,c:_,cam:v,U:Y,pipe:t,world:r,me:s,env:o,up:u,down:d,input:a,flora:g,step:te,sim(e){for(let t=0;t<e;t+=1/60)te(1/60),a.clear();return t.render(v),[_.story.stage,o.zone,s.pos.toArray().map(Math.round),Math.round(s.vel.length())]},at(e,t,n,r,i,a){this.on(),y=!0,s.hidden=!0,v.up.set(0,1,0),v.position.set(e,t,n),v.lookAt(r,i,a),s.pos.set(e,t,n),o.update(v.position,.1,!0)},fly(e,t,n,r=0,i=0){this.on(),y=!1,s.hidden=!1,s.put(e,t,n,r,i),o.update(s.pos,.1,!0)},on(e=`after`){b||(b=!0,l.open=`none`,document.querySelector(`.sheet`).classList.remove(`on`),c.off=!0,_.story.stage=e,_.story.fade=0,_.story.fadeOut(0,.1),s.lampOn=!0,a.enabled=!0)}})}try{c8()}catch(e){console.error(e);let t=document.createElement(`p`);t.style.cssText=`position:fixed;inset:0;display:grid;place-items:center;font-size:20px;padding:2em;text-align:center`,t.textContent=`这个浏览器打不开三维画面（需要 WebGL2）。请换用新版的 Chrome、Edge、Firefox 或 Safari。`,document.body.append(t)}