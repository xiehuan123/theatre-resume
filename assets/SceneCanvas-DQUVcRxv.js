import{d as _S,o as gS,w as Cd,a as vS,b as Pd,c as Rd,e as xS,r as Dd}from"./index-DqaNBx6w.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Eu="171",yS=0,Id=1,SS=2,Oh=1,MS=2,pi=3,Bi=0,xn=1,mi=2,Ni=0,rs=1,Ul=2,Ld=3,Ud=4,bS=5,_r=100,TS=101,ES=102,AS=103,wS=104,CS=200,PS=201,RS=202,DS=203,Ol=204,Nl=205,IS=206,LS=207,US=208,OS=209,NS=210,FS=211,BS=212,zS=213,kS=214,Fl=0,Bl=1,zl=2,os=3,kl=4,Vl=5,Hl=6,Gl=7,Nh=0,VS=1,HS=2,Fi=0,GS=1,WS=2,jS=3,XS=4,qS=5,YS=6,KS=7,Fh=300,cs=301,ls=302,Wl=303,jl=304,yo=306,Xl=1e3,vr=1001,ql=1002,jn=1003,$S=1004,Fa=1005,$n=1006,el=1007,xr=1008,xi=1009,Bh=1010,zh=1011,js=1012,Au=1013,Sr=1014,_i=1015,Xs=1016,wu=1017,Cu=1018,us=1020,kh=35902,Vh=1021,Hh=1022,Wn=1023,Gh=1024,Wh=1025,ss=1026,fs=1027,jh=1028,Pu=1029,Xh=1030,Ru=1031,Du=1033,lo=33776,uo=33777,fo=33778,ho=33779,Yl=35840,Kl=35841,$l=35842,Zl=35843,Jl=36196,Ql=37492,eu=37496,tu=37808,nu=37809,iu=37810,ru=37811,su=37812,au=37813,ou=37814,cu=37815,lu=37816,uu=37817,fu=37818,du=37819,hu=37820,pu=37821,po=36492,mu=36494,_u=36495,qh=36283,gu=36284,vu=36285,xu=36286,ZS=3200,JS=3201,QS=0,eM=1,Oi="",Rn="srgb",ds="srgb-linear",_o="linear",Et="srgb",kr=7680,Od=519,tM=512,nM=513,iM=514,Yh=515,rM=516,sM=517,aM=518,oM=519,Nd=35044,Fd="300 es",gi=2e3,go=2001;class ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,l=s.length;o<l;o++)s[o].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tl=Math.PI/180,yu=180/Math.PI;function qs(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[r&255]+un[r>>8&255]+un[r>>16&255]+un[r>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function pt(r,e,t){return Math.max(e,Math.min(t,r))}function cM(r,e){return(r%e+e)%e}function nl(r,e,t){return(1-t)*r+t*e}function Fs(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function gn(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class Mt{constructor(e=0,t=0){Mt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,l=this.y-e.y;return this.x=o*n-l*s+e.x,this.y=o*s+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(e,t,n,s,o,l,u,f,h){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,u,f,h)}set(e,t,n,s,o,l,u,f,h){const m=this.elements;return m[0]=e,m[1]=s,m[2]=u,m[3]=t,m[4]=o,m[5]=f,m[6]=n,m[7]=l,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,l=n[0],u=n[3],f=n[6],h=n[1],m=n[4],g=n[7],v=n[2],x=n[5],T=n[8],C=s[0],y=s[3],p=s[6],U=s[1],I=s[4],b=s[7],W=s[2],F=s[5],B=s[8];return o[0]=l*C+u*U+f*W,o[3]=l*y+u*I+f*F,o[6]=l*p+u*b+f*B,o[1]=h*C+m*U+g*W,o[4]=h*y+m*I+g*F,o[7]=h*p+m*b+g*B,o[2]=v*C+x*U+T*W,o[5]=v*y+x*I+T*F,o[8]=v*p+x*b+T*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],u=e[5],f=e[6],h=e[7],m=e[8];return t*l*m-t*u*h-n*o*m+n*u*f+s*o*h-s*l*f}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],u=e[5],f=e[6],h=e[7],m=e[8],g=m*l-u*h,v=u*f-m*o,x=h*o-l*f,T=t*g+n*v+s*x;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/T;return e[0]=g*C,e[1]=(s*h-m*n)*C,e[2]=(u*n-s*l)*C,e[3]=v*C,e[4]=(m*t-s*f)*C,e[5]=(s*o-u*t)*C,e[6]=x*C,e[7]=(n*f-h*t)*C,e[8]=(l*t-n*o)*C,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,l,u){const f=Math.cos(o),h=Math.sin(o);return this.set(n*f,n*h,-n*(f*l+h*u)+l+e,-s*h,s*f,-s*(-h*l+f*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(il.makeScale(e,t)),this}rotate(e){return this.premultiply(il.makeRotation(-e)),this}translate(e,t){return this.premultiply(il.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const il=new et;function Kh(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function vo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function lM(){const r=vo("canvas");return r.style.display="block",r}const Bd={};function es(r){r in Bd||(Bd[r]=!0,console.warn(r))}function uM(r,e,t){return new Promise(function(n,s){function o(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:s();break;case r.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function fM(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dM(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const zd=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kd=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hM(){const r={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(s,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Et&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Et&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?_o:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,l){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[l].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[ds]:{primaries:e,whitePoint:n,transfer:_o,toXYZ:zd,fromXYZ:kd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:zd,fromXYZ:kd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),r}const vt=hM();function vi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function as(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Vr;class pM{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vr===void 0&&(Vr=vo("canvas")),Vr.width=e.width,Vr.height=e.height;const n=Vr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let l=0;l<o.length;l++)o[l]=vi(o[l]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vi(t[n]/255)*255):t[n]=vi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let mM=0;class $h{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=qs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let l=0,u=s.length;l<u;l++)s[l].isDataTexture?o.push(rl(s[l].image)):o.push(rl(s[l]))}else o=rl(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function rl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?pM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _M=0;class yn extends ps{constructor(e=yn.DEFAULT_IMAGE,t=yn.DEFAULT_MAPPING,n=vr,s=vr,o=$n,l=xr,u=Wn,f=xi,h=yn.DEFAULT_ANISOTROPY,m=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=qs(),this.name="",this.source=new $h(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=l,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=f,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xl:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xl:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Fh;yn.DEFAULT_ANISOTROPY=1;class At{constructor(e=0,t=0,n=0,s=1){At.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*s+l[12]*o,this.y=l[1]*t+l[5]*n+l[9]*s+l[13]*o,this.z=l[2]*t+l[6]*n+l[10]*s+l[14]*o,this.w=l[3]*t+l[7]*n+l[11]*s+l[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const f=e.elements,h=f[0],m=f[4],g=f[8],v=f[1],x=f[5],T=f[9],C=f[2],y=f[6],p=f[10];if(Math.abs(m-v)<.01&&Math.abs(g-C)<.01&&Math.abs(T-y)<.01){if(Math.abs(m+v)<.1&&Math.abs(g+C)<.1&&Math.abs(T+y)<.1&&Math.abs(h+x+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(h+1)/2,b=(x+1)/2,W=(p+1)/2,F=(m+v)/4,B=(g+C)/4,j=(T+y)/4;return I>b&&I>W?I<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(I),s=F/n,o=B/n):b>W?b<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),n=F/s,o=j/s):W<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(W),n=B/o,s=j/o),this.set(n,s,o,t),this}let U=Math.sqrt((y-T)*(y-T)+(g-C)*(g-C)+(v-m)*(v-m));return Math.abs(U)<.001&&(U=1),this.x=(y-T)/U,this.y=(g-C)/U,this.z=(v-m)/U,this.w=Math.acos((h+x+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gM extends ps{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new yn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const l=n.count;for(let u=0;u<l;u++)this.textures[u]=o.clone(),this.textures[u].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new $h(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mr extends gM{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Zh extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class vM extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ys{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,l,u){let f=n[s+0],h=n[s+1],m=n[s+2],g=n[s+3];const v=o[l+0],x=o[l+1],T=o[l+2],C=o[l+3];if(u===0){e[t+0]=f,e[t+1]=h,e[t+2]=m,e[t+3]=g;return}if(u===1){e[t+0]=v,e[t+1]=x,e[t+2]=T,e[t+3]=C;return}if(g!==C||f!==v||h!==x||m!==T){let y=1-u;const p=f*v+h*x+m*T+g*C,U=p>=0?1:-1,I=1-p*p;if(I>Number.EPSILON){const W=Math.sqrt(I),F=Math.atan2(W,p*U);y=Math.sin(y*F)/W,u=Math.sin(u*F)/W}const b=u*U;if(f=f*y+v*b,h=h*y+x*b,m=m*y+T*b,g=g*y+C*b,y===1-u){const W=1/Math.sqrt(f*f+h*h+m*m+g*g);f*=W,h*=W,m*=W,g*=W}}e[t]=f,e[t+1]=h,e[t+2]=m,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,o,l){const u=n[s],f=n[s+1],h=n[s+2],m=n[s+3],g=o[l],v=o[l+1],x=o[l+2],T=o[l+3];return e[t]=u*T+m*g+f*x-h*v,e[t+1]=f*T+m*v+h*g-u*x,e[t+2]=h*T+m*x+u*v-f*g,e[t+3]=m*T-u*g-f*v-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,l=e._order,u=Math.cos,f=Math.sin,h=u(n/2),m=u(s/2),g=u(o/2),v=f(n/2),x=f(s/2),T=f(o/2);switch(l){case"XYZ":this._x=v*m*g+h*x*T,this._y=h*x*g-v*m*T,this._z=h*m*T+v*x*g,this._w=h*m*g-v*x*T;break;case"YXZ":this._x=v*m*g+h*x*T,this._y=h*x*g-v*m*T,this._z=h*m*T-v*x*g,this._w=h*m*g+v*x*T;break;case"ZXY":this._x=v*m*g-h*x*T,this._y=h*x*g+v*m*T,this._z=h*m*T+v*x*g,this._w=h*m*g-v*x*T;break;case"ZYX":this._x=v*m*g-h*x*T,this._y=h*x*g+v*m*T,this._z=h*m*T-v*x*g,this._w=h*m*g+v*x*T;break;case"YZX":this._x=v*m*g+h*x*T,this._y=h*x*g+v*m*T,this._z=h*m*T-v*x*g,this._w=h*m*g-v*x*T;break;case"XZY":this._x=v*m*g-h*x*T,this._y=h*x*g-v*m*T,this._z=h*m*T+v*x*g,this._w=h*m*g+v*x*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],l=t[1],u=t[5],f=t[9],h=t[2],m=t[6],g=t[10],v=n+u+g;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(m-f)*x,this._y=(o-h)*x,this._z=(l-s)*x}else if(n>u&&n>g){const x=2*Math.sqrt(1+n-u-g);this._w=(m-f)/x,this._x=.25*x,this._y=(s+l)/x,this._z=(o+h)/x}else if(u>g){const x=2*Math.sqrt(1+u-n-g);this._w=(o-h)/x,this._x=(s+l)/x,this._y=.25*x,this._z=(f+m)/x}else{const x=2*Math.sqrt(1+g-n-u);this._w=(l-s)/x,this._x=(o+h)/x,this._y=(f+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,l=e._w,u=t._x,f=t._y,h=t._z,m=t._w;return this._x=n*m+l*u+s*h-o*f,this._y=s*m+l*f+o*u-n*h,this._z=o*m+l*h+n*f-s*u,this._w=l*m-n*u-s*f-o*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,o=this._z,l=this._w;let u=l*e._w+n*e._x+s*e._y+o*e._z;if(u<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,u=-u):this.copy(e),u>=1)return this._w=l,this._x=n,this._y=s,this._z=o,this;const f=1-u*u;if(f<=Number.EPSILON){const x=1-t;return this._w=x*l+t*this._w,this._x=x*n+t*this._x,this._y=x*s+t*this._y,this._z=x*o+t*this._z,this.normalize(),this}const h=Math.sqrt(f),m=Math.atan2(h,u),g=Math.sin((1-t)*m)/h,v=Math.sin(t*m)/h;return this._w=l*g+this._w*v,this._x=n*g+this._x*v,this._y=s*g+this._y*v,this._z=o*g+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,n=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,l=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*l,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*l,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*l,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,l=e.y,u=e.z,f=e.w,h=2*(l*s-u*n),m=2*(u*t-o*s),g=2*(o*n-l*t);return this.x=t+f*h+l*g-u*m,this.y=n+f*m+u*h-o*g,this.z=s+f*g+o*m-l*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,l=t.x,u=t.y,f=t.z;return this.x=s*f-o*u,this.y=o*l-n*f,this.z=n*u-s*l,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sl=new X,Vd=new Ys;class Ks{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let l=0,u=o.count;l<u;l++)e.isMesh===!0?e.getVertexPosition(l,kn):kn.fromBufferAttribute(o,l),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}const s=e.children;for(let o=0,l=s.length;o<l;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),za.subVectors(this.max,Bs),Hr.subVectors(e.a,Bs),Gr.subVectors(e.b,Bs),Wr.subVectors(e.c,Bs),Pi.subVectors(Gr,Hr),Ri.subVectors(Wr,Gr),cr.subVectors(Hr,Wr);let t=[0,-Pi.z,Pi.y,0,-Ri.z,Ri.y,0,-cr.z,cr.y,Pi.z,0,-Pi.x,Ri.z,0,-Ri.x,cr.z,0,-cr.x,-Pi.y,Pi.x,0,-Ri.y,Ri.x,0,-cr.y,cr.x,0];return!al(t,Hr,Gr,Wr,za)||(t=[1,0,0,0,1,0,0,0,1],!al(t,Hr,Gr,Wr,za))?!1:(ka.crossVectors(Pi,Ri),t=[ka.x,ka.y,ka.z],al(t,Hr,Gr,Wr,za))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const li=[new X,new X,new X,new X,new X,new X,new X,new X],kn=new X,Ba=new Ks,Hr=new X,Gr=new X,Wr=new X,Pi=new X,Ri=new X,cr=new X,Bs=new X,za=new X,ka=new X,lr=new X;function al(r,e,t,n,s){for(let o=0,l=r.length-3;o<=l;o+=3){lr.fromArray(r,o);const u=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),f=e.dot(lr),h=t.dot(lr),m=n.dot(lr);if(Math.max(-Math.max(f,h,m),Math.min(f,h,m))>u)return!1}return!0}const xM=new Ks,zs=new X,ol=new X;class So{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):xM.setFromPoints(e).getCenter(n);let s=0;for(let o=0,l=e.length;o<l;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);const t=zs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(ol)),this.expandByPoint(zs.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ui=new X,cl=new X,Va=new X,Di=new X,ll=new X,Ha=new X,ul=new X;class Jh{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cl.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(cl);const o=e.distanceTo(t)*.5,l=-this.direction.dot(Va),u=Di.dot(this.direction),f=-Di.dot(Va),h=Di.lengthSq(),m=Math.abs(1-l*l);let g,v,x,T;if(m>0)if(g=l*f-u,v=l*u-f,T=o*m,g>=0)if(v>=-T)if(v<=T){const C=1/m;g*=C,v*=C,x=g*(g+l*v+2*u)+v*(l*g+v+2*f)+h}else v=o,g=Math.max(0,-(l*v+u)),x=-g*g+v*(v+2*f)+h;else v=-o,g=Math.max(0,-(l*v+u)),x=-g*g+v*(v+2*f)+h;else v<=-T?(g=Math.max(0,-(-l*o+u)),v=g>0?-o:Math.min(Math.max(-o,-f),o),x=-g*g+v*(v+2*f)+h):v<=T?(g=0,v=Math.min(Math.max(-o,-f),o),x=v*(v+2*f)+h):(g=Math.max(0,-(l*o+u)),v=g>0?o:Math.min(Math.max(-o,-f),o),x=-g*g+v*(v+2*f)+h);else v=l>0?-o:o,g=Math.max(0,-(l*v+u)),x=-g*g+v*(v+2*f)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(cl).addScaledVector(Va,v),x}intersectSphere(e,t){ui.subVectors(e.center,this.origin);const n=ui.dot(this.direction),s=ui.dot(ui)-n*n,o=e.radius*e.radius;if(s>o)return null;const l=Math.sqrt(o-s),u=n-l,f=n+l;return f<0?null:u<0?this.at(f,t):this.at(u,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,l,u,f;const h=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,v=this.origin;return h>=0?(n=(e.min.x-v.x)*h,s=(e.max.x-v.x)*h):(n=(e.max.x-v.x)*h,s=(e.min.x-v.x)*h),m>=0?(o=(e.min.y-v.y)*m,l=(e.max.y-v.y)*m):(o=(e.max.y-v.y)*m,l=(e.min.y-v.y)*m),n>l||o>s||((o>n||isNaN(n))&&(n=o),(l<s||isNaN(s))&&(s=l),g>=0?(u=(e.min.z-v.z)*g,f=(e.max.z-v.z)*g):(u=(e.max.z-v.z)*g,f=(e.min.z-v.z)*g),n>f||u>s)||((u>n||n!==n)&&(n=u),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,o){ll.subVectors(t,e),Ha.subVectors(n,e),ul.crossVectors(ll,Ha);let l=this.direction.dot(ul),u;if(l>0){if(s)return null;u=1}else if(l<0)u=-1,l=-l;else return null;Di.subVectors(this.origin,e);const f=u*this.direction.dot(Ha.crossVectors(Di,Ha));if(f<0)return null;const h=u*this.direction.dot(ll.cross(Di));if(h<0||f+h>l)return null;const m=-u*Di.dot(ul);return m<0?null:this.at(m/l,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Bt{constructor(e,t,n,s,o,l,u,f,h,m,g,v,x,T,C,y){Bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,u,f,h,m,g,v,x,T,C,y)}set(e,t,n,s,o,l,u,f,h,m,g,v,x,T,C,y){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=o,p[5]=l,p[9]=u,p[13]=f,p[2]=h,p[6]=m,p[10]=g,p[14]=v,p[3]=x,p[7]=T,p[11]=C,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/jr.setFromMatrixColumn(e,0).length(),o=1/jr.setFromMatrixColumn(e,1).length(),l=1/jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,l=Math.cos(n),u=Math.sin(n),f=Math.cos(s),h=Math.sin(s),m=Math.cos(o),g=Math.sin(o);if(e.order==="XYZ"){const v=l*m,x=l*g,T=u*m,C=u*g;t[0]=f*m,t[4]=-f*g,t[8]=h,t[1]=x+T*h,t[5]=v-C*h,t[9]=-u*f,t[2]=C-v*h,t[6]=T+x*h,t[10]=l*f}else if(e.order==="YXZ"){const v=f*m,x=f*g,T=h*m,C=h*g;t[0]=v+C*u,t[4]=T*u-x,t[8]=l*h,t[1]=l*g,t[5]=l*m,t[9]=-u,t[2]=x*u-T,t[6]=C+v*u,t[10]=l*f}else if(e.order==="ZXY"){const v=f*m,x=f*g,T=h*m,C=h*g;t[0]=v-C*u,t[4]=-l*g,t[8]=T+x*u,t[1]=x+T*u,t[5]=l*m,t[9]=C-v*u,t[2]=-l*h,t[6]=u,t[10]=l*f}else if(e.order==="ZYX"){const v=l*m,x=l*g,T=u*m,C=u*g;t[0]=f*m,t[4]=T*h-x,t[8]=v*h+C,t[1]=f*g,t[5]=C*h+v,t[9]=x*h-T,t[2]=-h,t[6]=u*f,t[10]=l*f}else if(e.order==="YZX"){const v=l*f,x=l*h,T=u*f,C=u*h;t[0]=f*m,t[4]=C-v*g,t[8]=T*g+x,t[1]=g,t[5]=l*m,t[9]=-u*m,t[2]=-h*m,t[6]=x*g+T,t[10]=v-C*g}else if(e.order==="XZY"){const v=l*f,x=l*h,T=u*f,C=u*h;t[0]=f*m,t[4]=-g,t[8]=h*m,t[1]=v*g+C,t[5]=l*m,t[9]=x*g-T,t[2]=T*g-x,t[6]=u*m,t[10]=C*g+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yM,e,SM)}lookAt(e,t,n){const s=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Ii.crossVectors(n,Cn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Ii.crossVectors(n,Cn)),Ii.normalize(),Ga.crossVectors(Cn,Ii),s[0]=Ii.x,s[4]=Ga.x,s[8]=Cn.x,s[1]=Ii.y,s[5]=Ga.y,s[9]=Cn.y,s[2]=Ii.z,s[6]=Ga.z,s[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,l=n[0],u=n[4],f=n[8],h=n[12],m=n[1],g=n[5],v=n[9],x=n[13],T=n[2],C=n[6],y=n[10],p=n[14],U=n[3],I=n[7],b=n[11],W=n[15],F=s[0],B=s[4],j=s[8],R=s[12],w=s[1],z=s[5],ae=s[9],Q=s[13],se=s[2],fe=s[6],$=s[10],me=s[14],ne=s[3],xe=s[7],ye=s[11],Fe=s[15];return o[0]=l*F+u*w+f*se+h*ne,o[4]=l*B+u*z+f*fe+h*xe,o[8]=l*j+u*ae+f*$+h*ye,o[12]=l*R+u*Q+f*me+h*Fe,o[1]=m*F+g*w+v*se+x*ne,o[5]=m*B+g*z+v*fe+x*xe,o[9]=m*j+g*ae+v*$+x*ye,o[13]=m*R+g*Q+v*me+x*Fe,o[2]=T*F+C*w+y*se+p*ne,o[6]=T*B+C*z+y*fe+p*xe,o[10]=T*j+C*ae+y*$+p*ye,o[14]=T*R+C*Q+y*me+p*Fe,o[3]=U*F+I*w+b*se+W*ne,o[7]=U*B+I*z+b*fe+W*xe,o[11]=U*j+I*ae+b*$+W*ye,o[15]=U*R+I*Q+b*me+W*Fe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],l=e[1],u=e[5],f=e[9],h=e[13],m=e[2],g=e[6],v=e[10],x=e[14],T=e[3],C=e[7],y=e[11],p=e[15];return T*(+o*f*g-s*h*g-o*u*v+n*h*v+s*u*x-n*f*x)+C*(+t*f*x-t*h*v+o*l*v-s*l*x+s*h*m-o*f*m)+y*(+t*h*g-t*u*x-o*l*g+n*l*x+o*u*m-n*h*m)+p*(-s*u*m-t*f*g+t*u*v+s*l*g-n*l*v+n*f*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],u=e[5],f=e[6],h=e[7],m=e[8],g=e[9],v=e[10],x=e[11],T=e[12],C=e[13],y=e[14],p=e[15],U=g*y*h-C*v*h+C*f*x-u*y*x-g*f*p+u*v*p,I=T*v*h-m*y*h-T*f*x+l*y*x+m*f*p-l*v*p,b=m*C*h-T*g*h+T*u*x-l*C*x-m*u*p+l*g*p,W=T*g*f-m*C*f-T*u*v+l*C*v+m*u*y-l*g*y,F=t*U+n*I+s*b+o*W;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/F;return e[0]=U*B,e[1]=(C*v*o-g*y*o-C*s*x+n*y*x+g*s*p-n*v*p)*B,e[2]=(u*y*o-C*f*o+C*s*h-n*y*h-u*s*p+n*f*p)*B,e[3]=(g*f*o-u*v*o-g*s*h+n*v*h+u*s*x-n*f*x)*B,e[4]=I*B,e[5]=(m*y*o-T*v*o+T*s*x-t*y*x-m*s*p+t*v*p)*B,e[6]=(T*f*o-l*y*o-T*s*h+t*y*h+l*s*p-t*f*p)*B,e[7]=(l*v*o-m*f*o+m*s*h-t*v*h-l*s*x+t*f*x)*B,e[8]=b*B,e[9]=(T*g*o-m*C*o-T*n*x+t*C*x+m*n*p-t*g*p)*B,e[10]=(l*C*o-T*u*o+T*n*h-t*C*h-l*n*p+t*u*p)*B,e[11]=(m*u*o-l*g*o-m*n*h+t*g*h+l*n*x-t*u*x)*B,e[12]=W*B,e[13]=(m*C*s-T*g*s+T*n*v-t*C*v-m*n*y+t*g*y)*B,e[14]=(T*u*s-l*C*s-T*n*f+t*C*f+l*n*y-t*u*y)*B,e[15]=(l*g*s-m*u*s+m*n*f-t*g*f-l*n*v+t*u*v)*B,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,l=e.x,u=e.y,f=e.z,h=o*l,m=o*u;return this.set(h*l+n,h*u-s*f,h*f+s*u,0,h*u+s*f,m*u+n,m*f-s*l,0,h*f-s*u,m*f+s*l,o*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,l){return this.set(1,n,o,0,e,1,l,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,l=t._y,u=t._z,f=t._w,h=o+o,m=l+l,g=u+u,v=o*h,x=o*m,T=o*g,C=l*m,y=l*g,p=u*g,U=f*h,I=f*m,b=f*g,W=n.x,F=n.y,B=n.z;return s[0]=(1-(C+p))*W,s[1]=(x+b)*W,s[2]=(T-I)*W,s[3]=0,s[4]=(x-b)*F,s[5]=(1-(v+p))*F,s[6]=(y+U)*F,s[7]=0,s[8]=(T+I)*B,s[9]=(y-U)*B,s[10]=(1-(v+C))*B,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let o=jr.set(s[0],s[1],s[2]).length();const l=jr.set(s[4],s[5],s[6]).length(),u=jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Vn.copy(this);const h=1/o,m=1/l,g=1/u;return Vn.elements[0]*=h,Vn.elements[1]*=h,Vn.elements[2]*=h,Vn.elements[4]*=m,Vn.elements[5]*=m,Vn.elements[6]*=m,Vn.elements[8]*=g,Vn.elements[9]*=g,Vn.elements[10]*=g,t.setFromRotationMatrix(Vn),n.x=o,n.y=l,n.z=u,this}makePerspective(e,t,n,s,o,l,u=gi){const f=this.elements,h=2*o/(t-e),m=2*o/(n-s),g=(t+e)/(t-e),v=(n+s)/(n-s);let x,T;if(u===gi)x=-(l+o)/(l-o),T=-2*l*o/(l-o);else if(u===go)x=-l/(l-o),T=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return f[0]=h,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=m,f[9]=v,f[13]=0,f[2]=0,f[6]=0,f[10]=x,f[14]=T,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,s,o,l,u=gi){const f=this.elements,h=1/(t-e),m=1/(n-s),g=1/(l-o),v=(t+e)*h,x=(n+s)*m;let T,C;if(u===gi)T=(l+o)*g,C=-2*g;else if(u===go)T=o*g,C=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return f[0]=2*h,f[4]=0,f[8]=0,f[12]=-v,f[1]=0,f[5]=2*m,f[9]=0,f[13]=-x,f[2]=0,f[6]=0,f[10]=C,f[14]=-T,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const jr=new X,Vn=new Bt,yM=new X(0,0,0),SM=new X(1,1,1),Ii=new X,Ga=new X,Cn=new X,Hd=new Bt,Gd=new Ys;class yi{constructor(e=0,t=0,n=0,s=yi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],l=s[4],u=s[8],f=s[1],h=s[5],m=s[9],g=s[2],v=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(v,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(u,x),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(pt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-l,h)):(this._y=0,this._z=Math.atan2(f,o));break;case"ZYX":this._y=Math.asin(-pt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(f,o)):(this._x=0,this._z=Math.atan2(-l,h));break;case"YZX":this._z=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(u,x));break;case"XZY":this._z=Math.asin(-pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(v,h),this._y=Math.atan2(u,o)):(this._x=Math.atan2(-m,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gd.setFromEuler(this),this.setFromQuaternion(Gd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yi.DEFAULT_ORDER="XYZ";class Qh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let MM=0;const Wd=new X,Xr=new Ys,fi=new Bt,Wa=new X,ks=new X,bM=new X,TM=new Ys,jd=new X(1,0,0),Xd=new X(0,1,0),qd=new X(0,0,1),Yd={type:"added"},EM={type:"removed"},qr={type:"childadded",child:null},fl={type:"childremoved",child:null};class rn extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MM++}),this.uuid=qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new X,t=new yi,n=new Ys,s=new X(1,1,1);function o(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new et}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(jd,e)}rotateY(e){return this.rotateOnAxis(Xd,e)}rotateZ(e){return this.rotateOnAxis(qd,e)}translateOnAxis(e,t){return Wd.copy(e).applyQuaternion(this.quaternion),this.position.add(Wd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jd,e)}translateY(e){return this.translateOnAxis(Xd,e)}translateZ(e){return this.translateOnAxis(qd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Wa.copy(e):Wa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(ks,Wa,this.up):fi.lookAt(Wa,ks,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(fi),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yd),qr.child=e,this.dispatchEvent(qr),qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(EM),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yd),qr.child=e,this.dispatchEvent(qr),qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,e,bM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ks,TM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(u,f){return u[f.uuid]===void 0&&(u[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const f=u.shapes;if(Array.isArray(f))for(let h=0,m=f.length;h<m;h++){const g=f[h];o(e.shapes,g)}else o(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let f=0,h=this.material.length;f<h;f++)u.push(o(e.materials,this.material[f]));s.material=u}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){const f=this.animations[u];s.animations.push(o(e.animations,f))}}if(t){const u=l(e.geometries),f=l(e.materials),h=l(e.textures),m=l(e.images),g=l(e.shapes),v=l(e.skeletons),x=l(e.animations),T=l(e.nodes);u.length>0&&(n.geometries=u),f.length>0&&(n.materials=f),h.length>0&&(n.textures=h),m.length>0&&(n.images=m),g.length>0&&(n.shapes=g),v.length>0&&(n.skeletons=v),x.length>0&&(n.animations=x),T.length>0&&(n.nodes=T)}return n.object=s,n;function l(u){const f=[];for(const h in u){const m=u[h];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}rn.DEFAULT_UP=new X(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new X,di=new X,dl=new X,hi=new X,Yr=new X,Kr=new X,Kd=new X,hl=new X,pl=new X,ml=new X,_l=new At,gl=new At,vl=new At;class Gn{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Hn.subVectors(s,t),di.subVectors(n,t),dl.subVectors(e,t);const l=Hn.dot(Hn),u=Hn.dot(di),f=Hn.dot(dl),h=di.dot(di),m=di.dot(dl),g=l*h-u*u;if(g===0)return o.set(0,0,0),null;const v=1/g,x=(h*f-u*m)*v,T=(l*m-u*f)*v;return o.set(1-x-T,T,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,s,o,l,u,f){return this.getBarycoord(e,t,n,s,hi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(o,hi.x),f.addScaledVector(l,hi.y),f.addScaledVector(u,hi.z),f)}static getInterpolatedAttribute(e,t,n,s,o,l){return _l.setScalar(0),gl.setScalar(0),vl.setScalar(0),_l.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,n),vl.fromBufferAttribute(e,s),l.setScalar(0),l.addScaledVector(_l,o.x),l.addScaledVector(gl,o.y),l.addScaledVector(vl,o.z),l}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),di.subVectors(e,t),Hn.cross(di).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Hn.cross(di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return Gn.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return Gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let l,u;Yr.subVectors(s,n),Kr.subVectors(o,n),hl.subVectors(e,n);const f=Yr.dot(hl),h=Kr.dot(hl);if(f<=0&&h<=0)return t.copy(n);pl.subVectors(e,s);const m=Yr.dot(pl),g=Kr.dot(pl);if(m>=0&&g<=m)return t.copy(s);const v=f*g-m*h;if(v<=0&&f>=0&&m<=0)return l=f/(f-m),t.copy(n).addScaledVector(Yr,l);ml.subVectors(e,o);const x=Yr.dot(ml),T=Kr.dot(ml);if(T>=0&&x<=T)return t.copy(o);const C=x*h-f*T;if(C<=0&&h>=0&&T<=0)return u=h/(h-T),t.copy(n).addScaledVector(Kr,u);const y=m*T-x*g;if(y<=0&&g-m>=0&&x-T>=0)return Kd.subVectors(o,s),u=(g-m)/(g-m+(x-T)),t.copy(s).addScaledVector(Kd,u);const p=1/(y+C+v);return l=C*p,u=v*p,t.copy(n).addScaledVector(Yr,l).addScaledVector(Kr,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ja={h:0,s:0,l:0};function xl(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class ht{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=cM(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,l=2*n-o;this.r=xl(l,o,e+1/3),this.g=xl(l,o,e),this.b=xl(l,o,e-1/3)}return vt.toWorkingColorSpace(this,s),this}setStyle(e,t=Rn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const l=s[1],u=s[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const n=ep[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vi(e.r),this.g=vi(e.g),this.b=vi(e.b),this}copyLinearToSRGB(e){return this.r=as(e.r),this.g=as(e.g),this.b=as(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return vt.fromWorkingColorSpace(fn.copy(this),e),Math.round(pt(fn.r*255,0,255))*65536+Math.round(pt(fn.g*255,0,255))*256+Math.round(pt(fn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.fromWorkingColorSpace(fn.copy(this),t);const n=fn.r,s=fn.g,o=fn.b,l=Math.max(n,s,o),u=Math.min(n,s,o);let f,h;const m=(u+l)/2;if(u===l)f=0,h=0;else{const g=l-u;switch(h=m<=.5?g/(l+u):g/(2-l-u),l){case n:f=(s-o)/g+(s<o?6:0);break;case s:f=(o-n)/g+2;break;case o:f=(n-s)/g+4;break}f/=6}return e.h=f,e.s=h,e.l=m,e}getRGB(e,t=vt.workingColorSpace){return vt.fromWorkingColorSpace(fn.copy(this),t),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Rn){vt.fromWorkingColorSpace(fn.copy(this),e);const t=fn.r,n=fn.g,s=fn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(ja);const n=nl(Li.h,ja.h,t),s=nl(Li.s,ja.s,t),o=nl(Li.l,ja.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new ht;ht.NAMES=ep;let AM=0;class $s extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=qs(),this.name="",this.type="Material",this.blending=rs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Nl,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ol&&(n.blendSrc=this.blendSrc),this.blendDst!==Nl&&(n.blendDst=this.blendDst),this.blendEquation!==_r&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Od&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const l=[];for(const u in o){const f=o[u];delete f.metadata,l.push(f)}return l}if(t){const o=s(e.textures),l=s(e.images);o.length>0&&(n.textures=o),l.length>0&&(n.images=l)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tp extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Wt=new X,Xa=new Mt;class In{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Nd,this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Fs(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Fs(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Fs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Fs(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),s=gn(s,this.array),o=gn(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nd&&(e.usage=this.usage),e}}class np extends In{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ip extends In{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class yr extends In{constructor(e,t,n){super(new Float32Array(e),t,n)}}let wM=0;const Nn=new Bt,yl=new rn,$r=new X,Pn=new Ks,Vs=new Ks,en=new X;class Si extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kh(e)?ip:np)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new et().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,o=e.length;s<o;s++){const l=e[s];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new yr(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ks);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];Pn.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let o=0,l=t.length;o<l;o++){const u=t[o];Vs.setFromBufferAttribute(u),this.morphTargetsRelative?(en.addVectors(Pn.min,Vs.min),Pn.expandByPoint(en),en.addVectors(Pn.max,Vs.max),Pn.expandByPoint(en)):(Pn.expandByPoint(Vs.min),Pn.expandByPoint(Vs.max))}Pn.getCenter(n);let s=0;for(let o=0,l=e.count;o<l;o++)en.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(en));if(t)for(let o=0,l=t.length;o<l;o++){const u=t[o],f=this.morphTargetsRelative;for(let h=0,m=u.count;h<m;h++)en.fromBufferAttribute(u,h),f&&($r.fromBufferAttribute(e,h),en.add($r)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new In(new Float32Array(4*n.count),4));const l=this.getAttribute("tangent"),u=[],f=[];for(let j=0;j<n.count;j++)u[j]=new X,f[j]=new X;const h=new X,m=new X,g=new X,v=new Mt,x=new Mt,T=new Mt,C=new X,y=new X;function p(j,R,w){h.fromBufferAttribute(n,j),m.fromBufferAttribute(n,R),g.fromBufferAttribute(n,w),v.fromBufferAttribute(o,j),x.fromBufferAttribute(o,R),T.fromBufferAttribute(o,w),m.sub(h),g.sub(h),x.sub(v),T.sub(v);const z=1/(x.x*T.y-T.x*x.y);isFinite(z)&&(C.copy(m).multiplyScalar(T.y).addScaledVector(g,-x.y).multiplyScalar(z),y.copy(g).multiplyScalar(x.x).addScaledVector(m,-T.x).multiplyScalar(z),u[j].add(C),u[R].add(C),u[w].add(C),f[j].add(y),f[R].add(y),f[w].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let j=0,R=U.length;j<R;++j){const w=U[j],z=w.start,ae=w.count;for(let Q=z,se=z+ae;Q<se;Q+=3)p(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const I=new X,b=new X,W=new X,F=new X;function B(j){W.fromBufferAttribute(s,j),F.copy(W);const R=u[j];I.copy(R),I.sub(W.multiplyScalar(W.dot(R))).normalize(),b.crossVectors(F,R);const z=b.dot(f[j])<0?-1:1;l.setXYZW(j,I.x,I.y,I.z,z)}for(let j=0,R=U.length;j<R;++j){const w=U[j],z=w.start,ae=w.count;for(let Q=z,se=z+ae;Q<se;Q+=3)B(e.getX(Q+0)),B(e.getX(Q+1)),B(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let v=0,x=n.count;v<x;v++)n.setXYZ(v,0,0,0);const s=new X,o=new X,l=new X,u=new X,f=new X,h=new X,m=new X,g=new X;if(e)for(let v=0,x=e.count;v<x;v+=3){const T=e.getX(v+0),C=e.getX(v+1),y=e.getX(v+2);s.fromBufferAttribute(t,T),o.fromBufferAttribute(t,C),l.fromBufferAttribute(t,y),m.subVectors(l,o),g.subVectors(s,o),m.cross(g),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),u.add(m),f.add(m),h.add(m),n.setXYZ(T,u.x,u.y,u.z),n.setXYZ(C,f.x,f.y,f.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let v=0,x=t.count;v<x;v+=3)s.fromBufferAttribute(t,v+0),o.fromBufferAttribute(t,v+1),l.fromBufferAttribute(t,v+2),m.subVectors(l,o),g.subVectors(s,o),m.cross(g),n.setXYZ(v+0,m.x,m.y,m.z),n.setXYZ(v+1,m.x,m.y,m.z),n.setXYZ(v+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(u,f){const h=u.array,m=u.itemSize,g=u.normalized,v=new h.constructor(f.length*m);let x=0,T=0;for(let C=0,y=f.length;C<y;C++){u.isInterleavedBufferAttribute?x=f[C]*u.data.stride+u.offset:x=f[C]*m;for(let p=0;p<m;p++)v[T++]=h[x++]}return new In(v,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Si,n=this.index.array,s=this.attributes;for(const u in s){const f=s[u],h=e(f,n);t.setAttribute(u,h)}const o=this.morphAttributes;for(const u in o){const f=[],h=o[u];for(let m=0,g=h.length;m<g;m++){const v=h[m],x=e(v,n);f.push(x)}t.morphAttributes[u]=f}t.morphTargetsRelative=this.morphTargetsRelative;const l=this.groups;for(let u=0,f=l.length;u<f;u++){const h=l[u];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const h in f)f[h]!==void 0&&(e[h]=f[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const f in n){const h=n[f];e.data.attributes[f]=h.toJSON(e.data)}const s={};let o=!1;for(const f in this.morphAttributes){const h=this.morphAttributes[f],m=[];for(let g=0,v=h.length;g<v;g++){const x=h[g];m.push(x.toJSON(e.data))}m.length>0&&(s[f]=m,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const h in s){const m=s[h];this.setAttribute(h,m.clone(t))}const o=e.morphAttributes;for(const h in o){const m=[],g=o[h];for(let v=0,x=g.length;v<x;v++)m.push(g[v].clone(t));this.morphAttributes[h]=m}this.morphTargetsRelative=e.morphTargetsRelative;const l=e.groups;for(let h=0,m=l.length;h<m;h++){const g=l[h];this.addGroup(g.start,g.count,g.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $d=new Bt,ur=new Jh,qa=new So,Zd=new X,Ya=new X,Ka=new X,$a=new X,Sl=new X,Za=new X,Jd=new X,Ja=new X;class Zn extends rn{constructor(e=new Si,t=new tp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){const u=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const u=this.morphTargetInfluences;if(o&&u){Za.set(0,0,0);for(let f=0,h=o.length;f<h;f++){const m=u[f],g=o[f];m!==0&&(Sl.fromBufferAttribute(g,e),l?Za.addScaledVector(Sl,m):Za.addScaledVector(Sl.sub(t),m))}t.add(Za)}return t}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(o),ur.copy(e.ray).recast(e.near),!(qa.containsPoint(ur.origin)===!1&&(ur.intersectSphere(qa,Zd)===null||ur.origin.distanceToSquared(Zd)>(e.far-e.near)**2))&&($d.copy(o).invert(),ur.copy(e.ray).applyMatrix4($d),!(n.boundingBox!==null&&ur.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ur)))}_computeIntersections(e,t,n){let s;const o=this.geometry,l=this.material,u=o.index,f=o.attributes.position,h=o.attributes.uv,m=o.attributes.uv1,g=o.attributes.normal,v=o.groups,x=o.drawRange;if(u!==null)if(Array.isArray(l))for(let T=0,C=v.length;T<C;T++){const y=v[T],p=l[y.materialIndex],U=Math.max(y.start,x.start),I=Math.min(u.count,Math.min(y.start+y.count,x.start+x.count));for(let b=U,W=I;b<W;b+=3){const F=u.getX(b),B=u.getX(b+1),j=u.getX(b+2);s=Qa(this,p,e,n,h,m,g,F,B,j),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{const T=Math.max(0,x.start),C=Math.min(u.count,x.start+x.count);for(let y=T,p=C;y<p;y+=3){const U=u.getX(y),I=u.getX(y+1),b=u.getX(y+2);s=Qa(this,l,e,n,h,m,g,U,I,b),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(l))for(let T=0,C=v.length;T<C;T++){const y=v[T],p=l[y.materialIndex],U=Math.max(y.start,x.start),I=Math.min(f.count,Math.min(y.start+y.count,x.start+x.count));for(let b=U,W=I;b<W;b+=3){const F=b,B=b+1,j=b+2;s=Qa(this,p,e,n,h,m,g,F,B,j),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=y.materialIndex,t.push(s))}}else{const T=Math.max(0,x.start),C=Math.min(f.count,x.start+x.count);for(let y=T,p=C;y<p;y+=3){const U=y,I=y+1,b=y+2;s=Qa(this,l,e,n,h,m,g,U,I,b),s&&(s.faceIndex=Math.floor(y/3),t.push(s))}}}}function CM(r,e,t,n,s,o,l,u){let f;if(e.side===xn?f=n.intersectTriangle(l,o,s,!0,u):f=n.intersectTriangle(s,o,l,e.side===Bi,u),f===null)return null;Ja.copy(u),Ja.applyMatrix4(r.matrixWorld);const h=t.ray.origin.distanceTo(Ja);return h<t.near||h>t.far?null:{distance:h,point:Ja.clone(),object:r}}function Qa(r,e,t,n,s,o,l,u,f,h){r.getVertexPosition(u,Ya),r.getVertexPosition(f,Ka),r.getVertexPosition(h,$a);const m=CM(r,e,t,n,Ya,Ka,$a,Jd);if(m){const g=new X;Gn.getBarycoord(Jd,Ya,Ka,$a,g),s&&(m.uv=Gn.getInterpolatedAttribute(s,u,f,h,g,new Mt)),o&&(m.uv1=Gn.getInterpolatedAttribute(o,u,f,h,g,new Mt)),l&&(m.normal=Gn.getInterpolatedAttribute(l,u,f,h,g,new X),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));const v={a:u,b:f,c:h,normal:new X,materialIndex:0};Gn.getNormal(Ya,Ka,$a,v.normal),m.face=v,m.barycoord=g}return m}class Zs extends Si{constructor(e=1,t=1,n=1,s=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:l};const u=this;s=Math.floor(s),o=Math.floor(o),l=Math.floor(l);const f=[],h=[],m=[],g=[];let v=0,x=0;T("z","y","x",-1,-1,n,t,e,l,o,0),T("z","y","x",1,-1,n,t,-e,l,o,1),T("x","z","y",1,1,e,n,t,s,l,2),T("x","z","y",1,-1,e,n,-t,s,l,3),T("x","y","z",1,-1,e,t,n,s,o,4),T("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(f),this.setAttribute("position",new yr(h,3)),this.setAttribute("normal",new yr(m,3)),this.setAttribute("uv",new yr(g,2));function T(C,y,p,U,I,b,W,F,B,j,R){const w=b/B,z=W/j,ae=b/2,Q=W/2,se=F/2,fe=B+1,$=j+1;let me=0,ne=0;const xe=new X;for(let ye=0;ye<$;ye++){const Fe=ye*z-Q;for(let $e=0;$e<fe;$e++){const _t=$e*w-ae;xe[C]=_t*U,xe[y]=Fe*I,xe[p]=se,h.push(xe.x,xe.y,xe.z),xe[C]=0,xe[y]=0,xe[p]=F>0?1:-1,m.push(xe.x,xe.y,xe.z),g.push($e/B),g.push(1-ye/j),me+=1}}for(let ye=0;ye<j;ye++)for(let Fe=0;Fe<B;Fe++){const $e=v+Fe+fe*ye,_t=v+Fe+fe*(ye+1),re=v+(Fe+1)+fe*(ye+1),de=v+(Fe+1)+fe*ye;f.push($e,_t,de),f.push(_t,re,de),ne+=6}u.addGroup(x,ne,R),x+=ne,v+=me}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function hs(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const s=r[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function pn(r){const e={};for(let t=0;t<r.length;t++){const n=hs(r[t]);for(const s in n)e[s]=n[s]}return e}function PM(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function rp(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const RM={clone:hs,merge:pn};var DM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DM,this.fragmentShader=IM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=PM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const l=this.uniforms[s].value;l&&l.isTexture?t.uniforms[s]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[s]={type:"m4",value:l.toArray()}:t.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class sp extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new X,Qd=new Mt,eh=new Mt;class Dn extends sp{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yu*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Qd,eh),t.subVectors(eh,Qd)}setViewOffset(e,t,n,s,o,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(tl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const l=this.view;if(this.view!==null&&this.view.enabled){const f=l.fullWidth,h=l.fullHeight;o+=l.offsetX*s/f,t-=l.offsetY*n/h,s*=l.width/f,n*=l.height/h}const u=this.filmOffset;u!==0&&(o+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Zr=-90,Jr=1;class LM extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Dn(Zr,Jr,e,t);s.layers=this.layers,this.add(s);const o=new Dn(Zr,Jr,e,t);o.layers=this.layers,this.add(o);const l=new Dn(Zr,Jr,e,t);l.layers=this.layers,this.add(l);const u=new Dn(Zr,Jr,e,t);u.layers=this.layers,this.add(u);const f=new Dn(Zr,Jr,e,t);f.layers=this.layers,this.add(f);const h=new Dn(Zr,Jr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,l,u,f]=t;for(const h of t)this.remove(h);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,l,u,f,h,m]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const C=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,l),e.setRenderTarget(n,2,s),e.render(t,u),e.setRenderTarget(n,3,s),e.render(t,f),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=C,e.setRenderTarget(n,5,s),e.render(t,m),e.setRenderTarget(g,v,x),e.xr.enabled=T,n.texture.needsPMREMUpdate=!0}}class ap extends yn{constructor(e,t,n,s,o,l,u,f,h,m){e=e!==void 0?e:[],t=t!==void 0?t:cs,super(e,t,n,s,o,l,u,f,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class UM extends Mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ap(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zs(5,5,5),o=new Jn({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:Ni});o.uniforms.tEquirect.value=t;const l=new Zn(s,o),u=t.minFilter;return t.minFilter===xr&&(t.minFilter=$n),new LM(1,10,this).update(e,l),t.minFilter=u,l.geometry.dispose(),l.material.dispose(),this}clear(e,t,n,s){const o=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,s);e.setRenderTarget(o)}}class OM extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ml=new X,NM=new X,FM=new et;class pr{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ml.subVectors(n,t).cross(NM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ml),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||FM.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fr=new So,eo=new X;class Iu{constructor(e=new pr,t=new pr,n=new pr,s=new pr,o=new pr,l=new pr){this.planes=[e,t,n,s,o,l]}set(e,t,n,s,o,l){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(n),u[3].copy(s),u[4].copy(o),u[5].copy(l),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi){const n=this.planes,s=e.elements,o=s[0],l=s[1],u=s[2],f=s[3],h=s[4],m=s[5],g=s[6],v=s[7],x=s[8],T=s[9],C=s[10],y=s[11],p=s[12],U=s[13],I=s[14],b=s[15];if(n[0].setComponents(f-o,v-h,y-x,b-p).normalize(),n[1].setComponents(f+o,v+h,y+x,b+p).normalize(),n[2].setComponents(f+l,v+m,y+T,b+U).normalize(),n[3].setComponents(f-l,v-m,y-T,b-U).normalize(),n[4].setComponents(f-u,v-g,y-C,b-I).normalize(),t===gi)n[5].setComponents(f+u,v+g,y+C,b+I).normalize();else if(t===go)n[5].setComponents(u,g,C,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){return fr.center.set(0,0,0),fr.radius=.7071067811865476,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(eo.x=s.normal.x>0?e.max.x:e.min.x,eo.y=s.normal.y>0?e.max.y:e.min.y,eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class BM extends $s{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const th=new Bt,Su=new Jh,to=new So,no=new X;class zM extends rn{constructor(e=new Si,t=new BM){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),to.radius+=o,e.ray.intersectsSphere(to)===!1)return;th.copy(s).invert(),Su.copy(e.ray).applyMatrix4(th);const u=o/((this.scale.x+this.scale.y+this.scale.z)/3),f=u*u,h=n.index,g=n.attributes.position;if(h!==null){const v=Math.max(0,l.start),x=Math.min(h.count,l.start+l.count);for(let T=v,C=x;T<C;T++){const y=h.getX(T);no.fromBufferAttribute(g,y),nh(no,y,f,s,e,t,this)}}else{const v=Math.max(0,l.start),x=Math.min(g.count,l.start+l.count);for(let T=v,C=x;T<C;T++)no.fromBufferAttribute(g,T),nh(no,T,f,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){const u=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}}function nh(r,e,t,n,s,o,l){const u=Su.distanceSqToPoint(r);if(u<t){const f=new X;Su.closestPointToPoint(r,f),f.applyMatrix4(n);const h=s.ray.origin.distanceTo(f);if(h<s.near||h>s.far)return;o.push({distance:h,distanceToRay:Math.sqrt(u),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}class io extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class op extends yn{constructor(e,t,n,s,o,l,u,f,h,m=ss){if(m!==ss&&m!==fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&m===ss&&(n=Sr),n===void 0&&m===fs&&(n=us),super(null,s,o,l,u,f,m,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=u!==void 0?u:jn,this.minFilter=f!==void 0?f:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Js extends Si{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,l=t/2,u=Math.floor(n),f=Math.floor(s),h=u+1,m=f+1,g=e/u,v=t/f,x=[],T=[],C=[],y=[];for(let p=0;p<m;p++){const U=p*v-l;for(let I=0;I<h;I++){const b=I*g-o;T.push(b,-U,0),C.push(0,0,1),y.push(I/u),y.push(1-p/f)}}for(let p=0;p<f;p++)for(let U=0;U<u;U++){const I=U+h*p,b=U+h*(p+1),W=U+1+h*(p+1),F=U+1+h*p;x.push(I,b,F),x.push(b,W,F)}this.setIndex(x),this.setAttribute("position",new yr(T,3)),this.setAttribute("normal",new yr(C,3)),this.setAttribute("uv",new yr(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.width,e.height,e.widthSegments,e.heightSegments)}}class kM extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ZS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class VM extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Lu extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const bl=new Bt,ih=new X,rh=new X;class cp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Iu,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(ih),rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rh),t.updateMatrixWorld(),bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const sh=new Bt,Hs=new X,Tl=new X;class HM extends cp{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Hs.setFromMatrixPosition(e.matrixWorld),n.position.copy(Hs),Tl.copy(n.position),Tl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Tl),n.updateMatrixWorld(),s.makeTranslation(-Hs.x,-Hs.y,-Hs.z),sh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sh)}}class GM extends Lu{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new HM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class lp extends sp{constructor(e=-1,t=1,n=1,s=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,l=n+e,u=s+t,f=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,l=o+h*this.view.width,u-=m*this.view.offsetY,f=u-m*this.view.height}this.projectionMatrix.makeOrthographic(o,l,u,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class WM extends cp{constructor(){super(new lp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jM extends Lu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new WM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class XM extends Lu{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class qM extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}function ah(r,e,t,n){const s=YM(n);switch(t){case Vh:return r*e;case Gh:return r*e;case Wh:return r*e*2;case jh:return r*e/s.components*s.byteLength;case Pu:return r*e/s.components*s.byteLength;case Xh:return r*e*2/s.components*s.byteLength;case Ru:return r*e*2/s.components*s.byteLength;case Hh:return r*e*3/s.components*s.byteLength;case Wn:return r*e*4/s.components*s.byteLength;case Du:return r*e*4/s.components*s.byteLength;case lo:case uo:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case fo:case ho:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Kl:case Zl:return Math.max(r,16)*Math.max(e,8)/4;case Yl:case $l:return Math.max(r,8)*Math.max(e,8)/2;case Jl:case Ql:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case eu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case tu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case nu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case iu:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ru:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case su:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case au:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ou:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case cu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case lu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case uu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case fu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case du:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case hu:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case pu:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case po:case mu:case _u:return Math.ceil(r/4)*Math.ceil(e/4)*16;case qh:case gu:return Math.ceil(r/4)*Math.ceil(e/4)*8;case vu:case xu:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function YM(r){switch(r){case xi:case Bh:return{byteLength:1,components:1};case js:case zh:case Xs:return{byteLength:2,components:1};case wu:case Cu:return{byteLength:2,components:4};case Sr:case Au:case _i:return{byteLength:4,components:1};case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eu);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function up(){let r=null,e=!1,t=null,n=null;function s(o,l){t(o,l),n=r.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(s),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){r=o}}}function KM(r){const e=new WeakMap;function t(u,f){const h=u.array,m=u.usage,g=h.byteLength,v=r.createBuffer();r.bindBuffer(f,v),r.bufferData(f,h,m),u.onUploadCallback();let x;if(h instanceof Float32Array)x=r.FLOAT;else if(h instanceof Uint16Array)u.isFloat16BufferAttribute?x=r.HALF_FLOAT:x=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=r.SHORT;else if(h instanceof Uint32Array)x=r.UNSIGNED_INT;else if(h instanceof Int32Array)x=r.INT;else if(h instanceof Int8Array)x=r.BYTE;else if(h instanceof Uint8Array)x=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:g}}function n(u,f,h){const m=f.array,g=f.updateRanges;if(r.bindBuffer(h,u),g.length===0)r.bufferSubData(h,0,m);else{g.sort((x,T)=>x.start-T.start);let v=0;for(let x=1;x<g.length;x++){const T=g[v],C=g[x];C.start<=T.start+T.count+1?T.count=Math.max(T.count,C.start+C.count-T.start):(++v,g[v]=C)}g.length=v+1;for(let x=0,T=g.length;x<T;x++){const C=g[x];r.bufferSubData(h,C.start*m.BYTES_PER_ELEMENT,m,C.start,C.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);const f=e.get(u);f&&(r.deleteBuffer(f.buffer),e.delete(u))}function l(u,f){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const m=e.get(u);(!m||m.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const h=e.get(u);if(h===void 0)e.set(u,t(u,f));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,u,f),h.version=u.version}}return{get:s,remove:o,update:l}}var $M=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZM=`#ifdef USE_ALPHAHASH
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
#endif`,JM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nb=`#ifdef USE_AOMAP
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
#endif`,ib=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rb=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ob=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lb=`#ifdef USE_IRIDESCENCE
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
#endif`,ub=`#ifdef USE_BUMPMAP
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
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_b=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xb=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,yb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sb=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Mb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ab="gl_FragColor = linearToOutputTexel( gl_FragColor );",wb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Pb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Db=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ib=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ub=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ob=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fb=`#ifdef USE_GRADIENTMAP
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
}`,Bb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vb=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Hb=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Gb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qb=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Yb=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Kb=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$b=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Zb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sT=`#if defined( USE_POINTS_UV )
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
#endif`,aT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fT=`#ifdef USE_MORPHTARGETS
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
#endif`,dT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_T=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vT=`#ifdef USE_NORMALMAP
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
#endif`,xT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ST=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ET=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,CT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,RT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,DT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,IT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,LT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,UT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,OT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,NT=`#ifdef USE_SKINNING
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
#endif`,FT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BT=`#ifdef USE_SKINNING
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
#endif`,zT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,GT=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,WT=`#ifdef USE_TRANSMISSION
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
#endif`,jT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const KT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$T=`uniform sampler2D t2D;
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
}`,ZT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JT=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tE=`#include <common>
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
}`,nE=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,iE=`#define DISTANCE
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
}`,rE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oE=`uniform float scale;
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
}`,cE=`uniform vec3 diffuse;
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
}`,lE=`#include <common>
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
}`,uE=`uniform vec3 diffuse;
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
}`,fE=`#define LAMBERT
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
}`,dE=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,hE=`#define MATCAP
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
}`,pE=`#define MATCAP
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
}`,mE=`#define NORMAL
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
}`,_E=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gE=`#define PHONG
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
}`,vE=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xE=`#define STANDARD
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
}`,yE=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,SE=`#define TOON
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
}`,ME=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,bE=`uniform float size;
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
}`,TE=`uniform vec3 diffuse;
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
}`,EE=`#include <common>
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
}`,AE=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,wE=`uniform float rotation;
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
}`,CE=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:$M,alphahash_pars_fragment:ZM,alphamap_fragment:JM,alphamap_pars_fragment:QM,alphatest_fragment:eb,alphatest_pars_fragment:tb,aomap_fragment:nb,aomap_pars_fragment:ib,batching_pars_vertex:rb,batching_vertex:sb,begin_vertex:ab,beginnormal_vertex:ob,bsdfs:cb,iridescence_fragment:lb,bumpmap_pars_fragment:ub,clipping_planes_fragment:fb,clipping_planes_pars_fragment:db,clipping_planes_pars_vertex:hb,clipping_planes_vertex:pb,color_fragment:mb,color_pars_fragment:_b,color_pars_vertex:gb,color_vertex:vb,common:xb,cube_uv_reflection_fragment:yb,defaultnormal_vertex:Sb,displacementmap_pars_vertex:Mb,displacementmap_vertex:bb,emissivemap_fragment:Tb,emissivemap_pars_fragment:Eb,colorspace_fragment:Ab,colorspace_pars_fragment:wb,envmap_fragment:Cb,envmap_common_pars_fragment:Pb,envmap_pars_fragment:Rb,envmap_pars_vertex:Db,envmap_physical_pars_fragment:Hb,envmap_vertex:Ib,fog_vertex:Lb,fog_pars_vertex:Ub,fog_fragment:Ob,fog_pars_fragment:Nb,gradientmap_pars_fragment:Fb,lightmap_pars_fragment:Bb,lights_lambert_fragment:zb,lights_lambert_pars_fragment:kb,lights_pars_begin:Vb,lights_toon_fragment:Gb,lights_toon_pars_fragment:Wb,lights_phong_fragment:jb,lights_phong_pars_fragment:Xb,lights_physical_fragment:qb,lights_physical_pars_fragment:Yb,lights_fragment_begin:Kb,lights_fragment_maps:$b,lights_fragment_end:Zb,logdepthbuf_fragment:Jb,logdepthbuf_pars_fragment:Qb,logdepthbuf_pars_vertex:eT,logdepthbuf_vertex:tT,map_fragment:nT,map_pars_fragment:iT,map_particle_fragment:rT,map_particle_pars_fragment:sT,metalnessmap_fragment:aT,metalnessmap_pars_fragment:oT,morphinstance_vertex:cT,morphcolor_vertex:lT,morphnormal_vertex:uT,morphtarget_pars_vertex:fT,morphtarget_vertex:dT,normal_fragment_begin:hT,normal_fragment_maps:pT,normal_pars_fragment:mT,normal_pars_vertex:_T,normal_vertex:gT,normalmap_pars_fragment:vT,clearcoat_normal_fragment_begin:xT,clearcoat_normal_fragment_maps:yT,clearcoat_pars_fragment:ST,iridescence_pars_fragment:MT,opaque_fragment:bT,packing:TT,premultiplied_alpha_fragment:ET,project_vertex:AT,dithering_fragment:wT,dithering_pars_fragment:CT,roughnessmap_fragment:PT,roughnessmap_pars_fragment:RT,shadowmap_pars_fragment:DT,shadowmap_pars_vertex:IT,shadowmap_vertex:LT,shadowmask_pars_fragment:UT,skinbase_vertex:OT,skinning_pars_vertex:NT,skinning_vertex:FT,skinnormal_vertex:BT,specularmap_fragment:zT,specularmap_pars_fragment:kT,tonemapping_fragment:VT,tonemapping_pars_fragment:HT,transmission_fragment:GT,transmission_pars_fragment:WT,uv_pars_fragment:jT,uv_pars_vertex:XT,uv_vertex:qT,worldpos_vertex:YT,background_vert:KT,background_frag:$T,backgroundCube_vert:ZT,backgroundCube_frag:JT,cube_vert:QT,cube_frag:eE,depth_vert:tE,depth_frag:nE,distanceRGBA_vert:iE,distanceRGBA_frag:rE,equirect_vert:sE,equirect_frag:aE,linedashed_vert:oE,linedashed_frag:cE,meshbasic_vert:lE,meshbasic_frag:uE,meshlambert_vert:fE,meshlambert_frag:dE,meshmatcap_vert:hE,meshmatcap_frag:pE,meshnormal_vert:mE,meshnormal_frag:_E,meshphong_vert:gE,meshphong_frag:vE,meshphysical_vert:xE,meshphysical_frag:yE,meshtoon_vert:SE,meshtoon_frag:ME,points_vert:bE,points_frag:TE,shadow_vert:EE,shadow_frag:AE,sprite_vert:wE,sprite_frag:CE},Ee={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Yn={basic:{uniforms:pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ht(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:pn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:pn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:pn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ht(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:pn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:pn([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:pn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:pn([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:pn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:pn([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:pn([Ee.common,Ee.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:pn([Ee.lights,Ee.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Yn.physical={uniforms:pn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const ro={r:0,b:0,g:0},dr=new yi,PE=new Bt;function RE(r,e,t,n,s,o,l){const u=new ht(0);let f=o===!0?0:1,h,m,g=null,v=0,x=null;function T(I){let b=I.isScene===!0?I.background:null;return b&&b.isTexture&&(b=(I.backgroundBlurriness>0?t:e).get(b)),b}function C(I){let b=!1;const W=T(I);W===null?p(u,f):W&&W.isColor&&(p(W,1),b=!0);const F=r.xr.getEnvironmentBlendMode();F==="additive"?n.buffers.color.setClear(0,0,0,1,l):F==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,l),(r.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function y(I,b){const W=T(b);W&&(W.isCubeTexture||W.mapping===yo)?(m===void 0&&(m=new Zn(new Zs(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:hs(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(F,B,j){this.matrixWorld.copyPosition(j.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),dr.copy(b.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,W.isCubeTexture&&W.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),m.material.uniforms.envMap.value=W,m.material.uniforms.flipEnvMap.value=W.isCubeTexture&&W.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(PE.makeRotationFromEuler(dr)),m.material.toneMapped=vt.getTransfer(W.colorSpace)!==Et,(g!==W||v!==W.version||x!==r.toneMapping)&&(m.material.needsUpdate=!0,g=W,v=W.version,x=r.toneMapping),m.layers.enableAll(),I.unshift(m,m.geometry,m.material,0,0,null)):W&&W.isTexture&&(h===void 0&&(h=new Zn(new Js(2,2),new Jn({name:"BackgroundMaterial",uniforms:hs(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=W,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=vt.getTransfer(W.colorSpace)!==Et,W.matrixAutoUpdate===!0&&W.updateMatrix(),h.material.uniforms.uvTransform.value.copy(W.matrix),(g!==W||v!==W.version||x!==r.toneMapping)&&(h.material.needsUpdate=!0,g=W,v=W.version,x=r.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function p(I,b){I.getRGB(ro,rp(r)),n.buffers.color.setClear(ro.r,ro.g,ro.b,b,l)}function U(){m!==void 0&&(m.geometry.dispose(),m.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return u},setClearColor:function(I,b=1){u.set(I),f=b,p(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(I){f=I,p(u,f)},render:C,addToRenderList:y,dispose:U}}function DE(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},s=v(null);let o=s,l=!1;function u(w,z,ae,Q,se){let fe=!1;const $=g(Q,ae,z);o!==$&&(o=$,h(o.object)),fe=x(w,Q,ae,se),fe&&T(w,Q,ae,se),se!==null&&e.update(se,r.ELEMENT_ARRAY_BUFFER),(fe||l)&&(l=!1,b(w,z,ae,Q),se!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function f(){return r.createVertexArray()}function h(w){return r.bindVertexArray(w)}function m(w){return r.deleteVertexArray(w)}function g(w,z,ae){const Q=ae.wireframe===!0;let se=n[w.id];se===void 0&&(se={},n[w.id]=se);let fe=se[z.id];fe===void 0&&(fe={},se[z.id]=fe);let $=fe[Q];return $===void 0&&($=v(f()),fe[Q]=$),$}function v(w){const z=[],ae=[],Q=[];for(let se=0;se<t;se++)z[se]=0,ae[se]=0,Q[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:ae,attributeDivisors:Q,object:w,attributes:{},index:null}}function x(w,z,ae,Q){const se=o.attributes,fe=z.attributes;let $=0;const me=ae.getAttributes();for(const ne in me)if(me[ne].location>=0){const ye=se[ne];let Fe=fe[ne];if(Fe===void 0&&(ne==="instanceMatrix"&&w.instanceMatrix&&(Fe=w.instanceMatrix),ne==="instanceColor"&&w.instanceColor&&(Fe=w.instanceColor)),ye===void 0||ye.attribute!==Fe||Fe&&ye.data!==Fe.data)return!0;$++}return o.attributesNum!==$||o.index!==Q}function T(w,z,ae,Q){const se={},fe=z.attributes;let $=0;const me=ae.getAttributes();for(const ne in me)if(me[ne].location>=0){let ye=fe[ne];ye===void 0&&(ne==="instanceMatrix"&&w.instanceMatrix&&(ye=w.instanceMatrix),ne==="instanceColor"&&w.instanceColor&&(ye=w.instanceColor));const Fe={};Fe.attribute=ye,ye&&ye.data&&(Fe.data=ye.data),se[ne]=Fe,$++}o.attributes=se,o.attributesNum=$,o.index=Q}function C(){const w=o.newAttributes;for(let z=0,ae=w.length;z<ae;z++)w[z]=0}function y(w){p(w,0)}function p(w,z){const ae=o.newAttributes,Q=o.enabledAttributes,se=o.attributeDivisors;ae[w]=1,Q[w]===0&&(r.enableVertexAttribArray(w),Q[w]=1),se[w]!==z&&(r.vertexAttribDivisor(w,z),se[w]=z)}function U(){const w=o.newAttributes,z=o.enabledAttributes;for(let ae=0,Q=z.length;ae<Q;ae++)z[ae]!==w[ae]&&(r.disableVertexAttribArray(ae),z[ae]=0)}function I(w,z,ae,Q,se,fe,$){$===!0?r.vertexAttribIPointer(w,z,ae,se,fe):r.vertexAttribPointer(w,z,ae,Q,se,fe)}function b(w,z,ae,Q){C();const se=Q.attributes,fe=ae.getAttributes(),$=z.defaultAttributeValues;for(const me in fe){const ne=fe[me];if(ne.location>=0){let xe=se[me];if(xe===void 0&&(me==="instanceMatrix"&&w.instanceMatrix&&(xe=w.instanceMatrix),me==="instanceColor"&&w.instanceColor&&(xe=w.instanceColor)),xe!==void 0){const ye=xe.normalized,Fe=xe.itemSize,$e=e.get(xe);if($e===void 0)continue;const _t=$e.buffer,re=$e.type,de=$e.bytesPerElement,Le=re===r.INT||re===r.UNSIGNED_INT||xe.gpuType===Au;if(xe.isInterleavedBufferAttribute){const K=xe.data,Se=K.stride,ze=xe.offset;if(K.isInstancedInterleavedBuffer){for(let We=0;We<ne.locationSize;We++)p(ne.location+We,K.meshPerAttribute);w.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let We=0;We<ne.locationSize;We++)y(ne.location+We);r.bindBuffer(r.ARRAY_BUFFER,_t);for(let We=0;We<ne.locationSize;We++)I(ne.location+We,Fe/ne.locationSize,re,ye,Se*de,(ze+Fe/ne.locationSize*We)*de,Le)}else{if(xe.isInstancedBufferAttribute){for(let K=0;K<ne.locationSize;K++)p(ne.location+K,xe.meshPerAttribute);w.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let K=0;K<ne.locationSize;K++)y(ne.location+K);r.bindBuffer(r.ARRAY_BUFFER,_t);for(let K=0;K<ne.locationSize;K++)I(ne.location+K,Fe/ne.locationSize,re,ye,Fe*de,Fe/ne.locationSize*K*de,Le)}}else if($!==void 0){const ye=$[me];if(ye!==void 0)switch(ye.length){case 2:r.vertexAttrib2fv(ne.location,ye);break;case 3:r.vertexAttrib3fv(ne.location,ye);break;case 4:r.vertexAttrib4fv(ne.location,ye);break;default:r.vertexAttrib1fv(ne.location,ye)}}}}U()}function W(){j();for(const w in n){const z=n[w];for(const ae in z){const Q=z[ae];for(const se in Q)m(Q[se].object),delete Q[se];delete z[ae]}delete n[w]}}function F(w){if(n[w.id]===void 0)return;const z=n[w.id];for(const ae in z){const Q=z[ae];for(const se in Q)m(Q[se].object),delete Q[se];delete z[ae]}delete n[w.id]}function B(w){for(const z in n){const ae=n[z];if(ae[w.id]===void 0)continue;const Q=ae[w.id];for(const se in Q)m(Q[se].object),delete Q[se];delete ae[w.id]}}function j(){R(),l=!0,o!==s&&(o=s,h(o.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:j,resetDefaultState:R,dispose:W,releaseStatesOfGeometry:F,releaseStatesOfProgram:B,initAttributes:C,enableAttribute:y,disableUnusedAttributes:U}}function IE(r,e,t){let n;function s(h){n=h}function o(h,m){r.drawArrays(n,h,m),t.update(m,n,1)}function l(h,m,g){g!==0&&(r.drawArraysInstanced(n,h,m,g),t.update(m,n,g))}function u(h,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,m,0,g);let x=0;for(let T=0;T<g;T++)x+=m[T];t.update(x,n,1)}function f(h,m,g,v){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let T=0;T<h.length;T++)l(h[T],m[T],v[T]);else{x.multiDrawArraysInstancedWEBGL(n,h,0,m,0,v,0,g);let T=0;for(let C=0;C<g;C++)T+=m[C]*v[C];t.update(T,n,1)}}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function LE(r,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const B=e.get("EXT_texture_filter_anisotropic");s=r.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(B){return!(B!==Wn&&n.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(B){const j=B===Xs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(B!==xi&&n.convert(B)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==_i&&!j)}function f(B){if(B==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const m=f(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);const g=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=r.getParameter(r.MAX_TEXTURE_SIZE),y=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),U=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),I=r.getParameter(r.MAX_VARYING_VECTORS),b=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),W=T>0,F=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:f,textureFormatReadable:l,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:g,reverseDepthBuffer:v,maxTextures:x,maxVertexTextures:T,maxTextureSize:C,maxCubemapSize:y,maxAttributes:p,maxVertexUniforms:U,maxVaryings:I,maxFragmentUniforms:b,vertexTextures:W,maxSamples:F}}function UE(r){const e=this;let t=null,n=0,s=!1,o=!1;const l=new pr,u=new et,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const x=g.length!==0||v||n!==0||s;return s=v,n=g.length,x},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,v){t=m(g,v,0)},this.setState=function(g,v,x){const T=g.clippingPlanes,C=g.clipIntersection,y=g.clipShadows,p=r.get(g);if(!s||T===null||T.length===0||o&&!y)o?m(null):h();else{const U=o?0:n,I=U*4;let b=p.clippingState||null;f.value=b,b=m(T,v,I,x);for(let W=0;W!==I;++W)b[W]=t[W];p.clippingState=b,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=U}};function h(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(g,v,x,T){const C=g!==null?g.length:0;let y=null;if(C!==0){if(y=f.value,T!==!0||y===null){const p=x+C*4,U=v.matrixWorldInverse;u.getNormalMatrix(U),(y===null||y.length<p)&&(y=new Float32Array(p));for(let I=0,b=x;I!==C;++I,b+=4)l.copy(g[I]).applyMatrix4(U,u),l.normal.toArray(y,b),y[b+3]=l.constant}f.value=y,f.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,y}}function OE(r){let e=new WeakMap;function t(l,u){return u===Wl?l.mapping=cs:u===jl&&(l.mapping=ls),l}function n(l){if(l&&l.isTexture){const u=l.mapping;if(u===Wl||u===jl)if(e.has(l)){const f=e.get(l).texture;return t(f,l.mapping)}else{const f=l.image;if(f&&f.height>0){const h=new UM(f.height);return h.fromEquirectangularTexture(r,l),e.set(l,h),l.addEventListener("dispose",s),t(h.texture,l.mapping)}else return null}}return l}function s(l){const u=l.target;u.removeEventListener("dispose",s);const f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}const ns=4,oh=[.125,.215,.35,.446,.526,.582],gr=20,El=new lp,ch=new ht;let Al=null,wl=0,Cl=0,Pl=!1;const mr=(1+Math.sqrt(5))/2,Qr=1/mr,lh=[new X(-mr,Qr,0),new X(mr,Qr,0),new X(-Qr,0,mr),new X(Qr,0,mr),new X(0,mr,-Qr),new X(0,mr,Qr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class uh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Al=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,wl,Cl),this._renderer.xr.enabled=Pl,e.scissorTest=!1,so(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===cs||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),wl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),Pl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Xs,format:Wn,colorSpace:ds,depthBuffer:!1},s=fh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fh(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=NE(o)),this._blurMaterial=FE(o,e,t)}return s}_compileMaterial(e){const t=new Zn(this._lodPlanes[0],e);this._renderer.compile(t,El)}_sceneToCubeUV(e,t,n,s){const u=new Dn(90,1,t,n),f=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,v=m.toneMapping;m.getClearColor(ch),m.toneMapping=Fi,m.autoClear=!1;const x=new tp({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),T=new Zn(new Zs,x);let C=!1;const y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,C=!0):(x.color.copy(ch),C=!0);for(let p=0;p<6;p++){const U=p%3;U===0?(u.up.set(0,f[p],0),u.lookAt(h[p],0,0)):U===1?(u.up.set(0,0,f[p]),u.lookAt(0,h[p],0)):(u.up.set(0,f[p],0),u.lookAt(0,0,h[p]));const I=this._cubeSize;so(s,U*I,p>2?I:0,I,I),m.setRenderTarget(s),C&&m.render(T,u),m.render(e,u)}T.geometry.dispose(),T.material.dispose(),m.toneMapping=v,m.autoClear=g,e.background=y}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===cs||e.mapping===ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dh());const o=s?this._cubemapMaterial:this._equirectMaterial,l=new Zn(this._lodPlanes[0],o),u=o.uniforms;u.envMap.value=e;const f=this._cubeSize;so(t,0,0,3*f,2*f),n.setRenderTarget(t),n.render(l,El)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const l=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),u=lh[(s-o-1)%lh.length];this._blur(e,o-1,o,l,u)}t.autoClear=n}_blur(e,t,n,s,o){const l=this._pingPongRenderTarget;this._halfBlur(e,l,t,n,s,"latitudinal",o),this._halfBlur(l,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,l,u){const f=this._renderer,h=this._blurMaterial;l!=="latitudinal"&&l!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new Zn(this._lodPlanes[s],h),v=h.uniforms,x=this._sizeLods[n]-1,T=isFinite(o)?Math.PI/(2*x):2*Math.PI/(2*gr-1),C=o/T,y=isFinite(o)?1+Math.floor(m*C):gr;y>gr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${gr}`);const p=[];let U=0;for(let B=0;B<gr;++B){const j=B/C,R=Math.exp(-j*j/2);p.push(R),B===0?U+=R:B<y&&(U+=2*R)}for(let B=0;B<p.length;B++)p[B]=p[B]/U;v.envMap.value=e.texture,v.samples.value=y,v.weights.value=p,v.latitudinal.value=l==="latitudinal",u&&(v.poleAxis.value=u);const{_lodMax:I}=this;v.dTheta.value=T,v.mipInt.value=I-n;const b=this._sizeLods[s],W=3*b*(s>I-ns?s-I+ns:0),F=4*(this._cubeSize-b);so(t,W,F,3*b,2*b),f.setRenderTarget(t),f.render(g,El)}}function NE(r){const e=[],t=[],n=[];let s=r;const o=r-ns+1+oh.length;for(let l=0;l<o;l++){const u=Math.pow(2,s);t.push(u);let f=1/u;l>r-ns?f=oh[l-r+ns-1]:l===0&&(f=0),n.push(f);const h=1/(u-2),m=-h,g=1+h,v=[m,m,g,m,g,g,m,m,g,g,m,g],x=6,T=6,C=3,y=2,p=1,U=new Float32Array(C*T*x),I=new Float32Array(y*T*x),b=new Float32Array(p*T*x);for(let F=0;F<x;F++){const B=F%3*2/3-1,j=F>2?0:-1,R=[B,j,0,B+2/3,j,0,B+2/3,j+1,0,B,j,0,B+2/3,j+1,0,B,j+1,0];U.set(R,C*T*F),I.set(v,y*T*F);const w=[F,F,F,F,F,F];b.set(w,p*T*F)}const W=new Si;W.setAttribute("position",new In(U,C)),W.setAttribute("uv",new In(I,y)),W.setAttribute("faceIndex",new In(b,p)),e.push(W),s>ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function fh(r,e,t){const n=new Mr(r,e,t);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function so(r,e,t,n,s){r.viewport.set(e,t,n,s),r.scissor.set(e,t,n,s)}function FE(r,e,t){const n=new Float32Array(gr),s=new X(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function dh(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function hh(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Uu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function BE(r){let e=new WeakMap,t=null;function n(u){if(u&&u.isTexture){const f=u.mapping,h=f===Wl||f===jl,m=f===cs||f===ls;if(h||m){let g=e.get(u);const v=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==v)return t===null&&(t=new uh(r)),g=h?t.fromEquirectangular(u,g):t.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{const x=u.image;return h&&x&&x.height>0||m&&x&&s(x)?(t===null&&(t=new uh(r)),g=h?t.fromEquirectangular(u):t.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",o),g.texture):null}}}return u}function s(u){let f=0;const h=6;for(let m=0;m<h;m++)u[m]!==void 0&&f++;return f===h}function o(u){const f=u.target;f.removeEventListener("dispose",o);const h=e.get(f);h!==void 0&&(e.delete(f),h.dispose())}function l(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:l}}function zE(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=r.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&es("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kE(r,e,t,n){const s={},o=new WeakMap;function l(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const T in v.attributes)e.remove(v.attributes[T]);v.removeEventListener("dispose",l),delete s[v.id];const x=o.get(v);x&&(e.remove(x),o.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(g,v){return s[v.id]===!0||(v.addEventListener("dispose",l),s[v.id]=!0,t.memory.geometries++),v}function f(g){const v=g.attributes;for(const x in v)e.update(v[x],r.ARRAY_BUFFER)}function h(g){const v=[],x=g.index,T=g.attributes.position;let C=0;if(x!==null){const U=x.array;C=x.version;for(let I=0,b=U.length;I<b;I+=3){const W=U[I+0],F=U[I+1],B=U[I+2];v.push(W,F,F,B,B,W)}}else if(T!==void 0){const U=T.array;C=T.version;for(let I=0,b=U.length/3-1;I<b;I+=3){const W=I+0,F=I+1,B=I+2;v.push(W,F,F,B,B,W)}}else return;const y=new(Kh(v)?ip:np)(v,1);y.version=C;const p=o.get(g);p&&e.remove(p),o.set(g,y)}function m(g){const v=o.get(g);if(v){const x=g.index;x!==null&&v.version<x.version&&h(g)}else h(g);return o.get(g)}return{get:u,update:f,getWireframeAttribute:m}}function VE(r,e,t){let n;function s(v){n=v}let o,l;function u(v){o=v.type,l=v.bytesPerElement}function f(v,x){r.drawElements(n,x,o,v*l),t.update(x,n,1)}function h(v,x,T){T!==0&&(r.drawElementsInstanced(n,x,o,v*l,T),t.update(x,n,T))}function m(v,x,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,x,0,o,v,0,T);let y=0;for(let p=0;p<T;p++)y+=x[p];t.update(y,n,1)}function g(v,x,T,C){if(T===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let p=0;p<v.length;p++)h(v[p]/l,x[p],C[p]);else{y.multiDrawElementsInstancedWEBGL(n,x,0,o,v,0,C,0,T);let p=0;for(let U=0;U<T;U++)p+=x[U]*C[U];t.update(p,n,1)}}this.setMode=s,this.setIndex=u,this.render=f,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function HE(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,l,u){switch(t.calls++,l){case r.TRIANGLES:t.triangles+=u*(o/3);break;case r.LINES:t.lines+=u*(o/2);break;case r.LINE_STRIP:t.lines+=u*(o-1);break;case r.LINE_LOOP:t.lines+=u*o;break;case r.POINTS:t.points+=u*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",l);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function GE(r,e,t){const n=new WeakMap,s=new At;function o(l,u,f){const h=l.morphTargetInfluences,m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=m!==void 0?m.length:0;let v=n.get(u);if(v===void 0||v.count!==g){let R=function(){B.dispose(),n.delete(u),u.removeEventListener("dispose",R)};v!==void 0&&v.texture.dispose();const x=u.morphAttributes.position!==void 0,T=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],p=u.morphAttributes.normal||[],U=u.morphAttributes.color||[];let I=0;x===!0&&(I=1),T===!0&&(I=2),C===!0&&(I=3);let b=u.attributes.position.count*I,W=1;b>e.maxTextureSize&&(W=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const F=new Float32Array(b*W*4*g),B=new Zh(F,b,W,g);B.type=_i,B.needsUpdate=!0;const j=I*4;for(let w=0;w<g;w++){const z=y[w],ae=p[w],Q=U[w],se=b*W*4*w;for(let fe=0;fe<z.count;fe++){const $=fe*j;x===!0&&(s.fromBufferAttribute(z,fe),F[se+$+0]=s.x,F[se+$+1]=s.y,F[se+$+2]=s.z,F[se+$+3]=0),T===!0&&(s.fromBufferAttribute(ae,fe),F[se+$+4]=s.x,F[se+$+5]=s.y,F[se+$+6]=s.z,F[se+$+7]=0),C===!0&&(s.fromBufferAttribute(Q,fe),F[se+$+8]=s.x,F[se+$+9]=s.y,F[se+$+10]=s.z,F[se+$+11]=Q.itemSize===4?s.w:1)}}v={count:g,texture:B,size:new Mt(b,W)},n.set(u,v),u.addEventListener("dispose",R)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)f.getUniforms().setValue(r,"morphTexture",l.morphTexture,t);else{let x=0;for(let C=0;C<h.length;C++)x+=h[C];const T=u.morphTargetsRelative?1:1-x;f.getUniforms().setValue(r,"morphTargetBaseInfluence",T),f.getUniforms().setValue(r,"morphTargetInfluences",h)}f.getUniforms().setValue(r,"morphTargetsTexture",v.texture,t),f.getUniforms().setValue(r,"morphTargetsTextureSize",v.size)}return{update:o}}function WE(r,e,t,n){let s=new WeakMap;function o(f){const h=n.render.frame,m=f.geometry,g=e.get(f,m);if(s.get(g)!==h&&(e.update(g),s.set(g,h)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),s.get(f)!==h&&(t.update(f.instanceMatrix,r.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,r.ARRAY_BUFFER),s.set(f,h))),f.isSkinnedMesh){const v=f.skeleton;s.get(v)!==h&&(v.update(),s.set(v,h))}return g}function l(){s=new WeakMap}function u(f){const h=f.target;h.removeEventListener("dispose",u),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:l}}const fp=new yn,ph=new op(1,1),dp=new Zh,hp=new vM,pp=new ap,mh=[],_h=[],gh=new Float32Array(16),vh=new Float32Array(9),xh=new Float32Array(4);function ms(r,e,t){const n=r[0];if(n<=0||n>0)return r;const s=e*t;let o=mh[s];if(o===void 0&&(o=new Float32Array(s),mh[s]=o),e!==0){n.toArray(o,0);for(let l=1,u=0;l!==e;++l)u+=t,r[l].toArray(o,u)}return o}function Yt(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function Kt(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function Mo(r,e){let t=_h[e];t===void 0&&(t=new Int32Array(e),_h[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function jE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function XE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2fv(this.addr,e),Kt(t,e)}}function qE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;r.uniform3fv(this.addr,e),Kt(t,e)}}function YE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4fv(this.addr,e),Kt(t,e)}}function KE(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;xh.set(n),r.uniformMatrix2fv(this.addr,!1,xh),Kt(t,n)}}function $E(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;vh.set(n),r.uniformMatrix3fv(this.addr,!1,vh),Kt(t,n)}}function ZE(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Yt(t,n))return;gh.set(n),r.uniformMatrix4fv(this.addr,!1,gh),Kt(t,n)}}function JE(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function QE(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2iv(this.addr,e),Kt(t,e)}}function eA(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;r.uniform3iv(this.addr,e),Kt(t,e)}}function tA(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4iv(this.addr,e),Kt(t,e)}}function nA(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function iA(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;r.uniform2uiv(this.addr,e),Kt(t,e)}}function rA(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;r.uniform3uiv(this.addr,e),Kt(t,e)}}function sA(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;r.uniform4uiv(this.addr,e),Kt(t,e)}}function aA(r,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s);let o;this.type===r.SAMPLER_2D_SHADOW?(ph.compareFunction=Yh,o=ph):o=fp,t.setTexture2D(e||o,s)}function oA(r,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hp,s)}function cA(r,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pp,s)}function lA(r,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(r.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dp,s)}function uA(r){switch(r){case 5126:return jE;case 35664:return XE;case 35665:return qE;case 35666:return YE;case 35674:return KE;case 35675:return $E;case 35676:return ZE;case 5124:case 35670:return JE;case 35667:case 35671:return QE;case 35668:case 35672:return eA;case 35669:case 35673:return tA;case 5125:return nA;case 36294:return iA;case 36295:return rA;case 36296:return sA;case 35678:case 36198:case 36298:case 36306:case 35682:return aA;case 35679:case 36299:case 36307:return oA;case 35680:case 36300:case 36308:case 36293:return cA;case 36289:case 36303:case 36311:case 36292:return lA}}function fA(r,e){r.uniform1fv(this.addr,e)}function dA(r,e){const t=ms(e,this.size,2);r.uniform2fv(this.addr,t)}function hA(r,e){const t=ms(e,this.size,3);r.uniform3fv(this.addr,t)}function pA(r,e){const t=ms(e,this.size,4);r.uniform4fv(this.addr,t)}function mA(r,e){const t=ms(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function _A(r,e){const t=ms(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function gA(r,e){const t=ms(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function vA(r,e){r.uniform1iv(this.addr,e)}function xA(r,e){r.uniform2iv(this.addr,e)}function yA(r,e){r.uniform3iv(this.addr,e)}function SA(r,e){r.uniform4iv(this.addr,e)}function MA(r,e){r.uniform1uiv(this.addr,e)}function bA(r,e){r.uniform2uiv(this.addr,e)}function TA(r,e){r.uniform3uiv(this.addr,e)}function EA(r,e){r.uniform4uiv(this.addr,e)}function AA(r,e,t){const n=this.cache,s=e.length,o=Mo(t,s);Yt(n,o)||(r.uniform1iv(this.addr,o),Kt(n,o));for(let l=0;l!==s;++l)t.setTexture2D(e[l]||fp,o[l])}function wA(r,e,t){const n=this.cache,s=e.length,o=Mo(t,s);Yt(n,o)||(r.uniform1iv(this.addr,o),Kt(n,o));for(let l=0;l!==s;++l)t.setTexture3D(e[l]||hp,o[l])}function CA(r,e,t){const n=this.cache,s=e.length,o=Mo(t,s);Yt(n,o)||(r.uniform1iv(this.addr,o),Kt(n,o));for(let l=0;l!==s;++l)t.setTextureCube(e[l]||pp,o[l])}function PA(r,e,t){const n=this.cache,s=e.length,o=Mo(t,s);Yt(n,o)||(r.uniform1iv(this.addr,o),Kt(n,o));for(let l=0;l!==s;++l)t.setTexture2DArray(e[l]||dp,o[l])}function RA(r){switch(r){case 5126:return fA;case 35664:return dA;case 35665:return hA;case 35666:return pA;case 35674:return mA;case 35675:return _A;case 35676:return gA;case 5124:case 35670:return vA;case 35667:case 35671:return xA;case 35668:case 35672:return yA;case 35669:case 35673:return SA;case 5125:return MA;case 36294:return bA;case 36295:return TA;case 36296:return EA;case 35678:case 36198:case 36298:case 36306:case 35682:return AA;case 35679:case 36299:case 36307:return wA;case 35680:case 36300:case 36308:case 36293:return CA;case 36289:case 36303:case 36311:case 36292:return PA}}class DA{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uA(t.type)}}class IA{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=RA(t.type)}}class LA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,l=s.length;o!==l;++o){const u=s[o];u.setValue(e,t[u.id],n)}}}const Rl=/(\w+)(\])?(\[|\.)?/g;function yh(r,e){r.seq.push(e),r.map[e.id]=e}function UA(r,e,t){const n=r.name,s=n.length;for(Rl.lastIndex=0;;){const o=Rl.exec(n),l=Rl.lastIndex;let u=o[1];const f=o[2]==="]",h=o[3];if(f&&(u=u|0),h===void 0||h==="["&&l+2===s){yh(t,h===void 0?new DA(u,r,e):new IA(u,r,e));break}else{let g=t.map[u];g===void 0&&(g=new LA(u),yh(t,g)),t=g}}}class mo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);UA(o,l,this)}}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,l=t.length;o!==l;++o){const u=t[o],f=n[u.id];f.needsUpdate!==!1&&u.setValue(e,f.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const l=e[s];l.id in t&&n.push(l)}return n}}function Sh(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const OA=37297;let NA=0;function FA(r,e){const t=r.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let l=s;l<o;l++){const u=l+1;n.push(`${u===e?">":" "} ${u}: ${t[l]}`)}return n.join(`
`)}const Mh=new et;function BA(r){vt._getMatrix(Mh,vt.workingColorSpace,r);const e=`mat3( ${Mh.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(r)){case _o:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function bh(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),s=r.getShaderInfoLog(e).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const l=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+FA(r.getShaderSource(e),l)}else return s}function zA(r,e){const t=BA(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function kA(r,e){let t;switch(e){case GS:t="Linear";break;case WS:t="Reinhard";break;case jS:t="Cineon";break;case XS:t="ACESFilmic";break;case YS:t="AgX";break;case KS:t="Neutral";break;case qS:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ao=new X;function VA(){vt.getLuminanceCoefficients(ao);const r=ao.x.toFixed(4),e=ao.y.toFixed(4),t=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HA(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function GA(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function WA(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=r.getActiveAttrib(e,s),l=o.name;let u=1;o.type===r.FLOAT_MAT2&&(u=2),o.type===r.FLOAT_MAT3&&(u=3),o.type===r.FLOAT_MAT4&&(u=4),t[l]={type:o.type,location:r.getAttribLocation(e,l),locationSize:u}}return t}function Gs(r){return r!==""}function Th(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Eh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const jA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(r){return r.replace(jA,qA)}const XA=new Map;function qA(r,e){let t=tt[e];if(t===void 0){const n=XA.get(e);if(n!==void 0)t=tt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Mu(t)}const YA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ah(r){return r.replace(YA,KA)}function KA(r,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function wh(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $A(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===Oh?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===MS?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===pi&&(e="SHADOWMAP_TYPE_VSM"),e}function ZA(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case cs:case ls:e="ENVMAP_TYPE_CUBE";break;case yo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function JA(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function QA(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case Nh:e="ENVMAP_BLENDING_MULTIPLY";break;case VS:e="ENVMAP_BLENDING_MIX";break;case HS:e="ENVMAP_BLENDING_ADD";break}return e}function ew(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tw(r,e,t,n){const s=r.getContext(),o=t.defines;let l=t.vertexShader,u=t.fragmentShader;const f=$A(t),h=ZA(t),m=JA(t),g=QA(t),v=ew(t),x=HA(t),T=GA(o),C=s.createProgram();let y,p,U=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Gs).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Gs).join(`
`),p.length>0&&(p+=`
`)):(y=[wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),p=[wh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Fi?"#define TONE_MAPPING":"",t.toneMapping!==Fi?tt.tonemapping_pars_fragment:"",t.toneMapping!==Fi?kA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,zA("linearToOutputTexel",t.outputColorSpace),VA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),l=Mu(l),l=Th(l,t),l=Eh(l,t),u=Mu(u),u=Th(u,t),u=Eh(u,t),l=Ah(l),u=Ah(u),t.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,y=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const I=U+y+l,b=U+p+u,W=Sh(s,s.VERTEX_SHADER,I),F=Sh(s,s.FRAGMENT_SHADER,b);s.attachShader(C,W),s.attachShader(C,F),t.index0AttributeName!==void 0?s.bindAttribLocation(C,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(C,0,"position"),s.linkProgram(C);function B(z){if(r.debug.checkShaderErrors){const ae=s.getProgramInfoLog(C).trim(),Q=s.getShaderInfoLog(W).trim(),se=s.getShaderInfoLog(F).trim();let fe=!0,$=!0;if(s.getProgramParameter(C,s.LINK_STATUS)===!1)if(fe=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(s,C,W,F);else{const me=bh(s,W,"vertex"),ne=bh(s,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(C,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+ae+`
`+me+`
`+ne)}else ae!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ae):(Q===""||se==="")&&($=!1);$&&(z.diagnostics={runnable:fe,programLog:ae,vertexShader:{log:Q,prefix:y},fragmentShader:{log:se,prefix:p}})}s.deleteShader(W),s.deleteShader(F),j=new mo(s,C),R=WA(s,C)}let j;this.getUniforms=function(){return j===void 0&&B(this),j};let R;this.getAttributes=function(){return R===void 0&&B(this),R};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(C,OA)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(C),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NA++,this.cacheKey=e,this.usedTimes=1,this.program=C,this.vertexShader=W,this.fragmentShader=F,this}let nw=0;class iw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),l=this._getShaderCacheForMaterial(e);return l.has(s)===!1&&(l.add(s),s.usedTimes++),l.has(o)===!1&&(l.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new rw(e),t.set(e,n)),n}}class rw{constructor(e){this.id=nw++,this.code=e,this.usedTimes=0}}function sw(r,e,t,n,s,o,l){const u=new Qh,f=new iw,h=new Set,m=[],g=s.logarithmicDepthBuffer,v=s.vertexTextures;let x=s.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function C(R){return h.add(R),R===0?"uv":`uv${R}`}function y(R,w,z,ae,Q){const se=ae.fog,fe=Q.geometry,$=R.isMeshStandardMaterial?ae.environment:null,me=(R.isMeshStandardMaterial?t:e).get(R.envMap||$),ne=me&&me.mapping===yo?me.image.height:null,xe=T[R.type];R.precision!==null&&(x=s.getMaxPrecision(R.precision),x!==R.precision&&console.warn("THREE.WebGLProgram.getParameters:",R.precision,"not supported, using",x,"instead."));const ye=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Fe=ye!==void 0?ye.length:0;let $e=0;fe.morphAttributes.position!==void 0&&($e=1),fe.morphAttributes.normal!==void 0&&($e=2),fe.morphAttributes.color!==void 0&&($e=3);let _t,re,de,Le;if(xe){const nt=Yn[xe];_t=nt.vertexShader,re=nt.fragmentShader}else _t=R.vertexShader,re=R.fragmentShader,f.update(R),de=f.getVertexShaderID(R),Le=f.getFragmentShaderID(R);const K=r.getRenderTarget(),Se=r.state.buffers.depth.getReversed(),ze=Q.isInstancedMesh===!0,We=Q.isBatchedMesh===!0,rt=!!R.map,lt=!!R.matcap,Ut=!!me,N=!!R.aoMap,sn=!!R.lightMap,st=!!R.bumpMap,at=!!R.normalMap,Be=!!R.displacementMap,St=!!R.emissiveMap,ke=!!R.metalnessMap,D=!!R.roughnessMap,M=R.anisotropy>0,Y=R.clearcoat>0,oe=R.dispersion>0,ue=R.iridescence>0,ce=R.sheen>0,Ue=R.transmission>0,Te=M&&!!R.anisotropyMap,Re=Y&&!!R.clearcoatMap,ut=Y&&!!R.clearcoatNormalMap,ge=Y&&!!R.clearcoatRoughnessMap,De=ue&&!!R.iridescenceMap,Oe=ue&&!!R.iridescenceThicknessMap,Xe=ce&&!!R.sheenColorMap,Ie=ce&&!!R.sheenRoughnessMap,ot=!!R.specularMap,Ze=!!R.specularColorMap,xt=!!R.specularIntensityMap,k=Ue&&!!R.transmissionMap,ve=Ue&&!!R.thicknessMap,ie=!!R.gradientMap,le=!!R.alphaMap,we=R.alphaTest>0,Ae=!!R.alphaHash,Ke=!!R.extensions;let Ct=Fi;R.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ct=r.toneMapping);const Vt={shaderID:xe,shaderType:R.type,shaderName:R.name,vertexShader:_t,fragmentShader:re,defines:R.defines,customVertexShaderID:de,customFragmentShaderID:Le,isRawShaderMaterial:R.isRawShaderMaterial===!0,glslVersion:R.glslVersion,precision:x,batching:We,batchingColor:We&&Q._colorsTexture!==null,instancing:ze,instancingColor:ze&&Q.instanceColor!==null,instancingMorph:ze&&Q.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ds,alphaToCoverage:!!R.alphaToCoverage,map:rt,matcap:lt,envMap:Ut,envMapMode:Ut&&me.mapping,envMapCubeUVHeight:ne,aoMap:N,lightMap:sn,bumpMap:st,normalMap:at,displacementMap:v&&Be,emissiveMap:St,normalMapObjectSpace:at&&R.normalMapType===eM,normalMapTangentSpace:at&&R.normalMapType===QS,metalnessMap:ke,roughnessMap:D,anisotropy:M,anisotropyMap:Te,clearcoat:Y,clearcoatMap:Re,clearcoatNormalMap:ut,clearcoatRoughnessMap:ge,dispersion:oe,iridescence:ue,iridescenceMap:De,iridescenceThicknessMap:Oe,sheen:ce,sheenColorMap:Xe,sheenRoughnessMap:Ie,specularMap:ot,specularColorMap:Ze,specularIntensityMap:xt,transmission:Ue,transmissionMap:k,thicknessMap:ve,gradientMap:ie,opaque:R.transparent===!1&&R.blending===rs&&R.alphaToCoverage===!1,alphaMap:le,alphaTest:we,alphaHash:Ae,combine:R.combine,mapUv:rt&&C(R.map.channel),aoMapUv:N&&C(R.aoMap.channel),lightMapUv:sn&&C(R.lightMap.channel),bumpMapUv:st&&C(R.bumpMap.channel),normalMapUv:at&&C(R.normalMap.channel),displacementMapUv:Be&&C(R.displacementMap.channel),emissiveMapUv:St&&C(R.emissiveMap.channel),metalnessMapUv:ke&&C(R.metalnessMap.channel),roughnessMapUv:D&&C(R.roughnessMap.channel),anisotropyMapUv:Te&&C(R.anisotropyMap.channel),clearcoatMapUv:Re&&C(R.clearcoatMap.channel),clearcoatNormalMapUv:ut&&C(R.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&C(R.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&C(R.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&C(R.iridescenceThicknessMap.channel),sheenColorMapUv:Xe&&C(R.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&C(R.sheenRoughnessMap.channel),specularMapUv:ot&&C(R.specularMap.channel),specularColorMapUv:Ze&&C(R.specularColorMap.channel),specularIntensityMapUv:xt&&C(R.specularIntensityMap.channel),transmissionMapUv:k&&C(R.transmissionMap.channel),thicknessMapUv:ve&&C(R.thicknessMap.channel),alphaMapUv:le&&C(R.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(at||M),vertexColors:R.vertexColors,vertexAlphas:R.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!fe.attributes.uv&&(rt||le),fog:!!se,useFog:R.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:R.flatShading===!0,sizeAttenuation:R.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Se,skinning:Q.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:$e,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:R.dithering,shadowMapEnabled:r.shadowMap.enabled&&z.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ct,decodeVideoTexture:rt&&R.map.isVideoTexture===!0&&vt.getTransfer(R.map.colorSpace)===Et,decodeVideoTextureEmissive:St&&R.emissiveMap.isVideoTexture===!0&&vt.getTransfer(R.emissiveMap.colorSpace)===Et,premultipliedAlpha:R.premultipliedAlpha,doubleSided:R.side===mi,flipSided:R.side===xn,useDepthPacking:R.depthPacking>=0,depthPacking:R.depthPacking||0,index0AttributeName:R.index0AttributeName,extensionClipCullDistance:Ke&&R.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ke&&R.extensions.multiDraw===!0||We)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:R.customProgramCacheKey()};return Vt.vertexUv1s=h.has(1),Vt.vertexUv2s=h.has(2),Vt.vertexUv3s=h.has(3),h.clear(),Vt}function p(R){const w=[];if(R.shaderID?w.push(R.shaderID):(w.push(R.customVertexShaderID),w.push(R.customFragmentShaderID)),R.defines!==void 0)for(const z in R.defines)w.push(z),w.push(R.defines[z]);return R.isRawShaderMaterial===!1&&(U(w,R),I(w,R),w.push(r.outputColorSpace)),w.push(R.customProgramCacheKey),w.join()}function U(R,w){R.push(w.precision),R.push(w.outputColorSpace),R.push(w.envMapMode),R.push(w.envMapCubeUVHeight),R.push(w.mapUv),R.push(w.alphaMapUv),R.push(w.lightMapUv),R.push(w.aoMapUv),R.push(w.bumpMapUv),R.push(w.normalMapUv),R.push(w.displacementMapUv),R.push(w.emissiveMapUv),R.push(w.metalnessMapUv),R.push(w.roughnessMapUv),R.push(w.anisotropyMapUv),R.push(w.clearcoatMapUv),R.push(w.clearcoatNormalMapUv),R.push(w.clearcoatRoughnessMapUv),R.push(w.iridescenceMapUv),R.push(w.iridescenceThicknessMapUv),R.push(w.sheenColorMapUv),R.push(w.sheenRoughnessMapUv),R.push(w.specularMapUv),R.push(w.specularColorMapUv),R.push(w.specularIntensityMapUv),R.push(w.transmissionMapUv),R.push(w.thicknessMapUv),R.push(w.combine),R.push(w.fogExp2),R.push(w.sizeAttenuation),R.push(w.morphTargetsCount),R.push(w.morphAttributeCount),R.push(w.numDirLights),R.push(w.numPointLights),R.push(w.numSpotLights),R.push(w.numSpotLightMaps),R.push(w.numHemiLights),R.push(w.numRectAreaLights),R.push(w.numDirLightShadows),R.push(w.numPointLightShadows),R.push(w.numSpotLightShadows),R.push(w.numSpotLightShadowsWithMaps),R.push(w.numLightProbes),R.push(w.shadowMapType),R.push(w.toneMapping),R.push(w.numClippingPlanes),R.push(w.numClipIntersection),R.push(w.depthPacking)}function I(R,w){u.disableAll(),w.supportsVertexTextures&&u.enable(0),w.instancing&&u.enable(1),w.instancingColor&&u.enable(2),w.instancingMorph&&u.enable(3),w.matcap&&u.enable(4),w.envMap&&u.enable(5),w.normalMapObjectSpace&&u.enable(6),w.normalMapTangentSpace&&u.enable(7),w.clearcoat&&u.enable(8),w.iridescence&&u.enable(9),w.alphaTest&&u.enable(10),w.vertexColors&&u.enable(11),w.vertexAlphas&&u.enable(12),w.vertexUv1s&&u.enable(13),w.vertexUv2s&&u.enable(14),w.vertexUv3s&&u.enable(15),w.vertexTangents&&u.enable(16),w.anisotropy&&u.enable(17),w.alphaHash&&u.enable(18),w.batching&&u.enable(19),w.dispersion&&u.enable(20),w.batchingColor&&u.enable(21),R.push(u.mask),u.disableAll(),w.fog&&u.enable(0),w.useFog&&u.enable(1),w.flatShading&&u.enable(2),w.logarithmicDepthBuffer&&u.enable(3),w.reverseDepthBuffer&&u.enable(4),w.skinning&&u.enable(5),w.morphTargets&&u.enable(6),w.morphNormals&&u.enable(7),w.morphColors&&u.enable(8),w.premultipliedAlpha&&u.enable(9),w.shadowMapEnabled&&u.enable(10),w.doubleSided&&u.enable(11),w.flipSided&&u.enable(12),w.useDepthPacking&&u.enable(13),w.dithering&&u.enable(14),w.transmission&&u.enable(15),w.sheen&&u.enable(16),w.opaque&&u.enable(17),w.pointsUvs&&u.enable(18),w.decodeVideoTexture&&u.enable(19),w.decodeVideoTextureEmissive&&u.enable(20),w.alphaToCoverage&&u.enable(21),R.push(u.mask)}function b(R){const w=T[R.type];let z;if(w){const ae=Yn[w];z=RM.clone(ae.uniforms)}else z=R.uniforms;return z}function W(R,w){let z;for(let ae=0,Q=m.length;ae<Q;ae++){const se=m[ae];if(se.cacheKey===w){z=se,++z.usedTimes;break}}return z===void 0&&(z=new tw(r,w,R,o),m.push(z)),z}function F(R){if(--R.usedTimes===0){const w=m.indexOf(R);m[w]=m[m.length-1],m.pop(),R.destroy()}}function B(R){f.remove(R)}function j(){f.dispose()}return{getParameters:y,getProgramCacheKey:p,getUniforms:b,acquireProgram:W,releaseProgram:F,releaseShaderCache:B,programs:m,dispose:j}}function aw(){let r=new WeakMap;function e(l){return r.has(l)}function t(l){let u=r.get(l);return u===void 0&&(u={},r.set(l,u)),u}function n(l){r.delete(l)}function s(l,u,f){r.get(l)[u]=f}function o(){r=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function ow(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function Ch(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Ph(){const r=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function l(g,v,x,T,C,y){let p=r[e];return p===void 0?(p={id:g.id,object:g,geometry:v,material:x,groupOrder:T,renderOrder:g.renderOrder,z:C,group:y},r[e]=p):(p.id=g.id,p.object=g,p.geometry=v,p.material=x,p.groupOrder=T,p.renderOrder=g.renderOrder,p.z=C,p.group=y),e++,p}function u(g,v,x,T,C,y){const p=l(g,v,x,T,C,y);x.transmission>0?n.push(p):x.transparent===!0?s.push(p):t.push(p)}function f(g,v,x,T,C,y){const p=l(g,v,x,T,C,y);x.transmission>0?n.unshift(p):x.transparent===!0?s.unshift(p):t.unshift(p)}function h(g,v){t.length>1&&t.sort(g||ow),n.length>1&&n.sort(v||Ch),s.length>1&&s.sort(v||Ch)}function m(){for(let g=e,v=r.length;g<v;g++){const x=r[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:u,unshift:f,finish:m,sort:h}}function cw(){let r=new WeakMap;function e(n,s){const o=r.get(n);let l;return o===void 0?(l=new Ph,r.set(n,[l])):s>=o.length?(l=new Ph,o.push(l)):l=o[s],l}function t(){r=new WeakMap}return{get:e,dispose:t}}function lw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new ht};break;case"SpotLight":t={position:new X,direction:new X,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new X,halfWidth:new X,halfHeight:new X};break}return r[e.id]=t,t}}}function uw(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let fw=0;function dw(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function hw(r){const e=new lw,t=uw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new X);const s=new X,o=new Bt,l=new Bt;function u(h){let m=0,g=0,v=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let x=0,T=0,C=0,y=0,p=0,U=0,I=0,b=0,W=0,F=0,B=0;h.sort(dw);for(let R=0,w=h.length;R<w;R++){const z=h[R],ae=z.color,Q=z.intensity,se=z.distance,fe=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)m+=ae.r*Q,g+=ae.g*Q,v+=ae.b*Q;else if(z.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(z.sh.coefficients[$],Q);B++}else if(z.isDirectionalLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const me=z.shadow,ne=t.get(z);ne.shadowIntensity=me.intensity,ne.shadowBias=me.bias,ne.shadowNormalBias=me.normalBias,ne.shadowRadius=me.radius,ne.shadowMapSize=me.mapSize,n.directionalShadow[x]=ne,n.directionalShadowMap[x]=fe,n.directionalShadowMatrix[x]=z.shadow.matrix,U++}n.directional[x]=$,x++}else if(z.isSpotLight){const $=e.get(z);$.position.setFromMatrixPosition(z.matrixWorld),$.color.copy(ae).multiplyScalar(Q),$.distance=se,$.coneCos=Math.cos(z.angle),$.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),$.decay=z.decay,n.spot[C]=$;const me=z.shadow;if(z.map&&(n.spotLightMap[W]=z.map,W++,me.updateMatrices(z),z.castShadow&&F++),n.spotLightMatrix[C]=me.matrix,z.castShadow){const ne=t.get(z);ne.shadowIntensity=me.intensity,ne.shadowBias=me.bias,ne.shadowNormalBias=me.normalBias,ne.shadowRadius=me.radius,ne.shadowMapSize=me.mapSize,n.spotShadow[C]=ne,n.spotShadowMap[C]=fe,b++}C++}else if(z.isRectAreaLight){const $=e.get(z);$.color.copy(ae).multiplyScalar(Q),$.halfWidth.set(z.width*.5,0,0),$.halfHeight.set(0,z.height*.5,0),n.rectArea[y]=$,y++}else if(z.isPointLight){const $=e.get(z);if($.color.copy(z.color).multiplyScalar(z.intensity),$.distance=z.distance,$.decay=z.decay,z.castShadow){const me=z.shadow,ne=t.get(z);ne.shadowIntensity=me.intensity,ne.shadowBias=me.bias,ne.shadowNormalBias=me.normalBias,ne.shadowRadius=me.radius,ne.shadowMapSize=me.mapSize,ne.shadowCameraNear=me.camera.near,ne.shadowCameraFar=me.camera.far,n.pointShadow[T]=ne,n.pointShadowMap[T]=fe,n.pointShadowMatrix[T]=z.shadow.matrix,I++}n.point[T]=$,T++}else if(z.isHemisphereLight){const $=e.get(z);$.skyColor.copy(z.color).multiplyScalar(Q),$.groundColor.copy(z.groundColor).multiplyScalar(Q),n.hemi[p]=$,p++}}y>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=g,n.ambient[2]=v;const j=n.hash;(j.directionalLength!==x||j.pointLength!==T||j.spotLength!==C||j.rectAreaLength!==y||j.hemiLength!==p||j.numDirectionalShadows!==U||j.numPointShadows!==I||j.numSpotShadows!==b||j.numSpotMaps!==W||j.numLightProbes!==B)&&(n.directional.length=x,n.spot.length=C,n.rectArea.length=y,n.point.length=T,n.hemi.length=p,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.pointShadow.length=I,n.pointShadowMap.length=I,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=U,n.pointShadowMatrix.length=I,n.spotLightMatrix.length=b+W-F,n.spotLightMap.length=W,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=B,j.directionalLength=x,j.pointLength=T,j.spotLength=C,j.rectAreaLength=y,j.hemiLength=p,j.numDirectionalShadows=U,j.numPointShadows=I,j.numSpotShadows=b,j.numSpotMaps=W,j.numLightProbes=B,n.version=fw++)}function f(h,m){let g=0,v=0,x=0,T=0,C=0;const y=m.matrixWorldInverse;for(let p=0,U=h.length;p<U;p++){const I=h[p];if(I.isDirectionalLight){const b=n.directional[g];b.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),g++}else if(I.isSpotLight){const b=n.spot[x];b.position.setFromMatrixPosition(I.matrixWorld),b.position.applyMatrix4(y),b.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(y),x++}else if(I.isRectAreaLight){const b=n.rectArea[T];b.position.setFromMatrixPosition(I.matrixWorld),b.position.applyMatrix4(y),l.identity(),o.copy(I.matrixWorld),o.premultiply(y),l.extractRotation(o),b.halfWidth.set(I.width*.5,0,0),b.halfHeight.set(0,I.height*.5,0),b.halfWidth.applyMatrix4(l),b.halfHeight.applyMatrix4(l),T++}else if(I.isPointLight){const b=n.point[v];b.position.setFromMatrixPosition(I.matrixWorld),b.position.applyMatrix4(y),v++}else if(I.isHemisphereLight){const b=n.hemi[C];b.direction.setFromMatrixPosition(I.matrixWorld),b.direction.transformDirection(y),C++}}}return{setup:u,setupView:f,state:n}}function Rh(r){const e=new hw(r),t=[],n=[];function s(m){h.camera=m,t.length=0,n.length=0}function o(m){t.push(m)}function l(m){n.push(m)}function u(){e.setup(t)}function f(m){e.setupView(t,m)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:u,setupLightsView:f,pushLight:o,pushShadow:l}}function pw(r){let e=new WeakMap;function t(s,o=0){const l=e.get(s);let u;return l===void 0?(u=new Rh(r),e.set(s,[u])):o>=l.length?(u=new Rh(r),l.push(u)):u=l[o],u}function n(){e=new WeakMap}return{get:t,dispose:n}}const mw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_w=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function gw(r,e,t){let n=new Iu;const s=new Mt,o=new Mt,l=new At,u=new kM({depthPacking:JS}),f=new VM,h={},m=t.maxTextureSize,g={[Bi]:xn,[xn]:Bi,[mi]:mi},v=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:mw,fragmentShader:_w}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const T=new Si;T.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Zn(T,v),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oh;let p=this.type;this.render=function(F,B,j){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||F.length===0)return;const R=r.getRenderTarget(),w=r.getActiveCubeFace(),z=r.getActiveMipmapLevel(),ae=r.state;ae.setBlending(Ni),ae.buffers.color.setClear(1,1,1,1),ae.buffers.depth.setTest(!0),ae.setScissorTest(!1);const Q=p!==pi&&this.type===pi,se=p===pi&&this.type!==pi;for(let fe=0,$=F.length;fe<$;fe++){const me=F[fe],ne=me.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",me,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;s.copy(ne.mapSize);const xe=ne.getFrameExtents();if(s.multiply(xe),o.copy(ne.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(o.x=Math.floor(m/xe.x),s.x=o.x*xe.x,ne.mapSize.x=o.x),s.y>m&&(o.y=Math.floor(m/xe.y),s.y=o.y*xe.y,ne.mapSize.y=o.y)),ne.map===null||Q===!0||se===!0){const Fe=this.type!==pi?{minFilter:jn,magFilter:jn}:{};ne.map!==null&&ne.map.dispose(),ne.map=new Mr(s.x,s.y,Fe),ne.map.texture.name=me.name+".shadowMap",ne.camera.updateProjectionMatrix()}r.setRenderTarget(ne.map),r.clear();const ye=ne.getViewportCount();for(let Fe=0;Fe<ye;Fe++){const $e=ne.getViewport(Fe);l.set(o.x*$e.x,o.y*$e.y,o.x*$e.z,o.y*$e.w),ae.viewport(l),ne.updateMatrices(me,Fe),n=ne.getFrustum(),b(B,j,ne.camera,me,this.type)}ne.isPointLightShadow!==!0&&this.type===pi&&U(ne,j),ne.needsUpdate=!1}p=this.type,y.needsUpdate=!1,r.setRenderTarget(R,w,z)};function U(F,B){const j=e.update(C);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,x.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Mr(s.x,s.y)),v.uniforms.shadow_pass.value=F.map.texture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,r.setRenderTarget(F.mapPass),r.clear(),r.renderBufferDirect(B,null,j,v,C,null),x.uniforms.shadow_pass.value=F.mapPass.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,r.setRenderTarget(F.map),r.clear(),r.renderBufferDirect(B,null,j,x,C,null)}function I(F,B,j,R){let w=null;const z=j.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(z!==void 0)w=z;else if(w=j.isPointLight===!0?f:u,r.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const ae=w.uuid,Q=B.uuid;let se=h[ae];se===void 0&&(se={},h[ae]=se);let fe=se[Q];fe===void 0&&(fe=w.clone(),se[Q]=fe,B.addEventListener("dispose",W)),w=fe}if(w.visible=B.visible,w.wireframe=B.wireframe,R===pi?w.side=B.shadowSide!==null?B.shadowSide:B.side:w.side=B.shadowSide!==null?B.shadowSide:g[B.side],w.alphaMap=B.alphaMap,w.alphaTest=B.alphaTest,w.map=B.map,w.clipShadows=B.clipShadows,w.clippingPlanes=B.clippingPlanes,w.clipIntersection=B.clipIntersection,w.displacementMap=B.displacementMap,w.displacementScale=B.displacementScale,w.displacementBias=B.displacementBias,w.wireframeLinewidth=B.wireframeLinewidth,w.linewidth=B.linewidth,j.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const ae=r.properties.get(w);ae.light=j}return w}function b(F,B,j,R,w){if(F.visible===!1)return;if(F.layers.test(B.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===pi)&&(!F.frustumCulled||n.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,F.matrixWorld);const Q=e.update(F),se=F.material;if(Array.isArray(se)){const fe=Q.groups;for(let $=0,me=fe.length;$<me;$++){const ne=fe[$],xe=se[ne.materialIndex];if(xe&&xe.visible){const ye=I(F,xe,R,w);F.onBeforeShadow(r,F,B,j,Q,ye,ne),r.renderBufferDirect(j,null,Q,ye,F,ne),F.onAfterShadow(r,F,B,j,Q,ye,ne)}}}else if(se.visible){const fe=I(F,se,R,w);F.onBeforeShadow(r,F,B,j,Q,fe,null),r.renderBufferDirect(j,null,Q,fe,F,null),F.onAfterShadow(r,F,B,j,Q,fe,null)}}const ae=F.children;for(let Q=0,se=ae.length;Q<se;Q++)b(ae[Q],B,j,R,w)}function W(F){F.target.removeEventListener("dispose",W);for(const j in h){const R=h[j],w=F.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}const vw={[Fl]:Bl,[zl]:Hl,[kl]:Gl,[os]:Vl,[Bl]:Fl,[Hl]:zl,[Gl]:kl,[Vl]:os};function xw(r,e){function t(){let k=!1;const ve=new At;let ie=null;const le=new At(0,0,0,0);return{setMask:function(we){ie!==we&&!k&&(r.colorMask(we,we,we,we),ie=we)},setLocked:function(we){k=we},setClear:function(we,Ae,Ke,Ct,Vt){Vt===!0&&(we*=Ct,Ae*=Ct,Ke*=Ct),ve.set(we,Ae,Ke,Ct),le.equals(ve)===!1&&(r.clearColor(we,Ae,Ke,Ct),le.copy(ve))},reset:function(){k=!1,ie=null,le.set(-1,0,0,0)}}}function n(){let k=!1,ve=!1,ie=null,le=null,we=null;return{setReversed:function(Ae){if(ve!==Ae){const Ke=e.get("EXT_clip_control");ve?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT);const Ct=we;we=null,this.setClear(Ct)}ve=Ae},getReversed:function(){return ve},setTest:function(Ae){Ae?K(r.DEPTH_TEST):Se(r.DEPTH_TEST)},setMask:function(Ae){ie!==Ae&&!k&&(r.depthMask(Ae),ie=Ae)},setFunc:function(Ae){if(ve&&(Ae=vw[Ae]),le!==Ae){switch(Ae){case Fl:r.depthFunc(r.NEVER);break;case Bl:r.depthFunc(r.ALWAYS);break;case zl:r.depthFunc(r.LESS);break;case os:r.depthFunc(r.LEQUAL);break;case kl:r.depthFunc(r.EQUAL);break;case Vl:r.depthFunc(r.GEQUAL);break;case Hl:r.depthFunc(r.GREATER);break;case Gl:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}le=Ae}},setLocked:function(Ae){k=Ae},setClear:function(Ae){we!==Ae&&(ve&&(Ae=1-Ae),r.clearDepth(Ae),we=Ae)},reset:function(){k=!1,ie=null,le=null,we=null,ve=!1}}}function s(){let k=!1,ve=null,ie=null,le=null,we=null,Ae=null,Ke=null,Ct=null,Vt=null;return{setTest:function(nt){k||(nt?K(r.STENCIL_TEST):Se(r.STENCIL_TEST))},setMask:function(nt){ve!==nt&&!k&&(r.stencilMask(nt),ve=nt)},setFunc:function(nt,dn,Sn){(ie!==nt||le!==dn||we!==Sn)&&(r.stencilFunc(nt,dn,Sn),ie=nt,le=dn,we=Sn)},setOp:function(nt,dn,Sn){(Ae!==nt||Ke!==dn||Ct!==Sn)&&(r.stencilOp(nt,dn,Sn),Ae=nt,Ke=dn,Ct=Sn)},setLocked:function(nt){k=nt},setClear:function(nt){Vt!==nt&&(r.clearStencil(nt),Vt=nt)},reset:function(){k=!1,ve=null,ie=null,le=null,we=null,Ae=null,Ke=null,Ct=null,Vt=null}}}const o=new t,l=new n,u=new s,f=new WeakMap,h=new WeakMap;let m={},g={},v=new WeakMap,x=[],T=null,C=!1,y=null,p=null,U=null,I=null,b=null,W=null,F=null,B=new ht(0,0,0),j=0,R=!1,w=null,z=null,ae=null,Q=null,se=null;const fe=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,me=0;const ne=r.getParameter(r.VERSION);ne.indexOf("WebGL")!==-1?(me=parseFloat(/^WebGL (\d)/.exec(ne)[1]),$=me>=1):ne.indexOf("OpenGL ES")!==-1&&(me=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),$=me>=2);let xe=null,ye={};const Fe=r.getParameter(r.SCISSOR_BOX),$e=r.getParameter(r.VIEWPORT),_t=new At().fromArray(Fe),re=new At().fromArray($e);function de(k,ve,ie,le){const we=new Uint8Array(4),Ae=r.createTexture();r.bindTexture(k,Ae),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ke=0;Ke<ie;Ke++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ve,0,r.RGBA,1,1,le,0,r.RGBA,r.UNSIGNED_BYTE,we):r.texImage2D(ve+Ke,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,we);return Ae}const Le={};Le[r.TEXTURE_2D]=de(r.TEXTURE_2D,r.TEXTURE_2D,1),Le[r.TEXTURE_CUBE_MAP]=de(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[r.TEXTURE_2D_ARRAY]=de(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Le[r.TEXTURE_3D]=de(r.TEXTURE_3D,r.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),u.setClear(0),K(r.DEPTH_TEST),l.setFunc(os),st(!1),at(Id),K(r.CULL_FACE),N(Ni);function K(k){m[k]!==!0&&(r.enable(k),m[k]=!0)}function Se(k){m[k]!==!1&&(r.disable(k),m[k]=!1)}function ze(k,ve){return g[k]!==ve?(r.bindFramebuffer(k,ve),g[k]=ve,k===r.DRAW_FRAMEBUFFER&&(g[r.FRAMEBUFFER]=ve),k===r.FRAMEBUFFER&&(g[r.DRAW_FRAMEBUFFER]=ve),!0):!1}function We(k,ve){let ie=x,le=!1;if(k){ie=v.get(ve),ie===void 0&&(ie=[],v.set(ve,ie));const we=k.textures;if(ie.length!==we.length||ie[0]!==r.COLOR_ATTACHMENT0){for(let Ae=0,Ke=we.length;Ae<Ke;Ae++)ie[Ae]=r.COLOR_ATTACHMENT0+Ae;ie.length=we.length,le=!0}}else ie[0]!==r.BACK&&(ie[0]=r.BACK,le=!0);le&&r.drawBuffers(ie)}function rt(k){return T!==k?(r.useProgram(k),T=k,!0):!1}const lt={[_r]:r.FUNC_ADD,[TS]:r.FUNC_SUBTRACT,[ES]:r.FUNC_REVERSE_SUBTRACT};lt[AS]=r.MIN,lt[wS]=r.MAX;const Ut={[CS]:r.ZERO,[PS]:r.ONE,[RS]:r.SRC_COLOR,[Ol]:r.SRC_ALPHA,[NS]:r.SRC_ALPHA_SATURATE,[US]:r.DST_COLOR,[IS]:r.DST_ALPHA,[DS]:r.ONE_MINUS_SRC_COLOR,[Nl]:r.ONE_MINUS_SRC_ALPHA,[OS]:r.ONE_MINUS_DST_COLOR,[LS]:r.ONE_MINUS_DST_ALPHA,[FS]:r.CONSTANT_COLOR,[BS]:r.ONE_MINUS_CONSTANT_COLOR,[zS]:r.CONSTANT_ALPHA,[kS]:r.ONE_MINUS_CONSTANT_ALPHA};function N(k,ve,ie,le,we,Ae,Ke,Ct,Vt,nt){if(k===Ni){C===!0&&(Se(r.BLEND),C=!1);return}if(C===!1&&(K(r.BLEND),C=!0),k!==bS){if(k!==y||nt!==R){if((p!==_r||b!==_r)&&(r.blendEquation(r.FUNC_ADD),p=_r,b=_r),nt)switch(k){case rs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ul:r.blendFunc(r.ONE,r.ONE);break;case Ld:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ud:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case rs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ul:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Ld:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Ud:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}U=null,I=null,W=null,F=null,B.set(0,0,0),j=0,y=k,R=nt}return}we=we||ve,Ae=Ae||ie,Ke=Ke||le,(ve!==p||we!==b)&&(r.blendEquationSeparate(lt[ve],lt[we]),p=ve,b=we),(ie!==U||le!==I||Ae!==W||Ke!==F)&&(r.blendFuncSeparate(Ut[ie],Ut[le],Ut[Ae],Ut[Ke]),U=ie,I=le,W=Ae,F=Ke),(Ct.equals(B)===!1||Vt!==j)&&(r.blendColor(Ct.r,Ct.g,Ct.b,Vt),B.copy(Ct),j=Vt),y=k,R=!1}function sn(k,ve){k.side===mi?Se(r.CULL_FACE):K(r.CULL_FACE);let ie=k.side===xn;ve&&(ie=!ie),st(ie),k.blending===rs&&k.transparent===!1?N(Ni):N(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),o.setMask(k.colorWrite);const le=k.stencilWrite;u.setTest(le),le&&(u.setMask(k.stencilWriteMask),u.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),u.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),St(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):Se(r.SAMPLE_ALPHA_TO_COVERAGE)}function st(k){w!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),w=k)}function at(k){k!==yS?(K(r.CULL_FACE),k!==z&&(k===Id?r.cullFace(r.BACK):k===SS?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Se(r.CULL_FACE),z=k}function Be(k){k!==ae&&($&&r.lineWidth(k),ae=k)}function St(k,ve,ie){k?(K(r.POLYGON_OFFSET_FILL),(Q!==ve||se!==ie)&&(r.polygonOffset(ve,ie),Q=ve,se=ie)):Se(r.POLYGON_OFFSET_FILL)}function ke(k){k?K(r.SCISSOR_TEST):Se(r.SCISSOR_TEST)}function D(k){k===void 0&&(k=r.TEXTURE0+fe-1),xe!==k&&(r.activeTexture(k),xe=k)}function M(k,ve,ie){ie===void 0&&(xe===null?ie=r.TEXTURE0+fe-1:ie=xe);let le=ye[ie];le===void 0&&(le={type:void 0,texture:void 0},ye[ie]=le),(le.type!==k||le.texture!==ve)&&(xe!==ie&&(r.activeTexture(ie),xe=ie),r.bindTexture(k,ve||Le[k]),le.type=k,le.texture=ve)}function Y(){const k=ye[xe];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function oe(){try{r.compressedTexImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{r.compressedTexImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{r.texSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ue(){try{r.texSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{r.texStorage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ge(){try{r.texStorage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function De(){try{r.texImage2D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(){try{r.texImage3D.apply(r,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xe(k){_t.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),_t.copy(k))}function Ie(k){re.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),re.copy(k))}function ot(k,ve){let ie=h.get(ve);ie===void 0&&(ie=new WeakMap,h.set(ve,ie));let le=ie.get(k);le===void 0&&(le=r.getUniformBlockIndex(ve,k.name),ie.set(k,le))}function Ze(k,ve){const le=h.get(ve).get(k);f.get(ve)!==le&&(r.uniformBlockBinding(ve,le,k.__bindingPointIndex),f.set(ve,le))}function xt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),l.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),m={},xe=null,ye={},g={},v=new WeakMap,x=[],T=null,C=!1,y=null,p=null,U=null,I=null,b=null,W=null,F=null,B=new ht(0,0,0),j=0,R=!1,w=null,z=null,ae=null,Q=null,se=null,_t.set(0,0,r.canvas.width,r.canvas.height),re.set(0,0,r.canvas.width,r.canvas.height),o.reset(),l.reset(),u.reset()}return{buffers:{color:o,depth:l,stencil:u},enable:K,disable:Se,bindFramebuffer:ze,drawBuffers:We,useProgram:rt,setBlending:N,setMaterial:sn,setFlipSided:st,setCullFace:at,setLineWidth:Be,setPolygonOffset:St,setScissorTest:ke,activeTexture:D,bindTexture:M,unbindTexture:Y,compressedTexImage2D:oe,compressedTexImage3D:ue,texImage2D:De,texImage3D:Oe,updateUBOMapping:ot,uniformBlockBinding:Ze,texStorage2D:ut,texStorage3D:ge,texSubImage2D:ce,texSubImage3D:Ue,compressedTexSubImage2D:Te,compressedTexSubImage3D:Re,scissor:Xe,viewport:Ie,reset:xt}}function yw(r,e,t,n,s,o,l){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Mt,m=new WeakMap;let g;const v=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(D,M){return x?new OffscreenCanvas(D,M):vo("canvas")}function C(D,M,Y){let oe=1;const ue=ke(D);if((ue.width>Y||ue.height>Y)&&(oe=Y/Math.max(ue.width,ue.height)),oe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ce=Math.floor(oe*ue.width),Ue=Math.floor(oe*ue.height);g===void 0&&(g=T(ce,Ue));const Te=M?T(ce,Ue):g;return Te.width=ce,Te.height=Ue,Te.getContext("2d").drawImage(D,0,0,ce,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ce+"x"+Ue+")."),Te}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),D;return D}function y(D){return D.generateMipmaps}function p(D){r.generateMipmap(D)}function U(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function I(D,M,Y,oe,ue=!1){if(D!==null){if(r[D]!==void 0)return r[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ce=M;if(M===r.RED&&(Y===r.FLOAT&&(ce=r.R32F),Y===r.HALF_FLOAT&&(ce=r.R16F),Y===r.UNSIGNED_BYTE&&(ce=r.R8)),M===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ce=r.R8UI),Y===r.UNSIGNED_SHORT&&(ce=r.R16UI),Y===r.UNSIGNED_INT&&(ce=r.R32UI),Y===r.BYTE&&(ce=r.R8I),Y===r.SHORT&&(ce=r.R16I),Y===r.INT&&(ce=r.R32I)),M===r.RG&&(Y===r.FLOAT&&(ce=r.RG32F),Y===r.HALF_FLOAT&&(ce=r.RG16F),Y===r.UNSIGNED_BYTE&&(ce=r.RG8)),M===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ce=r.RG8UI),Y===r.UNSIGNED_SHORT&&(ce=r.RG16UI),Y===r.UNSIGNED_INT&&(ce=r.RG32UI),Y===r.BYTE&&(ce=r.RG8I),Y===r.SHORT&&(ce=r.RG16I),Y===r.INT&&(ce=r.RG32I)),M===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ce=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(ce=r.RGB16UI),Y===r.UNSIGNED_INT&&(ce=r.RGB32UI),Y===r.BYTE&&(ce=r.RGB8I),Y===r.SHORT&&(ce=r.RGB16I),Y===r.INT&&(ce=r.RGB32I)),M===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(ce=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(ce=r.RGBA16UI),Y===r.UNSIGNED_INT&&(ce=r.RGBA32UI),Y===r.BYTE&&(ce=r.RGBA8I),Y===r.SHORT&&(ce=r.RGBA16I),Y===r.INT&&(ce=r.RGBA32I)),M===r.RGB&&Y===r.UNSIGNED_INT_5_9_9_9_REV&&(ce=r.RGB9_E5),M===r.RGBA){const Ue=ue?_o:vt.getTransfer(oe);Y===r.FLOAT&&(ce=r.RGBA32F),Y===r.HALF_FLOAT&&(ce=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(ce=Ue===Et?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(ce=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(ce=r.RGB5_A1)}return(ce===r.R16F||ce===r.R32F||ce===r.RG16F||ce===r.RG32F||ce===r.RGBA16F||ce===r.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function b(D,M){let Y;return D?M===null||M===Sr||M===us?Y=r.DEPTH24_STENCIL8:M===_i?Y=r.DEPTH32F_STENCIL8:M===js&&(Y=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Sr||M===us?Y=r.DEPTH_COMPONENT24:M===_i?Y=r.DEPTH_COMPONENT32F:M===js&&(Y=r.DEPTH_COMPONENT16),Y}function W(D,M){return y(D)===!0||D.isFramebufferTexture&&D.minFilter!==jn&&D.minFilter!==$n?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function F(D){const M=D.target;M.removeEventListener("dispose",F),j(M),M.isVideoTexture&&m.delete(M)}function B(D){const M=D.target;M.removeEventListener("dispose",B),w(M)}function j(D){const M=n.get(D);if(M.__webglInit===void 0)return;const Y=D.source,oe=v.get(Y);if(oe){const ue=oe[M.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&R(D),Object.keys(oe).length===0&&v.delete(Y)}n.remove(D)}function R(D){const M=n.get(D);r.deleteTexture(M.__webglTexture);const Y=D.source,oe=v.get(Y);delete oe[M.__cacheKey],l.memory.textures--}function w(D){const M=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(M.__webglFramebuffer[oe]))for(let ue=0;ue<M.__webglFramebuffer[oe].length;ue++)r.deleteFramebuffer(M.__webglFramebuffer[oe][ue]);else r.deleteFramebuffer(M.__webglFramebuffer[oe]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[oe])}else{if(Array.isArray(M.__webglFramebuffer))for(let oe=0;oe<M.__webglFramebuffer.length;oe++)r.deleteFramebuffer(M.__webglFramebuffer[oe]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let oe=0;oe<M.__webglColorRenderbuffer.length;oe++)M.__webglColorRenderbuffer[oe]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[oe]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const Y=D.textures;for(let oe=0,ue=Y.length;oe<ue;oe++){const ce=n.get(Y[oe]);ce.__webglTexture&&(r.deleteTexture(ce.__webglTexture),l.memory.textures--),n.remove(Y[oe])}n.remove(D)}let z=0;function ae(){z=0}function Q(){const D=z;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),z+=1,D}function se(D){const M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function fe(D,M){const Y=n.get(D);if(D.isVideoTexture&&Be(D),D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){const oe=D.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(Y,D,M);return}}t.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+M)}function $(D,M){const Y=n.get(D);if(D.version>0&&Y.__version!==D.version){re(Y,D,M);return}t.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+M)}function me(D,M){const Y=n.get(D);if(D.version>0&&Y.__version!==D.version){re(Y,D,M);return}t.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+M)}function ne(D,M){const Y=n.get(D);if(D.version>0&&Y.__version!==D.version){de(Y,D,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+M)}const xe={[Xl]:r.REPEAT,[vr]:r.CLAMP_TO_EDGE,[ql]:r.MIRRORED_REPEAT},ye={[jn]:r.NEAREST,[$S]:r.NEAREST_MIPMAP_NEAREST,[Fa]:r.NEAREST_MIPMAP_LINEAR,[$n]:r.LINEAR,[el]:r.LINEAR_MIPMAP_NEAREST,[xr]:r.LINEAR_MIPMAP_LINEAR},Fe={[tM]:r.NEVER,[oM]:r.ALWAYS,[nM]:r.LESS,[Yh]:r.LEQUAL,[iM]:r.EQUAL,[aM]:r.GEQUAL,[rM]:r.GREATER,[sM]:r.NOTEQUAL};function $e(D,M){if(M.type===_i&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===$n||M.magFilter===el||M.magFilter===Fa||M.magFilter===xr||M.minFilter===$n||M.minFilter===el||M.minFilter===Fa||M.minFilter===xr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,xe[M.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,xe[M.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,xe[M.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,ye[M.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,ye[M.minFilter]),M.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,Fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===jn||M.minFilter!==Fa&&M.minFilter!==xr||M.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function _t(D,M){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",F));const oe=M.source;let ue=v.get(oe);ue===void 0&&(ue={},v.set(oe,ue));const ce=se(M);if(ce!==D.__cacheKey){ue[ce]===void 0&&(ue[ce]={texture:r.createTexture(),usedTimes:0},l.memory.textures++,Y=!0),ue[ce].usedTimes++;const Ue=ue[D.__cacheKey];Ue!==void 0&&(ue[D.__cacheKey].usedTimes--,Ue.usedTimes===0&&R(M)),D.__cacheKey=ce,D.__webglTexture=ue[ce].texture}return Y}function re(D,M,Y){let oe=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(oe=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(oe=r.TEXTURE_3D);const ue=_t(D,M),ce=M.source;t.bindTexture(oe,D.__webglTexture,r.TEXTURE0+Y);const Ue=n.get(ce);if(ce.version!==Ue.__version||ue===!0){t.activeTexture(r.TEXTURE0+Y);const Te=vt.getPrimaries(vt.workingColorSpace),Re=M.colorSpace===Oi?null:vt.getPrimaries(M.colorSpace),ut=M.colorSpace===Oi||Te===Re?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let ge=C(M.image,!1,s.maxTextureSize);ge=St(M,ge);const De=o.convert(M.format,M.colorSpace),Oe=o.convert(M.type);let Xe=I(M.internalFormat,De,Oe,M.colorSpace,M.isVideoTexture);$e(oe,M);let Ie;const ot=M.mipmaps,Ze=M.isVideoTexture!==!0,xt=Ue.__version===void 0||ue===!0,k=ce.dataReady,ve=W(M,ge);if(M.isDepthTexture)Xe=b(M.format===fs,M.type),xt&&(Ze?t.texStorage2D(r.TEXTURE_2D,1,Xe,ge.width,ge.height):t.texImage2D(r.TEXTURE_2D,0,Xe,ge.width,ge.height,0,De,Oe,null));else if(M.isDataTexture)if(ot.length>0){Ze&&xt&&t.texStorage2D(r.TEXTURE_2D,ve,Xe,ot[0].width,ot[0].height);for(let ie=0,le=ot.length;ie<le;ie++)Ie=ot[ie],Ze?k&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,Ie.width,Ie.height,De,Oe,Ie.data):t.texImage2D(r.TEXTURE_2D,ie,Xe,Ie.width,Ie.height,0,De,Oe,Ie.data);M.generateMipmaps=!1}else Ze?(xt&&t.texStorage2D(r.TEXTURE_2D,ve,Xe,ge.width,ge.height),k&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ge.width,ge.height,De,Oe,ge.data)):t.texImage2D(r.TEXTURE_2D,0,Xe,ge.width,ge.height,0,De,Oe,ge.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ze&&xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ve,Xe,ot[0].width,ot[0].height,ge.depth);for(let ie=0,le=ot.length;ie<le;ie++)if(Ie=ot[ie],M.format!==Wn)if(De!==null)if(Ze){if(k)if(M.layerUpdates.size>0){const we=ah(Ie.width,Ie.height,M.format,M.type);for(const Ae of M.layerUpdates){const Ke=Ie.data.subarray(Ae*we/Ie.data.BYTES_PER_ELEMENT,(Ae+1)*we/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,Ae,Ie.width,Ie.height,1,De,Ke)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,0,Ie.width,Ie.height,ge.depth,De,Ie.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ie,Xe,Ie.width,Ie.height,ge.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?k&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,0,Ie.width,Ie.height,ge.depth,De,Oe,Ie.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ie,Xe,Ie.width,Ie.height,ge.depth,0,De,Oe,Ie.data)}else{Ze&&xt&&t.texStorage2D(r.TEXTURE_2D,ve,Xe,ot[0].width,ot[0].height);for(let ie=0,le=ot.length;ie<le;ie++)Ie=ot[ie],M.format!==Wn?De!==null?Ze?k&&t.compressedTexSubImage2D(r.TEXTURE_2D,ie,0,0,Ie.width,Ie.height,De,Ie.data):t.compressedTexImage2D(r.TEXTURE_2D,ie,Xe,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?k&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,Ie.width,Ie.height,De,Oe,Ie.data):t.texImage2D(r.TEXTURE_2D,ie,Xe,Ie.width,Ie.height,0,De,Oe,Ie.data)}else if(M.isDataArrayTexture)if(Ze){if(xt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,ve,Xe,ge.width,ge.height,ge.depth),k)if(M.layerUpdates.size>0){const ie=ah(ge.width,ge.height,M.format,M.type);for(const le of M.layerUpdates){const we=ge.data.subarray(le*ie/ge.data.BYTES_PER_ELEMENT,(le+1)*ie/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,le,ge.width,ge.height,1,De,Oe,we)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,De,Oe,ge.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Xe,ge.width,ge.height,ge.depth,0,De,Oe,ge.data);else if(M.isData3DTexture)Ze?(xt&&t.texStorage3D(r.TEXTURE_3D,ve,Xe,ge.width,ge.height,ge.depth),k&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,De,Oe,ge.data)):t.texImage3D(r.TEXTURE_3D,0,Xe,ge.width,ge.height,ge.depth,0,De,Oe,ge.data);else if(M.isFramebufferTexture){if(xt)if(Ze)t.texStorage2D(r.TEXTURE_2D,ve,Xe,ge.width,ge.height);else{let ie=ge.width,le=ge.height;for(let we=0;we<ve;we++)t.texImage2D(r.TEXTURE_2D,we,Xe,ie,le,0,De,Oe,null),ie>>=1,le>>=1}}else if(ot.length>0){if(Ze&&xt){const ie=ke(ot[0]);t.texStorage2D(r.TEXTURE_2D,ve,Xe,ie.width,ie.height)}for(let ie=0,le=ot.length;ie<le;ie++)Ie=ot[ie],Ze?k&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,De,Oe,Ie):t.texImage2D(r.TEXTURE_2D,ie,Xe,De,Oe,Ie);M.generateMipmaps=!1}else if(Ze){if(xt){const ie=ke(ge);t.texStorage2D(r.TEXTURE_2D,ve,Xe,ie.width,ie.height)}k&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,De,Oe,ge)}else t.texImage2D(r.TEXTURE_2D,0,Xe,De,Oe,ge);y(M)&&p(oe),Ue.__version=ce.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function de(D,M,Y){if(M.image.length!==6)return;const oe=_t(D,M),ue=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+Y);const ce=n.get(ue);if(ue.version!==ce.__version||oe===!0){t.activeTexture(r.TEXTURE0+Y);const Ue=vt.getPrimaries(vt.workingColorSpace),Te=M.colorSpace===Oi?null:vt.getPrimaries(M.colorSpace),Re=M.colorSpace===Oi||Ue===Te?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);const ut=M.isCompressedTexture||M.image[0].isCompressedTexture,ge=M.image[0]&&M.image[0].isDataTexture,De=[];for(let le=0;le<6;le++)!ut&&!ge?De[le]=C(M.image[le],!0,s.maxCubemapSize):De[le]=ge?M.image[le].image:M.image[le],De[le]=St(M,De[le]);const Oe=De[0],Xe=o.convert(M.format,M.colorSpace),Ie=o.convert(M.type),ot=I(M.internalFormat,Xe,Ie,M.colorSpace),Ze=M.isVideoTexture!==!0,xt=ce.__version===void 0||oe===!0,k=ue.dataReady;let ve=W(M,Oe);$e(r.TEXTURE_CUBE_MAP,M);let ie;if(ut){Ze&&xt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ve,ot,Oe.width,Oe.height);for(let le=0;le<6;le++){ie=De[le].mipmaps;for(let we=0;we<ie.length;we++){const Ae=ie[we];M.format!==Wn?Xe!==null?Ze?k&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,we,0,0,Ae.width,Ae.height,Xe,Ae.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,we,ot,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,we,0,0,Ae.width,Ae.height,Xe,Ie,Ae.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,we,ot,Ae.width,Ae.height,0,Xe,Ie,Ae.data)}}}else{if(ie=M.mipmaps,Ze&&xt){ie.length>0&&ve++;const le=ke(De[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ve,ot,le.width,le.height)}for(let le=0;le<6;le++)if(ge){Ze?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,De[le].width,De[le].height,Xe,Ie,De[le].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ot,De[le].width,De[le].height,0,Xe,Ie,De[le].data);for(let we=0;we<ie.length;we++){const Ke=ie[we].image[le].image;Ze?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,we+1,0,0,Ke.width,Ke.height,Xe,Ie,Ke.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,we+1,ot,Ke.width,Ke.height,0,Xe,Ie,Ke.data)}}else{Ze?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Xe,Ie,De[le]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ot,Xe,Ie,De[le]);for(let we=0;we<ie.length;we++){const Ae=ie[we];Ze?k&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,we+1,0,0,Xe,Ie,Ae.image[le]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+le,we+1,ot,Xe,Ie,Ae.image[le])}}}y(M)&&p(r.TEXTURE_CUBE_MAP),ce.__version=ue.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Le(D,M,Y,oe,ue,ce){const Ue=o.convert(Y.format,Y.colorSpace),Te=o.convert(Y.type),Re=I(Y.internalFormat,Ue,Te,Y.colorSpace),ut=n.get(M),ge=n.get(Y);if(ge.__renderTarget=M,!ut.__hasExternalTextures){const De=Math.max(1,M.width>>ce),Oe=Math.max(1,M.height>>ce);ue===r.TEXTURE_3D||ue===r.TEXTURE_2D_ARRAY?t.texImage3D(ue,ce,Re,De,Oe,M.depth,0,Ue,Te,null):t.texImage2D(ue,ce,Re,De,Oe,0,Ue,Te,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),at(M)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,oe,ue,ge.__webglTexture,0,st(M)):(ue===r.TEXTURE_2D||ue>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,oe,ue,ge.__webglTexture,ce),t.bindFramebuffer(r.FRAMEBUFFER,null)}function K(D,M,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,D),M.depthBuffer){const oe=M.depthTexture,ue=oe&&oe.isDepthTexture?oe.type:null,ce=b(M.stencilBuffer,ue),Ue=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Te=st(M);at(M)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Te,ce,M.width,M.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,Te,ce,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ce,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ue,r.RENDERBUFFER,D)}else{const oe=M.textures;for(let ue=0;ue<oe.length;ue++){const ce=oe[ue],Ue=o.convert(ce.format,ce.colorSpace),Te=o.convert(ce.type),Re=I(ce.internalFormat,Ue,Te,ce.colorSpace),ut=st(M);Y&&at(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,Re,M.width,M.height):at(M)?u.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,Re,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,Re,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Se(D,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=n.get(M.depthTexture);oe.__renderTarget=M,(!oe.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),fe(M.depthTexture,0);const ue=oe.__webglTexture,ce=st(M);if(M.depthTexture.format===ss)at(M)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ue,0,ce):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ue,0);else if(M.depthTexture.format===fs)at(M)?u.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ue,0,ce):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function ze(D){const M=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){const oe=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),oe){const ue=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,oe.removeEventListener("dispose",ue)};oe.addEventListener("dispose",ue),M.__depthDisposeCallback=ue}M.__boundDepthTexture=oe}if(D.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Se(M.__webglFramebuffer,D)}else if(Y){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]===void 0)M.__webglDepthbuffer[oe]=r.createRenderbuffer(),K(M.__webglDepthbuffer[oe],D,!1);else{const ue=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ce=M.__webglDepthbuffer[oe];r.bindRenderbuffer(r.RENDERBUFFER,ce),r.framebufferRenderbuffer(r.FRAMEBUFFER,ue,r.RENDERBUFFER,ce)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),K(M.__webglDepthbuffer,D,!1);else{const oe=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ue=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,ue),r.framebufferRenderbuffer(r.FRAMEBUFFER,oe,r.RENDERBUFFER,ue)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function We(D,M,Y){const oe=n.get(D);M!==void 0&&Le(oe.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&ze(D)}function rt(D){const M=D.texture,Y=n.get(D),oe=n.get(M);D.addEventListener("dispose",B);const ue=D.textures,ce=D.isWebGLCubeRenderTarget===!0,Ue=ue.length>1;if(Ue||(oe.__webglTexture===void 0&&(oe.__webglTexture=r.createTexture()),oe.__version=M.version,l.memory.textures++),ce){Y.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[Te]=[];for(let Re=0;Re<M.mipmaps.length;Re++)Y.__webglFramebuffer[Te][Re]=r.createFramebuffer()}else Y.__webglFramebuffer[Te]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Te=0;Te<M.mipmaps.length;Te++)Y.__webglFramebuffer[Te]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Ue)for(let Te=0,Re=ue.length;Te<Re;Te++){const ut=n.get(ue[Te]);ut.__webglTexture===void 0&&(ut.__webglTexture=r.createTexture(),l.memory.textures++)}if(D.samples>0&&at(D)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Te=0;Te<ue.length;Te++){const Re=ue[Te];Y.__webglColorRenderbuffer[Te]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[Te]);const ut=o.convert(Re.format,Re.colorSpace),ge=o.convert(Re.type),De=I(Re.internalFormat,ut,ge,Re.colorSpace,D.isXRRenderTarget===!0),Oe=st(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Oe,De,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Te,r.RENDERBUFFER,Y.__webglColorRenderbuffer[Te])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),K(Y.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ce){t.bindTexture(r.TEXTURE_CUBE_MAP,oe.__webglTexture),$e(r.TEXTURE_CUBE_MAP,M);for(let Te=0;Te<6;Te++)if(M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)Le(Y.__webglFramebuffer[Te][Re],D,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Re);else Le(Y.__webglFramebuffer[Te],D,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);y(M)&&p(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Te=0,Re=ue.length;Te<Re;Te++){const ut=ue[Te],ge=n.get(ut);t.bindTexture(r.TEXTURE_2D,ge.__webglTexture),$e(r.TEXTURE_2D,ut),Le(Y.__webglFramebuffer,D,ut,r.COLOR_ATTACHMENT0+Te,r.TEXTURE_2D,0),y(ut)&&p(r.TEXTURE_2D)}t.unbindTexture()}else{let Te=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Te=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Te,oe.__webglTexture),$e(Te,M),M.mipmaps&&M.mipmaps.length>0)for(let Re=0;Re<M.mipmaps.length;Re++)Le(Y.__webglFramebuffer[Re],D,M,r.COLOR_ATTACHMENT0,Te,Re);else Le(Y.__webglFramebuffer,D,M,r.COLOR_ATTACHMENT0,Te,0);y(M)&&p(Te),t.unbindTexture()}D.depthBuffer&&ze(D)}function lt(D){const M=D.textures;for(let Y=0,oe=M.length;Y<oe;Y++){const ue=M[Y];if(y(ue)){const ce=U(D),Ue=n.get(ue).__webglTexture;t.bindTexture(ce,Ue),p(ce),t.unbindTexture()}}}const Ut=[],N=[];function sn(D){if(D.samples>0){if(at(D)===!1){const M=D.textures,Y=D.width,oe=D.height;let ue=r.COLOR_BUFFER_BIT;const ce=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ue=n.get(D),Te=M.length>1;if(Te)for(let Re=0;Re<M.length;Re++)t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Re,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Re,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Re=0;Re<M.length;Re++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ue|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ue|=r.STENCIL_BUFFER_BIT)),Te){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ue.__webglColorRenderbuffer[Re]);const ut=n.get(M[Re]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ut,0)}r.blitFramebuffer(0,0,Y,oe,0,0,Y,oe,ue,r.NEAREST),f===!0&&(Ut.length=0,N.length=0,Ut.push(r.COLOR_ATTACHMENT0+Re),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ut.push(ce),N.push(ce),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,N)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ut))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Te)for(let Re=0;Re<M.length;Re++){t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Re,r.RENDERBUFFER,Ue.__webglColorRenderbuffer[Re]);const ut=n.get(M[Re]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ue.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Re,r.TEXTURE_2D,ut,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&f){const M=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function st(D){return Math.min(s.maxSamples,D.samples)}function at(D){const M=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Be(D){const M=l.render.frame;m.get(D)!==M&&(m.set(D,M),D.update())}function St(D,M){const Y=D.colorSpace,oe=D.format,ue=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==ds&&Y!==Oi&&(vt.getTransfer(Y)===Et?(oe!==Wn||ue!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}function ke(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=Q,this.resetTextureUnits=ae,this.setTexture2D=fe,this.setTexture2DArray=$,this.setTexture3D=me,this.setTextureCube=ne,this.rebindTextures=We,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=sn,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=at}function Sw(r,e){function t(n,s=Oi){let o;const l=vt.getTransfer(s);if(n===xi)return r.UNSIGNED_BYTE;if(n===wu)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Cu)return r.UNSIGNED_SHORT_5_5_5_1;if(n===kh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Bh)return r.BYTE;if(n===zh)return r.SHORT;if(n===js)return r.UNSIGNED_SHORT;if(n===Au)return r.INT;if(n===Sr)return r.UNSIGNED_INT;if(n===_i)return r.FLOAT;if(n===Xs)return r.HALF_FLOAT;if(n===Vh)return r.ALPHA;if(n===Hh)return r.RGB;if(n===Wn)return r.RGBA;if(n===Gh)return r.LUMINANCE;if(n===Wh)return r.LUMINANCE_ALPHA;if(n===ss)return r.DEPTH_COMPONENT;if(n===fs)return r.DEPTH_STENCIL;if(n===jh)return r.RED;if(n===Pu)return r.RED_INTEGER;if(n===Xh)return r.RG;if(n===Ru)return r.RG_INTEGER;if(n===Du)return r.RGBA_INTEGER;if(n===lo||n===uo||n===fo||n===ho)if(l===Et)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===lo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===lo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Kl||n===$l||n===Zl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Yl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===Ql||n===eu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Jl||n===Ql)return l===Et?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===eu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tu||n===nu||n===iu||n===ru||n===su||n===au||n===ou||n===cu||n===lu||n===uu||n===fu||n===du||n===hu||n===pu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===tu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===iu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ru)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===su)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===au)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ou)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===du)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pu)return l===Et?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===mu||n===_u)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===po)return l===Et?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_u)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===gu||n===vu||n===xu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===po)return o.COMPRESSED_RED_RGTC1_EXT;if(n===gu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const Mw={type:"move"};class Dl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new io,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new io,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new io,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,l=null;const u=this._targetRay,f=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){l=!0;for(const C of e.hand.values()){const y=t.getJointPose(C,n),p=this._getHandJoint(h,C);y!==null&&(p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius),p.visible=y!==null}const m=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],v=m.position.distanceTo(g.position),x=.02,T=.005;h.inputState.pinching&&v>x+T?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&v<=x-T&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1));u!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Mw)))}return u!==null&&(u.visible=s!==null),f!==null&&(f.visible=o!==null),h!==null&&(h.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new io;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const bw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tw=`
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

}`;class Ew{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new yn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Jn({vertexShader:bw,fragmentShader:Tw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Zn(new Js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Aw extends ps{constructor(e,t){super();const n=this;let s=null,o=1,l=null,u="local-floor",f=1,h=null,m=null,g=null,v=null,x=null,T=null;const C=new Ew,y=t.getContextAttributes();let p=null,U=null;const I=[],b=[],W=new Mt;let F=null;const B=new Dn;B.viewport=new At;const j=new Dn;j.viewport=new At;const R=[B,j],w=new qM;let z=null,ae=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let de=I[re];return de===void 0&&(de=new Dl,I[re]=de),de.getTargetRaySpace()},this.getControllerGrip=function(re){let de=I[re];return de===void 0&&(de=new Dl,I[re]=de),de.getGripSpace()},this.getHand=function(re){let de=I[re];return de===void 0&&(de=new Dl,I[re]=de),de.getHandSpace()};function Q(re){const de=b.indexOf(re.inputSource);if(de===-1)return;const Le=I[de];Le!==void 0&&(Le.update(re.inputSource,re.frame,h||l),Le.dispatchEvent({type:re.type,data:re.inputSource}))}function se(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",se),s.removeEventListener("inputsourceschange",fe);for(let re=0;re<I.length;re++){const de=b[re];de!==null&&(b[re]=null,I[re].disconnect(de))}z=null,ae=null,C.reset(),e.setRenderTarget(p),x=null,v=null,g=null,s=null,U=null,_t.stop(),n.isPresenting=!1,e.setPixelRatio(F),e.setSize(W.width,W.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){o=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){u=re,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||l},this.setReferenceSpace=function(re){h=re},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return g},this.getFrame=function(){return T},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",se),s.addEventListener("inputsourceschange",fe),y.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(W),s.renderState.layers===void 0){const de={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),U=new Mr(x.framebufferWidth,x.framebufferHeight,{format:Wn,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let de=null,Le=null,K=null;y.depth&&(K=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=y.stencil?fs:ss,Le=y.stencil?us:Sr);const Se={colorFormat:t.RGBA8,depthFormat:K,scaleFactor:o};g=new XRWebGLBinding(s,t),v=g.createProjectionLayer(Se),s.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),U=new Mr(v.textureWidth,v.textureHeight,{format:Wn,type:xi,depthTexture:new op(v.textureWidth,v.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(f),h=null,l=await s.requestReferenceSpace(u),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return C.getDepthTexture()};function fe(re){for(let de=0;de<re.removed.length;de++){const Le=re.removed[de],K=b.indexOf(Le);K>=0&&(b[K]=null,I[K].disconnect(Le))}for(let de=0;de<re.added.length;de++){const Le=re.added[de];let K=b.indexOf(Le);if(K===-1){for(let ze=0;ze<I.length;ze++)if(ze>=b.length){b.push(Le),K=ze;break}else if(b[ze]===null){b[ze]=Le,K=ze;break}if(K===-1)break}const Se=I[K];Se&&Se.connect(Le)}}const $=new X,me=new X;function ne(re,de,Le){$.setFromMatrixPosition(de.matrixWorld),me.setFromMatrixPosition(Le.matrixWorld);const K=$.distanceTo(me),Se=de.projectionMatrix.elements,ze=Le.projectionMatrix.elements,We=Se[14]/(Se[10]-1),rt=Se[14]/(Se[10]+1),lt=(Se[9]+1)/Se[5],Ut=(Se[9]-1)/Se[5],N=(Se[8]-1)/Se[0],sn=(ze[8]+1)/ze[0],st=We*N,at=We*sn,Be=K/(-N+sn),St=Be*-N;if(de.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(St),re.translateZ(Be),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Se[10]===-1)re.projectionMatrix.copy(de.projectionMatrix),re.projectionMatrixInverse.copy(de.projectionMatrixInverse);else{const ke=We+Be,D=rt+Be,M=st-St,Y=at+(K-St),oe=lt*rt/D*ke,ue=Ut*rt/D*ke;re.projectionMatrix.makePerspective(M,Y,oe,ue,ke,D),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function xe(re,de){de===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(de.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let de=re.near,Le=re.far;C.texture!==null&&(C.depthNear>0&&(de=C.depthNear),C.depthFar>0&&(Le=C.depthFar)),w.near=j.near=B.near=de,w.far=j.far=B.far=Le,(z!==w.near||ae!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),z=w.near,ae=w.far),B.layers.mask=re.layers.mask|2,j.layers.mask=re.layers.mask|4,w.layers.mask=B.layers.mask|j.layers.mask;const K=re.parent,Se=w.cameras;xe(w,K);for(let ze=0;ze<Se.length;ze++)xe(Se[ze],K);Se.length===2?ne(w,B,j):w.projectionMatrix.copy(B.projectionMatrix),ye(re,w,K)};function ye(re,de,Le){Le===null?re.matrix.copy(de.matrixWorld):(re.matrix.copy(Le.matrixWorld),re.matrix.invert(),re.matrix.multiply(de.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(de.projectionMatrix),re.projectionMatrixInverse.copy(de.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=yu*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(v===null&&x===null))return f},this.setFoveation=function(re){f=re,v!==null&&(v.fixedFoveation=re),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=re)},this.hasDepthSensing=function(){return C.texture!==null},this.getDepthSensingMesh=function(){return C.getMesh(w)};let Fe=null;function $e(re,de){if(m=de.getViewerPose(h||l),T=de,m!==null){const Le=m.views;x!==null&&(e.setRenderTargetFramebuffer(U,x.framebuffer),e.setRenderTarget(U));let K=!1;Le.length!==w.cameras.length&&(w.cameras.length=0,K=!0);for(let ze=0;ze<Le.length;ze++){const We=Le[ze];let rt=null;if(x!==null)rt=x.getViewport(We);else{const Ut=g.getViewSubImage(v,We);rt=Ut.viewport,ze===0&&(e.setRenderTargetTextures(U,Ut.colorTexture,v.ignoreDepthValues?void 0:Ut.depthStencilTexture),e.setRenderTarget(U))}let lt=R[ze];lt===void 0&&(lt=new Dn,lt.layers.enable(ze),lt.viewport=new At,R[ze]=lt),lt.matrix.fromArray(We.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(We.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(rt.x,rt.y,rt.width,rt.height),ze===0&&(w.matrix.copy(lt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),K===!0&&w.cameras.push(lt)}const Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")){const ze=g.getDepthInformation(Le[0]);ze&&ze.isValid&&ze.texture&&C.init(e,ze,s.renderState)}}for(let Le=0;Le<I.length;Le++){const K=b[Le],Se=I[Le];K!==null&&Se!==void 0&&Se.update(K,de,h||l)}Fe&&Fe(re,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),T=null}const _t=new up;_t.setAnimationLoop($e),this.setAnimationLoop=function(re){Fe=re},this.dispose=function(){}}}const hr=new yi,ww=new Bt;function Cw(r,e){function t(y,p){y.matrixAutoUpdate===!0&&y.updateMatrix(),p.value.copy(y.matrix)}function n(y,p){p.color.getRGB(y.fogColor.value,rp(r)),p.isFog?(y.fogNear.value=p.near,y.fogFar.value=p.far):p.isFogExp2&&(y.fogDensity.value=p.density)}function s(y,p,U,I,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(y,p):p.isMeshToonMaterial?(o(y,p),g(y,p)):p.isMeshPhongMaterial?(o(y,p),m(y,p)):p.isMeshStandardMaterial?(o(y,p),v(y,p),p.isMeshPhysicalMaterial&&x(y,p,b)):p.isMeshMatcapMaterial?(o(y,p),T(y,p)):p.isMeshDepthMaterial?o(y,p):p.isMeshDistanceMaterial?(o(y,p),C(y,p)):p.isMeshNormalMaterial?o(y,p):p.isLineBasicMaterial?(l(y,p),p.isLineDashedMaterial&&u(y,p)):p.isPointsMaterial?f(y,p,U,I):p.isSpriteMaterial?h(y,p):p.isShadowMaterial?(y.color.value.copy(p.color),y.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(y,p){y.opacity.value=p.opacity,p.color&&y.diffuse.value.copy(p.color),p.emissive&&y.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.bumpMap&&(y.bumpMap.value=p.bumpMap,t(p.bumpMap,y.bumpMapTransform),y.bumpScale.value=p.bumpScale,p.side===xn&&(y.bumpScale.value*=-1)),p.normalMap&&(y.normalMap.value=p.normalMap,t(p.normalMap,y.normalMapTransform),y.normalScale.value.copy(p.normalScale),p.side===xn&&y.normalScale.value.negate()),p.displacementMap&&(y.displacementMap.value=p.displacementMap,t(p.displacementMap,y.displacementMapTransform),y.displacementScale.value=p.displacementScale,y.displacementBias.value=p.displacementBias),p.emissiveMap&&(y.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,y.emissiveMapTransform)),p.specularMap&&(y.specularMap.value=p.specularMap,t(p.specularMap,y.specularMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest);const U=e.get(p),I=U.envMap,b=U.envMapRotation;I&&(y.envMap.value=I,hr.copy(b),hr.x*=-1,hr.y*=-1,hr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),y.envMapRotation.value.setFromMatrix4(ww.makeRotationFromEuler(hr)),y.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=p.reflectivity,y.ior.value=p.ior,y.refractionRatio.value=p.refractionRatio),p.lightMap&&(y.lightMap.value=p.lightMap,y.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,y.lightMapTransform)),p.aoMap&&(y.aoMap.value=p.aoMap,y.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,y.aoMapTransform))}function l(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform))}function u(y,p){y.dashSize.value=p.dashSize,y.totalSize.value=p.dashSize+p.gapSize,y.scale.value=p.scale}function f(y,p,U,I){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.size.value=p.size*U,y.scale.value=I*.5,p.map&&(y.map.value=p.map,t(p.map,y.uvTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function h(y,p){y.diffuse.value.copy(p.color),y.opacity.value=p.opacity,y.rotation.value=p.rotation,p.map&&(y.map.value=p.map,t(p.map,y.mapTransform)),p.alphaMap&&(y.alphaMap.value=p.alphaMap,t(p.alphaMap,y.alphaMapTransform)),p.alphaTest>0&&(y.alphaTest.value=p.alphaTest)}function m(y,p){y.specular.value.copy(p.specular),y.shininess.value=Math.max(p.shininess,1e-4)}function g(y,p){p.gradientMap&&(y.gradientMap.value=p.gradientMap)}function v(y,p){y.metalness.value=p.metalness,p.metalnessMap&&(y.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,y.metalnessMapTransform)),y.roughness.value=p.roughness,p.roughnessMap&&(y.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,y.roughnessMapTransform)),p.envMap&&(y.envMapIntensity.value=p.envMapIntensity)}function x(y,p,U){y.ior.value=p.ior,p.sheen>0&&(y.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),y.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(y.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,y.sheenColorMapTransform)),p.sheenRoughnessMap&&(y.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,y.sheenRoughnessMapTransform))),p.clearcoat>0&&(y.clearcoat.value=p.clearcoat,y.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(y.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,y.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(y.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn&&y.clearcoatNormalScale.value.negate())),p.dispersion>0&&(y.dispersion.value=p.dispersion),p.iridescence>0&&(y.iridescence.value=p.iridescence,y.iridescenceIOR.value=p.iridescenceIOR,y.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(y.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,y.iridescenceMapTransform)),p.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),p.transmission>0&&(y.transmission.value=p.transmission,y.transmissionSamplerMap.value=U.texture,y.transmissionSamplerSize.value.set(U.width,U.height),p.transmissionMap&&(y.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,y.transmissionMapTransform)),y.thickness.value=p.thickness,p.thicknessMap&&(y.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=p.attenuationDistance,y.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(y.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(y.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=p.specularIntensity,y.specularColor.value.copy(p.specularColor),p.specularColorMap&&(y.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,y.specularColorMapTransform)),p.specularIntensityMap&&(y.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,y.specularIntensityMapTransform))}function T(y,p){p.matcap&&(y.matcap.value=p.matcap)}function C(y,p){const U=e.get(p).light;y.referencePosition.value.setFromMatrixPosition(U.matrixWorld),y.nearDistance.value=U.shadow.camera.near,y.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pw(r,e,t,n){let s={},o={},l=[];const u=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function f(U,I){const b=I.program;n.uniformBlockBinding(U,b)}function h(U,I){let b=s[U.id];b===void 0&&(T(U),b=m(U),s[U.id]=b,U.addEventListener("dispose",y));const W=I.program;n.updateUBOMapping(U,W);const F=e.render.frame;o[U.id]!==F&&(v(U),o[U.id]=F)}function m(U){const I=g();U.__bindingPointIndex=I;const b=r.createBuffer(),W=U.__size,F=U.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,W,F),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,I,b),b}function g(){for(let U=0;U<u;U++)if(l.indexOf(U)===-1)return l.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(U){const I=s[U.id],b=U.uniforms,W=U.__cache;r.bindBuffer(r.UNIFORM_BUFFER,I);for(let F=0,B=b.length;F<B;F++){const j=Array.isArray(b[F])?b[F]:[b[F]];for(let R=0,w=j.length;R<w;R++){const z=j[R];if(x(z,F,R,W)===!0){const ae=z.__offset,Q=Array.isArray(z.value)?z.value:[z.value];let se=0;for(let fe=0;fe<Q.length;fe++){const $=Q[fe],me=C($);typeof $=="number"||typeof $=="boolean"?(z.__data[0]=$,r.bufferSubData(r.UNIFORM_BUFFER,ae+se,z.__data)):$.isMatrix3?(z.__data[0]=$.elements[0],z.__data[1]=$.elements[1],z.__data[2]=$.elements[2],z.__data[3]=0,z.__data[4]=$.elements[3],z.__data[5]=$.elements[4],z.__data[6]=$.elements[5],z.__data[7]=0,z.__data[8]=$.elements[6],z.__data[9]=$.elements[7],z.__data[10]=$.elements[8],z.__data[11]=0):($.toArray(z.__data,se),se+=me.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,ae,z.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function x(U,I,b,W){const F=U.value,B=I+"_"+b;if(W[B]===void 0)return typeof F=="number"||typeof F=="boolean"?W[B]=F:W[B]=F.clone(),!0;{const j=W[B];if(typeof F=="number"||typeof F=="boolean"){if(j!==F)return W[B]=F,!0}else if(j.equals(F)===!1)return j.copy(F),!0}return!1}function T(U){const I=U.uniforms;let b=0;const W=16;for(let B=0,j=I.length;B<j;B++){const R=Array.isArray(I[B])?I[B]:[I[B]];for(let w=0,z=R.length;w<z;w++){const ae=R[w],Q=Array.isArray(ae.value)?ae.value:[ae.value];for(let se=0,fe=Q.length;se<fe;se++){const $=Q[se],me=C($),ne=b%W,xe=ne%me.boundary,ye=ne+xe;b+=xe,ye!==0&&W-ye<me.storage&&(b+=W-ye),ae.__data=new Float32Array(me.storage/Float32Array.BYTES_PER_ELEMENT),ae.__offset=b,b+=me.storage}}}const F=b%W;return F>0&&(b+=W-F),U.__size=b,U.__cache={},this}function C(U){const I={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(I.boundary=4,I.storage=4):U.isVector2?(I.boundary=8,I.storage=8):U.isVector3||U.isColor?(I.boundary=16,I.storage=12):U.isVector4?(I.boundary=16,I.storage=16):U.isMatrix3?(I.boundary=48,I.storage=48):U.isMatrix4?(I.boundary=64,I.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),I}function y(U){const I=U.target;I.removeEventListener("dispose",y);const b=l.indexOf(I.__bindingPointIndex);l.splice(b,1),r.deleteBuffer(s[I.id]),delete s[I.id],delete o[I.id]}function p(){for(const U in s)r.deleteBuffer(s[U]);l=[],s={},o={}}return{bind:f,update:h,dispose:p}}class Rw{constructor(e={}){const{canvas:t=lM(),context:n=null,depth:s=!0,stencil:o=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=l;const T=new Uint32Array(4),C=new Int32Array(4);let y=null,p=null;const U=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=Fi,this.toneMappingExposure=1;const b=this;let W=!1,F=0,B=0,j=null,R=-1,w=null;const z=new At,ae=new At;let Q=null;const se=new ht(0);let fe=0,$=t.width,me=t.height,ne=1,xe=null,ye=null;const Fe=new At(0,0,$,me),$e=new At(0,0,$,me);let _t=!1;const re=new Iu;let de=!1,Le=!1;const K=new Bt,Se=new Bt,ze=new X,We=new At,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function Ut(){return j===null?ne:1}let N=n;function sn(E,V){return t.getContext(E,V)}try{const E={alpha:!0,depth:s,stencil:o,antialias:u,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eu}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),N===null){const V="webgl2";if(N=sn(V,E),N===null)throw sn(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let st,at,Be,St,ke,D,M,Y,oe,ue,ce,Ue,Te,Re,ut,ge,De,Oe,Xe,Ie,ot,Ze,xt,k;function ve(){st=new zE(N),st.init(),Ze=new Sw(N,st),at=new LE(N,st,e,Ze),Be=new xw(N,st),at.reverseDepthBuffer&&v&&Be.buffers.depth.setReversed(!0),St=new HE(N),ke=new aw,D=new yw(N,st,Be,ke,at,Ze,St),M=new OE(b),Y=new BE(b),oe=new KM(N),xt=new DE(N,oe),ue=new kE(N,oe,St,xt),ce=new WE(N,ue,oe,St),Xe=new GE(N,at,D),ge=new UE(ke),Ue=new sw(b,M,Y,st,at,xt,ge),Te=new Cw(b,ke),Re=new cw,ut=new pw(st),Oe=new RE(b,M,Y,Be,ce,x,f),De=new gw(b,ce,at),k=new Pw(N,St,at,Be),Ie=new IE(N,st,St),ot=new VE(N,st,St),St.programs=Ue.programs,b.capabilities=at,b.extensions=st,b.properties=ke,b.renderLists=Re,b.shadowMap=De,b.state=Be,b.info=St}ve();const ie=new Aw(b,N);this.xr=ie,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const E=st.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=st.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(E){E!==void 0&&(ne=E,this.setSize($,me,!1))},this.getSize=function(E){return E.set($,me)},this.setSize=function(E,V,Z=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=E,me=V,t.width=Math.floor(E*ne),t.height=Math.floor(V*ne),Z===!0&&(t.style.width=E+"px",t.style.height=V+"px"),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set($*ne,me*ne).floor()},this.setDrawingBufferSize=function(E,V,Z){$=E,me=V,ne=Z,t.width=Math.floor(E*Z),t.height=Math.floor(V*Z),this.setViewport(0,0,E,V)},this.getCurrentViewport=function(E){return E.copy(z)},this.getViewport=function(E){return E.copy(Fe)},this.setViewport=function(E,V,Z,J){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,V,Z,J),Be.viewport(z.copy(Fe).multiplyScalar(ne).round())},this.getScissor=function(E){return E.copy($e)},this.setScissor=function(E,V,Z,J){E.isVector4?$e.set(E.x,E.y,E.z,E.w):$e.set(E,V,Z,J),Be.scissor(ae.copy($e).multiplyScalar(ne).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(E){Be.setScissorTest(_t=E)},this.setOpaqueSort=function(E){xe=E},this.setTransparentSort=function(E){ye=E},this.getClearColor=function(E){return E.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(E=!0,V=!0,Z=!0){let J=0;if(E){let G=!1;if(j!==null){const pe=j.texture.format;G=pe===Du||pe===Ru||pe===Pu}if(G){const pe=j.texture.type,Me=pe===xi||pe===Sr||pe===js||pe===us||pe===wu||pe===Cu,Pe=Oe.getClearColor(),Ce=Oe.getClearAlpha(),qe=Pe.r,Ye=Pe.g,Ge=Pe.b;Me?(T[0]=qe,T[1]=Ye,T[2]=Ge,T[3]=Ce,N.clearBufferuiv(N.COLOR,0,T)):(C[0]=qe,C[1]=Ye,C[2]=Ge,C[3]=Ce,N.clearBufferiv(N.COLOR,0,C))}else J|=N.COLOR_BUFFER_BIT}V&&(J|=N.DEPTH_BUFFER_BIT),Z&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Oe.dispose(),Re.dispose(),ut.dispose(),ke.dispose(),M.dispose(),Y.dispose(),ce.dispose(),xt.dispose(),k.dispose(),Ue.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",br),ie.removeEventListener("sessionend",Tr),Fn.stop()};function le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;const E=St.autoReset,V=De.enabled,Z=De.autoUpdate,J=De.needsUpdate,G=De.type;ve(),St.autoReset=E,De.enabled=V,De.autoUpdate=Z,De.needsUpdate=J,De.type=G}function Ae(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ke(E){const V=E.target;V.removeEventListener("dispose",Ke),Ct(V)}function Ct(E){Vt(E),ke.remove(E)}function Vt(E){const V=ke.get(E).programs;V!==void 0&&(V.forEach(function(Z){Ue.releaseProgram(Z)}),E.isShaderMaterial&&Ue.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,Z,J,G,pe){V===null&&(V=rt);const Me=G.isMesh&&G.matrixWorld.determinant()<0,Pe=_s(E,V,Z,J,G);Be.setMaterial(J,Me);let Ce=Z.index,qe=1;if(J.wireframe===!0){if(Ce=ue.getWireframeAttribute(Z),Ce===void 0)return;qe=2}const Ye=Z.drawRange,Ge=Z.attributes.position;let ft=Ye.start*qe,it=(Ye.start+Ye.count)*qe;pe!==null&&(ft=Math.max(ft,pe.start*qe),it=Math.min(it,(pe.start+pe.count)*qe)),Ce!==null?(ft=Math.max(ft,0),it=Math.min(it,Ce.count)):Ge!=null&&(ft=Math.max(ft,0),it=Math.min(it,Ge.count));const Ot=it-ft;if(Ot<0||Ot===1/0)return;xt.setup(G,J,Pe,Z,Ce);let Pt,dt=Ie;if(Ce!==null&&(Pt=oe.get(Ce),dt=ot,dt.setIndex(Pt)),G.isMesh)J.wireframe===!0?(Be.setLineWidth(J.wireframeLinewidth*Ut()),dt.setMode(N.LINES)):dt.setMode(N.TRIANGLES);else if(G.isLine){let Ve=J.linewidth;Ve===void 0&&(Ve=1),Be.setLineWidth(Ve*Ut()),G.isLineSegments?dt.setMode(N.LINES):G.isLineLoop?dt.setMode(N.LINE_LOOP):dt.setMode(N.LINE_STRIP)}else G.isPoints?dt.setMode(N.POINTS):G.isSprite&&dt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)dt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))dt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Ve=G._multiDrawStarts,zt=G._multiDrawCounts,mt=G._multiDrawCount,$t=Ce?oe.get(Ce).bytesPerElement:1,Xn=ke.get(J).currentProgram.getUniforms();for(let tn=0;tn<mt;tn++)Xn.setValue(N,"_gl_DrawID",tn),dt.render(Ve[tn]/$t,zt[tn])}else if(G.isInstancedMesh)dt.renderInstances(ft,Ot,G.count);else if(Z.isInstancedBufferGeometry){const Ve=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,zt=Math.min(Z.instanceCount,Ve);dt.renderInstances(ft,Ot,zt)}else dt.render(ft,Ot)};function nt(E,V,Z){E.transparent===!0&&E.side===mi&&E.forceSinglePass===!1?(E.side=xn,E.needsUpdate=!0,Mi(E,V,Z),E.side=Bi,E.needsUpdate=!0,Mi(E,V,Z),E.side=mi):Mi(E,V,Z)}this.compile=function(E,V,Z=null){Z===null&&(Z=E),p=ut.get(Z),p.init(V),I.push(p),Z.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),E!==Z&&E.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const J=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const pe=G.material;if(pe)if(Array.isArray(pe))for(let Me=0;Me<pe.length;Me++){const Pe=pe[Me];nt(Pe,Z,G),J.add(Pe)}else nt(pe,Z,G),J.add(pe)}),I.pop(),p=null,J},this.compileAsync=function(E,V,Z=null){const J=this.compile(E,V,Z);return new Promise(G=>{function pe(){if(J.forEach(function(Me){ke.get(Me).currentProgram.isReady()&&J.delete(Me)}),J.size===0){G(E);return}setTimeout(pe,10)}st.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let dn=null;function Sn(E){dn&&dn(E)}function br(){Fn.stop()}function Tr(){Fn.start()}const Fn=new up;Fn.setAnimationLoop(Sn),typeof self<"u"&&Fn.setContext(self),this.setAnimationLoop=function(E){dn=E,ie.setAnimationLoop(E),E===null?Fn.stop():Fn.start()},ie.addEventListener("sessionstart",br),ie.addEventListener("sessionend",Tr),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(V),V=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,V,j),p=ut.get(E,I.length),p.init(V),I.push(p),Se.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),re.setFromProjectionMatrix(Se),Le=this.localClippingEnabled,de=ge.init(this.clippingPlanes,Le),y=Re.get(E,U.length),y.init(),U.push(y),ie.enabled===!0&&ie.isPresenting===!0){const pe=b.xr.getDepthSensingMesh();pe!==null&&zi(pe,V,-1/0,b.sortObjects)}zi(E,V,0,b.sortObjects),y.finish(),b.sortObjects===!0&&y.sort(xe,ye),lt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,lt&&Oe.addToRenderList(y,E),this.info.render.frame++,de===!0&&ge.beginShadows();const Z=p.state.shadowsArray;De.render(Z,E,V),de===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=y.opaque,G=y.transmissive;if(p.setupLights(),V.isArrayCamera){const pe=V.cameras;if(G.length>0)for(let Me=0,Pe=pe.length;Me<Pe;Me++){const Ce=pe[Me];Ar(J,G,E,Ce)}lt&&Oe.render(E);for(let Me=0,Pe=pe.length;Me<Pe;Me++){const Ce=pe[Me];Er(y,E,Ce,Ce.viewport)}}else G.length>0&&Ar(J,G,E,V),lt&&Oe.render(E),Er(y,E,V);j!==null&&(D.updateMultisampleRenderTarget(j),D.updateRenderTargetMipmap(j)),E.isScene===!0&&E.onAfterRender(b,E,V),xt.resetDefaultState(),R=-1,w=null,I.pop(),I.length>0?(p=I[I.length-1],de===!0&&ge.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,U.pop(),U.length>0?y=U[U.length-1]:y=null};function zi(E,V,Z,J){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||re.intersectsSprite(E)){J&&We.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Se);const Me=ce.update(E),Pe=E.material;Pe.visible&&y.push(E,Me,Pe,Z,We.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||re.intersectsObject(E))){const Me=ce.update(E),Pe=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),We.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),We.copy(Me.boundingSphere.center)),We.applyMatrix4(E.matrixWorld).applyMatrix4(Se)),Array.isArray(Pe)){const Ce=Me.groups;for(let qe=0,Ye=Ce.length;qe<Ye;qe++){const Ge=Ce[qe],ft=Pe[Ge.materialIndex];ft&&ft.visible&&y.push(E,Me,ft,Z,We.z,Ge)}}else Pe.visible&&y.push(E,Me,Pe,Z,We.z,null)}}const pe=E.children;for(let Me=0,Pe=pe.length;Me<Pe;Me++)zi(pe[Me],V,Z,J)}function Er(E,V,Z,J){const G=E.opaque,pe=E.transmissive,Me=E.transparent;p.setupLightsView(Z),de===!0&&ge.setGlobalState(b.clippingPlanes,Z),J&&Be.viewport(z.copy(J)),G.length>0&&Mn(G,V,Z),pe.length>0&&Mn(pe,V,Z),Me.length>0&&Mn(Me,V,Z),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Ar(E,V,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Mr(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?Xs:xi,minFilter:xr,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));const pe=p.state.transmissionRenderTarget[J.id],Me=J.viewport||z;pe.setSize(Me.z,Me.w);const Pe=b.getRenderTarget();b.setRenderTarget(pe),b.getClearColor(se),fe=b.getClearAlpha(),fe<1&&b.setClearColor(16777215,.5),b.clear(),lt&&Oe.render(Z);const Ce=b.toneMapping;b.toneMapping=Fi;const qe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),de===!0&&ge.setGlobalState(b.clippingPlanes,J),Mn(E,Z,J),D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe),st.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Ge=0,ft=V.length;Ge<ft;Ge++){const it=V[Ge],Ot=it.object,Pt=it.geometry,dt=it.material,Ve=it.group;if(dt.side===mi&&Ot.layers.test(J.layers)){const zt=dt.side;dt.side=xn,dt.needsUpdate=!0,ki(Ot,Z,J,Pt,dt,Ve),dt.side=zt,dt.needsUpdate=!0,Ye=!0}}Ye===!0&&(D.updateMultisampleRenderTarget(pe),D.updateRenderTargetMipmap(pe))}b.setRenderTarget(Pe),b.setClearColor(se,fe),qe!==void 0&&(J.viewport=qe),b.toneMapping=Ce}function Mn(E,V,Z){const J=V.isScene===!0?V.overrideMaterial:null;for(let G=0,pe=E.length;G<pe;G++){const Me=E[G],Pe=Me.object,Ce=Me.geometry,qe=J===null?Me.material:J,Ye=Me.group;Pe.layers.test(Z.layers)&&ki(Pe,V,Z,Ce,qe,Ye)}}function ki(E,V,Z,J,G,pe){E.onBeforeRender(b,V,Z,J,G,pe),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(b,V,Z,J,E,pe),G.transparent===!0&&G.side===mi&&G.forceSinglePass===!1?(G.side=xn,G.needsUpdate=!0,b.renderBufferDirect(Z,V,J,G,E,pe),G.side=Bi,G.needsUpdate=!0,b.renderBufferDirect(Z,V,J,G,E,pe),G.side=mi):b.renderBufferDirect(Z,V,J,G,E,pe),E.onAfterRender(b,V,Z,J,G,pe)}function Mi(E,V,Z){V.isScene!==!0&&(V=rt);const J=ke.get(E),G=p.state.lights,pe=p.state.shadowsArray,Me=G.state.version,Pe=Ue.getParameters(E,G.state,pe,V,Z),Ce=Ue.getProgramCacheKey(Pe);let qe=J.programs;J.environment=E.isMeshStandardMaterial?V.environment:null,J.fog=V.fog,J.envMap=(E.isMeshStandardMaterial?Y:M).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",Ke),qe=new Map,J.programs=qe);let Ye=qe.get(Ce);if(Ye!==void 0){if(J.currentProgram===Ye&&J.lightsStateVersion===Me)return Ln(E,Pe),Ye}else Pe.uniforms=Ue.getUniforms(E),E.onBeforeCompile(Pe,b),Ye=Ue.acquireProgram(Pe,Ce),qe.set(Ce,Ye),J.uniforms=Pe.uniforms;const Ge=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ge.clippingPlanes=ge.uniform),Ln(E,Pe),J.needsLights=bi(E),J.lightsStateVersion=Me,J.needsLights&&(Ge.ambientLightColor.value=G.state.ambient,Ge.lightProbe.value=G.state.probe,Ge.directionalLights.value=G.state.directional,Ge.directionalLightShadows.value=G.state.directionalShadow,Ge.spotLights.value=G.state.spot,Ge.spotLightShadows.value=G.state.spotShadow,Ge.rectAreaLights.value=G.state.rectArea,Ge.ltc_1.value=G.state.rectAreaLTC1,Ge.ltc_2.value=G.state.rectAreaLTC2,Ge.pointLights.value=G.state.point,Ge.pointLightShadows.value=G.state.pointShadow,Ge.hemisphereLights.value=G.state.hemi,Ge.directionalShadowMap.value=G.state.directionalShadowMap,Ge.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ge.spotShadowMap.value=G.state.spotShadowMap,Ge.spotLightMatrix.value=G.state.spotLightMatrix,Ge.spotLightMap.value=G.state.spotLightMap,Ge.pointShadowMap.value=G.state.pointShadowMap,Ge.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=Ye,J.uniformsList=null,Ye}function wr(E){if(E.uniformsList===null){const V=E.currentProgram.getUniforms();E.uniformsList=mo.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function Ln(E,V){const Z=ke.get(E);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function _s(E,V,Z,J,G){V.isScene!==!0&&(V=rt),D.resetTextureUnits();const pe=V.fog,Me=J.isMeshStandardMaterial?V.environment:null,Pe=j===null?b.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ds,Ce=(J.isMeshStandardMaterial?Y:M).get(J.envMap||Me),qe=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ye=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ge=!!Z.morphAttributes.position,ft=!!Z.morphAttributes.normal,it=!!Z.morphAttributes.color;let Ot=Fi;J.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ot=b.toneMapping);const Pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,dt=Pt!==void 0?Pt.length:0,Ve=ke.get(J),zt=p.state.lights;if(de===!0&&(Le===!0||E!==w)){const Ht=E===w&&J.id===R;ge.setState(J,E,Ht)}let mt=!1;J.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==zt.state.version||Ve.outputColorSpace!==Pe||G.isBatchedMesh&&Ve.batching===!1||!G.isBatchedMesh&&Ve.batching===!0||G.isBatchedMesh&&Ve.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ve.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ve.instancing===!1||!G.isInstancedMesh&&Ve.instancing===!0||G.isSkinnedMesh&&Ve.skinning===!1||!G.isSkinnedMesh&&Ve.skinning===!0||G.isInstancedMesh&&Ve.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ve.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ve.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ve.instancingMorph===!1&&G.morphTexture!==null||Ve.envMap!==Ce||J.fog===!0&&Ve.fog!==pe||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ge.numPlanes||Ve.numIntersection!==ge.numIntersection)||Ve.vertexAlphas!==qe||Ve.vertexTangents!==Ye||Ve.morphTargets!==Ge||Ve.morphNormals!==ft||Ve.morphColors!==it||Ve.toneMapping!==Ot||Ve.morphTargetsCount!==dt)&&(mt=!0):(mt=!0,Ve.__version=J.version);let $t=Ve.currentProgram;mt===!0&&($t=Mi(J,V,G));let Xn=!1,tn=!1,ei=!1;const Tt=$t.getUniforms(),an=Ve.uniforms;if(Be.useProgram($t.program)&&(Xn=!0,tn=!0,ei=!0),J.id!==R&&(R=J.id,tn=!0),Xn||w!==E){Be.buffers.depth.getReversed()?(K.copy(E.projectionMatrix),fM(K),dM(K),Tt.setValue(N,"projectionMatrix",K)):Tt.setValue(N,"projectionMatrix",E.projectionMatrix),Tt.setValue(N,"viewMatrix",E.matrixWorldInverse);const Zt=Tt.map.cameraPosition;Zt!==void 0&&Zt.setValue(N,ze.setFromMatrixPosition(E.matrixWorld)),at.logarithmicDepthBuffer&&Tt.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Tt.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,tn=!0,ei=!0)}if(G.isSkinnedMesh){Tt.setOptional(N,G,"bindMatrix"),Tt.setOptional(N,G,"bindMatrixInverse");const Ht=G.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Tt.setValue(N,"boneTexture",Ht.boneTexture,D))}G.isBatchedMesh&&(Tt.setOptional(N,G,"batchingTexture"),Tt.setValue(N,"batchingTexture",G._matricesTexture,D),Tt.setOptional(N,G,"batchingIdTexture"),Tt.setValue(N,"batchingIdTexture",G._indirectTexture,D),Tt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Tt.setValue(N,"batchingColorTexture",G._colorsTexture,D));const kt=Z.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&Xe.update(G,Z,$t),(tn||Ve.receiveShadow!==G.receiveShadow)&&(Ve.receiveShadow=G.receiveShadow,Tt.setValue(N,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(an.envMap.value=Ce,an.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&V.environment!==null&&(an.envMapIntensity.value=V.environmentIntensity),tn&&(Tt.setValue(N,"toneMappingExposure",b.toneMappingExposure),Ve.needsLights&&Qn(an,ei),pe&&J.fog===!0&&Te.refreshFogUniforms(an,pe),Te.refreshMaterialUniforms(an,J,ne,me,p.state.transmissionRenderTarget[E.id]),mo.upload(N,wr(Ve),an,D)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(mo.upload(N,wr(Ve),an,D),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Tt.setValue(N,"center",G.center),Tt.setValue(N,"modelViewMatrix",G.modelViewMatrix),Tt.setValue(N,"normalMatrix",G.normalMatrix),Tt.setValue(N,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Ht=J.uniformsGroups;for(let Zt=0,ti=Ht.length;Zt<ti;Zt++){const Bn=Ht[Zt];k.update(Bn,$t),k.bind(Bn,$t)}}return $t}function Qn(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function bi(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,V,Z){ke.get(E.texture).__webglTexture=V,ke.get(E.depthTexture).__webglTexture=Z;const J=ke.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Z===void 0,J.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,V){const Z=ke.get(E);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,Z=0){j=E,F=V,B=Z;let J=!0,G=null,pe=!1,Me=!1;if(E){const Ce=ke.get(E);if(Ce.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(Ce.__webglFramebuffer===void 0)D.setupRenderTarget(E);else if(Ce.__hasExternalTextures)D.rebindTextures(E,ke.get(E.texture).__webglTexture,ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ge=E.depthTexture;if(Ce.__boundDepthTexture!==Ge){if(Ge!==null&&ke.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(E)}}const qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Me=!0);const Ye=ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ye[V])?G=Ye[V][Z]:G=Ye[V],pe=!0):E.samples>0&&D.useMultisampledRTT(E)===!1?G=ke.get(E).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[Z]:G=Ye,z.copy(E.viewport),ae.copy(E.scissor),Q=E.scissorTest}else z.copy(Fe).multiplyScalar(ne).floor(),ae.copy($e).multiplyScalar(ne).floor(),Q=_t;if(Be.bindFramebuffer(N.FRAMEBUFFER,G)&&J&&Be.drawBuffers(E,G),Be.viewport(z),Be.scissor(ae),Be.setScissorTest(Q),pe){const Ce=ke.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ce.__webglTexture,Z)}else if(Me){const Ce=ke.get(E.texture),qe=V||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.__webglTexture,Z||0,qe)}R=-1},this.readRenderTargetPixels=function(E,V,Z,J,G,pe,Me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Pe=Pe[Me]),Pe){Be.bindFramebuffer(N.FRAMEBUFFER,Pe);try{const Ce=E.texture,qe=Ce.format,Ye=Ce.type;if(!at.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-J&&Z>=0&&Z<=E.height-G&&N.readPixels(V,Z,J,G,Ze.convert(qe),Ze.convert(Ye),pe)}finally{const Ce=j!==null?ke.get(j).__webglFramebuffer:null;Be.bindFramebuffer(N.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,V,Z,J,G,pe,Me){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Pe=Pe[Me]),Pe){const Ce=E.texture,qe=Ce.format,Ye=Ce.type;if(!at.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=E.width-J&&Z>=0&&Z<=E.height-G){Be.bindFramebuffer(N.FRAMEBUFFER,Pe);const Ge=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ge),N.bufferData(N.PIXEL_PACK_BUFFER,pe.byteLength,N.STREAM_READ),N.readPixels(V,Z,J,G,Ze.convert(qe),Ze.convert(Ye),0);const ft=j!==null?ke.get(j).__webglFramebuffer:null;Be.bindFramebuffer(N.FRAMEBUFFER,ft);const it=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await uM(N,it,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ge),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,pe),N.deleteBuffer(Ge),N.deleteSync(it),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,V=null,Z=0){E.isTexture!==!0&&(es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1]);const J=Math.pow(2,-Z),G=Math.floor(E.image.width*J),pe=Math.floor(E.image.height*J),Me=V!==null?V.x:0,Pe=V!==null?V.y:0;D.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,Z,0,0,Me,Pe,G,pe),Be.unbindTexture()};const gs=N.createFramebuffer(),vs=N.createFramebuffer();this.copyTextureToTexture=function(E,V,Z=null,J=null,G=0,pe=null){E.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,E=arguments[1],V=arguments[2],pe=arguments[3]||0,Z=null),pe===null&&(G!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=G,G=0):pe=0);let Me,Pe,Ce,qe,Ye,Ge,ft,it,Ot;const Pt=E.isCompressedTexture?E.mipmaps[pe]:E.image;if(Z!==null)Me=Z.max.x-Z.min.x,Pe=Z.max.y-Z.min.y,Ce=Z.isBox3?Z.max.z-Z.min.z:1,qe=Z.min.x,Ye=Z.min.y,Ge=Z.isBox3?Z.min.z:0;else{const kt=Math.pow(2,-G);Me=Math.floor(Pt.width*kt),Pe=Math.floor(Pt.height*kt),E.isDataArrayTexture?Ce=Pt.depth:E.isData3DTexture?Ce=Math.floor(Pt.depth*kt):Ce=1,qe=0,Ye=0,Ge=0}J!==null?(ft=J.x,it=J.y,Ot=J.z):(ft=0,it=0,Ot=0);const dt=Ze.convert(V.format),Ve=Ze.convert(V.type);let zt;V.isData3DTexture?(D.setTexture3D(V,0),zt=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(D.setTexture2DArray(V,0),zt=N.TEXTURE_2D_ARRAY):(D.setTexture2D(V,0),zt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);const mt=N.getParameter(N.UNPACK_ROW_LENGTH),$t=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Xn=N.getParameter(N.UNPACK_SKIP_PIXELS),tn=N.getParameter(N.UNPACK_SKIP_ROWS),ei=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Pt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Pt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ye),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ge);const Tt=E.isDataArrayTexture||E.isData3DTexture,an=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){const kt=ke.get(E),Ht=ke.get(V),Zt=ke.get(kt.__renderTarget),ti=ke.get(Ht.__renderTarget);Be.bindFramebuffer(N.READ_FRAMEBUFFER,Zt.__webglFramebuffer),Be.bindFramebuffer(N.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let Bn=0;Bn<Ce;Bn++)Tt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(E).__webglTexture,G,Ge+Bn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(V).__webglTexture,pe,Ot+Bn)),N.blitFramebuffer(qe,Ye,Me,Pe,ft,it,Me,Pe,N.DEPTH_BUFFER_BIT,N.NEAREST);Be.bindFramebuffer(N.READ_FRAMEBUFFER,null),Be.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||ke.has(E)){const kt=ke.get(E),Ht=ke.get(V);Be.bindFramebuffer(N.READ_FRAMEBUFFER,gs),Be.bindFramebuffer(N.DRAW_FRAMEBUFFER,vs);for(let Zt=0;Zt<Ce;Zt++)Tt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,kt.__webglTexture,G,Ge+Zt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,kt.__webglTexture,G),an?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ht.__webglTexture,pe,Ot+Zt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ht.__webglTexture,pe),G!==0?N.blitFramebuffer(qe,Ye,Me,Pe,ft,it,Me,Pe,N.COLOR_BUFFER_BIT,N.NEAREST):an?N.copyTexSubImage3D(zt,pe,ft,it,Ot+Zt,qe,Ye,Me,Pe):N.copyTexSubImage2D(zt,pe,ft,it,qe,Ye,Me,Pe);Be.bindFramebuffer(N.READ_FRAMEBUFFER,null),Be.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else an?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(zt,pe,ft,it,Ot,Me,Pe,Ce,dt,Ve,Pt.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(zt,pe,ft,it,Ot,Me,Pe,Ce,dt,Pt.data):N.texSubImage3D(zt,pe,ft,it,Ot,Me,Pe,Ce,dt,Ve,Pt):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,pe,ft,it,Me,Pe,dt,Ve,Pt.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,pe,ft,it,Pt.width,Pt.height,dt,Pt.data):N.texSubImage2D(N.TEXTURE_2D,pe,ft,it,Me,Pe,dt,Ve,Pt);N.pixelStorei(N.UNPACK_ROW_LENGTH,mt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,$t),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xn),N.pixelStorei(N.UNPACK_SKIP_ROWS,tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ei),pe===0&&V.generateMipmaps&&N.generateMipmap(zt),Be.unbindTexture()},this.copyTextureToTexture3D=function(E,V,Z=null,J=null,G=0){return E.isTexture!==!0&&(es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,J=arguments[1]||null,E=arguments[2],V=arguments[3],G=arguments[4]||0),es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,V,Z,J,G)},this.initRenderTarget=function(E){ke.get(E).__webglFramebuffer===void 0&&D.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?D.setTextureCube(E,0):E.isData3DTexture?D.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?D.setTexture2DArray(E,0):D.setTexture2D(E,0),Be.unbindTexture()},this.resetState=function(){F=0,B=0,j=null,Be.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}var Kn=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Ws={exports:{}},Il={},Dh;function qt(){return Dh||(Dh=1,(function(r){var e=Object.defineProperty,t=Object.defineProperties,n=Object.getOwnPropertyDescriptors,s=Object.getOwnPropertySymbols,o=Object.prototype.hasOwnProperty,l=Object.prototype.propertyIsEnumerable,u=(_,P,O)=>P in _?e(_,P,{enumerable:!0,configurable:!0,writable:!0,value:O}):_[P]=O,f=(_,P)=>{for(var O in P||(P={}))o.call(P,O)&&u(_,O,P[O]);if(s)for(var O of s(P))l.call(P,O)&&u(_,O,P[O]);return _},h=(_,P)=>t(_,n(P)),m=_=>e(_,"__esModule",{value:!0}),g=(_,P)=>{m(_);for(var O in P)e(_,O,{get:P[O],enumerable:!0})};g(r,{Atom:()=>_a,PointerProxy:()=>lc,Ticker:()=>va,getPointerParts:()=>Wi,isPointer:()=>ni,isPrism:()=>Ir,iterateAndCountTicks:()=>ac,iterateOver:()=>cc,pointer:()=>ys,pointerToPrism:()=>Ur,prism:()=>Yi,val:()=>As});var v=Array.isArray,x=v,T=typeof Kn=="object"&&Kn&&Kn.Object===Object&&Kn,C=T,y=typeof self=="object"&&self&&self.Object===Object&&self,p=C||y||Function("return this")(),U=p,I=U.Symbol,b=I,W=Object.prototype,F=W.hasOwnProperty,B=W.toString,j=b?b.toStringTag:void 0;function R(_){var P=F.call(_,j),O=_[j];try{_[j]=void 0;var ee=!0}catch{}var je=B.call(_);return ee&&(P?_[j]=O:delete _[j]),je}var w=R,z=Object.prototype,ae=z.toString;function Q(_){return ae.call(_)}var se=Q,fe="[object Null]",$="[object Undefined]",me=b?b.toStringTag:void 0;function ne(_){return _==null?_===void 0?$:fe:me&&me in Object(_)?w(_):se(_)}var xe=ne;function ye(_){return _!=null&&typeof _=="object"}var Fe=ye,$e="[object Symbol]";function _t(_){return typeof _=="symbol"||Fe(_)&&xe(_)==$e}var re=_t,de=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,Le=/^\w*$/;function K(_,P){if(x(_))return!1;var O=typeof _;return O=="number"||O=="symbol"||O=="boolean"||_==null||re(_)?!0:Le.test(_)||!de.test(_)||P!=null&&_ in Object(P)}var Se=K;function ze(_){var P=typeof _;return _!=null&&(P=="object"||P=="function")}var We=ze,rt="[object AsyncFunction]",lt="[object Function]",Ut="[object GeneratorFunction]",N="[object Proxy]";function sn(_){if(!We(_))return!1;var P=xe(_);return P==lt||P==Ut||P==rt||P==N}var st=sn,at=U["__core-js_shared__"],Be=at,St=(function(){var _=/[^.]+$/.exec(Be&&Be.keys&&Be.keys.IE_PROTO||"");return _?"Symbol(src)_1."+_:""})();function ke(_){return!!St&&St in _}var D=ke,M=Function.prototype,Y=M.toString;function oe(_){if(_!=null){try{return Y.call(_)}catch{}try{return _+""}catch{}}return""}var ue=oe,ce=/[\\^$.*+?()[\]{}|]/g,Ue=/^\[object .+?Constructor\]$/,Te=Function.prototype,Re=Object.prototype,ut=Te.toString,ge=Re.hasOwnProperty,De=RegExp("^"+ut.call(ge).replace(ce,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function Oe(_){if(!We(_)||D(_))return!1;var P=st(_)?De:Ue;return P.test(ue(_))}var Xe=Oe;function Ie(_,P){return _==null?void 0:_[P]}var ot=Ie;function Ze(_,P){var O=ot(_,P);return Xe(O)?O:void 0}var xt=Ze,k=xt(Object,"create"),ve=k;function ie(){this.__data__=ve?ve(null):{},this.size=0}var le=ie;function we(_){var P=this.has(_)&&delete this.__data__[_];return this.size-=P?1:0,P}var Ae=we,Ke="__lodash_hash_undefined__",Ct=Object.prototype,Vt=Ct.hasOwnProperty;function nt(_){var P=this.__data__;if(ve){var O=P[_];return O===Ke?void 0:O}return Vt.call(P,_)?P[_]:void 0}var dn=nt,Sn=Object.prototype,br=Sn.hasOwnProperty;function Tr(_){var P=this.__data__;return ve?P[_]!==void 0:br.call(P,_)}var Fn=Tr,zi="__lodash_hash_undefined__";function Er(_,P){var O=this.__data__;return this.size+=this.has(_)?0:1,O[_]=ve&&P===void 0?zi:P,this}var Ar=Er;function Mn(_){var P=-1,O=_==null?0:_.length;for(this.clear();++P<O;){var ee=_[P];this.set(ee[0],ee[1])}}Mn.prototype.clear=le,Mn.prototype.delete=Ae,Mn.prototype.get=dn,Mn.prototype.has=Fn,Mn.prototype.set=Ar;var ki=Mn;function Mi(){this.__data__=[],this.size=0}var wr=Mi;function Ln(_,P){return _===P||_!==_&&P!==P}var _s=Ln;function Qn(_,P){for(var O=_.length;O--;)if(_s(_[O][0],P))return O;return-1}var bi=Qn,gs=Array.prototype,vs=gs.splice;function E(_){var P=this.__data__,O=bi(P,_);if(O<0)return!1;var ee=P.length-1;return O==ee?P.pop():vs.call(P,O,1),--this.size,!0}var V=E;function Z(_){var P=this.__data__,O=bi(P,_);return O<0?void 0:P[O][1]}var J=Z;function G(_){return bi(this.__data__,_)>-1}var pe=G;function Me(_,P){var O=this.__data__,ee=bi(O,_);return ee<0?(++this.size,O.push([_,P])):O[ee][1]=P,this}var Pe=Me;function Ce(_){var P=-1,O=_==null?0:_.length;for(this.clear();++P<O;){var ee=_[P];this.set(ee[0],ee[1])}}Ce.prototype.clear=wr,Ce.prototype.delete=V,Ce.prototype.get=J,Ce.prototype.has=pe,Ce.prototype.set=Pe;var qe=Ce,Ye=xt(U,"Map"),Ge=Ye;function ft(){this.size=0,this.__data__={hash:new ki,map:new(Ge||qe),string:new ki}}var it=ft;function Ot(_){var P=typeof _;return P=="string"||P=="number"||P=="symbol"||P=="boolean"?_!=="__proto__":_===null}var Pt=Ot;function dt(_,P){var O=_.__data__;return Pt(P)?O[typeof P=="string"?"string":"hash"]:O.map}var Ve=dt;function zt(_){var P=Ve(this,_).delete(_);return this.size-=P?1:0,P}var mt=zt;function $t(_){return Ve(this,_).get(_)}var Xn=$t;function tn(_){return Ve(this,_).has(_)}var ei=tn;function Tt(_,P){var O=Ve(this,_),ee=O.size;return O.set(_,P),this.size+=O.size==ee?0:1,this}var an=Tt;function kt(_){var P=-1,O=_==null?0:_.length;for(this.clear();++P<O;){var ee=_[P];this.set(ee[0],ee[1])}}kt.prototype.clear=it,kt.prototype.delete=mt,kt.prototype.get=Xn,kt.prototype.has=ei,kt.prototype.set=an;var Ht=kt,Zt="Expected a function";function ti(_,P){if(typeof _!="function"||P!=null&&typeof P!="function")throw new TypeError(Zt);var O=function(){var ee=arguments,je=P?P.apply(this,ee):ee[0],gt=O.cache;if(gt.has(je))return gt.get(je);var nn=_.apply(this,ee);return O.cache=gt.set(je,nn)||gt,nn};return O.cache=new(ti.Cache||Ht),O}ti.Cache=Ht;var Bn=ti,Ti=500;function Cr(_){var P=Bn(_,function(ee){return O.size===Ti&&O.clear(),ee}),O=P.cache;return P}var bo=Cr,Vi=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,To=/\\(\\)?/g,Eo=bo(function(_){var P=[];return _.charCodeAt(0)===46&&P.push(""),_.replace(Vi,function(O,ee,je,gt){P.push(je?gt.replace(To,"$1"):ee||O)}),P}),Ao=Eo;function wo(_,P){for(var O=-1,ee=_==null?0:_.length,je=Array(ee);++O<ee;)je[O]=P(_[O],O,_);return je}var Co=wo,Hi=b?b.prototype:void 0,Qs=Hi?Hi.toString:void 0;function ea(_){if(typeof _=="string")return _;if(x(_))return Co(_,ea)+"";if(re(_))return Qs?Qs.call(_):"";var P=_+"";return P=="0"&&1/_==-1/0?"-0":P}var Po=ea;function Ro(_){return _==null?"":Po(_)}var Do=Ro;function Io(_,P){return x(_)?_:Se(_,P)?[_]:Ao(Do(_))}var Lo=Io;function Uo(_){if(typeof _=="string"||re(_))return _;var P=_+"";return P=="0"&&1/_==-1/0?"-0":P}var Ei=Uo;function Pr(_,P){P=Lo(P,_);for(var O=0,ee=P.length;_!=null&&O<ee;)_=_[Ei(P[O++])];return O&&O==ee?_:void 0}var Oo=Pr;function xs(_,P,O){var ee=_==null?void 0:Oo(_,P);return ee===void 0?O:ee}var No=xs;function Fo(_,P){return function(O){return _(P(O))}}var Bo=Fo,zo=Bo(Object.getPrototypeOf,Object),ko=zo,Vo="[object Object]",Ho=Function.prototype,Go=Object.prototype,ta=Ho.toString,Wo=Go.hasOwnProperty,na=ta.call(Object);function ia(_){if(!Fe(_)||xe(_)!=Vo)return!1;var P=ko(_);if(P===null)return!0;var O=Wo.call(P,"constructor")&&P.constructor;return typeof O=="function"&&O instanceof O&&ta.call(O)==na}var ra=ia;function sa(_){var P=_==null?0:_.length;return P?_[P-1]:void 0}var jo=sa,Rr=new WeakMap,aa=new WeakMap,Gi=Symbol("pointerMeta"),Xo={get(_,P){if(P===Gi)return Rr.get(_);let O=aa.get(_);O||(O=new Map,aa.set(_,O));const ee=O.get(P);if(ee!==void 0)return ee;const je=Rr.get(_),gt=Dr({root:je.root,path:[...je.path,P]});return O.set(P,gt),gt}},zn=_=>_[Gi],Wi=_=>{const{root:P,path:O}=zn(_);return{root:P,path:O}};function Dr(_){var P;const O={root:_.root,path:(P=_.path)!=null?P:[]},ee={};return Rr.set(ee,O),new Proxy(ee,Xo)}var ys=Dr,ni=_=>_&&!!zn(_);function oa(_,P,O){return P.length===0?O(_):Ai(_,P,O)}var Ai=(_,P,O)=>{if(P.length===0)return O(_);if(Array.isArray(_)){let[ee,...je]=P;ee=parseInt(String(ee),10),isNaN(ee)&&(ee=0);const gt=_[ee],nn=Ai(gt,je,O);if(gt===nn)return _;const Un=[..._];return Un.splice(ee,1,nn),Un}else if(typeof _=="object"&&_!==null){const[ee,...je]=P,gt=_[ee],nn=Ai(gt,je,O);return gt===nn?_:h(f({},_),{[ee]:nn})}else{const[ee,...je]=P;return{[ee]:Ai(void 0,je,O)}}},jt=class{constructor(){this._head=void 0}peek(){return this._head&&this._head.data}pop(){const _=this._head;if(_)return this._head=_.next,_.data}push(_){const P={next:this._head,data:_};this._head=P}};function Ir(_){return!!(_&&_.isPrism&&_.isPrism===!0)}function Ss(){const _=()=>{},P=new jt,O=_;return{type:"Dataverse_discoveryMechanism",startIgnoringDependencies:()=>{P.push(O)},stopIgnoringDependencies:()=>{P.peek()!==O||P.pop()},reportResolutionStart:wi=>{const Ki=P.peek();Ki&&Ki(wi),P.push(O)},reportResolutionEnd:wi=>{P.pop()},pushCollector:wi=>{P.push(wi)},popCollector:wi=>{if(P.peek()!==wi)throw new Error("Popped collector is not on top of the stack");P.pop()}}}function qo(){const _="__dataverse_discoveryMechanism_sharedStack",P=typeof window<"u"?window:typeof Kn<"u"?Kn:{};if(P){const O=P[_];if(O&&typeof O=="object"&&O.type==="Dataverse_discoveryMechanism")return O;{const ee=Ss();return P[_]=ee,ee}}else return Ss()}var{startIgnoringDependencies:ii,stopIgnoringDependencies:ji,reportResolutionEnd:Yo,reportResolutionStart:Ko,pushCollector:Ms,popCollector:$o}=qo(),ca=()=>{},Zo=class{constructor(_,P){this._fn=_,this._prismInstance=P,this._didMarkDependentsAsStale=!1,this._isFresh=!1,this._cacheOfDendencyValues=new Map,this._dependents=new Set,this._dependencies=new Set,this._possiblyStaleDeps=new Set,this._scope=new la(this),this._lastValue=void 0,this._forciblySetToStale=!1,this._reactToDependencyGoingStale=O=>{this._possiblyStaleDeps.add(O),this._markAsStale()};for(const O of this._dependencies)O._addDependent(this._reactToDependencyGoingStale);ii(),this.getValue(),ji()}get hasDependents(){return this._dependents.size>0}removeDependent(_){this._dependents.delete(_)}addDependent(_){this._dependents.add(_)}destroy(){for(const _ of this._dependencies)_._removeDependent(this._reactToDependencyGoingStale);ua(this._scope)}getValue(){if(!this._isFresh){const _=this._recalculate();this._lastValue=_,this._isFresh=!0,this._didMarkDependentsAsStale=!1,this._forciblySetToStale=!1}return this._lastValue}_recalculate(){let _;if(!this._forciblySetToStale&&this._possiblyStaleDeps.size>0){let ee=!1;ii();for(const je of this._possiblyStaleDeps)if(this._cacheOfDendencyValues.get(je)!==je.getValue()){ee=!0;break}if(ji(),this._possiblyStaleDeps.clear(),!ee)return this._lastValue}const P=new Set;this._cacheOfDendencyValues.clear();const O=ee=>{P.add(ee),this._addDependency(ee)};Ms(O),Jt.push(this._scope);try{_=this._fn()}catch(ee){console.error(ee)}finally{Jt.pop()!==this._scope&&console.warn("The Prism hook stack has slipped. This is a bug.")}$o(O);for(const ee of this._dependencies)P.has(ee)||this._removeDependency(ee);this._dependencies=P,ii();for(const ee of P)this._cacheOfDendencyValues.set(ee,ee.getValue());return ji(),_}forceStale(){this._forciblySetToStale=!0,this._markAsStale()}_markAsStale(){if(!this._didMarkDependentsAsStale){this._didMarkDependentsAsStale=!0,this._isFresh=!1;for(const _ of this._dependents)_(this._prismInstance)}}_addDependency(_){this._dependencies.has(_)||(this._dependencies.add(_),_._addDependent(this._reactToDependencyGoingStale))}_removeDependency(_){this._dependencies.has(_)&&(this._dependencies.delete(_),_._removeDependent(this._reactToDependencyGoingStale))}},bs={},Jo=class{constructor(_){this._fn=_,this.isPrism=!0,this._state={hot:!1,handle:void 0}}get isHot(){return this._state.hot}onChange(_,P,O=!1){const ee=()=>{_.onThisOrNextTick(gt)};let je=bs;const gt=()=>{const Un=this.getValue();Un!==je&&(je=Un,P(Un))};return this._addDependent(ee),O&&(je=this.getValue(),P(je)),()=>{this._removeDependent(ee),_.offThisOrNextTick(gt),_.offNextTick(gt)}}onStale(_){const P=()=>{this._removeDependent(O)},O=()=>_();return this._addDependent(O),P}keepHot(){return this.onStale(()=>{})}_addDependent(_){this._state.hot||this._goHot(),this._state.handle.addDependent(_)}_goHot(){const _=new Zo(this._fn,this);this._state={hot:!0,handle:_}}_removeDependent(_){const P=this._state;if(!P.hot)return;const O=P.handle;O.removeDependent(_),O.hasDependents||(this._state={hot:!1,handle:void 0},O.destroy())}getValue(){Ko(this);const _=this._state;let P;return _.hot?P=_.handle.getValue():P=qi(this._fn),Yo(this),P}},la=class{constructor(_){this._hotHandle=_,this._refs=new Map,this.isPrismScope=!0,this.subs={},this.effects=new Map,this.memos=new Map}ref(_,P){let O=this._refs.get(_);if(O!==void 0)return O;{const ee={current:P};return this._refs.set(_,ee),ee}}effect(_,P,O){let ee=this.effects.get(_);ee===void 0&&(ee={cleanup:ca,deps:void 0},this.effects.set(_,ee)),fa(ee.deps,O)&&(ee.cleanup(),ii(),ee.cleanup=Lr(P,ca).value,ji(),ee.deps=O)}memo(_,P,O){let ee=this.memos.get(_);return ee===void 0&&(ee={cachedValue:null,deps:void 0},this.memos.set(_,ee)),fa(ee.deps,O)&&(ii(),ee.cachedValue=Lr(P,void 0).value,ji(),ee.deps=O),ee.cachedValue}state(_,P){const{value:O,setValue:ee}=this.memo("state/"+_,()=>{const je={current:P};return{value:je,setValue:nn=>{je.current=nn,this._hotHandle.forceStale()}}},[]);return[O.current,ee]}sub(_){return this.subs[_]||(this.subs[_]=new la(this._hotHandle)),this.subs[_]}cleanupEffects(){for(const _ of this.effects.values())Lr(_.cleanup,void 0);this.effects.clear()}source(_,P){return this.effect("$$source/blah",()=>_(()=>{this._hotHandle.forceStale()}),[_]),P()}};function ua(_){for(const P of Object.values(_.subs))ua(P);_.cleanupEffects()}function Lr(_,P){try{return{value:_(),ok:!0}}catch(O){return setTimeout(function(){throw O}),{value:P,ok:!1}}}var Jt=new jt;function Qo(_,P){const O=Jt.peek();if(!O)throw new Error("prism.ref() is called outside of a prism() call.");return O.ref(_,P)}function Ts(_,P,O){const ee=Jt.peek();if(!ee)throw new Error("prism.effect() is called outside of a prism() call.");return ee.effect(_,P,O)}function fa(_,P){if(_===void 0||P===void 0)return!0;const O=_.length;if(O!==P.length)return!0;for(let ee=0;ee<O;ee++)if(_[ee]!==P[ee])return!0;return!1}function da(_,P,O){const ee=Jt.peek();if(!ee)throw new Error("prism.memo() is called outside of a prism() call.");return ee.memo(_,P,O)}function hn(_,P){const O=Jt.peek();if(!O)throw new Error("prism.state() is called outside of a prism() call.");return O.state(_,P)}function ec(){if(!Jt.peek())throw new Error("The parent function is called outside of a prism() call.")}function tc(_,P){const O=Jt.peek();if(!O)throw new Error("prism.scope() is called outside of a prism() call.");const ee=O.sub(_);Jt.push(ee);const je=Lr(P,void 0).value;return Jt.pop(),je}function nc(_,P,O){return da(_,()=>Xt(P),O).getValue()}function ha(){return!!Jt.peek()}function ic(_,P){const O=Jt.peek();if(!O)throw new Error("prism.source() is called outside of a prism() call.");return O.source(_,P)}var Xt=_=>new Jo(_),Xi=class{effect(_,P,O){console.warn("prism.effect() does not run in cold prisms")}memo(_,P,O){return P()}state(_,P){return[P,()=>{}]}ref(_,P){return{current:P}}sub(_){return new Xi}source(_,P){return P()}};function qi(_){const P=new Xi;Jt.push(P);let O;try{O=_()}catch(ee){console.error(ee)}finally{Jt.pop()!==P&&console.warn("The Prism hook stack has slipped. This is a bug.")}return O}Xt.ref=Qo,Xt.effect=Ts,Xt.memo=da,Xt.ensurePrism=ec,Xt.state=hn,Xt.scope=tc,Xt.sub=nc,Xt.inPrism=ha,Xt.source=ic;var Yi=Xt,pa;(function(_){_[_.Dict=0]="Dict",_[_.Array=1]="Array",_[_.Other=2]="Other"})(pa||(pa={}));var bt=_=>Array.isArray(_)?1:ra(_)?0:2,Es=(_,P,O=bt(_))=>O===0&&typeof P=="string"||O===1&&rc(P)?_[P]:void 0,rc=_=>{const P=typeof _=="number"?_:parseInt(_,10);return!isNaN(P)&&P>=0&&P<1/0&&(P|0)===P},ma=class{constructor(_,P){this._parent=_,this._path=P,this.children=new Map,this.identityChangeListeners=new Set}addIdentityChangeListener(_){this.identityChangeListeners.add(_)}removeIdentityChangeListener(_){this.identityChangeListeners.delete(_),this._checkForGC()}removeChild(_){this.children.delete(_),this._checkForGC()}getChild(_){return this.children.get(_)}getOrCreateChild(_){let P=this.children.get(_);return P||(P=P=new ma(this,this._path.concat([_])),this.children.set(_,P)),P}_checkForGC(){this.identityChangeListeners.size>0||this.children.size>0||this._parent&&this._parent.removeChild(jo(this._path))}},_a=class{constructor(_){this.$$isPointerToPrismProvider=!0,this.pointer=ys({root:this,path:[]}),this.prism=this.pointerToPrism(this.pointer),this._onPointerValueChange=(P,O)=>{const{path:ee}=Wi(P),je=this._getOrCreateScopeForPath(ee);return je.identityChangeListeners.add(O),()=>{je.identityChangeListeners.delete(O)}},this._currentState=_,this._rootScope=new ma(void 0,[])}set(_){const P=this._currentState;this._currentState=_,this._checkUpdates(this._rootScope,P,_)}get(){return this._currentState}getByPointer(_){const P=ni(_)?_:_(this.pointer),O=Wi(P).path;return this._getIn(O)}_getIn(_){return _.length===0?this.get():No(this.get(),_)}reduce(_){this.set(_(this.get()))}reduceByPointer(_,P){const O=ni(_)?_:_(this.pointer),ee=Wi(O).path,je=oa(this.get(),ee,P);this.set(je)}setByPointer(_,P){this.reduceByPointer(_,()=>P)}_checkUpdates(_,P,O){if(P===O)return;for(const gt of _.identityChangeListeners)gt(O);if(_.children.size===0)return;const ee=bt(P),je=bt(O);if(!(ee===2&&ee===je))for(const[gt,nn]of _.children){const Un=Es(P,gt,ee),xa=Es(O,gt,je);this._checkUpdates(nn,Un,xa)}}_getOrCreateScopeForPath(_){let P=this._rootScope;for(const O of _)P=P.getOrCreateChild(O);return P}pointerToPrism(_){const{path:P}=Wi(_),O=je=>this._onPointerValueChange(_,je),ee=()=>this._getIn(P);return Yi(()=>Yi.source(O,ee))}},ga=new WeakMap;function sc(_){return typeof _=="object"&&_!==null&&_.$$isPointerToPrismProvider===!0}var Ur=_=>{const P=zn(_);let O=ga.get(P);if(!O){const ee=P.root;if(!sc(ee))throw new Error("Cannot run pointerToPrism() on a pointer whose root is not an PointerToPrismProvider");O=ee.pointerToPrism(_),ga.set(P,O)}return O},As=_=>ni(_)?Ur(_).getValue():Ir(_)?_.getValue():_;function*ac(_){let P;if(ni(_))P=Ur(_);else if(Ir(_))P=_;else throw new Error("Only pointers and prisms are supported");let O=0;const ee=P.onStale(()=>{O++});try{for(;;){const je=O;O=0,yield{value:P.getValue(),ticks:je}}}finally{ee()}}var oc=180,va=class{constructor(_){this._conf=_,this._ticking=!1,this._dormant=!0,this._numberOfDormantTicks=0,this.__ticks=0,this._scheduledForThisOrNextTick=new Set,this._scheduledForNextTick=new Set,this._timeAtCurrentTick=0}get dormant(){return this._dormant}onThisOrNextTick(_){this._scheduledForThisOrNextTick.add(_),this._dormant&&this._goActive()}onNextTick(_){this._scheduledForNextTick.add(_),this._dormant&&this._goActive()}offThisOrNextTick(_){this._scheduledForThisOrNextTick.delete(_)}offNextTick(_){this._scheduledForNextTick.delete(_)}get time(){return this._ticking?this._timeAtCurrentTick:performance.now()}_goActive(){var _,P;this._dormant&&(this._dormant=!1,(P=(_=this._conf)==null?void 0:_.onActive)==null||P.call(_))}_goDormant(){var _,P;this._dormant||(this._dormant=!0,this._numberOfDormantTicks=0,(P=(_=this._conf)==null?void 0:_.onDormant)==null||P.call(_))}tick(_=performance.now()){if(this.__ticks++,!this._dormant&&this._scheduledForNextTick.size===0&&this._scheduledForThisOrNextTick.size===0&&(this._numberOfDormantTicks++,this._numberOfDormantTicks>=oc)){this._goDormant();return}this._ticking=!0,this._timeAtCurrentTick=_;for(const P of this._scheduledForNextTick)this._scheduledForThisOrNextTick.add(P);this._scheduledForNextTick.clear(),this._tick(0),this._ticking=!1}_tick(_){const P=this.time;if(_>10&&console.warn("_tick() recursing for 10 times"),_>100)throw new Error("Maximum recursion limit for _tick()");const O=this._scheduledForThisOrNextTick;this._scheduledForThisOrNextTick=new Set;for(const ee of O)ee(P);if(this._scheduledForThisOrNextTick.size>0)return this._tick(_+1)}};function*cc(_){let P;if(ni(_))P=Ur(_);else if(Ir(_))P=_;else throw new Error("Only pointers and prisms are supported");const O=new va,ee=P.onChange(O,je=>{});try{for(;;)O.tick(),yield P.getValue()}finally{ee()}}var lc=class{constructor(_){this.$$isPointerToPrismProvider=!0,this._currentPointerBox=new _a(_),this.pointer=ys({root:this,path:[]})}setPointer(_){this._currentPointerBox.set(_)}pointerToPrism(_){const{path:P}=zn(_);return Yi(()=>{const O=this._currentPointerBox.prism.getValue(),ee=P.reduce((je,gt)=>je[gt],O);return As(ee)})}}})(Il)),Il}Ws.exports;var Ih;function Dw(){return Ih||(Ih=1,(function(r,e){var t=Object.create,n=Object.defineProperty,s=Object.defineProperties,o=Object.getOwnPropertyDescriptor,l=Object.getOwnPropertyDescriptors,u=Object.getOwnPropertyNames,f=Object.getOwnPropertySymbols,h=Object.getPrototypeOf,m=Object.prototype.hasOwnProperty,g=Object.prototype.propertyIsEnumerable,v=(i,a,c)=>a in i?n(i,a,{enumerable:!0,configurable:!0,writable:!0,value:c}):i[a]=c,x=(i,a)=>{for(var c in a||(a={}))m.call(a,c)&&v(i,c,a[c]);if(f)for(var c of f(a))g.call(a,c)&&v(i,c,a[c]);return i},T=(i,a)=>s(i,l(a)),C=(i,a)=>function(){return a||(0,i[u(i)[0]])((a={exports:{}}).exports,a),a.exports},y=(i,a)=>{for(var c in a)n(i,c,{get:a[c],enumerable:!0})},p=(i,a,c,d)=>{if(a&&typeof a=="object"||typeof a=="function")for(let S of u(a))!m.call(i,S)&&S!==c&&n(i,S,{get:()=>a[S],enumerable:!(d=o(a,S))||d.enumerable});return i},U=(i,a,c)=>(c=i!=null?t(h(i)):{},p(!i||!i.__esModule?n(c,"default",{value:i,enumerable:!0}):c,i)),I=i=>p(n({},"__esModule",{value:!0}),i),b=(i,a,c)=>(v(i,typeof a!="symbol"?a+"":a,c),c),W=C({"../node_modules/timing-function/lib/UnitBezier.js"(i,a){a.exports=(function(){function c(d,S,A,L){this.set(d,S,A,L)}return c.prototype.set=function(d,S,A,L){this._cx=3*d,this._bx=3*(A-d)-this._cx,this._ax=1-this._cx-this._bx,this._cy=3*S,this._by=3*(L-S)-this._cy,this._ay=1-this._cy-this._by},c.epsilon=1e-6,c.prototype._sampleCurveX=function(d){return((this._ax*d+this._bx)*d+this._cx)*d},c.prototype._sampleCurveY=function(d){return((this._ay*d+this._by)*d+this._cy)*d},c.prototype._sampleCurveDerivativeX=function(d){return(3*this._ax*d+2*this._bx)*d+this._cx},c.prototype._solveCurveX=function(d,S){var A,L,H,q,te,he;for(H=void 0,q=void 0,te=void 0,he=void 0,A=void 0,L=void 0,te=d,L=0;L<8;){if(he=this._sampleCurveX(te)-d,Math.abs(he)<S)return te;if(A=this._sampleCurveDerivativeX(te),Math.abs(A)<S)break;te=te-he/A,L++}if(H=0,q=1,te=d,te<H)return H;if(te>q)return q;for(;H<q;){if(he=this._sampleCurveX(te),Math.abs(he-d)<S)return te;d>he?H=te:q=te,te=(q-H)*.5+H}return te},c.prototype.solve=function(d,S){return this._sampleCurveY(this._solveCurveX(d,S))},c.prototype.solveSimple=function(d){return this._sampleCurveY(this._solveCurveX(d,1e-6))},c})()}}),F=C({"../node_modules/levenshtein-edit-distance/index.js"(i,a){var c,d;c=[],d=[];function S(A,L,H){var q,te,he,_e,be,He,Ne,Qe;if(A===L)return 0;if(q=A.length,te=L.length,q===0)return te;if(te===0)return q;for(H&&(A=A.toLowerCase(),L=L.toLowerCase()),Ne=0;Ne<q;)d[Ne]=A.charCodeAt(Ne),c[Ne]=++Ne;for(Qe=0;Qe<te;)for(he=L.charCodeAt(Qe),_e=be=Qe++,Ne=-1;++Ne<q;)He=he===d[Ne]?be:be+1,be=c[Ne],c[Ne]=_e=be>_e?He>_e?_e+1:He:He>be?be+1:He;return _e}a.exports=S}}),B=C({"../node_modules/propose/propose.js"(i,a){var c=F();function d(){var S,A,L,H,q,te=0,he=arguments[0],_e=arguments[1],be=_e.length,He=arguments[2];He&&(H=He.threshold,q=He.ignoreCase),H===void 0&&(H=0);for(var Ne=0;Ne<be;++Ne)q?A=c(he,_e[Ne],!0):A=c(he,_e[Ne]),A>he.length?S=1-A/_e[Ne].length:S=1-A/he.length,S>te&&(te=S,L=_e[Ne]);return te>=H?L:null}a.exports=d}}),j=C({"../node_modules/fast-deep-equal/index.js"(i,a){a.exports=function c(d,S){if(d===S)return!0;if(d&&S&&typeof d=="object"&&typeof S=="object"){if(d.constructor!==S.constructor)return!1;var A,L,H;if(Array.isArray(d)){if(A=d.length,A!=S.length)return!1;for(L=A;L--!==0;)if(!c(d[L],S[L]))return!1;return!0}if(d.constructor===RegExp)return d.source===S.source&&d.flags===S.flags;if(d.valueOf!==Object.prototype.valueOf)return d.valueOf()===S.valueOf();if(d.toString!==Object.prototype.toString)return d.toString()===S.toString();if(H=Object.keys(d),A=H.length,A!==Object.keys(S).length)return!1;for(L=A;L--!==0;)if(!Object.prototype.hasOwnProperty.call(S,H[L]))return!1;for(L=A;L--!==0;){var q=H[L];if(!c(d[q],S[q]))return!1}return!0}return d!==d&&S!==S}}}),R={};y(R,{createRafDriver:()=>Dc,getProject:()=>Ad,notify:()=>Fr,onChange:()=>Qc,types:()=>Ic,val:()=>wd}),r.exports=I(R);var w={};y(w,{createRafDriver:()=>Dc,getProject:()=>Ad,notify:()=>Fr,onChange:()=>Qc,types:()=>Ic,val:()=>wd});var z=qt(),ae=class{constructor(){b(this,"atom",new z.Atom({projects:{}}))}add(i,a){this.atom.setByPointer(c=>c.projects[i],a)}get(i){return this.atom.get().projects[i]}has(i){return!!this.get(i)}},Q=new ae,se=Q,fe=new WeakMap;function $(i){return fe.get(i)}function me(i,a){fe.set(i,a)}var ne=[],xe=Array.isArray,ye=xe,Fe=typeof Kn=="object"&&Kn&&Kn.Object===Object&&Kn,$e=Fe,_t=typeof self=="object"&&self&&self.Object===Object&&self,re=$e||_t||Function("return this")(),de=re,Le=de.Symbol,K=Le,Se=Object.prototype,ze=Se.hasOwnProperty,We=Se.toString,rt=K?K.toStringTag:void 0;function lt(i){var a=ze.call(i,rt),c=i[rt];try{i[rt]=void 0;var d=!0}catch{}var S=We.call(i);return d&&(a?i[rt]=c:delete i[rt]),S}var Ut=lt,N=Object.prototype,sn=N.toString;function st(i){return sn.call(i)}var at=st,Be="[object Null]",St="[object Undefined]",ke=K?K.toStringTag:void 0;function D(i){return i==null?i===void 0?St:Be:ke&&ke in Object(i)?Ut(i):at(i)}var M=D;function Y(i){return i!=null&&typeof i=="object"}var oe=Y,ue="[object Symbol]";function ce(i){return typeof i=="symbol"||oe(i)&&M(i)==ue}var Ue=ce,Te=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,Re=/^\w*$/;function ut(i,a){if(ye(i))return!1;var c=typeof i;return c=="number"||c=="symbol"||c=="boolean"||i==null||Ue(i)?!0:Re.test(i)||!Te.test(i)||a!=null&&i in Object(a)}var ge=ut;function De(i){var a=typeof i;return i!=null&&(a=="object"||a=="function")}var Oe=De,Xe="[object AsyncFunction]",Ie="[object Function]",ot="[object GeneratorFunction]",Ze="[object Proxy]";function xt(i){if(!Oe(i))return!1;var a=M(i);return a==Ie||a==ot||a==Xe||a==Ze}var k=xt,ve=de["__core-js_shared__"],ie=ve,le=(function(){var i=/[^.]+$/.exec(ie&&ie.keys&&ie.keys.IE_PROTO||"");return i?"Symbol(src)_1."+i:""})();function we(i){return!!le&&le in i}var Ae=we,Ke=Function.prototype,Ct=Ke.toString;function Vt(i){if(i!=null){try{return Ct.call(i)}catch{}try{return i+""}catch{}}return""}var nt=Vt,dn=/[\\^$.*+?()[\]{}|]/g,Sn=/^\[object .+?Constructor\]$/,br=Function.prototype,Tr=Object.prototype,Fn=br.toString,zi=Tr.hasOwnProperty,Er=RegExp("^"+Fn.call(zi).replace(dn,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");function Ar(i){if(!Oe(i)||Ae(i))return!1;var a=k(i)?Er:Sn;return a.test(nt(i))}var Mn=Ar;function ki(i,a){return i==null?void 0:i[a]}var Mi=ki;function wr(i,a){var c=Mi(i,a);return Mn(c)?c:void 0}var Ln=wr,_s=Ln(Object,"create"),Qn=_s;function bi(){this.__data__=Qn?Qn(null):{},this.size=0}var gs=bi;function vs(i){var a=this.has(i)&&delete this.__data__[i];return this.size-=a?1:0,a}var E=vs,V="__lodash_hash_undefined__",Z=Object.prototype,J=Z.hasOwnProperty;function G(i){var a=this.__data__;if(Qn){var c=a[i];return c===V?void 0:c}return J.call(a,i)?a[i]:void 0}var pe=G,Me=Object.prototype,Pe=Me.hasOwnProperty;function Ce(i){var a=this.__data__;return Qn?a[i]!==void 0:Pe.call(a,i)}var qe=Ce,Ye="__lodash_hash_undefined__";function Ge(i,a){var c=this.__data__;return this.size+=this.has(i)?0:1,c[i]=Qn&&a===void 0?Ye:a,this}var ft=Ge;function it(i){var a=-1,c=i==null?0:i.length;for(this.clear();++a<c;){var d=i[a];this.set(d[0],d[1])}}it.prototype.clear=gs,it.prototype.delete=E,it.prototype.get=pe,it.prototype.has=qe,it.prototype.set=ft;var Ot=it;function Pt(){this.__data__=[],this.size=0}var dt=Pt;function Ve(i,a){return i===a||i!==i&&a!==a}var zt=Ve;function mt(i,a){for(var c=i.length;c--;)if(zt(i[c][0],a))return c;return-1}var $t=mt,Xn=Array.prototype,tn=Xn.splice;function ei(i){var a=this.__data__,c=$t(a,i);if(c<0)return!1;var d=a.length-1;return c==d?a.pop():tn.call(a,c,1),--this.size,!0}var Tt=ei;function an(i){var a=this.__data__,c=$t(a,i);return c<0?void 0:a[c][1]}var kt=an;function Ht(i){return $t(this.__data__,i)>-1}var Zt=Ht;function ti(i,a){var c=this.__data__,d=$t(c,i);return d<0?(++this.size,c.push([i,a])):c[d][1]=a,this}var Bn=ti;function Ti(i){var a=-1,c=i==null?0:i.length;for(this.clear();++a<c;){var d=i[a];this.set(d[0],d[1])}}Ti.prototype.clear=dt,Ti.prototype.delete=Tt,Ti.prototype.get=kt,Ti.prototype.has=Zt,Ti.prototype.set=Bn;var Cr=Ti,bo=Ln(de,"Map"),Vi=bo;function To(){this.size=0,this.__data__={hash:new Ot,map:new(Vi||Cr),string:new Ot}}var Eo=To;function Ao(i){var a=typeof i;return a=="string"||a=="number"||a=="symbol"||a=="boolean"?i!=="__proto__":i===null}var wo=Ao;function Co(i,a){var c=i.__data__;return wo(a)?c[typeof a=="string"?"string":"hash"]:c.map}var Hi=Co;function Qs(i){var a=Hi(this,i).delete(i);return this.size-=a?1:0,a}var ea=Qs;function Po(i){return Hi(this,i).get(i)}var Ro=Po;function Do(i){return Hi(this,i).has(i)}var Io=Do;function Lo(i,a){var c=Hi(this,i),d=c.size;return c.set(i,a),this.size+=c.size==d?0:1,this}var Uo=Lo;function Ei(i){var a=-1,c=i==null?0:i.length;for(this.clear();++a<c;){var d=i[a];this.set(d[0],d[1])}}Ei.prototype.clear=Eo,Ei.prototype.delete=ea,Ei.prototype.get=Ro,Ei.prototype.has=Io,Ei.prototype.set=Uo;var Pr=Ei,Oo="Expected a function";function xs(i,a){if(typeof i!="function"||a!=null&&typeof a!="function")throw new TypeError(Oo);var c=function(){var d=arguments,S=a?a.apply(this,d):d[0],A=c.cache;if(A.has(S))return A.get(S);var L=i.apply(this,d);return c.cache=A.set(S,L)||A,L};return c.cache=new(xs.Cache||Pr),c}xs.Cache=Pr;var No=xs,Fo=500;function Bo(i){var a=No(i,function(d){return c.size===Fo&&c.clear(),d}),c=a.cache;return a}var zo=Bo,ko=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,Vo=/\\(\\)?/g,Ho=zo(function(i){var a=[];return i.charCodeAt(0)===46&&a.push(""),i.replace(ko,function(c,d,S,A){a.push(S?A.replace(Vo,"$1"):d||c)}),a}),Go=Ho;function ta(i,a){for(var c=-1,d=i==null?0:i.length,S=Array(d);++c<d;)S[c]=a(i[c],c,i);return S}var Wo=ta,na=K?K.prototype:void 0,ia=na?na.toString:void 0;function ra(i){if(typeof i=="string")return i;if(ye(i))return Wo(i,ra)+"";if(Ue(i))return ia?ia.call(i):"";var a=i+"";return a=="0"&&1/i==-1/0?"-0":a}var sa=ra;function jo(i){return i==null?"":sa(i)}var Rr=jo;function aa(i,a){return ye(i)?i:ge(i,a)?[i]:Go(Rr(i))}var Gi=aa;function Xo(i){if(typeof i=="string"||Ue(i))return i;var a=i+"";return a=="0"&&1/i==-1/0?"-0":a}var zn=Xo;function Wi(i,a){a=Gi(a,i);for(var c=0,d=a.length;i!=null&&c<d;)i=i[zn(a[c++])];return c&&c==d?i:void 0}var Dr=Wi;function ys(i,a,c){var d=i==null?void 0:Dr(i,a);return d===void 0?c:d}var ni=ys;function oa(i,a){return a.length===0?i:ni(i,a)}var Ai=class{constructor(){b(this,"_values",{})}get(i,a){if(this.has(i))return this._values[i];{const c=a();return this._values[i]=c,c}}has(i){return this._values.hasOwnProperty(i)}},jt=qt(),Ir=(function(){try{var i=Ln(Object,"defineProperty");return i({},"",{}),i}catch{}})(),Ss=Ir;function qo(i,a,c){a=="__proto__"&&Ss?Ss(i,a,{configurable:!0,enumerable:!0,value:c,writable:!0}):i[a]=c}var ii=qo,ji=Object.prototype,Yo=ji.hasOwnProperty;function Ko(i,a,c){var d=i[a];(!(Yo.call(i,a)&&zt(d,c))||c===void 0&&!(a in i))&&ii(i,a,c)}var Ms=Ko,$o=9007199254740991,ca=/^(?:0|[1-9]\d*)$/;function Zo(i,a){var c=typeof i;return a=a??$o,!!a&&(c=="number"||c!="symbol"&&ca.test(i))&&i>-1&&i%1==0&&i<a}var bs=Zo;function Jo(i,a,c,d){if(!Oe(i))return i;a=Gi(a,i);for(var S=-1,A=a.length,L=A-1,H=i;H!=null&&++S<A;){var q=zn(a[S]),te=c;if(q==="__proto__"||q==="constructor"||q==="prototype")return i;if(S!=L){var he=H[q];te=d?d(he,q,H):void 0,te===void 0&&(te=Oe(he)?he:bs(a[S+1])?[]:{})}Ms(H,q,te),H=H[q]}return i}var la=Jo;function ua(i,a,c){return i==null?i:la(i,a,c)}var Lr=ua,Jt=new WeakMap;function Qo(i){return Ts(i)}function Ts(i){if(Jt.has(i))return Jt.get(i);const a=i.type==="compound"?da(i):i.type==="enum"?fa(i):i.default;return Jt.set(i,a),a}function fa(i){const a={$case:i.defaultCase};for(const[c,d]of Object.entries(i.cases))a[c]=Ts(d);return a}function da(i){const a={};for(const[c,d]of Object.entries(i.props))a[c]=Ts(d);return a}var hn=qt(),ec=U(W());function tc(i,a,c){return(0,hn.prism)(()=>{const d=(0,hn.val)(a);return hn.prism.memo("driver",()=>d?d.type==="BasicKeyframedTrack"?nc(i,d,c):(i.logger.error("Track type not yet supported."),(0,hn.prism)(()=>{})):(0,hn.prism)(()=>{}),[d]).getValue()})}function nc(i,a,c){return(0,hn.prism)(()=>{let d=hn.prism.ref("state",{started:!1}),S=d.current;const A=c.getValue();return(!S.started||A<S.validFrom||S.validTo<=A)&&(d.current=S=ic(i,c,a)),S.der.getValue()})}var ha=(0,hn.prism)(()=>{});function ic(i,a,c){const d=a.getValue();if(c.keyframes.length===0)return{started:!0,validFrom:-1/0,validTo:1/0,der:ha};let S=0;for(;;){const A=c.keyframes[S];if(!A)return Xt.error;const L=S===c.keyframes.length-1;if(d<A.position)return S===0?Xt.beforeFirstKeyframe(A):Xt.error;if(A.position===d)return L?Xt.lastKeyframe(A):Xt.between(A,c.keyframes[S+1],a);if(S===c.keyframes.length-1)return Xt.lastKeyframe(A);{const H=S+1;if(c.keyframes[H].position<=d){S=H;continue}else return Xt.between(A,c.keyframes[S+1],a)}}}var Xt={beforeFirstKeyframe(i){return{started:!0,validFrom:-1/0,validTo:i.position,der:(0,hn.prism)(()=>({left:i.value,progression:0}))}},lastKeyframe(i){return{started:!0,validFrom:i.position,validTo:1/0,der:(0,hn.prism)(()=>({left:i.value,progression:0}))}},between(i,a,c){if(!i.connectedRight)return{started:!0,validFrom:i.position,validTo:a.position,der:(0,hn.prism)(()=>({left:i.value,progression:0}))};const d=A=>(A-i.position)/(a.position-i.position);if(!i.type||i.type==="bezier"){const A=new ec.default(i.handles[2],i.handles[3],a.handles[0],a.handles[1]),L=(0,hn.prism)(()=>{const H=d(c.getValue()),q=A.solveSimple(H);return{left:i.value,right:a.value,progression:q}});return{started:!0,validFrom:i.position,validTo:a.position,der:L}}const S=(0,hn.prism)(()=>{const A=d(c.getValue()),L=Math.floor(A);return{left:i.value,right:a.value,progression:L}});return{started:!0,validFrom:i.position,validTo:a.position,der:S}},error:{started:!0,validFrom:-1/0,validTo:1/0,der:ha}};function Xi(i,a,c){const S=c.get(i);if(S&&S.override===a)return S.merged;const A=x({},i);for(const L of Object.keys(a)){const H=a[L],q=i[L];A[L]=typeof H=="object"&&typeof q=="object"?Xi(q,H,c):H===void 0?q:H}return c.set(i,{override:a,merged:A}),A}function qi(i,a){let c=i;for(const d of a)c=c[d];return c}var Yi=qt(),pa=(i,a)=>{const c=Yi.prism.memo(i,()=>new Yi.Atom(a),[]);return c.set(a),c},bt=qt(),Es=qt(),rc=/\s/;function ma(i){for(var a=i.length;a--&&rc.test(i.charAt(a)););return a}var _a=ma,ga=/^\s+/;function sc(i){return i&&i.slice(0,_a(i)+1).replace(ga,"")}var Ur=sc,As=NaN,ac=/^[-+]0x[0-9a-f]+$/i,oc=/^0b[01]+$/i,va=/^0o[0-7]+$/i,cc=parseInt;function lc(i){if(typeof i=="number")return i;if(Ue(i))return As;if(Oe(i)){var a=typeof i.valueOf=="function"?i.valueOf():i;i=Oe(a)?a+"":a}if(typeof i!="string")return i===0?i:+i;i=Ur(i);var c=oc.test(i);return c||va.test(i)?cc(i.slice(2),c?2:8):ac.test(i)?As:+i}var _=lc,P=1/0,O=17976931348623157e292;function ee(i){if(!i)return i===0?i:0;if(i=_(i),i===P||i===-P){var a=i<0?-1:1;return a*O}return i===i?i:0}var je=ee;function gt(i){var a=je(i),c=a%1;return a===a?c?a-c:a:0}var nn=gt;function Un(i){return i}var xa=Un,wi=Ln(de,"WeakMap"),Ki=wi,Nu=Object.create,_p=(function(){function i(){}return function(a){if(!Oe(a))return{};if(Nu)return Nu(a);i.prototype=a;var c=new i;return i.prototype=void 0,c}})(),gp=_p;function vp(i,a){var c=-1,d=i.length;for(a||(a=Array(d));++c<d;)a[c]=i[c];return a}var xp=vp;function yp(i,a){for(var c=-1,d=i==null?0:i.length;++c<d&&a(i[c],c,i)!==!1;);return i}var Sp=yp;function Mp(i,a,c,d){var S=!c;c||(c={});for(var A=-1,L=a.length;++A<L;){var H=a[A],q=d?d(c[H],i[H],H,c,i):void 0;q===void 0&&(q=i[H]),S?ii(c,H,q):Ms(c,H,q)}return c}var ya=Mp,bp=9007199254740991;function Tp(i){return typeof i=="number"&&i>-1&&i%1==0&&i<=bp}var uc=Tp;function Ep(i){return i!=null&&uc(i.length)&&!k(i)}var Fu=Ep,Ap=Object.prototype;function wp(i){var a=i&&i.constructor,c=typeof a=="function"&&a.prototype||Ap;return i===c}var fc=wp;function Cp(i,a){for(var c=-1,d=Array(i);++c<i;)d[c]=a(c);return d}var Pp=Cp,Rp="[object Arguments]";function Dp(i){return oe(i)&&M(i)==Rp}var Bu=Dp,zu=Object.prototype,Ip=zu.hasOwnProperty,Lp=zu.propertyIsEnumerable,Up=Bu((function(){return arguments})())?Bu:function(i){return oe(i)&&Ip.call(i,"callee")&&!Lp.call(i,"callee")},ku=Up;function Op(){return!1}var Np=Op,Vu=e&&!e.nodeType&&e,Hu=Vu&&!0&&r&&!r.nodeType&&r,Fp=Hu&&Hu.exports===Vu,Gu=Fp?de.Buffer:void 0,Bp=Gu?Gu.isBuffer:void 0,zp=Bp||Np,Sa=zp,kp="[object Arguments]",Vp="[object Array]",Hp="[object Boolean]",Gp="[object Date]",Wp="[object Error]",jp="[object Function]",Xp="[object Map]",qp="[object Number]",Yp="[object Object]",Kp="[object RegExp]",$p="[object Set]",Zp="[object String]",Jp="[object WeakMap]",Qp="[object ArrayBuffer]",em="[object DataView]",tm="[object Float32Array]",nm="[object Float64Array]",im="[object Int8Array]",rm="[object Int16Array]",sm="[object Int32Array]",am="[object Uint8Array]",om="[object Uint8ClampedArray]",cm="[object Uint16Array]",lm="[object Uint32Array]",Nt={};Nt[tm]=Nt[nm]=Nt[im]=Nt[rm]=Nt[sm]=Nt[am]=Nt[om]=Nt[cm]=Nt[lm]=!0,Nt[kp]=Nt[Vp]=Nt[Qp]=Nt[Hp]=Nt[em]=Nt[Gp]=Nt[Wp]=Nt[jp]=Nt[Xp]=Nt[qp]=Nt[Yp]=Nt[Kp]=Nt[$p]=Nt[Zp]=Nt[Jp]=!1;function um(i){return oe(i)&&uc(i.length)&&!!Nt[M(i)]}var fm=um;function dm(i){return function(a){return i(a)}}var dc=dm,Wu=e&&!e.nodeType&&e,ws=Wu&&!0&&r&&!r.nodeType&&r,hm=ws&&ws.exports===Wu,hc=hm&&$e.process,pm=(function(){try{var i=ws&&ws.require&&ws.require("util").types;return i||hc&&hc.binding&&hc.binding("util")}catch{}})(),Or=pm,ju=Or&&Or.isTypedArray,mm=ju?dc(ju):fm,Xu=mm,_m=Object.prototype,gm=_m.hasOwnProperty;function vm(i,a){var c=ye(i),d=!c&&ku(i),S=!c&&!d&&Sa(i),A=!c&&!d&&!S&&Xu(i),L=c||d||S||A,H=L?Pp(i.length,String):[],q=H.length;for(var te in i)(a||gm.call(i,te))&&!(L&&(te=="length"||S&&(te=="offset"||te=="parent")||A&&(te=="buffer"||te=="byteLength"||te=="byteOffset")||bs(te,q)))&&H.push(te);return H}var qu=vm;function xm(i,a){return function(c){return i(a(c))}}var Yu=xm,ym=Yu(Object.keys,Object),Sm=ym,Mm=Object.prototype,bm=Mm.hasOwnProperty;function Tm(i){if(!fc(i))return Sm(i);var a=[];for(var c in Object(i))bm.call(i,c)&&c!="constructor"&&a.push(c);return a}var Em=Tm;function Am(i){return Fu(i)?qu(i):Em(i)}var Cs=Am;function wm(i){var a=[];if(i!=null)for(var c in Object(i))a.push(c);return a}var Cm=wm,Pm=Object.prototype,Rm=Pm.hasOwnProperty;function Dm(i){if(!Oe(i))return Cm(i);var a=fc(i),c=[];for(var d in i)d=="constructor"&&(a||!Rm.call(i,d))||c.push(d);return c}var Im=Dm;function Lm(i){return Fu(i)?qu(i,!0):Im(i)}var pc=Lm;function Um(i,a){for(var c=-1,d=a.length,S=i.length;++c<d;)i[S+c]=a[c];return i}var Ku=Um,Om=Yu(Object.getPrototypeOf,Object),mc=Om,Nm="[object Object]",Fm=Function.prototype,Bm=Object.prototype,$u=Fm.toString,zm=Bm.hasOwnProperty,km=$u.call(Object);function Vm(i){if(!oe(i)||M(i)!=Nm)return!1;var a=mc(i);if(a===null)return!0;var c=zm.call(a,"constructor")&&a.constructor;return typeof c=="function"&&c instanceof c&&$u.call(c)==km}var Hm=Vm;function Gm(i,a,c){var d=-1,S=i.length;a<0&&(a=-a>S?0:S+a),c=c>S?S:c,c<0&&(c+=S),S=a>c?0:c-a>>>0,a>>>=0;for(var A=Array(S);++d<S;)A[d]=i[d+a];return A}var Zu=Gm;function Wm(i,a,c){var d=i.length;return c=c===void 0?d:c,!a&&c>=d?i:Zu(i,a,c)}var jm=Wm,Xm="\\ud800-\\udfff",qm="\\u0300-\\u036f",Ym="\\ufe20-\\ufe2f",Km="\\u20d0-\\u20ff",$m=qm+Ym+Km,Zm="\\ufe0e\\ufe0f",Jm="\\u200d",Qm=RegExp("["+Jm+Xm+$m+Zm+"]");function e_(i){return Qm.test(i)}var _c=e_;function t_(i){return i.split("")}var n_=t_,Ju="\\ud800-\\udfff",i_="\\u0300-\\u036f",r_="\\ufe20-\\ufe2f",s_="\\u20d0-\\u20ff",a_=i_+r_+s_,o_="\\ufe0e\\ufe0f",c_="["+Ju+"]",gc="["+a_+"]",vc="\\ud83c[\\udffb-\\udfff]",l_="(?:"+gc+"|"+vc+")",Qu="[^"+Ju+"]",ef="(?:\\ud83c[\\udde6-\\uddff]){2}",tf="[\\ud800-\\udbff][\\udc00-\\udfff]",u_="\\u200d",nf=l_+"?",rf="["+o_+"]?",f_="(?:"+u_+"(?:"+[Qu,ef,tf].join("|")+")"+rf+nf+")*",d_=rf+nf+f_,h_="(?:"+[Qu+gc+"?",gc,ef,tf,c_].join("|")+")",p_=RegExp(vc+"(?="+vc+")|"+h_+d_,"g");function m_(i){return i.match(p_)||[]}var __=m_;function g_(i){return _c(i)?__(i):n_(i)}var v_=g_;function x_(i,a,c){return i===i&&(c!==void 0&&(i=i<=c?i:c),a!==void 0&&(i=i>=a?i:a)),i}var y_=x_;function S_(i,a,c){return c===void 0&&(c=a,a=void 0),c!==void 0&&(c=_(c),c=c===c?c:0),a!==void 0&&(a=_(a),a=a===a?a:0),y_(_(i),a,c)}var sf=S_;function M_(){this.__data__=new Cr,this.size=0}var b_=M_;function T_(i){var a=this.__data__,c=a.delete(i);return this.size=a.size,c}var E_=T_;function A_(i){return this.__data__.get(i)}var w_=A_;function C_(i){return this.__data__.has(i)}var P_=C_,R_=200;function D_(i,a){var c=this.__data__;if(c instanceof Cr){var d=c.__data__;if(!Vi||d.length<R_-1)return d.push([i,a]),this.size=++c.size,this;c=this.__data__=new Pr(d)}return c.set(i,a),this.size=c.size,this}var I_=D_;function Nr(i){var a=this.__data__=new Cr(i);this.size=a.size}Nr.prototype.clear=b_,Nr.prototype.delete=E_,Nr.prototype.get=w_,Nr.prototype.has=P_,Nr.prototype.set=I_;var Ps=Nr;function L_(i,a){return i&&ya(a,Cs(a),i)}var U_=L_;function O_(i,a){return i&&ya(a,pc(a),i)}var N_=O_,af=e&&!e.nodeType&&e,of=af&&!0&&r&&!r.nodeType&&r,F_=of&&of.exports===af,cf=F_?de.Buffer:void 0,lf=cf?cf.allocUnsafe:void 0;function B_(i,a){if(a)return i.slice();var c=i.length,d=lf?lf(c):new i.constructor(c);return i.copy(d),d}var z_=B_;function k_(i,a){for(var c=-1,d=i==null?0:i.length,S=0,A=[];++c<d;){var L=i[c];a(L,c,i)&&(A[S++]=L)}return A}var V_=k_;function H_(){return[]}var uf=H_,G_=Object.prototype,W_=G_.propertyIsEnumerable,ff=Object.getOwnPropertySymbols,j_=ff?function(i){return i==null?[]:(i=Object(i),V_(ff(i),function(a){return W_.call(i,a)}))}:uf,xc=j_;function X_(i,a){return ya(i,xc(i),a)}var q_=X_,Y_=Object.getOwnPropertySymbols,K_=Y_?function(i){for(var a=[];i;)Ku(a,xc(i)),i=mc(i);return a}:uf,df=K_;function $_(i,a){return ya(i,df(i),a)}var Z_=$_;function J_(i,a,c){var d=a(i);return ye(i)?d:Ku(d,c(i))}var hf=J_;function Q_(i){return hf(i,Cs,xc)}var yc=Q_;function eg(i){return hf(i,pc,df)}var tg=eg,ng=Ln(de,"DataView"),Sc=ng,ig=Ln(de,"Promise"),Mc=ig,rg=Ln(de,"Set"),bc=rg,pf="[object Map]",sg="[object Object]",mf="[object Promise]",_f="[object Set]",gf="[object WeakMap]",vf="[object DataView]",ag=nt(Sc),og=nt(Vi),cg=nt(Mc),lg=nt(bc),ug=nt(Ki),$i=M;(Sc&&$i(new Sc(new ArrayBuffer(1)))!=vf||Vi&&$i(new Vi)!=pf||Mc&&$i(Mc.resolve())!=mf||bc&&$i(new bc)!=_f||Ki&&$i(new Ki)!=gf)&&($i=function(i){var a=M(i),c=a==sg?i.constructor:void 0,d=c?nt(c):"";if(d)switch(d){case ag:return vf;case og:return pf;case cg:return mf;case lg:return _f;case ug:return gf}return a});var Rs=$i,fg=Object.prototype,dg=fg.hasOwnProperty;function hg(i){var a=i.length,c=new i.constructor(a);return a&&typeof i[0]=="string"&&dg.call(i,"index")&&(c.index=i.index,c.input=i.input),c}var pg=hg,mg=de.Uint8Array,Ma=mg;function _g(i){var a=new i.constructor(i.byteLength);return new Ma(a).set(new Ma(i)),a}var Tc=_g;function gg(i,a){var c=a?Tc(i.buffer):i.buffer;return new i.constructor(c,i.byteOffset,i.byteLength)}var vg=gg,xg=/\w*$/;function yg(i){var a=new i.constructor(i.source,xg.exec(i));return a.lastIndex=i.lastIndex,a}var Sg=yg,xf=K?K.prototype:void 0,yf=xf?xf.valueOf:void 0;function Mg(i){return yf?Object(yf.call(i)):{}}var bg=Mg;function Tg(i,a){var c=a?Tc(i.buffer):i.buffer;return new i.constructor(c,i.byteOffset,i.length)}var Eg=Tg,Ag="[object Boolean]",wg="[object Date]",Cg="[object Map]",Pg="[object Number]",Rg="[object RegExp]",Dg="[object Set]",Ig="[object String]",Lg="[object Symbol]",Ug="[object ArrayBuffer]",Og="[object DataView]",Ng="[object Float32Array]",Fg="[object Float64Array]",Bg="[object Int8Array]",zg="[object Int16Array]",kg="[object Int32Array]",Vg="[object Uint8Array]",Hg="[object Uint8ClampedArray]",Gg="[object Uint16Array]",Wg="[object Uint32Array]";function jg(i,a,c){var d=i.constructor;switch(a){case Ug:return Tc(i);case Ag:case wg:return new d(+i);case Og:return vg(i,c);case Ng:case Fg:case Bg:case zg:case kg:case Vg:case Hg:case Gg:case Wg:return Eg(i,c);case Cg:return new d;case Pg:case Ig:return new d(i);case Rg:return Sg(i);case Dg:return new d;case Lg:return bg(i)}}var Xg=jg;function qg(i){return typeof i.constructor=="function"&&!fc(i)?gp(mc(i)):{}}var Yg=qg,Kg="[object Map]";function $g(i){return oe(i)&&Rs(i)==Kg}var Zg=$g,Sf=Or&&Or.isMap,Jg=Sf?dc(Sf):Zg,Qg=Jg,ev="[object Set]";function tv(i){return oe(i)&&Rs(i)==ev}var nv=tv,Mf=Or&&Or.isSet,iv=Mf?dc(Mf):nv,rv=iv,sv=1,av=2,ov=4,bf="[object Arguments]",cv="[object Array]",lv="[object Boolean]",uv="[object Date]",fv="[object Error]",Tf="[object Function]",dv="[object GeneratorFunction]",hv="[object Map]",pv="[object Number]",Ef="[object Object]",mv="[object RegExp]",_v="[object Set]",gv="[object String]",vv="[object Symbol]",xv="[object WeakMap]",yv="[object ArrayBuffer]",Sv="[object DataView]",Mv="[object Float32Array]",bv="[object Float64Array]",Tv="[object Int8Array]",Ev="[object Int16Array]",Av="[object Int32Array]",wv="[object Uint8Array]",Cv="[object Uint8ClampedArray]",Pv="[object Uint16Array]",Rv="[object Uint32Array]",Rt={};Rt[bf]=Rt[cv]=Rt[yv]=Rt[Sv]=Rt[lv]=Rt[uv]=Rt[Mv]=Rt[bv]=Rt[Tv]=Rt[Ev]=Rt[Av]=Rt[hv]=Rt[pv]=Rt[Ef]=Rt[mv]=Rt[_v]=Rt[gv]=Rt[vv]=Rt[wv]=Rt[Cv]=Rt[Pv]=Rt[Rv]=!0,Rt[fv]=Rt[Tf]=Rt[xv]=!1;function ba(i,a,c,d,S,A){var L,H=a&sv,q=a&av,te=a&ov;if(c&&(L=S?c(i,d,S,A):c(i)),L!==void 0)return L;if(!Oe(i))return i;var he=ye(i);if(he){if(L=pg(i),!H)return xp(i,L)}else{var _e=Rs(i),be=_e==Tf||_e==dv;if(Sa(i))return z_(i,H);if(_e==Ef||_e==bf||be&&!S){if(L=q||be?{}:Yg(i),!H)return q?Z_(i,N_(L,i)):q_(i,U_(L,i))}else{if(!Rt[_e])return S?i:{};L=Xg(i,_e,H)}}A||(A=new Ps);var He=A.get(i);if(He)return He;A.set(i,L),rv(i)?i.forEach(function(ct){L.add(ba(ct,a,c,ct,i,A))}):Qg(i)&&i.forEach(function(ct,Je){L.set(Je,ba(ct,a,c,Je,i,A))});var Ne=te?q?tg:yc:q?pc:Cs,Qe=he?void 0:Ne(i);return Sp(Qe||i,function(ct,Je){Qe&&(Je=ct,ct=i[Je]),Ms(L,Je,ba(ct,a,c,Je,i,A))}),L}var Dv=ba,Iv=1,Lv=4;function Uv(i){return Dv(i,Iv|Lv)}var Ov=Uv,Nv="__lodash_hash_undefined__";function Fv(i){return this.__data__.set(i,Nv),this}var Bv=Fv;function zv(i){return this.__data__.has(i)}var kv=zv;function Ta(i){var a=-1,c=i==null?0:i.length;for(this.__data__=new Pr;++a<c;)this.add(i[a])}Ta.prototype.add=Ta.prototype.push=Bv,Ta.prototype.has=kv;var Vv=Ta;function Hv(i,a){for(var c=-1,d=i==null?0:i.length;++c<d;)if(a(i[c],c,i))return!0;return!1}var Gv=Hv;function Wv(i,a){return i.has(a)}var jv=Wv,Xv=1,qv=2;function Yv(i,a,c,d,S,A){var L=c&Xv,H=i.length,q=a.length;if(H!=q&&!(L&&q>H))return!1;var te=A.get(i),he=A.get(a);if(te&&he)return te==a&&he==i;var _e=-1,be=!0,He=c&qv?new Vv:void 0;for(A.set(i,a),A.set(a,i);++_e<H;){var Ne=i[_e],Qe=a[_e];if(d)var ct=L?d(Qe,Ne,_e,a,i,A):d(Ne,Qe,_e,i,a,A);if(ct!==void 0){if(ct)continue;be=!1;break}if(He){if(!Gv(a,function(Je,yt){if(!jv(He,yt)&&(Ne===Je||S(Ne,Je,c,d,A)))return He.push(yt)})){be=!1;break}}else if(!(Ne===Qe||S(Ne,Qe,c,d,A))){be=!1;break}}return A.delete(i),A.delete(a),be}var Af=Yv;function Kv(i){var a=-1,c=Array(i.size);return i.forEach(function(d,S){c[++a]=[S,d]}),c}var $v=Kv;function Zv(i){var a=-1,c=Array(i.size);return i.forEach(function(d){c[++a]=d}),c}var Jv=Zv,Qv=1,e0=2,t0="[object Boolean]",n0="[object Date]",i0="[object Error]",r0="[object Map]",s0="[object Number]",a0="[object RegExp]",o0="[object Set]",c0="[object String]",l0="[object Symbol]",u0="[object ArrayBuffer]",f0="[object DataView]",wf=K?K.prototype:void 0,Ec=wf?wf.valueOf:void 0;function d0(i,a,c,d,S,A,L){switch(c){case f0:if(i.byteLength!=a.byteLength||i.byteOffset!=a.byteOffset)return!1;i=i.buffer,a=a.buffer;case u0:return!(i.byteLength!=a.byteLength||!A(new Ma(i),new Ma(a)));case t0:case n0:case s0:return zt(+i,+a);case i0:return i.name==a.name&&i.message==a.message;case a0:case c0:return i==a+"";case r0:var H=$v;case o0:var q=d&Qv;if(H||(H=Jv),i.size!=a.size&&!q)return!1;var te=L.get(i);if(te)return te==a;d|=e0,L.set(i,a);var he=Af(H(i),H(a),d,S,A,L);return L.delete(i),he;case l0:if(Ec)return Ec.call(i)==Ec.call(a)}return!1}var h0=d0,p0=1,m0=Object.prototype,_0=m0.hasOwnProperty;function g0(i,a,c,d,S,A){var L=c&p0,H=yc(i),q=H.length,te=yc(a),he=te.length;if(q!=he&&!L)return!1;for(var _e=q;_e--;){var be=H[_e];if(!(L?be in a:_0.call(a,be)))return!1}var He=A.get(i),Ne=A.get(a);if(He&&Ne)return He==a&&Ne==i;var Qe=!0;A.set(i,a),A.set(a,i);for(var ct=L;++_e<q;){be=H[_e];var Je=i[be],yt=a[be];if(d)var on=L?d(yt,Je,be,a,i,A):d(Je,yt,be,i,a,A);if(!(on===void 0?Je===yt||S(Je,yt,c,d,A):on)){Qe=!1;break}ct||(ct=be=="constructor")}if(Qe&&!ct){var _n=i.constructor,cn=a.constructor;_n!=cn&&"constructor"in i&&"constructor"in a&&!(typeof _n=="function"&&_n instanceof _n&&typeof cn=="function"&&cn instanceof cn)&&(Qe=!1)}return A.delete(i),A.delete(a),Qe}var v0=g0,x0=1,Cf="[object Arguments]",Pf="[object Array]",Ea="[object Object]",y0=Object.prototype,Rf=y0.hasOwnProperty;function S0(i,a,c,d,S,A){var L=ye(i),H=ye(a),q=L?Pf:Rs(i),te=H?Pf:Rs(a);q=q==Cf?Ea:q,te=te==Cf?Ea:te;var he=q==Ea,_e=te==Ea,be=q==te;if(be&&Sa(i)){if(!Sa(a))return!1;L=!0,he=!1}if(be&&!he)return A||(A=new Ps),L||Xu(i)?Af(i,a,c,d,S,A):h0(i,a,q,c,d,S,A);if(!(c&x0)){var He=he&&Rf.call(i,"__wrapped__"),Ne=_e&&Rf.call(a,"__wrapped__");if(He||Ne){var Qe=He?i.value():i,ct=Ne?a.value():a;return A||(A=new Ps),S(Qe,ct,c,d,A)}}return be?(A||(A=new Ps),v0(i,a,c,d,S,A)):!1}var M0=S0;function Df(i,a,c,d,S){return i===a?!0:i==null||a==null||!oe(i)&&!oe(a)?i!==i&&a!==a:M0(i,a,c,d,Df,S)}var If=Df,b0=1,T0=2;function E0(i,a,c,d){var S=c.length,A=S,L=!d;if(i==null)return!A;for(i=Object(i);S--;){var H=c[S];if(L&&H[2]?H[1]!==i[H[0]]:!(H[0]in i))return!1}for(;++S<A;){H=c[S];var q=H[0],te=i[q],he=H[1];if(L&&H[2]){if(te===void 0&&!(q in i))return!1}else{var _e=new Ps;if(d)var be=d(te,he,q,i,a,_e);if(!(be===void 0?If(he,te,b0|T0,d,_e):be))return!1}}return!0}var A0=E0;function w0(i){return i===i&&!Oe(i)}var Lf=w0;function C0(i){for(var a=Cs(i),c=a.length;c--;){var d=a[c],S=i[d];a[c]=[d,S,Lf(S)]}return a}var P0=C0;function R0(i,a){return function(c){return c==null?!1:c[i]===a&&(a!==void 0||i in Object(c))}}var Uf=R0;function D0(i){var a=P0(i);return a.length==1&&a[0][2]?Uf(a[0][0],a[0][1]):function(c){return c===i||A0(c,i,a)}}var I0=D0;function L0(i,a){return i!=null&&a in Object(i)}var U0=L0;function O0(i,a,c){a=Gi(a,i);for(var d=-1,S=a.length,A=!1;++d<S;){var L=zn(a[d]);if(!(A=i!=null&&c(i,L)))break;i=i[L]}return A||++d!=S?A:(S=i==null?0:i.length,!!S&&uc(S)&&bs(L,S)&&(ye(i)||ku(i)))}var N0=O0;function F0(i,a){return i!=null&&N0(i,a,U0)}var B0=F0,z0=1,k0=2;function V0(i,a){return ge(i)&&Lf(a)?Uf(zn(i),a):function(c){var d=ni(c,i);return d===void 0&&d===a?B0(c,i):If(a,d,z0|k0)}}var H0=V0;function G0(i){return function(a){return a==null?void 0:a[i]}}var Of=G0;function W0(i){return function(a){return Dr(a,i)}}var j0=W0;function X0(i){return ge(i)?Of(zn(i)):j0(i)}var q0=X0;function Y0(i){return typeof i=="function"?i:i==null?xa:typeof i=="object"?ye(i)?H0(i[0],i[1]):I0(i):q0(i)}var K0=Y0;function $0(i){return function(a,c,d){for(var S=-1,A=Object(a),L=d(a),H=L.length;H--;){var q=L[i?H:++S];if(c(A[q],q,A)===!1)break}return a}}var Z0=$0,J0=Z0(),Q0=J0;function ex(i,a){return i&&Q0(i,a,Cs)}var tx=ex,nx=function(){return de.Date.now()},Ac=nx,ix="Expected a function",rx=Math.max,sx=Math.min;function ax(i,a,c){var d,S,A,L,H,q,te=0,he=!1,_e=!1,be=!0;if(typeof i!="function")throw new TypeError(ix);a=_(a)||0,Oe(c)&&(he=!!c.leading,_e="maxWait"in c,A=_e?rx(_(c.maxWait)||0,a):A,be="trailing"in c?!!c.trailing:be);function He(wt){var ln=d,An=S;return d=S=void 0,te=wt,L=i.apply(An,ln),L}function Ne(wt){return te=wt,H=setTimeout(Je,a),he?He(wt):L}function Qe(wt){var ln=wt-q,An=wt-te,qn=a-ln;return _e?sx(qn,A-An):qn}function ct(wt){var ln=wt-q,An=wt-te;return q===void 0||ln>=a||ln<0||_e&&An>=A}function Je(){var wt=Ac();if(ct(wt))return yt(wt);H=setTimeout(Je,Qe(wt))}function yt(wt){return H=void 0,be&&d?He(wt):(d=S=void 0,L)}function on(){H!==void 0&&clearTimeout(H),te=0,d=q=S=H=void 0}function _n(){return H===void 0?L:yt(Ac())}function cn(){var wt=Ac(),ln=ct(wt);if(d=arguments,S=this,q=wt,ln){if(H===void 0)return Ne(q);if(_e)return clearTimeout(H),H=setTimeout(Je,a),He(q)}return H===void 0&&(H=setTimeout(Je,a)),L}return cn.cancel=on,cn.flush=_n,cn}var ox=ax;function cx(i){var a=i==null?0:i.length;return a?i[a-1]:void 0}var lx=cx;function ux(i,a){return a.length<2?i:Dr(i,Zu(a,0,-1))}var fx=ux;function dx(i){return typeof i=="number"&&i==nn(i)}var hx=dx;function px(i,a){var c={};return a=K0(a),tx(i,function(d,S,A){ii(c,S,a(d,S,A))}),c}var mx=px;function _x(i,a){return a=Gi(a,i),i=fx(i,a),i==null||delete i[zn(lx(a))]}var gx=_x,vx=9007199254740991,xx=Math.floor;function yx(i,a){var c="";if(!i||a<1||a>vx)return c;do a%2&&(c+=i),a=xx(a/2),a&&(i+=i);while(a);return c}var Nf=yx,Sx=Of("length"),Mx=Sx,Ff="\\ud800-\\udfff",bx="\\u0300-\\u036f",Tx="\\ufe20-\\ufe2f",Ex="\\u20d0-\\u20ff",Ax=bx+Tx+Ex,wx="\\ufe0e\\ufe0f",Cx="["+Ff+"]",wc="["+Ax+"]",Cc="\\ud83c[\\udffb-\\udfff]",Px="(?:"+wc+"|"+Cc+")",Bf="[^"+Ff+"]",zf="(?:\\ud83c[\\udde6-\\uddff]){2}",kf="[\\ud800-\\udbff][\\udc00-\\udfff]",Rx="\\u200d",Vf=Px+"?",Hf="["+wx+"]?",Dx="(?:"+Rx+"(?:"+[Bf,zf,kf].join("|")+")"+Hf+Vf+")*",Ix=Hf+Vf+Dx,Lx="(?:"+[Bf+wc+"?",wc,zf,kf,Cx].join("|")+")",Gf=RegExp(Cc+"(?="+Cc+")|"+Lx+Ix,"g");function Ux(i){for(var a=Gf.lastIndex=0;Gf.test(i);)++a;return a}var Ox=Ux;function Nx(i){return _c(i)?Ox(i):Mx(i)}var Wf=Nx,Fx=Math.ceil;function Bx(i,a){a=a===void 0?" ":sa(a);var c=a.length;if(c<2)return c?Nf(a,i):a;var d=Nf(a,Fx(i/Wf(a)));return _c(a)?jm(v_(d),0,i).join(""):d.slice(0,i)}var zx=Bx;function kx(i,a,c){i=Rr(i),a=nn(a);var d=a?Wf(i):0;return a&&d<a?zx(a-d,c)+i:i}var Ds=kx;function Vx(i,a){return i==null?!0:gx(i,a)}var jf=Vx,Hx=5*1e3,Gx=class{constructor(i){b(this,"_cache",new Ai),b(this,"_keepHotUntapDebounce"),me(this,i)}get type(){return"Theatre_SheetObject_PublicAPI"}get props(){return $(this).propsP}get sheet(){return $(this).sheet.publicApi}get project(){return $(this).sheet.project.publicApi}get address(){return x({},$(this).address)}_valuesPrism(){return this._cache.get("_valuesPrism",()=>{const i=$(this);return(0,Es.prism)(()=>(0,Es.val)(i.getValues().getValue()))})}onValuesChange(i,a){return Qc(this._valuesPrism(),i,a)}get value(){const i=this._valuesPrism();{if(!i.isHot){this._keepHotUntapDebounce!=null&&this._keepHotUntapDebounce.flush();const a=i.keepHot();this._keepHotUntapDebounce=ox(()=>{a(),this._keepHotUntapDebounce=void 0},Hx)}this._keepHotUntapDebounce&&this._keepHotUntapDebounce()}return i.getValue()}set initialValue(i){$(this).setInitialValue(i)}};function Wx(i){const a=new WeakMap;return c=>(a.has(c)||a.set(c,i(c)),a.get(c))}function Aa(i){return i.type==="compound"||i.type==="enum"}function Pc(i,a){if(!i)return;const[c,...d]=a;if(c===void 0)return i;if(!Aa(i))return;const S=i.type==="enum"?i.cases[c]:i.props[c];return Pc(S,d)}function jx(i){return!Aa(i)}var Xx=class{constructor(i,a,c){this.sheet=i,this.template=a,this.nativeObject=c,b(this,"$$isPointerToPrismProvider",!0),b(this,"address"),b(this,"publicApi"),b(this,"_initialValue",new bt.Atom({})),b(this,"_cache",new Ai),b(this,"_logger"),b(this,"_internalUtilCtx"),this._logger=i._logger.named("SheetObject",a.address.objectKey),this._logger._trace("creating object"),this._internalUtilCtx={logger:this._logger.utilFor.internal()},this.address=T(x({},a.address),{sheetInstanceId:i.address.sheetInstanceId}),this.publicApi=new Gx(this)}get type(){return"Theatre_SheetObject"}getValues(){return this._cache.get("getValues()",()=>(0,bt.prism)(()=>{const i=(0,bt.val)(this.template.getDefaultValues()),a=(0,bt.val)(this._initialValue.pointer),c=bt.prism.memo("withInitialCache",()=>new WeakMap,[]),d=Xi(i,a,c),S=(0,bt.val)(this.template.getStaticValues()),A=bt.prism.memo("withStatics",()=>new WeakMap,[]);let H=Xi(d,S,A),q;{const he=bt.prism.memo("seq",()=>this.getSequencedValues(),[]),_e=bt.prism.memo("withSeqsCache",()=>new WeakMap,[]);q=(0,bt.val)((0,bt.val)(he)),H=Xi(H,q,_e)}return pa("finalAtom",H).pointer}))}getValueByPointer(i){const a=(0,bt.val)(this.getValues()),{path:c}=(0,bt.getPointerParts)(i);return(0,bt.val)(qi(a,c))}pointerToPrism(i){const{path:a}=(0,bt.getPointerParts)(i);return(0,bt.prism)(()=>{const c=(0,bt.val)(this.getValues());return(0,bt.val)(qi(c,a))})}getSequencedValues(){return(0,bt.prism)(()=>{const i=bt.prism.memo("tracksToProcess",()=>this.template.getArrayOfValidSequenceTracks(),[]),a=(0,bt.val)(i),c=new bt.Atom({}),d=(0,bt.val)(this.template.configPointer);return bt.prism.effect("processTracks",()=>{const S=[];for(const{trackId:A,pathToProp:L}of a){const H=this._trackIdToPrism(A),q=Pc(d,L),te=q.deserializeAndSanitize,he=q.interpolate,_e=()=>{const He=H.getValue();if(!He)return c.setByPointer(yt=>qi(yt,L),void 0);const Ne=te(He.left),Qe=Ne===void 0?q.default:Ne;if(He.right===void 0)return c.setByPointer(yt=>qi(yt,L),Qe);const ct=te(He.right),Je=ct===void 0?q.default:ct;return c.setByPointer(yt=>qi(yt,L),he(Qe,Je,He.progression))},be=H.onStale(_e);_e(),S.push(be)}return()=>{for(const A of S)A()}},[d,...a]),c.pointer})}_trackIdToPrism(i){const a=this.template.project.pointers.historic.sheetsById[this.address.sheetId].sequence.tracksByObject[this.address.objectKey].trackData[i],c=this.sheet.getSequence().positionPrism;return tc(this._internalUtilCtx,a,c)}get propsP(){return this._cache.get("propsP",()=>(0,bt.pointer)({root:this,path:[]}))}validateValue(i,a){}setInitialValue(i){this.validateValue(this.propsP,i),this._initialValue.set(i)}};function Dt(i){return function(c,d){return i(c,d())}}var bn={_hmm:Tn(524),_todo:Tn(522),_error:Tn(521),errorDev:Tn(529),errorPublic:Tn(545),_kapow:Tn(268),_warn:Tn(265),warnDev:Tn(273),warnPublic:Tn(289),_debug:Tn(137),debugDev:Tn(145),_trace:Tn(73),traceDev:Tn(81)};function Tn(i){return Object.freeze({audience:Zi(i,8)?"internal":Zi(i,16)?"dev":"public",category:Zi(i,4)?"troubleshooting":Zi(i,2)?"todo":"general",level:Zi(i,512)?512:Zi(i,256)?256:Zi(i,128)?128:64})}function Zi(i,a){return(i&a)===a}function It(i,a){return((a&32)===32?!0:(a&16)===16?i.dev:(a&8)===8?i.internal:!1)&&i.min<=a}var ri={loggingConsoleStyle:!0,loggerConsoleStyle:!0,includes:Object.freeze({internal:!1,dev:!1,min:256}),filtered:function(){},include:function(){return{}},create:null,creatExt:null,named(i,a,c){return this.create({names:[...i.names,{name:a,key:c}]})},style:{bold:void 0,italic:void 0,cssMemo:new Map([["",""]]),collapseOnRE:/[a-z- ]+/g,color:void 0,collapsed(i){if(i.length<5)return i;const a=i.replace(this.collapseOnRE,"");return this.cssMemo.has(a)||this.cssMemo.set(a,this.css(i)),a},css(i){var a,c,d,S;const A=this.cssMemo.get(i);if(A)return A;let L="color:".concat((c=(a=this.color)==null?void 0:a.call(this,i))!=null?c:"hsl(".concat((i.charCodeAt(0)+i.charCodeAt(i.length-1))%360,", 100%, 60%)"));return(d=this.bold)!=null&&d.test(i)&&(L+=";font-weight:600"),(S=this.italic)!=null&&S.test(i)&&(L+=";font-style:italic"),this.cssMemo.set(i,L),L}}};function Xf(i=console,a={}){const c=T(x({},ri),{includes:x({},ri.includes)}),d={styled:Kx.bind(c,i),noStyle:Zx.bind(c,i)},S=Yx.bind(c);function A(){return c.loggingConsoleStyle&&c.loggerConsoleStyle?d.styled:d.noStyle}return c.create=A(),{configureLogger(L){var H;L==="console"?(c.loggerConsoleStyle=ri.loggerConsoleStyle,c.create=A()):L.type==="console"?(c.loggerConsoleStyle=(H=L.style)!=null?H:ri.loggerConsoleStyle,c.create=A()):L.type==="keyed"?(c.creatExt=q=>L.keyed(q.names),c.create=S):L.type==="named"&&(c.creatExt=qx.bind(null,L.named),c.create=S)},configureLogging(L){var H,q,te,he,_e;c.includes.dev=(H=L.dev)!=null?H:ri.includes.dev,c.includes.internal=(q=L.internal)!=null?q:ri.includes.internal,c.includes.min=(te=L.min)!=null?te:ri.includes.min,c.include=(he=L.include)!=null?he:ri.include,c.loggingConsoleStyle=(_e=L.consoleStyle)!=null?_e:ri.loggingConsoleStyle,c.create=A()},getLogger(){return c.create({names:[]})}}}function qx(i,a){const c=[];for(let{name:d,key:S}of a.names)c.push(S==null?d:"".concat(d," (").concat(S,")"));return i(c)}function Yx(i){const a=x(x({},this.includes),this.include(i)),c=this.filtered,d=this.named.bind(this,i),S=this.creatExt(i),A=It(a,524),L=It(a,522),H=It(a,521),q=It(a,529),te=It(a,545),he=It(a,265),_e=It(a,268),be=It(a,273),He=It(a,289),Ne=It(a,137),Qe=It(a,145),ct=It(a,73),Je=It(a,81),yt=A?S.error.bind(S,bn._hmm):c.bind(i,524),on=L?S.error.bind(S,bn._todo):c.bind(i,522),_n=H?S.error.bind(S,bn._error):c.bind(i,521),cn=q?S.error.bind(S,bn.errorDev):c.bind(i,529),wt=te?S.error.bind(S,bn.errorPublic):c.bind(i,545),ln=_e?S.warn.bind(S,bn._kapow):c.bind(i,268),An=he?S.warn.bind(S,bn._warn):c.bind(i,265),qn=be?S.warn.bind(S,bn.warnDev):c.bind(i,273),ir=He?S.warn.bind(S,bn.warnPublic):c.bind(i,273),rr=Ne?S.debug.bind(S,bn._debug):c.bind(i,137),sr=Qe?S.debug.bind(S,bn.debugDev):c.bind(i,145),ar=ct?S.trace.bind(S,bn._trace):c.bind(i,73),or=Je?S.trace.bind(S,bn.traceDev):c.bind(i,81),Gt={_hmm:yt,_todo:on,_error:_n,errorDev:cn,errorPublic:wt,_kapow:ln,_warn:An,warnDev:qn,warnPublic:ir,_debug:rr,debugDev:sr,_trace:ar,traceDev:or,lazy:{_hmm:A?Dt(yt):yt,_todo:L?Dt(on):on,_error:H?Dt(_n):_n,errorDev:q?Dt(cn):cn,errorPublic:te?Dt(wt):wt,_kapow:_e?Dt(ln):ln,_warn:he?Dt(An):An,warnDev:be?Dt(qn):qn,warnPublic:He?Dt(ir):ir,_debug:Ne?Dt(rr):rr,debugDev:Qe?Dt(sr):sr,_trace:ct?Dt(ar):ar,traceDev:Je?Dt(or):or},named:d,utilFor:{internal(){return{debug:Gt._debug,error:Gt._error,warn:Gt._warn,trace:Gt._trace,named(wn,Lt){return Gt.named(wn,Lt).utilFor.internal()}}},dev(){return{debug:Gt.debugDev,error:Gt.errorDev,warn:Gt.warnDev,trace:Gt.traceDev,named(wn,Lt){return Gt.named(wn,Lt).utilFor.dev()}}},public(){return{error:Gt.errorPublic,warn:Gt.warnPublic,debug(wn,Lt){Gt._warn('(public "debug" filtered out) '.concat(wn),Lt)},trace(wn,Lt){Gt._warn('(public "trace" filtered out) '.concat(wn),Lt)},named(wn,Lt){return Gt.named(wn,Lt).utilFor.public()}}}}};return Gt}function Kx(i,a){const c=x(x({},this.includes),this.include(a)),d=[];let S="";for(let q=0;q<a.names.length;q++){const{name:te,key:he}=a.names[q];if(S+=" %c".concat(te),d.push(this.style.css(te)),he!=null){const _e="%c#".concat(he);S+=_e,d.push(this.style.css(_e))}}const A=this.filtered,L=this.named.bind(this,a),H=[S,...d];return qf(A,a,c,i,H,$x(H),L)}function $x(i){const a=i.slice(0);for(let c=1;c<a.length;c++)a[c]+=";background-color:#e0005a;padding:2px;color:white";return a}function Zx(i,a){const c=x(x({},this.includes),this.include(a));let d="";for(let H=0;H<a.names.length;H++){const{name:q,key:te}=a.names[H];d+=" ".concat(q),te!=null&&(d+="#".concat(te))}const S=this.filtered,A=this.named.bind(this,a),L=[d];return qf(S,a,c,i,L,L,A)}function qf(i,a,c,d,S,A,L){const H=It(c,524),q=It(c,522),te=It(c,521),he=It(c,529),_e=It(c,545),be=It(c,265),He=It(c,268),Ne=It(c,273),Qe=It(c,289),ct=It(c,137),Je=It(c,145),yt=It(c,73),on=It(c,81),_n=H?d.error.bind(d,...S):i.bind(a,524),cn=q?d.error.bind(d,...S):i.bind(a,522),wt=te?d.error.bind(d,...S):i.bind(a,521),ln=he?d.error.bind(d,...S):i.bind(a,529),An=_e?d.error.bind(d,...S):i.bind(a,545),qn=He?d.warn.bind(d,...A):i.bind(a,268),ir=be?d.warn.bind(d,...S):i.bind(a,265),rr=Ne?d.warn.bind(d,...S):i.bind(a,273),sr=Qe?d.warn.bind(d,...S):i.bind(a,273),ar=ct?d.info.bind(d,...S):i.bind(a,137),or=Je?d.info.bind(d,...S):i.bind(a,145),Gt=yt?d.debug.bind(d,...S):i.bind(a,73),wn=on?d.debug.bind(d,...S):i.bind(a,81),Lt={_hmm:_n,_todo:cn,_error:wt,errorDev:ln,errorPublic:An,_kapow:qn,_warn:ir,warnDev:rr,warnPublic:sr,_debug:ar,debugDev:or,_trace:Gt,traceDev:wn,lazy:{_hmm:H?Dt(_n):_n,_todo:q?Dt(cn):cn,_error:te?Dt(wt):wt,errorDev:he?Dt(ln):ln,errorPublic:_e?Dt(An):An,_kapow:He?Dt(qn):qn,_warn:be?Dt(ir):ir,warnDev:Ne?Dt(rr):rr,warnPublic:Qe?Dt(sr):sr,_debug:ct?Dt(ar):ar,debugDev:Je?Dt(or):or,_trace:yt?Dt(Gt):Gt,traceDev:on?Dt(wn):wn},named:L,utilFor:{internal(){return{debug:Lt._debug,error:Lt._error,warn:Lt._warn,trace:Lt._trace,named(oi,ci){return Lt.named(oi,ci).utilFor.internal()}}},dev(){return{debug:Lt.debugDev,error:Lt.errorDev,warn:Lt.warnDev,trace:Lt.traceDev,named(oi,ci){return Lt.named(oi,ci).utilFor.dev()}}},public(){return{error:Lt.errorPublic,warn:Lt.warnPublic,debug(oi,ci){Lt._warn('(public "debug" filtered out) '.concat(oi),ci)},trace(oi,ci){Lt._warn('(public "trace" filtered out) '.concat(oi),ci)},named(oi,ci){return Lt.named(oi,ci).utilFor.public()}}}}};return Lt}var Yf=Xf(console,{});Yf.configureLogging({dev:!0,min:64});var wa=Yf.getLogger().named("Theatre.js (default logger)").utilFor.dev(),Kf=new WeakMap;function Jx(i){const a=Kf.get(i);if(a)return a;const c=new Map;return Kf.set(i,c),$f([],i,c),c}function $f(i,a,c){for(const[d,S]of Object.entries(a.props))if(!Aa(S)){const A=[...i,d];c.set(JSON.stringify(A),c.size),Zf(A,S,c)}for(const[d,S]of Object.entries(a.props))if(Aa(S)){const A=[...i,d];c.set(JSON.stringify(A),c.size),Zf(A,S,c)}}function Zf(i,a,c){if(a.type==="compound")$f(i,a,c);else{if(a.type==="enum")throw new Error("Enums aren't supported yet");c.set(JSON.stringify(i),c.size)}}function Jf(i){return typeof i=="object"&&i!==null&&Object.keys(i).length===0}var Qx=class{constructor(i,a,c,d,S){this.sheetTemplate=i,b(this,"address"),b(this,"type","Theatre_SheetObjectTemplate"),b(this,"_config"),b(this,"_temp_actions_atom"),b(this,"_cache",new Ai),b(this,"project"),b(this,"pointerToSheetState"),b(this,"pointerToStaticOverrides"),this.address=T(x({},i.address),{objectKey:a}),this._config=new jt.Atom(d),this._temp_actions_atom=new jt.Atom(S),this.project=i.project,this.pointerToSheetState=this.sheetTemplate.project.pointers.historic.sheetsById[this.address.sheetId],this.pointerToStaticOverrides=this.pointerToSheetState.staticOverrides.byObject[this.address.objectKey]}get staticConfig(){return this._config.get()}get configPointer(){return this._config.pointer}get _temp_actions(){return this._temp_actions_atom.get()}get _temp_actionsPointer(){return this._temp_actions_atom.pointer}createInstance(i,a,c){return this._config.set(c),new Xx(i,this,a)}reconfigure(i){this._config.set(i)}_temp_setActions(i){this._temp_actions_atom.set(i)}getDefaultValues(){return this._cache.get("getDefaultValues()",()=>(0,jt.prism)(()=>{const i=(0,jt.val)(this.configPointer);return Qo(i)}))}getStaticValues(){return this._cache.get("getStaticValues",()=>(0,jt.prism)(()=>{var i;const a=(i=(0,jt.val)(this.pointerToStaticOverrides))!=null?i:{};return(0,jt.val)(this.configPointer).deserializeAndSanitize(a)||{}}))}getArrayOfValidSequenceTracks(){return this._cache.get("getArrayOfValidSequenceTracks",()=>(0,jt.prism)(()=>{const i=this.project.pointers.historic.sheetsById[this.address.sheetId],a=(0,jt.val)(i.sequence.tracksByObject[this.address.objectKey].trackIdByPropPath);if(!a)return ne;const c=[];if(!a)return ne;const d=(0,jt.val)(this.configPointer),S=Object.entries(a);for(const[L,H]of S){const q=ey(L);if(!q)continue;const te=Pc(d,q);te&&jx(te)&&c.push({pathToProp:q,trackId:H})}const A=Jx(d);return c.sort((L,H)=>{const q=L.pathToProp,te=H.pathToProp,he=A.get(JSON.stringify(q)),_e=A.get(JSON.stringify(te));return he>_e?1:-1}),c.length===0?ne:c}))}getMapOfValidSequenceTracks_forStudio(){return this._cache.get("getMapOfValidSequenceTracks_forStudio",()=>(0,jt.prism)(()=>{const i=(0,jt.val)(this.getArrayOfValidSequenceTracks());let a={};for(const{pathToProp:c,trackId:d}of i)Lr(a,c,d);return a}))}getStaticButNotSequencedOverrides(){return this._cache.get("getStaticButNotSequencedOverrides",()=>(0,jt.prism)(()=>{const i=(0,jt.val)(this.getStaticValues()),a=(0,jt.val)(this.getArrayOfValidSequenceTracks()),c=Ov(i);for(const{pathToProp:d}of a){jf(c,d);let S=d.slice(0,-1);for(;S.length>0;){const A=oa(c,S);if(!Jf(A))break;jf(c,S),S=S.slice(0,-1)}}if(!Jf(c))return c}))}getDefaultsAtPointer(i){const{path:a}=(0,jt.getPointerParts)(i),c=this.getDefaultValues().getValue();return oa(c,a)}};function ey(i){try{return JSON.parse(i)}catch{wa.warn("property ".concat(JSON.stringify(i)," cannot be parsed. Skipping."));return}}var Qf=qt(),ty=Wx(i=>JSON.stringify(i));U(B());var ny=class extends Error{},Is=class extends ny{},ed=qt(),iy=qt(),ry=qt(),Qt=qt();function Ci(){let i,a;const c=new Promise((S,A)=>{i=L=>{S(L),d.status="resolved"},a=L=>{A(L),d.status="rejected"}}),d={resolve:i,reject:a,promise:c,status:"pending"};return d}var sy=()=>{},Ca=sy,ay=qt(),oy=class{constructor(){b(this,"_stopPlayCallback",Ca),b(this,"_state",new ay.Atom({position:0,playing:!1})),b(this,"statePointer"),this.statePointer=this._state.pointer}destroy(){}pause(){this._stopPlayCallback(),this.playing=!1,this._stopPlayCallback=Ca}gotoPosition(i){this._updatePositionInState(i)}_updatePositionInState(i){this._state.setByPointer(a=>a.position,i)}getCurrentPosition(){return this._state.get().position}get playing(){return this._state.get().playing}set playing(i){this._state.setByPointer(a=>a.playing,i)}play(i,a,c,d,S){this.playing&&this.pause(),this.playing=!0;const A=a[1]-a[0];{const be=this.getCurrentPosition();be<a[0]||be>a[1]?d==="normal"||d==="alternate"?this._updatePositionInState(a[0]):(d==="reverse"||d==="alternateReverse")&&this._updatePositionInState(a[1]):d==="normal"||d==="alternate"?be===a[1]&&this._updatePositionInState(a[0]):be===a[0]&&this._updatePositionInState(a[1])}const L=Ci(),H=S.time,q=A*i;let te=this.getCurrentPosition()-a[0];(d==="reverse"||d==="alternateReverse")&&(te=a[1]-this.getCurrentPosition());const he=be=>{const Ne=Math.max(be-H,0)/1e3,Qe=Math.min(Ne*c+te,q);if(Qe!==q){const ct=Math.floor(Qe/A);let Je=Qe/A%1*A;if(d!=="normal")if(d==="reverse")Je=A-Je;else{const yt=ct%2===0;d==="alternate"?yt||(Je=A-Je):yt&&(Je=A-Je)}this._updatePositionInState(Je+a[0]),_e()}else{if(d==="normal")this._updatePositionInState(a[1]);else if(d==="reverse")this._updatePositionInState(a[0]);else{const ct=(i-1)%2===0;d==="alternate"?ct?this._updatePositionInState(a[1]):this._updatePositionInState(a[0]):ct?this._updatePositionInState(a[0]):this._updatePositionInState(a[1])}this.playing=!1,L.resolve(!0)}};this._stopPlayCallback=()=>{S.offThisOrNextTick(he),S.offNextTick(he),this.playing&&L.resolve(!1)};const _e=()=>S.onNextTick(he);return S.onThisOrNextTick(he),L.promise}playDynamicRange(i,a){this.playing&&this.pause(),this.playing=!0;const c=Ci(),d=i.keepHot();c.promise.then(d,d);let S=a.time;const A=H=>{const q=Math.max(H-S,0);S=H;const te=q/1e3,he=this.getCurrentPosition(),_e=i.getValue();if(he<_e[0]||he>_e[1])this.gotoPosition(_e[0]);else{let be=he+te;be>_e[1]&&(be=_e[0]+(be-_e[1])),this.gotoPosition(be)}L()};this._stopPlayCallback=()=>{a.offThisOrNextTick(A),a.offNextTick(A),c.resolve(!1)};const L=()=>a.onNextTick(A);return a.onThisOrNextTick(A),c.promise}},cy=qt(),ly="__TheatreJS_StudioBundle",Rc="__TheatreJS_CoreBundle",uy="__TheatreJS_Notifications",Pa=i=>(...a)=>{var c;switch(i){case"success":{wa.debug(a.slice(0,2).join(`
`));break}case"info":{wa.debug(a.slice(0,2).join(`
`));break}case"warning":{wa.warn(a.slice(0,2).join(`
`));break}}return typeof window<"u"?(c=window[uy])==null?void 0:c.notify[i](...a):void 0},Fr={warning:Pa("warning"),success:Pa("success"),info:Pa("info"),error:Pa("error")};typeof window<"u"&&(window.addEventListener("error",i=>{Fr.error("An error occurred","<pre>".concat(i.message,`</pre>

See **console** for details.`))}),window.addEventListener("unhandledrejection",i=>{Fr.error("An error occurred","<pre>".concat(i.reason,`</pre>

See **console** for details.`))}));var fy=class{constructor(i,a,c){this._decodedBuffer=i,this._audioContext=a,this._nodeDestination=c,b(this,"_mainGain"),b(this,"_state",new cy.Atom({position:0,playing:!1})),b(this,"statePointer"),b(this,"_stopPlayCallback",Ca),this.statePointer=this._state.pointer,this._mainGain=this._audioContext.createGain(),this._mainGain.connect(this._nodeDestination)}playDynamicRange(i,a){const c=Ci();this._playing&&this.pause(),this._playing=!0;let d;const S=()=>{d==null||d(),d=this._loopInRange(i.getValue(),a).stop},A=i.onStale(S);return S(),this._stopPlayCallback=()=>{d==null||d(),A(),c.resolve(!1)},c.promise}_loopInRange(i,a){let d=this.getCurrentPosition();const S=i[1]-i[0];d<i[0]||d>i[1]?this._updatePositionInState(i[0]):d===i[1]&&this._updatePositionInState(i[0]),d=this.getCurrentPosition();const A=this._audioContext.createBufferSource();A.buffer=this._decodedBuffer,A.connect(this._mainGain),A.playbackRate.value=1,A.loop=!0,A.loopStart=i[0],A.loopEnd=i[1];const L=a.time;let H=d-i[0];A.start(0,d);const q=_e=>{let Qe=(Math.max(_e-L,0)/1e3*1+H)/S%1*S;this._updatePositionInState(Qe+i[0]),te()},te=()=>a.onNextTick(q);return a.onThisOrNextTick(q),{stop:()=>{A.stop(),A.disconnect(),a.offThisOrNextTick(q),a.offNextTick(q)}}}get _playing(){return this._state.get().playing}set _playing(i){this._state.setByPointer(a=>a.playing,i)}destroy(){}pause(){this._stopPlayCallback(),this._playing=!1,this._stopPlayCallback=Ca}gotoPosition(i){this._updatePositionInState(i)}_updatePositionInState(i){this._state.reduce(a=>T(x({},a),{position:i}))}getCurrentPosition(){return this._state.get().position}play(i,a,c,d,S){this._playing&&this.pause(),this._playing=!0;let A=this.getCurrentPosition();const L=a[1]-a[0];if(d!=="normal")throw new Is('Audio-controlled sequences can only be played in the "normal" direction. '+"'".concat(d,"' given."));A<a[0]||A>a[1]?this._updatePositionInState(a[0]):A===a[1]&&this._updatePositionInState(a[0]),A=this.getCurrentPosition();const H=Ci(),q=this._audioContext.createBufferSource();q.buffer=this._decodedBuffer,q.connect(this._mainGain),q.playbackRate.value=c,i>1e3&&(Fr.warning("Can't play sequences with audio more than 1000 times","The sequence will still play, but only 1000 times. The `iterationCount: ".concat(i,"` provided to `sequence.play()`\nis too high for a sequence with audio.\n\nTo fix this, either set `iterationCount` to a lower value, or remove the audio from the sequence."),[{url:"https://www.theatrejs.com/docs/latest/manual/audio",title:"Using Audio"},{url:"https://www.theatrejs.com/docs/latest/api/core#sequence.attachaudio",title:"Audio API"}]),i=1e3),i>1&&(q.loop=!0,q.loopStart=a[0],q.loopEnd=a[1]);const te=S.time;let he=A-a[0];const _e=L*i;q.start(0,A,_e-he);const be=Qe=>{const Je=Math.max(Qe-te,0)/1e3,yt=Math.min(Je*c+he,_e);if(yt!==_e){let on=yt/L%1*L;this._updatePositionInState(on+a[0]),Ne()}else this._updatePositionInState(a[1]),this._playing=!1,He(),H.resolve(!0)},He=()=>{q.stop(),q.disconnect()};this._stopPlayCallback=()=>{He(),S.offThisOrNextTick(be),S.offNextTick(be),this._playing&&H.resolve(!1)};const Ne=()=>S.onNextTick(be);return S.onThisOrNextTick(be),H.promise}},dy=qt(),td=0;function Dc(i){var a;const c=L=>{d.tick(L)},d=new dy.Ticker({onActive(){var L;(L=i==null?void 0:i.start)==null||L.call(i)},onDormant(){var L;(L=i==null?void 0:i.stop)==null||L.call(i)}}),S={tick:c,id:td++,name:(a=i==null?void 0:i.name)!=null?a:"CustomRafDriver-".concat(td),type:"Theatre_RafDriver_PublicAPI"},A={type:"Theatre_RafDriver_PrivateAPI",publicApi:S,ticker:d,start:i==null?void 0:i.start,stop:i==null?void 0:i.stop};return me(S,A),S}function hy(){let i=null;const d=Dc({name:"DefaultCoreRafDriver",start:()=>{if(typeof window<"u"){const S=A=>{d.tick(A),i=window.requestAnimationFrame(S)};i=window.requestAnimationFrame(S)}else d.tick(0),setTimeout(()=>d.tick(1),0)},stop:()=>{typeof window<"u"&&i!==null&&window.cancelAnimationFrame(i)}});return d}var Ra;function nd(){return Ra||py(hy()),Ra}function id(){return nd().ticker}function py(i){if(Ra)throw new Error("`setCoreRafDriver()` is already called.");Ra=$(i)}var my=class{get type(){return"Theatre_Sequence_PublicAPI"}constructor(i){me(this,i)}play(i){const a=$(this);if(a._project.isReady()){const c=i!=null&&i.rafDriver?$(i.rafDriver).ticker:id();return a.play(i??{},c)}else{const c=Ci();return c.resolve(!0),c.promise}}pause(){$(this).pause()}get position(){return $(this).position}set position(i){$(this).position=i}__experimental_getKeyframes(i){return $(this).getKeyframesOfSimpleProp(i)}async attachAudio(i){const{audioContext:a,destinationNode:c,decodedBuffer:d,gainNode:S}=await _y(i),A=new fy(d,a,S);return $(this).replacePlaybackController(A),{audioContext:a,destinationNode:c,decodedBuffer:d,gainNode:S}}get pointer(){return $(this).pointer}};async function _y(i){function a(){if(i.audioContext)return Promise.resolve(i.audioContext);const te=new AudioContext;return te.state==="running"||typeof window>"u"?Promise.resolve(te):new Promise(he=>{const _e=()=>{te.resume().catch(Ne=>{console.error(Ne)})},be=["mousedown","keydown","touchstart"],He={capture:!0,passive:!1};be.forEach(Ne=>{window.addEventListener(Ne,_e,He)}),te.addEventListener("statechange",()=>{te.state==="running"&&(be.forEach(Ne=>{window.removeEventListener(Ne,_e,He)}),he(te))})})}async function c(){if(i.source instanceof AudioBuffer)return i.source;const te=Ci();if(typeof i.source!="string")throw new Error("Error validating arguments to sequence.attachAudio(). args.source must either be a string or an instance of AudioBuffer.");let he;try{he=await fetch(i.source)}catch(Ne){throw console.error(Ne),new Error("Could not fetch '".concat(i.source,"'. Network error logged above."))}let _e;try{_e=await he.arrayBuffer()}catch(Ne){throw console.error(Ne),new Error("Could not read '".concat(i.source,"' as an arrayBuffer."))}(await d).decodeAudioData(_e,te.resolve,te.reject);let He;try{He=await te.promise}catch(Ne){throw console.error(Ne),new Error("Could not decode ".concat(i.source," as an audio file."))}return He}const d=a(),S=c(),[A,L]=await Promise.all([d,S]),H=i.destinationNode||A.destination,q=A.createGain();return q.connect(H),{audioContext:A,decodedBuffer:L,gainNode:q,destinationNode:H}}var gy=vy("Theatre_SheetObject");function vy(i){return a=>typeof a=="object"&&!!a&&a.type===i}var xy=class{constructor(i,a,c,d,S){this._project=i,this._sheet=a,this._lengthD=c,this._subUnitsPerUnitD=d,b(this,"address"),b(this,"publicApi"),b(this,"_playbackControllerBox"),b(this,"_prismOfStatePointer"),b(this,"_positionD"),b(this,"_positionFormatterD"),b(this,"_playableRangeD"),b(this,"pointer",(0,ry.pointer)({root:this,path:[]})),b(this,"$$isPointerToPrismProvider",!0),b(this,"_logger"),b(this,"closestGridPosition",A=>{const H=1/this.subUnitsPerUnit;return parseFloat((Math.round(A/H)*H).toFixed(3))}),this._logger=i._logger.named("Sheet",a.address.sheetId).named("Instance",a.address.sheetInstanceId),this.address=T(x({},this._sheet.address),{sequenceName:"default"}),this.publicApi=new my(this),this._playbackControllerBox=new iy.Atom(S??new oy),this._prismOfStatePointer=(0,Qt.prism)(()=>this._playbackControllerBox.prism.getValue().statePointer),this._positionD=(0,Qt.prism)(()=>{const A=this._prismOfStatePointer.getValue();return(0,Qt.val)(A.position)}),this._positionFormatterD=(0,Qt.prism)(()=>{const A=(0,Qt.val)(this._subUnitsPerUnitD);return new yy(A)})}get type(){return"Theatre_Sequence"}pointerToPrism(i){const{path:a}=(0,ed.getPointerParts)(i);if(a.length===0)return(0,Qt.prism)(()=>({length:(0,Qt.val)(this.pointer.length),playing:(0,Qt.val)(this.pointer.playing),position:(0,Qt.val)(this.pointer.position),subUnitsPerUnit:(0,Qt.val)(this.pointer.subUnitsPerUnit)}));if(a.length>1)return(0,Qt.prism)(()=>{});const[c]=a;return c==="length"?this._lengthD:c==="subUnitsPerUnit"?this._subUnitsPerUnitD:c==="position"?this._positionD:c==="playing"?(0,Qt.prism)(()=>(0,Qt.val)(this._prismOfStatePointer.getValue().playing)):(0,Qt.prism)(()=>{})}getKeyframesOfSimpleProp(i){const{path:a,root:c}=(0,ed.getPointerParts)(i);if(!gy(c))throw new Is("Argument prop must be a pointer to a SheetObject property");const d=(0,Qt.val)(this._project.pointers.historic.sheetsById[this._sheet.address.sheetId].sequence.tracksByObject[c.address.objectKey]);if(!d)return[];const{trackData:S,trackIdByPropPath:A}=d,L=ty(a),H=A[L];if(!H)return[];const q=S[H];return q?q.keyframes:[]}get positionFormatter(){return this._positionFormatterD.getValue()}get prismOfStatePointer(){return this._prismOfStatePointer}get length(){return this._lengthD.getValue()}get positionPrism(){return this._positionD}get position(){return this._playbackControllerBox.get().getCurrentPosition()}get subUnitsPerUnit(){return this._subUnitsPerUnitD.getValue()}get positionSnappedToGrid(){return this.closestGridPosition(this.position)}set position(i){let a=i;this.pause(),a>this.length&&(a=this.length);const c=this.length;this._playbackControllerBox.get().gotoPosition(a>c?c:a)}getDurationCold(){return this._lengthD.getValue()}get playing(){return(0,Qt.val)(this._playbackControllerBox.get().statePointer.playing)}_makeRangeFromSequenceTemplate(){return(0,Qt.prism)(()=>[0,(0,Qt.val)(this._lengthD)])}playDynamicRange(i,a){return this._playbackControllerBox.get().playDynamicRange(i,a)}async play(i,a){const c=this.length,d=i&&i.range?i.range:[0,c],S=i&&typeof i.iterationCount=="number"?i.iterationCount:1,A=i&&typeof i.rate<"u"?i.rate:1,L=i&&i.direction?i.direction:"normal";return await this._play(S,[d[0],d[1]],A,L,a)}_play(i,a,c,d,S){return this._playbackControllerBox.get().play(i,a,c,d,S)}pause(){this._playbackControllerBox.get().pause()}replacePlaybackController(i){this.pause();const a=this._playbackControllerBox.get();this._playbackControllerBox.set(i);const c=a.getCurrentPosition();a.destroy(),i.gotoPosition(c)}},yy=class{constructor(i){this._fps=i}formatSubUnitForGrid(i){const a=i%1,c=1/this._fps;return Math.round(a/c)+"f"}formatFullUnitForGrid(i){let a=i,c="";if(a>=Br){const S=Math.floor(a/Br);c+=S+"h",a=a%Br}if(a>=Qi){const S=Math.floor(a/Qi);c+=S+"m",a=a%Qi}if(a>=Ji){const S=Math.floor(a/Ji);c+=S+"s",a=a%Ji}const d=1/this._fps;if(a>=d){const S=Math.floor(a/d);c+=S+"f",a=a%d}return c.length===0?"0s":c}formatForPlayhead(i){let a=i,c="";if(a>=Br){const S=Math.floor(a/Br);c+=Ds(S.toString(),2,"0")+"h",a=a%Br}if(a>=Qi){const S=Math.floor(a/Qi);c+=Ds(S.toString(),2,"0")+"m",a=a%Qi}else c.length>0&&(c+="00m");if(a>=Ji){const S=Math.floor(a/Ji);c+=Ds(S.toString(),2,"0")+"s",a=a%Ji}else c+="00s";const d=1/this._fps;if(a>=d){const S=Math.round(a/d);c+=Ds(S.toString(),2,"0")+"f",a=a%d}else a/d>.98?(c+=Ds("1",2,"0")+"f",a=a%d):c+="00f";return c.length===0?"00s00f":c}formatBasic(i){return i.toFixed(2)+"s"}},Ji=1,Qi=Ji*60,Br=Qi*60,Ic={};y(Ic,{boolean:()=>ud,compound:()=>Uc,file:()=>Cy,image:()=>Ry,number:()=>ld,rgba:()=>Oy,string:()=>fd,stringLiteral:()=>ky});function rd(i,a){return i.length<=a?i:i.substr(0,a-3)+"..."}var Sy=i=>typeof i=="string"?'string("'.concat(rd(i,10),'")'):typeof i=="number"?"number(".concat(rd(String(i),10),")"):i===null?"null":i===void 0?"undefined":typeof i=="boolean"?String(i):Array.isArray(i)?"array":typeof i=="object"?"object":"unknown",sd=Sy;function My(i,{removeAlphaIfOpaque:a=!1}={}){const c=(i.a*255|256).toString(16).slice(1),d=(i.r*255|256).toString(16).slice(1)+(i.g*255|256).toString(16).slice(1)+(i.b*255|256).toString(16).slice(1)+(a&&c==="ff"?"":c);return"#".concat(d)}function Lc(i){return T(x({},i),{toString(){return My(this,{removeAlphaIfOpaque:!0})}})}function by(i){return Object.fromEntries(Object.entries(i).map(([a,c])=>[a,sf(c,0,1)]))}function Ty(i){function a(c){return c>=.0031308?1.055*c**(1/2.4)-.055:12.92*c}return by({r:a(i.r),g:a(i.g),b:a(i.b),a:i.a})}function ad(i){function a(c){return c>=.04045?((c+.055)/(1+.055))**2.4:c/12.92}return{r:a(i.r),g:a(i.g),b:a(i.b),a:i.a}}function od(i){let a=.4122214708*i.r+.5363325363*i.g+.0514459929*i.b,c=.2119034982*i.r+.6806995451*i.g+.1073969566*i.b,d=.0883024619*i.r+.2817188376*i.g+.6299787005*i.b,S=Math.cbrt(a),A=Math.cbrt(c),L=Math.cbrt(d);return{L:.2104542553*S+.793617785*A-.0040720468*L,a:1.9779984951*S-2.428592205*A+.4505937099*L,b:.0259040371*S+.7827717662*A-.808675766*L,alpha:i.a}}function Ey(i){let a=i.L+.3963377774*i.a+.2158037573*i.b,c=i.L-.1055613458*i.a-.0638541728*i.b,d=i.L-.0894841775*i.a-1.291485548*i.b,S=a*a*a,A=c*c*c,L=d*d*d;return{r:4.0767416621*S-3.3077115913*A+.2309699292*L,g:-1.2684380046*S+2.6097574011*A-.3413193965*L,b:-.0041960863*S-.7034186147*A+1.707614701*L,a:i.alpha}}var si=Symbol("TheatrePropType_Basic");function cd(i){return typeof i=="object"&&!!i&&i[si]==="TheatrePropType"}function Ay(i){if(typeof i=="number")return ld(i);if(typeof i=="boolean")return ud(i);if(typeof i=="string")return fd(i);if(typeof i=="object"&&i){if(cd(i))return i;if(Hm(i))return Uc(i);throw new Is("This value is not a valid prop type: ".concat(sd(i)))}else throw new Is("This value is not a valid prop type: ".concat(sd(i)))}function wy(i){const a={};for(const c of Object.keys(i)){const d=i[c];cd(d)?a[c]=d:a[c]=Ay(d)}return a}var Uc=(i,a={})=>{const c=wy(i),d=new WeakMap;return{type:"compound",props:c,valueType:null,[si]:"TheatrePropType",label:a.label,default:mx(c,A=>A.default),deserializeAndSanitize:A=>{if(typeof A!="object"||!A)return;if(d.has(A))return d.get(A);const L={};let H=!1;for(const[q,te]of Object.entries(c))if(Object.prototype.hasOwnProperty.call(A,q)){const he=te.deserializeAndSanitize(A[q]);he!=null&&(H=!0,L[q]=he)}if(d.set(A,L),H)return L}}},Cy=(i,a={})=>{const c=(d,S,A)=>{var L;return{type:"file",id:((L=a.interpolate)!=null?L:Ls)(d.id,S.id,A)}};return{type:"file",default:{type:"file",id:i},valueType:null,[si]:"TheatrePropType",label:a.label,interpolate:c,deserializeAndSanitize:Py}},Py=i=>{if(!i)return;let a=!0;if(typeof i.id!="string"&&![null,void 0].includes(i.id)&&(a=!1),i.type!=="file"&&(a=!1),!!a)return i},Ry=(i,a={})=>{const c=(d,S,A)=>{var L;return{type:"image",id:((L=a.interpolate)!=null?L:Ls)(d.id,S.id,A)}};return{type:"image",default:{type:"image",id:i},valueType:null,[si]:"TheatrePropType",label:a.label,interpolate:c,deserializeAndSanitize:Dy}},Dy=i=>{if(!i)return;let a=!0;if(typeof i.id!="string"&&![null,void 0].includes(i.id)&&(a=!1),i.type!=="image"&&(a=!1),!!a)return i},ld=(i,a={})=>{var c;return T(x({type:"number",valueType:0,default:i,[si]:"TheatrePropType"},a||{}),{label:a.label,nudgeFn:(c=a.nudgeFn)!=null?c:Vy,nudgeMultiplier:typeof a.nudgeMultiplier=="number"?a.nudgeMultiplier:void 0,interpolate:Uy,deserializeAndSanitize:Iy(a.range)})},Iy=i=>i?a=>{if(typeof a=="number"&&isFinite(a))return sf(a,i[0],i[1])}:Ly,Ly=i=>typeof i=="number"&&isFinite(i)?i:void 0,Uy=(i,a,c)=>i+c*(a-i),Oy=(i={r:0,g:0,b:0,a:1},a={})=>{const c={};for(const d of["r","g","b","a"])c[d]=Math.min(Math.max(i[d],0),1);return{type:"rgba",valueType:null,default:Lc(c),[si]:"TheatrePropType",label:a.label,interpolate:Fy,deserializeAndSanitize:Ny}},Ny=i=>{if(!i)return;let a=!0;for(const d of["r","g","b","a"])(!Object.prototype.hasOwnProperty.call(i,d)||typeof i[d]!="number")&&(a=!1);if(!a)return;const c={};for(const d of["r","g","b","a"])c[d]=Math.min(Math.max(i[d],0),1);return Lc(c)},Fy=(i,a,c)=>{const d=od(ad(i)),S=od(ad(a)),A={L:(1-c)*d.L+c*S.L,a:(1-c)*d.a+c*S.a,b:(1-c)*d.b+c*S.b,alpha:(1-c)*d.alpha+c*S.alpha},L=Ty(Ey(A));return Lc(L)},ud=(i,a={})=>{var c;return{type:"boolean",default:i,valueType:null,[si]:"TheatrePropType",label:a.label,interpolate:(c=a.interpolate)!=null?c:Ls,deserializeAndSanitize:By}},By=i=>typeof i=="boolean"?i:void 0;function Ls(i){return i}var fd=(i,a={})=>{var c;return{type:"string",default:i,valueType:null,[si]:"TheatrePropType",label:a.label,interpolate:(c=a.interpolate)!=null?c:Ls,deserializeAndSanitize:zy}};function zy(i){return typeof i=="string"?i:void 0}function ky(i,a,c={}){var d,S;return{type:"stringLiteral",default:i,valuesAndLabels:x({},a),[si]:"TheatrePropType",valueType:null,as:(d=c.as)!=null?d:"menu",label:c.label,interpolate:(S=c.interpolate)!=null?S:Ls,deserializeAndSanitize(A){if(typeof A=="string"&&Object.prototype.hasOwnProperty.call(a,A))return A}}}var Vy=({config:i,deltaX:a,deltaFraction:c,magnitude:d})=>{var S;const{range:A}=i;return!i.nudgeMultiplier&&A&&!A.includes(1/0)&&!A.includes(-1/0)?c*(A[1]-A[0])*d:a*d*((S=i.nudgeMultiplier)!=null?S:1)},Hy=i=>i.replace(/^[\s\/]*/,"").replace(/[\s\/]*$/,"").replace(/\s*\/\s*/g," / ");function Da(i,a){return Hy(i)}U(j());var Gy=class{get type(){return"Theatre_Sheet_PublicAPI"}constructor(i){me(this,i)}object(i,a,c){const d=$(this),S=Da(i),A=d.getObject(S),L=null,H=c==null?void 0:c.__actions__THIS_API_IS_UNSTABLE_AND_WILL_CHANGE_IN_THE_NEXT_VERSION;if(A)return H&&A.template._temp_setActions(H),A.publicApi;{const q=Uc(a);return d.createObject(S,L,q,H).publicApi}}__experimental_getExistingObject(i){const a=$(this),c=Da(i),d=a.getObject(c);return d==null?void 0:d.publicApi}get sequence(){return $(this).getSequence().publicApi}get project(){return $(this).project.publicApi}get address(){return x({},$(this).address)}detachObject(i){const a=$(this),c=Da(i);if(!a.getObject(c)){Fr.warning(`Couldn't delete object "`.concat(c,'"'),'There is no object with key "'.concat(c,`".

To fix this, make sure you are calling \`sheet.deleteObject("`).concat(c,'")` with the correct key.')),console.warn('Object key "'.concat(c,'" does not exist.'));return}a.deleteObject(c)}},Us=qt(),Wy=class{constructor(i,a){this.template=i,this.instanceId=a,b(this,"_objects",new Us.Atom({})),b(this,"_sequence"),b(this,"address"),b(this,"publicApi"),b(this,"project"),b(this,"objectsP",this._objects.pointer),b(this,"type","Theatre_Sheet"),b(this,"_logger"),this._logger=i.project._logger.named("Sheet",a),this._logger._trace("creating sheet"),this.project=i.project,this.address=T(x({},i.address),{sheetInstanceId:this.instanceId}),this.publicApi=new Gy(this)}createObject(i,a,c,d={}){const A=this.template.getObjectTemplate(i,a,c,d).createInstance(this,a,c);return this._objects.setByPointer(L=>L[i],A),A}getObject(i){return this._objects.get()[i]}deleteObject(i){this._objects.reduce(a=>{const c=x({},a);return delete c[i],c})}getSequence(){if(!this._sequence){const i=(0,Us.prism)(()=>{const c=(0,Us.val)(this.project.pointers.historic.sheetsById[this.address.sheetId].sequence.length);return jy(c)}),a=(0,Us.prism)(()=>{const c=(0,Us.val)(this.project.pointers.historic.sheetsById[this.address.sheetId].sequence.subUnitsPerUnit);return Xy(c)});this._sequence=new xy(this.template.project,this,i,a)}return this._sequence}},jy=i=>typeof i=="number"&&isFinite(i)&&i>0?i:10,Xy=i=>typeof i=="number"&&hx(i)&&i>=1&&i<=1e3?i:30,qy=class{constructor(i,a){this.project=i,b(this,"type","Theatre_SheetTemplate"),b(this,"address"),b(this,"_instances",new Qf.Atom({})),b(this,"instancesP",this._instances.pointer),b(this,"_objectTemplates",new Qf.Atom({})),b(this,"objectTemplatesP",this._objectTemplates.pointer),this.address=T(x({},i.address),{sheetId:a})}getInstance(i){let a=this._instances.get()[i];return a||(a=new Wy(this,i),this._instances.setByPointer(c=>c[i],a)),a}getObjectTemplate(i,a,c,d){let S=this._objectTemplates.get()[i];return S||(S=new Qx(this,i,a,c,d),this._objectTemplates.setByPointer(A=>A[i],S)),S}},Oc=qt(),dd=qt(),Yy=i=>new Promise(a=>setTimeout(a,i)),Ky=Yy;function On(i){for(var a=arguments.length,c=Array(a>1?a-1:0),d=1;d<a;d++)c[d-1]=arguments[d];throw Error("[Immer] minified error nr: "+i+(c.length?" "+c.map(function(S){return"'"+S+"'"}).join(","):"")+". Find the full error at: https://bit.ly/3cXEKWf")}function er(i){return!!i&&!!i[mn]}function tr(i){return!!i&&((function(a){if(!a||typeof a!="object")return!1;var c=Object.getPrototypeOf(a);if(c===null)return!0;var d=Object.hasOwnProperty.call(c,"constructor")&&c.constructor;return d===Object||typeof d=="function"&&Function.toString.call(d)===rS})(i)||Array.isArray(i)||!!i[Md]||!!i.constructor[Md]||Fc(i)||Bc(i))}function $y(i){return er(i)||On(23,i),i[mn].t}function Os(i,a,c){c===void 0&&(c=!1),zr(i)===0?(c?Object.keys:$c)(i).forEach(function(d){c&&typeof d=="symbol"||a(d,i[d],i)}):i.forEach(function(d,S){return a(S,d,i)})}function zr(i){var a=i[mn];return a?a.i>3?a.i-4:a.i:Array.isArray(i)?1:Fc(i)?2:Bc(i)?3:0}function Nc(i,a){return zr(i)===2?i.has(a):Object.prototype.hasOwnProperty.call(i,a)}function Zy(i,a){return zr(i)===2?i.get(a):i[a]}function hd(i,a,c){var d=zr(i);d===2?i.set(a,c):d===3?(i.delete(a),i.add(c)):i[a]=c}function Jy(i,a){return i===a?i!==0||1/i==1/a:i!=i&&a!=a}function Fc(i){return nS&&i instanceof Map}function Bc(i){return iS&&i instanceof Set}function nr(i){return i.o||i.t}function zc(i){if(Array.isArray(i))return Array.prototype.slice.call(i);var a=sS(i);delete a[mn];for(var c=$c(a),d=0;d<c.length;d++){var S=c[d],A=a[S];A.writable===!1&&(A.writable=!0,A.configurable=!0),(A.get||A.set)&&(a[S]={configurable:!0,writable:!0,enumerable:A.enumerable,value:i[S]})}return Object.create(Object.getPrototypeOf(i),a)}function kc(i,a){return a===void 0&&(a=!1),Vc(i)||er(i)||!tr(i)||(zr(i)>1&&(i.set=i.add=i.clear=i.delete=Qy),Object.freeze(i),a&&Os(i,function(c,d){return kc(d,!0)},!0)),i}function Qy(){On(2)}function Vc(i){return i==null||typeof i!="object"||Object.isFrozen(i)}function ai(i){var a=aS[i];return a||On(18,i),a}function pd(){return Ns}function Hc(i,a){a&&(ai("Patches"),i.u=[],i.s=[],i.v=a)}function Ia(i){Gc(i),i.p.forEach(eS),i.p=null}function Gc(i){i===Ns&&(Ns=i.l)}function md(i){return Ns={p:[],l:Ns,h:i,m:!0,_:0}}function eS(i){var a=i[mn];a.i===0||a.i===1?a.j():a.O=!0}function Wc(i,a){a._=a.p.length;var c=a.p[0],d=i!==void 0&&i!==c;return a.h.g||ai("ES5").S(a,i,d),d?(c[mn].P&&(Ia(a),On(4)),tr(i)&&(i=La(a,i),a.l||Ua(a,i)),a.u&&ai("Patches").M(c[mn],i,a.u,a.s)):i=La(a,c,[]),Ia(a),a.u&&a.v(a.u,a.s),i!==Sd?i:void 0}function La(i,a,c){if(Vc(a))return a;var d=a[mn];if(!d)return Os(a,function(A,L){return _d(i,d,a,A,L,c)},!0),a;if(d.A!==i)return a;if(!d.P)return Ua(i,d.t,!0),d.t;if(!d.I){d.I=!0,d.A._--;var S=d.i===4||d.i===5?d.o=zc(d.k):d.o;Os(d.i===3?new Set(S):S,function(A,L){return _d(i,d,S,A,L,c)}),Ua(i,S,!1),c&&i.u&&ai("Patches").R(d,c,i.u,i.s)}return d.o}function _d(i,a,c,d,S,A){if(er(S)){var L=La(i,S,A&&a&&a.i!==3&&!Nc(a.D,d)?A.concat(d):void 0);if(hd(c,d,L),!er(L))return;i.m=!1}if(tr(S)&&!Vc(S)){if(!i.h.F&&i._<1)return;La(i,S),a&&a.A.l||Ua(i,S)}}function Ua(i,a,c){c===void 0&&(c=!1),i.h.F&&i.m&&kc(a,c)}function jc(i,a){var c=i[mn];return(c?nr(c):i)[a]}function gd(i,a){if(a in i)for(var c=Object.getPrototypeOf(i);c;){var d=Object.getOwnPropertyDescriptor(c,a);if(d)return d;c=Object.getPrototypeOf(c)}}function Xc(i){i.P||(i.P=!0,i.l&&Xc(i.l))}function qc(i){i.o||(i.o=zc(i.t))}function Yc(i,a,c){var d=Fc(a)?ai("MapSet").N(a,c):Bc(a)?ai("MapSet").T(a,c):i.g?(function(S,A){var L=Array.isArray(S),H={i:L?1:0,A:A?A.A:pd(),P:!1,I:!1,D:{},l:A,t:S,k:null,o:null,j:null,C:!1},q=H,te=Oa;L&&(q=[H],te=Na);var he=Proxy.revocable(q,te),_e=he.revoke,be=he.proxy;return H.k=be,H.j=_e,be})(a,c):ai("ES5").J(a,c);return(c?c.A:pd()).p.push(d),d}function tS(i){return er(i)||On(22,i),(function a(c){if(!tr(c))return c;var d,S=c[mn],A=zr(c);if(S){if(!S.P&&(S.i<4||!ai("ES5").K(S)))return S.t;S.I=!0,d=vd(c,A),S.I=!1}else d=vd(c,A);return Os(d,function(L,H){S&&Zy(S.t,L)===H||hd(d,L,a(H))}),A===3?new Set(d):d})(i)}function vd(i,a){switch(a){case 2:return new Map(i);case 3:return Array.from(i)}return zc(i)}var xd,Ns,Kc=typeof Symbol<"u"&&typeof Symbol("x")=="symbol",nS=typeof Map<"u",iS=typeof Set<"u",yd=typeof Proxy<"u"&&Proxy.revocable!==void 0&&typeof Reflect<"u",Sd=Kc?Symbol.for("immer-nothing"):((xd={})["immer-nothing"]=!0,xd),Md=Kc?Symbol.for("immer-draftable"):"__$immer_draftable",mn=Kc?Symbol.for("immer-state"):"__$immer_state",rS=""+Object.prototype.constructor,$c=typeof Reflect<"u"&&Reflect.ownKeys?Reflect.ownKeys:Object.getOwnPropertySymbols!==void 0?function(i){return Object.getOwnPropertyNames(i).concat(Object.getOwnPropertySymbols(i))}:Object.getOwnPropertyNames,sS=Object.getOwnPropertyDescriptors||function(i){var a={};return $c(i).forEach(function(c){a[c]=Object.getOwnPropertyDescriptor(i,c)}),a},aS={},Oa={get:function(i,a){if(a===mn)return i;var c=nr(i);if(!Nc(c,a))return(function(S,A,L){var H,q=gd(A,L);return q?"value"in q?q.value:(H=q.get)===null||H===void 0?void 0:H.call(S.k):void 0})(i,c,a);var d=c[a];return i.I||!tr(d)?d:d===jc(i.t,a)?(qc(i),i.o[a]=Yc(i.A.h,d,i)):d},has:function(i,a){return a in nr(i)},ownKeys:function(i){return Reflect.ownKeys(nr(i))},set:function(i,a,c){var d=gd(nr(i),a);if(d!=null&&d.set)return d.set.call(i.k,c),!0;if(!i.P){var S=jc(nr(i),a),A=S==null?void 0:S[mn];if(A&&A.t===c)return i.o[a]=c,i.D[a]=!1,!0;if(Jy(c,S)&&(c!==void 0||Nc(i.t,a)))return!0;qc(i),Xc(i)}return i.o[a]===c&&typeof c!="number"&&(c!==void 0||a in i.o)||(i.o[a]=c,i.D[a]=!0,!0)},deleteProperty:function(i,a){return jc(i.t,a)!==void 0||a in i.t?(i.D[a]=!1,qc(i),Xc(i)):delete i.D[a],i.o&&delete i.o[a],!0},getOwnPropertyDescriptor:function(i,a){var c=nr(i),d=Reflect.getOwnPropertyDescriptor(c,a);return d&&{writable:!0,configurable:i.i!==1||a!=="length",enumerable:d.enumerable,value:c[a]}},defineProperty:function(){On(11)},getPrototypeOf:function(i){return Object.getPrototypeOf(i.t)},setPrototypeOf:function(){On(12)}},Na={};Os(Oa,function(i,a){Na[i]=function(){return arguments[0]=arguments[0][0],a.apply(this,arguments)}}),Na.deleteProperty=function(i,a){return Oa.deleteProperty.call(this,i[0],a)},Na.set=function(i,a,c){return Oa.set.call(this,i[0],a,c,i[0])};var oS=(function(){function i(c){var d=this;this.g=yd,this.F=!0,this.produce=function(S,A,L){if(typeof S=="function"&&typeof A!="function"){var H=A;A=S;var q=d;return function(He){var Ne=this;He===void 0&&(He=H);for(var Qe=arguments.length,ct=Array(Qe>1?Qe-1:0),Je=1;Je<Qe;Je++)ct[Je-1]=arguments[Je];return q.produce(He,function(yt){var on;return(on=A).call.apply(on,[Ne,yt].concat(ct))})}}var te;if(typeof A!="function"&&On(6),L!==void 0&&typeof L!="function"&&On(7),tr(S)){var he=md(d),_e=Yc(d,S,void 0),be=!0;try{te=A(_e),be=!1}finally{be?Ia(he):Gc(he)}return typeof Promise<"u"&&te instanceof Promise?te.then(function(He){return Hc(he,L),Wc(He,he)},function(He){throw Ia(he),He}):(Hc(he,L),Wc(te,he))}if(!S||typeof S!="object")return(te=A(S))===Sd?void 0:(te===void 0&&(te=S),d.F&&kc(te,!0),te);On(21,S)},this.produceWithPatches=function(S,A){return typeof S=="function"?function(q){for(var te=arguments.length,he=Array(te>1?te-1:0),_e=1;_e<te;_e++)he[_e-1]=arguments[_e];return d.produceWithPatches(q,function(be){return S.apply(void 0,[be].concat(he))})}:[d.produce(S,A,function(q,te){L=q,H=te}),L,H];var L,H},typeof(c==null?void 0:c.useProxies)=="boolean"&&this.setUseProxies(c.useProxies),typeof(c==null?void 0:c.autoFreeze)=="boolean"&&this.setAutoFreeze(c.autoFreeze)}var a=i.prototype;return a.createDraft=function(c){tr(c)||On(8),er(c)&&(c=tS(c));var d=md(this),S=Yc(this,c,void 0);return S[mn].C=!0,Gc(d),S},a.finishDraft=function(c,d){var S=c&&c[mn],A=S.A;return Hc(A,d),Wc(void 0,A)},a.setAutoFreeze=function(c){this.F=c},a.setUseProxies=function(c){c&&!yd&&On(20),this.g=c},a.applyPatches=function(c,d){var S;for(S=d.length-1;S>=0;S--){var A=d[S];if(A.path.length===0&&A.op==="replace"){c=A.value;break}}var L=ai("Patches").$;return er(c)?L(c,d):this.produce(c,function(H){return L(H,d.slice(S+1))})},i})(),En=new oS;En.produce,En.produceWithPatches.bind(En),En.setAutoFreeze.bind(En),En.setUseProxies.bind(En),En.applyPatches.bind(En),En.createDraft.bind(En),En.finishDraft.bind(En);var cS={currentProjectStateDefinitionVersion:"0.4.0"},Zc=cS;async function lS(i,a,c){await Ky(0),i.transaction(({drafts:d})=>{var S;const A=a.address.projectId;d.ephemeral.coreByProject[A]={lastExportedObject:null,loadingState:{type:"loading"}},d.ahistoric.coreByProject[A]={ahistoricStuff:""};function L(){d.ephemeral.coreByProject[A].loadingState={type:"loaded"},d.historic.coreByProject[A]={sheetsById:{},definitionVersion:Zc.currentProjectStateDefinitionVersion,revisionHistory:[]}}function H(_e){d.ephemeral.coreByProject[A].loadingState={type:"loaded"},d.historic.coreByProject[A]=_e}function q(){d.ephemeral.coreByProject[A].loadingState={type:"loaded"}}function te(_e){d.ephemeral.coreByProject[A].loadingState={type:"browserStateIsNotBasedOnDiskState",onDiskState:_e}}const he=(S=$y(d.historic))==null?void 0:S.coreByProject[a.address.projectId];he?c&&he.revisionHistory.indexOf(c.revisionHistory[0])==-1?te(c):q():c?H(c):L()})}function bd(){}function Td(i){var a,c;const d=(a=i==null?void 0:i.logging)!=null&&a.internal?(c=i.logging.min)!=null?c:256:1/0,S=d<=128,A=d<=512,L=Xf(void 0,{_debug:S?console.debug.bind(console,"_coreLogger(TheatreInternalLogger) debug"):bd,_error:A?console.error.bind(console,"_coreLogger(TheatreInternalLogger) error"):bd});if(i){const{logger:H,logging:q}=i;H&&L.configureLogger(H),q?L.configureLogging(q):L.configureLogging({dev:!1})}return L.getLogger().named("Theatre")}var uS=class{constructor(i,a={},c){this.config=a,this.publicApi=c,b(this,"pointers"),b(this,"_pointerProxies"),b(this,"address"),b(this,"_studioReadyDeferred"),b(this,"_assetStorageReadyDeferred"),b(this,"_readyPromise"),b(this,"_sheetTemplates",new dd.Atom({})),b(this,"sheetTemplatesP",this._sheetTemplates.pointer),b(this,"_studio"),b(this,"assetStorage"),b(this,"type","Theatre_Project"),b(this,"_logger");var d;this._logger=Td({logging:{dev:!0}}).named("Project",i),this._logger.traceDev("creating project"),this.address={projectId:i};const S=new dd.Atom({ahistoric:{ahistoricStuff:""},historic:(d=a.state)!=null?d:{sheetsById:{},definitionVersion:Zc.currentProjectStateDefinitionVersion,revisionHistory:[]},ephemeral:{loadingState:{type:"loaded"},lastExportedObject:null}});this._assetStorageReadyDeferred=Ci(),this.assetStorage={getAssetUrl:A=>{var L;return"".concat((L=a.assets)==null?void 0:L.baseUrl,"/").concat(A)},createAsset:()=>{throw new Error("Please wait for Project.ready to use assets.")}},this._pointerProxies={historic:new Oc.PointerProxy(S.pointer.historic),ahistoric:new Oc.PointerProxy(S.pointer.ahistoric),ephemeral:new Oc.PointerProxy(S.pointer.ephemeral)},this.pointers={historic:this._pointerProxies.historic.pointer,ahistoric:this._pointerProxies.ahistoric.pointer,ephemeral:this._pointerProxies.ephemeral.pointer},se.add(i,this),this._studioReadyDeferred=Ci(),this._readyPromise=Promise.all([this._studioReadyDeferred.promise,this._assetStorageReadyDeferred.promise]).then(()=>{}),a.state?setTimeout(()=>{this._studio||(this._studioReadyDeferred.resolve(void 0),this._assetStorageReadyDeferred.resolve(void 0),this._logger._trace("ready deferred resolved with no state"))},0):typeof window>"u"?console.error('Argument config.state in Theatre.getProject("'.concat(i,'", config) is empty. ')+"You can safely ignore this message if you're developing a Next.js/Remix project in development mode. But if you are shipping to your end-users, then you need to set config.state, otherwise your project's state will be empty and nothing will animate. Learn more at https://www.theatrejs.com/docs/latest/manual/projects#state"):setTimeout(()=>{if(!this._studio)throw new Error('Argument config.state in Theatre.getProject("'.concat(i,'", config) is empty. This is fine ')+"while you are using @theatre/core along with @theatre/studio. But since @theatre/studio "+'is not loaded, the state of project "'.concat(i,`" will be empty.

`)+`To fix this, you need to add @theatre/studio into the bundle and export the project's state. Learn how to do that at https://www.theatrejs.com/docs/latest/manual/projects#state
`)},1e3)}attachToStudio(i){if(this._studio){if(this._studio!==i)throw new Error("Project ".concat(this.address.projectId," is already attached to studio ").concat(this._studio.address.studioId));console.warn("Project ".concat(this.address.projectId," is already attached to studio ").concat(this._studio.address.studioId));return}this._studio=i,i.initialized.then(async()=>{var a;await lS(i,this,this.config.state),this._pointerProxies.historic.setPointer(i.atomP.historic.coreByProject[this.address.projectId]),this._pointerProxies.ahistoric.setPointer(i.atomP.ahistoric.coreByProject[this.address.projectId]),this._pointerProxies.ephemeral.setPointer(i.atomP.ephemeral.coreByProject[this.address.projectId]),await i.createAssetStorage(this,(a=this.config.assets)==null?void 0:a.baseUrl).then(c=>{this.assetStorage=c,this._assetStorageReadyDeferred.resolve(void 0)}),this._studioReadyDeferred.resolve(void 0)}).catch(a=>{throw console.error(a),a})}get isAttachedToStudio(){return!!this._studio}get ready(){return this._readyPromise}isReady(){return this._studioReadyDeferred.status==="resolved"&&this._assetStorageReadyDeferred.status==="resolved"}getOrCreateSheet(i,a="default"){let c=this._sheetTemplates.get()[i];return c||(c=new qy(this,i),this._sheetTemplates.reduce(d=>T(x({},d),{[i]:c}))),c.getInstance(a)}},fS=class{get type(){return"Theatre_Project_PublicAPI"}constructor(i,a={}){me(this,new uS(i,a,this))}get ready(){return $(this).ready}get isReady(){return $(this).isReady()}get address(){return x({},$(this).address)}getAssetUrl(i){if(!this.isReady){console.error("Calling `project.getAssetUrl()` before `project.ready` is resolved, will always return `undefined`. Either use `project.ready.then(() => project.getAssetUrl())` or `await project.ready` before calling `project.getAssetUrl()`.");return}return i.id?$(this).assetStorage.getAssetUrl(i.id):void 0}sheet(i,a="default"){const c=Da(i);return $(this).getOrCreateSheet(c,a).publicApi}};U(j());var Ed=qt(),Jc=qt();function Ad(i,a={}){const c=se.get(i);if(c)return c.publicApi;const S=Td().named("Project",i);return a.state?(hS(i,a.state),S._debug("deep validated config.state on disk")):S._debug("no config.state"),new fS(i,a)}var dS=(i,a)=>{if(Array.isArray(a)||a==null||a.definitionVersion!==Zc.currentProjectStateDefinitionVersion)throw new Is("Error validating conf.state in Theatre.getProject(".concat(JSON.stringify(i),", conf). The state seems to be formatted in a way that is unreadable to Theatre.js. Read more at https://www.theatrejs.com/docs/latest/manual/projects#state"))},hS=(i,a)=>{dS(i,a)};function Qc(i,a,c){const d=c?$(c).ticker:id();if((0,Ed.isPointer)(i))return(0,Jc.pointerToPrism)(i).onChange(d,a,!0);if((0,Jc.isPrism)(i))return i.onChange(d,a,!0);throw new Error("Called onChange(p) where p is neither a pointer nor a prism.")}function wd(i){if((0,Ed.isPointer)(i))return(0,Jc.pointerToPrism)(i).getValue();throw new Error("Called val(p) where p is not a pointer.")}var pS=class{constructor(){b(this,"_studio")}get type(){return"Theatre_CoreBundle"}get version(){return"0.7.2"}getBitsForStudio(i,a){if(this._studio)throw new Error("@theatre/core is already attached to @theatre/studio");this._studio=i;const c={projectsP:se.atom.pointer.projects,privateAPI:$,coreExports:w,getCoreRafDriver:nd};a(c)}};mS();function mS(){if(typeof window>"u")return;const i=window[Rc];if(typeof i<"u")throw typeof i=="object"&&i&&typeof i.version=="string"?new Error(`It seems that the module '@theatre/core' is loaded more than once. This could have two possible causes:
1. You might have two separate versions of Theatre.js in node_modules.
2. Or this might be a bundling misconfiguration, in case you're using a bundler like Webpack/ESBuild/Rollup.

Note that it **is okay** to import '@theatre/core' multiple times. But those imports should point to the same module.`):new Error("The variable window.".concat(Rc," seems to be already set by a module other than @theatre/core."));const a=new pS;window[Rc]=a;const c=window[ly];c&&c!==null&&c.type==="Theatre_StudioBundle"&&c.registerCoreBundle(a)}/*! Bundled license information:

		lodash-es/lodash.js:
		  (**
		   * @license
		   * Lodash (Custom Build) <https://lodash.com/>
		   * Build: `lodash modularize exports="es" -o ./`
		   * Copyright OpenJS Foundation and other contributors <https://openjsf.org/>
		   * Released under MIT license <https://lodash.com/license>
		   * Based on Underscore.js 1.8.3 <http://underscorejs.org/LICENSE>
		   * Copyright Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
		   *)
		*/})(Ws,Ws.exports)),Ws.exports}var Ft=Dw();const Iw={"Resume Scene":{staticOverrides:{byObject:{}},sequence:{subUnitsPerUnit:30,length:5,type:"PositionalSequence",tracksByObject:{}}}},Lw="0.4.0",Uw=["theatre-resume-initial-state"],Ow={sheetsById:Iw,definitionVersion:Lw,revisionHistory:Uw},oo={coreCount:5e4,discCount:1e5,coreRadiusMin:9.5,coreRadiusRange:.5,discInnerRadius:10,discOuterRadius:40,discHeight:2,particleScale:.28,pointScale:1,discTilt:0,timeScale:1,direction:1,colorInner:{r:227/255,g:155/255,b:0,a:1},colorOuter:{r:100/255,g:50/255,b:1,a:1},opacity:1},bu=[{id:"hero",label:"Engineer identity",camera:{x:.2,y:.45,z:7.4,rotationY:.03,lookAtX:.16,lookAtY:.08,lookAtZ:0},object:{accent:"#e9d8ad"},atmosphere:{backgroundMix:.42,vignette:.72,lineOpacity:.24,grain:.018},motion:{flowSpeed:.42,cameraDamping:.08,transitionWeight:.18},galaxy:{...oo,particleScale:.28,pointScale:1,discTilt:0,timeScale:1,direction:1}},{id:"skills",label:"Skill system",camera:{x:-.55,y:.7,z:7.1,rotationY:-.08,lookAtX:.1,lookAtY:.12,lookAtZ:0},object:{accent:"#7f95ad"},atmosphere:{backgroundMix:.5,vignette:.76,lineOpacity:.28,grain:.02},motion:{flowSpeed:.48,cameraDamping:.085,transitionWeight:.22},galaxy:{...oo,particleScale:.27,pointScale:.92,discTilt:-.035,timeScale:.86,direction:-1,colorInner:{r:238/255,g:204/255,b:128/255,a:1},colorOuter:{r:127/255,g:149/255,b:173/255,a:1},opacity:.92}},{id:"projects",label:"Project focus",camera:{x:.55,y:.2,z:6.7,rotationY:.11,lookAtX:.24,lookAtY:-.02,lookAtZ:0},object:{accent:"#c9b88f"},atmosphere:{backgroundMix:.58,vignette:.78,lineOpacity:.32,grain:.022},motion:{flowSpeed:.54,cameraDamping:.09,transitionWeight:.28},galaxy:{...oo,particleScale:.31,pointScale:1.1,discTilt:.045,timeScale:1.12,direction:1,discOuterRadius:42,colorInner:{r:227/255,g:155/255,b:0,a:1},colorOuter:{r:120/255,g:72/255,b:255/255,a:1},opacity:1}},{id:"experience",label:"Delivery timeline",camera:{x:-.25,y:.82,z:7.25,rotationY:-.04,lookAtX:.1,lookAtY:.16,lookAtZ:0},object:{accent:"#d6c6a1"},atmosphere:{backgroundMix:.46,vignette:.74,lineOpacity:.26,grain:.018},motion:{flowSpeed:.4,cameraDamping:.078,transitionWeight:.2},galaxy:{...oo,particleScale:.26,pointScale:.86,discTilt:-.02,timeScale:.74,direction:1,discHeight:1.7,colorInner:{r:214/255,g:198/255,b:161/255,a:1},colorOuter:{r:92/255,g:105/255,b:154/255,a:1},opacity:.9}}];function Nw(r){return bu.find(e=>e.id===r)??bu[0]}function Fw(r,e){const n=Ft.getProject("Theatre Resume",{state:Ow}).sheet("Single Stage Resume Scene"),s=n.object("Camera",{x:r.camera.position.x,y:r.camera.position.y,z:r.camera.position.z,rotationY:r.camera.rotation.y,lookAtX:.16,lookAtY:.08,lookAtZ:0}),o=n.object("Stage Atmosphere",{backgroundMix:Ft.types.number(.42,{range:[0,1]}),vignette:Ft.types.number(.72,{range:[.3,1]}),lineOpacity:Ft.types.number(.24,{range:[0,.6]}),grain:Ft.types.number(.018,{range:[0,.04]}),accent:Ft.types.rgba({r:233/255,g:216/255,b:173/255,a:1})}),l=n.object("Stage Motion",{flowSpeed:Ft.types.number(.42,{range:[.12,.9]}),cameraDamping:Ft.types.number(.08,{range:[.04,.16]}),transitionWeight:Ft.types.number(.18,{range:[0,.5]})}),u=n.object("Stage Galaxy",{particleScale:Ft.types.number(.28,{range:[.14,.5]}),pointScale:Ft.types.number(1,{range:[.2,2.4]}),discTilt:Ft.types.number(0,{range:[-.32,.32]}),timeScale:Ft.types.number(1,{range:[0,2.4]}),direction:Ft.types.number(1,{range:[-1,1]}),opacity:Ft.types.number(1,{range:[.18,1.6]}),coreCount:Ft.types.number(5e4,{range:[1e3,15e4]}),discCount:Ft.types.number(1e5,{range:[1e3,25e4]}),coreRadiusMin:Ft.types.number(9.5,{range:[.1,30]}),coreRadiusRange:Ft.types.number(.5,{range:[.1,20]}),discInnerRadius:Ft.types.number(10,{range:[.1,80]}),discOuterRadius:Ft.types.number(40,{range:[.2,120]}),discHeight:Ft.types.number(2,{range:[.01,20]}),colorInner:Ft.types.rgba({r:227/255,g:155/255,b:0,a:1}),colorOuter:Ft.types.rgba({r:100/255,g:50/255,b:1,a:1})});return s.onValuesChange(h=>{r.setCameraTarget(h)}),o.onValuesChange(h=>{r.setAtmosphere(h)}),l.onValuesChange(h=>{r.setMotion(h)}),u.onValuesChange(h=>{r.setGalaxy(h)}),{sheet:n,applySection:(h,m=!1)=>{const g=Nw(h),v=new ht(g.object.accent),x={...g.camera},T={...g.atmosphere,accent:zw(g.object.accent)},C={...g.motion},y={...g.galaxy};s.initialValue=x,o.initialValue=T,l.initialValue=C,u.initialValue=y,r.pointLight.color=v,r.keyLight.color=v,r.setCameraTarget(x,m),r.setAtmosphere(T),r.setMotion(C),r.setGalaxy(y),n.sequence.position=Bw(h)},setSequencePosition(h){n.sequence.position=h}}}function Bw(r){const e=bu.findIndex(t=>t.id===r);return Math.max(e,0)}function zw(r){const e=new ht(r);return{r:e.r,g:e.g,b:e.b,a:1}}const xo={core:5e4,disc:1e5},is={reduced:{coreCount:6e3,discCount:12e3},initial:{coreCount:12e3,discCount:24e3},mobile:{coreCount:18e3,discCount:36e3},desktop:{coreCount:32e3,discCount:64e3},high:{coreCount:xo.core,discCount:xo.disc}},vn={coreCount:xo.core,discCount:xo.disc,coreRadiusMin:9.5,coreRadiusRange:.5,discInnerRadius:10,discOuterRadius:40,discHeight:2,particleScale:.28,pointScale:1,discTilt:0,timeScale:1,direction:1,colorInner:{r:227/255,g:155/255,b:0,a:1},colorOuter:{r:100/255,g:50/255,b:1,a:1},opacity:1},kw=`
  attribute float aSize;
  attribute vec4 aShift;

  uniform float uTime;
  uniform float uPointScale;
  uniform float uDirection;
  uniform vec3 uColorInner;
  uniform vec3 uColorOuter;

  varying vec3 vColor;

  const float PI = 3.141592653589793238;

  void main() {
      float d = length(abs(position) / vec3(40., 10., 40.)); // center yellow, outer purple
      d = clamp(d, 0., 1.);

      vColor = mix(uColorInner, uColorOuter, d);

      vec3 transformed = position;

      float theta = mod(aShift.x + aShift.z * uTime * uDirection, PI * 2.);
      float phi = mod(aShift.y + aShift.z * uTime * uDirection, PI * 2.);
      transformed += vec3(sin(phi) * cos(theta), cos(phi), sin(phi) * sin(theta)) * aShift.w;

      vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
      gl_PointSize = aSize * uPointScale * 50.0 / -mvPosition.z;
      gl_Position = projectionMatrix * mvPosition;
  }
`,Vw=`
  varying vec3 vColor;

  uniform float uOpacity;

  void main() {
    float d = length(gl_PointCoord.xy - 0.5);
    if (d > 0.5) discard;
    gl_FragColor = vec4(vColor, smoothstep(0.5, 0.1, d) * uOpacity);
  }
`;function Hw(r={}){const e=Ou(r),t=mp(e),n=new Jn({vertexShader:kw,fragmentShader:Vw,uniforms:{uTime:{value:0},uPointScale:{value:vn.pointScale},uDirection:{value:vn.direction},uColorInner:{value:Lh(vn.colorInner)},uColorOuter:{value:Lh(vn.colorOuter)},uOpacity:{value:vn.opacity}},transparent:!0,blending:Ul,depthWrite:!1,depthTest:!1}),s=new zM(t,n);return s.rotation.order="ZYX",s.rotation.z=.2,s.position.set(0,-.06,-7.2),s.scale.setScalar(vn.particleScale),{points:s,material:n,geometry:t}}function co(r){return r?is.reduced:is.initial}function Gw(r){return r.reducedMotion?is.reduced:r.width<760||r.hardwareConcurrency<=2||r.devicePixelRatio>=2.5?is.mobile:r.width>=1600&&r.hardwareConcurrency>=8&&r.devicePixelRatio<=1.5?is.high:is.desktop}function mp(r={}){const{coreCount:e,discCount:t,coreRadiusMin:n,coreRadiusRange:s,discInnerRadius:o,discOuterRadius:l,discHeight:u}=Ou(r),f=new Si,h=e+t,m=new Float32Array(h*3),g=new Float32Array(h),v=new Float32Array(h*4),x=new X;for(let T=0;T<h;T+=1){const C=Math.random()*Math.PI*2,y=Math.acos(Math.random()*2-1),p=(Math.random()*.9+.1)*Math.PI*.1,U=Math.random()*.9+.1,I=T*3,b=T*4;if(v[b]=C,v[b+1]=y,v[b+2]=p,v[b+3]=U,g[T]=Math.random()*1.5+.5,T<e){const B=Math.random()*s+n;x.randomDirection().multiplyScalar(B),m[I]=x.x,m[I+1]=x.y,m[I+2]=x.z;continue}const W=Math.pow(Math.random(),1.5),F=Math.sqrt(l*l*W+(1-W)*o*o);x.setFromCylindricalCoords(F,Math.random()*2*Math.PI,(Math.random()-.5)*u),m[I]=x.x,m[I+1]=x.y,m[I+2]=x.z}return f.setAttribute("position",new In(m,3)),f.setAttribute("aSize",new In(g,1)),f.setAttribute("aShift",new In(v,4)),f}function Ll(r){const e=Ou(r);return[e.coreCount,e.discCount,e.coreRadiusMin,e.coreRadiusRange,e.discInnerRadius,e.discOuterRadius,e.discHeight].join(":")}function Ou(r){return{coreCount:Uh(r.coreCount??vn.coreCount,0,15e4),discCount:Uh(r.discCount??vn.discCount,0,25e4),coreRadiusMin:ts(r.coreRadiusMin??vn.coreRadiusMin,.1,30),coreRadiusRange:ts(r.coreRadiusRange??vn.coreRadiusRange,.1,20),discInnerRadius:ts(r.discInnerRadius??vn.discInnerRadius,.1,80),discOuterRadius:ts(r.discOuterRadius??vn.discOuterRadius,.2,120),discHeight:ts(r.discHeight??vn.discHeight,.01,20)}}function Lh(r){return Tu(new ht,r)}function Tu(r,e){return r.setRGB(e.r,e.g,e.b,Rn)}function ts(r,e,t){return Math.min(Math.max(r,e),t)}function Uh(r,e,t){return Math.round(ts(r,e,t))}const Ww={key:0,class:"scene-fallback"},jw=_S({__name:"SceneCanvas",props:{activeSection:{},sequencePosition:{},reducedMotion:{type:Boolean}},setup(r){const e=r,t=Dd(null),n=Dd(!1);let s,o,l,u,f,h,m,g,v=0,x,T=!1,C,y;const p={x:.2,y:.45,z:7.4,rotationY:.03,lookAtX:.16,lookAtY:.08,lookAtZ:0},U={backgroundMix:.42,vignette:.72,lineOpacity:.24,grain:.018,accent:{r:233/255,g:216/255,b:173/255,a:1}},I={flowSpeed:.42,cameraDamping:.08,transitionWeight:.18},b={...vn,particleScale:.28,pointScale:1,discTilt:0,timeScale:1,direction:1},W=new X(.16,.08,0),F=new X(0,-.06,-7.2),B=new X,j=new X,R=[],w=[],z=[];let ae=Ll(co(!1));gS(()=>{if(t.value)try{Q(t.value),fe()}catch(K){n.value=!0,console.error("WebGL scene unavailable:",K)}}),Cd(()=>e.activeSection,K=>{C==null||C(K,e.reducedMotion)}),Cd(()=>e.sequencePosition,K=>{y==null||y(K)}),vS(()=>{cancelAnimationFrame(v),Fe(),window.removeEventListener("resize",re),s==null||s.dispose(),R.forEach(Le),w.forEach(K=>K.dispose()),z.forEach(K=>K.dispose()),s!=null&&s.domElement.parentElement&&s.domElement.parentElement.removeChild(s.domElement)});function Q(K){o=new OM,o.background=new ht("#050608"),l=new Dn(42,K.clientWidth/K.clientHeight,.1,60),l.position.set(p.x,p.y,p.z),l.lookAt(W),s=new Rw({antialias:!0,alpha:!1,powerPreference:"high-performance"}),s.setPixelRatio(Math.min(window.devicePixelRatio,1.45)),s.setSize(K.clientWidth,K.clientHeight),s.setClearColor("#050608",1),K.appendChild(s.domElement);const Se=new XM("#f7f3ec",.58);m=new jM("#e9d8ad",2.1),m.position.set(-3.5,4.5,5.2),h=new GM("#e9d8ad",18,18),h.position.set(2.8,2.2,3.8);const ze=se(),We=Hw(co(e.reducedMotion));u=We.points,f=We.material,ae=Ll(co(e.reducedMotion)),w.push(We.geometry),z.push(We.material),o.add(ze,Se,m,h,u);const rt=Fw({camera:l,pointLight:h,keyLight:m,setCameraTarget:$,setAtmosphere:me,setMotion:ne,setGalaxy:xe});C=rt.applySection,y=rt.setSequencePosition,C(e.activeSection,!0),y(e.sequencePosition),ye(),window.addEventListener("resize",re)}function se(){g=new Jn({depthWrite:!1,depthTest:!1,uniforms:{uTime:{value:0},uResolution:{value:[window.innerWidth,window.innerHeight]},uAccent:{value:new ht("#e9d8ad")},uBackgroundMix:{value:U.backgroundMix},uVignette:{value:U.vignette},uLineOpacity:{value:U.lineOpacity},uGrain:{value:U.grain},uFlowSpeed:{value:I.flowSpeed}},vertexShader:`
      varying vec2 vUv;

      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:`
      precision highp float;

      uniform float uTime;
      uniform vec2 uResolution;
      uniform vec3 uAccent;
      uniform float uBackgroundMix;
      uniform float uVignette;
      uniform float uLineOpacity;
      uniform float uGrain;
      uniform float uFlowSpeed;
      varying vec2 vUv;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      void main() {
        vec2 centered = (vUv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
        float t = uTime * (0.06 + uFlowSpeed * 0.04);
        float radius = length(centered);
        float horizontalLine = smoothstep(0.006, 0.0, abs(centered.y + sin(centered.x * 2.0 + t) * 0.035));
        float secondLine = smoothstep(0.004, 0.0, abs(centered.y * 0.8 - centered.x * 0.08 - 0.18));
        float glow = smoothstep(0.72, 0.05, length(centered - vec2(0.52, 0.03)));
        float coolGlow = smoothstep(0.86, 0.08, length(centered - vec2(-0.26, -0.2)));
        float vignette = smoothstep(1.2, 0.12, radius * uVignette);

        vec3 ink = vec3(0.018, 0.02, 0.026);
        vec3 warm = mix(vec3(0.79, 0.70, 0.52), uAccent, 0.42);
        vec3 cool = vec3(0.32, 0.40, 0.50);
        vec3 color = ink;
        color += warm * glow * (0.13 + uBackgroundMix * 0.16);
        color += cool * coolGlow * (0.08 + uBackgroundMix * 0.12);
        color += uAccent * (horizontalLine + secondLine * 0.65) * uLineOpacity;
        color += vec3(hash(vUv * uResolution + uTime) - 0.5) * uGrain;
        color *= vignette;

        gl_FragColor = vec4(color, 1.0);
      }
    `});const K=new Zn(new Js(2,2),g);return K.frustumCulled=!1,R.push(K),K}function fe(){var ze,We;if(v=requestAnimationFrame(fe),!s||!o||!l)return;const K=performance.now()*.001,Se=e.reducedMotion?1:I.cameraDamping;if(B.set(p.x,p.y,p.z),l.position.lerp(B,Se),l.rotation.y+=(p.rotationY-l.rotation.y)*Se,W.set(p.lookAtX,p.lookAtY,p.lookAtZ),l.lookAt(W),u&&f){_t(),u.position.lerp(F,Se);const rt=b.particleScale;j.set(rt,rt,rt),u.scale.lerp(j,Se),u.rotation.x=de(b.discTilt,-.32,.32),u.rotation.y=K*.01*b.direction,u.rotation.z=.2,f.uniforms.uTime.value=e.reducedMotion?0:K*b.timeScale,f.uniforms.uPointScale.value=b.pointScale,f.uniforms.uDirection.value=b.direction,Tu(f.uniforms.uColorInner.value,b.colorInner),Tu(f.uniforms.uColorOuter.value,b.colorOuter),f.uniforms.uOpacity.value=b.opacity}g&&(g.uniforms.uTime.value=e.reducedMotion?0:K,g.uniforms.uResolution.value=[((ze=t.value)==null?void 0:ze.clientWidth)??window.innerWidth,((We=t.value)==null?void 0:We.clientHeight)??window.innerHeight],g.uniforms.uFlowSpeed.value=I.flowSpeed),s.render(o,l)}function $(K,Se=!1){Object.assign(p,K),Se&&l&&(l.position.set(K.x,K.y,K.z),l.rotation.y=K.rotationY)}function me(K){Object.assign(U,K);const Se=new ht(K.accent.r,K.accent.g,K.accent.b);g&&(g.uniforms.uAccent.value=Se,g.uniforms.uBackgroundMix.value=K.backgroundMix,g.uniforms.uVignette.value=K.vignette,g.uniforms.uLineOpacity.value=K.lineOpacity,g.uniforms.uGrain.value=K.grain)}function ne(K){Object.assign(I,K)}function xe(K){Object.assign(b,K)}function ye(){if(Fe(),T)return;if(e.reducedMotion){Object.assign(b,co(!0)),T=!0;return}const K=()=>{Object.assign(b,Gw($e())),T=!0},Se=window;if(Se.requestIdleCallback){x=Se.requestIdleCallback(K,{timeout:1800});return}x=window.setTimeout(K,700)}function Fe(){if(x===void 0)return;const K=window;K.cancelIdleCallback?K.cancelIdleCallback(x):window.clearTimeout(x),x=void 0}function $e(){var K;return{reducedMotion:e.reducedMotion,width:((K=t.value)==null?void 0:K.clientWidth)??window.innerWidth,devicePixelRatio:window.devicePixelRatio||1,hardwareConcurrency:navigator.hardwareConcurrency||4}}function _t(){if(!u)return;const K=Ll(b);if(K===ae)return;const Se=u.geometry,ze=mp(b);u.geometry=ze,ae=K;const We=w.indexOf(Se);We>=0&&w.splice(We,1),Se.dispose(),w.push(ze)}function re(){if(!t.value||!s||!l)return;const{clientWidth:K,clientHeight:Se}=t.value;l.aspect=K/Se,l.updateProjectionMatrix(),s.setSize(K,Se)}function de(K,Se,ze){return Math.min(Math.max(K,Se),ze)}function Le(K){K.geometry.dispose();const Se=K.material;if(Array.isArray(Se)){Se.forEach(ze=>ze.dispose());return}Se.dispose()}return(K,Se)=>(Pd(),Rd("div",{ref_key:"canvasHost",ref:t,class:"scene-canvas","aria-hidden":"true"},[n.value?(Pd(),Rd("div",Ww)):xS("",!0)],512))}}),Xw=(r,e)=>{const t=r.__vccOpts||r;for(const[n,s]of e)t[n]=s;return t},Yw=Xw(jw,[["__scopeId","data-v-256805fa"]]);export{Yw as default};
